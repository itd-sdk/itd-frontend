import glob as glob_module
from collections import Counter
from datetime import datetime
from os import environ, makedirs, remove
from os.path import basename, dirname, isdir, isfile, join, relpath
from re import compile as re_compile
from json import loads
from re import IGNORECASE, escape, findall, search
from re import sub as re_sub
from shutil import move, rmtree
from subprocess import PIPE, run
from sys import argv
from urllib.parse import quote, urljoin, urlparse

from bs4 import BeautifulSoup
from requests import Session

from svg_extractor import extract_svgs

session = Session()

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0"


def _get_jhash(b: int) -> int:
    x = 123456789
    k = 0
    for i in range(1677696):
        x = ((x + b) ^ (x + (x % 3) + (x % 17) + b) ^ i) % 16776960
        if x % 117 == 0:
            k = (k + 1) % 1111
    return k


def _solve_ddos_guard(resp):
    if "<html>" not in resp.text[:500] or "get_jhash" not in resp.text:
        return False
    js_p = session.cookies.get("__js_p_")
    if not js_p:
        return False
    code = int(js_p.split(",")[0])
    jhash = _get_jhash(code)
    print(f"DDoS-Guard challenge: code={code} -> jhash={jhash}")
    session.cookies.set("__jhash_", str(jhash), domain="xn--d1ah4a.com", path="/")
    session.cookies.set("__jua_", quote(UA, safe=""), domain="xn--d1ah4a.com", path="/")
    return True


def get(url):
    resp = session.get(url, headers={"User-Agent": UA})
    for _ in range(3):
        if not _solve_ddos_guard(resp):
            break
        resp = session.get(url, headers={"User-Agent": UA})
    # the site is UTF-8; without a charset in Content-Type requests would decode text/* as Latin-1
    resp.encoding = "utf-8"
    return resp


def is_html_text(text: str):
    """An HTML page (404 or anti-bot) served instead of a script"""
    return text[:512].lstrip().lower().startswith(("<!doctype html", "<html"))


def clear_dir(path):
    try:
        rmtree(path)
    except FileNotFoundError:
        pass
    makedirs(path)


ORIGIN = environ.get("ITD_ORIGIN", "https://xn--d1ah4a.com").rstrip("/")
CDN_IN_BUNDLE = "https://cdn.xn--d1ah4a.com"  # how the bundle spells the CDN
CDN = environ.get("ITD_CDN", CDN_IN_BUNDLE).rstrip("/")  # where its files are downloaded from
FORCE = "--force" in argv

print("find scripts")
scripts = {}  # file name -> content, every <script src> of the page
page_html = get(ORIGIN).text
# Since 27.12 the page imports the bundle by a stable name and an import map points it at the current file:
# {"imports":{"/assets/acd6c….js":"/assets/a588….js"}}. The browser loads the target, so the target is saved
aliases = {}
for script in BeautifulSoup(page_html, "html.parser").find_all("script", attrs={"type": "importmap"}):
    try:
        for key, target in (loads(script.string or "{}").get("imports") or {}).items():
            if urlparse(key).path.startswith("/assets/") and urlparse(target).path.startswith("/assets/"):
                aliases[basename(urlparse(key).path)] = basename(urlparse(target).path)
    except ValueError:
        print("  warning: the import map is not JSON")
page_srcs = []
for script in BeautifulSoup(page_html, "html.parser").find_all("script"):
    src = script.attrs.get("src")
    if src:
        page_srcs.append(str(src))
    elif script.attrs.get("type") == "module":
        # an inline module: import "/assets/x.js"
        page_srcs += findall(r'(?:import|from)\s*["\'](/assets/[\w.-]+\.js)["\']', script.string or "")
for src in page_srcs:
    name = basename(urlparse(src).path)
    name = aliases.get(name, name)
    if name in scripts:
        continue
    print(f"found: /assets/{name}", end="")
    scripts[name] = get(f"{ORIGIN}/assets/{name}").text
    print(f", loaded {len(scripts[name].splitlines())} lines")
assert scripts, "No scripts found on the page"
# stylesheets and preloads the page links from /assets (the main stylesheet is linked only here, not from JS)
page_links = {}
for link in BeautifulSoup(page_html, "html.parser").find_all("link"):
    href = str(link.attrs.get("href") or "")
    path = urlparse(href).path
    if path.startswith("/assets/") and path.endswith((".css", ".js")) and basename(path) not in scripts:
        print(f"found: {href}", end="")
        page_links[basename(path)] = get(urljoin(f"{ORIGIN}/", href)).text
        print(f", loaded {len(page_links[basename(path)])} bytes")

# The main bundle is the script with the dependency map of the lazy chunks. Since 26.12 the page links only small
# loaders (checkpoint-observe-*.js and a loader that imports the bundle), so the scripts they reference are
# followed until the map turns up; the followed scripts are saved like the page's own
# "./x.js", "/assets/x.js", a full URL, or a bare "x.js" (new URL("x.js", import.meta.url)); misses are 404s
script_ref = re_compile(r'["\'`(](?:\./|/?assets/|https?://[^"\'`\s]*/assets/)?([\w.-]+\.js)["\'`)]')
loaded = dict(scripts)
queue = list(scripts)
while queue and not any("__vite__mapDeps" in c for c in scripts.values()):
    for name in script_ref.findall(loaded[queue.pop(0)]):
        name = aliases.get(name, name)
        if name in loaded:
            continue
        resp = get(f"{ORIGIN}/assets/{name}")
        if resp.status_code != 200 or is_html_text(resp.text):
            continue
        print(f"found: /assets/{name} (loaded by the page scripts), {len(resp.text.splitlines())} lines")
        loaded[name] = scripts[name] = resp.text
        queue.append(name)
base_script_name = next((n for n, c in scripts.items() if "__vite__mapDeps" in c), None)
assert base_script_name, f"the main bundle (__vite__mapDeps) was not found in {', '.join(scripts)} or the scripts they load"
base_script = scripts[base_script_name]
print(f"main bundle: {base_script_name}")

# Parse __vite__mapDeps file list: const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/..."])))=>...
deps_match = search(r"(\w+)\.f\|\|\(\1\.f=\[(.*?)\]\)", base_script)
assert deps_match, f"__vite__mapDeps not found in {base_script_name}"
dep_files = findall(r'"assets/([^"]+)"', deps_match.group(2))
print(
    f"found {len(dep_files)} dep files ({sum(1 for f in dep_files if f.endswith('.css'))} css, {sum(1 for f in dep_files if f.endswith('.js'))} js)"
)

# Parse lazy page imports: import("./x.js"),__vite__mapDeps([1,2]) or import("./x.js"),[] ... .then(e=>({default:e.Page}))
page_imports = {}
for js_file, indices_str, component_name in findall(
    r'import\("\./([^"]+)"\),(?:__vite__mapDeps\(\[([^\]]*)\]\)|\[\])\)\.then\(\w+=>\(\{default:\w+\.(\w+)\}\)\)',
    base_script,
):
    indices = [int(x.strip()) for x in indices_str.split(",") if x.strip()]
    page_imports[component_name] = {"js_file": js_file, "dep_indices": indices}
assert page_imports, f"No lazy page imports found in {base_script_name}"
# every dynamic import of the main bundle, pages or not
lazy_chunks = set(findall(r'import\("\./([^"]+)"\)', base_script))
# service workers live at the site root, not in /assets (e.g. /messenger-sw.js)
workers = set(findall(r'serviceWorker\s*\.register\(\s*"/([\w.-]+\.js)"', base_script))

print(f"found {len(page_imports)} pages: {', '.join(page_imports.keys())}")

# --- Events: separate apps outside the main bundle, archived in events/ (site paths; never cleaned, so ended
# events stay). Seeds: the portal API (Halloween: framePath, assetManifestUrl; winter: url), absolute paths in the
# page scripts that plug into the app (recap-attach.js -> /anniversary26/r08/entry.js), /public/events/* in the
# bundle, and events.txt. An event that is a route of the site (winter: /newyear, winterUI in the bundle) has
# its code in raw/ already. Runs before the early exit: an event can start without a new bundle.
EVENT_EXT = "js|mjs|css|html|json|webmanifest|png|svg|jpe?g|webp|gif|avif|ico|mp3|wav|ogg|mp4|webm|woff2?|ttf|otf|glb|gltf|bin|wasm|riv|lottie"
EVENT_SKIP = re_compile(r"^/(?:api|assets|cdn|uploads|@)(?:/|$)")
EVENT_LIMIT = 20000
# a hashed name never changes: "x-<8 chars of base64url>.png" (vite), "x.<hex>.js", "x-<hex>.json"
EVENT_HASHED = re_compile(r"(?:-(?![a-z]{8}\.)[\w-]{8}|[-.][0-9a-f]{8,})\.[a-z0-9]+$")
# Guessed paths that were not there: names in a script are tried against both the page and the script, and most
# of them are not files (sprite keys). Kept in events/missing.txt so later runs do not ask again (--force does).
EVENT_MISSING_FILE = join("events", "missing.txt")
event_missing = set()
if isfile(EVENT_MISSING_FILE) and not FORCE:
    with open(EVENT_MISSING_FILE, encoding="utf-8") as fl:
        event_missing = {line.strip() for line in fl} - {""}
event_seeds = {"/newyear"}
if isfile("events.txt"):
    with open("events.txt", encoding="utf-8") as fl:
        event_seeds |= {line.split("#")[0].strip() for line in fl} - {""}
for name, code in scripts.items():
    # an event loader imports the app's stores from the main bundle (checkpoint-observe, the captcha, does not)
    bundle_names = {base_script_name} | {k for k, v in aliases.items() if v == base_script_name}
    if name == base_script_name or not any(n in code for n in bundle_names):
        continue
    event_seeds |= {p for p in findall(r'["\'`](/[a-z0-9][\w-]*/[\w./-]*)["\'`]', code) if not EVENT_SKIP.match(p)}
event_seeds |= set(findall(r'["\'`](/public/events/[\w-]+)/?["\'`]', base_script))
# apps the bundle frames by a directory path: src:`/newyear/play/${q}`, `/newyear/play/?card=${e}`
event_seeds |= {p for p in findall(r'\bsrc\s*:\s*["\'`](/[a-z][\w-]*/(?:[a-z][\w-]*/)*(?:[\w-]+\.html?)?)(?:\$\{|\?|["\'`])', base_script) if not EVENT_SKIP.match(p)}
portal = get(f"{ORIGIN}/api/v1/portal")
if portal.status_code == 200 and portal.text.lstrip().startswith("{"):
    # a path, or an absolute URL of the site ("url": "https://xn--d1ah4a.com/newyear")
    found = set()
    try:
        portal_data = loads(portal.text)
    except ValueError:
        portal_data = {}
    # the values are JSON strings ("https:\/\/xn--d1ah4a.com\/newyear" in the raw text)
    portal_values = [v for k, v in portal_data.items() if k in ("framePath", "route", "url", "assetManifestUrl", "entry", "entryUrl")] if isinstance(portal_data, dict) else []
    for value in [v for v in portal_values if isinstance(v, str) and v]:
        target = urlparse(urljoin(f"{ORIGIN}/", value))
        if f"{target.scheme}://{target.netloc}" == ORIGIN and target.path not in ("", "/"):
            found.add(target.path)
    title = portal_data.get("title") if isinstance(portal_data, dict) else None
    event_seeds |= found
    print(f"portal: {(str(title) + ' ') if title and found else ''}{', '.join(sorted(found)) or 'no event'}")


def event_refs(url: str, page: str, text: str):
    """same-origin files a page, script, stylesheet or manifest of an event refers to; a string in a script
    (fetch, img.src) is relative to the page, an import to the script: both are tried"""
    refs = set(findall(r'(?:src|href|poster|data-src)\s*=\s*["\']([^"\'#?]+)', text))
    refs |= {u.split(",")[0].split(" ")[0] for u in findall(r'srcset\s*=\s*["\']([^"\']+)', text)}
    refs |= set(findall(r'url\(\s*["\']?([^"\')?#]+)', text))
    refs |= set(findall(r'@import\s+["\']([^"\']+)', text))
    refs |= set(findall(r'(?:import\s*\(|from\s*|import\s+)["\'`]([^"\'`]+)["\'`]', text))
    refs |= set(findall(rf'["\'`]((?:\.{{0,2}}/)?[\w./-]+\.(?:{EVENT_EXT}))["\'`]', text))
    for ref in refs:
        for base in {url, page}:
            target = urlparse(urljoin(base, ref.strip()))
            if target.scheme in ("http", "https") and f"{target.scheme}://{target.netloc}" == ORIGIN and not EVENT_SKIP.match(target.path):
                yield target.path


def event_file(path: str):
    """events/<site path>; a directory-like path (an HTML page) is saved as its index.html"""
    rel = path.strip("/")
    return join("events", rel, "index.html") if not search(r"\.[A-Za-z0-9]+$", rel) else join("events", rel)


# the site's own page names the main bundle (or its import-map name); a framed app such as the game does not
spa_markers = {base_script_name} | {k for k, v in aliases.items() if v == base_script_name}
# (site path, the page it belongs to)
event_queue = [(p, f"{ORIGIN}{p}" + ("" if search(r"\.[A-Za-z0-9]+$", p) or p.endswith("/") else "/")) for p in sorted(event_seeds)]
event_seen = set()
event_saved = 0
while event_queue and len(event_seen) < EVENT_LIMIT:
    path, page = event_queue.pop(0)
    if path in event_seen or path in event_missing:
        continue
    event_seen.add(path)
    target = event_file(path)
    # hashed names never change: a saved copy is reused
    if isfile(target) and EVENT_HASHED.search(path):
        with open(target, "rb") as fl:
            body = fl.read()
    else:
        resp = get(f"{ORIGIN}{path}")
        body = resp.content
        if resp.status_code == 404 and path not in event_seeds:
            event_missing.add(path)
        if resp.status_code != 200:
            continue
        # a page with the main page's scripts is the SPA itself (its route's code is in raw/)
        if target.endswith((".html", ".htm")) and (any(n in resp.text for n in spa_markers) or (target.endswith("index.html") and not is_html_text(resp.text))):
            if path in event_seeds and is_html_text(resp.text):
                print(f"  {path}: a route of the site, its code is in raw/")
            continue
        if not target.endswith((".html", ".htm")) and is_html_text(resp.text):
            event_missing.add(path)
            continue  # an HTML fallback served instead of the file
        makedirs(dirname(target), exist_ok=True)
        with open(target, "wb") as fl:
            fl.write(body)
        event_saved += 1
        print(f"  [events] {path}                    ", end="\r")
    if search(r"\.(?:html?|m?js|css|json|webmanifest)$", target):
        base = f"{ORIGIN}{path}" + ("/" if target.endswith("index.html") and not path.endswith("/") else "")
        if target.endswith("index.html"):
            page = base
        event_queue += [(p, page) for p in event_refs(base, page, body.decode("utf-8", "replace")) if p not in event_seen]
if event_missing:
    makedirs("events", exist_ok=True)
    with open(EVENT_MISSING_FILE, "w", encoding="utf-8") as fl:
        fl.write("\n".join(sorted(event_missing)) + "\n")
if event_queue:
    print(f"  warning: events: stopped at {EVENT_LIMIT} paths, {len(event_queue)} left")
print(f"events: {len(event_seeds)} seeds, {event_saved} files downloaded, {len(event_seen)} checked            ")

# The winter game (and maybe later apps) load parts of themselves as encrypted packs listed in a delivery manifest
# (<meta name="delivery" content="./sources-….json">): {"key", "steps": {step: [{hash, length, urls: [S3 link that
# expires, "https://cdn.xn--d1ah4a.com/static/content/<hash>"]}]}}. The key is in the manifest, so the packs are
# kept as they are: events/…/content/<hash>, from the CDN link that does not expire
pack_saved = pack_failed = 0
pack_missed = set()  # a pack listed by both manifests is asked for once
# The saved manifest is reused (a hashed name), so its signed S3 links have expired; some packs are only on S3
# (the CDN answers 404 and the game falls back to S3). Fresh links come from the site's current manifests.
fresh_pack_urls = None


def download_pack(urls, length):
    """the first complete answer of the links, and what the others answered"""
    tried = []
    for url in urls:
        host = urlparse(url).netloc
        try:
            resp = session.get(url, headers={"User-Agent": UA}, timeout=120)
        except Exception as error:
            tried.append(f"{host}: {type(error).__name__}")
            continue
        # "length" is the decrypted size (the file has a 16-byte tag more): a shorter file was cut off
        if resp.status_code != 200 or resp.content[:512].lstrip().lower().startswith((b"<!doctype html", b"<html")):
            tried.append(f"{host}: HTTP {resp.status_code}")
        elif isinstance(length, int) and len(resp.content) < length:
            tried.append(f"{host}: {len(resp.content)} of {length} bytes")
        else:
            return resp, tried
    return None, tried or ["no links"]


def fresh_urls(name: str):
    global fresh_pack_urls
    if fresh_pack_urls is None:
        fresh_pack_urls = {}
        for saved in glob_module.glob("events/**/sources-*.json", recursive=True):
            resp = get(f"{ORIGIN}/{relpath(saved, 'events').replace(chr(92), '/')}")
            try:
                data = loads(resp.text) if resp.status_code == 200 else {}
            except ValueError:
                continue
            for fresh in [i for items in (data.get("steps") or {}).values() for i in items]:
                fresh_pack_urls.setdefault(str(fresh.get("hash", "")), fresh.get("urls", []))
    return fresh_pack_urls.get(name, [])

for manifest in glob_module.glob("events/**/sources-*.json", recursive=True):
    try:
        with open(manifest, encoding="utf-8") as fl:
            steps = loads(fl.read()).get("steps") or {}
    except ValueError:
        print(f"  warning: {manifest} is not JSON")
        continue
    for item in [i for items in steps.values() for i in items]:
        name = str(item.get("hash", ""))
        cdn_url = next((u for u in item.get("urls", []) if u.startswith(f"{CDN_IN_BUNDLE}/static/content/")), None)
        if not search(r"^[a-f0-9]{64}$", name) or not cdn_url:
            continue
        target = join(dirname(manifest), "content", name)
        if isfile(target) or name in pack_missed:
            continue
        # the CDN first, then the signed S3 links of the site's current manifest
        resp, tried = download_pack([CDN + cdn_url[len(CDN_IN_BUNDLE):]], item.get("length"))
        if resp is None:
            resp, more = download_pack([u for u in fresh_urls(name) if not u.startswith(f"{CDN_IN_BUNDLE}/")], item.get("length"))
            tried += more
        if resp is None:
            pack_missed.add(name)
            pack_failed += 1
            print(f"  warning: pack {name[:12]}… ({item.get('kind', '?')}, {', '.join(tried)})")
            continue
        makedirs(dirname(target), exist_ok=True)
        with open(target, "wb") as fl:
            fl.write(resp.content)
        pack_saved += 1
        print(f"  [packs] {name[:16]}… {len(resp.content) // 1024} KB          ", end="\r")
if pack_saved or pack_failed:
    print(f"packs: {pack_saved} downloaded, {pack_failed} failed                    ")

# File names carry content hashes: the same set of names as in raw/ means nothing changed on the site
expected = set(scripts) | set(page_links) | set(dep_files) | lazy_chunks | workers | {info["js_file"] for info in page_imports.values()}
current = {basename(p) for p in glob_module.glob("raw/**/*", recursive=True) if not isdir(p)}
# (raw/ may hold more: chunks imported only by other chunks; a change there renames their importers too)
if expected <= current and glob_module.glob("decompiled/**/*.js", recursive=True) and isfile("static/index.html") and not FORCE:
    print("no changes: file hashes are the same as in raw/ (run with --force to update anyway)")
    exit(0)
if current:
    added = sorted(expected - current)
    print(f"changed files: {len(added)} new")
    for name in added:
        print(f"  + {name}")

# wakaru takes most of the run: a script that did not change keeps its decompiled copy (raw/x.js -> decompiled/x.js)
previous_js = {}
for old in glob_module.glob("raw/**/*.js", recursive=True):
    old_out = join("decompiled", relpath(old, "raw"))
    if isfile(old_out):
        with open(old, "rb") as fl_raw, open(old_out, "rb") as fl_out:
            previous_js[basename(old)] = (fl_raw.read(), fl_out.read())

print("clear old files")
clear_dir("raw")
clear_dir("decompiled")
for name, content in {**scripts, **page_links}.items():
    with open(f"raw/{name}", "w", encoding="utf-8") as fl:
        fl.write(content)

# Files used in 2+ pages go to raw/ root
dep_usage = Counter()
for info in page_imports.values():
    for idx in info["dep_indices"]:
        dep_usage[dep_files[idx]] += 1

shared_files = {f for f, count in dep_usage.items() if count > 1}
print(f"shared files (raw/): {', '.join(sorted(shared_files))}")

# Download files
# file_dest[filename] = 'raw' | 'raw/pagename'
file_dest = {}
downloaded = set()

for component_name, info in page_imports.items():
    page_dir = f"raw/{component_name.lower()}"
    makedirs(page_dir, exist_ok=True)

    js_file = info["js_file"]
    print(f"  [{component_name}] {js_file}                    ", end="\r")
    content = get(f"{ORIGIN}/assets/{js_file}").text
    with open(f"{page_dir}/{js_file}", "w", encoding="utf-8") as fl:
        fl.write(content)
    file_dest[js_file] = page_dir

    for idx in info["dep_indices"]:
        filename = dep_files[idx]
        # the main bundle under its import-map name: saved already, the stale file under that name is not wanted
        if aliases.get(filename, filename) in scripts:
            continue
        dest_dir = "raw" if filename in shared_files else page_dir
        dest_path = f"{dest_dir}/{filename}"

        if dest_path not in downloaded:
            downloaded.add(dest_path)
            print(f"  [{component_name}] {filename}                    ", end="\r")
            content = get(f"{ORIGIN}/assets/{filename}").text
            with open(dest_path, "w", encoding="utf-8") as fl:
                fl.write(content)

        if filename not in file_dest:
            file_dest[filename] = dest_dir

# Chunks that no page lists (lazy modules like the chats route or messengerMediaApi) and whatever they import
# "./x.js" imports, "assets/x.css" in a chunk's own dependency map, "/assets/x.js" workers (new URL(...))
chunk_ref = re_compile(r'["`(](?:\./|/?assets/)([\w.-]+\.(?:js|css))["`)]')
saved = {basename(p) for p in glob_module.glob("raw/**/*", recursive=True) if not isdir(p)}
pending = sorted((set(dep_files) | set(lazy_chunks)) - saved)
for js in glob_module.glob("raw/**/*.js", recursive=True):
    with open(js, "r", encoding="utf-8") as fl:
        pending += [n for n in chunk_ref.findall(fl.read()) if n not in saved]
for name in sorted(workers):
    resp = get(f"{ORIGIN}/{name}")
    if resp.status_code == 200:
        with open(f"raw/{name}", "w", encoding="utf-8") as fl:
            fl.write(resp.text)
        saved.add(name)
        file_dest[name] = "raw"
        pending += [n for n in chunk_ref.findall(resp.text) if n not in saved]
    else:
        print(f"  warning: /{name}: HTTP {resp.status_code}")
while pending:
    # a chunk importing the bundle by its import-map name gets the mapped file (saved already), not the stale one
    filename = pending.pop()
    filename = aliases.get(filename, filename)
    if filename in saved:
        continue
    saved.add(filename)
    print(f"  [chunks] {filename}                    ", end="\r")
    resp = get(f"{ORIGIN}/assets/{filename}")
    if resp.status_code != 200:
        print(f"  warning: {filename}: HTTP {resp.status_code}")
        continue
    with open(f"raw/{filename}", "w", encoding="utf-8") as fl:
        fl.write(resp.text)
    file_dest[filename] = "raw"
    if filename.endswith(".js"):
        pending += [n for n in chunk_ref.findall(resp.text) if n not in saved]

print("all files downloaded              ")

# --- Static files of the site: what a build of the client takes from the site besides JS/CSS ---
# static/ mirrors the site's paths: index.html, assets/ (images, sounds, fonts the bundle references, the chat
# reaction pictures), files the page loads from the site root, cdn/ (the CDN files and the UI icons).
# The same rules as itd-backend deploy/frontend/build.ts, so a build needs no access to the site.
BINARY_EXT = "png|svg|jpe?g|webp|gif|avif|ico|mp3|wav|ogg|mp4|webm|woff2?|ttf|otf|json|webmanifest"
static_ref = re_compile(rf"(?<![.\w/])/?assets/((?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_.-]+\.(?:{BINARY_EXT}))")
root_ref = re_compile(r'(?:href|src|content)="/(?!assets/|/)([^"?#]+\.[a-z0-9]+)"', IGNORECASE)
cdn_ref = re_compile(escape(CDN_IN_BUNDLE) + r"(/[A-Za-z0-9_./%-]+\.[a-z0-9]+)")
icon_call = re_compile(r'[(,][\w$]+,\{name:((?:[\w$.!]+\?)?"[a-z0-9_-]+"(?::"[a-z0-9_-]+")?)')
ICONS = "/public/assets/icons"

bundle = ""
for path in glob_module.glob("raw/**/*", recursive=True):
    if path.endswith((".js", ".css")):
        with open(path, "r", encoding="utf-8") as fl:
            bundle += fl.read() + "\n"

wanted = {}  # path under static/ -> (url, keep: an existing copy is reused)
for name in set(static_ref.findall(bundle)):
    wanted[f"assets/{name}"] = (f"{ORIGIN}/assets/{name}", True)
# the chat reaction pictures: their names are built in code (`reaction-${n}.webp`) from the picker's table
if "assets/messenger/artwork/reaction-${" in bundle:
    for number in set(findall(r'\{emoji:"[^"]*",title:"[^"]*",image:(\d+)\}', bundle)):
        wanted[f"assets/messenger/artwork/reaction-{number}.webp"] = (f"{ORIGIN}/assets/messenger/artwork/reaction-{number}.webp", True)
for name in set(root_ref.findall(page_html)):
    wanted[name] = (f"{ORIGIN}/{name}", False)
for path in set(cdn_ref.findall(bundle)):
    wanted[f"cdn{path}"] = (f"{CDN}{path}", False)
# UI icons: `${CDN}/public/assets/icons/<name>.svg`, names from calls like X(Icon,{name:a?"liked":"like"})
icons = set()
if f"{CDN_IN_BUNDLE}{ICONS}" in bundle:
    icons = {"like", "liked", "comment", "share"}
    for names in icon_call.findall(bundle):
        icons.update(findall(r'"([a-z0-9_-]+)"', names))
    for name in icons:
        wanted[f"cdn{ICONS}/{name}.svg"] = (f"{CDN}{ICONS}/{name}.svg", False)


def is_html(body: bytes):
    return body[:512].lstrip().lower().startswith((b"<!doctype html", b"<html", b"<head", b"<body"))


makedirs("static", exist_ok=True)
with open("static/index.html", "w", encoding="utf-8") as fl:
    fl.write(page_html)
static_saved = 0
static_failed = []
for path, (url, keep) in sorted(wanted.items()):
    target = join("static", path)
    if keep and isfile(target):
        continue
    print(f"  [static] {path}                    ", end="\r")
    resp = get(url)
    # an anti-bot page served instead of the file must not be saved as the file
    if resp.status_code != 200 or (not path.endswith((".html", ".htm")) and is_html(resp.content)):
        # most icon candidates are not icons: a 404 there is expected
        if not (path.startswith(f"cdn{ICONS}/") and resp.status_code == 404):
            static_failed.append(f"{path} (HTTP {resp.status_code})")
        continue
    makedirs(dirname(target), exist_ok=True)
    with open(target, "wb") as fl:
        fl.write(resp.content)
    static_saved += 1

# files the site no longer references
keep_paths = {"index.html", *wanted}
for path in glob_module.glob("static/**/*", recursive=True):
    rel = path[len("static/"):].replace("\\", "/")
    if not isdir(path) and rel not in keep_paths:
        remove(path)
print(f"static files: {len(wanted)} referenced, {static_saved} downloaded            ")
for item in static_failed:
    print(f"  warning: static/{item}")

# --- Decompile all JS in one wakaru call ---
for name in {**scripts, **page_links}:
    file_dest[name] = "raw"  # ensure the page scripts get moved to decompiled/
all_js_files = [
    f.replace("\\", "/") for f in glob_module.glob("raw/**/*.js", recursive=True)
]

reused_js = {}
for js in all_js_files:
    with open(js, "rb") as fl:
        same = previous_js.get(basename(js), (None,))[0] == fl.read()
    if same:
        reused_js[basename(js)] = previous_js[basename(js)][1]
fresh_js = [js for js in all_js_files if basename(js) not in reused_js]

print(f"decompiling {len(fresh_js)} JS files ({len(reused_js)} unchanged)...")
makedirs("decompiled_tmp", exist_ok=True)
if fresh_js:
    run(["wakaru", "unminify"] + fresh_js + ["-o", "decompiled_tmp/", "-f"], check=True)
for name, content in reused_js.items():
    with open(join("decompiled_tmp", name), "wb") as fl:
        fl.write(content)

# Find all files wakaru produced (may mirror directory structure)
produced = {
    basename(p): p.replace("\\", "/")
    for p in glob_module.glob("decompiled_tmp/**/*", recursive=True)
    if not isdir(p)
}

# Distribute to correct output directories
for filename, dest_dir in file_dest.items():
    if not filename.endswith(".js"):
        continue
    if filename not in produced:
        print(f"  warning: decompiled file not found: {filename}")
        continue
    out_dir = dest_dir.replace("raw", "decompiled", 1)
    makedirs(out_dir, exist_ok=True)
    move(produced[filename], f"{out_dir}/{filename}")

rmtree("decompiled_tmp", ignore_errors=True)
print("JS decompiled")

# --- Format all CSS with cssbeautifier (pure Python, no npx) ---
all_css_files = glob_module.glob("raw/**/*.css", recursive=True)
print(f"formatting {len(all_css_files)} CSS files...")
for css_file in all_css_files:
    filename = basename(css_file)
    dest_dir = file_dest.get(filename, "raw")
    out_dir = dest_dir.replace("raw", "decompiled", 1)
    makedirs(out_dir, exist_ok=True)
    with open(css_file, "r", encoding="utf-8") as f:
        content = f.read()
    content = re_sub(r"\s*\{\s*", " {\n    ", content)
    content = re_sub(r";\s*", ";\n    ", content)
    content = re_sub(r"\s*\}\s*", "\n}\n", content)
    with open(f"{out_dir}/{filename}", "w", encoding="utf-8") as f:
        f.write(content.strip())
print("CSS formatted")

# --- Extract SVGs from all raw JS files ---
# print('extracting SVGs...')
# makedirs('decompiled/svg', exist_ok=True)
# svg_count = 0
# seen_svgs = set()

# for js_file in glob_module.glob('raw/**/*.js', recursive=True):
#     with open(js_file, 'r', encoding='utf-8') as f:
#         content = f.read()
#     svgs = extract_svgs(content)
#     stem = basename(js_file).replace('.js', '')
#     for i, xml in enumerate(svgs):
#         if xml in seen_svgs:
#             continue
#         seen_svgs.add(xml)
#         suffix = f'_{i + 1}' if len(svgs) > 1 else ''
#         with open(f'decompiled/svg/{stem}{suffix}.svg', 'w', encoding='utf-8') as f:
#             f.write(f'<?xml version="1.0" encoding="utf-8"?>\n{xml}\n')
#         svg_count += 1

# print(f'extracted {svg_count} SVGs')
print("done")
