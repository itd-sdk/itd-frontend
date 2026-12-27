import {
  itdChatRuntime,
  u,
  d,
  A,
  a6,
  bG,
  h,
  b8,
  bA,
  b6,
  aB,
  cr as cr_1,
  bK,
  q,
  cs as cs_1,
  ct,
  av as ie,
  as as Pe,
  cu as Vn,
  ag as Gn,
  cv as Vs,
  S as Ve,
  cw as Gs,
  $ as pt,
  cx as xt,
  aF as Ae,
  cy as dr,
  cz as wn,
  cA as Xs,
  cB as Ks,
  cp as Ys,
  cC as hr,
  cD as kn,
  cE as es,
  cF as ts,
  cG as un,
  cH as yn,
  ar as At,
  cI as Js,
  aV as ns,
  bB as dn,
  ax as kt,
  B as Lt,
  b0 as hn,
  cJ as In,
  cK as Qs,
  cL as Xn,
  cM as Zs,
  ae as rs,
  cN as ei,
  cO as ss,
  az as ti,
  cP as Ln,
  cQ as ni,
  K as yt,
  cR as it,
  cS as Kn,
  cT as is,
  cU as Ce,
  cV as Mt,
  cW as Yn,
  cX as Bt,
  cY as os,
  b4 as as,
  cZ as Jn,
  c_ as en,
  bb as cn,
  c$ as Ct,
  aH as Pt,
  d0 as Qn,
  d1 as Kt,
  d2 as Yt,
  d3 as ri,
  d4 as fr,
  b1 as si,
  aA as tn,
  d5 as mr,
  d6 as Pn,
  d7 as cs,
  c1 as ii,
  d8 as oi,
  d9 as pr,
  da as ai,
  be as Zn,
  bd as Zt,
  bg as er,
  db as ls,
  dc as ci,
  dd as li,
  de as gr,
  df as ui,
  dg as di,
  dh as hi,
  di as fi,
  dj as Dn,
  dk as mi,
  dl as pi,
  dm as gi,
  bJ as vi,
  dn as bi,
  aL as tr,
  dp as Bn,
  dq as vr,
  dr as _n,
  ds as br,
  b8 as yi,
  du as yr,
  dv as us,
  dw as wi,
  dx as ki,
  b9 as wr,
  dy as Ci,
  dz as Ni,
  dA as kr,
  dB as Si,
  dC as Ei,
  dD as Mi,
  aY as ds,
  aq as xi,
  dE as Cr,
  b7 as fn,
  dF as Nr,
  dG as Ri,
  dH as Ti,
  bP as hs,
  dI as $i,
  bN as fs,
  dJ as Ai,
  dK as ms,
  dL as Ii,
  dM as Li,
  dN as Pi,
  dO as Di,
  ay as Bi,
  U as _i,
  bp as Fi,
  dP as Oi,
  dQ as Cn,
  dR as ji,
  dS as zi,
  dT as Jt,
  dU as Hi,
  ca as Wi,
} from "./acd6c615252e26f5ceb.js";

import { u as nr, a as ps, subscribePeerProfilePoll } from "./ac507e9b46e111b73e6.js";
import { I as Fn } from "./aa18469a7ad27fdbc86.js";
import { s as gs } from "./afd33ff534685c695eb.js";
import { I as rr } from "./a8862de16b7cb72d51b.js";
import { I as Sr } from "./a57dc2094d407277f2f.js";
import { I as vs } from "./a8db40fada1b1f3de12.js";
import { I as qi } from "./a75571c636e6ae7ce02.js";
import { I as Ui } from "./ad32c02eee70d6f730f.js";
import { I as Vi } from "./a1a8df741606982c1c7.js";
import { MAX_FILE_SIZE as Gi } from "./afde089694c4666e273.js";
const itdStickers = ((chatRuntime) => {
  const picker = (() => {
    const {
      defineProperty,
      getOwnPropertyDescriptor,
      getOwnPropertyNames
    } = Object;

    const Ce = Object.prototype.hasOwnProperty;

    const Le = (e, c) => {
        for (const d in c) {
          defineProperty(e, d, { get: c[d], enumerable: true });
        }
      };

    const je = (e, c, d, t) => {
      if ((c && typeof c == "object") || typeof c == "function") {
        for (let n of getOwnPropertyNames(c)) {
          if (!Ce.call(e, n) &&
            n !== d) {
            defineProperty(e, n, {
              get: () => c[n],
              enumerable: !(t = getOwnPropertyDescriptor(c, n)) || t.enumerable,
            });
          }
        }
      }
      return e;
    };

    const xe = e => je(defineProperty({}, "__esModule", { value: true }), e);
    const Ae = {};
    Le(Ae, {
      MessageSticker: () => ze,
      StickerPackHost: () => De,
      StickerPicker: () => Te,
      getSticker: () => _,
      hideStickers: () => F,
      refreshStickerStatus: () => Y,
      rememberCatalogStickers: () => ee,
      stickerCountLabel: () => B,
      stickerFallbackText: () => be,
      stickerFromEntities: () => Ne,
      stickerMessage: () => Me,
      stickerUrl: () => Z,
      useCanOpenStickerPack: () => He,
      useStickerAvailability: () => Re,
      useStickersEnabled: () => O,
    });

    const K = ({ size = 24 }) => <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"><path
        d="M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round" /><path
        d="M6 6L18 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round" /></svg>;

    const Ie_1 = ({ size = 24 }) => <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">{<path
        d="M15 18L9 12L15 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round" />}</svg>;

    const Re_1 = ({ size = 24 }) => <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">{<path
        d="M9 18L15 12L9 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round" />}</svg>;

    const s = {
      panel: "itdPack_panel",
      toolbar: "itdPack_toolbar",
      lane: "itdPack_lane",
      rail: "itdPack_rail",
      packTab: "itdPack_packTab",
      tool: "itdPack_tool",
      arrow: "itdPack_arrow",
      packLink: "itdPack_packLink",
      stickerList: "itdPack_stickerList",
      grid: "itdPack_grid",
      cover: "itdPack_cover",
      icon: "itdPack_icon",
      gridSticker: "itdPack_gridSticker",
      message: "itdPack_message",
      fallback: "itdPack_fallback",
      messageSticker: "itdPack_messageSticker",
      packDetails: "itdPack_packDetails",
      packHeading: "itdPack_packHeading",
      close: "itdPack_close",
      packGrid: "itdPack_packGrid",
      packNotice: "itdPack_packNotice",
      packFooter: "itdPack_packFooter",
      dialog: "itdPack_dialog",
      library: "itdPack_library",
      libraryHeader: "itdPack_libraryHeader",
      catalog: "itdPack_catalog",
      catalogRow: "itdPack_catalogRow",
      packDescription: "itdPack_packDescription",
      previewSlot: "itdPack_previewSlot",
      previewClip: "itdPack_previewClip",
      preview: "itdPack_preview",
      action: "itdPack_action",
      status: "itdPack_status",
    };
    function D(e, c, d = true) {
      useLayoutEffect(() => {
        let t = e.current;
        if (!d || !t) {
          return;
        }
        let n = c === "horizontal";
        let m = n ? "clientX" : "clientY";
        let o = n ? "scrollLeft" : "scrollTop";
        let f;
        let r = false;
        function h(l) {
          if (!t || l.pointerType !== "mouse" || l.button !== 0) {
            return;
          }
          r = false;
          let j = t.getBoundingClientRect();

          if (l.clientX < j.left + t.clientWidth && l.clientY < j.top + t.clientHeight && (!n ? t.scrollHeight <= t.clientHeight : t.scrollWidth <= t.clientWidth)) {
            (f = { pointerId: l.pointerId, coordinate: l[m], offset: t[o] });
          }
        }
        function u(l) {
          if (!t || !f || l.pointerId !== f.pointerId) {
            return;
          }
          if (!(l.buttons & 1)) {
            g();
            return;
          }
          let j = f.coordinate - l[m];
          if (!r) {
            if (Math.abs(j) < 5) {
              return;
            }
            (r = true);
            t.setPointerCapture(l.pointerId);
            t.setAttribute("data-dragging", "");
          }
          t[o] = f.offset + j;
        }
        function g() {
          (f = undefined);
          t?.removeAttribute("data-dragging");
        }
        function w() {
          if (!r) {
            (f = undefined);
          }
        }
        function L(l) {
          if (r && l.detail !== 0) {
            l.stopPropagation();
            (r = false);
          }
        }
        t.addEventListener("pointerdown", h);
        t.addEventListener("pointermove", u);
        t.addEventListener("pointerup", g);
        t.addEventListener("pointercancel", g);
        t.addEventListener("pointerleave", w);
        t.addEventListener("lostpointercapture", g);
        t.addEventListener("click", L, true);

        return () => {
          t.removeEventListener("pointerdown", h);
          t.removeEventListener("pointermove", u);
          t.removeEventListener("pointerup", g);
          t.removeEventListener("pointercancel", g);
          t.removeEventListener("pointerleave", w);
          t.removeEventListener("lostpointercapture", g);
          t.removeEventListener("click", L, true);
          g();
        };
      }, [c, d, e]);
    }
    function De_1({ children, count, activeId }) {
      let TRef = useRef(null);
      let NRef = useRef(null);
      D(NRef, "horizontal");

      useLayoutEffect(() => {
        let o = TRef.current;
        let f = NRef.current;
        if (!o || !f) {
          return;
        }
        function r() {
          if (!o || !f) {
            return;
          }
          let u = f.scrollWidth - f.clientWidth;

          o.toggleAttribute(
            "data-overflow",
            f.scrollWidth > o.clientWidth + 1
          );

          o.toggleAttribute("data-before", f.scrollLeft > 1);
          o.toggleAttribute("data-after", f.scrollLeft < u - 1);
        }
        r();
        let h = new ResizeObserver(r);
        h.observe(f);
        h.observe(o);
        f.addEventListener("scroll", r, { passive: true });

        return () => {
          h.disconnect();
          f.removeEventListener("scroll", r);
        };
      }, [count]);

      useLayoutEffect(() => {
        let o = NRef.current;
        if (!o) {
          return;
        }
        function f(r) {
          if (!o ||
          r.ctrlKey ||
          r.metaKey ||
          !r.cancelable ||
          Math.abs(r.deltaX) >= Math.abs(r.deltaY)) {
            return;
          }

          let h =
              r.deltaMode === 1 ? 16 : r.deltaMode === 2 ? o.clientWidth : 1;

          let u = o.scrollLeft;
          (o.scrollLeft += r.deltaY * h);

          if (o.scrollLeft !== u) {
            r.preventDefault();
          }
        }
        o.addEventListener("wheel", f, { passive: false });

        return () => o.removeEventListener("wheel", f);
      }, []);

      useLayoutEffect(() => {
        let o = NRef.current;
        let f = o?.querySelector('[aria-pressed="true"]');
        if (!o || !f) {
          return;
        }
        let r = o.getBoundingClientRect();
        let h = f.getBoundingClientRect();
        let u = o.scrollLeft > 1 ? 24 : 0;

        if (h.left < r.left + u) {
          (o.scrollLeft += h.left - r.left - u);
        } else if (h.right > r.right - 12) {
          (o.scrollLeft += h.right - r.right + 12);
        }
      }, [activeId, count]);

      function m(o) {
        let f = NRef.current;
        if (!f) {
          return;
        }
        let r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        f.scrollBy({
          left: o * f.clientWidth * 0.8,
          behavior: r ? "auto" : "smooth",
        });
      }
      return (
        <div ref={TRef} className={s.lane}><button
            type="button"
            className={s.arrow}
            aria-label={"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0435 \u043D\u0430\u0431\u043E\u0440\u044B"}
            onClick={() => m(-1)}>{<Ie_1 size={16} />}</button><div
            ref={NRef}
            className={s.rail}
            aria-label={"\u041C\u043E\u0438 \u043D\u0430\u0431\u043E\u0440\u044B \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432"}
            role="group">{children}</div><button
            type="button"
            className={s.arrow}
            aria-label={"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0435 \u043D\u0430\u0431\u043E\u0440\u044B"}
            onClick={() => m(1)}>{<Re_1 size={16} />}</button></div>
      );
    }
    const oe = {
      stickers: [
        {
          id: "chechik/01",
          emoji: "\u{1F635}\u200D\u{1F4AB}",
          name: "\u0413\u043E\u043B\u043E\u0432\u0430 \u043A\u0440\u0443\u0433\u043E\u043C",
          imageUrl:
            "/assets/stickers/f00b72e64f3a343ed1f3d213afae0f9b2752eaaa9878d67b90a061e9febe5e71.webp",
          previewUrl:
            "/assets/stickers/b5dd0e6702945f5add12901974f29a734a3c007a6efb62fbf437a7ab6bb39bc8.webp",
        },
        {
          id: "chechik/02",
          emoji: "\u{1F380}",
          name: "\u0411\u0430\u043D\u0442\u0438\u043A",
          imageUrl:
            "/assets/stickers/57d9ebfe3d5b0a06a28c913c325745c0c4b86e80429434a2c7f7c692944301be.webp",
          previewUrl:
            "/assets/stickers/9d07cfa56434217f2d8486e75ff64c6468446b615a5ab3d0762856c72e32e0be.webp",
        },
        {
          id: "chechik/03",
          emoji: "\u{1F979}",
          name: "\u041D\u0443 \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430",
          imageUrl:
            "/assets/stickers/bfa690260d20a7de000fa840551955431be1d696e7758572aef88136fea3eeaf.webp",
          previewUrl:
            "/assets/stickers/4f4379ddef972c8e8e45938e7ba5a1e1d25b989796fa0cd2b3f5f24b12df8157.webp",
        },
        {
          id: "chechik/04",
          emoji: "\u{1F924}",
          name: "\u0421\u043B\u044E\u043D\u043A\u0438 \u0442\u0435\u043A\u0443\u0442",
          imageUrl:
            "/assets/stickers/f302f3806efdc6980175ff20ce240a342b991ee7fc7a97fc768a0f137e159775.webp",
          previewUrl:
            "/assets/stickers/40567e7a28d1ca5e190df3012648b75cd992b4539808b00dbac3ef16f53a6d68.webp",
        },
        {
          id: "chechik/05",
          emoji: "\u2764\uFE0F",
          name: "\u0421\u0435\u0440\u0434\u0446\u0435",
          imageUrl:
            "/assets/stickers/d1627f1397b9b45200e96a2ef72dddb845bc0a95a3cf6ebe74fc59f60af66388.webp",
          previewUrl:
            "/assets/stickers/64ef3910f14ef5f62332552439a5d77c90335335568151c8f1f5ad34cd08a4a2.webp",
        },
        {
          id: "chechik/06",
          emoji: "\u{1F497}",
          name: "\u0421 \u043B\u044E\u0431\u043E\u0432\u044C\u044E",
          imageUrl:
            "/assets/stickers/eb88e1877be1c289dd893d7724dab0f362ef3ccf755f49f60b2fd5b6430781f9.webp",
          previewUrl:
            "/assets/stickers/e6a732c0abaf8efeffa26a4096582f346c7260a7140e1a993812a4c081d139a9.webp",
        },
        {
          id: "chechik/07",
          emoji: "\u{1F44D}",
          name: "\u041E\u0434\u043E\u0431\u0440\u044F\u044E",
          imageUrl:
            "/assets/stickers/f1c46003b61b1e887d388c0161554decf6160d55bb3378aeb0578a643e50a63b.webp",
          previewUrl:
            "/assets/stickers/c583bdb72a2bad5bdcf4079551b7507101e7b05ed1718fb47d942f03a42a5275.webp",
        },
        {
          id: "chechik/08",
          emoji: "\u{1F44E}",
          name: "\u041D\u0435 \u043E\u0434\u043E\u0431\u0440\u044F\u044E",
          imageUrl:
            "/assets/stickers/46e5d98c7b1b1605f0fd036f643df8d6cc79dd0243c4cb389841b25a523edb2e.webp",
          previewUrl:
            "/assets/stickers/bfc173cf5e497a4e1bac0aec5ef5b0a5363cc91ec4518f8c7f89e3c0fc85b608.webp",
        },
        {
          id: "chechik/09",
          emoji: "\u{1F621}",
          name: "\u042F \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u043B",
          imageUrl:
            "/assets/stickers/5c7671e7ac77ad73a79c816d1c58635df3fff852b0453252c3807426bd02f598.webp",
          previewUrl:
            "/assets/stickers/73fd986b03c6e85fd737cc22612d5db45add4214502fd8ee5e4a8532dfa481c0.webp",
        },
        {
          id: "chechik/10",
          emoji: "\u{1F611}",
          name: "\u0411\u0435\u0437 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0435\u0432",
          imageUrl:
            "/assets/stickers/37ab035684f676e6daf1ae05d67da6a2d70a26555b1a60cd4c86fc57d634280d.webp",
          previewUrl:
            "/assets/stickers/a6f0b08330ea688fe60eb6c3755d54d6d6d733652c8bbe9820319e99e75736f5.webp",
        },
        {
          id: "chechik/11",
          emoji: "\u{1F62B}",
          name: "\u041D\u0443 \u043F\u043E\u0447\u0435\u043C\u0443",
          imageUrl:
            "/assets/stickers/00265c8354239625037f785a17f1ccee210289b87046e74ec4b7148f77f1d2d3.webp",
          previewUrl:
            "/assets/stickers/4f8d10b4a56e9b701523045ce8f091af81ea0dd58291bb1b7ff626e15a25a638.webp",
        },
        {
          id: "chechik/12",
          emoji: "\u{1F633}",
          name: "\u0412 \u0441\u0442\u0443\u043F\u043E\u0440\u0435",
          imageUrl:
            "/assets/stickers/62f0559e2811b4c1bfee99924542929d336e8ee615ea6a145847d4552f6ebe68.webp",
          previewUrl:
            "/assets/stickers/0a6c004e98e3a7602f433ce957812f9060d5531c980aec1a3ac9ca68e12448f5.webp",
        },
        {
          id: "chechik/13",
          emoji: "\u{1F97A}",
          name: "\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u0433\u043B\u0430\u0437\u0430",
          imageUrl:
            "/assets/stickers/a2f36c40e5f8f41f9079230b62e53760fd7347e5f493871c0c891d8a778b4217.webp",
          previewUrl:
            "/assets/stickers/0b71d95cfae9dff9f630e602632166561888ddc73c97b140b4fd53a79590f490.webp",
        },
        {
          id: "chechik/14",
          emoji: "\u{1F3AD}",
          name: "\u0423\u043B\u044B\u0431\u0430\u044E\u0441\u044C, \u0430 \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u043B\u0430\u0447\u0443",
          imageUrl:
            "/assets/stickers/a0766ee35f9d90aabae12fb46abbbf48ac9146e33d518dadc30ae83817a394e6.webp",
          previewUrl:
            "/assets/stickers/9600bd7ad3c0407ddbcff324b3e640699c821ef2b0c4839721637daff8b72d74.webp",
        },
        {
          id: "chechik/15",
          emoji: "\u{1F618}",
          name: "\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u043F\u043E\u0446\u0435\u043B\u0443\u0439",
          imageUrl:
            "/assets/stickers/ae7d99a2f4f2cd5e2fd2b0e5cb8051e12135d28e80d454d0ef9835a62fcf6dca.webp",
          previewUrl:
            "/assets/stickers/f945787e82e9953f5e9ec87492aa2da6a8a16d098fe88dfacba8e2b36aba9606.webp",
        },
        {
          id: "chechik/16",
          emoji: "\u{1F630}",
          name: "\u041D\u0435 \u043F\u043E \u0441\u0435\u0431\u0435",
          imageUrl:
            "/assets/stickers/86d4c982a25fab63aa2922da91707a8586e3761d540a9bd3efdfff5470226feb.webp",
          previewUrl:
            "/assets/stickers/8e762de8f2c7bbb0756349bd00bc021ca04db62be17818ac90405f63a511c9ed.webp",
        },
        {
          id: "chechik/17",
          emoji: "\u{1F937}",
          name: "\u041A\u0442\u043E \u0436 \u0437\u043D\u0430\u0435\u0442",
          imageUrl:
            "/assets/stickers/f0771220bef55bf3a0a3608aa7f749748b53ed226eb5b161a5b0ec5dce64b303.webp",
          previewUrl:
            "/assets/stickers/ae3a7f343f2370e377babb0a1c7a955cbb9ae3a6c0971e02c41db661759057d7.webp",
        },
        {
          id: "chechik/18",
          emoji: "\u{1F921}",
          name: "\u041A\u043B\u043E\u0443\u043D",
          imageUrl:
            "/assets/stickers/611cd2ea2bcddc55f538ec39c964481267d94e983c0ecc7725d51aa987295f91.webp",
          previewUrl:
            "/assets/stickers/22bdc90d55abbf838df4e592c8ef439b30c1d4c28a59e8a05ae74c83b06b4dae.webp",
        },
        {
          id: "chechik/19",
          emoji: "\u{1F605}",
          name: "\u041D\u0435\u0440\u0432\u043D\u0430\u044F \u0443\u043B\u044B\u0431\u043A\u0430",
          imageUrl:
            "/assets/stickers/f698fb087f079141cb580a9914f42349f14a07d4817b0fba17ab6f3f34147691.webp",
          previewUrl:
            "/assets/stickers/b5645365597d3b013fa6754ba84ebac311fb12ae0f992881a99512e8008a6bf9.webp",
        },
        {
          id: "chechik/20",
          emoji: "\u{1F4AA}",
          name: "\u0421\u0438\u043B\u0430\u0447",
          imageUrl:
            "/assets/stickers/d00a101c9de93663b2987be9e935d48c4161a63f882aec4b0b6d291684a5b1fe.webp",
          previewUrl:
            "/assets/stickers/6d4ddc220b64ae86fb46feb5bfea4bf4e93806e11b8e9200d711f4245ba142c5.webp",
        },
        {
          id: "chechik/21",
          emoji: "\u{1F62C}",
          name: "\u0417\u0443\u0431\u044B \u0441\u0432\u0435\u043B\u043E",
          imageUrl:
            "/assets/stickers/7fefa0d480e805542808d5b30efef6a5362392a576a9ac01bb4f9f3173998293.webp",
          previewUrl:
            "/assets/stickers/7c64b483773749738fb67a60059f9820e220d768866472ec1441d3fc469a9dcb.webp",
        },
        {
          id: "chechik/22",
          emoji: "\u{1F928}",
          name: "\u041F\u043E\u0434\u043E\u0437\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E",
          imageUrl:
            "/assets/stickers/4a2118a3685f3b4d80c0adce5161ff7dd893d90e6c6d4f9a653a4893c0962b01.webp",
          previewUrl:
            "/assets/stickers/aef9503956633c30eae273064b584dc757a2d80656388126874f5554a7c9f9a6.webp",
        },
        {
          id: "chechik/23",
          emoji: "\u{1F382}",
          name: "\u0421 \u0434\u043D\u0451\u043C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
          imageUrl:
            "/assets/stickers/f3d8385ce1867fc45d1cfb771199045fb229851439581ebc573d0e398e9fa2dd.webp",
          previewUrl:
            "/assets/stickers/4743bbdfe9af50a24823e4f0df43870b564d3abe51a5a223cd05b757b8ad09e7.webp",
        },
        {
          id: "chechik/24",
          emoji: "\u{1FAE0}",
          name: "\u041F\u0440\u0438\u043B\u0451\u0433",
          imageUrl:
            "/assets/stickers/ce82efa205c8a49476d2726466ba1af2ad15b9c475d50099bfc83bb2884c030a.webp",
          previewUrl:
            "/assets/stickers/ec2b671fe274f60842448b0c66af2494c4908f75823e08f3095b3005b85f5983.webp",
        },
        {
          id: "chechik/25",
          emoji: "\u{1F3A7}",
          name: "\u041C\u0443\u0437\u044B\u043A\u0430 \u0432 \u043D\u0430\u0443\u0448\u043D\u0438\u043A\u0430\u0445",
          imageUrl:
            "/assets/stickers/37ac318de9a87361e8dbdad2bcc70d67ccca4d9302751859022b0d55716016e5.webp",
          previewUrl:
            "/assets/stickers/af37bf61bb2e41dcd6e61436327b90de345ad9f10286b0776c25f1a2c2f28afd.webp",
        },
        {
          id: "chechik/26",
          emoji: "\u{1F60E}",
          name: "\u041A\u0440\u0443\u0442\u044B\u0435 \u043E\u0447\u043A\u0438",
          imageUrl:
            "/assets/stickers/108b9edbf5b74bc865c91722e0a4c1e8b44d32144cccff7c84f20c6360642ce6.webp",
          previewUrl:
            "/assets/stickers/fb57f91ce3e5c82b1346c3e14caf3433a39f5a27181a053df70c7960752e94a9.webp",
        },
        {
          id: "chechik/27",
          emoji: "\u{1F62D}",
          name: "\u041B\u0443\u0436\u0430 \u0441\u043B\u0451\u0437",
          imageUrl:
            "/assets/stickers/bcd3f8cf9710e3ee0608f77ec1c7724c969fb0c9a4adbf861eedde7575a8db47.webp",
          previewUrl:
            "/assets/stickers/639c3c36c804120d0a7cc5ef44919611a16fb739700e67ec936d219c74644424.webp",
        },
        {
          id: "chechik/28",
          emoji: "\u{1F480}",
          name: "\u0412\u0441\u0451, \u043C\u0435\u043D\u044F \u043D\u0435\u0442",
          imageUrl:
            "/assets/stickers/756b737d1f2461ecab591c57b36f9764978ca96fe260d7d6b4b3572c5b6da922.webp",
          previewUrl:
            "/assets/stickers/4d0ec85e733fcaa7971c2df425d8064f64882786b86c2a74c851d64a17919b88.webp",
        },
        {
          id: "chechik/29",
          emoji: "\u{1F6AC}",
          name: "\u041F\u0435\u0440\u0435\u043A\u0443\u0440",
          imageUrl:
            "/assets/stickers/42055eabcbfe6afa501d2b9ca94a66986064a1d2eb960e799acdae229bf76de3.webp",
          previewUrl:
            "/assets/stickers/419e76676ccbf43c881ba366bc8f8acb3655d8c8713a2ed5cdfcaf55d3a55bfc.webp",
        },
        {
          id: "chechik/30",
          emoji: "\u{1F4F1}",
          name: "\u0427\u0442\u043E \u0442\u0430\u043C \u0432 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435",
          imageUrl:
            "/assets/stickers/81da811aaac883acbcc051c23dca9196ab65988d53a8e2206bdcfd996c475272.webp",
          previewUrl:
            "/assets/stickers/d8e54d5b4c4ad0a1eec485376cf6b8fb94cb132984732dde97e3ef700993ee4f.webp",
        },
        {
          id: "chechik/31",
          emoji: "\u{1F60A}",
          name: "\u0421\u043C\u0443\u0449\u0451\u043D\u043D\u0430\u044F \u0443\u043B\u044B\u0431\u043A\u0430",
          imageUrl:
            "/assets/stickers/850029b00da6664c26539a30671bed70fe8c216539e16d935e4942077b82f80f.webp",
          previewUrl:
            "/assets/stickers/e96843a0d6938da7687f88a7c2fc73a618d2e84e7b6a261dc4fbdd8ad75a36ae.webp",
        },
        {
          id: "chechik/32",
          emoji: "\u{1F628}",
          name: "\u0423\u0436\u0430\u0441",
          imageUrl:
            "/assets/stickers/c0342b0cb06ac907fb6fb1d49ef51c2cf74fa249cdce10bdb41998cb888fdb3f.webp",
          previewUrl:
            "/assets/stickers/9eff179d7d823f26a65f08e31e24f42dbe3a45b712de7002a080a04266023482.webp",
        },
        {
          id: "chechik/33",
          emoji: "\u{1F631}",
          name: "\u041A\u0440\u0438\u043A",
          imageUrl:
            "/assets/stickers/c8b6ab7aec940c848ac62308a5eeeb2cc360ab8c6de342d57a5ce0381c9e6c6e.webp",
          previewUrl:
            "/assets/stickers/1b21e9cdf7334c426a700d5454eea275d98dc96d54224a622b308112ed87d5dc.webp",
        },
        {
          id: "chechik/34",
          emoji: "\u{1F60F}",
          name: "\u041A\u043E\u0432\u0430\u0440\u043D\u044B\u0439 \u043F\u043B\u0430\u043D",
          imageUrl:
            "/assets/stickers/841e0a3ff407aa9b5bcc7a799a78728ec7b6a5c7b38d6809bac0d4095039d7f6.webp",
          previewUrl:
            "/assets/stickers/4e910719fd9b45983fedc011a88c85340a5b1d64c7114b048a3fb9e2850e5a43.webp",
        },
        {
          id: "chechik/35",
          emoji: "\u{1F913}",
          name: "\u0412\u043E\u043E\u0431\u0449\u0435-\u0442\u043E",
          imageUrl:
            "/assets/stickers/783ee9f668227400cac5a0629347e43f914b9a321d9e99badb0b5e7bdf01805b.webp",
          previewUrl:
            "/assets/stickers/7a9c48539d5f0a6b41f962093a22c39d5a9b71ac516b30c0ae7a2b8f8dbbfd64.webp",
        },
        {
          id: "chechik/36",
          emoji: "\u{1F48E}",
          name: "\u0412\u043E\u0442 \u044D\u0442\u043E \u0430\u043B\u043C\u0430\u0437",
          imageUrl:
            "/assets/stickers/7362ac76188fa545ea8d06057812f84728d637a5da422a30517e8652746053cc.webp",
          previewUrl:
            "/assets/stickers/443b6112b36852963c73517d19f6a120a3a625492547dd1e11b04724691059f0.webp",
        },
        {
          id: "chechik/37",
          emoji: "\u2753",
          name: "\u0427\u0435\u0433\u043E",
          imageUrl:
            "/assets/stickers/cd693c57bf82a02aea43e9fecf16c887758f4eb5953466fc6752bdf10b73ec50.webp",
          previewUrl:
            "/assets/stickers/cd2409d69fd49455f8308f5fa5f296152c12604ea05bf2f4fb84faab1beed652.webp",
        },
        {
          id: "chechik/38",
          emoji: "\u{1F92D}",
          name: "\u0425\u0438\u0445\u0438\u043A\u0430\u044E",
          imageUrl:
            "/assets/stickers/6720cdff0849e92976a2b73b9ecdc6e767a533f8f8dd5a84630da66e5c4b1025.webp",
          previewUrl:
            "/assets/stickers/fd643c78bcecfd8b294090a3b3c134ce4f6886bd535ff0d46c214c0237c1a643.webp",
        },
        {
          id: "chechik/39",
          emoji: "\u{1F602}",
          name: "\u0414\u043E \u0441\u043B\u0451\u0437",
          imageUrl:
            "/assets/stickers/6f19029ef6f45b3990a7bbb9f0fd606dd0b4bce6400c75d9a2daaba139171cf1.webp",
          previewUrl:
            "/assets/stickers/217a9d89aaa523187440fcd4842b0fcb599b5638837b1ed9fe8d6496b0e50241.webp",
        },
        {
          id: "chechik/40",
          emoji: "\u{1F923}",
          name: "\u041D\u0435 \u043C\u043E\u0433\u0443 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\u0441\u044F",
          imageUrl:
            "/assets/stickers/2f884132a34a92f1ca983cb8259739e140307a0f5ac96d74a56608741a075bba.webp",
          previewUrl:
            "/assets/stickers/8d027fcac3eefe6630445f3a217e2e5f83102b825426bcd7fc53bc1a3087d368.webp",
        },
        {
          id: "chechik/41",
          emoji: "\u{1F606}",
          name: "\u0425\u043E\u0445\u043E\u0447\u0443",
          imageUrl:
            "/assets/stickers/df836ab0b2f723eac4d4ab1a44c0043f29785639ca51d0eee8f0f06b2de7f908.webp",
          previewUrl:
            "/assets/stickers/f1591ff592858747369551476ae8bbd9b32f046c42eba7cea317fa5d9c683c5d.webp",
        },
        {
          id: "chechik/42",
          emoji: "\u{1F44B}",
          name: "\u041F\u0440\u0438\u0432\u0435\u0442",
          imageUrl:
            "/assets/stickers/c667854ac56336adf73cbb69332ad9b62236239b4ba2e3f9108f1270e75466f7.webp",
          previewUrl:
            "/assets/stickers/5c16dfbafcb2f6e028ef31c12f597e60cd852e7484d508f9de2ccf5edabf7c4f.webp",
        },
        {
          id: "chechik/43",
          emoji: "\u{1F6CC}",
          name: "\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043D\u043E\u0447\u0438",
          imageUrl:
            "/assets/stickers/e242908dd6acb7db14b007cd624a913409f72cad45f61eeec1c2bd3099cee8f7.webp",
          previewUrl:
            "/assets/stickers/94ac5b5cc5c9636607e4a558287490e3df175f57c7cc691fd915def63d2f0d49.webp",
        },
        {
          id: "chechik/44",
          emoji: "\u{1F634}",
          name: "\u0415\u0449\u0451 \u043F\u044F\u0442\u044C \u043C\u0438\u043D\u0443\u0442",
          imageUrl:
            "/assets/stickers/ad9672eb0fff01cfd0ce1a78483dda67e266de0d8393e9adb1c531d8501dce0c.webp",
          previewUrl:
            "/assets/stickers/9a0fce9a76b80e4ef2299f4ad776dd5cf1e9cee3ad403383d0d9e5a4f5514e09.webp",
        },
        {
          id: "chechik/45",
          emoji: "\u{1F622}",
          name: "\u0417\u0430\u0433\u0440\u0443\u0441\u0442\u0438\u043B",
          imageUrl:
            "/assets/stickers/4b1980b3637c8b1978ae5f105840f9cfc87ea2384c11f59c05ecd7759c619847.webp",
          previewUrl:
            "/assets/stickers/a885fdbb2463b5a77d656f6066d7dd4ce6e5fbfe6a4d1e2ab9502d4349ac38a9.webp",
        },
        {
          id: "chechik/46",
          emoji: "\u{1F62D}",
          name: "\u0423\u043C\u043E\u043B\u044F\u044E",
          imageUrl:
            "/assets/stickers/d1fafc26209ea750b6c180e7a4a191758ca10bffbffa547f2e7aec606f2a3c55.webp",
          previewUrl:
            "/assets/stickers/db82f7d7bef641f6f31ac54c522d990d06ba55485c51d12e5244b846d3050843.webp",
        },
        {
          id: "chechik/47",
          emoji: "\u{1F92C}",
          name: "\u041A\u0438\u043F\u043B\u044E",
          imageUrl:
            "/assets/stickers/57010df49d3ed0106f0b4435c7ce5f01ae3ab64f5a1e2983b8d0e864e1cd9411.webp",
          previewUrl:
            "/assets/stickers/1454c96cf5c87f88ca4730e39a59300dc799538d510c16fd87e32ba6623c106b.webp",
        },
        {
          id: "chechik/48",
          emoji: "\u{1F914}",
          name: "\u0417\u0430\u0434\u0443\u043C\u0430\u043B\u0441\u044F",
          imageUrl:
            "/assets/stickers/7e6dd71c38a7baf39738815c27f607fc001037213f3adc429eae572da46d602b.webp",
          previewUrl:
            "/assets/stickers/aa68f736d9793dd6fced0298fc24ca453bd09cb810143affa655c73b0aa7119f.webp",
        },
        {
          id: "chechik/49",
          emoji: "\u{1F3A7}",
          name: "\u041D\u0430 \u0441\u0432\u043E\u0435\u0439 \u0432\u043E\u043B\u043D\u0435",
          imageUrl:
            "/assets/stickers/3eb1234969c81d7cc2542c9599f4ce5bccfbcae3c707ce9f278360a1bab06c93.webp",
          previewUrl:
            "/assets/stickers/9f2ad6ce6e4476ca634ab37229fbbac2f24081910f7a0fabe99bd43971f31b0a.webp",
        },
        {
          id: "chechik/50",
          emoji: "\u{1FAE8}",
          name: "\u0422\u0440\u044F\u0441\u0451\u0442",
          imageUrl:
            "/assets/stickers/df823e9456423189c6ed804e5694cb276c2f373d4e6fe943a18c12dbbf9684b9.webp",
          previewUrl:
            "/assets/stickers/5d42ff8992a3751c04186837c52d0e4ecb302151fe3db482883e4182b58df821.webp",
        },
        {
          id: "chechik/51",
          emoji: "\u{1F48B}",
          name: "\u0426\u0435\u043B\u0443\u044E",
          imageUrl:
            "/assets/stickers/6c09aea12ed594d60411aa8e87f4c6f82cec6b9aa7df7930dfd62157c6909516.webp",
          previewUrl:
            "/assets/stickers/32c08dbf73bdfbecab4dc49ebe897bea20e347370cb52c3afb36f6b59ad745ec.webp",
        },
        {
          id: "chechik/52",
          emoji: "\u{1F6BD}",
          name: "\u0417\u0430\u043D\u044F\u0442",
          imageUrl:
            "/assets/stickers/32928c5c9a2be0f788651cecdb671e736a23c78fc00e66cd9cc77820f99e3743.webp",
          previewUrl:
            "/assets/stickers/b57ff44c97f63a1a35c5400c7a024125124a904588cd77102f819e0ee767d4d5.webp",
        },
        {
          id: "chechik/53",
          emoji: "\u{1F4B8}",
          name: "\u041F\u0440\u0438 \u0434\u0435\u043D\u044C\u0433\u0430\u0445",
          imageUrl:
            "/assets/stickers/9339eac63aade3ab7016f9b18777c26b43f54468055dde0e251feeb3716eb5a2.webp",
          previewUrl:
            "/assets/stickers/3145e963b4722682c2b014f46b497852563f57f74a798d9c3bb77866470ccda4.webp",
        },
        {
          id: "chechik/54",
          emoji: "\u{1F48E}",
          name: "\u041C\u043E\u044F \u043F\u0440\u0435\u043B\u0435\u0441\u0442\u044C",
          imageUrl:
            "/assets/stickers/f44ec48b00271e1493e6b95ff13e8ebaee8e08d89d5cee2f1ba57349eb9b92f9.webp",
          previewUrl:
            "/assets/stickers/d250191b55fba48afe9fa771714c29e31081a49d40490cb64017857f13a16c97.webp",
        },
        {
          id: "chechik/55",
          emoji: "\u{1F37D}\uFE0F",
          name: "\u0412\u0441\u0451 \u0441\u044A\u0435\u043B",
          imageUrl:
            "/assets/stickers/45c7bc2d27b1ab71c4dd9f948e621b0ae750911fb56748d1cb764b5cc029a288.webp",
          previewUrl:
            "/assets/stickers/1fa869e96a1f0f5ef15680b37b5f1ed47be3dff174110adb8ab18136971c63f4.webp",
        },
        {
          id: "chechik/56",
          emoji: "\u{1F60B}",
          name: "\u041E\u0431\u044A\u0435\u043B\u0441\u044F",
          imageUrl:
            "/assets/stickers/7d79048bf42d2eff7cee765b30420ca33bf2595c469a81a36fdd99885eb40f0b.webp",
          previewUrl:
            "/assets/stickers/83d7a8db35a6d4048cf565911c01bfc3855379496264e71ca61912c24b8ceda0.webp",
        },
        {
          id: "chechik/57",
          emoji: "\u{1F490}",
          name: "\u0411\u0443\u043A\u0435\u0442 \u0434\u043B\u044F \u0442\u0435\u0431\u044F",
          imageUrl:
            "/assets/stickers/a5963b2f7208ee47e86c6e69525af62fc64e8daee2c2b282e8aaf60126dab214.webp",
          previewUrl:
            "/assets/stickers/aa4b97f114f40f72cb4ffa808ea3f301028eeb4df0f937953f131963b1f0594a.webp",
        },
        {
          id: "chechik/58",
          emoji: "\u{1F339}",
          name: "\u0420\u043E\u0437\u0430",
          imageUrl:
            "/assets/stickers/6b923012992b9d9fa5c6979858dc4bc4e7270236ce9512458b056a0eeacbef71.webp",
          previewUrl:
            "/assets/stickers/d36c9a8f9863a7a4387876fab9b68bef365caf531f37c9d8665834e67b8a23bd.webp",
        },
        {
          id: "chechik/59",
          emoji: "\u{1F62E}",
          name: "\u0412\u043E\u0442 \u044D\u0442\u043E \u0434\u0430",
          imageUrl:
            "/assets/stickers/018e2f204f4cebc591f8cb5bc228d1d2760597ee9d672556be8fe59562d56262.webp",
          previewUrl:
            "/assets/stickers/581b976444db4c6a4c71d939e715f4326e04ea50fffac83406080b8d771c4dc5.webp",
        },
        {
          id: "chechik/60",
          emoji: "\u{1FAC2}",
          name: "\u0412\u043C\u0435\u0441\u0442\u0435",
          imageUrl:
            "/assets/stickers/8a04d388ac6660bb5af797d58ebfde41202ffaf08f6af7b3d2aa16072fb5fae9.webp",
          previewUrl:
            "/assets/stickers/a7c10a89768a9d7c488cca34765700ce4cdd710d7957e9958fdea1205b962d2a.webp",
        },
        {
          id: "chechik/61",
          emoji: "\u{1F48E}",
          name: "\u041A\u0443\u043F\u0438 \u041D\u0443\u043A\u0441\u0442\u0443",
          imageUrl:
            "/assets/stickers/153bf2f5dcbab6964156e45cb4cf87bef6cf397cffe78daa96bc521d5f3b76c3.webp",
          previewUrl:
            "/assets/stickers/d2dc2b866692e4b4cceff7465fa71dfa023722b74a33c3444d88c692d679b668.webp",
        },
      ],
      packs: [
        {
          id: "chechik",
          name: "\u0427\u0435\u0447\u0438\u043A",
          stickerIds: [
            "chechik/01",
            "chechik/02",
            "chechik/03",
            "chechik/04",
            "chechik/05",
            "chechik/06",
            "chechik/07",
            "chechik/08",
            "chechik/09",
            "chechik/10",
            "chechik/11",
            "chechik/12",
            "chechik/13",
            "chechik/14",
            "chechik/15",
            "chechik/16",
            "chechik/17",
            "chechik/18",
            "chechik/19",
            "chechik/20",
            "chechik/21",
            "chechik/22",
            "chechik/23",
            "chechik/24",
            "chechik/25",
            "chechik/26",
            "chechik/27",
            "chechik/28",
            "chechik/29",
            "chechik/30",
            "chechik/31",
            "chechik/32",
            "chechik/33",
            "chechik/34",
            "chechik/35",
            "chechik/36",
            "chechik/37",
            "chechik/38",
            "chechik/39",
            "chechik/40",
            "chechik/41",
            "chechik/42",
            "chechik/43",
            "chechik/44",
            "chechik/45",
            "chechik/46",
            "chechik/47",
            "chechik/48",
            "chechik/49",
            "chechik/50",
            "chechik/51",
            "chechik/52",
            "chechik/53",
            "chechik/54",
            "chechik/55",
            "chechik/56",
            "chechik/57",
            "chechik/58",
            "chechik/59",
            "chechik/60",
            "chechik/61",
          ],
          defaultInstalled: true,
        },
      ],
    };

    const ne = new Map(oe.stickers.map(e => [e.id, e]));

    const fe = /^\/assets\/stickers\/[0-9a-f]{64}\.webp$/;

    var _ = e => ne.get(e);

    var Z = (e, c = false) => c && e.previewUrl && fe.test(e.previewUrl) ? e.previewUrl : e.imageUrl;

    const Ie = new Intl.PluralRules("ru");
    function B(e) {
      switch (Ie.select(e)) {
        case "one":
          {
            return `${e} \u0441\u0442\u0438\u043A\u0435\u0440`;
          }
        case "few":
          {
            return `${e} \u0441\u0442\u0438\u043A\u0435\u0440\u0430`;
          }
        default:
          {
            return `${e} \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432`;
          }
      }
    }
    function ee(e) {
      for (let c of e) {
        if (fe.test(c.imageUrl)) {
          ne.set(c.id, c);
        }
      }
    }
    var be = e => `${e.emoji} \u0421\u0442\u0438\u043A\u0435\u0440`;
    function Me(e) {
      return [be(e), [], [{ type: "sticker", sticker_id: e.id }]];
    }
    function Ne(e = []) {
      let c = e.find(d => d.type === "sticker");
      return c ? _(c.sticker_id) : undefined;
    }
    function N({ sticker, size = "message" }) {
      let [d, setD] = useState(false);
      let n = `\u0421\u0442\u0438\u043A\u0435\u0440: ${sticker.name}`;
      let m = size === "grid" ? s.gridSticker : s[c];
      return d
        ? <span className={`${m} ${s.fallback}`} role="img" aria-label={n}>{sticker.emoji}</span>
        : <img
        className={m}
        src={Z(sticker, size !== "message")}
        alt={n}
        draggable={false}
        loading="lazy"
        decoding="async"
        onError={() => setD(true)} />;
    }
    const le = "/stickers/packs";
    async function ke(e) {
      return ((await messengerHttpClient.get("/stickers/status", { signal: e, skipErrorToast: true }))
        ?.enabled === true);
    }
    function pe(e) {
      return messengerHttpClient.get(le, { signal: e, skipErrorToast: true });
    }
    async function me(e, c) {
      let d = `${le}/${encodeURIComponent(e)}`;
      let t = { skipErrorToast: true };

      if (c) {
        await messengerHttpClient.put(d, undefined, t);
      } else {
        await messengerHttpClient.delete(d, t);
      }
    }
    const C = chatRuntime.isMessengerSessionCurrent;
    const he = chatRuntime.registerMessengerAuthCleanup;
    const ue = chatRuntime.create;

    var O = ue(() => false);

    let H;
    function F() {
      H?.abort();
      (H = undefined);
      O.setState(false);
    }
    he(F);
    async function Y() {
      if (H) {
        return;
      }
      let e = captureMessengerSession();
      let c = new AbortController();
      H = c;
      try {
        let d = await ke(c.signal).catch(() => false);

        if (!c.signal.aborted && C(e)) {
          O.setState(d);
        }
      } finally {
        if (H === c) {
          (H = undefined);
        }
      }
    }
    function Re(e) {
      useEffect(() => {
        if (!e) {
          return;
        }
        let c = captureMessengerSession();

        let d = () => {
          if (!document.hidden && C(c)) {
            Y();
          }
        };

        d();
        let t = window.setInterval(d, 60000/* 6e4 */);
        document.addEventListener("visibilitychange", d);

        return () => {
          window.clearInterval(t);
          document.removeEventListener("visibilitychange", d);
          F();
        };
      }, [e]);
    }
    function X() {
      let [e] = useState(captureMessengerSession);
      let [c, setC] = useState({ enabled: false, packs: [], installedPackIds: [] });
      let [t, setT] = useState(0);
      let [m, setM] = useState(true);
      let [f, setF] = useState(false);
      let [h, u] = useState(false);
      let [g, w] = useState("");
      let LRef = useRef(false);
      useEffect(() => {
        let k = new AbortController();
        if (!C(e)) {
          return;
        }
        let S = () => !k.signal.aborted && C(e);
        setM(true);
        setF(false);

        pe(k.signal)
          .then((U) => {
            if (S()) {
              if (U?.enabled !== true) {
                return F();
              }

              if (U.stickers) {
                ee(U.stickers);
              }

              setC(U);
            }
          })
          .catch(() => {
          if (S()) {
            setF(true);
          }
        })
          .finally(() => {
          if (S()) {
            setM(false);
          }
        });

        return () => k.abort();
      }, [t, e]);
      function l() {
        setF(false);
        setM(true);

        setT(k => k + 1);
      }
      async function j(k, S) {
        if (LRef.current || m || f || !C(e)) {
          return false;
        }
        (LRef.current = true);
        w(k.id);
        u(false);
        try {
          await me(k.id, S);

          return C(e)
            ? (setC(U => ({
            ...U,

            installedPackIds: S
              ? Array.from(new Set([...U.installedPackIds, k.id]))
              : U.installedPackIds.filter(I => I !== k.id)
          })),
              true)
            : false;
        } catch {
          if (C(e)) {
            u(true);
            Y();
          }

          return false;
        } finally {
          (LRef.current = false);

          if (C(e)) {
            w("");
          }
        }
      }
      return {
        catalog: c,
        loading: m,
        loadError: f,
        retry: l,
        pending: g,
        writeError: h,
        setWriteError: u,
        update: j,
        session: e,
      };
    }
    function Ge({ pack }) {
      let c = _(pack.stickerIds[0] ?? "");
      return (
        <span className={s.cover} aria-hidden="true">{c
            ? <N key={c.id} sticker={c} size="icon">
            {c.id}
          </N>
            : pack.name.slice(0, 1)}</span>
      );
    }
    function _e() {
      return (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          aria-hidden="true"><path
            d="M9.5 3h5l.7 2.7 2.3 1.3 2.7-.8 2.3 4-2 2v2.6l2 2-2.3 4-2.7-.8-2.3 1.3-.7 2.7h-5l-.7-2.7-2.3-1.3-2.7.8-2.3-4 2-2v-2.6l-2-2 2.3-4 2.7.8 2.3-1.3z"
            transform="translate(1 0) scale(.91)"
            stroke-linejoin="round" /><circle cx="12" cy="12" r="3" /></svg>
      );
    }
    function Te({ height, onSelect }) {
      let {
          catalog,
          loading,
          loadError,
          retry,
          pending,
          writeError,
          setWriteError,
          update,
        } = X();

      let [u, g] = useState("");
      let [w, L] = useState(false);
      let [l, j] = useState({ activeId: "", viewed: new Set() });
      let KRef = useRef(null);
      let SRef = useRef(null);
      let URef = useRef(null);
      let IRef = useRef(null);
      let z = useId();

      let p = catalog.packs.filter(i => catalog.installedPackIds.includes(i.id));

      let y = p.find(i => i.id === u) ?? p[0];

      D(IRef, "vertical", w && !loading && !loadError);

      useLayoutEffect(() => {
        if (w) {
          URef.current?.showModal();
        }
      }, [w]);

      useEffect(() => {
        if (KRef.current) {
          (KRef.current.scrollTop = 0);
        }
      }, [y?.id]);

      function $() {
        URef.current?.close();
        L(false);
        SRef.current?.focus();
      }
      async function Se(i, x) {
        if ((await update(i, x)) && x) {
          g(i.id);
        }
      }
      return (
        <section
          className={s.panel}
          style={{ height: height }}
          aria-label={"\u0421\u0442\u0438\u043A\u0435\u0440\u044B"}><div className={s.toolbar}><button
              ref={SRef}
              type="button"
              className={s.tool}
              aria-label={"\u041D\u0430\u0431\u043E\u0440\u044B \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432"}
              aria-haspopup="dialog"
              onClick={() => {
                setWriteError(false);
                L(true);
              }}>{<_e />}</button><De_1 activeId={y?.id} count={p.length}>{p.map(i => <button
                key={i.id}
                type="button"
                className={s.packTab}
                aria-pressed={y?.id === i.id}
                aria-label={i.name}
                title={i.name}
                onClick={() => g(i.id)}>{<Ge pack={i} />}</button>
              )}</De_1></div><div ref={KRef} className={s.stickerList}>{loading
              ? <p className={s.status} role="status">{"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0441\u0442\u0438\u043A\u0435\u0440\u044B\u2026"}</p>
              : loadError
              ? <div className={s.status}><p role="alert">{"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440\u044B."}</p><Button variant="secondary" size="sm" onClick={retry}>{"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C"}</Button></div>
              : y
              ? <><h3>{y.name}</h3><div className={s.grid}>{y.stickerIds.map((i) => {
                  let x = _(i);
                  return x && <button
                    key={i}
                    type="button"
                    aria-label={`\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440: ${x.name}`}
                    title={x.name}
                    onClick={() => onSelect(x)}>{<N sticker={x} size="grid" />}</button>;
                })}</div></>
              : <p className={s.status}>{"\u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u043D\u0430\u0431\u043E\u0440 \u0447\u0435\u0440\u0435\u0437 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A."}</p>}</div>{w &&
            <dialog
              ref={URef}
              className={s.dialog}
              aria-labelledby={z}
              onCancel={(i) => {
                i.preventDefault();
                $();
              }}
              onKeyDown={(i) => {
                if (i.key === "Escape") {
                  i.stopPropagation();
                }
              }}
              onClick={(i) => {
                if (i.target === i.currentTarget) {
                  $();
                }
              }}>{<div className={s.library}><header className={s.libraryHeader}><h2 id={z} tabIndex={-1} autoFocus>{"\u041D\u0430\u0431\u043E\u0440\u044B \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432"}</h2><Button
                    variant="secondary"
                    size="sm"
                    iconOnly
                    className={s.close}
                    aria-label={"\u0417\u0430\u043A\u0440\u044B\u0442\u044C"}
                    onClick={$}>{<K size={18} />}</Button></header>{loading &&
                  <p className={s.status} role="status">{"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043D\u0430\u0431\u043E\u0440\u044B\u2026"}</p>}{loadError &&
                  <div className={s.status}><p role="alert">{"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043D\u0430\u0431\u043E\u0440\u044B."}</p><Button variant="secondary" size="sm" onClick={retry}>{"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C"}</Button></div>}{writeError &&
                  <p className={s.status} role="alert">{"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0431\u043E\u0440. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437."}</p>}{!loading &&
                  !loadError &&
                  <KGts ref={IRef} className={s.catalog}>{catalog.packs.map((i) => {
                      let x = catalog.installedPackIds.includes(i.id);

                      let te = x
                        ? "\u0423\u0431\u0440\u0430\u0442\u044C"
                        : "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C";

                      let J = l.activeId === i.id;
                      let ce = `${z}-preview-${i.id}`;
                      return (
                        <li key={i.id} className={s.catalogRow}><button
                            type="button"
                            className={s.packLink}
                            aria-expanded={J}
                            aria-controls={ce}
                            onClick={() => j(T => ({
                              activeId: T.activeId === i.id ? "" : i.id,

                              viewed: T.viewed.has(i.id)
                                ? T.viewed
                                : new Set([...T.viewed, i.id])
                            }))}><Ge pack={i} /><span className={s.packDescription}><strong>{i.name}</strong><small>{B(i.stickerIds.length)}</small></span></button><Button
                            size="sm"
                            variant={x ? "secondary" : "primary"}
                            className={s.action}
                            aria-disabled={!!pending}
                            aria-label={`${te} \u043D\u0430\u0431\u043E\u0440 \xAB${i.name}\xBB`}
                            onClick={() => {
                              Se(i, !x);
                            }}>{pending === i.id
                              ? "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C\u2026"
                              : te}</Button><div
                            id={ce}
                            className={s.previewSlot}
                            data-expanded={J || undefined}
                            aria-hidden={!J}>{<div className={s.previewClip}>{l.viewed.has(i.id) &&
                              <div className={s.preview}>{i.stickerIds.map((T) => {
                                  let se = _(T);
                                  return (se && <N key={T} sticker={se} size="grid">
                                    {T}
                                  </N>);
                                })}</div>}</div>}</div></li>
                      );
                    })}</KGts>}</div>}</dialog>}</section>
      );
    }
    const we = chatRuntime.createContext;
    const ve = chatRuntime.createPortal;
    const Ue = chatRuntime.useMessagesStore;
    const ae = we(null);
    function De({ children, chatId, onSend }) {
      let t = O();
      let [n, m] = useState(null);

      useEffect(() => {
        if (!t) {
          m(null);
        }
      }, [t]);

      return (
        <ae.Provider value={t ? m : null}>{children}{t &&
            n &&
            ve(
              <Be
                sticker={n.sticker}
                chatId={chatId}
                onSend={n.chatId === chatId ? onSend : undefined}
                onClose={() => m(null)} />,
              document.body
            )}</ae.Provider>
      );
    }
    function He() {
      return useContext(ae) !== null;
    }
    function ze({ sticker, blocked, chatId }) {
      let t = useContext(ae);
      return (
        <button
          type="button"
          className={s.messageSticker}
          aria-haspopup="dialog"
          aria-label={`\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043D\u0430\u0431\u043E\u0440 \u0441\u0442\u0438\u043A\u0435\u0440\u0430 \xAB${sticker.name}\xBB`}
          onClick={(n) => {
            n.stopPropagation();

            if (!blocked) {
              t?.({ sticker: sticker, chatId: chatId });
            }
          }}>{<N sticker={sticker} />}</button>
      );
    }
    function Be({ sticker, chatId, onSend, onClose }) {
      let {
          catalog,
          loading,
          loadError,
          retry,
          pending,
          writeError,
          update,
          session,
        } = X();

      let WRef = useRef(null);
      let LRef = useRef(null);
      let LRef_1 = useRef();
      let j = useId();

      let k = catalog.packs.find(p => p.stickerIds.includes(sticker.id));

      let S = k && catalog.installedPackIds.includes(k.id);
      let U = S && onSend && C(session);
      D(LRef, "vertical", !loading && !loadError && !!k);

      useLayoutEffect(() => {
        let p = WRef.current;
        p?.showModal();

        return () => {
          window.clearTimeout(LRef_1.current);
          p?.close();
        };
      }, []);

      function I() {
        WRef.current?.close();
        onClose();
      }
      function z(p) {
        if (U && !pending && !LRef_1.current && WRef.current?.open && C(session)) {
          if (Ue.getState().activeChatId === chatId) {
            WRef.current.setAttribute("data-sent", "");
            (LRef_1.current = window.setTimeout(I, 300));
            onSend(p);
          }
        }
      }
      return (
        <dialog
          ref={WRef}
          className={s.dialog}
          aria-labelledby={j}
          onCancel={(p) => {
            p.preventDefault();
            I();
          }}
          onKeyDown={p => p.stopPropagation()}
          onClick={(p) => {
            if (p.target === p.currentTarget && !LRef_1.current) {
              I();
            }
          }}>{<div className={s.packDetails}><header className={s.packHeading}><div><h2 id={j}>{k?.name ??
                  "\u041D\u0430\u0431\u043E\u0440 \u0441\u0442\u0438\u043A\u0435\u0440\u043E\u0432"}</h2>{k && <span>{B(k.stickerIds.length)}</span>}</div><Button
                variant="ghost"
                size="sm"
                iconOnly
                className={s.close}
                aria-label={"\u0417\u0430\u043A\u0440\u044B\u0442\u044C"}
                autoFocus
                onClick={I}>{<K size={18} />}</Button></header>{loading
              ? <p className={s.packNotice} role="status">{"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0441\u0442\u0438\u043A\u0435\u0440\u044B\u2026"}</p>
              : loadError
              ? <div className={s.packNotice}><p role="alert">{"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043D\u0430\u0431\u043E\u0440."}</p><Button variant="secondary" size="sm" onClick={retry}>{"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C"}</Button></div>
              : k
              ? <><div
                className={s.packGrid}
                ref={LRef}
                role="region"
                aria-label={"\u0421\u0442\u0438\u043A\u0435\u0440\u044B \u043D\u0430\u0431\u043E\u0440\u0430"}
                tabIndex={0}>{k.stickerIds.map((p) => {
                  let y = _(p);
                  return y
                    ? U
                      ? <button
                    key={p}
                    type="button"
                    disabled={!!pending}
                    aria-label={`\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440: ${y.name}`}
                    title={`\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C: ${y.name}`}
                    onClick={() => z(y)}>{<N sticker={y} size="grid" />}</button>
                      : <N key={p} sticker={y} size="grid">
                    {p}
                  </N>
                    : null;
                })}</div><footer className={s.packFooter}>{writeError &&
                  <p role="alert">{"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437."}</p>}<Button
                  fullWidth
                  size="lg"
                  variant={S ? "secondary" : "primary"}
                  aria-disabled={!!pending}
                  aria-busy={!!pending}
                  onClick={() => {
                    update(k, !S);
                  }}>{pending
                    ? "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C\u2026"
                    : S
                    ? "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440\u044B"
                    : "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0441\u0442\u0438\u043A\u0435\u0440\u044B"}</Button></footer></>
              : <div className={s.packNotice}><N sticker={sticker} size="grid" /><p>{"\u042D\u0442\u043E\u0442 \u043D\u0430\u0431\u043E\u0440 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D."}</p></div>}</div>}</dialog>
      );
    }
    return xe(Ae);
  })();
  return picker;
})(itdChatRuntime());
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/a34aa7243444c6f349b.js",
      "assets/acd6c615252e26f5ceb.js",
      "assets/index-2960a6ee8bbd.css",
      "assets/index-B-u8NJNN.css",
      "assets/adc79afafc13dac21fc.js",
      "assets/index-B_fzKh9o.css",
      "assets/a80e192bc1d4f534241.js",
      "assets/a75571c636e6ae7ce02.js",
      "assets/index-C5aWpNCZ.css",
    ])
) => i.map(i => d[i]);

const bs = ({ size = 20 }) => u("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  fill: "none",
  viewBox: "0 0 24 24",
  children: [
    u("path", {
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M16 9a5 5 0 0 1 .95 2.293M19.364 5.636a9 9 0 0 1 1.889 9.96M2 2l20 20",
    }),
    u("path", {
      fill: "currentColor",
      d: "m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11",
    }),
    u("path", {
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11M9.828 4.172A.686.686 0 0 1 11 4.657v.686",
    }),
  ],
});

const Xi = ({ size = 20 }) => u("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: size,
  height: size,
  fill: "none",
  viewBox: "0 0 24 24",
  children: [
    u("path", {
      fill: "currentColor",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M11 4.702a.706.706 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
    }),
    u("path", {
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2",
      d: "M16 9a5 5 0 0 1 0 6M19.364 18.364a9 9 0 0 0 0-12.728",
    }),
  ],
});

const Ki = ({ size = 10, flipped = false }) => {
  const r = (size * 8) / 10;
  return u("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: r,
    height: size,
    viewBox: "0 0 8 10",
    fill: "none",
    style: flipped ? { transform: "scaleX(-1)" } : undefined,
    children: u("path", {
      fill: "currentColor",
      d: "M0 10h8V0c-.083 6.101-3 8-8 10",
    }),
  });
};

const Yi = "x8HU";
const Ji = "eypK";
const Qi = "xr5S";
const Zi = "xyge";
const eo = "ABj9";
const to = "Va6I";
const no = "pGFS";
const ro = "xupl";
const so = "CcGJ";

const vt = {
  wrap: Yi,
  img: Ji,
  imgLoaded: Qi,
  overlay: Zi,
  btn: eo,
  progress: to,
  ring: no,
  ringSpin: ro,
  cross: so,
};

function sr({
  src,
  thumbhash,
  alt = "",
  className,
  uploadProgress,
  onCancel,
  onClick,
  refreshSrc,
  pending,
}) {
  const [c, u] = d(false);
  const [f, d] = d(false);
  const [m, g] = d(null);
  const [p, E] = d(false);
  const S = A(false);

  const y = a6(() => bG(thumbhash), [thumbhash]);

  const P = A(null);
  const N = A(src);
  pending(() => {
    if (N.current !== src) {
      u(false);
      d(false);
      g(null);
      E(false);
      (S.current = false);
      (N.current = src);
    }
  }, [src]);
  const x = m ?? src;
  pending(() => {
    const R = P.current;

    if (R && x) {
      if (R.complete && R.naturalWidth > 0) {
        u(true);
      }
    }
  }, [x]);
  const k = !!y && !c;
  const $ = typeof uploadProgress == "number";
  const O = !$ && !c && !f && !p && (!!x || !!pending);
  const F = !$ && (f || p) && !c;

  const z = () => {
    d(true);
    onCancel?.();
  };

  const Y = () => {
    d(false);
    u(false);
    E(false);
    (S.current = false);
    g(null);
  };

  const Q = () => {
    if (refreshSrc && !S.current) {
      (S.current = true);

      refreshSrc().then(
        (R) => {
          if (R && R !== x) {
            g(R);
          } else {
            E(true);
          }
        },
        () => E(true)
      );

      return;
    }
    E(true);
  };

  const C = () => {
    if (F) {
      Y();
    } else {
      onClick?.();
    }
  };

  return u("div", {
    className: `${vt.wrap} ${className ?? ""}`,
    onClick: C,
    style: k ? { backgroundImage: `url(${y})` } : undefined,
    children: [
      x &&
        !f &&
        !p &&
        u("img", {
          ref: P,
          src: x,
          alt: alt,
          loading: "lazy",
          draggable: false,
          className: `${vt.img} ${c ? vt.imgLoaded : ""}`,
          onLoad: () => u(true),
          onError: Q,
        }),
      $ && u(Mr, { progress: uploadProgress, onCancel: z }),
      O && u(Mr, { progress: undefined, onCancel: z }),
      F && u(io, { onRetry: Y }),
    ],
  });
}
const Xt = 40;
const On = 16;
const Er = 4;
const on = 2 * Math.PI * On;
const Wt = Xt / 2;
function io({ onRetry }) {
  return u("div", {
    className: vt.overlay,
    children: u("button", {
      type: "button",
      className: vt.btn,
      onClick: (n) => {
        n.stopPropagation();
        onRetry();
      },
      "aria-label": "Скачать",
      children: u("span", { className: vt.cross, children: u(oo, {}) }),
    }),
  });
}
function oo() {
  return u("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": "true",
    children: u("path", {
      d: "M12 4v12m0 0l-5-5m5 5l5-5M5 20h14",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  });
}
function Mr({ progress, onCancel }) {
  const r = typeof progress == "number";
  const s = r ? Math.max(0, Math.min(1, progress)) : 0;
  const o = on * (1 - s);
  return u("div", {
    className: vt.overlay,
    children: [
      u("button", {
        type: "button",
        className: vt.btn,
        onClick: (l) => {
          l.stopPropagation();
          onCancel?.();
        },
        "aria-label": "Отменить",
        children: [
          u("svg", {
            className: `${vt.ring} ${r ? "" : vt.ringSpin}`,
            width: Xt,
            height: Xt,
            viewBox: `0 0 ${Xt} ${Xt}`,
            "aria-hidden": "true",
            children: [
              u("circle", {
                cx: Wt,
                cy: Wt,
                r: On,
                fill: "none",
                stroke: "rgba(255,255,255,0.25)",
                strokeWidth: Er,
              }),
              u("circle", {
                cx: Wt,
                cy: Wt,
                r: On,
                fill: "none",
                stroke: "#fff",
                strokeWidth: Er,
                strokeLinecap: "round",
                strokeDasharray: r ? on : `${on * 0.25} ${on}`,
                strokeDashoffset: r ? o : 0,
                transform: `rotate(-90 ${Wt} ${Wt})`,
              }),
            ],
          }),
          u("span", { className: vt.cross, children: u(b8, { size: 12 }) }),
        ],
      }),
      r &&
        u("span", {
          className: vt.progress,
          role: "progressbar",
          "aria-label": "Загрузка изображения",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Math.round(s * 100),
          children: [Math.round(s * 100), "%"],
        }),
    ],
  });
}
const ao = "IGCP";
const co = "evSs";
const lo = "lT8b";
const uo = "louY";
const qt = { wrap: ao, dots: co, dot: lo, label: uo };

const ho = {
  typing: "печатает",
  record_voice: "записывает голосовое",
  record_video: "записывает видео",
  upload_photo: "отправляет фото",
  upload_video: "отправляет видео",
  upload_voice: "отправляет голосовое",
  upload_document: "отправляет файл",
};

const ys = ({ chatId, label, dotsOnly }) => {
  const s = bA(c => c.typingByChat[e]);

  const o = s?.expiresAt ?? 0;
  const [, l] = d(0);

  h(() => {
      const c = o - Date.now();
      if (c <= 0) {
        return;
      }
      const u = window.setTimeout(() => l(f => f + 1), c + 50);
      return () => window.clearTimeout(u);
    }, [o]);

  if (Date.now() >= o) {
    return null;
  }

  const i = s?.action ?? "typing";

  const a =
    s?.progress !== undefined && i.startsWith("upload_")
      ? ` (${Math.round(s.progress * 100)}%)`
      : "";

  const h = (label ?? ho[i] ?? "печатает") + a;
  return u("span", {
    className: qt.wrap,
    children: [
      u("span", {
        className: qt.dots,
        "aria-hidden": true,
        children: [
          u("span", { className: qt.dot }),
          u("span", { className: qt.dot }),
          u("span", { className: qt.dot }),
        ],
      }),
      !dotsOnly && u("span", { className: qt.label, children: h }),
    ],
  });
};

function nn({ src, emoji, name, fallbackClass }) {
  const [o, l] = d(null);

  h(() => l(null), [src]);

  return src && src !== o
    ? u("img", { src: src, alt: "", onError: () => l(src) })
    : u("span", { className: fallbackClass, children: emoji || name.slice(0, 1).toUpperCase() });
}
const fo = "FCQk";
const mo = "sbAE";
const po = "bj8T";
const go = "gZhX";
const vo = "Lbqo";
const bo = "nfVG";
const yo = "lMmr";
const wo = "kqcv";
const ko = "Yu2J";
const Co = "p4Gx";
const No = "NTVv";
const So = "o57m";
const Eo = "aEBm";
const Mo = "hxLA";
const xo = "N531";
const Ro = "KCLP";
const To = "XWK3";
const $o = "W74r";
const Ao = "iyJQ";
const Io = "LhP1";
const Lo = "DwnF";
const Po = "dPZY";
const Do = "dWcD";
const Bo = "K0ga";
const _o = "pABE";
const Fo = "ztxV";
const Oo = "AfQx";
const jo = "aBMH";
const zo = "JXKi";
const Ho = "I2N7";
const Wo = "g712";
const qo = "QNup";
const Uo = "IwRw";
const Vo = "go8d";
const Go = "Qxgj";
const Xo = "qzwh";
const Ko = "zHGv";
const Yo = "CZs6";
const Jo = "qQuE";
const Qo = "PU3Q";
const Zo = "nAlz";
const ea = "lGZk";
const ta = "G25i";
const na = "QRJT";
const ra = "JkFw";
const sa = "UQuS";
const ia = "Zs8P";
const oa = "CdOg";
const aa = "UIkq";
const ca = "dlTW";
const la = "goht";
const ua = "QCrf";
const da = "uJk8";
const ha = "aTog";
const fa = "DYph";
const ma = "zH4I";
const pa = "wFVo";
const ga = "v2Qz";
const va = "KvOc";
const ba = "TGeS";
const ya = "Gq2h";
const wa = "TdEr";
const ka = "WzPq";
const Ca = "vGla";
const Na = "IXFY";
const Sa = "Dt2o";
const Ea = "rU2A";
const Ma = "LcYA";
const xa = "eJ8m";
const Ra = "aKkW";
const Ta = "Vk9E";
const $a = "bWbm";
const Aa = "roil";
const Ia = "u3xu";
const La = "UAOR";
const Pa = "k2W8";
const Da = "FLgf";
const Ba = "oHSZ";
const _a = "csxU";
const Fa = "STcg";
const Oa = "pLqq";
const ja = "CHDB";
const za = "iMcQ";
const Ha = "WP7q";
const Wa = "r2UM";
const qa = "yuxc";
const Ua = "SNwR";
const Va = "aOBh";
const Ga = "jc0k";
const Xa = "WCSZ";
const Ka = "zKGn";
const Ya = "vcyJ";

const X = {
  row: fo,
  incoming: mo,
  outgoing: po,
  menuOpen: go,
  bubble: vo,
  selected: bo,
  selectMark: yo,
  meta: wo,
  replyPreviewText: ko,
  searchHit: Co,
  replyIndicator: No,
  selectMarkVisible: So,
  selecting: Eo,
  bubbleWrap: Mo,
  bubbleFrameless: xo,
  image: Ro,
  bubbleSharedPost: To,
  text: $o,
  bubbleIn: Ao,
  bubbleCaption: Io,
  group_middle: Lo,
  group_last: Po,
  bubbleOut: Do,
  group_solo: Bo,
  group_first: _o,
  tail: Fo,
  messageLink: Oo,
  replyBlock: jo,
  forwardedHeader: zo,
  metaOverlay: Ho,
  time: Wo,
  edited: qo,
  readStatus: Uo,
  readStatusRead: Vo,
  sendingStatus: Go,
  sendingSpin: Xo,
  failedStatus: Ko,
  sendFailure: Yo,
  video: Jo,
  videoPreview: Qo,
  videoOpen: Zo,
  spoiler: ea,
  inlineCode: ta,
  videoDuration: na,
  videoDownload: ra,
  videoPreviewFlush: sa,
  videoFlushWrap: ia,
  videoPlayOverlay: oa,
  audio: aa,
  audioMeta: ca,
  audioName: la,
  audioSize: ua,
  audioPlayer: da,
  voice: ha,
  voicePlay: fa,
  voiceMeta: ma,
  voiceWaveform: pa,
  voiceBars: ga,
  voiceBarsFill: va,
  voiceBar: ba,
  voiceBarActive: ya,
  voiceCaption: wa,
  file: ka,
  fileCircle: Ca,
  fileCancelIcon: Na,
  fileBody: Sa,
  fileName: Ea,
  fileStem: Ma,
  fileExtension: xa,
  fileSize: Ra,
  forwardedLabel: Ta,
  replyAccentBar: $a,
  replyContent: Aa,
  replyAuthorName: Ia,
  replyBlockOut: La,
  replyBlockIn: Pa,
  menuLayer: Da,
  menuPopIn: Ba,
  menuPopOut: _a,
  reactionFooterMotion: Fa,
  reactionFooterEntering: Oa,
  reactionFooterClip: ja,
  reactionFooterLeaving: za,
  reactionFooter: Ha,
  bubbleWithReactions: Wa,
  emojiText: qa,
  bubbleEmoji: Ua,
  uploadOverlay: Va,
  uploadCancel: Ga,
  unavailableText: Xa,
  purchaseAction: Ka,
  giftNoticePin: Ya,
};

const ws = ({ read, decorative = false }) => u("span", {
  role: decorative ? undefined : "img",
  "aria-hidden": decorative || undefined,
  "aria-label": decorative ? undefined : read ? "Прочитано" : "Отправлено",
  className: `${X.readStatus} ${read ? X.readStatusRead : ""}`,
  children: read
    ? u("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "16",
        height: "9",
        fill: "none",
        children: u("path", {
          stroke: "currentColor",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          strokeWidth: "2",
          d: "M10 1 4 8 1 5M15 1 9 8l-.5-.5",
        }),
      })
    : u("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "11",
        height: "9",
        fill: "none",
        children: u("path", {
          stroke: "currentColor",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          strokeWidth: "2",
          d: "M10 1 4 8 1 5",
        }),
      }),
});

function Ja(e, n, r, s, o) {
  const a = Math.max(0, r.bottom - 8 - e.bottom - 10);
  const h = Math.max(0, e.top - 10 - r.top - 8);
  const c = Math.max(0, r.bottom - r.top - 16);
  const u = a >= n.height;
  const f = u || h >= n.height;
  const d = f ? (u ? a : h) : c;
  const m = Math.min(n.height, d);
  const g = f ? (u ? e.bottom + 10 : e.top - 10 - m) : (o?.y ?? e.top) + 10;
  const p = Math.max(r.top + 8, Math.min(g, r.bottom - 8 - m));
  const E = s === "end" ? e.right - n.width : e.left;
  const S = Math.max(r.left + 8, Math.min(E, r.right - n.width - 8));
  return {
    top: p,
    left: S,
    maxHeight: d,
    origin: `${s === "end" ? "right" : "left"} ${f && !u ? "bottom" : "top"}`,
    visible: true,
  };
}
const ft = 8;
function ir({
  open,
  interactive = true,
  point,
  menuRef,
  anchorRef,
  align = "start",
  onClose,
}) {
  const [a, h] = d(null);

  b6(() => {
    if (!open || !point) {
      h(null);
      return;
    }
    h({ top: point.y, left: point.x, visible: false });
  }, [open, point]);

  b6(() => {
    if (!a || a.visible || !point) {
      return;
    }
    const c = menuRef.current;
    if (!c) {
      return;
    }
    if (anchorRef?.current) {
      h(Nn(anchorRef.current, c, align, point));
      return;
    }
    const u = c.offsetWidth;
    const f = c.offsetHeight;
    const d = window.innerWidth;
    const m = window.visualViewport?.height ?? window.innerHeight;
    const g = point.x + u > d - ft;
    const p = point.y + f > m - ft;
    let E = g ? point.x - u : point.x;
    let S = p ? point.y - f : point.y;

    if (E < ft) {
      (E = ft);
    }

    if (S < ft) {
      (S = ft);
    }

    h({
      top: S,
      left: E,
      origin: `${g ? "right" : "left"} ${p ? "bottom" : "top"}`,
      visible: true,
      maxHeight: m - ft * 2,
    });
  }, [a, point, menuRef, anchorRef, align]);

  h(() => {
    if (!open) {
      return;
    }

    const c = (f) => {
      if (f.target instanceof Node || !menuRef.current?.contains(f.target)) {
        onClose();
      }
    };

    const u = (f) => {
      if (f.target instanceof Node && menuRef.current?.contains(f.target)) {
        return;
      }
      const d = anchorRef?.current;
      const m = menuRef.current;
      if (!d || !d.isConnected || !m || !point) {
        onClose();
        return;
      }
      h(Nn(d, m, align, point));
    };

    window.addEventListener("scroll", u, true);
    window.addEventListener("resize", u);
    window.addEventListener("wheel", c, { capture: true, passive: true });
    window.addEventListener("touchmove", c, { capture: true, passive: true });

    return () => {
      window.removeEventListener("scroll", u, true);
      window.removeEventListener("resize", u);
      window.removeEventListener("wheel", c, true);
      window.removeEventListener("touchmove", c, true);
    };
  }, [open, onClose, menuRef, anchorRef, align, point]);

  b6(() => {
    if (!open || !interactive) {
      return;
    }
    const c = (u) => {
      const f = u.target;

      if (f) {
        if (!menuRef.current || !menuRef.current.contains(f)) {
          u.preventDefault();
          u.stopPropagation();
          u.stopImmediatePropagation();
          onClose();
        }
      }
    };
    document.addEventListener("click", c, true);

    return () => {
      document.removeEventListener("click", c, true);
    };
  }, [open, interactive, onClose, menuRef]);

  b6(() => {
    if (!open || !interactive) {
      return;
    }
    const c = (u) => {
      if (u.key === "Escape") {
        u.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", c);

    return () => document.removeEventListener("keydown", c);
  }, [open, interactive, onClose]);

  b6(() => {
    if (!open || !menuRef.current || !point) {
      return;
    }

    const c = () => {
        const f = menuRef.current;
        if (!f) {
          return;
        }
        if (anchorRef?.current) {
          h(Nn(anchorRef.current, f, align, point));
          return;
        }
        const d = window.visualViewport?.height ?? window.innerHeight;
        h(m => ({
          ...m,
          visible: true,
          maxHeight: d - ft * 2,

          left: Math.max(
            ft,
            Math.min(point.x, window.innerWidth - f.offsetWidth - ft)
          ),

          top: Math.max(ft, Math.min(point.y, d - f.offsetHeight - ft))
        }));
      };

    const u = new ResizeObserver(c);
    u.observe(menuRef.current);

    if (anchorRef?.current) {
      u.observe(anchorRef.current);
    }

    window.visualViewport?.addEventListener("resize", c);

    return () => {
      u.disconnect();
      window.visualViewport?.removeEventListener("resize", c);
    };
  }, [open, menuRef, point, a?.visible, anchorRef, align]);

  return a;
}
function Nn(e, n, r, s) {
  const o = window.visualViewport;
  const l = o?.offsetLeft ?? 0;
  const i = o?.offsetTop ?? 0;

  const a = {
    left: l,
    top: i,
    right: l + (o?.width ?? window.innerWidth),
    bottom: i + (o?.height ?? window.innerHeight),
  };

  const h = e.closest("[data-message-list]");
  if (h) {
    const c = h.getBoundingClientRect();
    (a.left = Math.max(a.left, c.left));
    (a.right = Math.min(a.right, c.right));

    (a.top = Math.max(
        a.top,
        c.top + (parseFloat(getComputedStyle(h).paddingTop) || 0)
      ));

    (a.bottom = Math.min(a.bottom, c.bottom));
    const u = h.parentElement?.querySelector("[data-chat-composer]");

    if (u) {
      (a.bottom = Math.min(a.bottom, u.getBoundingClientRect().top));
    }

    (a.top = Math.min(a.top, a.bottom - ft * 2 - 1));
  }
  return Ja(
    e.getBoundingClientRect(),
    { width: n.offsetWidth, height: Math.max(n.offsetHeight, n.scrollHeight) },
    a,
    r,
    s
  );
}
const Qa = "Nf3I";
const Za = "Y8gk";
const ec = "pxwS";
const tc = "BUBA";
const nc = "FxEL";
const be = { menu: Qa, menuIn: Za, menuOut: ec, item: tc, itemDanger: nc };

const rc = ({ size = 18 }) => u("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  children: [
    u("path", {
      d: "M14 4l6 6-9 9H5v-6l9-9z",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinejoin: "round",
    }),
    u("path", {
      d: "M11 7l6 6",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
    }),
  ],
});

const sc = ({
  x,
  y,
  closing,
  isPinned,
  isMuted,
  isUnread = false,
  isGroup,
  readOnly = false,
  onAction,
  onClose,
}) => {
  onAction(() => {
    const m = (g) => {
      if (g.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", m);

    return () => {
      window.removeEventListener("keydown", m);
    };
  }, [onClose]);
  const u = A(null);

  const f = a6(() => ({
    x: x,
    y: y
  }), [x, y]);

  const d = ir({ open: true, interactive: !closing, point: f, menuRef: u, onClose: onClose });

  onAction(() => {
    if (d?.visible &&
      !closing) {
      u.current
        ?.querySelector("button:not(:disabled)")
        ?.focus({ preventScroll: true });
    }
  }, [d?.visible, closing]);

  return aB(
    u("div", {
      ref: u,
      "data-chat-menu": true,
      role: "menu",
      "aria-label": "Действия с чатом",
      inert: !!closing || !d?.visible,
      "aria-hidden": !!closing || !d?.visible,
      onKeyDown: (m) => {
        if (m.key === "Escape") {
          m.preventDefault();
          m.stopPropagation();
          onClose();
          return;
        }
        if (!["Tab", "ArrowDown", "ArrowUp", "Home", "End"].includes(m.key)) {
          return;
        }
        const g = [
          ...m.currentTarget.querySelectorAll("button:not(:disabled)"),
        ];
        if (!g.length) {
          return;
        }
        const p = g.indexOf(document.activeElement);
        const E = m.key === "ArrowUp" || (m.key === "Tab" && m.shiftKey);

        const S =
          m.key === "Home"
            ? 0
            : m.key === "End"
            ? g.length - 1
            : (p + (E ? -1 : 1) + g.length) % g.length;

        m.preventDefault();
        m.stopPropagation();
        g[S].focus({ preventScroll: true });
        g[S].scrollIntoView({ block: "nearest" });
      },
      className: `${be.menu} ${
        closing ? be.menuOut : d?.visible ? be.menuIn : ""
      } ym-hide-content`,
      style: {
        position: "fixed",
        top: d?.top ?? "auto",
        left: d?.left ?? "auto",
        visibility: d?.visible ? "visible" : "hidden",
        transformOrigin: d?.origin ?? "left top",
        zIndex: 1000/* 1e3 */,
        margin: 0,
      },
      children: [
        !isUnread &&
          u("button", {
            role: "menuitem",
            type: "button",
            className: be.item,
            onClick: () => onAction("markUnread"),
            children: [
              u(Fn, { size: 18 }),
              u("span", { children: "Пометить непрочитанным" }),
            ],
          }),
        isUnread &&
          u("button", {
            role: "menuitem",
            type: "button",
            className: be.item,
            onClick: () => onAction("markRead"),
            children: [
              u(Fn, { size: 18 }),
              u("span", { children: "Пометить прочитанным" }),
            ],
          }),
        u("button", {
          role: "menuitem",
          type: "button",
          className: be.item,
          onClick: () => onAction("togglePin"),
          children: [
            u(cr_1, { size: 18 }),
            u("span", { children: isPinned ? "Открепить" : "Закрепить" }),
          ],
        }),
        u("button", {
          role: "menuitem",
          type: "button",
          className: be.item,
          onClick: () => onAction("toggleMute"),
          children: [
            isMuted ? u(Xi, { size: 18 }) : u(bs, { size: 18 }),
            u("span", {
              children: isMuted
                ? "Включить уведомления"
                : "Выключить уведомления",
            }),
          ],
        }),
        u("button", {
          role: "menuitem",
          type: "button",
          className: be.item,
          onClick: () => onAction("clearHistory"),
          children: [
            u(rc, { size: 18 }),
            u("span", { children: "Очистить историю" }),
          ],
        }),
        u("button", {
          role: "menuitem",
          type: "button",
          className: `${be.item} ${be.itemDanger}`,
          onClick: () => onAction("deleteSelf"),
          children: [
            u(bK, { size: 18 }),
            u("span", { children: "Удалить у себя" }),
          ],
        }),
        !isGroup &&
          !readOnly &&
          u("button", {
            role: "menuitem",
            type: "button",
            className: `${be.item} ${be.itemDanger}`,
            onClick: () => onAction("deleteAll"),
            children: [
              u(bK, { size: 18 }),
              u("span", { children: "Удалить у всех" }),
            ],
          }),
      ],
    }),
    document.body
  );
};

const ic = 130;
function or({ open, onClosed }) {
  const [r, s] = d(false);
  const o = A(null);

  const l = q(() => {
    if (o.current == null) {
      s(true);

      (o.current = window.setTimeout(() => {
        (o.current = null);
        onClosed();
      }, ic));
    }
  }, [onClosed]);

  const i = q(() => {
    if (o.current != null) {
      clearTimeout(o.current);
      (o.current = null);
    }

    s(false);
  }, []);

  h(() => {
    if (!open) {
      o.current != null && (clearTimeout(o.current), (o.current = null));
      s(false);
    }
  }, [open]);

  return { closing: r, requestClose: l, cancelClose: i };
}
const oc = "OnTm";
const ac = "QkUb";
const cc = "xTG7";
const lc = "OWDm";
const uc = "d9cT";
const dc = "K5DZ";
const hc = "sE2F";
const fc = "ql51";
const mc = "X2M5";
const pc = "gviW";
const gc = "ghvz";
const vc = "KDqJ";
const bc = "TTqd";
const yc = "uKah";
const wc = "Sazn";
const kc = "RiRb";
const Cc = "T1vs";
const Nc = "HIdz";
const Sc = "i3Kh";
const Ec = "puHY";
const Mc = "uaCm";
const xc = "WBZ5";
const Rc = "QsvA";
const Tc = "FkuH";
const $c = "tuTC";
const Ac = "lFRc";
const Ic = "p2Xg";
const Lc = "h6YH";
const Pc = "FiAn";
const Dc = "cTqN";
const Bc = "bWul";
const _c = "NKCV";
const Fc = "onEJ";
const Oc = "OP4p";
const jc = "M4cx";
const zc = "RuQH";
const Hc = "Wtfw";
const Wc = "Qv49";
const qc = "C542";
const Uc = "Gx19";
const Vc = "Bt3b";
const Gc = "ZsOe";
const Xc = "n4mU";

const se = {
  list: oc,
  collapsedOnMobile: ac,
  filters: cc,
  header: lc,
  backButton: uc,
  title: dc,
  newMessage: hc,
  searchField: fc,
  searchIcon: mc,
  searchInput: pc,
  empty: gc,
  items: vc,
  item: bc,
  itemActive: yc,
  avatarWrap: wc,
  avatar: kc,
  avatarFallback: Cc,
  onlineDot: Nc,
  content: Sc,
  topRow: Ec,
  name: Mc,
  nameText: xc,
  identityName: Rc,
  time: Tc,
  bottomRow: $c,
  preview: Ac,
  lastMessageStatus: Ic,
  sendFailure: Lc,
  badge: Pc,
  mutedIcon: Dc,
  pinIcon: Bc,
  stateBox: _c,
  spinner: Fc,
  stateTitle: Oc,
  stateHint: jc,
  retryButton: zc,
  sectionTitle: Hc,
  clearSearch: Wc,
  resultHint: qc,
  draftLabel: Uc,
  messageResults: Vc,
  messageResult: Gc,
  notificationButton: Xc,
};

const Qt = new Set();
class Kc extends Map {
  set(n, r) {
    if (this.get(n) === r) {
      return this;
    }
    super.set(n, r);
    for (const s of Qt) {
      s();
    }
    return this;
  }
  delete(n) {
    const r = super.delete(n);
    if (r) {
      for (const s of Qt) {
        s();
      }
    }
    return r;
  }
  clear() {
    super.clear();
    for (const n of Qt) {
      n();
    }
  }
}
const Xe = new Kc();
function Yc(e) {
  const [, n] = d(0);
  const r = Xe.get(e) ?? "";

  h(() => {
    let s = r;
    const o = () => {
      const l = Xe.get(e) ?? "";

      if (l !== s) {
        (s = l);
        n(i => i + 1);
      }
    };
    Qt.add(o);
    o();

    return () => Qt.delete(o);
  }, [e]);

  return r;
}
function rn() {
  const e = A(null);
  const [n, r] = d(false);

  h(() => {
    if (!e.current || typeof IntersectionObserver === "undefined") {
      r(true);
      return;
    }
    const s = new IntersectionObserver(([o]) => r(o.isIntersecting), {
      rootMargin: "160px 0px",
    });
    s.observe(e.current);

    return () => s.disconnect();
  }, []);

  return { ref: e, visible: n };
}
const Jc = 500;

const Qc = ({ chat, active, onClick }) => {
  const {
      user,
      lastMessage,
      unreadCount,
      isPinned,
      isMuted,
    } = chat;

  const h = cs_1(chat);
  const c = Yc(chat.id);
  const { ref, visible } = rn();
  const d = nr(chat.isGroup || user.deleted ? null : user.id, visible, false);
  h(() => {
    if (!visible || Xe.has(chat.id)) {
      return;
    }
    const D = Pe();
    let Z = false;

    ct.loadDraft(chat.id).then((H) => {
      if (!Z && ie(D) && !Xe.has(chat.id)) {
        Xe.set(chat.id, H ?? "");
      }
    });

    return () => {
      Z = true;
    };
  }, [chat.id, visible]);

  const m = bA(
      D => D.messagesByChat?.[chat.id]?.some(Z => Z._sendStatus === "failed") ??
      false
    );

  const g = bA(D => D.isAtLiveBottomByChat?.[chat.id] ?? false);

  const [p, E] = d(
    () => typeof document !== "undefined" && !document.hidden && document.hasFocus()
  );

  h(() => {
    if (!active) {
      return;
    }
    const D = () => E(!document.hidden && document.hasFocus());
    D();
    window.addEventListener("focus", D);
    window.addEventListener("blur", D);
    document.addEventListener("visibilitychange", D);

    return () => {
      window.removeEventListener("focus", D);
      window.removeEventListener("blur", D);
      document.removeEventListener("visibilitychange", D);
    };
  }, [active]);
  const S = active && g && p ? 0 : unreadCount;

  const y = bA(D => D.typingByChat[chat.id]?.expiresAt ?? 0);

  const [P, N] = d(false);
  h(() => {
    const D = y - Date.now();
    N(D > 0);

    if (D <= 0) {
      return;
    }

    const Z = window.setTimeout(() => N(false), D + 50);
    return () => window.clearTimeout(Z);
  }, [y]);

  const x = bA(D => D.togglePinned);

  const k = bA(D => D.toggleMuted);

  const $ = bA(D => D.clearChatHistory);

  const O = bA(D => D.deleteChat);

  const [F, z] = d(null);

  const {
    closing,
    requestClose,
    cancelClose,
  } = or({ open: F !== null, onClosed: () => z(null) });

  const R = A(false);
  h(() => {
    if (R.current &&
      !F &&
      (document.activeElement === document.body ||
        document.activeElement?.closest("[data-chat-menu]"))) {
      ref.current?.focus({ preventScroll: true });
    }

    (R.current = !!F);
  }, [F]);
  const B = A(null);
  const K = A(false);
  const A = A(false);

  const U = (D, Z) => {
    cancelClose();
    z({ x: D, y: Z });
  };

  const I = (D) => {
    D.preventDefault();
    U(D.clientX, D.clientY);
  };

  const v = (D) => {
    if (D.pointerType !== "touch") {
      return;
    }
    K.current = false;
    const Z = D.clientX;
    const H = D.clientY;
    B.current = window.setTimeout(() => {
      (K.current = true);
      U(Z, H);
    }, Jc);
  };

  const q = () => {
    if (B.current !== null) {
      window.clearTimeout(B.current);
      (B.current = null);
    }
  };

  const oe = (D) => {
    if (
      !(D.button !== 0 || D.ctrlKey || D.metaKey || D.shiftKey || D.altKey)
    ) {
      D.preventDefault();

      if (K.current) {
        K.current = false;
        return;
      }

      onClick();
    }
  };

  const de = async (D) => {
    requestClose();

    if (D === "markUnread") {
      if (A.current) {
        return;
      }
      const Z = Pe();
      A.current = true;
      try {
        if (active) {
          await bA.getState().setActiveChat(null);
          pt("/chats");
        }

        await xt.markUnread(chat.id);

        if (ie(Z)) {
          (await bA.getState().loadChats());
        }
      } catch {
        if (ie(Z)) {
          Ae.error("Не удалось отметить чат непрочитанным");
        }
      } finally {
        A.current = false;
      }
    } else if (D === "markRead") {
      if (A.current) {
        return;
      }
      const Z = Pe();
      A.current = true;
      try {
        if (chat.isRequest) {
          await xt.acceptRequest(chat.id);
          await bA.getState().loadChats();
        }

        const H = await xt.getMessages(chat.id, {
          limit: 1,
          skipErrorToast: true,
        });
        if (!ie(Z)) {
          return;
        }
        const W = H.messages[0]?.message_id;

        if (W) {
          await bA.getState().markRead(chat.id, W);
        } else {
          await bA.getState().loadChats();
        }
      } catch {
        if (ie(Z)) {
          Ae.error("Не удалось отметить чат прочитанным");
        }
      } finally {
        A.current = false;
      }
    } else {
      if (D === "togglePin") {
        x(chat.id);
      } else if (D === "toggleMute") {
        k(chat.id);
      } else if (D === "clearHistory") {
        if (window.confirm(
              "Очистить историю чата? Сообщения у вас будут удалены."
            )) {
          $(chat.id, false);
        }
      } else if (D === "deleteSelf") {
        if (window.confirm("Удалить чат? Он исчезнет только у вас.")) {
          O(chat.id, false);
        }
      } else if (D === "deleteAll" &&
          window.confirm(
            `Удалить чат у обоих? Он исчезнет и у ${user.name}.`
          )) {
        O(chat.id, true);
      }
    }
  };

  return ref(Ve, {
    children: [
      ref("a", {
        ref: ref,
        "data-chat-id": chat.id,
        href: `/chats/${encodeURIComponent(chat.id)}`,
        "aria-current": active ? "page" : undefined,
        "aria-haspopup": "menu",
        "aria-expanded": !!F,
        onKeyDown: (D) => {
          if (D.key !== "ContextMenu" && !(D.shiftKey && D.key === "F10")) {
            return;
          }
          D.preventDefault();
          const Z = D.currentTarget.getBoundingClientRect();
          U(Z.right - 12, Z.top + 12);
        },
        className: `${se.item} ${active ? se.itemActive : ""}`,
        onClick: oe,
        onContextMenu: I,
        onPointerDown: v,
        onPointerUp: q,
        onPointerCancel: q,
        onPointerLeave: q,
        children: [
          ref("div", {
            className: se.avatarWrap,
            children: [
              ref("div", {
                className: se.avatar,
                "aria-hidden": true,
                children: ref(nn, {
                  src: h ? Vn : user.avatar,
                  emoji: h ? undefined : user.avatarEmoji,
                  name: h ? "ИТД" : user.name,
                  fallbackClass: se.avatarFallback,
                }),
              }),
              !h &&
                user.online &&
                ref("span", {
                  className: se.onlineDot,
                  role: "img",
                  "aria-label": "В сети",
                }),
            ],
          }),
          ref("div", {
            className: se.content,
            children: [
              ref("div", {
                className: se.topRow,
                children: [
                  ref("span", {
                    className: se.name,
                    children: [
                      ref(Gn, {
                        userId: chat.isGroup || user.deleted ? undefined : user.id,
                        name: h ? "ИТД" : user.name,
                        size: "sm",
                        className: `${se.nameText} ${se.identityName}`,
                        verified:
                          h ||
                          (!user.deleted &&
                            (d?.verified ?? d?.isVerified ?? user.verified)),
                        pin: user.deleted ? null : d?.pin,
                        hasNuksta: d?.hasNuksta,
                      }),
                      isMuted &&
                        ref("span", {
                          className: se.mutedIcon,
                          "aria-label": "Уведомления выключены",
                          children: ref(bs, { size: 14 }),
                        }),
                    ],
                  }),
                  lastMessage &&
                    ref("span", {
                      className: se.time,
                      children: Vs(lastMessage.createdAt),
                    }),
                ],
              }),
              ref("div", {
                className: se.bottomRow,
                children: [
                  ref("span", {
                    className: se.preview,
                    children: c.trim()
                      ? ref(Ve, {
                          children: [
                            ref("span", {
                              className: se.draftLabel,
                              children: "Черновик: ",
                            }),
                            c.replace(/\s+/g, " ").trim(),
                          ],
                        })
                      : P && !h
                      ? ref(ys, { chatId: chat.id })
                      : `${lastMessage?.isOutgoing ? "Вы: " : ""}${
                          lastMessage?.text || (lastMessage ? "📎 Вложение" : "Нет сообщений")
                        }`,
                  }),
                  S && S > 0
                    ? ref("span", {
                        className: se.badge,
                        role: "img",
                        "aria-label": `Непрочитанных сообщений: ${S}`,
                        children: S > 99 ? "99+" : S,
                      })
                    : isPinned
                    ? ref("span", {
                        className: se.pinIcon,
                        "aria-label": "Закреплён",
                        children: ref(cr_1, { size: 14 }),
                      })
                    : null,
                  m &&
                    ref("span", {
                      className: se.sendFailure,
                      role: "img",
                      "aria-label": "Есть неотправленные сообщения",
                      title: "Есть неотправленные сообщения",
                      children: ref(Gs, { size: 18 }),
                    }),
                  !m &&
                    !P &&
                    lastMessage?.isOutgoing &&
                    !lastMessage.isPending &&
                    ref("span", {
                      className: se.lastMessageStatus,
                      role: "img",
                      "aria-label": lastMessage.isRead ? "Прочитано" : "Отправлено",
                      children: ref(ws, { read: !!lastMessage.isRead, decorative: true }),
                    }),
                ],
              }),
            ],
          }),
        ],
      }),
      F &&
        ref(sc, {
          x: F.x,
          y: F.y,
          closing: closing,
          isPinned: !!isPinned,
          isMuted: !!isMuted,
          isUnread: (unreadCount ?? 0) > 0,
          isGroup: !!chat.isGroup,
          readOnly: h,
          onAction: de,
          onClose: requestClose,
        }),
    ],
  });
};

function Zc() {
  const [e, n] = d(wn);
  const [r, s] = d(false);
  const o = A(false);

  h(() => {
    const i = () => {
      const u = wn();
      n(u);

      if (!u) {
        Xs();
      }
    };

    const a = (u) => {
      if ((u.key === Ks || u.key === null)) {
        i();
      }
    };

    window.addEventListener("focus", i);
    window.addEventListener("storage", a);
    window.addEventListener(dr, i);
    document.addEventListener("visibilitychange", i);
    let h = false;
    let c;

    if (navigator.permissions?.query) {
      navigator.permissions
        .query({ name: "notifications" })
        .then((u) => {
        if (!h) {
          (c = u);
          c.addEventListener("change", i);
          i();
        }
      })
        .catch(() => {});
    }

    return () => {
      (h = true);
      c?.removeEventListener("change", i);
      window.removeEventListener("focus", i);
      window.removeEventListener("storage", a);
      window.removeEventListener(dr, i);
      document.removeEventListener("visibilitychange", i);
    };
  }, []);

  if (typeof Notification === "undefined") {
    return null;
  }

  const l = async () => {
    if (!o.current) {
      if (wn()) {
        hr(false);
        n(false);
        Ae.success("Уведомления браузера выключены");
        return;
      }
      (o.current = true);
      s(true);
      try {
        const i =
          Notification.permission === "granted"
            ? "granted"
            : await Notification.requestPermission();

        if (i === "granted") {
          hr(true);
          n(true);
          Ae.success("Уведомления браузера включены");
        } else {
          n(false);

          i === "denied" &&
            Ae.error("Разрешите уведомления в настройках браузера");
        }
      } catch {
        n(false);
        Ae.error("Браузер не разрешил включить уведомления");
      } finally {
        (o.current = false);
        s(false);
      }
    }
  };
  return u("button", {
    type: "button",
    className: se.notificationButton,
    "aria-label": "Уведомления браузера",
    "aria-pressed": e,
    disabled: r,
    title: e
      ? "Выключить уведомления браузера"
      : "Включить уведомления браузера",
    onClick: () => {
      l();
    },
    children: u(Ys, { size: 18 }),
  });
}
const xr = () => ({
  index: 0,
  before: {},
  done: []
});
async function el(query, chats, cursor, read, current, budget = 5) {
  const next = {
      index: cursor.index,
      before: { ...cursor.before },
      done: [...cursor.done],
    };

  const done = new Set(next.done);
  const hits = [];
  let scanned = 0;
  if (kn(query.trim()).length < 2) {
    return { hits, next, scanned, cancelled: !current(), complete: true };
  }
  for (
    let request = 0;
    request < budget && chats.some(id => !done.has(id));
    request++
  ) {
    if (!current()) {
      return {
        hits: [],
        next: cursor,
        scanned,
        cancelled: true,
        complete: false,
      };
    }
    while (done.has(chats[next.index % chats.length])) {
      next.index++;
    }
    const id = chats[next.index++ % chats.length];
    const before = next.before[id];
    const page = await read(id, before);
    if (!current()) {
      return {
        hits: [],
        next: cursor,
        scanned,
        cancelled: true,
        complete: false,
      };
    }
    scanned += page.scanned;
    for (const hit of page.results) {
      hits.push({
        chatId: id,
        message: {
          message_id: hit.message_id,
          created_at: hit.created_at,
          sender_id: hit.sender_id,
          text: hit.snippet,
        },
      });
    }
    if (!page.next_before) {
      done.add(id);
      next.done.push(id);
    } else if (page.next_before === before) {
      throw Error("История не продвигается. Повторите поиск");
    } else {
      next.before[id] = page.next_before;
    }
  }
  return {
    hits,
    next,
    scanned,
    cancelled: false,
    complete: chats.every(id => done.has(id)),
  };
}
function tl({ query, chats }) {
  const [r, s] = d([]);
  const [o, l] = d(false);
  const [i, a] = d(false);
  const [h, c] = d("");
  const [u, f] = d(0);
  const d = A(xr());
  const m = A();
  const g = A(0);
  const p = A(false);

  const E = chats.map(P => P.id);

  const S = E.join(",");

  const y = async () => {
    if (p.current) {
      return;
    }
    (p.current = true);
    l(true);
    c("");
    const P = g.current;
    const N = Pe();
    const x = new AbortController();
    m.current = x;
    const k = () => P === g.current && ie(N) && !x.signal.aborted;
    try {
      const $ = await el(
        query,
        E,
        d.current,
        (O, F) => xt.searchMessages(O, query.trim(), { before: F, limit: 50 }, x.signal),
        k
      );
      if (!k() || $.cancelled) {
        return;
      }
      (d.current = $.next);
      a($.complete);

      s((O) => {
        const F = new Map(
          O.map(z => [`${z.chatId}:${z.message.message_id}`, z])
        );
        for (const z of $.hits) {
          F.set(`${z.chatId}:${z.message.message_id}`, z);
        }
        return [...F.values()].slice(0, 500);
      });
    } catch {
      if (k()) {
        c("Не удалось продолжить поиск");
      }
    } finally {
      if (k()) {
        (p.current = false);
        l(false);
      }
    }
  };

  h(() => {
    g.current++;
    m.current?.abort();
    (p.current = false);
    (d.current = xr());
    s([]);
    a(false);
    c("");
    l(true);
    const P = setTimeout(() => {
      y();
    }, 300);
    return () => {
      clearTimeout(P);
      g.current++;
      m.current?.abort();
      (p.current = false);
    };
  }, [query, S, u]);

  h(
    () => ts((P) => {
      if (P.chat_id && E.includes(P.chat_id) && P.type !== "message_reactions") {
        g.current++;
        m.current?.abort();
        (p.current = false);
        l(false);
        s(N => N.filter(x => x.chatId !== P.chat_id));
        c("Переписка изменилась. Обновите поиск");
      }
    }),
    [S]
  );

  return u("section", {
    "aria-label": "Поиск по сообщениям",
    className: se.messageResults,
    children: [
      u("p", {
        className: se.resultHint,
        children: "Поиск по истории всех ваших чатов",
      }),
      r.map(P => u(
        "button",
        {
          type: "button",
          className: se.messageResult,
          onClick: () => pt(`/chats/${P.chatId}?message=${P.message.message_id}`, true),
          children: [
            u("strong", {
              children:
                chats.find(N => N.id === P.chatId)?.user.name ?? "Чат",
            }),
            u("span", { children: P.message.text }),
            u("time", {
              dateTime: P.message.created_at,
              children: [
                un(P.message.created_at),
                " ",
                yn(P.message.created_at),
              ],
            }),
          ],
        },
        `${P.chatId}:${P.message.message_id}`
      )
      ),
      !r.length &&
        !o &&
        !h &&
        u("p", { className: se.empty, children: "Ничего не найдено" }),
      o &&
        u("p", {
          role: "status",
          className: se.resultHint,
          children: "Ищем сообщения...",
        }),
      h
        ? u("p", {
            role: "status",
            className: se.resultHint,
            children: [
              h,
              " ",
              u("button", {
                type: "button",
                className: se.retryButton,
                onClick: () => f(P => P + 1),
                children: "Обновить",
              }),
            ],
          })
        : !i && !o && r.length < 500
        ? u("button", {
            type: "button",
            className: se.retryButton,
            onClick: () => {
              y();
            },
            children: "Искать дальше",
          })
        : null,
      r.length >= 500 &&
        u("p", {
          role: "status",
          className: se.resultHint,
          children: "Показаны первые 500 сообщений. Уточните запрос",
        }),
    ],
  });
}

const nl = ({ chats, activeChatId, onSelect }) => {
  const s = At();
  const o = s?.id;

  const l = bA(I => I.draftUser);

  const i = bA(I => I.chatsStatus);

  const a = bA(I => I.loadChats);

  const [h, c] = d("");
  const [u, f] = d("people");
  const [d, m] = d(false);
  const [g, p] = d("all");
  const E = h.trim().replace(/^@/, "");
  const [S, y] = d(0);
  const [P, N] = d(null);
  const [x, k] = d(null);
  const [$, O] = d(null);
  const F = A("");
  const z = A(null);

  const Y = () => {
    c("");
    f("people");
    p("all");
    m(true);
    z.current?.focus({ preventScroll: true });
  };

  const Q = !!E;

  h(() => {
    if (!Q || !o || F.current === o) {
      return;
    }
    let I = true;
    const v = Pe();
    k(null);

    a()
      .then((q) => {
      if (I && ie(v)) {
        q && (F.current = o);
        k({ owner: o, complete: q });
      }
    })
      .catch(() => {
      if (I && ie(v)) {
        k({ owner: o, complete: false });
      }
    });

    return () => {
      I = false;
    };
  }, [Q, o, a, S]);

  h(() => {
    if (!E || !o || u === "messages") {
      N(null);
      return;
    }
    let I = false;
    const v = Pe();
    N({ owner: o, query: E, users: [], status: "loading" });
    const q = window.setTimeout(async () => {
      try {
        const oe = await gs.globalSearch(E.slice(0, 100), 20, 1);
        if (I || !ie(v)) {
          return;
        }
        const de = new Set();

        const D = oe.users.filter((Z) => {
          const H = Z.userId ?? Z.id;
          return !H || H === o || de.has(H) ? false : (de.add(H), true);
        });

        N({ owner: o, query: E, users: D, status: "ready" });
      } catch {
        if (!I &&
          ie(v)) {
          N({ owner: o, query: E, users: [], status: "error" });
        }
      }
    }, 300);
    return () => {
      (I = true);
      window.clearTimeout(q);
    };
  }, [E, o, a, S, u]);

  const C = P && P.owner === o && P.query === E ? P : null;

  const R = async (I) => {
    const v = I.userId ?? I.id;
    if (!v || $) {
      return;
    }
    const q = Pe();
    const oe = window.location.pathname;

    const de = () => ie(q) && window.location.pathname === oe;

    O(v);
    try {
      const D = bA.getState;
      let Z = D().chats.find(
        W => W.chat_type === 0 && W.other_user_id === v
      );
      if (!Z) {
        const W = await D().loadChats();
        if (!de()) {
          return;
        }

        (Z = D().chats.find(
            ve => ve.chat_type === 0 && ve.other_user_id === v
          ));

        if (!Z && !W) {
          Ae.error("Не удалось проверить диалог. Попробуйте ещё раз.");
          return;
        }
      }
      if (Z) {
        c("");
        m(false);
        onSelect(Z.chat_id);
        return;
      }
      const H = await kt.getProfileByUsername(v, { force: true });
      if (!de()) {
        return;
      }

      D().startDraft({
        id: v,
        name: H.displayName || I.displayName,
        username: H.username || v,
        ...dn(H.avatar),
        verified: H.isVerified || H.verified,
      });

      c("");
      m(false);
      pt(`/chats/new/${v}`);
    } catch {
      if (de()) {
        Ae.error("Не удалось открыть диалог. Попробуйте ещё раз.");
      }
    } finally {
      O(null);
    }
  };

  const B = new Set(Js(chats, g === "requests" ? "all" : g, h).map(I => I.id));

  const K = new Set(C?.users.map(I => I.userId ?? I.id) ?? []);

  const A = chats.filter(I => I.isRequest);

  const U = chats.filter(
    I => (g === "requests"
      ? I.isRequest
      : !I.isRequest && (g === "all" || (I.unreadCount ?? 0) > 0)) &&
    (B.has(I.id) || (!I.isGroup && K.has(I.user.id)))
  );

  return u("div", {
    className: `${se.list} ${activeChatId || l ? se.collapsedOnMobile : ""}`,
    children: [
      u("div", {
        className: se.header,
        children: [
          u("button", {
            type: "button",
            className: se.backButton,
            onClick: () => pt("/"),
            "aria-label": "Назад",
            children: u(rr, { size: 20 }),
          }),
          u("h1", { className: se.title, children: "Чаты" }),
          u(Zc, {}),
          u("button", {
            type: "button",
            className: se.newMessage,
            onClick: Y,
            "aria-label": "Новое сообщение",
            title: "Новое сообщение",
            children: u(ns, { size: 20 }),
          }),
        ],
      }),
      u("div", {
        className: se.searchField,
        children: [
          u("svg", {
            className: se.searchIcon,
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            fill: "none",
            "aria-hidden": "true",
            children: u("g", {
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "2",
              children: u("path", {
                d: "M7.6 13.2a6 6 0 1 0 0-12 6 6 0 0 0 0 12M12 12l2.3 2.3",
              }),
            }),
          }),
          u("input", {
            ref: z,
            type: "text",
            role: "searchbox",
            enterKeyHint: "search",
            "aria-label": "Поиск чатов и пользователей",
            maxLength: 100,
            className: `${se.searchInput} ym-disable-keys`,
            placeholder: d ? "Имя или @никнейм" : "Поиск",
            value: h,
            onInput: I => c(I.currentTarget.value),
            onKeyDown: (I) => {
              if (I.key === "Escape") {
                I.preventDefault();
                I.stopPropagation();
                c("");
                m(false);
              }
            },
          }),
          h &&
            u("button", {
              type: "button",
              className: se.clearSearch,
              "aria-label": "Очистить поиск чатов",
              onClick: () => {
                c("");
                z.current?.focus();
              },
              children: "×",
            }),
        ],
      }),
      u("div", {
        className: se.filters,
        role: "group",
        "aria-label": "Фильтр чатов",
        children: [
          u("button", {
            type: "button",
            "aria-pressed": g === "all",
            onClick: () => p("all"),
            children: "Все",
          }),
          A.length > 0 &&
            u("button", {
              type: "button",
              "aria-pressed": g === "requests",
              onClick: () => p("requests"),
              children: ["Запросы ", A.length],
            }),
          u("button", {
            type: "button",
            "aria-pressed": g === "unread",
            onClick: () => p("unread"),
            children: "Непрочитанные",
          }),
        ],
      }),
      E.length >= 2 &&
        u("div", {
          className: se.filters,
          role: "group",
          "aria-label": "Область поиска",
          children: [
            u("button", {
              type: "button",
              "aria-pressed": u === "people",
              onClick: () => f("people"),
              children: "Чаты и люди",
            }),
            u("button", {
              type: "button",
              "aria-pressed": u === "messages",
              onClick: () => f("messages"),
              children: "Сообщения",
            }),
          ],
        }),
      u("div", {
        className: se.items,
        children:
          E.length >= 2 && u === "messages"
            ? F.current === o
              ? u(tl, { query: h, chats: chats })
              : u("p", {
                  role: "status",
                  className: se.resultHint,
                  children: [
                    x?.owner === o
                      ? "Не удалось загрузить все чаты"
                      : "Загружаем список чатов...",
                    x?.owner === o &&
                      u("button", {
                        type: "button",
                        className: se.retryButton,
                        onClick: () => y(I => I + 1),
                        children: "Повторить",
                      }),
                  ],
                })
            : u(Ve, {
                children: [
                  E &&
                    u("h2", { className: se.sectionTitle, children: "Чаты" }),
                  E &&
                    x &&
                    x.owner === o &&
                    !x.complete &&
                    u("div", {
                      className: se.empty,
                      role: "status",
                      children: [
                        "Не все чаты загружены ",
                        u("button", {
                          type: "button",
                          className: se.retryButton,
                          onClick: () => y(I => I + 1),
                          children: "Повторить загрузку чатов",
                        }),
                      ],
                    }),
                  !E && chats.length === 0 && (i === "loading" || i === "idle")
                    ? u("div", {
                        className: se.stateBox,
                        role: "status",
                        children: [
                          u("span", {
                            className: se.spinner,
                            "aria-label": "Загрузка",
                          }),
                          u("span", {
                            className: se.stateHint,
                            children: "Загрузка чатов…",
                          }),
                        ],
                      })
                    : !E && chats.length === 0 && i === "error"
                    ? u("div", {
                        className: se.stateBox,
                        children: [
                          u("p", {
                            className: se.stateTitle,
                            children: "Ошибка загрузки чатов",
                          }),
                          u("button", {
                            type: "button",
                            className: se.retryButton,
                            onClick: () => a(),
                            children: "Повторить",
                          }),
                        ],
                      })
                    : !E && chats.length === 0 && i === "ready"
                    ? u("div", {
                        className: se.stateBox,
                        children: [
                          u("p", {
                            className: se.stateTitle,
                            children: "Нет сообщений",
                          }),
                          s?.subscription?.isActive !== false &&
                            u("p", {
                              className: se.stateHint,
                              children: "Начните переписку первым",
                            }),
                          u("button", {
                            type: "button",
                            className: se.retryButton,
                            onClick: Y,
                            children: "Новое сообщение",
                          }),
                        ],
                      })
                    : U.length === 0
                    ? u("div", {
                        className: se.empty,
                        children: E
                          ? i === "loading"
                            ? "Поиск по чатам…"
                            : x && x.owner === o && !x.complete
                            ? "В загруженных чатах не найдено"
                            : "Ничего не найдено"
                          : "Всё прочитано",
                      })
                    : U.map(I => u(
                    Qc,
                    {
                      chat: I,
                      active: I.id === activeChatId,
                      onClick: () => {
                        c("");
                        m(false);
                        onSelect(I.id);
                      },
                    },
                    I.id
                  )
                      ),
                  E &&
                    u("section", {
                      "aria-label": "Пользователи ИТД",
                      children: [
                        u("h2", {
                          className: se.sectionTitle,
                          children: "Пользователи",
                        }),
                        !C || C.status === "loading"
                          ? u("div", {
                              className: se.empty,
                              role: "status",
                              children: "Поиск пользователей…",
                            })
                          : C.status === "error"
                          ? u("div", {
                              className: se.empty,
                              role: "status",
                              children: [
                                "Не удалось найти пользователей ",
                                u("button", {
                                  type: "button",
                                  className: se.retryButton,
                                  onClick: () => y(I => I + 1),
                                  children: "Повторить поиск",
                                }),
                              ],
                            })
                          : C.users.length === 0
                          ? u("div", {
                              className: se.empty,
                              role: "status",
                              children: "Пользователи не найдены",
                            })
                          : u(Ve, {
                              children: [
                                C.users.map((I) => {
                                  const v = I.userId ?? I.id;
                                  const q = dn(I.avatar);
                                  return u(
                                    "button",
                                    {
                                      type: "button",
                                      className: se.item,
                                      disabled: !!$,
                                      onClick: () => {
                                        R(I);
                                      },
                                      "aria-label": `Написать ${I.displayName}`,
                                      children: [
                                        u("span", {
                                          className: se.avatar,
                                          children: u(nn, {
                                            src: q.avatar,
                                            emoji: q.avatarEmoji,
                                            name: I.displayName,
                                            fallbackClass: se.avatarFallback,
                                          }),
                                        }),
                                        u("span", {
                                          className: se.content,
                                          children: [
                                            u("span", {
                                              className: se.name,
                                              children: I.displayName,
                                            }),
                                            u("span", {
                                              className: se.preview,
                                              children: I.username
                                                ? `@${I.username}`
                                                : "Пользователь ИТД",
                                            }),
                                          ],
                                        }),
                                      ],
                                    },
                                    v
                                  );
                                }),
                                u("p", {
                                  className: se.resultHint,
                                  children:
                                    C.users.length >= 20
                                      ? "Первые 20 результатов. Уточните запрос."
                                      : "",
                                }),
                              ],
                            }),
                      ],
                    }),
                ],
              }),
      }),
    ],
  });
};

const rl = "Dsxn";
const sl = "nJAY";
const il = "F5KS";
const ol = "TIcR";
const al = "NtCv";
const cl = "ReL7";
const ll = "uMeX";
const ul = "KGts";
const dl = "IiSm";
const hl = "xXte";
const fl = "EoQr";
const ml = "clZc";
const pl = "Avnl";
const gl = "mczG";
const vl = "mLYM";
const bl = "M6b3";
const yl = "J1iK";
const wl = "SvCG";
const kl = "kEeL";
const Cl = "Vtts";

const Le = {
  window: rl,
  hiddenOnMobile: sl,
  composer: il,
  systemNotice: ol,
  historyError: al,
  empty: cl,
  emptyTitle: ll,
  emptyText: ul,
  emptyActions: dl,
  selectionBar: hl,
  selectionAction: fl,
  selectionLimit: ml,
  selectionCancel: pl,
  selectionActionDanger: gl,
  blockNotice: vl,
  dropOverlay: bl,
  dropOverlayBox: yl,
  olderHistoryError: wl,
  requestNotice: kl,
  emptyArtwork: Cl,
};

function Nl({ chatId, peer, onBlocked }) {
  const [s, o] = d(false);
  async function l(i) {
    if (s) {
      return;
    }
    const a = Pe();
    o(true);
    try {
      if (i) {
        await hn.blockUser(peer);
      } else {
        await xt.acceptRequest(chatId);
      }

      if (!ie(a)) {
        return;
      }

      if (i) {
        onBlocked();
      }

      await bA.getState().loadChats();
    } catch {
      if (ie(a)) {
        Ae.error(
          i
            ? "Не удалось заблокировать пользователя"
            : "Не удалось принять запрос"
        );
      }
    } finally {
      if (ie(a)) {
        o(false);
      }
    }
  }
  return u("div", {
    className: Le.requestNotice,
    role: "region",
    "aria-label": "Запрос на переписку",
    children: [
      u("strong", { children: "Запрос на переписку" }),
      u("p", {
        children:
          "Вы не подписаны на этого человека. Примите запрос, чтобы ответить.",
      }),
      u("div", {
        children: [
          u(Lt, {
            size: "sm",
            loading: s,
            onClick: () => {
              l(false);
            },
            children: "Принять",
          }),
          u(Lt, {
            size: "sm",
            variant: "ghost",
            disabled: s,
            onClick: () => {
              l(true);
            },
            children: "Заблокировать",
          }),
        ],
      }),
    ],
  });
}
const Sl = "QaUk";
const El = "m6si";
const Ml = "RrV4";
const xl = "qlgy";
const Rl = "eWYH";
const Tl = "Rqmw";
const $l = "ZFX5";
const Al = "nwg1";
const Il = "jxqU";
const Ll = "lANi";
const Pl = "VNqM";
const Dl = "lxVj";
const Bl = "g8j1";
const _l = "jB3s";
const Fl = "CtIg";
const Ol = "cm4a";
const jl = "DMWi";

const We = {
  header: Sl,
  backButton: El,
  searchActive: Ml,
  connectionNotice: xl,
  historySearchButton: Rl,
  miniPlayer: Tl,
  avatarWrap: $l,
  avatar: Al,
  onlineDot: Il,
  avatarFallback: Ll,
  info: Pl,
  nameRow: Dl,
  identityName: Bl,
  name: _l,
  status: Fl,
  statusText: Ol,
  statusOnline: jl,
};

class zl {
  pages = new Map();
  bytes = 0;
  revision = 0;
  maxPages;
  maxBytes;
  constructor(n = 20, r = 8 * 1024 * 1024) {
    (this.maxPages = n);
    (this.maxBytes = r);
  }
  clear() {
    this.pages.clear();
    (this.bytes = 0);
    this.revision++;
  }
  async read(n, r, s) {
    const o = n ?? "";
    const l = this.pages.get(o);
    if (l) {
      return l;
    }
    const i = this.revision;
    const a = await r();
    if (!s() || this.revision !== i) {
      return a;
    }
    const h = new TextEncoder().encode(JSON.stringify(a)).byteLength;

    if (this.pages.size < this.maxPages &&
      this.bytes + h <= this.maxBytes) {
      this.pages.set(o, a);
      (this.bytes += h);
    }

    return a;
  }
}
const Hl = "groR";
const Wl = "osDD";
const ql = "SYmN";
const Ul = "Rcq3";
const Vl = "ebuB";
const Gl = "QY2L";
const Xl = "b2vL";
const Kl = "JU6k";
const Yl = "rsug";
const Jl = "Byew";
const Ql = "vo1c";
const Zl = "pj0F";
const eu = "rgQn";
const tu = "slmC";
const nu = "tVeF";
const ru = "QONB";

const nt = {
  panel: Hl,
  toolbar: Wl,
  searchField: ql,
  cancel: Ul,
  input: Vl,
  clearButton: Gl,
  iconButton: Xl,
  more: Kl,
  navigation: Yl,
  status: Jl,
  arrows: Ql,
  resultMeta: Zl,
  resultAuthor: eu,
  jumpError: tu,
  up: nu,
  down: ru,
};

function su({ chatId, onClose, onQueryChange }) {
  const s = At();

  const o = bA(J => J.chats.find(V => V.chat_id === chatId));

  const l = In(o ?? null, s?.id ?? null, s?.displayName ?? null);
  const [i, a] = d("");
  const [h, c] = d([]);
  const [u, f] = d(0);
  const d = A(0);

  const m = (J) => {
    (d.current = J);
    f(J);
  };

  const [g, p] = d(0);
  const E = A(0);
  const S = A([]);
  const y = A(new zl()).current;
  const [P, N] = d(0);
  const x = A(0);
  const k = `${chatId}:${s?.id ?? ""}`;
  const $ = A(k);
  $.current = k;
  const [O, F] = d(null);
  const [z, Y] = d(false);
  const [Q, C] = d(false);
  const [R, B] = d(false);
  const K = A(null);
  const A = A(0);
  const [U, I] = d(false);
  const [v, q] = d("");
  const oe = A(0);
  const de = A(false);
  const D = A(null);
  const Z = A(null);

  const H = () => {
    oe.current++;
    A.current++;
    C(false);
    B(false);
    D.current?.abort();
    (de.current = false);
  };

  const W = async (J, V = oe.current) => {
    const Se = ++A.current;
    C(true);
    B(false);

    while (K.current) {
      await K.current;
    }

    if (Se !== A.current || V !== oe.current || $.current !== k) {
      return;
    }
    const me = Pe();
    let ke = false;

    const Be = bA.subscribe((_e, Ze) => {
      const et = _e.scrollIntent;

      if (et &&
        et !== Ze.scrollIntent &&
        et.kind === "message" &&
        et.chatId === chatId &&
        et.messageId === J) {
        (ke = true);
      }
    });

    const Ge = bA.getState()
      .jumpToMessage(chatId, J)
      .catch(() => {
        ke = false;
      })
      .finally(Be);

    (K.current = Ge);
    await Ge;

    if (K.current === Ge) {
      (K.current = null);
    }

    if (Se === A.current &&
      V === oe.current &&
      $.current === k &&
      ie(me)) {
      C(false);
      B(!ke);
    }
  };

  const ve = () => {
    H();
    onClose();
  };

  const De = (J) => {
    (E.current = 0);
    H();
    (S.current = []);
    c([]);
    m(0);
    F(null);
    I(false);
    q("");
    Y(false);
    a(J);
    onQueryChange?.(J.trim().length >= 2 ? J.trim() : "");
    (x.current = 0);
    N(0);
  };

  const Ne = q(
    async (J, V, Se) => {
      if (de.current || V !== oe.current) {
        return;
      }
      de.current = true;
      const me = new AbortController();
      D.current = me;
      const ke = Pe();

      const Be = () => !me.signal.aborted && oe.current === V && $.current === k && ie(ke);

      Y(true);
      q("");
      try {
        const Ge = new Map(
          (J ? S.current : []).map(He => [He.message_id, He])
        );
        let _e = J;
        let Ze = J ? x.current : 0;
        let et = Ge.size > 0;
        let itdSearchPages = 0;
        do {
          const page = await xt.searchMessages(
            chatId,
            Se,
            { before: _e, limit: 50 },
            me.signal
          );
          if (!Be()) {
            return;
          }
          itdSearchPages++;
          const He = {
            hits: page.results,
            next: page.next_before,
            scanned: page.scanned,
          };
          (Ze += He.scanned);
          (x.current = Ze);
          N(Ze);
          for (const je of He.hits) {
            Ge.set(je.message_id, {
              message_id: je.message_id,
              sender_id: je.sender_id,
              created_at: je.created_at,
            });
          }
          const Ke = [...Ge.values()];
          (S.current = Ke);
          c(Ke);

          if (!et && Ke.length) {
            (et = true);
            m(0);
            W(Ke[0].message_id, V);
          }

          F(He.next);
          (_e = He.next ?? undefined);
        } while (_e && itdSearchPages < 5 && Be());

        if (Be()) {
          I(true);
        }
      } catch {
        if (Be()) {
          q("Не удалось выполнить поиск. Попробуйте ещё раз.");
        }
      } finally {
        if (oe.current === V) {
          (de.current = false);
          Y(false);
        }
      }
    },
    [chatId, k, y]
  );

  h(
    () => {
      Z.current?.focus();

      return () => {
        oe.current++;
        A.current++;
        D.current?.abort();
        y.clear();
      };
    },
    []
  );

  h(() => {
    const J = () => {
      y.clear();
      H();
      (S.current = []);
      c([]);
      m(0);
      F(null);
      I(false);
      Y(false);

      if ((Z.current?.value.trim().length ?? 0) >= 2) {
        if (E.current++ < 2) {
          q("");
          p(ke => ke + 1);
        } else {
          q("Переписка изменилась. Повторите поиск.");
        }
      }
    };

    const V = Xn(chatId, J);

    const Se = Zs.addEventListener((ke) => {
      if ("chat_id" in ke &&
        ke.chat_id === chatId &&
        [
          "new_message",
          "new_messages",
          "own_messages",
          "chat_created",
        ].includes(ke.type)) {
        y.clear();
      }
    });

    const me = bA.subscribe((ke, Be) => {
      if (Be.chats.some(Ge => Ge.chat_id === chatId) &&
        !ke.chats.some(Ge => Ge.chat_id === chatId)) {
        J();
      }
    });

    return () => {
      V();
      me();
      Se();
    };
  }, [chatId]);

  h(() => {
    const J = ++oe.current;
    D.current?.abort();
    (de.current = false);
    (S.current = []);
    c([]);
    m(0);
    F(null);
    q("");
    I(false);
    Y(false);
    (x.current = 0);
    N(0);
    const V = i.trim();
    if (V.length < 2) {
      return;
    }
    Y(true);
    const Se = window.setTimeout(() => {
      Ne(undefined, J, V);
    }, 400);
    return () => {
      clearTimeout(Se);
      D.current?.abort();
    };
  }, [i, chatId, Ne, onQueryChange, g]);

  const _ = (J) => {
    if (!h.length || z || v) {
      return;
    }
    const V = (d.current + J + h.length) % h.length;
    m(V);
    W(h[V].message_id);
  };

  const ne = h[u];

  const ce = z
    ? P
      ? `Просмотрено: ${P} · найдено: ${h.length}`
      : "Поиск…"
    : v ||
      (U
        ? h.length
          ? `${u + 1} из ${h.length}${O ? "+ · поиск не завершён" : ""}`
          : O
          ? "Поиск не завершён · совпадений пока нет"
          : "Ничего не найдено"
        : i.trim().length >= 2
        ? "Поиск…"
        : "Введите хотя бы два символа");

  return u("div", {
    className: `${nt.panel} ym-hide-content`,
    role: "search",
    "aria-label": "Поиск по переписке",
    onKeyDown: (J) => {
      if (J.key === "Escape") {
        J.preventDefault();
        J.stopPropagation();
        ve();
      }
    },
    children: [
      u("div", {
        className: nt.toolbar,
        children: [
          u("div", {
            className: nt.searchField,
            children: [
              u(rs, { size: 18 }),
              u("input", {
                ref: Z,
                type: "text",
                role: "searchbox",
                enterKeyHint: "search",
                className: `${nt.input} ym-disable-keys`,
                value: i,
                maxLength: 200,
                placeholder: "Поиск по сообщениям",
                "aria-label": "Поиск по сообщениям",
                onInput: J => De(J.currentTarget.value),
                onKeyDown: (J) => {
                  if (J.key === "Enter" &&
                    !J.isComposing) {
                    J.preventDefault();
                    _(J.shiftKey ? -1 : 1);
                  }

                  if (J.key === "Escape") {
                    J.preventDefault();
                    J.stopPropagation();
                    ve();
                  }
                },
              }),
              u("button", {
                type: "button",
                className: nt.clearButton,
                "aria-label": "Очистить поиск",
                disabled: !i,
                tabIndex: i ? 0 : -1,
                style: { visibility: i ? "visible" : "hidden" },
                onClick: () => {
                  De("");
                  Z.current?.focus();
                },
                children: u(b8, { size: 16 }),
              }),
            ],
          }),
          u("div", {
            className: nt.navigation,
            children: [
              u("p", {
                className: nt.status,
                role: "status",
                "aria-live": "polite",
                children: ce,
              }),
              !z &&
                (O || v) &&
                u("button", {
                  type: "button",
                  className: nt.more,
                  onClick: () => {
                    Ne(O ?? undefined, oe.current, i.trim());
                  },
                  children: v ? "Повторить" : "Искать дальше",
                }),
              u("div", {
                className: nt.arrows,
                "aria-busy": Q,
                children: [
                  u("button", {
                    type: "button",
                    className: nt.iconButton,
                    "aria-label": "Предыдущее совпадение",
                    disabled: !h.length || z || !!v,
                    onClick: () => _(1),
                    children: u("span", {
                      className: nt.up,
                      children: u(Sr, { size: 20 }),
                    }),
                  }),
                  u("button", {
                    type: "button",
                    className: nt.iconButton,
                    "aria-label": "Следующее совпадение",
                    disabled: !h.length || z || !!v,
                    onClick: () => _(-1),
                    children: u("span", {
                      className: nt.down,
                      children: u(Sr, { size: 20 }),
                    }),
                  }),
                ],
              }),
            ],
          }),
          u("button", {
            type: "button",
            className: nt.cancel,
            onClick: ve,
            children: "Отмена",
          }),
        ],
      }),
      u("div", {
        className: nt.resultMeta,
        children:
          ne &&
          !v &&
          u(Ve, {
            children: [
              u("span", {
                className: nt.resultAuthor,
                children: ei(ne.sender_id, s?.id ?? null, l),
              }),
              u("time", {
                dateTime: ne.created_at,
                children: [un(ne.created_at), ", ", yn(ne.created_at)],
              }),
            ],
          }),
      }),
      R &&
        ne &&
        !v &&
        u("div", {
          className: nt.jumpError,
          role: "alert",
          children: [
            u("span", { children: "Не удалось открыть сообщение." }),
            u("button", {
              type: "button",
              className: nt.more,
              "aria-label": "Повторить переход к сообщению",
              disabled: Q,
              onClick: () => {
                W(ne.message_id);
              },
              children: "Повторить",
            }),
          ],
        }),
    ],
  });
}

const iu = ({
    user,
    chatId,
    isGroup,
    onBack,
    onSearchQuery,
  }) => {
  const l = cs_1({ user: user, isGroup: isGroup });
  const a = At()?.id;
  const h = !isGroup && user.id === a;
  const c = nr(isGroup || h || user.deleted ? null : user.id, true, !l);
  const u = user.deleted || c?.isDeleted === true;

  const f = l
    ? { avatar: Vn, avatarEmoji: undefined }
    : u
    ? { avatar: undefined, avatarEmoji: "👤" }
    : ss(c?.avatar, user.avatar ?? user.avatarEmoji);

  const d = l
    ? "ИТД"
    : u
    ? "Удалённый аккаунт"
    : h
    ? "Сохранённые сообщения"
    : c?.displayName || user.name;

  const m = !l && !h && !u && ti() && user.online;
  const g = ps(c?.lastSeen, c?.gender);
  const p = Pe();
  const E = `${chatId}:${a ?? ""}`;
  const [S, y] = d("");
  const P = !!chatId && S === E;
  h(() => () => onSearchQuery?.(""), [E, onSearchQuery]);
  const N = A(null);
  h(() => y(""), [E]);

  const x = () => {
    onSearchQuery?.("");
    y("");

    requestAnimationFrame(() => N.current?.focus({ preventScroll: true }));
  };

  const k = bA(R => R.typingByChat[n]?.expiresAt ?? 0);

  const [$, O] = d(false);
  h(() => {
    const R = k - Date.now();
    O(R > 0);

    if (R <= 0) {
      return;
    }

    const B = window.setTimeout(() => O(false), R + 50);
    return () => window.clearTimeout(B);
  }, [k]);

  const F = bA(R => R.toggleInfoPanel);

  const z = () => {
    if (a && yt.getState().profile?.id === a && ie(p)) {
      if (l) {
        pt(`/@${Ln}`);
      } else if ((chatId || (!isGroup && user.id))) {
        F();
      }
    }
  };

  const Y = bA(R => R.wsConnected);

  const [Q, C] = d(() => typeof navigator !== "undefined" && navigator.onLine === false);

  h(() => {
    const R = () => C(navigator.onLine === false);
    window.addEventListener("offline", R);
    window.addEventListener("online", R);

    return () => {
      window.removeEventListener("offline", R);
      window.removeEventListener("online", R);
    };
  }, []);

  return u("div", {
    className: `${We.header} ${P ? We.searchActive : ""}`,
    "data-chat-topbar": true,
    children: [
      P
        ? u(su, { chatId: chatId, onClose: x, onQueryChange: onSearchQuery }, E)
        : u(Ve, {
            children: [
              onBack &&
                u("button", {
                  type: "button",
                  className: We.backButton,
                  onClick: onBack,
                  "aria-label": "Назад",
                  children: u(rr, { size: 20 }),
                }),
              u("div", {
                className: We.avatarWrap,
                children: [
                  u("div", {
                    className: We.avatar,
                    children: u(nn, {
                      src: f.avatar,
                      emoji: f.avatarEmoji,
                      name: d,
                      fallbackClass: We.avatarFallback,
                    }),
                  }),
                  Y && m && u("span", { className: We.onlineDot }),
                ],
              }),
              u("button", {
                type: "button",
                className: We.info,
                onClick: z,
                disabled: !l && !chatId && !user.id,
                title: l ? `Открыть профиль @${Ln}` : undefined,
                children: [
                  u("div", {
                    className: We.nameRow,
                    children: u(Gn, {
                      userId: isGroup || u || h ? undefined : user.id,
                      name: d,
                      size: "sm",
                      className: `${We.name} ${We.identityName}`,
                      verified:
                        !u &&
                        !h &&
                        (c?.verified ?? c?.isVerified ?? user.verified),
                      pin: u || h ? null : c?.pin,
                      hasNuksta: !h && c?.hasNuksta,
                    }),
                  }),
                  u("div", {
                    className: We.status,
                    children: l
                      ? u("span", {
                          className: We.statusText,
                          children: "Системные уведомления",
                        })
                      : u
                      ? u("span", {
                          className: We.statusText,
                          children: "Аккаунт удалён",
                        })
                      : h
                      ? u("span", {
                          className: We.statusText,
                          children: "Ваши заметки и файлы",
                        })
                      : Y
                      ? $
                        ? u(ys, { chatId: chatId })
                        : isGroup
                        ? u("span", {
                            className: We.statusText,
                            children: "Группа",
                          })
                        : m
                        ? u("span", {
                            className: We.statusOnline,
                            children: "в сети",
                          })
                        : u("span", {
                            className: We.statusText,
                            children: g,
                          })
                      : u("span", {
                          className: We.statusText,
                          children: "Соединение…",
                        }),
                  }),
                ],
              }),
              chatId &&
                u("button", {
                  ref: N,
                  type: "button",
                  className: We.historySearchButton,
                  "aria-label": "Поиск по истории сообщений",
                  onClick: () => y(E),
                  children: u(rs, { size: 20 }),
                }),
            ],
          }),
      u("div", {
        className: We.miniPlayer,
        "data-chat-miniplayer": true,
        children: u(ni, {}),
      }),
      !Y &&
        u("div", {
          className: We.connectionNotice,
          role: "status",
          children: Q
            ? "Нет сети. Проверьте подключение"
            : "Восстанавливаем связь. Сообщения могут приходить с задержкой",
        }),
    ],
  });
};

const Sn = 50;
const ou = 500;
function au({
  rowRef,
  message,
  onReply,
  onOpenMenu,
  isSelecting,
  replyDisabled = false,
}) {
  const [i, a] = d(0);
  const [h, c] = d(false);
  const u = A(message);
  const f = A(onReply);
  const d = A(onOpenMenu);
  const m = A(isSelecting);
  (u.current = message);
  (f.current = onReply);
  (d.current = onOpenMenu);
  (m.current = isSelecting);

  h(() => {
    const p = rowRef.current;
    if (!p) {
      return;
    }
    let E = 0;
    let S = 0;
    let y = false;
    let P = false;
    let N = 0;
    let x = null;
    let k = false;
    let $ = -Infinity;
    let O = false;
    let F = false;
    let z = 0;
    let Y = 0;
    let Q = 0;
    let C = 0;
    let R = "";

    const B = () => {
      if (x) {
        clearTimeout(x);
        (x = null);
      }
    };

    const K = () => {
      (y = false);
      B();
      (N = 0);
      c(false);
      a(0);
    };

    const A = (H) => {
      ($ = performance.now());
      K();

      if (H.touches.length === 1) {
        if (!m.current) {
          (E = H.touches[0].clientX);
          (S = H.touches[0].clientY);
          (y = true);
          (P = false);
          (N = 0);
          (k = false);

          d.current &&
            (x = setTimeout(() => {
            (x = null);
            (k = true);

            if (navigator.vibrate) {
              navigator.vibrate(10);
            }

            d.current?.(u.current.id);
          }, ou));
        }
      }
    };

    const U = (H) => {
      if (!y) {
        return;
      }
      if (H.touches.length !== 1) {
        K();
        return;
      }
      const W = H.touches[0].clientX - E;
      const ve = H.touches[0].clientY - S;

      if ((Math.abs(W) > 15 || Math.abs(ve) > 15)) {
        B();
      }

      if (!replyDisabled) {
        if (!P) {
          if (Math.abs(W) < 8 && Math.abs(ve) < 8) {
            return;
          }
          if (Math.abs(ve) > Math.abs(W)) {
            (y = false);
            B();
            return;
          }
          (P = true);
          c(true);
        }

        if (W < 0) {
          H.preventDefault();
          (N = Math.max(W, -80));
          a(N);
        } else {
          (N = 0);
          a(0);
        }
      }
    };

    const I = (ev) => {
      if (y &&
      k &&
      ev.cancelable &&
      u.current.entities?.some(x => x.type === "sticker")) {
        ev.preventDefault();
      }

      if (y) {
        (y = false);
        B();
        c(false);
        !k && Math.abs(N) >= Sn && f.current && f.current(u.current);
        a(0);
      }
    };

    const v = (H = false) => {
      if (!O) {
        return;
      }
      const W = H && O && F && !m.current && Q <= -Sn;

      if (F) {
        (C = performance.now() + 250);
      }

      O = false;
      F = false;
      (Q = 0);
      (p.style.userSelect = R);
      c(false);
      a(0);
      window.removeEventListener("mousemove", q);
      window.removeEventListener("mouseup", oe);
      window.removeEventListener("blur", de);

      if (W) {
        f.current?.(u.current);
      }
    };

    const q = (H) => {
      if (!O) {
        return;
      }
      if (!(H.buttons & 1) || m.current) {
        v();
        return;
      }
      const W = H.clientX - z;
      const ve = H.clientY - Y;
      if (!F) {
        if (Math.max(Math.abs(W), Math.abs(ve)) < 8) {
          return;
        }
        if (W >= 0 || Math.abs(ve) > Math.abs(W)) {
          v();
          return;
        }
        (F = true);
        (p.style.userSelect = "none");
        c(true);
      }
      H.preventDefault();
      document.getSelection()?.removeAllRanges();
      (Q = Math.max(-80, Math.min(0, W)));
      a(Q);
    };

    const oe = () => v(true);

    const de = () => v();

    const D = (H) => {
      if (H.button !== 0 ||
      H.ctrlKey ||
      H.metaKey ||
      H.altKey ||
      H.shiftKey ||
      m.current ||
      replyDisabled ||
      !f.current ||
      performance.now() - $ < 800) {
        return;
      }
      const W = H.target instanceof Element ? H.target : null;

      if (W?.closest("[data-message-bubble]") && !W.closest(
        '[data-message-text],button,a,input,textarea,[role="button"],[role="slider"],img,video,audio'
      )) {
        (R = p.style.userSelect);
        (O = true);
        (F = false);
        (Q = 0);
        (z = H.clientX);
        (Y = H.clientY);
        window.addEventListener("mousemove", q);
        window.addEventListener("mouseup", oe);
        window.addEventListener("blur", de);
      }
    };

    const Z = (H) => {
      if (performance.now() < C) {
        H.preventDefault();
        H.stopPropagation();
      }
    };

    p.addEventListener("touchstart", A, { passive: true });
    p.addEventListener("touchmove", U, { passive: false });
    p.addEventListener("touchend", I);
    p.addEventListener("touchcancel", K);
    p.addEventListener("mousedown", D);
    p.addEventListener("click", Z, true);

    return () => {
      B();
      p.removeEventListener("touchstart", A);
      p.removeEventListener("touchmove", U);
      p.removeEventListener("touchend", I);
      p.removeEventListener("touchcancel", K);
      v();
      p.removeEventListener("mousedown", D);
      p.removeEventListener("click", Z, true);
    };
  }, [rowRef, replyDisabled]);

  const g = Math.min(Math.abs(i) / Sn, 1);
  return {
    dragX: i,
    isDragging: h,
    replyOpacity: g,
    replyScale: 0.6 + 0.4 * g,
  };
}
const cu = 240;
function Rr(e, n) {
  const r = new Map(n.map(i => [it(i.reaction), i]));

  const o = [
    ...e.flatMap((i) => {
      const a = it(i.view.reaction);
      const h = r.get(a);
      return h ? (r.delete(a), [h]) : [];
    }),
    ...r.values(),
  ].map((i) => {
    const a = e.find(h => it(h.view.reaction) === it(i.reaction));
    return {
      view: i,
      leaving: false,
      ...(a?.animate === false ? { animate: false } : {}),
    };
  });

  const l = new Set(n.map(i => it(i.reaction)));

  e.forEach((i, a) => {
    if (!l.has(it(i.view.reaction))) {
      o.splice(Math.min(a, o.length), 0, { ...i, leaving: true });
    }
  });

  return o;
}
function lu(e) {
  const n = (e ?? []).filter(i => i.reaction.type === "emoji" && i.count > 0);

  const r = JSON.stringify(n.map(i => [it(i.reaction), i.count, i.chosen]));

  const [s, o] = d(() => ({
    signature: r,

    entries: Rr([], n).map(i => ({
      ...i,
      animate: false
    }))
  }));

  let l = s;

  if (s.signature !== r) {
    (l = { signature: r, entries: Rr(s.entries, n) });
    o(l);
  }

  h(() => {
    if (!l.entries.some(a => a.leaving)) {
      return;
    }
    const i = window.setTimeout(() => {
      o(a => ({
        ...a,
        entries: a.entries.filter(h => !h.leaving)
      }));
    }, cu);
    return () => window.clearTimeout(i);
  }, [l]);

  return l.entries;
}
const uu = "DST0";
const du = "ebNX";
const hu = "Hy5e";
const fu = "AAVl";
const mu = "lPBw";
const pu = "Nbua";
const gu = "P1nm";
const vu = "frGk";
const bu = "CqBa";
const yu = "V9QM";

const bt = {
  grid: uu,
  cell: du,
  single: hu,
  grid2: fu,
  grid3: mu,
  grid4: pu,
  rows: gu,
  row: vu,
  flush: bu,
  flushWrap: yu,
};

function ks(e, n) {
  const r = Number.isFinite(e) && e > 0 ? e : 320;
  const s = Number.isFinite(n) && n > 0 ? n : 240;
  const o = Math.min(1, 420 / r, 400 / s);
  return {
    width: Math.round(Math.max(128, r * o)),
    height: Math.round(Math.max(96, s * o)),
  };
}
function wu(e) {
  if (e === 5) {
    return [2, 3];
  }
  const n = [];
  let r = e;

  while (r >= 3) {
    n.push(3);
    (r -= 3);
  }

  if (r > 0) {
    n.push(r);
  }

  if (n.length >= 2 &&
    n[n.length - 1] === 1 &&
    n[n.length - 2] === 3) {
    (n[n.length - 2] = 2);
    (n[n.length - 1] = 2);
  }

  return n;
}
const Tr = ({ img, index, onOpen }) => {
  const s = bA(h => h.activeChatId);

  const { ref, visible } = rn();
  const { src, refreshSrc } = is(s, img.fileId, img.url, img.thumbUrl, visible);
  return u("button", {
    ref: ref,
    type: "button",
    className: bt.cell,
    onClick: h => onOpen(index, h.currentTarget),
    "aria-label": "Открыть изображение",
    children: u(sr, {
      src: src,
      pending: visible && !src && !!(img.thumbUrl || img.url),
      thumbhash: img.thumbhash,
      uploadProgress: img.uploadProgress,
      onCancel: img.onCancelUpload,
      refreshSrc: img.fileId ? refreshSrc : undefined,
    }),
  });
};
function ku({ images, flush }) {
  const r = A(Bt()).current;

  const s = Kn(u => u.open);

  const o = A(null);
  if (images.length === 0) {
    return null;
  }

  const l = (u, f) => {
    if (!Ce(r)) {
      return;
    }
    const d = Mt(f);

    const m = (p) => {
      if (!Ce(r) ||
      matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return null;
      }
      const E = o.current?.querySelectorAll("img")[p];
      return E ? Mt(E) : null;
    };

    const g = bA.getState().activeChatId;
    s(Yn(g, images), u, d, m, { zoomable: true });
  };

  const i = images.length;

  const a = (u) => {
    if (!flush) {
      return u;
    }
    const f = bG(images[0]?.thumbhash);
    return u("div", {
      className: bt.flushWrap,
      style: f ? { backgroundImage: `url(${f})` } : undefined,
      onClick: (d) => {
        if (d.target !== d.currentTarget) {
          return;
        }
        const m = o.current?.querySelector("img");

        if (m) {
          l(0, m);
        }
      },
      children: u,
    });
  };

  if (i <= 4) {
    const u =
        i === 1
          ? bt.single
          : i === 2
          ? bt.grid2
          : i === 3
          ? bt.grid3
          : bt.grid4;

    const f = i === 1 ? images[0] : null;
    const d = f ? ks(f.width, f.height) : null;

    const m = d
      ? { width: `${d.width}px`, aspectRatio: `${d.width} / ${d.height}` }
      : undefined;

    return a(
      u("div", {
        ref: o,
        className: `${bt.grid} ${u} ${flush ? bt.flush : ""}`,
        style: m,
        children: images.map((g, p) => u(Tr, { img: g, index: p, onOpen: l }, g.id ?? p)
        ),
      })
    );
  }
  const h = wu(i);
  let c = 0;
  return a(
    u("div", {
      ref: o,
      className: `${bt.rows} ${flush ? bt.flush : ""}`,
      children: h.map((u, f) => {
        const d = images.slice(c, c + u);
        const m = c;
        (c += u);

        return u(
          "div",
          {
            className: bt.row,
            children: d.map((g, p) => u(Tr, { img: g, index: m + p, onOpen: l }, g.id ?? m + p)
            ),
          },
          f
        );
      }),
    })
  );
}
const Cu = "Doni";
const Nu = { ring: Cu };
function ar({ progress, size = 40 }) {
  const o = 2 * Math.PI * 15;
  const l = Math.max(0, Math.min(1, progress));
  const i = o * (1 - l);
  const a = size / 2;
  return u("svg", {
    className: Nu.ring,
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`,
    "aria-hidden": "true",
    children: [
      u("circle", {
        cx: a,
        cy: a,
        r: 15,
        fill: "none",
        stroke: "rgba(255, 255, 255, 0.3)",
        strokeWidth: 3,
      }),
      u("circle", {
        cx: a,
        cy: a,
        r: 15,
        fill: "none",
        stroke: "#fff",
        strokeWidth: 3,
        strokeLinecap: "round",
        strokeDasharray: o,
        strokeDashoffset: i,
        transform: `rotate(-90 ${a} ${a})`,
      }),
    ],
  });
}
const Su = "XYXD";
const Eu = { button: Su };
function Cs({ id: id_1, url, name, className = "" }) {
  const o = A(Bt()).current;
  const [l, i] = d(false);
  const a = A(false);
  return u("button", {
    type: "button",
    className: `${Eu.button} ${className}`,
    disabled: l,
    "aria-label": `Скачать ${name}`,
    onClick: async (h) => {
      h.stopPropagation();

      if (!a.current) {
        (a.current = true);
        i(true);
        try {
          await os(o, bA.getState().activeChatId, id_1, url, name);
        } finally {
          (a.current = false);
          i(false);
        }
      }
    },
    children: u(vs, { size: 18 }),
  });
}
function Ns({
  id: id_1,
  url,
  name = "Видео",
  thumbUrl,
  thumbhash,
  width,
  height,
  durationMs,
  flush,
  uploadProgress,
  onCancelUpload,
  messageId,
}) {
  const d = A(Bt()).current;
  const { ref, visible } = rn();

  const p = as(Y => Y.open);

  const E = A(false);
  const [S, y] = d(false);

  const P = bA(Y => Y.activeChatId);

  const { src, refreshSrc } = Jn(P, thumbUrl ? id_1 : undefined, thumbUrl ?? "", visible && !!thumbUrl);
  const k = bG(thumbhash);
  const { width, height } = ks(width, height);
  const F = typeof uploadProgress == "number";

  const z = async () => {
    if (F || E.current || !Ce(d)) {
      return;
    }
    (E.current = true);
    y(true);
    const Y = bA.getState().activeChatId;
    try {
      const Q = await Ct(Y, id_1, url);
      if (!Ce(d) || bA.getState().activeChatId !== Y) {
        return;
      }
      p({
        url: Q,
        width: width,
        height: height,
        poster: src ?? k,
        source: Y && messageId ? { chatId: Y, messageId: messageId } : undefined,
        sourceRect: Mt(ref.current),
        resolveCloseRect: () => Mt(ref.current),
        resolveUrl: async () => {
          if (!Ce(d)) {
            return null;
          }
          const C = await Ct(Y, id_1, Q);
          return Ce(d) ? C : null;
        },
        onDownload: () => os(d, Y, id_1, Q, name),
      });
    } catch (Q) {
      if (Ce(d) &&
        !(Q instanceof Error && Q.name === "AbortError")) {
        Ae.error("Не удалось открыть видео. Попробуйте ещё раз");
      }
    } finally {
      (E.current = false);
      y(false);
    }
  };

  return onCancelUpload("div", {
    className: flush ? X.videoFlushWrap : undefined,
    children: onCancelUpload("div", {
      ref: ref,
      className: `${X.videoPreview} ${flush ? X.videoPreviewFlush : ""}`,
      style: {
        aspectRatio: `${width}/${height}`,
        width: `${width}px`,
        minHeight: "96px",
        ...(k ? { backgroundImage: `url(${k})`, backgroundSize: "cover" } : {}),
      },
      children: [
        onCancelUpload("button", {
          type: "button",
          className: X.videoOpen,
          "aria-label": "Открыть видео",
          "aria-busy": S || undefined,
          disabled: F || S,
          onClick: z,
          children: [
            thumbUrl && onCancelUpload(sr, { src: src, refreshSrc: refreshSrc, thumbhash: thumbhash, alt: "" }),
            onCancelUpload("span", {
              className: X.videoPlayOverlay,
              children: S ? "…" : onCancelUpload(en, {}),
            }),
            onCancelUpload("span", {
              className: X.videoDuration,
              children: durationMs ? cn(durationMs / 1000/* 1e3 */) : "Видео",
            }),
          ],
        }),
        !F && onCancelUpload(Cs, { id: id_1, url: url, name: name, className: X.videoDownload }),
        F &&
          onCancelUpload("div", {
            className: X.uploadOverlay,
            children: [
              onCancelUpload("button", {
                type: "button",
                className: X.uploadCancel,
                onClick: (Y) => {
                  Y.stopPropagation();
                  onCancelUpload?.();
                },
                "aria-label": "Отменить отправку",
                children: [onCancelUpload(ar, { progress: uploadProgress }), onCancelUpload(b8, { size: 14 })],
              }),
              onCancelUpload("span", { children: [Math.round(uploadProgress * 100), "%"] }),
            ],
          }),
      ],
    }),
  });
}
const Mu = "ozHT";
const xu = "vreV";
const Ru = "GVVU";
const Tu = "pmYC";
const $u = "kNk5";
const Au = "ZJee";
const Iu = "WTze";
const Lu = "zTmL";

const $t = {
  audio: Mu,
  playBtn: xu,
  cancelIcon: Ru,
  body: Tu,
  name: $u,
  metaRow: Au,
  progressRow: Iu,
  time: Lu,
};

function Ss({
  id: id_1,
  url,
  name,
  size,
  durationMs,
  uploadProgress,
  messageId,
}) {
  const a = A(Bt()).current;

  const h = Pt(k => k.track?.id === id_1);

  const c = Pt(k => k.track?.id === id_1 && k.isPlaying);

  const u = Pt(k => k.track?.id === id_1 ? k.currentTime : 0);

  const f = Pt(k => k.track?.id === id_1 ? k.duration : 0);

  const d = typeof uploadProgress == "number";
  const [m, g] = d(null);
  h(() => {
    if (durationMs || !url) {
      return;
    }
    const k = new Audio();
    k.preload = "metadata";
    const $ = () => {
      if (Ce(a) && isFinite(k.duration) && k.duration > 0) {
        g(k.duration);
      }
    };
    k.addEventListener("loadedmetadata", $);
    (k.src = url);

    return () => {
      k.removeEventListener("loadedmetadata", $);
      k.removeAttribute("src");
      k.load();
    };
  }, [durationMs, url, a]);
  const p = durationMs ? durationMs / 1000/* 1e3 */ : m ?? 0;
  const E = h ? f : durationMs ? durationMs / 1000/* 1e3 */ : 0;
  const S = h ? u : 0;

  const y = async () => {
    if (!Ce(a)) {
      return;
    }
    if (h) {
      Yt({ id: id_1, url: url, name: name, durationMs: durationMs });
      return;
    }
    const k = bA.getState().activeChatId;
    try {
      const $ = await Ct(k, id_1, url);
      if (!Ce(a)) {
        return;
      }
      Yt({
        id: id_1,
        url: $,
        name: name,
        durationMs: durationMs,
        source: k && messageId ? { chatId: k, messageId: messageId } : undefined,
        resolveUrl: async () => {
          if (!Ce(a)) {
            return null;
          }
          const O = await Ct(k, id_1, $);
          return Ce(a) ? O : null;
        },
      });
    } catch {}
  };

  const P = bA(k => k.cancelUpload);

  const N = (k) => {
    k.stopPropagation();

    if (!d) {
      y();
    }
  };

  const x = (k) => {
    k.stopPropagation();

    if (!d) {
      y();
      return;
    }

    if (messageId) {
      P(messageId);
    }
  };

  return u("div", {
    className: `${$t.audio} ${h ? $t.active : ""}`,
    onClick: N,
    children: [
      u("button", {
        type: "button",
        className: $t.playBtn,
        onClick: x,
        "aria-label": d ? "Отменить отправку" : c ? "Пауза" : "Воспроизвести",
        title: d ? "Отменить отправку" : undefined,
        children: d
          ? u(Ve, {
              children: [
                u(ar, { progress: uploadProgress ?? 0 }),
                u("span", {
                  className: $t.cancelIcon,
                  children: u(b8, { size: 14 }),
                }),
              ],
            })
          : c
          ? u(Qn, {})
          : u(en, {}),
      }),
      u("div", {
        className: $t.body,
        children: [
          u("div", { className: $t.name, title: name, children: name }),
          h
            ? u("div", {
                className: $t.progressRow,
                children: u("div", {
                  className: $t.time,
                  children: [cn(S), " / ", cn(E)],
                }),
              })
            : u("div", {
                className: $t.metaRow,
                children: [size !== undefined ? Kt(size) : null, p > 0 ? cn(p) : null]
                  .filter(Boolean)
                  .join(", "),
              }),
        ],
      }),
      !d && u(Cs, { id: id_1, url: url, name: name }),
    ],
  });
}

const cr = si(() => ({
  values: {}
}));

const Pu = new Map();
const Du = new Set();
const ln = new Set();
const jn = new Map();

const Es = (e, n) => `${e}:${n}`;

function Bu(e, n, r) {
  cr.setState(s => ({
    values: { ...s.values, [Es(e, n)]: r }
  }));
}
async function $r(e, n) {
  const r = Es(e, n);
  if (cr.getState().values[r] || ln.has(r) || (jn.get(r) ?? 0) > Date.now()) {
    return;
  }
  const s = Pe();
  ln.add(r);
  try {
    await xt.markVoiceHeard(e, n);

    if (ie(s)) {
      Bu(e, n, true);
    }
  } catch {
    if (ie(s)) {
      jn.set(r, Date.now() + 30000/* 3e4 */);
    }
  } finally {
    if (ie(s)) {
      ln.delete(r);
    }
  }
}
function En(e, n, r) {
  const s = bA.getState();
  if (s.activeChatId !== e) {
    return;
  }

  const o = [...(s.messagesByChat[e] ?? [])].sort((a, h) => fr(a.message_id).localeCompare(fr(h.message_id))
    );

  const l = o.findIndex(a => a.message_id === n);

  if (l < 0) {
    return;
  }
  const i = o[l + r];
  return i &&
    !i.is_deleted &&
    !i.unavailable &&
    !i._sendStatus &&
    i.attachments.some(a => a.waveform && a.mime?.startsWith("audio/"))
    ? i
    : undefined;
}
function Ms(e, n, r, s, o) {
  const l = Pe();

  const i = async (a) => {
    if (!ie(l)) {
      return;
    }
    const h = En(e, n, a);

    const c = h?.attachments.find(
      u => u.waveform && u.mime?.startsWith("audio/")
    );

    if (!(!h || !c)) {
      try {
        const u = await Ct(e, c.fileId, c.url);
        if (!ie(l) || En(e, n, a)?.message_id !== h.message_id) {
          return;
        }
        await ri(Ms(e, h.message_id, c.fileId, u, c.durationMs ?? 0));
      } catch {}
    }
  };

  return {
    id: `voice:${e}:${n}:${r}`,
    url: s,
    name: "Голосовое сообщение",
    durationMs: o,
    source: { chatId: e, messageId: n },
    resolveUrl: async () => ie(l) ? Ct(e, r, s) : null,
    onProgress: (a) => {
      if (ie(l) && a >= Math.min(2, (o / 1000/* 1e3 */) * 0.8)) {
        $r(e, n);
      }
    },
    onEnded: () => {
      if (ie(l)) {
        $r(e, n);
        i(1);
      }
    },
    navigate: a => i(a),
    canNavigate: a => !!En(e, n, a),
  };
}
tn(() => {
  cr.setState({ values: {} });
  Pu.clear();
  Du.clear();
  ln.clear();
  jn.clear();
});
function zn(e, n, r, s) {
  return !isFinite(e) || e <= 0
    ? Math.max(1, s)
    : Math.max(1, Math.floor((e + r) / (n + r)));
}
function xs(e, n) {
  if (n <= 0 || e.length === 0) {
    return [];
  }
  if (e.length === n) {
    return e;
  }
  const r = new Array(n);
  if (e.length > n) {
    for (let s = 0; s < n; s++) {
      const o = Math.floor((s * e.length) / n);
      const l = Math.max(o + 1, Math.floor(((s + 1) * e.length) / n));
      let i = 0;
      for (let a = o; a < l && a < e.length; a++) {
        if (e[a] > i) {
          (i = e[a]);
        }
      }
      r[s] = i;
    }
  } else {
    for (let s = 0; s < n; s++) {
      const o = Math.min(e.length - 1, Math.floor((s * e.length) / n));
      r[s] = e[o];
    }
  }
  return r;
}
function Rs({ bars, progress, classes }) {
  return u(Ve, {
    children: [
      u("div", {
        className: classes.layer,
        children: bars.map((s, o) => u(
          "span",
          { className: classes.bar, style: { height: `${Math.max(8, s * 100)}%` } },
          o
        )
        ),
      }),
      u("div", {
        className: `${classes.layer} ${classes.fill}`,
        style: { clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)` },
        children: bars.map((s, o) => u(
          "span",
          {
            className: `${classes.bar} ${classes.barActive}`,
            style: { height: `${Math.max(8, s * 100)}%` },
          },
          o
        )
        ),
      }),
    ],
  });
}
const _u = 3;
const Fu = 2;
const Ou = 28;
const Mn = "Голосовое сообщение";

const Ts = ({ id: id_1, url, duration, levels, messageId }) => {
  const l = bA(C => C.activeChatId);

  const i = l && messageId ? `voice:${l}:${messageId}:${id_1}` : id_1;
  const a = A(Bt()).current;

  const h = Pt(C => C.track?.id === i);

  const c = Pt(C => C.track?.id === i && C.isPlaying);

  const u = Pt(C => C.track?.id === i ? C.currentTime : 0);

  const f = Pt(C => C.track?.id === i && C.duration > 0 ? C.duration : duration);

  const d = f > 0 ? Math.min(1, u / f) : 0;

  const m = async () => {
    if (!Ce(a)) {
      return;
    }
    const C = bA.getState().activeChatId;
    try {
      const R = await Ct(C, id_1, url);
      if (!Ce(a)) {
        return;
      }
      Yt(
        C && messageId
          ? Ms(C, messageId, id_1, R, duration * 1000/* 1e3 */)
          : {
              id: id_1,
              url: R,
              name: Mn,
              durationMs: duration * 1000/* 1e3 */,
              source: C && messageId ? { chatId: C, messageId: messageId } : undefined,
              resolveUrl: async () => {
                if (!Ce(a)) {
                  return null;
                }
                const B = await Ct(C, id_1, R);
                return Ce(a) ? B : null;
              },
            }
      );
    } catch {}
  };

  const g = (C) => {
    C.stopPropagation();

    if (!!Ce(a)) {
      if (h) {
        Yt({ id: i, url: url, name: Mn, durationMs: duration * 1000/* 1e3 */ });
        return;
      }
      m();
    }
  };

  const p = A(null);
  const [E, S] = d(false);
  const y = A(null);
  const P = A(false);
  const [N, x] = d(0);
  h(() => {
    const C = p.current;
    if (!C || typeof ResizeObserver === "undefined") {
      return;
    }
    const R = new ResizeObserver((B) => {
      for (const K of B) {
        const A = K.contentRect.width;
        x(U => Math.abs(U - A) >= 1 ? A : U);
      }
    });
    R.observe(C);

    return () => R.disconnect();
  }, []);

  const k = (C) => {
    if (!Ce(a)) {
      return;
    }
    const R = p.current;
    if (!R) {
      return;
    }
    const B = R.getBoundingClientRect();
    const K = Math.max(0, Math.min(1, (C - B.left) / B.width));

    if (f > 0) {
      mr(K * f);
    }
  };

  const $ = (C) => {
    if (C.pointerType === "touch") {
      (y.current = {
        id: C.pointerId,
        x: C.clientX,
        y: C.clientY,
        dragging: false,
      });

      (P.current = false);
      return;
    }

    if (c) {
      C.preventDefault();
      C.stopPropagation();
      S(true);
      k(C.clientX);
      p.current?.setPointerCapture(C.pointerId);
    }
  };

  const O = (C) => {
    C.stopPropagation();

    if (P.current) {
      P.current = false;
      return;
    }

    if (Ce(a)) {
      if (!c) {
        if (h) {
          Yt({ id: i, url: url, name: Mn, durationMs: duration * 1000/* 1e3 */ });
        } else {
          m();
        }
      }
    }
  };

  const F = (C) => {
    const R = y.current;
    if (R?.id === C.pointerId) {
      const B = C.clientX - R.x;
      const K = C.clientY - R.y;
      if (!R.dragging) {
        if (Math.abs(K) > 8 && Math.abs(K) >= Math.abs(B)) {
          (y.current = null);
          (P.current = true);
          return;
        }
        if (!c || Math.abs(B) < 8 || Math.abs(B) <= Math.abs(K)) {
          return;
        }
        (R.dragging = true);
        (P.current = true);
        S(true);
        p.current?.setPointerCapture(C.pointerId);
      }
      C.stopPropagation();
      k(C.clientX);
      return;
    }

    if (E) {
      k(C.clientX);
    }
  };

  const z = (C) => {
    (y.current = null);
    S(false);

    if (p.current?.hasPointerCapture(C.pointerId)) {
      p.current.releasePointerCapture(C.pointerId);
    }
  };

  const Y = a6(() => {
    const C = zn(N, _u, Fu, Ou);
    return levels && levels.length > 0 ? xs(levels, C) : ju(id_1, C);
  }, [levels, N, id_1]);

  const Q = h && u > 0 ? u : duration;
  return u("div", {
    className: X.voice,
    onClick: O,
    children: [
      u("button", {
        type: "button",
        className: X.voicePlay,
        onClick: g,
        "aria-label": c ? "Пауза" : "Воспроизвести",
        children: c ? u(Qn, {}) : u(en, {}),
      }),
      u("div", {
        className: X.voiceMeta,
        children: [
          u("div", {
            ref: p,
            className: X.voiceWaveform,
            onPointerDown: $,
            onPointerMove: F,
            onPointerUp: z,
            onPointerCancel: z,
            role: "slider",
            tabIndex: 0,
            onKeyDown: (C) => {
              if (!h || !Ce(a)) {
                return;
              }
              const R =
                C.key === "Home"
                  ? 0
                  : C.key === "End"
                  ? f
                  : C.key === "ArrowRight"
                  ? Math.min(f, u + 5)
                  : C.key === "ArrowLeft"
                  ? Math.max(0, u - 5)
                  : null;

              if (R !== null) {
                C.preventDefault();
                C.stopPropagation();
                mr(R);
              }
            },
            "aria-valuemin": 0,
            "aria-valuemax": Math.round(f),
            "aria-valuenow": Math.round(u),
            "aria-label": "Перемотать",
            children: u(Rs, {
              bars: Y,
              progress: d,
              classes: {
                layer: X.voiceBars,
                fill: X.voiceBarsFill,
                bar: X.voiceBar,
                barActive: X.voiceBarActive,
              },
            }),
          }),
          u("div", { className: X.voiceCaption, children: Pn(Q) }),
        ],
      }),
    ],
  });
};

function ju(e, n) {
  let r = 5381;
  for (let o = 0; o < e.length; o++) {
    r = ((r << 5) + r + e.charCodeAt(o)) | 0;
  }
  const s = new Array(n);
  for (let o = 0; o < n; o++) {
    r = (Math.imul(r, 1664525) + 1013904223) | 0;
    const l = ((r >>> 0) % 1000/* 1e3 */) / 1000/* 1e3 */;
    const i = 0.35 + 0.65 * Math.sin((o / Math.max(1, n - 1)) * Math.PI);
    s[o] = Math.max(0.12, l * i);
  }
  return s;
}
const zu = new Set([
  "exe",
  "msi",
  "msix",
  "bat",
  "cmd",
  "com",
  "scr",
  "pif",
  "cpl",
  "reg",
  "dll",
  "hta",
  "lnk",
  "gadget",
  "js",
  "jse",
  "mjs",
  "vbs",
  "vbe",
  "wsf",
  "wsh",
  "ps1",
  "psm1",
  "dmg",
  "pkg",
  "app",
  "command",
  "sh",
  "bash",
  "zsh",
  "run",
  "appimage",
  "deb",
  "rpm",
  "apk",
  "apks",
  "jar",
]);
function Ar(e) {
  const n = e.lastIndexOf(".");
  return n !== -1 && zu.has(e.slice(n + 1).toLowerCase());
}

const $s = ({
    id: id_1,
    url,
    name,
    mime,
    size,
    messageId,
    uploadProgress,
  }) => {
  const a = A(Bt()).current;
  const [h, c] = d(false);
  const [u, f] = d(false);

  const d = bA(S => S.cancelUpload);

  const m = typeof uploadProgress == "number";
  const g = cs(name);

  const p = async () => {
    if (Ce(a)) {
      f(true);
      try {
        const S = bA.getState().activeChatId;
        const y = await Ct(S, id_1, url);
        if (!Ce(a)) {
          return;
        }
        oi(y, name);
      } catch (S) {
        if (Ce(a) &&
          !(S instanceof Error && S.name === "AbortError")) {
          Ae.error("Не удалось начать скачивание. Попробуйте ещё раз");
        }
      } finally {
        if (Ce(a)) {
          f(false);
          c(false);
        }
      }
    }
  };

  const E = (S) => {
    S.stopPropagation();

    if (!Ce(a)) {
      return;
    }

    if (m) {
      if (messageId) {
        d(messageId);
      }

      return;
    }

    if ((/^(image|video|audio)\//.test(mime) || mime === "application/pdf") &&
    !Ar(g.name)) {
      p();
    } else {
      c(true);
    }
  };

  return u(Ve, {
    children: [
      u("div", {
        className: X.file,
        onClick: E,
        title: m ? "Отменить отправку" : `Скачать ${g.name}`,
        children: [
          u("button", {
            type: "button",
            className: X.fileCircle,
            onClick: E,
            "aria-label": m ? "Отменить отправку" : "Скачать",
            children: m
              ? u(Ve, {
                  children: [
                    u(ar, { progress: uploadProgress ?? 0 }),
                    u("span", {
                      className: X.fileCancelIcon,
                      children: u(b8, { size: 14 }),
                    }),
                  ],
                })
              : u(vs, { size: 20 }),
          }),
          u("div", {
            className: X.fileBody,
            children: [
              u("span", {
                className: X.fileName,
                dir: "ltr",
                children: [
                  u("bdi", {
                    dir: "auto",
                    className: X.fileStem,
                    children: g.stem,
                  }),
                  u("bdi", {
                    dir: "ltr",
                    className: X.fileExtension,
                    children: g.extension,
                  }),
                ],
              }),
              m
                ? u("span", {
                    className: X.fileSize,
                    role: "progressbar",
                    "aria-label": "Загрузка файла",
                    "aria-valuemin": 0,
                    "aria-valuemax": 100,
                    "aria-valuenow": Math.round(
                      Math.max(0, Math.min(1, uploadProgress)) * 100
                    ),
                    children: [
                      Math.round(Math.max(0, Math.min(1, uploadProgress)) * 100),
                      "%",
                      size !== undefined &&
                        ` · ${Kt(
                          Math.round(size * Math.max(0, Math.min(1, uploadProgress)))
                        )} из ${Kt(size)}`,
                    ],
                  })
                : size !== undefined &&
                  u("span", { className: X.fileSize, children: Kt(size) }),
            ],
          }),
        ],
      }),
      h &&
        u(ii, {
          title: Ar(g.name)
            ? "Вы скачиваете исполняемый файл"
            : "Потенциально опасный файл",
          message:
            "Такие файлы могут содержать вирусы и повредить ваше устройство или украсть данные. Открывайте только то, что пришло от людей, которым вы доверяете.",
          actions: [
            { label: "Отмена", role: "cancel", onClick: () => c(false) },
            {
              label: "Всё равно скачать",
              role: "destructive",
              loading: u,
              onClick: () => {
                p();
              },
            },
          ],
          onDismiss: () => c(false),
        }),
    ],
  });
};

const Hu = ({ attachment, allAttachments, index }) => {
  const s = A(Bt()).current;

  const o = Kn(p => p.open);

  const l = bA(p => p.activeChatId);

  const { ref, visible } = rn();
  const { src, refreshSrc } = is(l, attachment.id || undefined, attachment.url, attachment.thumbUrl, visible);
  const [u, f] = d(null);
  const d = A(false);

  const m = () => {
    if (Ce(s)) {
      if (!d.current) {
        (d.current = true);

        refreshSrc()
          .then((p) => {
          if (p && Ce(s)) {
            f(p);
          }
        })
          .catch(() => {});
      }
    }
  };

  const g = (p) => {
    if (!Ce(s)) {
      return;
    }

    const E = allAttachments
        .map((k, $) => k.type === "image" ? { att: k, i: $ } : null)
        .filter(k => k != null);

    const S = E.findIndex(k => k.i === index);

    const y = Mt(p.currentTarget);
    const P = p.currentTarget;
    const N = Math.max(0, S);

    const x = k => !Ce(s) ||
    matchMedia("(hover: hover) and (pointer: fine)").matches ||
    k !== N ||
    !P.isConnected
      ? null
      : Mt(P);

    o(
      Yn(
        l,
        E.map((k, $) => ({
          id: `${index}_${$}`,
          name: k.att.name,
          fileId: k.att.id || undefined,
          url: k.att.url,
          thumbUrl: k.att.thumbUrl,
          thumbhash: k.att.thumbhash,
          width: k.att.width,
          height: k.att.height
        }))
      ),
      N,
      y,
      x,
      { zoomable: true }
    );
  };

  return u("button", {
    ref: ref,
    type: "button",
    className: X.image,
    onClick: g,
    "aria-label": "Открыть изображение",
    children:
      (u ?? src) &&
      u("img", { src: u ?? src, alt: "", draggable: false, onError: m }),
  });
};

const Wu = ({ attachment, allAttachments, index, messageId }) => {
  switch (attachment.type) {
    case "image":
      {
        return u(Hu, { attachment: attachment, allAttachments: allAttachments, index: index });
      }
    case "video":
      {
        return u(Ns, {
          messageId: messageId,
          id: attachment.id,
          uploadProgress: attachment.uploadProgress,
          onCancelUpload: () => bA.getState().cancelUpload(messageId),
          url: attachment.url,
          name: attachment.name,
          thumbUrl: attachment.thumbUrl,
          thumbhash: attachment.thumbhash,
          durationMs: attachment.durationMs,
          width: attachment.width,
          height: attachment.height,
        });
      }
    case "audio":
      {
        return u(Ss, {
          id: attachment.id,
          url: attachment.url,
          name: attachment.name,
          size: attachment.size,
          durationMs: attachment.durationMs,
          uploadProgress: attachment.uploadProgress,
          messageId: messageId,
        });
      }
    case "voice":
      {
        return u(Ts, {
          messageId: messageId,
          id: attachment.id,
          url: attachment.url,
          duration: attachment.duration,
          size: attachment.size,
          levels: attachment.levels,
        });
      }
    case "file":
      {
        return u($s, {
          id: attachment.id,
          url: attachment.url,
          name: attachment.name,
          mime: attachment.mime,
          size: attachment.size,
          messageId: messageId,
          uploadProgress: attachment.uploadProgress,
        });
      }
  }
};

const qu = ({ message, frameless, flushMedia }) => {
  const s = message.canCancelSend ? () => bA.getState().cancelUpload(message.id) : undefined;

  const o = message.attachments;
  if (!o || o.length === 0) {
    return null;
  }
  if ((frameless || flushMedia) && o.length === 1 && o[0].type === "video") {
    const a = o[0];
    return u(Ns, {
      messageId: message.id,
      id: a.id,
      uploadProgress: a.uploadProgress,
      onCancelUpload: s,
      url: a.url,
      name: a.name,
      thumbUrl: a.thumbUrl,
      durationMs: a.durationMs,
      width: a.width,
      height: a.height,
      thumbhash: a.thumbhash,
      flush: !frameless && flushMedia,
    });
  }

  const l = o.filter(a => a.type === "image");

  const i = o.filter(a => a.type !== "image");

  return u(Ve, {
    children: [
      l.length > 0 &&
        u(ku, {
          flush: flushMedia,
          images: l.map((a, h) => ({
            sourceMessageId: message.id,
            id: h,
            name: a.name,
            fileId: a.id || undefined,
            url: a.url,
            thumbUrl: a.thumbUrl,
            thumbhash: a.thumbhash,
            width: a.width,
            height: a.height,
            uploadProgress: a.uploadProgress,
            onCancelUpload: s
          })),
        }),
      i.map((a, h) => u(
        Wu,
        {
          attachment: a,
          allAttachments: o,
          index: o.indexOf(a),
          messageId: message.id,
        },
        `rest_${h}`
      )
      ),
    ],
  });
};

const Uu = "bxF2";
const Ir = { status: Uu };

const Vu = Zn(() => er(
  () => import("./a34aa7243444c6f349b.js"),
  __vite__mapDeps([0, 1, 2, 3])
).then(e => ({
  default: e.MessengerPost
}))
);

function Gu({ postId }) {
  const [n, r] = d(() => pr(postId) ?? null);

  const [s, o] = d(false);
  const [l, i] = d(0);

  h(() => {
    const a = pr(postId);
    r(a ?? null);
    o(false);

    if (a) {
      return;
    }

    let h = true;

    ai(postId, l > 0).then((c) => {
      if (h) {
        if (c) {
          r(c);
        } else {
          o(true);
        }
      }
    });

    return () => {
      h = false;
    };
  }, [postId, l]);

  return n
    ? u(Zt, {
        fallback: u("div", {
          className: Ir.status,
          children: "Загрузка поста…",
        }),
        children: u(Vu, { post: n }),
      })
    : u("div", {
        className: Ir.status,
        children: [
          s ? "Не удалось загрузить пост" : "Загрузка поста…",
          s &&
            u(Lt, {
              variant: "ghost",
              size: "sm",
              onClick: () => i(a => a + 1),
              children: "Повторить",
            }),
        ],
      });
}

const Xu = () => u("span", {
  role: "img",
  className: `${X.readStatus} ${X.sendingStatus}`,
  "aria-label": "Отправляется",
  children: u("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    children: [
      u("circle", {
        cx: "6",
        cy: "6",
        r: "5",
        stroke: "currentColor",
        strokeWidth: "1.2",
      }),
      u("path", {
        d: "M6 3v3l2 1.5",
        stroke: "currentColor",
        strokeWidth: "1.2",
        strokeLinecap: "round",
      }),
    ],
  }),
});

const Ku = () => u("span", {
  role: "img",
  className: `${X.readStatus} ${X.failedStatus}`,
  "aria-label": "Не отправлено",
  children: u("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    children: [
      u("circle", { cx: "6", cy: "6", r: "5", fill: "currentColor" }),
      u("path", {
        d: "M6 3v3.5",
        stroke: "white",
        strokeWidth: "1.4",
        strokeLinecap: "round",
      }),
      u("circle", { cx: "6", cy: "8.5", r: "0.8", fill: "white" }),
    ],
  }),
});

const Yu = (
  {
    createdAt,
    isEdited,
    isOutgoing,
    isRead,
    overlay,
    sendStatus,
  }
) => u("div", {
  dir: "ltr",
  className: `${X.meta} ${overlay ? X.metaOverlay : ""}`,
  children: [
    isEdited && u("span", { className: X.edited, children: "изменено" }),
    u("time", {
      className: X.time,
      dateTime: createdAt,
      "aria-label": new Date(createdAt).toLocaleString("ru-RU", {
        dateStyle: "long",
        timeStyle: "short",
      }),
      title: new Date(createdAt).toLocaleString("ru-RU", {
        dateStyle: "long",
        timeStyle: "medium",
      }),
      children: yn(createdAt),
    }),
    isOutgoing &&
      (sendStatus === "sending"
        ? u(Xu, {})
        : sendStatus === "failed"
        ? u(Ku, {})
        : u(ws, { read: !!isRead })),
  ],
});

function As(e, n, r) {
  return `${e}/${n}/${it(r)}`;
}
async function Is(e, n, r, s) {
  const o = Pe();
  await ls();

  if (!ie(o)) {
    return;
  }

  const l = () => bA.getState()
    .messagesByChat[e]?.find(u => u.message_id === n)
    ?.reactions?.some(u => u.chosen && it(u.reaction) === it(r)) ?? false;

  const i = l();
  const a = ci(e, n, r);
  const h = l();
  const c = As(e, n, r);

  if (!i && h && r.type === "emoji") {
    li(c, r.emoji, s);
  } else if (i && !h) {
    gr(c);
  }

  await a;

  if (ie(o) && !l()) {
    gr(c);
  }
}

const Ju = [
    { x: -54, y: -31, turn: -48, size: 31, delay: 80 },
    { x: -28, y: -57, turn: -24, size: 28, delay: 105 },
    { x: 14, y: -61, turn: 24, size: 32, delay: 70 },
    { x: 49, y: -36, turn: 52, size: 30, delay: 95 },
    { x: 58, y: 2, turn: 28, size: 27, delay: 120 },
    { x: 38, y: 42, turn: -18, size: 29, delay: 90 },
    { x: 5, y: 66, turn: 26, size: 28, delay: 110 },
    { x: -29, y: 58, turn: -32, size: 25, delay: 135 },
    { x: -55, y: 18, turn: -58, size: 30, delay: 85 },
  ];

const Qu = 150;
function Lr(e, n) {
  return e.picker
    ? { x: e.x - n.x, y: e.y - n.y, duration: Qu }
    : { x: 0, y: 0, duration: 0 };
}
function Zu(
  e,
  n,
  r,
  s = {
    request: l => window.requestAnimationFrame(l),
    cancel: l => window.cancelAnimationFrame(l),
  },
  o = () => ({
    width: window.innerWidth,
    height: window.innerHeight
  })
) {
  let l = false;
  let i = 0;
  let a = NaN;
  let h = NaN;
  const c = () => {
    if (l) {
      return;
    }
    if (!e.isConnected) {
      n.style.visibility = "hidden";
      return;
    }
    const u = e.getBoundingClientRect();
    const f = o();

    const d =
      u.width > 0 &&
      u.height > 0 &&
      u.bottom >= 0 &&
      u.top <= f.height &&
      u.right >= 0 &&
      u.left <= f.width;

    const m = d ? "visible" : "hidden";

    if (n.style.visibility !== m) {
      (n.style.visibility = m);
    }

    if (d) {
      const g = u.left + u.width / 2;
      const p = u.top + u.height / 2;
      if (g !== a || p !== h) {
        const E = Lr(r, { x: g, y: p });
        n.style.setProperty("--burst-x", `${g}px`);
        n.style.setProperty("--burst-y", `${p}px`);
        n.style.setProperty("--flight-x", `${E.x}px`);
        n.style.setProperty("--flight-y", `${E.y}px`);
        (a = g);
        (h = p);
      }
    }

    i = s.request(c);
  };

  n.style.setProperty(
    "--arrival-time",
    `${Lr(r, { x: 0, y: 0 }).duration}ms`
  );

  c();

  return () => {
    (l = true);
    s.cancel(i);
  };
}
const ed = "x2nu";
const td = "MYZm";
const nd = "HBzW";
const rd = "H10j";
const sd = "Z7Ek";
const id = "XGnt";
const od = "vtdM";
const ad = "vIlX";
const cd = "lCj7";
const ld = "IZ5n";
const ud = "yesZ";
const dd = "EMYN";
const hd = "I8F7";
const fd = "xTb8";
const md = "Lqnf";
const pd = "PxZ1";
const gd = "q0XX";
const vd = "J3KG";
const bd = "BDcZ";
const yd = "B55h";
const wd = "ppGr";

const Ue = {
  wrap: ed,
  chips: td,
  chipSlot: nd,
  chipEntering: rd,
  chip: sd,
  count: id,
  chipClip: od,
  chipLeaving: ad,
  emojiAnchor: cd,
  emoji: ld,
  emojiPulse: ud,
  burstLayer: dd,
  burstTravel: hd,
  burstParticle: fd,
  burstHero: md,
  picker: pd,
  quick: gd,
  grid: vd,
  more: bd,
  footer: yd,
  hint: wd,
};

const Ls = [
  { emoji: "🙂", title: "Улыбка", image: 1 },
  { emoji: "😭", title: "Рыдаю", image: 2 },
  { emoji: "😂", title: "Смеюсь до слёз", image: 3 },
  { emoji: "😁", title: "Смешно", image: 4 },
  { emoji: "😊", title: "Радуюсь", image: 5 },
  { emoji: "🥹", title: "Тронут", image: 6 },
  { emoji: "🥺", title: "Пожалуйста", image: 7 },
  { emoji: "😔", title: "Печально", image: 8 },
  { emoji: "😢", title: "Грустно", image: 9 },
  { emoji: "🤔", title: "Думаю", image: 10 },
  { emoji: "😐", title: "Без эмоций", image: 11 },
  { emoji: "🫤", title: "Сомневаюсь", image: 12 },
  { emoji: "😎", title: "Крутой", image: 13 },
  { emoji: "😏", title: "Ухмыляюсь", image: 14 },
  { emoji: "🤓", title: "Умник", image: 15 },
  { emoji: "😇", title: "Невиновен", image: 16 },
  { emoji: "😋", title: "Вкусно", image: 17 },
  { emoji: "🙄", title: "Закатываю глаза", image: 18 },
  { emoji: "😶‍🌫️", title: "В облаках", image: 19 },
  { emoji: "🫣", title: "Подглядываю", image: 20 },
  { emoji: "🤪", title: "Дурачусь", image: 21 },
  { emoji: "😍", title: "Обожаю", image: 22 },
  { emoji: "🥰", title: "Влюблён", image: 23 },
  { emoji: "😘", title: "Целую", image: 24 },
  { emoji: "🥳", title: "Веселюсь", image: 25 },
  { emoji: "🤮", title: "Тошнит", image: 26 },
  { emoji: "😱", title: "В ужасе", image: 27 },
  { emoji: "🤩", title: "Восторг", image: 28 },
  { emoji: "🤡", title: "Клоун", image: 29 },
  { emoji: "😡", title: "Злюсь", image: 30 },
  { emoji: "😈", title: "Дьявол", image: 31 },
  { emoji: "🫡", title: "Честь", image: 32 },
  { emoji: "🤯", title: "Взрыв мозга", image: 33 },
  { emoji: "❤️", title: "Сердце", image: 34 },
  { emoji: "💔", title: "Разбитое сердце", image: 35 },
  { emoji: "❤️‍🔥", title: "Пылающее сердце", image: 36 },
  { emoji: "🔥", title: "Огонь", image: 37 },
  { emoji: "💀", title: "Череп", image: 38 },
  { emoji: "👀", title: "Смотрю", image: 39 },
  { emoji: "💩", title: "Какашка", image: 40 },
  { emoji: "🤷", title: "Не знаю", image: 41 },
  { emoji: "👍", title: "Нравится", image: 42 },
  { emoji: "👎", title: "Не нравится", image: 43 },
  { emoji: "👌", title: "Окей", image: 44 },
  { emoji: "🤝", title: "Согласен", image: 45 },
  { emoji: "🖕", title: "Средний палец", image: 46 },
  { emoji: "🙏", title: "Спасибо", image: 47 },
  { emoji: "👋", title: "Привет", image: 48 },
  { emoji: "⚡", title: "Молния", image: 49 },
  { emoji: "💥", title: "Взрыв", image: 50 },
  { emoji: "💯", title: "Сто из ста", image: 51 },
  { emoji: "💋", title: "Поцелуй", image: 52 },
  { emoji: "🎉", title: "Праздник", image: 53 },
  { emoji: "🏆", title: "Кубок", image: 54 },
  { emoji: "📝", title: "Пишу", image: 55 },
];

function kd(e) {
  const n = Ls.find(
    r => r.emoji.normalize("NFC").replace(/\uFE0F/g, "") ===
    e.normalize("NFC").replace(/\uFE0F/g, "")
  );
  return n ? `/assets/messenger/artwork/reaction-${n.image}.webp` : null;
}
function mn({ emoji }) {
  const n = kd(emoji);
  return n
    ? u("img", {
        src: n,
        alt: "",
        draggable: false,
        decoding: "async",
        width: 192,
        height: 192,
        style: {
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "contain",
        },
      })
    : u(Ve, { children: emoji });
}
function Cd({ effect, targetRef }) {
  const r = A(null);

  b6(() => {
    const s = targetRef.current;
    const o = r.current;
    if (!(
      !s ||
      !o ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )) {
      return Zu(s, o, effect.source);
    }
  }, [effect, targetRef]);

  return aB(
    u("div", {
      ref: r,
      className: Ue.burstLayer,
      style: { visibility: "hidden" },
      "aria-hidden": "true",
      "data-reaction-burst": true,
      children: [
        u("span", {
          className: Ue.burstTravel,
          children: u("span", {
            className: Ue.burstHero,
            children: u(mn, { emoji: effect.emoji }),
          }),
        }),
        Ju.map((s, o) => u(
          "span",
          {
            className: Ue.burstParticle,
            style: {
              "--particle-x": `${s.x}px`,
              "--particle-y": `${s.y}px`,
              "--particle-rotation": `${s.turn}deg`,
              "--particle-size": `${s.size}px`,
              "--particle-delay": `${s.delay}ms`,
            },
            children: u(mn, { emoji: effect.emoji }),
          },
          o
        )
        ),
      ],
    }),
    document.body
  );
}
function Nd({
  message,
  entry: { view: n, leaving: r, animate: s },
  disabled,
}) {
  const l = A(null);
  const i = As(message.chatId, message.id, n.reaction);

  const a = ui(c => c.current?.key === i ? c.current : null);

  const h = n.reaction.type === "emoji" ? n.reaction.emoji : "";
  return u("span", {
    className: `${Ue.chipSlot} ${s !== false ? Ue.chipEntering : ""} ${
      r ? Ue.chipLeaving : ""
    }`,
    "aria-hidden": r || undefined,
    "data-reaction-leaving": r || undefined,
    children: [
      u("span", {
        className: Ue.chipClip,
        children: u("button", {
          type: "button",
          className: Ue.chip,
          "aria-label": `${h}, ${n.count}`,
          "aria-pressed": n.chosen,
          disabled: disabled || r,
          tabIndex: r ? -1 : undefined,
          onTouchStart: c => c.stopPropagation(),
          onPointerDown: c => c.stopPropagation(),
          onClick: (c) => {
            c.stopPropagation();
            const u = c.currentTarget.getBoundingClientRect();
            Is(message.chatId, message.id, n.reaction, {
              x: u.left + u.width / 2,
              y: u.top + u.height / 2,
            });
          },
          children: [
            u("span", {
              ref: l,
              className: Ue.emojiAnchor,
              "data-reaction-anchor": true,
              children: u("span", {
                className: `${Ue.emoji} ${a ? Ue.emojiPulse : ""}`,
                children: u(mn, { emoji: h }),
              }),
            }),
            n.count > 1 &&
              u("span", { className: Ue.count, children: n.count }, n.count),
          ],
        }),
      }),
      a && !r && u(Cd, { effect: a, targetRef: l }, a.id),
    ],
  });
}
function Pr({ message, entries, disabled = false }) {
  return entries.length
    ? u("div", {
        className: Ue.wrap,
        "data-message-reactions": true,
        children:
          !!entries.length &&
          u("div", {
            className: Ue.chips,
            "aria-label": "Реакции на сообщение",
            children: entries.map(s => u(Nd, { message: message, entry: s, disabled: disabled }, it(s.view.reaction))
            ),
          }),
      })
    : null;
}
function Sd({ message, onChosen }) {
  const { catalog, error } = di();
  const [o, l] = d(false);
  h(() => {
    ls();
  }, []);

  const i = Ls.flatMap((h) => {
      const c = catalog?.reactions.find(
        u => u.type === "emoji" && it(u) === it({ type: "emoji", emoji: h.emoji })
      );
      return c ? [c] : [];
    });

  const a = new Set(
    (message.reactions ?? []).filter(h => h.chosen).map(h => it(h.reaction))
  );

  return u("div", {
    className: Ue.picker,
    "aria-label": "Выбрать реакцию",
    children: [
      u("div", {
        className: o ? Ue.grid : Ue.quick,
        children: [
          (o ? i : i.slice(0, 6)).map(h => u(
            "button",
            {
              type: "button",
              title: h.title,
              "aria-label": h.title,
              "aria-pressed": a.has(it(h)),
              onClick: (c) => {
                const u = c.currentTarget.getBoundingClientRect();

                Is(message.chatId, message.id, h, {
                  x: u.left + u.width / 2,
                  y: u.top + u.height / 2,
                  picker: true,
                });

                onChosen();
              },
              children: u("span", {
                children: u(mn, { emoji: h.type === "emoji" ? h.emoji : "" }),
              }),
            },
            it(h)
          )
          ),
          !o &&
            i.length > 6 &&
            u("button", {
              type: "button",
              "aria-label": "Все реакции",
              onClick: () => l(true),
              className: Ue.more,
              children: "＋",
            }),
        ],
      }),
      !catalog &&
        u("span", { className: Ue.hint, children: error ?? "Загружаем реакции…" }),
      o &&
        u("div", {
          className: Ue.footer,
          children: u("button", {
            type: "button",
            onClick: () => l(false),
            children: "Свернуть",
          }),
        }),
    ],
  });
}
const Ed = 2880 * 60 * 1000/* 1e3 */;
function Hn(e, n = hi.now()) {
  const r = Date.parse(e.createdAt);
  return !e.unavailable &&
  e.isOutgoing &&
  !e.forwardedFrom &&
  !e.entities?.some(s => s.type === "sticker") &&
  e.sendStatus !== "sending" &&
  e.sendStatus !== "failed" &&
  Number.isFinite(r) && n - r < Ed;
}

const Md = ({ size = 18 }) => u("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  children: [
    u("path", {
      d: "M9 14L4 9L9 4",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
    u("path", {
      d: "M4 9H15C17.76 9 20 11.24 20 14V20",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  ],
});

const xd = ({ size = 18 }) => u("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  children: [
    u("path", {
      d: "M15 14L20 9L15 4",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
    u("path", {
      d: "M20 9H9C6.24 9 4 11.24 4 14V20",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  ],
});

const Dr = ({ size = 18 }) => u("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  children: [
    u("rect", {
      x: "8",
      y: "8",
      width: "11",
      height: "11",
      rx: "2",
      stroke: "currentColor",
      strokeWidth: "2",
    }),
    u("path", {
      d: "M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
    }),
  ],
});

const Rd = ({ size = 18 }) => u("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  children: [
    u("path", {
      d: "M20 11a8 8 0 1 0-2.34 5.66",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
    }),
    u("path", {
      d: "M20 5v6h-6",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  ],
});

const Td = ({
  isOutgoing,
  hasText = false,
  copyLabel,
  isFailed = false,
  canRestartSend = false,
  isSending = false,
  canCancelSend = false,
  isForwarded = false,
  canEdit = true,
  canDeleteForAllOthers = true,
  readOnly = false,
  unavailable = false,
  onAction,
}) => {
  const [m, g] = onAction(false);
  if (unavailable) {
    return readOnly("div", {
      className: be.menu,
      role: "menu",
      "aria-label": "Действия с сообщением",
      children: readOnly("button", {
        role: "menuitem",
        type: "button",
        className: `${be.item} ${be.itemDanger}`,
        onClick: () => onAction("delete-me"),
        children: [
          readOnly(bK, { size: 18 }),
          readOnly("span", { children: "Удалить у себя" }),
        ],
      }),
    });
  }
  const p = !readOnly && (isOutgoing || canDeleteForAllOthers);

  if (isFailed || isSending) {
    return readOnly("div", {
          className: be.menu,
          role: "menu",
          "aria-label": "Действия с сообщением",
          children: [
            isFailed &&
              !readOnly &&
              readOnly("button", {
                role: "menuitem",
                type: "button",
                className: be.item,
                onClick: () => onAction("retry"),
                children: [
                  readOnly(Rd, { size: 18 }),
                  readOnly("span", {
                    children: canRestartSend ? "Отправить заново" : "Повторить отправку",
                  }),
                ],
              }),
            (isFailed || canCancelSend) &&
              readOnly("button", {
                role: "menuitem",
                type: "button",
                className: `${be.item} ${be.itemDanger}`,
                onClick: () => onAction("cancel"),
                children: [
                  readOnly(bK, { size: 18 }),
                  readOnly("span", { children: isFailed ? "Удалить" : "Отменить отправку" }),
                ],
              }),
            isSending &&
              !canCancelSend &&
              readOnly("button", {
                role: "menuitem",
                type: "button",
                className: be.item,
                disabled: true,
                children: "Отправляется...",
              }),
            hasText &&
              readOnly("button", {
                role: "menuitem",
                type: "button",
                className: be.item,
                onClick: () => onAction("copy"),
                children: [
                  readOnly(Dr, { size: 18 }),
                  readOnly("span", { children: copyLabel ?? "Скопировать текст" }),
                ],
              }),
          ],
        });
  }

  if (m) {
    return readOnly("div", {
          className: be.menu,
          role: "menu",
          "aria-label": "Действия с сообщением",
          children: [
            readOnly("button", {
              role: "menuitem",
              type: "button",
              className: be.item,
              onClick: () => g(false),
              children: [readOnly(rr, { size: 16 }), readOnly("span", { children: "Назад" })],
            }),
            p &&
              readOnly("button", {
                role: "menuitem",
                type: "button",
                className: `${be.item} ${be.itemDanger}`,
                onClick: () => onAction("delete-all"),
                children: [
                  readOnly(bK, { size: 18 }),
                  readOnly("span", { children: "Удалить у всех" }),
                ],
              }),
            readOnly("button", {
              role: "menuitem",
              type: "button",
              className: `${be.item} ${be.itemDanger}`,
              onClick: () => onAction("delete-me"),
              children: [
                readOnly(bK, { size: 18 }),
                readOnly("span", { children: "Удалить у себя" }),
              ],
            }),
          ],
        });
  }

  return readOnly("div", {
        className: be.menu,
        role: "menu",
        "aria-label": "Действия с сообщением",
        children: [
          !readOnly &&
            readOnly("button", {
              role: "menuitem",
              type: "button",
              className: be.item,
              onClick: () => onAction("reply"),
              children: [
                readOnly(Md, { size: 18 }),
                readOnly("span", { children: "Ответить" }),
              ],
            }),
          hasText &&
            readOnly("button", {
              role: "menuitem",
              type: "button",
              className: be.item,
              onClick: () => onAction("copy"),
              children: [
                readOnly(Dr, { size: 18 }),
                readOnly("span", { children: copyLabel ?? "Скопировать текст" }),
              ],
            }),
          isOutgoing &&
            !readOnly &&
            !isForwarded &&
            canEdit &&
            readOnly("button", {
              role: "menuitem",
              type: "button",
              className: be.item,
              onClick: () => onAction("edit"),
              children: [
                readOnly(ns, { size: 18 }),
                readOnly("span", { children: "Редактировать" }),
              ],
            }),
          readOnly("button", {
            role: "menuitem",
            type: "button",
            className: be.item,
            onClick: () => onAction("forward"),
            children: [
              readOnly(xd, { size: 18 }),
              readOnly("span", { children: "Переслать" }),
            ],
          }),
          readOnly("button", {
            role: "menuitem",
            type: "button",
            className: `${be.item} ${be.itemDanger}`,
            onClick: () => {
              if (p) {
                g(true);
              } else {
                onAction("delete-me");
              }
            },
            children: [
              readOnly(bK, { size: 18 }),
              readOnly("span", { children: "Удалить" }),
            ],
          }),
          readOnly("button", {
            role: "menuitem",
            type: "button",
            className: be.item,
            onClick: () => onAction("select"),
            children: [
              readOnly(qi, { size: 18 }),
              readOnly("span", { children: "Выбрать" }),
            ],
          }),
        ],
      });
};

const $d = (
  {
    menuRef,
    pos,
    closing,
    message,
    onClose,
    onReply,
    onStartSelection,
    onAction,
    canDeleteForAllOthers,
    readOnly = false,
  }
) => {
  canDeleteForAllOthers(() => {
    if (closing || !pos.visible || !menuRef || typeof menuRef != "object" || !menuRef.current) {
      return;
    }
    const u = menuRef.current;
    u.querySelector("button:not([disabled])")?.focus({ preventScroll: true });
    const f = new MutationObserver(() => {
      if (!u.contains(document.activeElement)) {
        const d =
          u.querySelector('[role="menu"] button:not([disabled])') ??
          u.querySelector("button:not([disabled])");
        d?.focus({ preventScroll: true });
        d?.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    });
    f.observe(u, { childList: true, subtree: true });

    return () => f.disconnect();
  }, [pos.visible, closing, menuRef]);

  return aB(
    u("div", {
      ref: menuRef,
      "data-message-menu": true,
      inert: !!closing || !pos.visible,
      "aria-hidden": !!closing || !pos.visible,
      className: `${X.menuLayer} ${
        closing ? X.menuPopOut : pos.visible ? X.menuPopIn : ""
      } ym-hide-content`,
      style: {
        position: "fixed",
        maxHeight: pos.maxHeight,
        top: pos.top ?? "auto",
        bottom: pos.bottom ?? "auto",
        left: pos.left ?? "auto",
        right: pos.right ?? "auto",
        margin: 0,
        visibility: pos.visible ? "visible" : "hidden",
        transformOrigin: pos.origin ?? "left top",
        zIndex: 1000/* 1e3 */,
        alignItems: message.isOutgoing ? "flex-end" : "flex-start",
      },
      onClick: u => u.stopPropagation(),
      onContextMenu: u => u.preventDefault(),
      onKeyDown: (u) => {
        if (!["Tab", "ArrowDown", "ArrowUp", "Home", "End"].includes(u.key)) {
          return;
        }
        const d = [
          ...u.currentTarget.querySelectorAll("button:not([disabled])"),
        ];
        if (!d.length) {
          return;
        }
        const m = d.indexOf(document.activeElement);
        let g = m;
        if (u.key === "Home") {
          g = 0;
        } else if (u.key === "End") {
          g = d.length - 1;
        } else if (u.key === "ArrowDown") {
          g = (m + 1) % d.length;
        } else if (u.key === "ArrowUp") {
          g = (m - 1 + d.length) % d.length;
        } else if (u.shiftKey && m <= 0) {
          g = d.length - 1;
        } else if (!u.shiftKey && m === d.length - 1) {
          g = 0;
        } else {
          return;
        }
        u.preventDefault();
        u.stopPropagation();
        d[g]?.focus({ preventScroll: true });
      },
      children: [
        !readOnly &&
          message.sendStatus !== "sending" &&
          message.sendStatus !== "failed" &&
          u(Sd, { message: message, onChosen: onClose }),
        u(Td, {
          unavailable: message.unavailable,
          isOutgoing: message.isOutgoing,
          hasText: !!message.text,
          copyLabel: message.selectedText ? "Скопировать выделенное" : undefined,
          isFailed: message.sendStatus === "failed",
          canRestartSend: message.canRestartSend,
          isSending: message.sendStatus === "sending",
          canCancelSend: message.canCancelSend,
          isForwarded: !!message.forwardedFrom,
          canEdit: Hn(message),
          canDeleteForAllOthers: canDeleteForAllOthers,
          readOnly: readOnly,
          onAction: (u) => {
            if (message.unavailable && u !== "delete-me") {
              onClose();
              return;
            }
            if (readOnly && ["reply", "edit", "retry", "delete-all"].includes(u)) {
              onClose();
              return;
            }

            if (u === "reply" && onReply) {
              onReply(message);
            } else if (u === "select" && onStartSelection) {
              onStartSelection(message.id);
            } else if (onAction) {
              onAction(u, message);
            }

            onClose();
          },
        }),
      ],
    }),
    document.body
  );
};

const Ad = new Set([".", ",", "!", "?", ";", ":"]);
const Br = { ")": "(", "]": "[", "}": "{" };
function Ps(e) {
  const n = { ")": 0, "]": 0, "}": 0 };
  for (const s of e) {
    for (const [o, l] of Object.entries(Br)) {
      if (s === o) {
        n[o]++;
      } else if (s === l) {
        n[o]--;
      }
    }
  }
  let r = e.length;

  while (r > 0) {
    const s = e[r - 1];
    if (Ad.has(s)) {
      r--;
      continue;
    }
    if (Object.hasOwn(Br, s) && n[s] > 0) {
      n[s]--;
      r--;
      continue;
    }
    break;
  }

  return { urlText: e.slice(0, r), trailing: e.slice(r) };
}
const pn = "itd:notice-purchase";
function Ds(e) {
  try {
    const n = new URL(e);
    if (!["https://xn--d1ah4a.com", "https://stage.xn--d1ah4a.com"].includes(
      n.origin
    ) ||
    n.username ||
    n.password ||
    n.hash ||
    n.pathname !== "/chats" ||
    [...n.searchParams].length !== 1) {
      return null;
    }
    if (n.searchParams.get("subscription") === "self") {
      return { href: "/chats?subscription=self", label: "Продлить подписку" };
    }
    const r = n.searchParams.get("gift");
    if (r &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(r)) {
      return {
        href: `/chats?gift=${r.toLowerCase()}`,
        label: "Продлить подарок",
      };
    }
  } catch {}
  return null;
}

const Bs =
    /(?:https?:\/\/|www\.)(?:(?![,;](?:https?:\/\/|www\.))[^\s<>"'«»“”])+/giu;

const Id = /(?:https?:\/\/|www\.)[^\s<>"']+|@[A-Za-z0-9_]{1,32}/giu;
function _s(e) {
  const n = e.toLowerCase().startsWith("www.") ? `https://${e}` : e;
  try {
    const r = new URL(n);
    if (r.protocol !== "http:" && r.protocol !== "https:") {
      return null;
    }
    const s = new TextEncoder().encode(r.href);
    const o = String.fromCharCode(...s);
    return `/external?url=${encodeURIComponent(btoa(o))}`;
  } catch {
    return null;
  }
}
function Fs(e, n = false) {
  const r = [];
  let s = 0;
  for (const o of e.matchAll(n ? Id : Bs)) {
    const l = o.index ?? 0;

    if (l > s) {
      r.push(e.slice(s, l));
    }

    const i = o[0];
    if (!n && /[\p{L}\p{N}_@]/u.test(e[l - 1] ?? "")) {
      r.push(i);
      (s = l + i.length);
      continue;
    }
    if (i.startsWith("@")) {
      if ([e[l - 1] ?? "", e[l + i.length] ?? ""].some(d => /[\p{L}\p{N}_@]/u.test(d)
      )) {
        r.push(i);
      } else {
        const d = `/@${encodeURIComponent(i.slice(1))}`;
        r.push(
          u(
            "a",
            {
              href: d,
              className: X.messageLink,
              onClick: (m) => {
                m.stopPropagation();

                if (!m.ctrlKey &&
                  !m.metaKey &&
                  !m.shiftKey &&
                  !m.altKey &&
                  m.button === 0) {
                  m.preventDefault();
                  pt(d);
                }
              },
              children: i,
            },
            `${l}:${i}`
          )
        );
      }
      s = l + i.length;
      continue;
    }
    const { urlText, trailing } = Ps(i);
    const c = n ? Ds(urlText) : null;
    if (c) {
      const f =
        e.startsWith("Йоу! Подарочный месяц НУКСТЫ,") &&
        c.href === "/chats?subscription=self";

      r.push(
        u(
          "a",
          {
            href: c.href,
            className: f ? X.purchaseAction : X.messageLink,
            onClick: (d) => {
              d.stopPropagation();

              if (!d.ctrlKey &&
                !d.metaKey &&
                !d.shiftKey &&
                !d.altKey &&
                d.button === 0) {
                d.preventDefault();
                window.dispatchEvent(new CustomEvent(pn, { detail: urlText }));
              }
            },
            children: f ? "Оплатить подписку" : c.label,
          },
          `${l}:${urlText}`
        )
      );

      if (trailing) {
        r.push(trailing);
      }

      (s = l + i.length);
      continue;
    }
    const u = _s(urlText);

    if (u && urlText) {
      r.push(
            u(
              "a",
              {
                href: u,
                target: "_blank",
                rel: "noopener noreferrer",
                className: X.messageLink,
                onClick: f => f.stopPropagation(),
                children: urlText,
              },
              `${l}:${urlText}`
            )
          );

      trailing && r.push(trailing);
    } else {
      r.push(i);
    }

    (s = l + i.length);
  }

  if (s < e.length) {
    r.push(e.slice(s));
  }

  return r;
}
function Ld({ source, children }) {
  const [r, s] = d(null);
  const o = A(null);
  const l = r === source;

  b6(() => {
    if (l) {
      o.current?.focus({ preventScroll: true });
    }
  }, [l]);

  return l
    ? u("span", { ref: o, tabIndex: -1, children: children })
    : u("button", {
        type: "button",
        className: X.spoiler,
        "aria-label": "Показать скрытый текст",
        onClick: (i) => {
          i.stopPropagation();
          s(source);
        },
        children: "••••",
      });
}
const Pd = [
  {
    text: `Спасибо тебе, ведь ты сделал счастливее еще одного пользователя ИТД!!
В твоем профиле появился новый пин, беги смотреть`,
    emoji: "🎁",
    pin: "/pins/nuksta-gift-giver.gif",
    label: "Пин за подаренную НУКСТУ",
  },
  {
    text: "Вам подарили НУКСТУ",
    emoji: "💎",
    pin: "https://cdn.xn--d1ah4a.com/public/pins/nuksta.gif",
    label: "Пин НУКСТЫ",
  },
];
function Dd(e) {
  const n = Pd.find(s => e.startsWith(`${s.text} ${s.emoji}
`)
  );
  if (!n) {
    return null;
  }
  const r = n.text.length + 1 + n.emoji.length;
  return u(Ve, {
    children: [
      n.text,
      " ",
      u("img", {
        className: X.giftNoticePin,
        src: n.pin,
        alt: n.label,
        width: 18,
        height: 18,
      }),
      Fs(Dn(e.slice(r), 8), true),
    ],
  });
}
function Bd(e, n = [], r = false) {
  const s = fi(e, n);
  if (!s.length) {
    return (r && Dd(e)) || Fs(Dn(e, 8), r);
  }
  const o = [];
  for (const c of e.matchAll(Bs)) {
    const u = c.index ?? 0;
    if (/[\p{L}\p{N}_@]/u.test(e[u - 1] ?? "")) {
      continue;
    }
    const { urlText } = Ps(c[0]);

    if (!s.some(
      d => d.type === "text_link" &&
      d.offset < u + urlText.length &&
      d.offset + d.length > u
    )) {
      o.push({ offset: u, length: urlText.length, url: urlText });
    }
  }

  const l = [
      ...new Set([
        0,
        e.length,
        ...s.flatMap(c => [c.offset, c.offset + c.length]),
        ...o.flatMap(c => [c.offset, c.offset + c.length]),
      ]),
    ].sort((c, u) => c - u);

  const i = (c, u) => l
    .filter(f => f >= c && f < u)
    .map((f) => {
    const d = Math.min(u, l[l.indexOf(f) + 1] ?? u);

    const m = s.filter(y => y.offset <= f && y.offset + y.length >= d);

    const g = m.some(y => y.type === "code");

    let p = Dn(e.slice(f, d), 8);

    const E =
        m.find(y => y.type === "text_link") ??
        o.find(y => y.offset <= f && y.offset + y.length >= d);

    const S = !g && E?.url ? _s(E.url) : null;

    if (S) {
      (p = u("a", {
          href: S,
          target: "_blank",
          rel: "noopener noreferrer",
          className: X.messageLink,
          title: E.url,
          onClick: y => y.stopPropagation(),
          children: p,
        }));
    }

    if (g) {
      (p = u("code", { className: X.inlineCode, children: p }));
    }

    if (m.some(y => y.type === "bold")) {
      (p = u("strong", { children: p }));
    }

    if (m.some(y => y.type === "italic")) {
      (p = u("em", { children: p }));
    }

    if (m.some(y => y.type === "underline")) {
      (p = u("u", { children: p }));
    }

    if (m.some(y => y.type === "strike")) {
      (p = u("s", { children: p }));
    }

    return u(Ve, { children: p }, f);
  });

  const a = [];
  let h = 0;
  for (const [c, u] of mi(e, n)) {
    if (c > h) {
      a.push(i(h, c));
    }

    a.push(u(Ld, { source: e, children: i(c, u) }, `spoiler:${c}:${u}`));
    (h = u);
  }

  if (h < e.length) {
    a.push(i(h, e.length));
  }

  return a;
}
function _d(e, n) {
  const r = n.trim().normalize("NFC");
  if (r.length < 2) {
    return e;
  }
  const s = r
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/[её]/gi, "[её]")
    .replace(/[ \u00a0\u202f]/g, "[   ]");
  let o = 0;
  const l = (i) => {
    if (Array.isArray(i)) {
      return i.map(l);
    }
    if (typeof i == "string") {
      const a = i.normalize("NFC");
      const h = [...a.matchAll(new RegExp(s, "giu"))];
      if (!h.length) {
        return i;
      }
      const c = [];
      let u = 0;
      for (const f of h) {
        const d = f.index;

        c.push(
          a.slice(u, d),
          u("mark", { className: X.searchHit, children: f[0] }, `hit-${o++}`)
        );

        (u = d + f[0].length);
      }
      c.push(a.slice(u));
      return c;
    }
    if (pi(i)) {
      const a = i;
      return gi(a, {}, l(a.props.children));
    }
    return i;
  };
  return l(e);
}
function Fd(e) {
  if ((e.text && e.text.length > 0) || e.replyTo) {
    return false;
  }
  const n = e.attachments;
  return !n || n.length === 0
    ? false
    : n.length === 1 && n[0].type === "video"
    ? true
    : n.every(r => r.type === "image");
}

const Os = new RegExp(
    "^(?:\\u{1F3F4}[\\u{E0061}-\\u{E007A}]{2,8}\\u{E007F}|\\p{Regional_Indicator}{2}|[0-9#*]\\uFE0F?\\u20E3|\\p{Extended_Pictographic}\\uFE0F?\\p{Emoji_Modifier}?(?:\\u200D\\p{Extended_Pictographic}\\uFE0F?\\p{Emoji_Modifier}?)*)$",
    "u"
  );

const _r = e => Os.test(e) && !/^[©®™]$/u.test(e);

const Fr =
  typeof Intl.Segmenter == "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

function Od(e) {
  if (!Fr) {
    const r = e.trim();
    const s = new RegExp(Os.source.slice(1, -1), "gu");
    let o = 0;
    let l = 0;
    for (const i of r.matchAll(s)) {
      if (!/^\s*$/u.test(r.slice(l, i.index)) || !_r(i[0]) || ++o > 6) {
        return 0;
      }
      l = i.index + i[0].length;
    }
    return /^\s*$/u.test(r.slice(l)) ? o : 0;
  }
  const n = [...Fr.segment(e.trim())]
    .map(r => r.segment)
    .filter(r => !/^\s+$/u.test(r));
  return n.length > 0 && n.length <= 6 && n.every(_r) ? n.length : 0;
}
function jd(e) {
  const n = A(e);
  n.current = e;
  const r = A(0);
  const s = A(false);

  b6(
    () => () => {
      r.current++;
    },
    []
  );

  return async () => {
    if (!e || s.current) {
      return;
    }
    const o = r.current;
    const l = Pe();
    const i = yt.getState().profile?.id;
    const a = window.location.pathname;

    const h = () => o === r.current &&
    n.current === e &&
    ie(l) &&
    yt.getState().profile?.id === i &&
    window.location.pathname === a;

    s.current = true;
    try {
      const c = await kt.getProfileByUsername(e, { silent: true });
      if (!h()) {
        return;
      }

      if (c.id === e && c.username && !c.isDeleted) {
        pt(`/@${encodeURIComponent(c.username)}`);
      } else {
        Ae.error("Профиль пользователя недоступен");
      }
    } catch {
      if (h()) {
        Ae.error("Не удалось открыть профиль");
      }
    } finally {
      s.current = false;
    }
  };
}
function zd(e) {
  const n = document.getSelection();
  if (!e || !n || n.isCollapsed || !n.rangeCount) {
    return;
  }
  const r = n.getRangeAt(0);
  if (!e.contains(r.startContainer) || !e.contains(r.endContainer)) {
    return;
  }
  const s = n.toString();
  return s.trim() ? s : undefined;
}
const Hd = "zJ7b";
const Wd = { thumbnail: Hd };
function js({ chatId, attachment }) {
  const { ref, visible } = rn();
  const o = attachment?.type === "image" ? attachment : null;

  const { src, refreshSrc } = Jn(
    chatId,
    o?.id,
    o?.thumbUrl || o?.url || "",
    visible && !!o
  );

  return o
    ? u("span", {
        ref: ref,
        className: Wd.thumbnail,
        "aria-hidden": "true",
        children: u(sr, {
          src: src,
          refreshSrc: refreshSrc,
          thumbhash: o.thumbhash,
          alt: "",
        }),
      })
    : null;
}

const qd = ({
    onToggleSelection,
    authorName,
    message,
    searchQuery = "",
    menuOpen,
    menuPoint = null,
    onOpenMenu,
    onCloseMenu,
    onReply,
    isSelecting,
    isSelected,
    onStartSelection,
    onAction,
    canDeleteForAllOthers,
    readOnly = false,
    onReplyClick,
    groupPosition = "solo",
  }) => {
  const {
      isOutgoing,
      isRead,
      isEdited,
      createdAt,
      forwardedFrom,
      replyTo,
      sendStatus,
    } = message;

  const packOpen = itdStickers.useCanOpenStickerPack();

  const art =
    packOpen && !message.unavailable
      ? itdStickers.stickerFromEntities(message.entities)
      : undefined;

  const S =
    message.text ||
    (!art && message.entities?.some(v => v.type === "sticker")
      ? "Стикер"
      : message.text);

  const caption = !!art && !!S && S !== itdStickers.stickerFallbackText(art);
  const F = readOnly || !!message.unavailable;
  const z = !message.attachments?.length && !message.sharedPostId ? Od(S ?? "") : 0;
  const Y = A(null);
  const Q = A(null);
  const C = A(null);
  const R = A(false);
  const [B, K] = onAction();
  const A = jd(forwardedFrom?.senderId);
  onReply(() => {
    if (R.current &&
      !menuOpen &&
      (!document.activeElement ||
        document.activeElement === document.body ||
        document.activeElement.closest("[data-message-menu]"))) {
      Y.current?.focus({ preventScroll: true });
    }

    (R.current = menuOpen);
  }, [menuOpen]);

  const U = (V) => {
    cancelClose();
    K(zd(Q.current?.querySelector("[data-message-text]") ?? null));
    const Se = Q.current?.getBoundingClientRect();
    onOpenMenu(V, Se ? { x: isOutgoing ? Se.right : Se.left, y: Se.bottom } : null);
  };

  const {
    dragX,
    isDragging,
    replyOpacity,
    replyScale,
  } = au({
    rowRef: Y,
    message: message,
    onReply: F ? undefined : onReply,
    replyDisabled: F,
    onOpenMenu: U,
    isSelecting: isSelecting,
  });

  const {
    closing,
    requestClose,
    cancelClose,
  } = or({ open: menuOpen, onClosed: onCloseMenu });

  const H = ir({
    open: menuOpen,
    interactive: !closing,
    point: menuPoint,
    menuRef: C,
    anchorRef: Q,
    align: isOutgoing ? "end" : "start",
    onClose: requestClose,
  });

  const W = z > 0 && !replyTo && !forwardedFrom;
  const ve = Fd(message) || (!!message.sharedPostId && !S) || (!!art && !replyTo && !caption) || W;
  const De = !ve && (groupPosition === "solo" || groupPosition === "last");
  const Ne = lu(message.reactions);
  const _ = Ne.length > 0;

  const ne = _ && Ne.every(V => V.leaving);

  const ce = message.attachments ?? [];

  const J =
    !!S &&
    ce.length > 0 &&
    (ce.every(V => V.type === "image") ||
      (ce.length === 1 && ce[0].type === "video")) &&
    !replyTo &&
    !forwardedFrom;

  return isSelected("div", {
    ref: Y,
    role: isSelecting && !message.unavailable ? "checkbox" : "group",
    "aria-checked": isSelecting && !message.unavailable ? isSelected : undefined,
    "aria-label": isOutgoing ? "Вы" : authorName || "Собеседник",
    tabIndex: 0,
    onContextMenu: (V) => {
      V.preventDefault();
      V.stopPropagation();
      cancelClose();
      U(message.id);
    },
    onKeyDown: (V) => {
      if (V.target === Y.current) {
        if (isSelecting) {
          if ((V.key === " " || V.key === "Enter") &&
            !message.unavailable) {
            V.preventDefault();
            onToggleSelection?.(message.id);
          }

          return;
        }

        if ((V.key === "ContextMenu" ||
          (V.shiftKey && V.key === "F10") || V.key === "Enter")) {
          V.preventDefault();
          U(message.id);
        }
      }
    },
    className: `${X.row} ${isOutgoing ? X.outgoing : X.incoming} ${
      menuOpen ? X.menuOpen : ""
    } ${isSelecting ? X.selecting : ""} ${isSelected ? X.selected : ""}`,
    children: [
      isSelected("div", {
        className: X.replyIndicator,
        style: { opacity: replyOpacity, transform: `scale(${replyScale})` },
        "aria-hidden": "true",
        children: isSelected("svg", {
          width: "18",
          height: "18",
          viewBox: "0 0 24 24",
          fill: "none",
          children: isSelected("path", {
            d: "M10 9V5l-7 7 7 7v-4c5 0 8.5 1.5 11 5-1-5-4-10-11-11z",
            fill: "currentColor",
          }),
        }),
      }),
      isSelected("div", {
        className: `${X.selectMark} ${isSelecting ? X.selectMarkVisible : ""}`,
        "aria-hidden": "true",
        children: isSelected
          ? isSelected("svg", {
              width: "14",
              height: "14",
              viewBox: "0 0 16 16",
              fill: "none",
              children: isSelected("path", {
                d: "M3 8.5L6.5 12L13 5",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
            })
          : null,
      }),
      isSelected("div", {
        "data-bubble": true,
        inert: isSelecting || undefined,
        className: X.bubbleWrap,
        style: {
          transform: `translateX(${dragX}px)`,
          transition: isDragging
            ? "none"
            : "transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)",
        },
        onContextMenu: (V) => {
          V.preventDefault();
          V.stopPropagation();
          cancelClose();
          U(message.id);
        },
        children: [
          isSelected("div", {
            ref: Q,
            "data-message-bubble": true,
            className: [
              X.bubble,
              _ ? X.bubbleWithReactions : "",
              isOutgoing ? X.bubbleOut : X.bubbleIn,
              X[`group_${groupPosition}`],
              ve ? X.bubbleFrameless : "",
              W ? X.bubbleEmoji : "",
              J ? X.bubbleCaption : "",
              message.sharedPostId ? X.bubbleSharedPost : "",
            ]
              .filter(Boolean)
              .join(" "),
            children: [
              De &&
                isSelected("span", {
                  className: X.tail,
                  "aria-hidden": "true",
                  children: isSelected(Ki, { size: 10, flipped: isOutgoing }),
                }),
              forwardedFrom &&
                isSelected("div", {
                  className: X.forwardedHeader,
                  children: isSelected("button", {
                    type: "button",
                    className: X.forwardedLabel,
                    disabled: !forwardedFrom.senderId,
                    onClick: (V) => {
                      V.stopPropagation();
                      A();
                    },
                    children: bi(forwardedFrom),
                  }),
                }),
              replyTo &&
                isSelected("div", {
                  className: `${X.replyBlock} ${
                    isOutgoing ? X.replyBlockOut : X.replyBlockIn
                  }`,
                  role: "button",
                  tabIndex: replyTo.unavailable ? -1 : 0,
                  "aria-disabled": replyTo.unavailable || undefined,
                  onClick: (V) => {
                    if (!isSelecting && !replyTo.unavailable) {
                      V.stopPropagation();
                      onReplyClick?.(replyTo.id);
                    }
                  },
                  onKeyDown: (V) => {
                    if (["Enter", " "].includes(V.key) && !isSelecting && !replyTo.unavailable) {
                      V.preventDefault();
                      V.stopPropagation();
                      onReplyClick?.(replyTo.id);
                    }
                  },
                  children: [
                    isSelected("div", { className: X.replyAccentBar }),
                    isSelected(
                      js,
                      { chatId: message.chatId, attachment: replyTo.attachment },
                      replyTo.id
                    ),
                    isSelected("div", {
                      className: X.replyContent,
                      children: [
                        isSelected("span", {
                          className: X.replyAuthorName,
                          children: replyTo.authorName,
                        }),
                        isSelected("span", {
                          className: X.replyPreviewText,
                          children: replyTo.preview || "Вложение",
                        }),
                      ],
                    }),
                  ],
                }),
              message.sharedPostId && isSelected(Gu, { postId: message.sharedPostId }),
              art &&
                isSelected(
                  itdStickers.MessageSticker,
                  {
                    sticker: art,
                    chatId: F ? undefined : message.chatId,
                    blocked: !!isSelecting || isDragging || menuOpen || closing,
                  },
                  art.id
                ),
              isSelected(qu, { message: message, frameless: ve, flushMedia: J }),
              (() => {
                const V = isSelected(Yu, {
                    createdAt: createdAt,
                    isEdited: isEdited,
                    isOutgoing: isOutgoing,
                    isRead: isRead,
                    overlay: ve && !W && !message.sharedPostId && !_,
                    sendStatus: sendStatus,
                  });

                const Se =
                  S && (!art || caption)
                    ? isSelected("div", {
                        dir: "auto",
                        className: `${X.text} ${
                          message.unavailable ? X.unavailableText : ""
                        } ${z ? X.emojiText : ""}`,
                        "data-emoji-count": z || undefined,
                        children: [
                          isSelected("span", {
                            "data-message-text": true,
                            children: message.unavailable
                              ? "Не удалось прочитать сообщение"
                              : _d(Bd(S, message.entities, message.authorId === tr), searchQuery),
                          }),
                          !_ && V,
                        ],
                      })
                    : !_ && V;

                return isSelected(Ve, {
                  children: [
                    Se,
                    _
                      ? isSelected("div", {
                          className: `${X.reactionFooterMotion} ${
                            Ne.every(me => me.animate !== false)
                              ? X.reactionFooterEntering
                              : ""
                          } ${ne ? X.reactionFooterLeaving : ""}`,
                          "data-reaction-footer-motion": true,
                          children: isSelected("div", {
                            className: X.reactionFooterClip,
                            children: isSelected("div", {
                              className: X.reactionFooter,
                              "data-reaction-footer": true,
                              children: [
                                isSelected(Pr, {
                                  message: message,
                                  entries: Ne,
                                  disabled: F || isSelecting,
                                }),
                                V,
                              ],
                            }),
                          }),
                        })
                      : isSelected(Pr, { message: message, entries: Ne, disabled: F || isSelecting }),
                  ],
                });
              })(),
            ],
          }),
          isOutgoing &&
            sendStatus === "failed" &&
            !F &&
            isSelected("button", {
              type: "button",
              className: X.sendFailure,
              "aria-label": message.canRestartSend
                ? "Отправить заново"
                : "Повторить отправку",
              onClick: (V) => {
                V.stopPropagation();
                onAction?.("retry", message);
              },
              children: [
                "Не отправлено. ",
                isSelected("span", {
                  children: message.canRestartSend
                    ? "Отправить заново"
                    : "Повторить",
                }),
              ],
            }),
        ],
      }),
      menuOpen &&
        H &&
        isSelected($d, {
          readOnly: F,
          menuRef: C,
          pos: H,
          closing: closing,
          message: B ? { ...message, selectedText: B } : message,
          onClose: requestClose,
          onReply: onReply,
          onStartSelection: onStartSelection,
          onAction: onAction,
          canDeleteForAllOthers: canDeleteForAllOthers,
        }),
    ],
  });
};

const Ud = vi(qd);
const Vd = 3600 * 1000/* 1e3 */;
function Gd(e) {
  const n = [];

  e.forEach((r, s) => {
    const o = e[s - 1];
    const l = new Date(r.createdAt);
    const i = r.clientKey ?? r.id;

    if (!o || !Bn(o.createdAt, r.createdAt)) {
      n.push({
            kind: "day",
            key: `day-${l.getFullYear()}-${l.getMonth()}-${l.getDate()}`,
            date: r.createdAt,
          });
    } else if (l.getTime() - Date.parse(o.createdAt) >= Vd) {
      n.push({ kind: "pause", key: `pause-${i}`, date: r.createdAt });
    }

    n.push({ kind: "msg", key: i, index: s });
  });

  return n;
}
function Xd({ messagesRef, selectedIds, setSelectedIds }) {
  const s = A(selectedIds);
  s.current = selectedIds;
  const o = A(false);
  return {
    handleItemMouseDown: q(
      (i, a) => {
        if (a.button !== 0 || a.target?.closest("[data-bubble]")) {
          return;
        }
        const h = a.clientX;
        const c = a.clientY;
        const u = new Set(s.current);
        let f = false;
        let d = i;

        const m = (E) => {
          const S = messagesRef.current;
          const y = Math.min(i, E);
          const P = Math.max(i, E);
          const N = new Set(u);
          for (let x = y; x <= P; x++) {
            if (S[x] && !S[x].unavailable) {
              N.add(S[x].id);
            }
          }
          setSelectedIds(N);
        };

        const g = (E) => {
          if (!f) {
            const N = E.clientX - h;
            const x = E.clientY - c;
            if (Math.abs(N) < 5 && Math.abs(x) < 5) {
              return;
            }
            if (Math.abs(N) > Math.abs(x)) {
              window.removeEventListener("mousemove", g);
              window.removeEventListener("mouseup", p);
              return;
            }
            (f = true);
            document.getSelection()?.removeAllRanges();
            (document.body.style.userSelect = "none");
            m(i);
          }
          const y = document
            .elementFromPoint(E.clientX, E.clientY)
            ?.closest("[data-message-index]");
          if (!y) {
            return;
          }
          const P = Number(y.dataset.messageIndex);

          if (!isNaN(P) && P !== d) {
            (d = P);
            m(P);
          }
        };

        const p = () => {
          if (f) {
            m(d);
            (document.body.style.userSelect = "");
            document.getSelection()?.removeAllRanges();
            (o.current = true);

            setTimeout(() => {
              o.current = false;
            }, 80);
          }

          window.removeEventListener("mousemove", g);
          window.removeEventListener("mouseup", p);
        };

        window.addEventListener("mousemove", g);
        window.addEventListener("mouseup", p);
      },
      [setSelectedIds]
    ),
    dragJustFinishedRef: o,
  };
}
const Kd = "MLxe";
const Yd = "RgkN";
const Jd = "X3Lx";
const Qd = "O4iC";
const Zd = "i2Od";
const eh = "Oxvf";
const th = "IE09";
const nh = "Dejv";
const rh = "LiBy";
const sh = "ToEI";
const ih = "giUb";
const oh = "V4VN";

const mt = {
  unreadDivider: Kd,
  list: Yd,
  emptyState: Jd,
  loadingStatus: Qd,
  virtualContent: Zd,
  virtualItem: eh,
  enterUp: th,
  enterDown: nh,
  daySeparator: rh,
  jumpFlash: sh,
  floatingDate: ih,
  announcement: oh,
};

function ah({ scrollEl, messagesRef, rowsRef, observedElsRef }) {
  const [o, l] = d(() => new Map());

  const i = A(null);
  const [a, h] = d(false);
  const c = A(false);
  c.current = a;
  const [u, f] = d(null);
  const d = A(undefined);
  const m = A(null);

  const g = q((S) => {
    const P = messagesRef.current.find(N => N.id === S)?.clientKey ?? S;
    (m.current = P);

    l((N) => {
      if (N.get(P) === "shown") {
        return N;
      }
      const x = new Map(N);
      x.set(P, "shown");
      return x;
    });

    f(S);
    clearTimeout(d.current);

    (d.current = window.setTimeout(() => {
      (d.current = undefined);
      (m.current = null);
      f(null);
    }, 1700));
  }, []);

  h(
    () => () => {
      clearTimeout(d.current);
    },
    []
  );
  const p = q(() => {
    l(() => {
      const S = new Map();
      for (const y of rowsRef.current) {
        S.set(y.key, "shown");
      }
      return S;
    });
  }, []);

  h(() => {
    if (!scrollEl || a) {
      return;
    }
    const S = () => h(true);
    scrollEl.addEventListener("wheel", S, { passive: true });
    scrollEl.addEventListener("touchmove", S, { passive: true });
    scrollEl.addEventListener("keydown", S);

    return () => {
      scrollEl.removeEventListener("wheel", S);
      scrollEl.removeEventListener("touchmove", S);
      scrollEl.removeEventListener("keydown", S);
    };
  }, [scrollEl, a]);

  h(() => {
    const S = scrollEl;
    if (!S) {
      return;
    }
    const y = new Map();
    const P = new Set();
    let N = 0;

    const x = () => {
      (N = 0);

      if (!(y.size === 0 && P.size === 0)) {
        l(($) => {
            let O = false;
            const F = new Map($);
            for (const z of P) {
              if (F.delete(z)) {
                (O = true);
              }
            }
            for (const [z, Y] of y) {
              if (!F.has(z)) {
                F.set(z, z === m.current ? "shown" : Y);
                (O = true);
              }
            }
            return O ? F : $;
          });

        y.clear();
        P.clear();
      }
    };

    const k = new IntersectionObserver(
      ($) => {
        for (const O of $) {
          const z = O.target.dataset.animKey;
          if (z) {
            if (O.isIntersecting) {
              if (!c.current) {
                y.set(z, "shown");
              } else {
                const Y = O.rootBounds;
                const Q = O.boundingClientRect;
                let C = "up";
                if (Y) {
                  const R = Y.top + Y.height / 2;
                  C = Q.top + Q.height / 2 >= R ? "up" : "down";
                }
                y.set(z, C);
              }
              P.delete(z);
            } else {
              P.add(z);
              y.delete(z);
            }
          }
        }

        if ((y.size > 0 || P.size > 0) &&
          N === 0) {
          (N = requestAnimationFrame(x));
        }
      },
      { root: S, threshold: 0.01 }
    );

    i.current = k;
    for (const $ of observedElsRef.current.values()) {
      k.observe($);
    }
    return () => {
      k.disconnect();
      (i.current = null);

      if (N) {
        cancelAnimationFrame(N);
      }
    };
  }, [scrollEl]);

  return {
    flash: g,
    flashId: u,
    enterObserverRef: i,
    enterClassFor: (S) => {
      switch (o.get(S)) {
        case "down":
          {
            return mt.enterDown;
          }
        case "up":
          {
            return mt.enterUp;
          }
        case "shown":
          {
            return;
          }
        default:
          {
            return;
          }
      }
    },
    seedAllShown: p,
  };
}
const xn = 320;
function ch({ scrollRef, messagesRef }) {
  const r = A(null);
  const s = A(null);
  const o = A(null);

  const l = q(() => {
    if (o.current) {
      clearTimeout(o.current);
      (o.current = null);
    }

    r.current?.remove();
    (r.current = null);
    (s.current = null);
    const c = scrollRef.current?.firstElementChild;

    if (c) {
      (c.style.transition = "");
      (c.style.transform = "");
      (c.style.willChange = "");
    }
  }, []);

  const i = q(
    (c) => {
      const u = scrollRef.current;
      if (!u ||
      !u.parentElement ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }
      l();
      const f = u.cloneNode(true);
      (f.style.position = "absolute");
      (f.style.inset = "0");
      (f.style.overflow = "hidden");
      (f.style.zIndex = "3");
      (f.style.pointerEvents = "none");
      const d = getComputedStyle(u.parentElement).backgroundColor;
      (f.style.background = d && d !== "rgba(0, 0, 0, 0)" ? d : "var(--chatWindow)");
      f.setAttribute("aria-hidden", "true");
      u.parentElement.appendChild(f);
      (f.scrollTop = u.scrollTop);
      (r.current = f);
      (s.current = c);
    },
    [l]
  );

  h(
    () => {
      vr((c, u) => {
        const f = messagesRef.current[0];

        if (f && f.chatId === c) {
          i(u);
        }
      });

      return () => {
        vr(null);
        l();
      };
    },
    [i, l]
  );

  const a = q(() => {
    const c = scrollRef.current;
    const u = r.current;
    const f = s.current;
    const d = c?.firstElementChild;
    if (!c || !u || !f || !d) {
      l();
      return;
    }
    const m = c.clientHeight;
    (d.style.transition = "none");
    (d.style.willChange = "transform");
    (d.style.transform = `translateY(${f === "older" ? -m : m}px)`);

    requestAnimationFrame(() => {
      (d.style.transition = `transform ${xn}ms ease-in-out`);
      (d.style.transform = "translateY(0px)");
      (u.style.transition = `transform ${xn}ms ease-in-out`);
      (u.style.transform = `translateY(${f === "older" ? m : -m}px)`);

      (o.current = window.setTimeout(() => l(), xn + 40));
    });
  }, [l]);

  const h = q((c, u) => {
    let f = c.scrollTop;
    let d = 0;
    let m = 0;
    const g = () => {
      if (!c.isConnected) {
        return;
      }
      m++;
      const p = c.scrollTop;

      if (p === f) {
        d++;
      } else {
        (d = 0);
        (f = p);
      }

      if ((m > 6 && d >= 3) || m > 600) {
        u();
        return;
      }

      requestAnimationFrame(g);
    };
    requestAnimationFrame(g);
  }, []);

  return { runSlide: a, cleanupSlide: l, awaitScrollEnd: h };
}
function lh({
  scrollIntent,
  scrollRef,
  messagesRef,
  rowsRef,
  pinToBottomRef,
  getMeasuredHeights,
  estimatedRowHeight,
  slide,
  flash,
  seedAllShown,
}) {
  const { runSlide, cleanupSlide, awaitScrollEnd } = slide;

  const m = bA(N => N.consumeScrollIntent);

  const g = A(null);
  const p = A(0);
  const E = A(0);

  const S = q(
    (N, x, k = "auto") => {
      const $ = rowsRef.current.findIndex(
        C => C.kind === "msg" && messagesRef.current[C.index]?.id === x
      );
      if ($ < 0) {
        return;
      }
      const O = getMeasuredHeights();
      let z = parseFloat(getComputedStyle(N).paddingTop) || 0;
      for (let C = 0; C < $; C++) {
        z += O.get(rowsRef.current[C].key) ?? estimatedRowHeight;
      }
      const Y = O.get(rowsRef.current[$].key) ?? estimatedRowHeight;
      const Q = N.scrollHeight - N.clientHeight;
      N.scrollTo({
        top: Math.max(0, Math.min(z - (N.clientHeight - Y) / 2, Q)),
        behavior: k,
      });
    },
    [getMeasuredHeights]
  );

  const y = q((N, x, k = "auto", $, O = 0) => {
    const F = N.querySelector(`[data-message-id="${CSS.escape(x)}"]`);
    if (!F) {
      return false;
    }
    if ($ === "start") {
      const z = parseFloat(getComputedStyle(N).paddingTop) || 0;

      const Y =
        (N.parentElement &&
          parseFloat(
            getComputedStyle(N.parentElement).getPropertyValue(
              "--chat-composer-height"
            )
          )) ||
        80;

      const nodeRect = F.getBoundingClientRect();
      const viewportHeight = Math.max(1, N.clientHeight - z - Y);
      const minOffset = Math.min(0, 1 - nodeRect.height);
      const C = Math.max(minOffset, Math.min(O, viewportHeight - 1));
      N.scrollTo({
        top:
          N.scrollTop + nodeRect.top - N.getBoundingClientRect().top - z - C,
        behavior: k,
      });
    } else {
      F.scrollIntoView({ block: "center", behavior: k });
    }
    return true;
  }, []);

  const P = q(
    (N) => {
      const x = scrollRef.current;
      if (!x) {
        return;
      }
      const k = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const $ = () => {
        if (g.current?.token === N.token) {
          (g.current = null);
        }

        m(N.token);
      };

      if (N.kind === "bottom") {
        if (N.windowReplaced || k) {
          (x.scrollTop = x.scrollHeight);

          requestAnimationFrame(() => {
            (x.scrollTop = x.scrollHeight);

            requestAnimationFrame(() => {
              (x.scrollTop = x.scrollHeight);
              runSlide();
              $();
            });
          });
        } else {
          x.scrollTo({ top: x.scrollHeight, behavior: "smooth" });
          $();
        }

        return;
      }
      const O = N.messageId;
      if (!O || !messagesRef.current.some(Q => Q.id === O)) {
        cleanupSlide();
        (x.scrollTop = x.scrollHeight);
        $();
        return;
      }
      if (!N.windowReplaced && !k) {
        if (N.highlight) {
          flash(O);
        }

        if (!y(x, O, "smooth")) {
          S(x, O, "smooth");
        }

        awaitScrollEnd(x, () => {
          if (g.current?.token !== N.token) {
            return;
          }
          let Q = 0;
          let C = 0;
          const R = () => {
            if (!(g.current?.token !== N.token || !x.isConnected)) {
              if (y(x, O)) {
                C++;
              } else {
                S(x, O);
              }

              if (C >= 2 || ++Q >= 10) {
                $();
                return;
              }

              requestAnimationFrame(R);
            }
          };
          R();
        });

        return;
      }
      S(x, O);
      let F = 0;
      let z = 0;
      const Y = () => {
        if (g.current?.token !== N.token || !x.isConnected) {
          return;
        }
        F++;
        const Q = x.scrollTop;

        if (y(x, O, "auto", N.align, N.viewportOffset)) {
          (z = N.viewportOffset === undefined || Math.abs(x.scrollTop - Q) < 0.5
            ? z + 1
            : 0);
        } else {
          (z = 0);
          S(x, O);
        }

        const C = N.viewportOffset !== undefined;
        if ((z >= (C ? 4 : 2) && (!C || F >= 6)) || F >= (C ? 30 : 10)) {
          runSlide();

          if (N.highlight) {
            flash(O);
          }

          $();
          return;
        }
        requestAnimationFrame(Y);
      };
      requestAnimationFrame(Y);
    },
    [m, S, y, awaitScrollEnd, flash, runSlide, cleanupSlide]
  );

  b6(() => {
    if (scrollIntent && scrollIntent.token !== p.current) {
      (p.current = scrollIntent.token);
      (g.current = scrollIntent);
      (pinToBottomRef.current = scrollIntent.kind === "bottom");

      (E.current = Date.now() +
      (scrollIntent.kind === "message" && !scrollIntent.windowReplaced ? 1500 : 700));

      scrollIntent.windowReplaced && seedAllShown();
      P(scrollIntent);
    }
  }, [scrollIntent]);

  flash(() => {
    const N = scrollRef.current;
    if (!N) {
      return;
    }

    const x = () => {
      const O = g.current;

      if (O) {
        (g.current = null);
        (pinToBottomRef.current = false);
        (E.current = 0);
        N.scrollTo({ top: N.scrollTop, behavior: "instant" });
        cleanupSlide();
        m(O.token);
      }
    };

    const k = (O) => {
      if ([
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        " ",
      ].includes(O.key)) {
        x();
      }
    };

    const $ = (O) => {
      if (O.target === N) {
        x();
      }
    };

    N.addEventListener("wheel", x, { passive: true });
    N.addEventListener("touchstart", x, { passive: true });
    N.addEventListener("keydown", k);
    N.addEventListener("pointerdown", $);

    return () => {
      N.removeEventListener("wheel", x);
      N.removeEventListener("touchstart", x);
      N.removeEventListener("keydown", k);
      N.removeEventListener("pointerdown", $);
      (g.current = null);
    };
  }, [scrollRef, cleanupSlide, m]);

  return { pendingIntentRef: g, suppressPaginateUntilRef: E };
}
const uh = 200;
const dh = 40;
function hh({
  scrollEl,
  onMessageVisible,
  observedElsRef,
  enabled = true,
  bottomInset = 0,
  canRead,
}) {
  const i = A(null);
  const a = A(new Set());
  const h = A(null);
  const c = A(onMessageVisible);
  c.current = onMessageVisible;

  const u = q(() => {
    h.current = null;
    const d = Array.from(a.current);
    a.current.clear();

    if (document.hidden ||
      !document.hasFocus() ||
      canRead?.() === false ||
      d.length === 0) {
      return;
    }

    let m = d[0];
    for (const g of d) {
      if (_n(g, m)) {
        (m = g);
      }
    }
    c.current?.(m);
  }, [canRead]);

  const f = typeof onMessageVisible == "function";

  h(() => {
    const d = scrollEl;
    if (!d || !enabled || !f) {
      return;
    }
    const m = new IntersectionObserver(
      (p) => {
        if (!(document.hidden || !document.hasFocus() || canRead?.() === false)) {
          for (const E of p) {
            if (!E.isIntersecting) {
              continue;
            }
            const S = Math.min(
              dh,
              Math.max(1, E.boundingClientRect.height * 0.5)
            );
            if (E.intersectionRect.height < S) {
              continue;
            }
            const y = E.target;
            if (y.dataset.messageOwn === "true") {
              continue;
            }
            const N = y.dataset.messageId;

            if (N) {
              a.current.add(N);
            }
          }

          if (a.current.size > 0 &&
            !h.current) {
            (h.current = window.setTimeout(u, uh));
          }
        }
      },
      {
        root: d,
        rootMargin: `-${
          parseFloat(getComputedStyle(d).paddingTop) || 0
        }px 0px -${bottomInset}px 0px`,
        threshold: [0, 0.01, 0.05, 0.1, 0.25, 0.5, 1],
      }
    );
    i.current = m;
    for (const p of observedElsRef.current.values()) {
      m.observe(p);
    }
    const g = () => {
      if (h.current) {
        window.clearTimeout(h.current);
      }

      (h.current = null);
      a.current.clear();

      if (!document.hidden && document.hasFocus()) {
        m.disconnect();
        for (const p of observedElsRef.current.values()) {
          m.observe(p);
        }
      }
    };
    window.addEventListener("focus", g);
    window.addEventListener("blur", g);
    document.addEventListener("visibilitychange", g);

    return () => {
      window.removeEventListener("focus", g);
      window.removeEventListener("blur", g);
      document.removeEventListener("visibilitychange", g);
      m.disconnect();
      (i.current = null);

      if (h.current) {
        clearTimeout(h.current);
        (h.current = null);
      }

      u();
    };
  }, [scrollEl, u, enabled, bottomInset, f]);

  return { observerRef: i };
}
const Vt = 62;
const fh = 0;
const Rn = 200;
const Or = 300;
const jr = 180 * 1000/* 1e3 */;
function mh(e, n) {
  const r = e[n];
  const s = e[n - 1];
  const o = e[n + 1];
  const l = new Date(r.createdAt).getTime();

  const i =
    !!s &&
    s.authorId === r.authorId &&
    Bn(s.createdAt, r.createdAt) &&
    l - new Date(s.createdAt).getTime() <= jr;

  const a =
    !!o &&
    o.authorId === r.authorId &&
    Bn(o.createdAt, r.createdAt) &&
    new Date(o.createdAt).getTime() - l <= jr;

  return !i && !a ? "solo" : i && a ? "middle" : i ? "last" : "first";
}
const ph = ({
  authorName,
  messages,
  onReply,
  onAction,
  canDeleteForAllOthers,
  readOnly = false,
  hasMore,
  isLoadingMore,
  onLoadMore,
  selectedIds,
  setSelectedIds,
  onMessageVisible,
  scrollIntent,
  hasNewer,
  isLoadingNewer,
  onLoadNewer,
  onDistanceFromBottomChange,
  onReplyClick,
  messagesReady = true,
  loadError = false,
  bottomSpacer = 80,
  firstUnreadId,
  searchQuery,
  emptyMessage,
}) => {
  const O = A(Pe());
  const F = A(!!(messages[0] && br(messages[0].chatId)));

  if ((scrollIntent || (messagesReady && !br(messages[0]?.chatId ?? "")))) {
    (F.current = false);
  }

  const z = A(messagesReady);
  z.current = messagesReady && !scrollIntent && !F.current;
  const Y = !messagesReady || !!scrollIntent?.windowReplaced || F.current;
  const [Q, C] = scrollIntent(null);
  const R = A(null);
  const B = A();

  onLoadMore(() => {
    const M = messages.at(-1);
    const ae = R.current;
    (R.current = M ? { chat: M.chatId, id: M.id } : null);

    if (!M || !ae || ae.chat !== M.chatId) {
      C(null);
      return;
    }

    if (ae.id === M.id ||
    !messagesReady ||
    hasNewer ||
    scrollIntent ||
    document.hidden ||
    !document.hasFocus()) {
      return;
    }
    const le = messages.findIndex(ue => ue.id === ae.id);
    if (le < 0) {
      return;
    }
    const Ee = messages
      .slice(le + 1)
      .filter(ue => !ue.isOutgoing && !ue.unavailable).length;
    if (!Ee) {
      return;
    }
    const Fe =
      Ee === 1
        ? `${authorName || "Собеседник"}: новое сообщение`
        : `Новых сообщений: ${Ee}`;
    clearTimeout(B.current);
    C({ id: M.id, text: Fe });

    (B.current = setTimeout(
        () => C(ue => ue?.id === M.id ? null : ue),
        3000/* 3e3 */
      ));
  }, [messages, messagesReady, hasNewer, scrollIntent, authorName]);

  onLoadMore(() => () => clearTimeout(B.current), []);

  const K = A(null);
  const A = A(0);
  const U = A(null);
  const I = A(0);
  const v = A(!F.current);
  const q = A(0);
  const oe = A(false);
  const de = A(false);
  const [D, Z] = scrollIntent(null);
  const H = D?.id ?? null;
  const [W, ve] = scrollIntent(null);

  const De = q((M) => {
    (K.current = M);
    ve(M);
  }, []);

  const Ne = q((M, ae) => {
    Z({ id: M, point: ae ?? null });
  }, []);

  const _ = q(() => {
    Z(null);
  }, []);

  const ne = q(
    (M) => {
      setSelectedIds((ae) => {
        if (ae.has(M)) {
          return ae;
        }
        const le = new Set(ae);
        le.add(M);
        return le;
      });
    },
    [setSelectedIds]
  );

  const ce = q(
    (M) => {
      setSelectedIds((ae) => {
        const le = new Set(ae);

        if (le.has(M)) {
          le.delete(M);
        } else {
          le.add(M);
        }

        return le;
      });
    },
    [setSelectedIds]
  );

  const J = selectedIds.size > 0;
  const V = A(messages);
  V.current = messages;

  const { handleItemMouseDown, dragJustFinishedRef } = Xd({
      messagesRef: V,
      selectedIds: selectedIds,
      setSelectedIds: setSelectedIds,
    });

  const ke = a6(() => Gd(messages), [messages]);

  const Be = A(ke);
  Be.current = ke;

  const Ge = q(M => ke[M]?.key ?? M, [ke]);

  const {
    virtualItems,
    totalSize,
    measureElement,
    getMeasuredHeights,
  } = yi({
    itemCount: ke.length,
    estimatedItemHeight: Vt,
    overscan: 8,
    gap: fh,
    getItemKey: Ge,
    scrollElement: W,
    deferResizeUpdates: true,
  });

  const Ke = A(new Map());
  const je = A(null);
  b6(() => {
    const M = je.current;
    if (!M || !J) {
      je.current = null;
      return;
    }
    const le = [...(W?.querySelectorAll("[data-message-id]") ?? [])]
      .find(Ee => Ee.dataset.messageId === M)
      ?.querySelector('[role="checkbox"]');

    if (le) {
      (je.current = null);
      le.focus({ preventScroll: true });
      le.scrollIntoView({ block: "nearest" });
    }
  }, [virtualItems, J, W]);

  const tt = (M) => {
    if (M.defaultPrevented) {
      return;
    }
    if (
      !J &&
      W &&
      M.target instanceof HTMLElement &&
      (M.target === W || M.target.getAttribute("role") === "group") &&
      ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(
        M.key
      )
    ) {
      M.preventDefault();
      W.focus({ preventScroll: true });

      if (M.key === "Home") {
        (W.scrollTop = 0);
      } else if (M.key === "End") {
        (W.scrollTop = W.scrollHeight);
      } else {
        (W.scrollTop += M.key === "ArrowUp"
          ? -40
          : M.key === "ArrowDown"
          ? 40
          : (M.key === "PageUp" ? -1 : 1) * W.clientHeight * 0.8);
      }

      return;
    }
    if (!J ||
    !(M.target instanceof HTMLElement) ||
    M.target.getAttribute("role") !== "checkbox") {
      return;
    }
    if (M.key === "Escape") {
      M.preventDefault();
      setSelectedIds(new Set());
      return;
    }
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(M.key)) {
      return;
    }
    M.preventDefault();

    const ae = messages.filter(Me => !Me.unavailable);

    const le = M.target.closest("[data-message-id]")?.dataset.messageId;

    const Ee = ae.findIndex(Me => Me.id === le);

    const Fe =
      M.key === "Home"
        ? ae[0]
        : M.key === "End"
        ? ae.at(-1)
        : ae[Ee + (M.key === "ArrowUp" ? -1 : 1)];

    if (!Fe || !W) {
      return;
    }
    je.current = Fe.id;
    const ue = [...W.querySelectorAll("[data-message-id]")]
      .find(Me => Me.dataset.messageId === Fe.id)
      ?.querySelector('[role="checkbox"]');
    if (ue) {
      (je.current = null);
      ue.focus({ preventScroll: true });
      ue.scrollIntoView({ block: "nearest" });
      return;
    }
    const we = getMeasuredHeights();
    let Oe = 0;
    for (const Me of ke) {
      if (Me.kind === "msg" && messages[Me.index]?.id === Fe.id) {
        break;
      }
      Oe += we.get(Me.key) ?? Vt;
    }
    W.scrollTop = Oe;
  };

  const ct = A(null);
  const qe = A({ height: 0, viewport: 0 });

  const Ye = q(() => {
    const M = K.current;
    const ae = V.current[0]?.chatId;
    if (!M?.isConnected ||
    M.clientHeight === 0 ||
    (ae && bA.getState().activeChatId !== ae)) {
      return;
    }
    if (!M || v.current) {
      (ct.current = null);

      if (ae && z.current) {
        yr(ae, null, O.current);
      }

      return;
    }
    const le = M.firstElementChild;
    if (!le) {
      return;
    }
    const Ee = M.getBoundingClientRect().top;
    const Fe = le.getBoundingClientRect().top;
    const ue = parseFloat(getComputedStyle(M).paddingTop) || 0;
    const we = Ee + ue;

    const Oe =
      (M.parentElement &&
        parseFloat(
          getComputedStyle(M.parentElement).getPropertyValue(
            "--chat-composer-height"
          )
        )) ||
      80;

    const Me = Ee + M.clientHeight - Oe;

    const Ot = [...Ke.current.values()]
      .map((gt) => {
      const sn = gt;
      const lr = sn.getBoundingClientRect();
      const ur = Ee + ue + lr.top - Fe - M.scrollTop;
      return { item: sn, top: ur, bottom: ur + lr.height };
    })
      .filter(
        gt => gt.item.dataset.messageId && gt.bottom > we && gt.top < Me
      )
      .sort((gt, sn) => gt.top - sn.top);

    const St = Ot.find(gt => gt.top >= we) ?? Ot[0];

    if (St?.item.dataset.messageId) {
      (ct.current = {
          messageId: St.item.dataset.messageId,
          viewportOffset: St.top - we,
        });

      ae &&
        z.current &&
        yr(
          ae,
          { messageId: St.item.dataset.messageId, offset: St.top - we },
          O.current
        );
    }
  }, []);

  const Je = A(null);
  onLoadMore(() => {
    const visibility = () => {
      if (document.hidden || !document.hasFocus()) {
        if (Je.current) {
          return;
        }
        Je.current = { wasAtLatest: v.current };
        v.current = false;
        Ye();
        return;
      }
      const saved = Je.current;
      Je.current = null;
      const list = K.current;
      if (
        saved?.wasAtLatest &&
        list &&
        !hasNewer &&
        list.scrollHeight - list.clientHeight - list.scrollTop < 5
      ) {
        v.current = true;
        Ye();
      }
    };
    window.addEventListener("blur", visibility);
    window.addEventListener("focus", visibility);
    document.addEventListener("visibilitychange", visibility);
    visibility();
    return () => {
      window.removeEventListener("blur", visibility);
      window.removeEventListener("focus", visibility);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [Ye, hasNewer]);

  const fe = q(() => {
    const M = K.current;
    const ae = v.current ? null : ct.current;
    const le = M?.firstElementChild;
    if (!M || !le || !ae) {
      return false;
    }
    let Ee;
    for (const ue of Ke.current.values()) {
      const we = ue;
      if (we.dataset.messageId === ae.messageId) {
        Ee = we.getBoundingClientRect().top - le.getBoundingClientRect().top;
        break;
      }
    }
    if (Ee === undefined) {
      const ue = getMeasuredHeights();
      let we = 0;
      for (const Oe of Be.current) {
        if (Oe.kind === "msg" && V.current[Oe.index]?.id === ae.messageId) {
          Ee = we;
          break;
        }
        we += ue.get(Oe.key) ?? Vt;
      }
    }
    if (Ee === undefined) {
      return false;
    }
    const Fe = Ee - M.scrollTop - ae.viewportOffset;

    if (Math.abs(Fe) > 0.5) {
      (M.scrollTop += Fe);
    }

    (q.current = M.scrollTop);
    return true;
  }, [getMeasuredHeights]);

  const {
    flash,
    flashId,
    enterObserverRef,
    enterClassFor,
    seedAllShown,
  } = ah({ scrollEl: W, messagesRef: V, rowsRef: Be, observedElsRef: Ke });

  const _t = ch({ scrollRef: K, messagesRef: V });

  const { pendingIntentRef, suppressPaginateUntilRef } = lh({
    scrollIntent: scrollIntent,
    scrollRef: K,
    messagesRef: V,
    rowsRef: Be,
    pinToBottomRef: v,
    getMeasuredHeights: getMeasuredHeights,
    estimatedRowHeight: Vt,
    slide: _t,
    flash: flash,
    seedAllShown: seedAllShown,
  });

  b6(() => {
    const M = K.current;
    if (!M) {
      return;
    }
    if (pendingIntentRef.current) {
      (ct.current = null);
      (A.current = messages.length);
      (U.current = messages[0]?.id ?? null);
      (I.current = M.scrollHeight);
      (q.current = M.scrollTop);
      onDistanceFromBottomChange?.(M.scrollHeight - M.scrollTop - M.clientHeight);
      return;
    }
    const ae = messages[0]?.id ?? null;
    const le = messages.length > A.current;
    const Ee = U.current !== null && ae !== U.current;
    if (le && Ee) {
      if (!fe()) {
        const ue = M.scrollHeight - I.current;
        M.scrollTop = M.scrollTop + ue;
      }
    } else {
      if (!v.current && ct.current) {
        fe();
      } else if (v.current) {
        if (A.current === 0 || !le) {
          (M.scrollTop = M.scrollHeight);
        } else {
          M.scrollTo({ top: M.scrollHeight, behavior: "smooth" });
        }
      }
    }
    Ye();
    (A.current = messages.length);
    (U.current = ae);
    (I.current = M.scrollHeight);
    (q.current = M.scrollTop);
    (qe.current = { height: M.scrollHeight, viewport: M.clientHeight });
    onDistanceFromBottomChange?.(M.scrollHeight - M.scrollTop - M.clientHeight);
  }, [messages.length, totalSize, bottomSpacer, fe, Ye]);

  b6(() => {
    if (!pendingIntentRef.current) {
      Ye();
    }
  }, [virtualItems, Ye]);

  onLoadMore(() => {
    if (!W) {
      return;
    }
    const M = new ResizeObserver(() => {
      if (!pendingIntentRef.current) {
        v.current ? (W.scrollTop = W.scrollHeight) : fe();
        Ye();
        (q.current = W.scrollTop);
        (qe.current = { height: W.scrollHeight, viewport: W.clientHeight });
      }
    });
    M.observe(W);

    return () => {
      M.disconnect();
    };
  }, [W, fe, Ye, pendingIntentRef]);

  onLoadMore(() => {
    const M = W;
    if (!M) {
      return;
    }
    let ae;
    let le;

    const Ee = () => {
      const Me = M.scrollTop;
      const Ot = qe.current;

      if (!pendingIntentRef.current && Math.abs(Me - q.current) > 1) {
        (ct.current = null);
      }

      if (!pendingIntentRef.current &&
        Me < q.current - 1 &&
        Ot.height === M.scrollHeight &&
        Ot.viewport === M.clientHeight) {
        (v.current = false);
      }

      (q.current = Me);
      (qe.current = { height: M.scrollHeight, viewport: M.clientHeight });
      const St = M.scrollHeight - Me - M.clientHeight;
      onDistanceFromBottomChange?.(St);

      if (St < 5 && !hasNewer) {
        (v.current = true);
      }

      if (!pendingIntentRef.current) {
        Ye();
      }

      const gt = Date.now() < suppressPaginateUntilRef.current;

      if (!gt &&
        onLoadMore &&
        Me < Rn &&
        hasMore &&
        !isLoadingMore &&
        !oe.current) {
        (oe.current = true);

        (ae = requestAnimationFrame(() => {
            le = requestAnimationFrame(() => {
              ae = undefined;
              le = undefined;

              if (!M.isConnected || M.scrollTop >= Rn || pendingIntentRef.current) {
                oe.current = false;
                return;
              }

              Ye();
              onLoadMore();
            });
          }));
      }

      if (Me > Rn + 100) {
        (oe.current = false);
      }

      if (!gt &&
        onLoadNewer &&
        hasNewer &&
        St < Or &&
        !isLoadingNewer &&
        !de.current) {
        (de.current = true);
        onLoadNewer();
      }

      if (St > Or + 100) {
        (de.current = false);
      }
    };

    const Fe = () => {
      v.current = false;
    };

    const ue = (Me) => {
      if (Me.deltaY < 0) {
        Fe();
      }
    };

    const we = (Me) => {
      if (["ArrowUp", "PageUp", "Home"].includes(Me.key)) {
        Fe();
      }
    };

    const Oe = (Me) => {
      if (Me.target === M) {
        Fe();
      }
    };

    M.addEventListener("scroll", Ee, { passive: true });
    M.addEventListener("wheel", ue, { passive: true });
    M.addEventListener("touchmove", Fe, { passive: true });
    M.addEventListener("keydown", we);
    M.addEventListener("pointerdown", Oe);

    return () => {
      if (ae !== undefined) {
        cancelAnimationFrame(ae);
      }

      if (le !== undefined) {
        cancelAnimationFrame(le);
      }

      M.removeEventListener("scroll", Ee);
      M.removeEventListener("wheel", ue);
      M.removeEventListener("touchmove", Fe);
      M.removeEventListener("keydown", we);
      M.removeEventListener("pointerdown", Oe);
    };
  }, [W, hasMore, isLoadingMore, onLoadMore, hasNewer, isLoadingNewer, onLoadNewer, onDistanceFromBottomChange, suppressPaginateUntilRef, Ye]);

  onLoadMore(() => {
    if (!isLoadingMore) {
      (oe.current = false);
    }
  }, [isLoadingMore]);

  onLoadMore(() => {
    if (!isLoadingNewer) {
      (de.current = false);
    }
  }, [isLoadingNewer]);

  const { observerRef } = hh({
      scrollEl: W,
      onMessageVisible: onMessageVisible,
      observedElsRef: Ke,
      enabled: messagesReady && !scrollIntent,
      bottomInset: bottomSpacer,
    });

  const w = q(
    (M, ae) => {
      const le = Ke.current;
      const Ee = le.get(ae);
      if (Ee === M) {
        measureElement(M, ae);
        return;
      }
      measureElement(M, ae);

      if (Ee) {
        observerRef.current?.unobserve(Ee);
        enterObserverRef.current?.unobserve(Ee);
        le.delete(ae);
      }

      if (M) {
        le.set(ae, M);
        observerRef.current?.observe(M);
        enterObserverRef.current?.observe(M);
      }
    },
    [measureElement, observerRef, enterObserverRef]
  );

  const re = A(new Map());

  const pe = q(
    (M) => {
      let ae = re.current.get(M);

      if (!ae) {
        (ae = le => w(le, M));
        re.current.set(M, ae);
      }

      return ae;
    },
    [w]
  );

  const Ie = W?.scrollTop ?? 0;
  const Re = getMeasuredHeights();

  const Te = virtualItems.find(M => M.start + (Re.get(M.key) ?? Vt) > Ie);

  const ze = Te ? ke[Te.index] : undefined;
  const Ht = ze ? (ze.kind === "msg" ? messages[ze.index]?.createdAt : ze.date) : undefined;
  return setSelectedIds("div", {
    ref: De,
    "data-message-list": true,
    className: mt.list,
    tabIndex: 0,
    "aria-label": "Сообщения",
    "aria-busy": Y && !loadError,
    onClick: () => Z(null),
    onKeyDown: tt,
    children: [
      W?.parentElement &&
        Y &&
        !loadError &&
        aB(
          setSelectedIds("div", {
            className: mt.loadingStatus,
            role: "status",
            children: "Загрузка сообщений…",
          }),
          W.parentElement
        ),
      W?.parentElement &&
        aB(
          setSelectedIds("div", {
            className: mt.announcement,
            role: "status",
            "aria-live": "polite",
            "aria-atomic": "true",
            children: Q && setSelectedIds("span", { children: Q.text }, Q.id),
          }),
          W.parentElement
        ),
      Ie > 40 &&
        Ht &&
        !!W &&
        W.scrollHeight - Ie - W.clientHeight > 80 &&
        W.parentElement &&
        aB(
          setSelectedIds("div", {
            className: mt.floatingDate,
            "aria-hidden": "true",
            "data-floating-date": true,
            children: setSelectedIds("span", { children: un(Ht) }),
          }),
          W.parentElement
        ),
      messages.length === 0
        ? messagesReady
          ? setSelectedIds("div", {
              className: mt.emptyState,
              children: setSelectedIds("p", {
                children:
                  emptyMessage ??
                  (readOnly
                    ? "Здесь появятся уведомления ИТД"
                    : "Напишите первое сообщение"),
              }),
            })
          : null
        : setSelectedIds("div", {
            className: mt.virtualContent,
            inert: Y || undefined,
            "aria-hidden": Y || undefined,
            style: {
              visibility: Y ? "hidden" : undefined,
              height: `calc(${totalSize}px + var(--chat-composer-height, ${Math.max(
                0,
                bottomSpacer - 8
              )}px) + 8px)`,
            },
            children: virtualItems.map((M) => {
              const ae = ke[M.index];
              if (!ae) {
                return null;
              }
              if (ae.kind !== "msg") {
                return setSelectedIds(
                  "div",
                  {
                    ref: pe(M.index),
                    className: mt.virtualItem,
                    style: { transform: `translateY(${M.start}px)` },
                    "data-anim-key": ae.key,
                    "data-message-own": "false",
                    children: setSelectedIds("div", {
                      className: enterClassFor(ae.key),
                      children: setSelectedIds("div", {
                        className: mt.daySeparator,
                        children: setSelectedIds("span", {
                          children:
                            ae.kind === "day" ? un(ae.date) : yn(ae.date),
                        }),
                      }),
                    }),
                  },
                  M.key
                );
              }
              const le = messages[ae.index];
              if (!le) {
                return null;
              }
              const Ee = mh(messages, ae.index);
              const Fe = Ee === "first" || Ee === "middle";
              return setSelectedIds(
                "div",
                {
                  ref: pe(M.index),
                  className: mt.virtualItem,
                  style: { transform: `translateY(${M.start}px)` },
                  "data-message-index": ae.index,
                  "data-message-id": le.id,
                  "data-anim-key": le.clientKey ?? le.id,
                  "data-message-own": le.isOutgoing ? "true" : "false",
                  onMouseDown: ue => handleItemMouseDown(ae.index, ue),
                  onClick: () => {
                    if (!dragJustFinishedRef.current && (document.getSelection()?.toString().length ?? 0) <= 0) {
                      if (J && !le.unavailable) {
                        ce(le.id);
                      }
                    }
                  },
                  children: setSelectedIds("div", {
                    className: [
                      enterClassFor(le.clientKey ?? le.id),
                      flashId === le.id ? mt.jumpFlash : "",
                    ]
                      .filter(Boolean)
                      .join(" "),
                    style: { paddingBottom: Fe ? "2px" : "6px" },
                    children: [
                      le.id === firstUnreadId &&
                        setSelectedIds("div", {
                          className: mt.unreadDivider,
                          children: "Непрочитанные сообщения",
                        }),
                      setSelectedIds(Ud, {
                        authorName: authorName,
                        searchQuery: searchQuery,
                        readOnly: readOnly,
                        message: le,
                        menuOpen: H === le.id,
                        menuPoint: H === le.id ? D?.point : null,
                        onOpenMenu: Ne,
                        onCloseMenu: _,
                        onReply: onReply,
                        onAction: onAction,
                        onReplyClick: onReplyClick,
                        canDeleteForAllOthers: canDeleteForAllOthers,
                        isSelecting: J,
                        isSelected: selectedIds.has(le.id),
                        onStartSelection: ne,
                        onToggleSelection: ce,
                        groupPosition: Ee,
                      }),
                    ],
                  }),
                },
                M.key
              );
            }),
          }),
    ],
  });
};
function gh(e) {
  return /^(image|video|audio)\//.test(e.type)
    ? new File([e], e.name, {
        type: "application/octet-stream",
        lastModified: e.lastModified,
      })
    : e;
}
function vh(e, n) {
  return (
    e.key === "Enter" &&
    !e.shiftKey &&
    !e.isComposing &&
    e.keyCode !== 229 &&
    (n || e.ctrlKey || e.metaKey)
  );
}
class bh {
  pressed;
  suppressUntil = 0;
  actions;
  now;
  constructor(n, r = () => performance.now()) {
    (this.actions = n);
    (this.now = r);
  }
  press(n) {
    if (this.pressed) {
      return;
    }
    this.suppressUntil = 0;
    const r = {
      id: n,
      started: false,
      timer: setTimeout(() => {
        if (this.pressed === r) {
          (r.started = true);
          (this.suppressUntil = this.now() + 1000/* 1e3 */);
          this.actions.onStart();
        }
      }, 220),
    };
    this.pressed = r;
  }
  release(n, r = false) {
    const s = this.pressed;

    if (s && s.id === n) {
      clearTimeout(s.timer);
      (this.pressed = undefined);

      s.started &&
        ((this.suppressUntil = this.now() + 1000/* 1e3 */),
        (r ? this.actions.onCancel : this.actions.onRelease)());
    }
  }
  cancel() {
    if (this.pressed) {
      this.release(this.pressed.id, true);
    }
  }
  ignoreClick(n) {
    return n > 0 && this.now() < this.suppressUntil;
  }
}
function yh(e, n) {
  const r = A(n);
  r.current = n;
  const s = A();

  if (!s.current) {
    (s.current = new bh({
        onStart: () => r.current.onStart(),
        onRelease: () => r.current.onRelease(),
        onCancel: () => r.current.onCancel(),
      }));
  }

  h(() => {
    const o = s.current;

    const l = h => o.release(h.pointerId, h.type === "pointercancel");

    const i = () => o.cancel();

    const a = () => {
      if (document.hidden) {
        i();
      }
    };

    document.addEventListener("pointerup", l, true);
    document.addEventListener("pointercancel", l, true);
    window.addEventListener("blur", i);
    document.addEventListener("visibilitychange", a);

    return () => {
      document.removeEventListener("pointerup", l, true);
      document.removeEventListener("pointercancel", l, true);
      window.removeEventListener("blur", i);
      document.removeEventListener("visibilitychange", a);
      o.cancel();
    };
  }, [e]);

  return s.current;
}
class wh {
  urls = new Map();
  create;
  revoke;
  constructor(
    n = s => URL.createObjectURL(s),
    r = s => URL.revokeObjectURL(s)
  ) {
    (this.create = n);
    (this.revoke = r);
  }
  update(n) {
    const r = new Set(n);
    for (const [s, o] of this.urls) {
      if (!r.has(s)) {
        this.revoke(o);
        this.urls.delete(s);
      }
    }
    for (const s of n) {
      if (s.type.startsWith("image/") &&
        !this.urls.has(s)) {
        this.urls.set(s, this.create(s));
      }
    }
    return new Map(this.urls);
  }
  clear() {
    this.update([]);
  }
}
function kh(e) {
  const n = A(null);

  if (!n.current) {
    (n.current = new wh());
  }

  const [r, s] = d(new Map());

  b6(() => {
    s(n.current.update(e));
  }, [e]);

  b6(() => () => n.current.clear(), []);

  return r;
}
function zr(e) {
  return /[^\p{White_Space}\p{Default_Ignorable_Code_Point}\u2800\u3164\uFFA0]/u.test(
    e
  );
}

const Tn = [
    { id: "none", label: "Нет", icon: "none", color: "#8e8e93" },
    { id: "chipmunk", label: "Бурундук", icon: "rabbit", color: "#ff9500" },
    { id: "robot", label: "Робот", icon: "robot", color: "#8e8e93" },
    { id: "stadium", label: "Стадион", icon: "speaker", color: "#30b0c7" },
    { id: "demon", label: "Демон", icon: "flame", color: "#ff3b30" },
    { id: "autotune", label: "Автотюн", icon: "wave", color: "#af52de" },
    { id: "intercom", label: "Домофон", icon: "antenna", color: "#a2845e" },
    { id: "karaoke", label: "Караоке", icon: "mic", color: "#ff2d55" },
  ];

const Hr = {
  none: [
    "M12,2C6.47,2 2,6.47 2,12s4.47,10 10,10 10,-4.47 10,-10S17.53,2 12,2zM4,12c0,-4.42 3.58,-8 8,-8 1.85,0 3.55,0.63 4.9,1.69L5.69,16.9C4.63,15.55 4,13.85 4,12zM12,20c-1.85,0 -3.55,-0.63 -4.9,-1.69L18.31,7.1C19.37,8.45 20,10.15 20,12c0,4.42 -3.58,8 -8,8z",
  ],
  rabbit: [
    "M4.5,9.5m-2.5,0a2.5,2.5 0,1 1,5 0a2.5,2.5 0,1 1,-5 0",
    "M9,5.5m-2.5,0a2.5,2.5 0,1 1,5 0a2.5,2.5 0,1 1,-5 0",
    "M15,5.5m-2.5,0a2.5,2.5 0,1 1,5 0a2.5,2.5 0,1 1,-5 0",
    "M19.5,9.5m-2.5,0a2.5,2.5 0,1 1,5 0a2.5,2.5 0,1 1,-5 0",
    "M17.34,14.86c-0.87,-1.02 -1.6,-1.89 -2.48,-2.91 -0.46,-0.54 -1.05,-1.08 -1.75,-1.32 -0.11,-0.04 -0.22,-0.07 -0.33,-0.09 -0.25,-0.04 -0.52,-0.04 -0.78,-0.04s-0.53,0 -0.79,0.05c-0.11,0.02 -0.22,0.05 -0.33,0.09 -0.7,0.24 -1.28,0.78 -1.75,1.32 -0.87,1.02 -1.6,1.89 -2.48,2.91 -1.31,1.31 -2.92,2.76 -2.62,4.79 0.29,1.02 1.02,2.03 2.33,2.32 0.73,0.15 3.06,-0.44 5.54,-0.44h0.18c2.48,0 4.81,0.58 5.54,0.44 1.31,-0.29 2.04,-1.31 2.33,-2.32 0.31,-2.04 -1.3,-3.49 -2.61,-4.8z",
  ],
  robot: [
    "M19.43,12.98c0.04,-0.32 0.07,-0.64 0.07,-0.98c0,-0.34 -0.03,-0.66 -0.07,-0.98l2.11,-1.65c0.19,-0.15 0.24,-0.42 0.12,-0.64l-2,-3.46c-0.09,-0.16 -0.26,-0.25 -0.44,-0.25c-0.06,0 -0.12,0.01 -0.17,0.03l-2.49,1c-0.52,-0.4 -1.08,-0.73 -1.69,-0.98l-0.38,-2.65C14.46,2.18 14.25,2 14,2h-4c-0.25,0 -0.46,0.18 -0.49,0.42l-0.38,2.65c-0.61,0.25 -1.17,0.59 -1.69,0.98l-2.49,-1c-0.06,-0.02 -0.12,-0.03 -0.18,-0.03c-0.17,0 -0.34,0.09 -0.43,0.25l-2,3.46c-0.13,0.22 -0.07,0.49 0.12,0.64l2.11,1.65c-0.04,0.32 -0.07,0.65 -0.07,0.98c0,0.33 0.03,0.66 0.07,0.98l-2.11,1.65c-0.19,0.15 -0.24,0.42 -0.12,0.64l2,3.46c0.09,0.16 0.26,0.25 0.44,0.25c0.06,0 0.12,-0.01 0.17,-0.03l2.49,-1c0.52,0.4 1.08,0.73 1.69,0.98l0.38,2.65c0.03,0.24 0.24,0.42 0.49,0.42h4c0.25,0 0.46,-0.18 0.49,-0.42l0.38,-2.65c0.61,-0.25 1.17,-0.59 1.69,-0.98l2.49,1c0.06,0.02 0.12,0.03 0.18,0.03c0.17,0 0.34,-0.09 0.43,-0.25l2,-3.46c0.12,-0.22 0.07,-0.49 -0.12,-0.64L19.43,12.98zM12,15.5c-1.93,0 -3.5,-1.57 -3.5,-3.5s1.57,-3.5 3.5,-3.5s3.5,1.57 3.5,3.5S13.93,15.5 12,15.5z",
  ],
  speaker: [
    "M3,9v6h4l5,5L12,4L7,9L3,9zM16.5,12c0,-1.77 -1.02,-3.29 -2.5,-4.03v8.05c1.48,-0.73 2.5,-2.25 2.5,-4.02zM14,3.23v2.06c2.89,0.86 5,3.54 5,6.71s-2.11,5.85 -5,6.71v2.06c4.01,-0.91 7,-4.49 7,-8.77S18.01,4.14 14,3.23z",
  ],
  flame: [
    "M13.5,0.67s0.74,2.65 0.74,4.8c0,2.06 -1.35,3.73 -3.41,3.73 -2.07,0 -3.63,-1.67 -3.63,-3.73l0.03,-0.36C5.21,7.51 4,10.62 4,14c0,4.42 3.58,8 8,8s8,-3.58 8,-8C20,8.61 17.41,3.8 13.5,0.67zM11.71,19c-1.78,0 -3.22,-1.4 -3.22,-3.14 0,-1.62 1.05,-2.76 2.81,-3.12 1.77,-0.36 3.6,-1.21 4.62,-2.58 0.39,1.29 0.59,2.65 0.59,4.04 0,2.65 -2.15,4.8 -4.8,4.8z",
  ],
  wave: [
    "M7,18h2L9,6L7,6v12zM11,22h2L13,2h-2v20zM3,14h2v-4L3,10v4zM15,18h2L17,6h-2v12zM19,10v4h2v-4h-2z",
  ],
  antenna: [
    "M19.23,15.26l-2.54,-0.29c-0.59,-0.07 -1.18,0.14 -1.6,0.55l-1.81,1.81c-2.84,-1.45 -5.18,-3.79 -6.63,-6.62l1.82,-1.82c0.41,-0.41 0.62,-1 0.55,-1.59l-0.29,-2.52c-0.12,-0.97 -0.94,-1.7 -1.92,-1.7H5.03c-1.09,0 -2,0.91 -1.92,2 0.63,8.24 7.18,14.78 15.41,15.41 1.09,0.08 2,-0.83 2,-1.92v-1.74c0.01,-0.97 -0.72,-1.79 -1.69,-1.91z",
  ],
  mic: [
    "M12,14c1.66,0 2.99,-1.34 2.99,-3L15,5c0,-1.66 -1.34,-3 -3,-3S9,3.34 9,5v6c0,1.66 1.34,3 3,3zM17.3,11c0,3 -2.54,5.1 -5.3,5.1S6.7,14 6.7,11L5,11c0,3.41 2.72,6.23 6,6.72L11,21h2v-3.28c3.28,-0.48 6,-3.3 6,-6.72h-1.7z",
  ],
};

const Ch = "QNPi";
const Nh = "GU8G";
const Sh = "acis";
const Eh = "CC3d";
const Mh = "sKO8";
const xh = "yW1A";
const Rh = "glhG";
const Th = "eMFH";
const $h = "JzuV";
const Ah = "gU4x";
const Ih = "Zsi2";
const Lh = "DBkM";
const Ph = "sEuT";

const ot = {
  slot: Ch,
  trigger: Nh,
  reveal: Sh,
  expanded: Eh,
  clip: Mh,
  current: xh,
  panel: Rh,
  heading: Th,
  close: $h,
  grid: Ah,
  option: Ih,
  icon: Lh,
  spinner: Ph,
};

const Wn = new Set();
tn(() => {
  for (const e of [...Wn]) {
    e();
  }
});
function Dh({ icon }) {
  const n = Hr[e] ?? Hr.none;
  return u("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    children: n.map((r, s) => u("path", { d: r }, s)),
  });
}
function Bh({ selected, processing, onSelect }) {
  const [s, o] = d("closed");
  const l = A("closed");
  const i = A(null);
  const a = A(null);
  const h = s === "opening" || s === "open";
  const c = s === "closing";
  const u = us();
  const f = A(null);

  const d = Tn.find(y => y.id === selected) ?? Tn[0];

  const m = (y) => {
    (l.current = y);
    o(y);
  };

  const g = () => {
    if (i.current !== null) {
      cancelAnimationFrame(i.current);
    }

    if (a.current !== null) {
      window.clearTimeout(a.current);
    }

    (i.current = null);
    (a.current = null);
  };

  const p = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const E = () => {
    g();

    if (p() || l.current === "closing") {
      m("open");
      return;
    }

    m("opening");

    (i.current = requestAnimationFrame(() => {
        i.current = requestAnimationFrame(() => {
          (i.current = null);

          if (l.current === "opening") {
            m("open");
          }
        });
      }));
  };

  const S = () => {
    g();
    f.current?.focus();

    if (p()) {
      m("closed");
      return;
    }

    m("closing");

    (a.current = window.setTimeout(() => {
      (a.current = null);

      if (l.current === "closing") {
        m("closed");
      }
    }, 180));
  };

  h(() => {
    const y = () => {
      g();
      m("closed");
    };

    const P = window.matchMedia("(prefers-reduced-motion: reduce)");

    const N = () => {
      if (P.matches) {
        g();

        m(
          l.current === "opening" || l.current === "open"
            ? "open"
            : "closed"
        );
      }
    };

    Wn.add(y);
    P.addEventListener("change", N);

    return () => {
      Wn.delete(y);
      P.removeEventListener("change", N);
      g();
    };
  }, []);

  return u("div", {
    className: ot.slot,
    onKeyDown: (y) => {
      if (h &&
        y.key === "Escape") {
        y.preventDefault();
        y.stopPropagation();
        S();
      }
    },
    children: [
      u("button", {
        ref: f,
        type: "button",
        className: ot.trigger,
        "aria-label": "Изменить голос",
        "aria-describedby": `${u}-current`,
        "aria-expanded": h,
        "aria-controls": u,
        onClick: () => l.current === "opening" || l.current === "open" ? S() : E(),
        children: [
          u("span", { children: "Изменить голос" }),
          u("span", {
            id: `${u}-current`,
            className: ot.current,
            children: selected === "none" ? "Без эффекта" : d.label,
          }),
          u("span", {
            className: ot.icon,
            "aria-hidden": "true",
            children: processing
              ? u("span", { className: ot.spinner })
              : u(Ui, { size: 16 }),
          }),
        ],
      }),
      s !== "closed" &&
        u("div", {
          className: `${ot.reveal} ${s === "open" ? ot.expanded : ""}`,
          "data-effect-panel-state": s,
          inert: c,
          "aria-hidden": c || undefined,
          children: u("div", {
            className: ot.clip,
            children: u("div", {
              id: u,
              className: ot.panel,
              role: "group",
              "aria-label": "Эффекты голоса",
              children: [
                u("div", {
                  className: ot.heading,
                  children: [
                    u("span", { children: "Эффекты голоса" }),
                    u("button", {
                      type: "button",
                      className: ot.close,
                      "aria-label": "Закрыть эффекты голоса",
                      disabled: c,
                      onClick: S,
                      children: u(b8, { size: 16 }),
                    }),
                  ],
                }),
                u("div", {
                  className: ot.grid,
                  children: Tn.map(y => u(
                    "button",
                    {
                      type: "button",
                      className: ot.option,
                      "aria-label": y.label,
                      "aria-pressed": selected === y.id,
                      "aria-busy": selected === y.id && processing,
                      disabled: c,
                      onClick: () => {
                        if (l.current !== "closing" && l.current !== "closed") {
                          S();
                          onSelect(y.id);
                        }
                      },
                      children: [
                        u("span", {
                          className: ot.icon,
                          "aria-hidden": "true",
                          children:
                            selected === y.id && processing
                              ? u("span", { className: ot.spinner })
                              : u(Dh, { icon: y.icon }),
                        }),
                        u("span", { children: y.label }),
                      ],
                    },
                    y.id
                  )
                  ),
                }),
              ],
            }),
          }),
        }),
    ],
  });
}
class _h {
  generation = 0;
  disposed = false;
  consumed = false;
  state;
  original;
  options;
  constructor(n, r) {
    (this.original = n);
    (this.options = r);
    (this.state = this.originalState());
  }
  originalState(n = null) {
    return {
      selected: "none",
      processing: false,
      result: { ...this.original, previewBlob: this.original.blob },
      error: n,
    };
  }
  getState() {
    return this.state;
  }
  current() {
    return !this.disposed && !this.consumed && this.options.isCurrent();
  }
  publish(n) {
    if (this.current()) {
      (this.state = n);
      this.options.onChange(n);
    }
  }
  async select(n) {
    if (!this.current()) {
      return false;
    }
    if (this.state.selected === n && !this.state.error) {
      return true;
    }
    const r = ++this.generation;
    this.options.processor.cancel();

    if (n === "none") {
      this.publish(this.originalState());
      return true;
    }

    this.publish({ selected: n, processing: true, result: null, error: null });
    try {
      const s = await this.options.processor.process(this.original, n);
      return !this.current() || r !== this.generation
        ? false
        : (this.publish({
            selected: n,
            processing: false,
            result: s,
            error: null,
          }),
          true);
    } catch (s) {
      if (this.current() && r === this.generation) {
        this.publish(
          this.originalState(
            s instanceof Error ? s.message : "Не удалось обработать запись"
          )
        );
      }

      return false;
    }
  }
  consumeForSend() {
    return !this.current() || this.state.processing || !this.state.result
      ? null
      : ((this.consumed = true), this.state.result);
  }
  dispose() {
    if (!this.disposed) {
      (this.disposed = true);
      this.generation++;
      this.options.processor.dispose();
    }
  }
}
const zs = 512 * 1024 * 1024;
const Hs = 64 * 1024 * 1024;
function Wr(e) {
  return Number.isSafeInteger(e) && e > 0 && Hs + e * 32 <= zs;
}
function Fh(e) {
  return (Number.isSafeInteger(e) &&
  e > 0 && e <= Math.floor((zs - Hs) / 32) + 48000/* 48e3 */ * 3);
}

const jt = () => new DOMException("Запись закрыта", "AbortError");

const qr = () => new Error(
  "Эффекты недоступны для такой длинной записи; исходная запись сохранена"
);

const Oh = 180000/* 18e4 */;
class jh {
  generation = 0;
  disposed = false;
  worker = null;
  deadline = null;
  rejectDeadline = null;
  rejectJob = null;
  context = null;
  decoded = null;
  decoding = null;
  async decode(n) {
    const r = this.generation;
    if (this.decoded?.source === n.blob) {
      return this.decoded;
    }
    if (this.decoding) {
      await this.decoding.catch(() => {});

      if (this.disposed || r !== this.generation) {
        throw jt();
      }

      return this.decode(n);
    }
    const s = (async () => {
      const o = await n.blob.arrayBuffer();
      if (this.disposed || r !== this.generation) {
        throw jt();
      }
      const l = window.AudioContext ?? window.webkitAudioContext;
      if (!l) {
        throw new Error("Браузер не поддерживает обработку записи");
      }
      const i = new l({ sampleRate: 48000/* 48e3 */ });
      this.context = i;
      try {
        const a = await i.decodeAudioData(o);
        if (this.disposed || r !== this.generation) {
          throw jt();
        }
        if (a.sampleRate !== 48000/* 48e3 */ ||
        a.numberOfChannels > 2 ||
        a.numberOfChannels < 1) {
          throw new Error("Неподдерживаемый формат записи");
        }
        if (!Wr(a.length)) {
          throw qr();
        }

        const h = Array.from({ length: a.numberOfChannels }, (u, f) => a.getChannelData(f)
          );

        const c = { source: n.blob, channels: h, sampleRate: a.sampleRate };
        (this.decoded = c);
        return c;
      } finally {
        if (this.context === i) {
          (this.context = null);
        }

        if (i.state !== "closed") {
          (await i.close().catch(() => {}));
        }
      }
    })().finally(() => {
      if (this.decoding === s) {
        (this.decoding = null);
      }
    });
    (this.decoding = s);
    return s;
  }
  async process(n, r) {
    const s = this.generation;

    const o = new Promise((l, i) => {
      (this.rejectDeadline = i);

      (this.deadline = setTimeout(() => {
        if (s === this.generation) {
          this.cancel(
            new Error(
              "Обработка заняла слишком много времени; исходная запись сохранена"
            )
          );
        }
      }, Oh));
    });

    try {
      return await Promise.race([this.perform(n, r, s), o]);
    } finally {
      if (s === this.generation) {
        this.deadline !== null && clearTimeout(this.deadline);
        (this.deadline = null);
        (this.rejectDeadline = null);
      }
    }
  }
  async perform(n, r, s) {
    if (this.disposed) {
      throw jt();
    }
    if (!Wr(Math.ceil(n.durationSec * 48000/* 48e3 */))) {
      throw qr();
    }
    if (!new Audio().canPlayType("audio/ogg;codecs=opus")) {
      throw new Error(
        "Этот браузер не поддерживает эффекты голоса. Можно отправить без эффекта."
      );
    }
    if (typeof Worker === "undefined") {
      throw new Error("Браузер не поддерживает обработку записи");
    }
    const o = await this.decode(n);
    if (this.disposed || s !== this.generation) {
      throw jt();
    }

    const l = o.channels.map(a => a.slice().buffer);

    const i = new Worker(new URL("/assets/worker-B6m_-KGh.js", import.meta.url), {
      type: "module",
      name: "voice-effects",
    });

    this.worker = i;
    try {
      return await new Promise((a, h) => {
        (this.rejectJob = h);

        (i.onmessage = (u) => {
            if (this.disposed || s !== this.generation) {
              h(jt());
              return;
            }
            const f = u.data;
            if (f.id !== s) {
              return;
            }
            if ("error" in f) {
              h(new Error(f.error));
              return;
            }
            if (
              !(f.ogg instanceof ArrayBuffer) ||
              !(f.wav instanceof ArrayBuffer) ||
              !(f.waveform instanceof ArrayBuffer) ||
              f.waveform.byteLength !== 100 ||
              !Fh(f.sampleCount)
            ) {
              h(new Error("Не удалось подготовить запись"));
              return;
            }
            const d = new Uint8Array(f.waveform);
            a({
              blob: new Blob([f.ogg], { type: "audio/ogg" }),
              previewBlob: new Blob([f.wav], { type: "audio/wav" }),
              mime: "audio/ogg",
              durationSec: f.sampleCount / 48000/* 48e3 */,
              waveformSamples: d,
              waveformLevels: wi(d),
            });
          });

        (i.onerror = () => h(
          new Error(
            "Не удалось обработать запись. Попробуйте другой эффект."
          )
        ));

        (i.onmessageerror = () => h(new Error("Не удалось подготовить запись")));

        const c = { id: s, effect: r, channels: l, sampleRate: o.sampleRate };
        i.postMessage(c, l);
      });
    } finally {
      i.terminate();

      if (this.worker === i) {
        (this.worker = null);
        (this.rejectJob = null);
      }
    }
  }
  cancel(n = jt()) {
    this.generation++;

    if (this.deadline !== null) {
      clearTimeout(this.deadline);
    }

    (this.deadline = null);
    this.rejectDeadline?.(n);
    (this.rejectDeadline = null);

    if (this.context &&
      this.context.state !== "closed") {
      this.context.close().catch(() => {});
    }

    this.worker?.terminate();
    (this.worker = null);
    this.rejectJob?.(n);
    (this.rejectJob = null);
  }
  dispose() {
    if (!this.disposed) {
      (this.disposed = true);
      this.cancel();
      (this.decoded = null);
      this.context?.close().catch(() => {});
      (this.context = null);
    }
  }
}
function zh(e) {
  const n = e?.name ?? "";
  const r = e?.message ?? "";
  return n === "NotAllowedError" ||
    n === "SecurityError" ||
    /permission|denied/i.test(r)
    ? "Доступ к микрофону запрещён. Разрешите его в настройках браузера"
    : n === "NotFoundError" ||
      n === "DevicesNotFoundError" ||
      /device.*not found/i.test(r)
    ? "Микрофон не найден. Подключите его и попробуйте снова"
    : n === "NotReadableError" ||
      n === "TrackStartError" ||
      /could not start audio source/i.test(r)
    ? "Не удалось включить микрофон. Проверьте, не занят ли он другой программой"
    : n === "NotSupportedError" || /not supported/i.test(r)
    ? "Этот браузер не поддерживает запись голоса"
    : "Не удалось записать голосовое сообщение. Проверьте микрофон и попробуйте снова";
}
const Hh = "NaEC";
const Wh = "Jokn";
const qh = "QJ8x";
const Uh = "nXWz";
const Vh = "cr00";
const Gh = "Pert";
const Xh = "sf5m";
const Kh = "zrku";
const Yh = "Le3n";
const Jh = "NNHq";
const Qh = "tUkW";
const Zh = "LSyw";
const ef = "o7yb";
const tf = "pq4y";
const nf = "UDgP";
const rf = "E86F";
const sf = "CJOT";
const of = "KQY8";
const af = "vwep";
const cf = "Rxbb";
const lf = "viih";
const uf = "iWSF";
const df = "zJE7";
const hf = "idiM";
const ff = "aOfk";
const mf = "qCsn";
const pf = "FnyM";
const gf = "RG9i";
const vf = "KWC6";
const bf = "pj4y";
const yf = "lASK";
const wf = "Oddb";
const kf = "zW8k";
const Cf = "uTxg";
const Nf = "zyvl";
const Sf = "Dw8Z";
const Ef = "Zcbt";
const Mf = "M70a";
const xf = "XINO";
const Rf = "O2Qt";
const Tf = "pHyf";
const $f = "cbPg";
const Af = "jmhf";
const If = "Q7lO";
const Lf = "MZkY";
const Pf = "gkdy";
const Df = "Dy9c";
const Bf = "b7oq";
const _f = "Q3if";
const Ff = "F4KT";
const Of = "Y6iE";
const jf = "WYO0";

const te = {
  inputBar: Hh,
  textInputBar: Wh,
  iconButton: qh,
  voiceInputBar: Uh,
  textareaWrap: Vh,
  attachPreviewRow: Gh,
  lengthHint: Xh,
  replyHeader: Kh,
  textareaShell: Yh,
  subscriptionGate: Jh,
  replyClosing: Qh,
  voiceReply: Zh,
  replyAccent: ef,
  replyText: tf,
  replyAuthor: nf,
  replyPreview: rf,
  replyClose: sf,
  textarea: of,
  textareaWithEmoji: af,
  textareaWithCounter: cf,
  emojiControl: lf,
  emojiButton: uf,
  characterCount: df,
  characterCountWarning: hf,
  sendButton: ff,
  sendAsFiles: mf,
  attachChip: pf,
  attachThumb: gf,
  attachFile: vf,
  attachDocument: bf,
  attachFileBody: yf,
  attachFileIcon: wf,
  attachFileSize: kf,
  attachFileStem: Cf,
  attachFileName: Nf,
  recordingArea: Sf,
  recordingDot: Ef,
  recordingTimer: Mf,
  liveWaveform: xf,
  liveBar: Rf,
  recordStopButton: Tf,
  recordedPreview: $f,
  previewPlayBtn: Af,
  previewWaveform: If,
  previewBars: Lf,
  previewBarsFill: Pf,
  previewBar: Df,
  previewBarActive: Bf,
  previewDuration: _f,
  attachRemove: Ff,
  voiceWorkspace: Of,
  effectStatus: jf,
};

const qn = new Set();
tn(() => {
  for (const e of [...qn]) {
    e();
  }
});
const zf = 1;
const Ur = 3;
const Vr = 3;

const Un = ({ size = 20 }) => u("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  children: u("path", {
    d: "M3 20L21 12L3 4V10L15 12L3 14V20Z",
    fill: "currentColor",
  }),
});

const Hf = ({
  stopRequested = false,
  onSendVoice,
  onTyping,
  onActive,
  onExit,
}) => {
  const [l] = d(Pe);
  const i = A(true);
  const a = A(null);
  const h = A(null);
  const [c, u] = d(0);
  const f = A(null);
  const [d, m] = d(null);
  const [g, p] = d("starting");
  const [E, S] = d([]);
  const [y, P] = d(0);
  const [N, x] = d(null);
  const [k, $] = d(null);
  const [O, F] = d(false);
  const [z, Y] = d(0);
  const Q = A(null);
  const C = A(false);
  const R = A(null);

  const B = () => i.current && ie(l);

  const K = (_) => {
    R.current?.pause();
    F(false);
    Y(0);

    if (h.current) {
      URL.revokeObjectURL(h.current);
    }

    const ne = _ ? URL.createObjectURL(_) : null;
    (h.current = ne);
    $(ne);
  };

  h(() => {
    if (!ie(l)) {
      i.current = false;
      return;
    }
    i.current = true;
    const _ = new ki();
    (Q.current = _);

    _.setListener({
      onState: (ce, J) => {
        if (!B()) {
          if ((ce === "recording" || ce === "requesting")) {
            _.cancel();
          }

          return;
        }

        if (ce === "recording") {
          p("recording");
          onActive();
        }

        if (ce === "error") {
          Ae.error(zh(J));
          onExit();
        }
      },
      onLevels: S,
      onTime: P,
    });

    const ne = () => {
      if (i.current) {
        (i.current = false);
        _.cancel();
        a.current?.dispose();
        (a.current = null);
        f.current !== null && window.clearInterval(f.current);
        (f.current = null);
        R.current?.pause();
        R.current?.removeAttribute("src");
        R.current?.load();
        (R.current = null);
        h.current && URL.revokeObjectURL(h.current);
        (h.current = null);
        (Q.current = null);
      }
    };
    qn.add(ne);
    wr();
    _.start();

    return () => {
      qn.delete(ne);
      ne();
    };
  }, []);

  h(() => {
    if (!d?.processing) {
      return;
    }
    u(0);
    const _ = Date.now();

    const ne = window.setInterval(() => {
      if (B()) {
        u(Math.floor((Date.now() - _) / 1000/* 1e3 */));
      }
    }, 1000/* 1e3 */);

    (f.current = ne);

    return () => {
      window.clearInterval(ne);

      if (f.current === ne) {
        (f.current = null);
      }
    };
  }, [d?.processing, d?.selected]);

  h(() => {
    if (g !== "recording" || !i.current || !ie(l)) {
      return;
    }
    onTyping?.("record_voice");
    const _ = window.setInterval(() => {
      if (i.current && ie(l)) {
        onTyping?.("record_voice");
      }
    }, 4100);
    return () => window.clearInterval(_);
  }, [g, onTyping, l]);

  const A = A(null);
  const [U, I] = d(40);
  h(() => {
    if (g !== "recording") {
      return;
    }
    const _ = A.current;
    if (!_) {
      return;
    }
    const ne = () => {
      const J = _.clientWidth;

      if (J > 0) {
        I(zn(J, Ur, Vr, 40));
      }
    };
    ne();
    const ce = new ResizeObserver(ne);
    ce.observe(_);

    return () => ce.disconnect();
  }, [g]);
  const v = A(null);
  const [q, oe] = d(40);

  h(() => {
    if (g !== "recorded") {
      return;
    }
    const _ = v.current;
    if (!_) {
      return;
    }
    const ne = () => {
      const J = _.clientWidth;

      if (J > 0) {
        oe(zn(J, Ur, Vr, 40));
      }
    };
    ne();
    const ce = new ResizeObserver(ne);
    ce.observe(_);

    return () => ce.disconnect();
  }, [g]);

  h(() => {
    const _ = R.current;
    if (!_ || !k) {
      return;
    }

    const ne = () => {
      wr();
      F(true);
    };

    const ce = () => F(false);

    const J = () => {
      F(false);
      Y(0);
    };

    const V = () => {
      const Se = _.duration;

      if (isFinite(Se) && Se > 0) {
        Y(_.currentTime / Se);
      }
    };

    _.addEventListener("play", ne);
    _.addEventListener("pause", ce);
    _.addEventListener("ended", J);
    _.addEventListener("timeupdate", V);

    return () => {
      _.removeEventListener("play", ne);
      _.removeEventListener("pause", ce);
      _.removeEventListener("ended", J);
      _.removeEventListener("timeupdate", V);
    };
  }, [k]);

  const de = async () => {
    if (!B() || C.current) {
      return;
    }
    C.current = true;
    const _ = await Q.current?.stop();
    if (!B()) {
      return;
    }
    if (!_) {
      onExit();
      return;
    }
    if (_.durationSec < zf) {
      Ae.error("Запись слишком короткая. Запишите хотя бы одну секунду");
      onExit();
      return;
    }
    const ne = new _h(_, {
      processor: new jh(),
      isCurrent: B,
      onChange: (ce) => {
        m(ce);
        K(ce.result?.previewBlob ?? null);
      },
    });
    (a.current = ne);
    m(ne.getState());
    K(_.blob);
    x(_);
    p("recorded");
  };

  const D = () => {
    a.current?.dispose();
    Q.current?.cancel();
    onExit();
  };

  h(() => {
    if (stopRequested) {
      if (g === "starting") {
        Q.current?.cancel();
        onExit();
      } else if (g === "recording") {
        de();
      }
    }
  }, [stopRequested, g]);

  const Z = () => {
    a.current?.dispose();
    K(null);
    onExit();
  };

  const H = () => {
    if (!B()) {
      return;
    }
    if (!N || !onSendVoice) {
      Z();
      return;
    }
    const _ = a.current?.consumeForSend();
    if (!_) {
      return;
    }
    const ne = Ci(_.waveformSamples);
    onSendVoice(_.blob, _.durationSec, ne);
    Z();
  };

  const W = () => {
    if (!B() || d?.processing) {
      return;
    }
    const _ = R.current;

    if (_) {
      if (_.paused) {
        _.play().catch(() => {});
      } else {
        _.pause();
      }
    }
  };

  const ve = (_) => {
    if (B()) {
      a.current?.select(_);
    }
  };

  const De = d?.result ?? N;

  const Ne = (_) => {
    if (!B() || d?.processing || !De) {
      return;
    }
    const ne = R.current;
    if (!ne) {
      return;
    }
    const ce = Math.max(0, Math.min(1, _));
    try {
      (ne.currentTime = ce * De.durationSec);
      Y(ce);
    } catch {}
  };

  if (g === "recording") {
    const _ = E.slice(-U);
    const ne = _.length < U ? [...new Array(U - _.length).fill(0), ..._] : _;
    return u("div", {
      className: `${te.inputBar} ${te.voiceInputBar}`,
      children: [
        u("button", {
          type: "button",
          className: te.iconButton,
          onClick: D,
          "aria-label": "Отменить запись",
          children: u(b8, { size: 20 }),
        }),
        u("div", {
          className: te.recordingArea,
          children: [
            u("span", { className: te.recordingDot, "aria-hidden": "true" }),
            u("span", { className: te.recordingTimer, children: Pn(y) }),
            u("div", {
              ref: A,
              className: te.liveWaveform,
              "aria-hidden": "true",
              children: ne.map((ce, J) => u(
                "span",
                {
                  className: te.liveBar,
                  style: { height: `${Math.max(8, ce * 100)}%` },
                },
                J
              )
              ),
            }),
          ],
        }),
        u("button", {
          type: "button",
          className: `${te.iconButton} ${te.recordStopButton}`,
          onClick: de,
          "aria-label": "Остановить запись",
          children: u(Vi, { size: 20 }),
        }),
      ],
    });
  }
  if (g === "recorded" && De) {
    const _ = xs(De.waveformLevels, q);
    return u("div", {
      className: te.voiceWorkspace,
      "data-voice-preview": true,
      children: [
        u(Bh, {
          selected: d?.selected ?? "none",
          processing: d?.processing ?? false,
          onSelect: ve,
        }),
        d?.processing
          ? u("p", {
              className: te.effectStatus,
              role: "status",
              children: [
                "Подготовка записи… ",
                u("span", { "aria-live": "off", children: [c, " с"] }),
              ],
            })
          : d?.error
          ? u("p", {
              className: te.effectStatus,
              role: "status",
              children:
                d.error.includes("исходная запись сохранена") ||
                d.error.includes("не поддерживает")
                  ? d.error
                  : "Не удалось применить эффект. Выбран режим «Нет».",
            })
          : null,
        u("div", {
          className: `${te.inputBar} ${te.voiceInputBar}`,
          children: [
            u("button", {
              type: "button",
              className: te.iconButton,
              onClick: Z,
              "aria-label": "Удалить запись",
              children: u(bK, { size: 20 }),
            }),
            u("div", {
              className: te.recordedPreview,
              children: [
                u("button", {
                  type: "button",
                  className: te.previewPlayBtn,
                  onClick: W,
                  disabled: d?.processing,
                  "aria-label": O ? "Пауза" : "Воспроизвести",
                  children: O ? u(Qn, {}) : u(en, {}),
                }),
                u("div", {
                  ref: v,
                  className: te.previewWaveform,
                  role: "slider",
                  tabIndex: d?.processing ? -1 : 0,
                  "aria-label": "Перемотать запись",
                  "aria-valuemin": 0,
                  "aria-valuemax": 100,
                  "aria-valuenow": Math.round(z * 100),
                  "aria-disabled": d?.processing || undefined,
                  onPointerDown: (ne) => {
                    const ce = ne.currentTarget.getBoundingClientRect();
                    Ne((ne.clientX - ce.left) / ce.width);
                  },
                  onKeyDown: (ne) => {
                    const ce =
                      ne.key === "Home"
                        ? 0
                        : ne.key === "End"
                        ? 1
                        : ne.key === "ArrowRight"
                        ? z + 0.05
                        : ne.key === "ArrowLeft"
                        ? z - 0.05
                        : null;

                    if (ce !== null) {
                      ne.preventDefault();
                      Ne(ce);
                    }
                  },
                  children: u(Rs, {
                    bars: _,
                    progress: z,
                    classes: {
                      layer: te.previewBars,
                      fill: te.previewBarsFill,
                      bar: te.previewBar,
                      barActive: te.previewBarActive,
                    },
                  }),
                }),
                u("span", {
                  className: te.previewDuration,
                  children: Pn(
                    O || z > 0 ? De.durationSec * z : De.durationSec
                  ),
                }),
              ],
            }),
            k && u("audio", { ref: R, src: k, preload: "metadata" }),
            u("button", {
              type: "button",
              className: `${te.iconButton} ${te.sendButton}`,
              onClick: H,
              disabled: d?.processing,
              "aria-busy": d?.processing,
              "aria-label": "Отправить",
              children: u(Un, { size: 20 }),
            }),
          ],
        }),
      ],
    });
  }
  return null;
};

const Gr = 240;
const Gt = 4096;
const Wf = 256;
tn(() => {
  Xe.clear();
});
function It(e) {
  if (typeof e.cloneNode != "function") {
    e.style.height = `${Math.min(e.scrollHeight, Gr)}px`;
    return;
  }
  const n = e.cloneNode(false);
  const r = getComputedStyle(e);
  n.removeAttribute("id");
  n.removeAttribute("name");
  (n.tabIndex = -1);
  n.setAttribute("aria-hidden", "true");
  (n.value = e.value);
  (n.style.cssText = "position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none;height:auto;min-height:0;max-height:none;transition:none;");
  for (const s of [
    "font",
    "line-height",
    "letter-spacing",
    "padding",
    "border",
    "box-sizing",
    "white-space",
    "word-break",
    "overflow-wrap",
    "scrollbar-gutter",
  ]) {
    n.style.setProperty(s, r.getPropertyValue(s));
  }
  (n.style.width = `${e.getBoundingClientRect().width}px`);
  (e.parentElement ?? document.body).append(n);
  try {
    e.style.height = `${Math.min(n.scrollHeight, Gr)}px`;
  } finally {
    n.remove();
  }
}
function Xr(e, n, r) {
  return u("div", {
    className: `${te.replyHeader} ${n ? te.replyClosing : ""}`,
    inert: n || undefined,
    children: [
      u("div", { className: te.replyAccent }),
      e.chatId &&
        u(
          js,
          { chatId: e.chatId, attachment: e.attachment },
          e.chatId + e.text
        ),
      u("div", {
        className: te.replyText,
        children: [
          u("span", {
            className: te.replyAuthor,
            children: ["В ответ ", e.author],
          }),
          u("span", { className: te.replyPreview, children: e.text }),
        ],
      }),
      u("button", {
        type: "button",
        className: te.replyClose,
        onClick: r,
        "aria-label": "Отменить ответ",
        children: u(b8, { size: 16 }),
      }),
    ],
  });
}
const Kr = 10;

const qf = ({
  emojiOwnerId,
  promotedDraftKey,
  draftKey,
  onSend,
  onSendVoice,
  onTyping,
  reply,
  onCancelReply,
  editing,
  onCancelEdit,
  onEditLast,
  textareaRef,
  addFilesRef,
  subscriptionRequired = false,
  onSubscriptionRequired,
}) => {
  const canSticker = itdStickers.useStickersEnabled();
  const [p, E] = addFilesRef("");
  const S = A(reply);
  const [y, P] = addFilesRef(false);

  if (reply) {
    (S.current = reply);
  }

  b6(() => {
    if (reply) {
      P(false);
      return;
    }
    if (!S.current) {
      return;
    }
    P(true);
    const j = setTimeout(() => {
      (S.current = null);
      P(false);
    }, 220);
    return () => clearTimeout(j);
  }, [reply]);

  const N = reply ?? (y ? S.current : null);
  const x = us();
  const [k, $] = addFilesRef([]);
  const [O, F] = addFilesRef(false);
  editing(() => {
    if (!k.length) {
      F(false);
    }
  }, [k.length]);
  const [z, Y] = addFilesRef(false);
  const Q = A(null);
  b6(() => {
    (Q.current = null);
    Y(false);
  }, [draftKey, editing?.id]);
  const C = kh(k);
  editing(() => {
    for (const j of k) {
      Ni(j);
    }
  }, [k]);
  const R = A(null);

  b6(() => {
    if (R.current) {
      It(R.current);
    }
  }, [p, editing?.id]);

  b6(() => {
    const j = R.current;
    if (!j || typeof ResizeObserver === "undefined") {
      return;
    }
    const fe = new ResizeObserver(() => {
      const ge = j.getBoundingClientRect().width;

      if (Math.abs(ge - ee) >= 1) {
        (ee = ge);
        It(j);
      }
    });
    fe.observe(j);

    return () => fe.disconnect();
  }, [draftKey]);

  const B = A(null);

  const K = (j) => {
    (R.current = j);

    if (textareaRef) {
      (textareaRef.current = j);
    }
  };

  const A = !!editing;
  const U = subscriptionRequired && !A;

  const I = () => U ? (onSubscriptionRequired?.(), true) : false;

  const v = A(A);
  b6(() => {
    v.current = A;
  }, [A]);
  const [q, oe] = addFilesRef("idle");
  const [de, D] = addFilesRef(false);

  const Z = yh(draftKey, {
    onStart: () => {
      D(false);
      oe("starting");
    },
    onRelease: () => D(true),
    onCancel: () => oe("idle"),
  });

  const H = A(draftKey);
  b6(() => {
    if (H.current !== draftKey) {
      (H.current = draftKey);
      oe("idle");
    }
  }, [draftKey]);
  const W = A("");
  const ve = A(false);
  const De = A(null);
  const Ne = A(p);
  const _ = A("");
  const ne = A(Pe()).current;
  const ce = A(false);
  const J = A(draftKey);
  const V = A(new Map());
  const Se = A(0);
  const me = A(null);
  b6(() => {
    Ne.current = p;
  }, [p]);
  const ke = (j) => {
    if (me.current) {
      clearTimeout(me.current);
    }

    if (ie(ne)) {
      ct.saveDraft(draftKey, j);
    }
  };

  editing(() => {
    const j = () => {
      if (!ie(ne)) {
        return;
      }
      const ee = V.current.get(draftKey) ?? draftKey;
      ct.saveDraft(ee, Xe.get(ee) ?? _.current);
    };
    window.addEventListener("pagehide", j);
    document.addEventListener("visibilitychange", j);

    return () => {
      window.removeEventListener("pagehide", j);
      document.removeEventListener("visibilitychange", j);
    };
  }, [draftKey]);

  b6(() => {
    if (!ie(ne)) {
      return;
    }
    const j = J.current;
    if (j !== draftKey && j === promotedDraftKey) {
      const ge = Xe.get(j) ?? _.current;
      V.current.set(j, draftKey);
      (J.current = draftKey);
      Se.current++;
      (ce.current = true);
      Xe.delete(j);
      Xe.set(draftKey, ge);
      (_.current = ge);
      ct.moveDraft(j, draftKey, ge);
      return;
    }

    if (j !== draftKey) {
      me.current && (clearTimeout(me.current), (me.current = null));
      ct.saveDraft(j, Xe.get(j) ?? _.current);
    }

    (J.current = draftKey);
    const ee = ++Se.current;
    ce.current = false;
    const fe = Xe.get(draftKey);
    (_.current = fe ?? "");
    (Ne.current = "");
    E("");

    if (fe !== undefined) {
      if (v.current) {
        (W.current = fe);
      } else {
        E(fe);

        requestAnimationFrame(() => {
          if (R.current) {
            It(R.current);
          }
        });
      }

      return;
    }

    ct.loadDraft(draftKey).then((ge) => {
      if (!ie(ne) || ee !== Se.current || J.current !== draftKey || ce.current) {
        return;
      }
      const Qe = ge ?? "";

      if (!Xe.has(draftKey)) {
        Xe.set(draftKey, Qe);
        (_.current = Qe);

        v.current
          ? (W.current = Qe)
          : (E(Qe),
            requestAnimationFrame(() => {
              if (R.current) {
                It(R.current);
              }
            }));
      }
    });
  }, [draftKey]);

  editing(
    () => () => {
      (Se.current += 1);

      if (me.current) {
        clearTimeout(me.current);
        (me.current = null);
      }

      if (!ie(ne)) {
        return;
      }

      const j = V.current.get(draftKey) ?? draftKey;
      ct.saveDraft(j, Xe.get(j) ?? _.current);
    },
    [draftKey]
  );

  b6(() => {
    const j = editing ? `${draftKey}:${editing.id}` : null;
    if (De.current !== j) {
      (De.current = j);

      if (editing) {
        if (!ve.current) {
          (W.current = Xe.get(draftKey) ?? _.current);
        }

        (ve.current = true);
        E(editing.text);
        const ee = R.current;

        if (ee) {
          ee.focus();
          ee.setSelectionRange(editing.text.length, editing.text.length);
          It(ee);
        }

        return;
      }

      if (ve.current) {
        (ve.current = false);
        E(W.current);
        (W.current = "");

        requestAnimationFrame(() => {
          if (R.current) {
            It(R.current);
          }
        });
      }
    }
  }, [editing, draftKey]);

  b6(() => {
    if (!editing?.removed) {
      return;
    }
    const j = Ne.current;
    const ee = W.current;

    const fe =
      ee && ee !== j
        ? `${j}

${ee}`
        : j;

    (W.current = fe);
    (_.current = fe);
    Xe.set(draftKey, fe);
    ct.saveDraft(draftKey, fe);
    Ae.success("Сообщение удалено. Ваш текст остался в поле ввода");
    onCancelEdit?.();
  }, [editing?.removed, draftKey]);

  const Be = (j) => {
    const ee = Array.from(j);
    const fe = [];
    for (const ge of ee) {
      if (k.length + fe.length >= Kr) {
        Ae.error(`Максимум ${Kr} файлов`);
        break;
      }
      if (ge.size > Gi) {
        Ae.error(`Файл слишком большой: ${ge.name}`);
        continue;
      }
      if (ge.size === 0) {
        Ae.error(`Файл пустой: ${ge.name}`);
        continue;
      }
      fe.push(ge);
    }

    if (fe.length !== 0) {
      $(ge => [...ge, ...fe]);
    }
  };

  const Ge = (j) => {
    $(ee => ee.filter((fe, ge) => ge !== j));
  };

  b6(() => {
    const j = (ee) => {
      if (
        !(
          ee.key !== "Escape" ||
          ee.defaultPrevented ||
          ee.isComposing ||
          q !== "idle" ||
          [
            ...document.querySelectorAll(
              '[data-message-menu], [role="dialog"], aside[aria-label="Информация о чате"][aria-hidden="false"]'
            ),
          ].some(
            ge => !ge.hasAttribute("inert") &&
            ge.getAttribute("aria-hidden") !== "true" &&
            ge.getClientRects().length > 0 &&
            getComputedStyle(ge).visibility !== "hidden"
          )
        )
      ) {
        if (A) {
          onCancelEdit?.();
        } else if (reply) {
          onCancelReply?.();
        } else if (k.length) {
          $([]);
        } else {
          return;
        }
        ee.preventDefault();
      }
    };
    window.addEventListener("keydown", j);

    return () => window.removeEventListener("keydown", j);
  }, [A, reply, k.length, q, onCancelEdit, onCancelReply]);
  const _e = () => {
    if (Q.current || I()) {
      return;
    }
    if (p.length > Gt) {
      Ae.error(`Максимум ${Gt} символов`);
      return;
    }
    const j = zr(p) ? p.trim() : "";
    if (A) {
      if (!j && !editing?.hasAttachments) {
        Ae.error(
          "Сообщение не может быть пустым. Удалите его через меню или отмените редактирование"
        );
        return;
      }
    } else if (!j && k.length === 0) {
      return;
    }
    R.current?.focus({ preventScroll: true });

    if (A) {
      if (j === editing?.text.trim()) {
        onCancelEdit?.();
        return;
      }
      const ee = {};
      (Q.current = ee);
      Y(true);

      (async () => {
        try {
          if ((await onSend(j, [])) !== false && ie(ne) && Q.current === ee) {
            onCancelEdit?.();
          }
        } catch {
          if (ie(ne) &&
            Q.current === ee) {
            Ae.error("Не удалось сохранить сообщение. Попробуйте снова");
          }
        } finally {
          if (ie(ne) && Q.current === ee) {
            (Q.current = null);
            Y(false);
          }
        }
      })();

      return;
    }

    onSend(j, O ? k.map(gh) : k);

    if (!A) {
      if (!ie(ne)) {
        return;
      }
      Xe.set(draftKey, "");
      (_.current = "");
      (ce.current = true);

      if (me.current) {
        clearTimeout(me.current);
        (me.current = null);
      }

      ct.deleteDraft(draftKey);
    }

    E("");
    $([]);

    if (R.current) {
      (R.current.style.height = "");
    }
  };
  editing(() => {
    if (addFilesRef) {
      (addFilesRef.current = (j) => {
        if (!A && q !== "active" && !U) {
          Be(j);
        }
      });
    }
  });

  const Ze = (j) => {
      if (U) {
        j.preventDefault();
        I();
        return;
      }
      const ee = j.clipboardData?.files;
      if (
        !(j.clipboardData?.getData("text/plain") ?? "") &&
        !A &&
        ee &&
        ee.length > 0
      ) {
        j.preventDefault();
        Be(ee);
        return;
      }
    };

  const et = () => {
    if (!I()) {
      B.current?.click();
    }
  };

  const He = (j = 0) => {
    if (!Z.ignoreClick(j) && !I()) {
      D(false);
      oe("starting");
    }
  };

  const Ke = (j) => {
    if (!ie(ne) || I()) {
      return;
    }
    const ee = R.current;
    const fe = ee?.value ?? Ne.current;
    const ge = ee?.selectionStart ?? fe.length;
    const Qe = ee?.selectionEnd ?? ge;
    const rt = `${fe.slice(0, ge)}${j.emoji}${fe.slice(Qe)}`;
    if (rt.length > Gt) {
      Ae.error(`Максимум ${Gt} символов`);
      return;
    }
    if (ee && typeof document.execCommand == "function") {
      ee.focus({ preventScroll: true });
      ee.setSelectionRange(ge, Qe);
      try {
        if (
          document.execCommand("insertText", false, j.emoji) &&
          ee.value === rt
        ) {
          (Ne.current = rt);
          ct({ currentTarget: ee });
          return;
        }
      } catch {}
    }
    (Ne.current = rt);
    E(rt);

    if (!A) {
      (ce.current = true);

      if (!ie(ne)) {
        return;
      }

      (_.current = rt);
      Xe.set(draftKey, rt);
      ke(rt);
    }

    onTyping?.();

    requestAnimationFrame(() => {
      if (!ee) {
        return;
      }
      const lt = ge + j.emoji.length;
      ee.focus();
      ee.setSelectionRange(lt, lt);
      It(ee);
    });
  };

  const je = (j) => {
    const ee = j.currentTarget.files;

    if (ee && ee.length > 0) {
      Be(ee);
    }

    if (B.current) {
      (B.current.value = "");
    }
  };

  const tt = (j) => {
    const ee = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (vh(j, ee)) {
      j.preventDefault();
      _e();
      return;
    }
    if (j.key === "Escape" && A) {
      j.preventDefault();
      j.stopPropagation();
      onCancelEdit?.();
      return;
    }

    if (j.key === "ArrowUp" &&
      !A &&
      onEditLast &&
      p.length === 0 &&
      k.length === 0) {
      j.preventDefault();
      onEditLast();
    }
  };

  const ct = (j) => {
    if (U) {
      return;
    }
    const ee = j.currentTarget;
    const fe = ee.value;
    E(fe);

    if (!A) {
      (ce.current = true);

      if (!ie(ne)) {
        return;
      }

      (_.current = fe);
      Xe.set(draftKey, fe);
      ke(fe);
    }

    It(ee);

    if (ee.value.length > 0) {
      onTyping?.();
    }
  };

  const qe = zr(p);
  const Ye = k.length > 0;
  const Je = Gt - p.length;
  const Rt = Je <= Wf;
  const xe = Je < 0;
  const Nt = A ? qe || (editing?.hasAttachments ?? false) : qe || Ye;
  return onEditLast(Ve, {
    children: [
      q === "active" &&
        N &&
        !A &&
        onEditLast("div", { className: te.voiceReply, children: Xr(N, y, onCancelReply) }),
      q !== "idle" &&
        onEditLast(Hf, {
          stopRequested: de,
          onSendVoice: onSendVoice,
          onTyping: onTyping,
          onActive: () => oe("active"),
          onExit: () => oe("idle"),
        }),
      q !== "active" &&
        onEditLast("div", {
          className: `${te.inputBar} ${te.textInputBar}`,
          children: [
            onEditLast("input", {
              ref: B,
              type: "file",
              multiple: true,
              hidden: true,
              onChange: je,
            }),
            A
              ? onEditLast("span", {
                  className: te.iconButton,
                  style: { visibility: "hidden" },
                  "aria-hidden": "true",
                })
              : onEditLast("button", {
                  type: "button",
                  className: te.iconButton,
                  onClick: et,
                  "aria-label": "Прикрепить",
                  children: onEditLast(kr, { size: 20 }),
                }),
            onEditLast("div", {
              className: te.textareaWrap,
              children: [
                !A &&
                  Ye &&
                  onEditLast(Ve, {
                    children: [
                      onEditLast("div", {
                        className: te.attachPreviewRow,
                        children: k.map((j, ee) => {
                          const fe = C.get(j);
                          const ge = !fe || O;
                          const Qe = cs(j.name);
                          return onEditLast(
                            "div",
                            {
                              className: `${te.attachChip} ${
                                ge ? te.attachDocument : ""
                              }`,
                              children: [
                                fe && !O
                                  ? onEditLast("img", {
                                      src: fe,
                                      alt: "",
                                      className: te.attachThumb,
                                    })
                                  : onEditLast("div", {
                                      className: te.attachFile,
                                      children: [
                                        onEditLast("span", {
                                          className: te.attachFileIcon,
                                          "aria-hidden": "true",
                                          children: onEditLast(kr, { size: 20 }),
                                        }),
                                        onEditLast("div", {
                                          className: te.attachFileBody,
                                          children: [
                                            onEditLast("span", {
                                              className: te.attachFileName,
                                              title: Qe.name,
                                              children: [
                                                onEditLast("bdi", {
                                                  className:
                                                    te.attachFileStem,
                                                  children: Qe.stem,
                                                }),
                                                onEditLast("bdi", {
                                                  dir: "ltr",
                                                  children: Qe.extension,
                                                }),
                                              ],
                                            }),
                                            onEditLast("span", {
                                              className: te.attachFileSize,
                                              children: Kt(j.size),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                onEditLast("button", {
                                  type: "button",
                                  className: te.attachRemove,
                                  onClick: () => Ge(ee),
                                  "aria-label": "Удалить вложение",
                                  children: onEditLast(b8, { size: 12 }),
                                }),
                              ],
                            },
                            `${Uf(j)}_${ee}`
                          );
                        }),
                      }),
                      k.some(j => /^(image|video|audio)\//.test(j.type)) &&
                        onEditLast("label", {
                          className: te.sendAsFiles,
                          children: [
                            onEditLast("input", {
                              type: "checkbox",
                              checked: O,
                              onChange: j => F(j.currentTarget.checked),
                            }),
                            onEditLast("span", {
                              children: [
                                "Отправить как файлы",
                                O &&
                                  onEditLast("small", {
                                    children:
                                      "Без сжатия. Метаданные файлов сохраняются",
                                  }),
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                A && editing
                  ? onEditLast("div", {
                      className: te.replyHeader,
                      children: [
                        onEditLast("div", { className: te.replyAccent }),
                        onEditLast("div", {
                          className: te.replyText,
                          children: [
                            onEditLast("span", {
                              className: te.replyAuthor,
                              children: "Редактирование",
                            }),
                            onEditLast("span", {
                              className: te.replyPreview,
                              children: editing.text || "Пустое сообщение",
                            }),
                          ],
                        }),
                        onEditLast("button", {
                          type: "button",
                          className: te.replyClose,
                          onClick: onCancelEdit,
                          "aria-label": "Отменить редактирование",
                          children: onEditLast(b8, { size: 16 }),
                        }),
                      ],
                    })
                  : N
                  ? Xr(N, y, onCancelReply)
                  : null,
                onEditLast("div", {
                  className: te.textareaShell,
                  children: [
                    U &&
                      onEditLast("button", {
                        type: "button",
                        className: te.subscriptionGate,
                        onClick: I,
                        "aria-label": "Узнать об отправке сообщений",
                      }),
                    onEditLast("textarea", {
                      dir: "auto",
                      spellcheck: false,
                      "aria-label": A
                        ? "Редактировать сообщение"
                        : "Сообщение",
                      ref: K,
                      className: `${te.textarea} ${te.textareaWithEmoji} ${
                        Rt ? te.textareaWithCounter : ""
                      } ym-disable-keys`,
                      placeholder: A
                        ? "Редактировать сообщение..."
                        : "Напишите сообщение...",
                      value: p,
                      rows: 1,
                      "aria-invalid": xe || undefined,
                      "aria-describedby": xe ? x : undefined,
                      readOnly: U || z,
                      "aria-busy": z,
                      inputMode: U ? "none" : undefined,
                      onClick: I,
                      onFocus: (j) => {
                        if (U) {
                          j.currentTarget.blur();
                          I();
                        }
                      },
                      onInput: ct,
                      onKeyDown: tt,
                      onPaste: Ze,
                    }),
                    onEditLast("div", {
                      className: te.emojiControl,
                      children: onEditLast(Si, {
                        containInChat: true,
                        native: true,
                        recentScope: `messenger:${emojiOwnerId ?? "anonymous"}`,
                        onEmojiSelect: Ke,
                        buttonClassName: te.emojiButton,
                        size: 20,
                        interaction: "click",
                        canOpen: () => {
                          if (I()) {
                            return false;
                          }
                          if (!editing) {
                            void itdStickers.refreshStickerStatus();
                          }
                          return true;
                        },
                        secondaryPanel:
                          editing || !canSticker
                            ? undefined
                            : {
                                label: "Стикеры",
                                render: (height, close) => onEditLast(itdStickers.StickerPicker, {
                                  height,
                                  onSelect: (item) => {
                                    if (I()) {
                                      return;
                                    }
                                    void onSend(
                                      ...itdStickers.stickerMessage(item)
                                    );
                                    close();
                                  },
                                }),
                              },
                        mobileAlignToViewportEnd: true,
                      }),
                    }),
                    Rt &&
                      onEditLast("span", {
                        className: `${te.characterCount} ${
                          Je <= 50 ? te.characterCountWarning : ""
                        }`,
                        title: `Осталось символов: ${Je}`,
                        children: Je,
                      }),
                  ],
                }),
                xe &&
                  onEditLast("p", {
                    id: x,
                    className: te.lengthHint,
                    role: "status",
                    children:
                      "Лимит сообщения: 4096 символов. Сократите текст или отправьте его частями.",
                  }),
                A &&
                  !Nt &&
                  onEditLast("p", {
                    className: te.lengthHint,
                    role: "status",
                    children:
                      "Сообщение не может быть пустым. Удалите его через меню или отмените редактирование",
                  }),
              ],
            }),
            A
              ? onEditLast("button", {
                  type: "button",
                  className: `${te.iconButton} ${te.sendButton}`,
                  onClick: _e,
                  disabled: !Nt || z || xe,
                  "aria-label": "Сохранить",
                  children: onEditLast(Un, { size: 20 }),
                })
              : Nt
              ? onEditLast("button", {
                  type: "button",
                  className: `${te.iconButton} ${te.sendButton}`,
                  onClick: _e,
                  "aria-label": "Отправить",
                  disabled: xe,
                  onPointerDown: (j) => {
                    if (document.activeElement === R.current) {
                      j.preventDefault();
                    }
                  },
                  children: onEditLast(Un, { size: 20 }),
                })
              : onEditLast("button", {
                  type: "button",
                  className: te.iconButton,
                  onClick: j => He(j.detail),
                  onPointerDown: (j) => {
                    if (j.button === 0 && j.isPrimary !== false && !I()) {
                      Z.press(j.pointerId);
                    }
                  },
                  style: { touchAction: "none", userSelect: "none" },
                  "aria-label": "Голосовое сообщение",
                  title:
                    "Нажмите для записи или удерживайте и отпустите для прослушивания",
                  children: onEditLast(Ei, { size: 20 }),
                }),
          ],
        }),
    ],
  });
};

function Uf(e) {
  return `${e.name}_${e.size}_${e.lastModified}`;
}
const Vf = "DVcb";
const Gf = "nDmC";
const Xf = "RiQJ";
const Kf = "VZaS";
const Yf = "iXOl";
const Jf = "m4P0";
const Qf = "oaJX";
const Zf = "AFv3";
const em = "bQ52";
const tm = "X8uH";
const nm = "UEPB";
const rm = "RA0c";
const sm = "FTFO";
const im = "qt4q";
const om = "EApK";

const st = {
  sheet: Vf,
  header: Gf,
  closeButton: Xf,
  title: Kf,
  search: Yf,
  list: Jf,
  empty: Qf,
  row: Zf,
  rowSelected: em,
  avatar: tm,
  name: nm,
  checkbox: rm,
  checkboxOn: sm,
  confirm: im,
  hint: om,
};

const am = ({
  chats,
  excludeChatId,
  count,
  onConfirm,
  onCancel,
}) => {
  const [l, i] = d("");
  const [a, h] = d(new Set());
  const [c, u] = d(false);
  const [f, d] = d(false);
  const [m, g] = d([]);
  const [p, E] = d([]);
  const [S, y] = d(false);
  const [P, N] = d(false);
  const [x, k] = d(0);
  const $ = At()?.id;
  const O = A(true);
  h(
    () => () => {
      O.current = false;
    },
    []
  );
  const F = l.trim();
  h(() => {
    if (F.length < 2 || !$) {
      g([]);
      y(false);
      N(false);
      return;
    }
    let C = true;
    const R = Pe();
    g([]);
    y(false);
    N(true);
    const B = setTimeout(() => {
      gs.globalSearch(F.slice(0, 100), 20, 1)
        .then((K) => {
        if (!C || !ie(R)) {
          return;
        }
        const A = new Set();
        const U = [];
        for (const I of K.users) {
          const v = I.userId ?? I.id;

          if (v && v !== $ && v !== tr && !A.has(v)) {
            A.add(v);

            !chats.some(q => q.id === excludeChatId && q.user.id === v) &&
              U.push({
                id: `user:${v}`,
                user: {
                  id: v,
                  name: I.displayName,
                  username: I.username ?? "",
                  ...dn(I.avatar),
                },
              });
          }
        }
        g(U);
      })
        .catch(() => {
        if (C && ie(R)) {
          y(true);
        }
      })
        .finally(() => {
        if (C && ie(R)) {
          N(false);
        }
      });
    }, 300);
    return () => {
      (C = false);
      clearTimeout(B);
    };
  }, [F, $, excludeChatId, x]);

  const z = a6(() => {
      const C = new Map();
      for (const B of [...chats, ...p]) {
        if (B.id !== excludeChatId && !B.user.deleted && !cs_1(B)) {
          C.set(B.id, B);
        }
      }
      for (const B of m) {
        if (![...C.values()].some(K => K.user.id === B.user.id)) {
          C.set(B.id, B);
        }
      }
      const R = new Set(m.map(B => B.user.id));
      return [...C.values()].filter(
        B => !F || Mi(B, F) || R.has(B.user.id)
      );
    }, [chats, p, m, F, excludeChatId]);

  const Y = (C) => {
    if (!a.has(C) && a.size >= 20) {
      Ae.error("Можно выбрать до 20 получателей");
      return;
    }

    if (a.has(C)) {
      E(B => B.filter(K => K.id !== C));
    }

    const R = m.find(B => B.id === C);

    if (R && !a.has(C)) {
      E(B => [...B.filter(K => a.has(K.id)), R]);
    }

    h((B) => {
      const K = new Set(B);

      if (K.has(C)) {
        K.delete(C);
      } else {
        K.add(C);
      }

      return K;
    });
  };

  const Q = async () => {
    if (c || a.size === 0) {
      return;
    }
    const C = Pe();

    const R = () => O.current && ie(C);

    u(true);
    try {
      const B = [];
      const K = [];
      for (const U of a) {
        if (!R()) {
          return;
        }
        if (!U.startsWith("user:")) {
          B.push(U);
          continue;
        }
        try {
          const I = await xt.createDirectChat(U.slice(5));
          if (!R()) {
            return;
          }
          B.push(I.chat_id);

          E(v => v.map(q => q.id === U ? { ...q, id: I.chat_id } : q)
          );
        } catch {
          K.push(U);
        }
      }
      if (!R()) {
        return;
      }
      h(new Set([...B, ...K]));

      if (K.length) {
        d(true);

        Ae.error(
          "Не удалось открыть часть диалогов. Сообщения ещё не отправлены"
        );

        return;
      }

      const A = await onConfirm([...new Set(B)]);
      if (!R()) {
        return;
      }

      if (typeof A == "object" && A) {
        h(new Set(A.failedTargetIds));
        d(true);
      } else if (A === false) {
        d(true);
      }
    } catch {
      if (R()) {
        d(true);
      }
    } finally {
      if (R()) {
        u(false);
      }
    }
  };

  return aB(
    u(xi, {
      title: "Переслать сообщения",
      onClose: onCancel,
      showHeader: false,
      frameless: false,
      className: `${st.sheet} ym-hide-content`,
      children: [
        u("div", {
          className: st.header,
          children: [
            u("button", {
              type: "button",
              className: st.closeButton,
              onClick: onCancel,
              "aria-label": "Закрыть",
              children: u(b8, { size: 18 }),
            }),
            u("span", {
              className: st.title,
              children: [
                "Переслать ",
                count,
                " ",
                cm(count, ["сообщение", "сообщения", "сообщений"]),
              ],
            }),
          ],
        }),
        u("input", {
          type: "text",
          className: `${st.search} ym-disable-keys`,
          placeholder: "Чат или пользователь",
          maxLength: 100,
          value: l,
          onInput: C => i(C.currentTarget.value),
        }),
        u("div", {
          className: st.list,
          children: [
            P &&
              u("p", {
                role: "status",
                className: st.hint,
                children: "Ищем пользователей...",
              }),
            S &&
              u("p", {
                role: "status",
                className: st.hint,
                children: [
                  "Не удалось найти пользователей ",
                  u("button", {
                    type: "button",
                    onClick: () => k(C => C + 1),
                    children: "Повторить",
                  }),
                ],
              }),
            f &&
              u("p", {
                role: "status",
                children:
                  "Не всё отправлено. Выбраны чаты, в которые нужно повторить пересылку",
              }),
            z.length === 0
              ? u("div", {
                  className: st.empty,
                  children: "Ничего не найдено",
                })
              : z.map((C) => {
                  const R = a.has(C.id);
                  return u(
                    "button",
                    {
                      type: "button",
                      "aria-pressed": R,
                      className: `${st.row} ${R ? st.rowSelected : ""}`,
                      disabled: c,
                      onClick: () => Y(C.id),
                      children: [
                        u("div", {
                          className: st.avatar,
                          "aria-hidden": true,
                          children: u(nn, {
                            src: C.user.avatar,
                            emoji: C.user.avatarEmoji,
                            name: C.user.name,
                          }),
                        }),
                        u("span", {
                          className: st.name,
                          children: C.user.name,
                        }),
                        u("span", {
                          className: `${st.checkbox} ${
                            R ? st.checkboxOn : ""
                          }`,
                          children: R && u(Fn, { size: 12 }),
                        }),
                      ],
                    },
                    C.id
                  );
                }),
          ],
        }),
        u("button", {
          type: "button",
          className: st.confirm,
          disabled: c || a.size === 0,
          onClick: Q,
          children: [
            u(ds, { size: 16 }),
            u("span", {
              children: ["Переслать ", a.size > 0 ? `(${a.size})` : ""],
            }),
          ],
        }),
      ],
    }),
    document.body
  );
};

function cm(e, n) {
  const r = e % 10;
  const s = e % 100;

  if (r === 1 && s !== 11) {
    return n[0];
  }

  if (r >= 2 && r <= 4 && (s < 10 || s >= 20)) {
    return n[1];
  }

  return n[2];
}
const lm = "gM4p";
const um = "lifP";
const dm = "vQ40";
const $n = { fab: lm, hidden: um, badge: dm };

const hm = ({ visible, unreadCount, onClick }) => u("button", {
  type: "button",
  className: `${$n.fab} ${visible ? "" : $n.hidden}`,
  onClick: onClick,
  "aria-label": "К последним сообщениям",
  "aria-hidden": !visible,
  tabIndex: visible ? 0 : -1,
  children: [
    u("svg", {
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true",
      children: u("path", {
        d: "M6 9l6 6 6-6",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    }),
    unreadCount > 0 &&
      u("span", { className: $n.badge, children: unreadCount > 99 ? "99+" : unreadCount }),
  ],
});

const gn = 100;
function fm(e) {
  return e.size <= gn ? e : new Set([...e].slice(0, gn));
}
const mm = (
  {
    count,
    deleting,
    confirmOpen,
    setConfirmOpen,
    showDeleteForAll,
    onForward,
    onDelete,
    onCancel,
  }
) => u("div", {
  className: Le.selectionBar,
  "data-chat-topbar": true,
  "aria-busy": deleting || undefined,
  children: [
    u("span", {
      className: Le.selectionLimit,
      role: "status",
      "aria-label": `Выбрано ${count}, максимум ${gn}`,
      children: [count, "/", gn],
    }),
    confirmOpen
      ? u(Ve, {
          children: [
            showDeleteForAll &&
              u("button", {
                type: "button",
                disabled: deleting,
                "aria-label": `Удалить у всех (${count})`,
                className: `${Le.selectionAction} ${Le.selectionActionDanger}`,
                onClick: () => onDelete(true),
                children: [
                  u(bK, { size: 18 }),
                  u("span", { children: "У всех" }),
                ],
              }),
            u("button", {
              type: "button",
              disabled: deleting,
              "aria-label": `Удалить у себя (${count})`,
              className: `${Le.selectionAction} ${Le.selectionActionDanger}`,
              onClick: () => onDelete(false),
              children: [
                u(bK, { size: 18 }),
                u("span", { children: "У себя" }),
              ],
            }),
            u("button", {
              type: "button",
              disabled: deleting,
              className: Le.selectionCancel,
              onClick: () => setConfirmOpen(false),
              "aria-label": "Назад",
              children: [
                u(b8, { size: 20 }),
                u("span", { children: "Назад" }),
              ],
            }),
          ],
        })
      : u(Ve, {
          children: [
            u("button", {
              type: "button",
              disabled: deleting,
              "aria-label": `Переслать (${count})`,
              className: Le.selectionAction,
              onClick: onForward,
              children: [
                u(ds, { size: 18 }),
                u("span", { children: "Переслать" }),
              ],
            }),
            u("button", {
              type: "button",
              disabled: deleting,
              "aria-label": `Удалить (${count})`,
              className: `${Le.selectionAction} ${Le.selectionActionDanger}`,
              onClick: () => {
                if (showDeleteForAll) {
                  setConfirmOpen(true);
                } else {
                  onDelete(false);
                }
              },
              children: [
                u(bK, { size: 18 }),
                u("span", { children: "Удалить" }),
              ],
            }),
            u("button", {
              type: "button",
              disabled: deleting,
              className: Le.selectionCancel,
              onClick: onCancel,
              "aria-label": "Отмена",
              children: [
                u(b8, { size: 20 }),
                u("span", { children: "Отмена" }),
              ],
            }),
          ],
        }),
  ],
});
function pm(e, n) {
  const r = A(null);
  const [s, o] = d(false);
  const l = A(0);

  const i = f => !!f.dataTransfer && Array.from(f.dataTransfer.types).includes("Files");

  const a = (f) => {
    if (i(f)) {
      f.preventDefault();
      e && ((l.current += 1), o(true));
    }
  };

  const h = (f) => {
    if (i(f)) {
      f.preventDefault();
    }
  };

  const c = (f) => {
    if (i(f)) {
      (l.current = Math.max(0, l.current - 1));
      l.current === 0 && o(false);
    }
  };

  const u = (f) => {
    if (!i(f) || (f.preventDefault(), (l.current = 0), o(false), !e)) {
      return;
    }
    const d = f.dataTransfer?.files;

    if (d && d.length > 0) {
      r.current?.(d);
    }
  };

  h(() => {
    (l.current = 0);
    o(false);
  }, [n]);

  return {
    addFilesRef: r,
    isDragOver: s,
    handleDragEnter: a,
    handleDragOver: h,
    handleDragLeave: c,
    handleDrop: u,
  };
}
const gm = 12;
function vm(e, n) {
  const r = A(null);

  b6(() => {
    const s = r.current;
    if (!s) {
      return;
    }
    const o = s.querySelector("[data-chat-topbar]");
    if (!o) {
      s.style.removeProperty("--chat-top-inset");
      return;
    }
    const l = () => {
      const h = o.offsetHeight + gm;
      const c = parseFloat(s.style.getPropertyValue("--chat-top-inset"));
      const u = `${h}px`;
      if (s.style.getPropertyValue("--chat-top-inset") !== u) {
        const f = s.querySelector("[data-message-list]");
        const d = f?.scrollTop ?? 0;
        s.style.setProperty("--chat-top-inset", u);

        if (f && d > 0 && Number.isFinite(c)) {
          (f.scrollTop = d + h - c);
        }
      }
    };
    l();
    let i = 0;
    const a = new ResizeObserver(() => {
      if (!i) {
        (0 = requestAnimationFrame(() => {
          (i = 0);
          l();
        }));
      }
    });
    a.observe(o);

    return () => {
      a.disconnect();
      cancelAnimationFrame(i);
    };
  }, [e, n]);

  return r;
}
function bm(e, n) {
  const [r, s] = d(80);

  b6(() => {
    const o = e.current?.querySelector("[data-chat-composer]");
    if (!o) {
      return;
    }
    let l = 0;

    const i = () => {
        const c = Math.ceil(o.getBoundingClientRect().height);
        if (c > 0) {
          const u = e.current;
          const f = u?.querySelector("[data-message-list]");
          const d = !!f && f.scrollHeight - f.scrollTop - f.clientHeight <= 2;
          u?.style.setProperty("--chat-composer-height", `${c}px`);

          if (f && d) {
            (f.scrollTop = f.scrollHeight);
          }
        }
        return c;
      };

    const a = i();

    if (a > 0) {
      s(a);
    }

    const h = new ResizeObserver(() => {
      const c = i();
      cancelAnimationFrame(l);

      (l = requestAnimationFrame(() => {
        if (c > 0) {
          s(u => u === c ? u : c);
        }
      }));
    });
    h.observe(o);

    return () => {
      h.disconnect();
      cancelAnimationFrame(l);
    };
  }, [e, n]);

  return r;
}
function ym(e, n, r, s) {
  const [o, l] = d(false);
  const i = A(false);
  const a = A(0);
  const h = A(!!e);
  h.current = !!e;

  const c = q((d, m) => {
    const g = d > 40 || m;

    if (g !== i.current) {
      (i.current = g);
      l(g);
    }
  }, []);

  const u = q(
    (d) => {
      (a.current = d);
      c(d, h.current);
      s?.(d <= 40 && !h.current);
    },
    [c, s]
  );

  h(() => {
    c(a.current, !!e);
    s?.(a.current <= 40 && !e);
  }, [e, c, s]);

  h(() => {
    (i.current = false);
    l(false);
  }, [n]);

  const f = q(() => {
    (i.current = false);
    l(false);
    r?.();
  }, [r]);
  return { fabVisible: o, handleDistFromBottom: u, handleFabClick: f };
}
function wm(e) {
  const n = document.createElement("textarea");
  (n.value = e);
  (n.style.position = "fixed");
  (n.style.opacity = "0");
  n.setAttribute("readonly", "");
  document.body.appendChild(n);
  n.select();
  const r = document.execCommand("copy");
  n.remove();
  return r;
}
async function km(e) {
  try {
    let n = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(e);
        (n = true);
      } catch {}
    }

    if (!n) {
      (n = wm(e));
    }

    if (!n) {
      throw new Error("copy command failed");
    }

    Ae.success("Текст скопирован");
  } catch {
    Ae.error("Не удалось скопировать текст");
  }
}
function Cm({
  chatId,
  messages,
  onDeleteMessage,
  onDeleteSelected,
  onForwardSelected,
  onRetryMessage,
}) {
  const i = A(new Set());
  i.current = new Set(messages.filter(A => A.unavailable).map(A => A.id));
  const [a, h] = d(new Set());

  const c = q((A) => {
    h((U) => {
      const I = typeof A == "function" ? A(U) : A;

      const v = [...I].filter(q => !i.current.has(q));

      return fm(v.length === I.size ? I : new Set(v));
    });
  }, []);

  const u = A({ id: chatId });

  if (u.current.id !== chatId) {
    (u.current = { id: chatId });
  }

  const f = A(false);
  const [d, m] = d(false);
  const [g, p] = d(false);
  const E = A(Cr());
  const S = A(false);

  const y = q((A) => {
    if (A && !S.current) {
      (E.current = Cr());
    }

    (S.current = A);
    p(A);
  }, []);

  const [P, N] = d(null);
  const [x, k] = d(null);
  const [$, O] = d(false);
  const F = a.size > 0;

  const z = q(() => c(new Set()), []);

  const Y = async (A) => {
    if (f.current) {
      return;
    }
    const U = Array.from(a);
    if (U.length === 0 || !onDeleteSelected) {
      return;
    }
    const I = u.current;
    (f.current = true);
    m(true);
    try {
      const v = new Set(await onDeleteSelected(U, A));
      if (u.current !== I) {
        return;
      }
      O(false);

      c(q => new Set([...q].filter(oe => !v.has(oe))));
    } catch {
      if (u.current === I) {
        Ae.error("Не удалось удалить сообщения. Попробуйте снова");
      }
    } finally {
      (f.current = false);
      m(false);
    }
  };

  const Q = async (A) => {
    const U = P ?? Array.from(a);
    if (U.length === 0 || A.length === 0) {
      return;
    }
    const I = E.current;
    const v = u.current;
    const q = await onForwardSelected?.(U, A, I);
    return I !== E.current || v !== u.current || !S.current
      ? false
      : q === false || typeof q == "object"
      ? q
      : (y(false), N(null), P === null && z(), true);
  };

  const C = () => {
    y(false);
    N(null);
  };

  const R = q(
    (A, U) => {
      if (!(U.unavailable && A !== "delete-me")) {
        if (A === "cancel") {
          bA.getState().cancelUpload(U.id);
          return;
        }
        if (!(
          (U.sendStatus === "sending" || U.sendStatus === "failed") &&
          !["copy", "retry"].includes(A)
        )) {
          if (A === "edit") {
            if (!Hn(U)) {
              return;
            }
            k(U);
          } else {
            switch (A) {
            case "forward":
              N([U.id]);
              y(true);
              break;
            case "delete-me":
              onDeleteMessage?.(U.id, false);
              break;
            case "delete-all":
              onDeleteMessage?.(U.id, true);
              break;
            case "retry":
              onRetryMessage?.(U.id);
              break;
            }
          }
        }
      }
    },
    [onDeleteMessage, onRetryMessage]
  );

  const B = q(() => k(null), []);

  const K = q(() => {
    for (let A = messages.length - 1; A >= 0; A--) {
      const U = messages[A];
      if (
        U.isOutgoing &&
        Hn(U) &&
        !(U.sendStatus === "sending" || U.sendStatus === "failed") &&
        U.text?.trim()
      ) {
        k(U);
        return;
      }
    }
  }, [messages]);

  h(() => {
    c(new Set());
    k(null);
    N(null);
    y(false);
    O(false);
  }, [chatId]);

  h(() => {
    if (chatId) {
      return Xn(chatId, (A) => {
        if (!A || A.type === "message_edited") {
          return;
        }
        const U = A.type === "history_cleared" || A.type === "chat_deleted";
        const I = new Set(A.message_ids ?? (A.message_id ? [A.message_id] : []));

        if (U || I.size) {
          c((v) => {
              const q = new Set([...v].filter(oe => !U && !I.has(oe)));
              return q.size === v.size ? v : q;
            });

          N(v => v?.filter(q => !U && !I.has(q)) ?? null);

          k(v => v && (U || I.has(v.id)) ? { ...v, removedDuringEdit: true } : v
          );
        }
      });
    }
  }, [chatId]);

  h(() => {
    if (a.size === 0 && $) {
      O(false);
    }
  }, [a.size, $]);

  h(() => {
    if (!F) {
      return;
    }
    const A = (U) => {
      if (U.key === "Escape") {
        z();
      }
    };
    window.addEventListener("keydown", A);

    return () => window.removeEventListener("keydown", A);
  }, [F, z]);

  return {
    selectedIds: a,
    setSelectedIds: c,
    isSelecting: F,
    clearSelection: z,
    forwardPickerOpen: g,
    setForwardPickerOpen: y,
    forwardOverrideIds: P,
    editingMessage: x,
    setEditingMessage: k,
    bulkDeleteConfirmOpen: $,
    deleting: d,
    setBulkDeleteConfirmOpen: O,
    handleBulkDelete: Y,
    handleForwardConfirm: Q,
    closeForwardPicker: C,
    handleMessageAction: R,
    handleCancelEdit: B,
    handleEditLast: K,
  };
}
let Et = null;
tn(() => {
  Et = null;
});
function Nm(e, n) {
  (Et = null);

  if (!(!e.ownerId || !e.peerId || !e.chatId || !ie(n))) {
    (Et = { ...e, session: n });
  }
}
function Sm(e) {
  const n = Et;
  (Et = null);

  return !!n &&
    ie(n.session) &&
    n.ownerId === e.ownerId &&
    n.peerId === e.peerId &&
    n.chatId === e.chatId;
}
function An(e, n) {
  if (Et &&
    ((e && Et.ownerId !== e) ||
      n !== `/chats/${Et.chatId}` ||
      !ie(Et.session))) {
    (Et = null);
  }
}
const Ws = "itd-recipient-warning-dismissed";

const vn = e => /^[0-9a-f-]{36}$/i.test(e);

function qs() {
  try {
    const e = JSON.parse(fn.getItem(Ws) ?? "[]");
    return Array.isArray(e)
      ? e.filter(n => typeof n == "string" && n.length === 73).slice(-100)
      : [];
  } catch {
    return [];
  }
}
function Em(e, n) {
  return (
    vn(e) && vn(n) && qs().includes(`${e.toLowerCase()}:${n.toLowerCase()}`)
  );
}
function Mm(e, n) {
  if (!vn(e) || !vn(n)) {
    return;
  }
  const r = `${e.toLowerCase()}:${n.toLowerCase()}`;
  fn.setItem(
    Ws,
    JSON.stringify([...qs().filter(s => s !== r), r].slice(-100))
  );
}
const Yr = "itd-subscription-notice-shown";

const Jr = e => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(e);

function xm(e, n) {
  if (!Jr(e) || !Jr(n) || e === n) {
    return false;
  }
  const r = `${e.toLowerCase()}:${n.toLowerCase()}`;
  let s = [];
  try {
    const o = JSON.parse(fn.getItem(Yr) ?? "[]");

    if (Array.isArray(o)) {
      (s = o
          .filter(l => typeof l == "string" && l.length === 73)
          .slice(-2000/* -2e3 */));
    }
  } catch {}
  return s.includes(r)
    ? false
    : (fn.setItem(Yr, JSON.stringify([...s, r].slice(-2000/* -2e3 */))), true);
}
function Rm(e, n = 80) {
  return e.length > n ? `${e.slice(0, n - 1)}…` : e;
}

const Tm = ({
    chat,
    messages,
    composerKey,
    onSend,
    onRecipientWarningDismissed,
    recipientWarningHandoffChatId,
    onSendVoice,
    onTyping,
    onBack,
    replyingTo,
    onReply,
    onCancelReply,
    textareaRef,
    hasMore,
    isLoadingMore,
    olderLoadError,
    onLoadMore,
    onDeleteMessage,
    onDeleteSelected,
    onEditMessage,
    onForwardSelected,
    onRetryMessage,
    availableChats,
    onMessageVisible,
    participants,
    scrollIntent,
    onReplyClick,
    hasNewer,
    isLoadingNewer,
    onLoadNewer,
    onScrollToBottomClick,
    onLiveBottomChange,
    blockNotice,
    onUnblock,
    unblocking,
    messagesReady,
    firstUnreadId,
    loadError,
    chatRequested,
    chatLoading,
    onRetryLoad,
  }) => {
  const Z = cs_1(chat);
  const H = At();
  const paSt = itdStickers.useStickerAvailability(chat && !Z ? H?.id : undefined);
  const [W, ve] = textareaRef({ chatId: "", query: "" });

  const De = loadError(
    (ue) => {
      const we = chat?.id ?? "";
      ve(Oe => Oe.chatId === we && Oe.query === ue ? Oe : { chatId: we, query: ue }
      );
    },
    [chat?.id]
  );

  const [Ne, _] = textareaRef(null);
  const [ne, ce] = textareaRef(null);
  const J = onUnblock(null);
  const V = onUnblock(undefined);
  const Se = onUnblock(false);

  const me = chat
    ? `${H?.id}:${chat.isGroup ? `group:${chat.id}` : `dm:${chat.user.id}`}`
    : undefined;

  const ke = `${H?.id}:${H?.subscription?.isActive}:${me}`;
  const Be = onUnblock(ke);
  b6(
    () => {
      (Be.current = ke);

      return () => {
        Be.current = "";
      };
    },
    [ke]
  );
  const Ge = chat?.isGroup;
  const _e = chat?.user.id;

  const {
    selectedIds,
    setSelectedIds,
    isSelecting,
    clearSelection,
    forwardPickerOpen,
    setForwardPickerOpen,
    forwardOverrideIds,
    editingMessage,
    bulkDeleteConfirmOpen,
    deleting,
    setBulkDeleteConfirmOpen,
    handleBulkDelete,
    handleForwardConfirm,
    closeForwardPicker,
    handleMessageAction,
    handleCancelEdit,
    handleEditLast,
  } = Cm({
    chatId: chat?.id,
    messages: messages,
    onDeleteMessage: (ue, we) => {
      if ((!Z || !we)) {
        onDeleteMessage?.(ue, we);
      }
    },
    onDeleteSelected: (ue, we) => (!Z || !we) && onDeleteSelected ? onDeleteSelected(ue, we) : Promise.resolve([]),
    onForwardSelected: onForwardSelected,
    onRetryMessage: Z ? undefined : onRetryMessage,
  });

  const Qe = !Z && !chat?.isGroup;

  const rt = (ue, we) => {
    if (!Z || !["reply", "edit", "retry", "delete-all"].includes(ue)) {
      handleMessageAction(ue, we);
    }
  };

  const lt =
    !!chat &&
    !Z &&
    !chat.isGroup &&
    chat.user.id !== H?.id &&
    H?.subscription?.isActive === false;

  const zt = () => {
    _("access-info");
  };

  onBack(
    () => {
      Nr(({ code }) => {
        if (code === "nuksta_required") {
          _("access-info");

          Se.current ||
            ((Se.current = true),
            yt
              .getState()
              .fetchProfile()
              .catch(() => {}));
        }
      });

      return () => Nr(null);
    },
    []
  );

  b6(() => {
    if (V.current !== me) {
      (V.current = me);
      (J.current = null);
      ce(null);
      _(null);
    }

    if (chat?.id &&
      chat.id === recipientWarningHandoffChatId &&
      !chat.isGroup &&
      H?.id &&
      Sm({ ownerId: H.id, peerId: chat.user.id, chatId: chat.id })) {
      (J.current = me ?? null);
      ce(me ?? null);
    }
  }, [me, chat?.id, chat?.isGroup, chat?.user.id, H?.id, recipientWarningHandoffChatId]);

  const _t = () => {
    (J.current = me ?? null);
    ce(me ?? null);

    if (H?.id && chat) {
      Mm(H.id, chat.user.id);
      onRecipientWarningDismissed?.(H.id, chat.user.id);
    }
  };

  const ht = () => {
    if (!chat?.id ||
    chat.isGroup ||
    Z ||
    chat.user.deleted ||
    chat.user.id === H?.id ||
    H?.subscription?.isActive !== true) {
      return;
    }
    const ue = ke;
    const we = chat.user.id;
    kt.getProfileByUsername(we, { force: true, silent: true })
      .then((Oe) => {
      if (Be.current === ue && Oe.hasNuksta === false) {
        _(Me => Me ?? "recipient-warning");
      }
    })
      .catch(() => {});
  };

  onBack(() => {
    if (lt && H?.id && _e && !chat?.user.deleted && !chat?.isRequest) {
      if (Ne === null && xm(H.id, _e)) {
        _("access-info");
      }
    }
  }, [lt, H?.id, _e, chat?.user.deleted, chat?.isRequest, Ne]);

  onBack(() => {
    if (!me ||
    !_e ||
    Z ||
    chat?.user.deleted ||
    chat?.isRequest ||
    Ge ||
    _e === H?.id ||
    H?.subscription?.isActive !== true ||
    (H.id && Em(H.id, _e)) ||
    ne === me ||
    J.current === me) {
      return;
    }
    const ue = ke;
    let we = false;

    kt
      .getProfileByUsername(_e, { force: true, silent: true })
      .then((Oe) => {
      if (!we) {
        if (Be.current === ue &&
            J.current !== me &&
            Oe.hasNuksta === false) {
          _(Me => Me ?? "recipient-warning");
        }
      }
    })
      .catch(() => {});

    return () => {
      we = true;
    };
  }, [
    me,
    Ge,
    _e,
    H?.id,
    H?.subscription?.isActive,
    ne,
    ke,
    Z,
    chat?.user.deleted,
    chat?.isRequest,
  ]);

  const Ft =
      !!chat &&
      !chat.isRequest &&
      !chat.user.deleted &&
      !Z &&
      !(blockNotice && !chat.isGroup) &&
      !editingMessage &&
      !lt;

  const {
    addFilesRef,
    isDragOver,
    handleDragEnter,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  } = pm(Ft, chat?.id);

  const {
    fabVisible,
    handleDistFromBottom,
    handleFabClick,
  } = ym(hasNewer, chat?.id, onScrollToBottomClick, onLiveBottomChange);

  const M = vm(isSelecting, chat?.id);
  const ae = bm(M, chat?.id);
  if (!chat) {
    return onReply("div", {
      className: `${Le.window} ${Le.empty} ${chatRequested ? "" : Le.hiddenOnMobile}`,
      children: [
        !chatRequested &&
          onReply("img", {
            className: Le.emptyArtwork,
            src: "/assets/messenger/artwork/choose-chat.webp",
            alt: "",
            width: 640,
            height: 640,
          }),
        onReply("p", {
          className: Le.emptyTitle,
          role: chatRequested ? "status" : undefined,
          children: chatRequested
            ? chatLoading
              ? "Загрузка чата"
              : "Чат недоступен"
            : "Выберите чат",
        }),
        onReply("p", {
          className: Le.emptyText,
          children: chatRequested
            ? chatLoading
              ? "Подождите немного"
              : "Вернитесь к списку или откройте другой чат"
            : "Откройте один из диалогов слева, чтобы начать общение.",
        }),
        chatRequested &&
          onReply("div", {
            className: Le.emptyActions,
            children: [
              !chatLoading && loadError && onRetryLoad && onReply(Lt, { onClick: onRetryLoad, children: "Повторить" }),
              onReply(Lt, {
                variant: "secondary",
                onClick: onBack,
                children: "К списку чатов",
              }),
            ],
          }),
      ],
    });
  }

  const le = replyingTo
      ? {
          author: replyingTo.isOutgoing ? "Вы" : participants?.[replyingTo.authorId] ?? chat.user.name,
          chatId: replyingTo.chatId,
          attachment: replyingTo.attachments?.find(ue => ue.type === "image"),
          text: Rm(Ri(es(replyingTo.text, replyingTo.entities), replyingTo.attachments)),
        }
      : null;

  const Ee =
    selectedIds.size > 0 &&
    messages.filter(ue => selectedIds.has(ue.id)).every(ue => ue.isOutgoing);

  const Fe = !Z && (Qe || Ee);
  return onReply("div", {
    ref: M,
    className: `${Le.window} ${Le.activeOnMobile}`,
    onDragEnter: handleDragEnter,
    onDragOver: handleDragOver,
    onDragLeave: handleDragLeave,
    onDrop: handleDrop,
    children: [
      isSelecting
        ? onReply(mm, {
            count: selectedIds.size,
            deleting: deleting,
            confirmOpen: bulkDeleteConfirmOpen,
            setConfirmOpen: setBulkDeleteConfirmOpen,
            showDeleteForAll: Fe,
            onForward: () => setForwardPickerOpen(true),
            onDelete: handleBulkDelete,
            onCancel: clearSelection,
          })
        : onReply(iu, {
            user: chat.user,
            chatId: chat.id,
            isGroup: chat.isGroup,
            onBack: onBack,
            onSearchQuery: De,
          }),
      onReply(
        itdStickers.StickerPackHost,
        {
          chatId: chat.id,
          onSend:
            Ft && !isSelecting && chat.id && H?.id
              ? (item) => {
                  onSend(...itdStickers.stickerMessage(item));
                  ht();
                }
              : undefined,
          children: onReply(
            ph,
            {
              authorName: chat?.isGroup ? undefined : chat?.user.name,
              searchQuery: W.chatId === chat.id ? W.query : "",
              messages: messages,
              onReply: Z ? undefined : onReply,
              onAction: rt,
              readOnly: Z,
              canDeleteForAllOthers: Qe,
              hasMore: hasMore,
              isLoadingMore: isLoadingMore,
              onLoadMore: onLoadMore,
              selectedIds: selectedIds,
              setSelectedIds: setSelectedIds,
              onMessageVisible: chat.isRequest ? undefined : onMessageVisible,
              scrollIntent: scrollIntent,
              hasNewer: hasNewer,
              isLoadingNewer: isLoadingNewer,
              onLoadNewer: onLoadNewer,
              onDistanceFromBottomChange: handleDistFromBottom,
              onReplyClick: onReplyClick,
              messagesReady: messagesReady,
              loadError: loadError,
              firstUnreadId: firstUnreadId,
              emptyMessage: lt ? "Пока здесь нет сообщений" : undefined,
              bottomSpacer: ae + 8,
            },
            composerKey ?? chat.id
          ),
        },
        composerKey ?? chat.id
      ),
      onScrollToBottomClick &&
        onReply(hm, { visible: fabVisible, unreadCount: chat.unreadCount ?? 0, onClick: handleFabClick }),
      loadError &&
        onReply("div", {
          className: Le.historyError,
          role: "alert",
          children: [
            onReply("p", { children: "Не удалось загрузить переписку" }),
            onReply("button", {
              type: "button",
              onClick: onRetryLoad,
              children: "Повторить",
            }),
          ],
        }),
      olderLoadError &&
        onReply("div", {
          className: `${Le.historyError} ${Le.olderHistoryError}`,
          role: "alert",
          children: [
            onReply("p", { children: "Не удалось загрузить старые сообщения" }),
            onReply("button", {
              type: "button",
              disabled: isLoadingMore,
              onClick: onLoadMore,
              children: "Повторить загрузку истории",
            }),
          ],
        }),
      onReply("div", {
        "data-chat-composer": true,
        className: Le.composer,
        children: Z
          ? onReply("div", {
              className: Le.systemNotice,
              children:
                "Системные уведомления ИТД. Ответить в этот чат нельзя.",
            })
          : chat.user.deleted || blockNotice === "deleted"
          ? onReply("div", {
              className: Le.blockNotice,
              role: "status",
              children: "Аккаунт удалён",
            })
          : blockNotice && !chat.isGroup
          ? onReply("div", {
              className: Le.blockNotice,
              role: "status",
              children: [
                blockNotice === "me"
                  ? "Вы заблокировали этого пользователя"
                  : blockNotice === "privacy"
                  ? "Пользователь ограничил круг тех, кто может ему писать"
                  : "Пользователь ограничил вам отправку сообщений",
                blockNotice === "me" &&
                  onUnblock &&
                  onReply(Lt, {
                    variant: "ghost",
                    size: "sm",
                    loading: unblocking,
                    onClick: onUnblock,
                    children: "Разблокировать",
                  }),
              ],
            })
          : chat.isRequest
          ? onReply(Nl, {
              chatId: chat.id,
              peer: chat.user.id,
              onBlocked: () => window.dispatchEvent(
                new CustomEvent("itd:message-access-changed", {
                  detail: chat.user.id,
                })
              ),
            })
          : lt && !editingMessage
          ? onReply("div", {
              className: Le.blockNotice,
              role: "status",
              children: [
                "Отправка сообщений доступна с ИТД НУКСТА",
                onReply(Lt, {
                  variant: "ghost",
                  size: "sm",
                  onClick: zt,
                  children: "Оформить подписку",
                }),
              ],
            })
          : onReply(
              qf,
              {
                emojiOwnerId: H?.id,
                draftKey: chat.id || composerKey || "",
                promotedDraftKey:
                  chat.id && composerKey?.startsWith("draft:") ? composerKey : undefined,
                onSend: (ue, we, Oe) => {
                  if (editingMessage) {
                    const Me = ue.trim();
                    const Ot = (editingMessage.attachments?.length ?? 0) > 0;
                    return Me.length === 0 && !Ot ? undefined : onEditMessage?.(editingMessage.id, Me);
                  }
                  onSend(ue, we, Oe);
                  ht();
                },
                onSendVoice: onSendVoice
                  ? (ue, we, Oe) => {
                  onSendVoice(ue, we, Oe);
                  ht();
                }
                  : undefined,
                onTyping: onTyping,
                reply: editingMessage ? null : le,
                onCancelReply: onCancelReply,
                editing: editingMessage
                  ? {
                      id: editingMessage.id,
                      removed: editingMessage.removedDuringEdit,
                      text: editingMessage.text ?? "",
                      hasAttachments: (editingMessage.attachments?.length ?? 0) > 0,
                    }
                  : null,
                onCancelEdit: handleCancelEdit,
                onEditLast: handleEditLast,
                textareaRef: textareaRef,
                addFilesRef: addFilesRef,
                subscriptionRequired: lt,
                onSubscriptionRequired: zt,
              },
              `message-input:${composerKey ?? chat.id}`
            ),
      }),
      !Z &&
        Ne === "access-info" &&
        onReply(Ti, {
          onDismiss: () => _(null),
          onSubscribe: () => _("self-purchase"),
        }),
      !Z &&
        Ne === "self-purchase" &&
        onReply(Zt, {
          fallback: null,
          children: onReply(hs, { isOpen: true, onClose: () => _(null) }),
        }),
      !Z &&
        Ne === "recipient-warning" &&
        onReply($i, {
          displayName: chat.user.name,
          onDismiss: () => {
            _t();
            _(null);
          },
          onGift: () => {
            _t();
            _("gift-purchase");
          },
        }),
      !Z &&
        Ne === "gift-purchase" &&
        onReply(Zt, {
          fallback: null,
          children: onReply(fs, {
            isOpen: true,
            recipient: {
              id: chat.user.id,
              name: chat.user.name,
              username:
                chat.user.username !== chat.user.id ? chat.user.username : undefined,
              avatar: chat.user.avatar ?? null,
            },
            onClose: () => _(null),
            onSucceeded: () => {
              _t();
              _(null);
              kt.invalidateProfileCache(chat.user.id);

              if (chat.user.username) {
                kt.invalidateProfileCache(chat.user.username);
              }

              kt
                .getProfileByUsername(chat.user.id, { force: true })
                .catch(() => {});
            },
          }),
        }),
      forwardPickerOpen &&
        availableChats &&
        onReply(am, {
          chats: availableChats,
          excludeChatId: chat.id,
          count: forwardOverrideIds?.length ?? selectedIds.size,
          onConfirm: handleForwardConfirm,
          onCancel: closeForwardPicker,
        }),
      isDragOver &&
        Ft &&
        onReply("div", {
          className: Le.dropOverlay,
          "aria-hidden": "true",
          children: onReply("div", {
            className: Le.dropOverlayBox,
            children: "Отпустите, чтобы прикрепить файлы",
          }),
        }),
    ],
  });
};

const Qr = ({ att, dataAttr }) => {
  const r = bA(a => a.activeChatId);

  const { src } = Jn(r, att.id || undefined, att.thumbUrl ?? att.url);

  const o = a6(() => bG(att.thumbhash), [att.thumbhash]);

  const [l, i] = d(false);

  h(() => {
    i(false);
  }, [src]);

  return !src || l
    ? u("div", {
        style: {
          width: "100%",
          height: "100%",
          display: "block",
          ...(o
            ? { backgroundImage: `url(${o})`, backgroundSize: "100% 100%" }
            : {}),
        },
        ...(dataAttr ? { "data-chatinfo-image": true } : {}),
      })
    : u("img", {
        src: src,
        alt: "",
        loading: "lazy",
        onError: () => i(true),
        style: o
          ? { backgroundImage: `url(${o})`, backgroundSize: "100% 100%" }
          : undefined,
        ...(dataAttr ? { "data-chatinfo-image": true } : {}),
      });
};

const $m = "od5Z";
const Am = "CtOq";
const Im = "vMVR";
const Lm = "TGuI";
const Pm = "V83Y";
const Dm = "xXr1";
const Bm = "tamz";
const _m = "kqja";
const Fm = "VhLN";
const Om = "fsEd";
const jm = "qKtj";
const zm = "kZkY";
const Hm = "mcSi";
const Wm = "W6te";
const qm = "AwWW";
const Um = "ukHI";
const Vm = "GRge";
const Gm = "JxmY";
const Xm = "E2NU";
const Km = "SFuR";
const Ym = "emce";
const Jm = "wspl";
const Qm = "xG0f";
const Zm = "MAXC";
const ep = "CFpD";
const tp = "ORrt";
const np = "dMCQ";
const rp = "cEas";
const sp = "PvCO";
const ip = "b1vQ";
const op = "zWoc";
const ap = "OAmU";
const cp = "FJkc";

const ye = {
  panel: $m,
  panelOpen: Am,
  inner: Im,
  header: Lm,
  title: Pm,
  close: Dm,
  profileHeader: Bm,
  profileAvatar: _m,
  profileAvatarFallback: Fm,
  profileOnlineDot: Om,
  profileNameRow: jm,
  profileName: zm,
  profileUsername: Hm,
  profileStatus: Wm,
  profileStatusOnline: qm,
  tabs: Um,
  tab: Vm,
  tabActive: Gm,
  content: Xm,
  list: Km,
  mediaGrid: Ym,
  mediaCell: Jm,
  playOverlay: Qm,
  empty: Zm,
  mediaCellWrap: ep,
  showInChat: tp,
  listRow: np,
  showInChatRow: rp,
  listRowBody: sp,
  loadMore: ip,
  profileLink: op,
  chatActionsTrigger: ap,
  chatActionsMenu: cp,
};

const Us = ({ size = 15 }) => u("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  "aria-hidden": "true",
  children: [
    u("path", {
      d: "M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.4-.7L4 21l1.7-4.1a8.5 8.5 0 1 1 15.3-5.4z",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinejoin: "round",
    }),
    u("path", {
      d: "M9 11.5h5.5M12 8.8l2.7 2.7-2.7 2.7",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  ],
});

const lp = ({ thumbhash }) => {
  const n = a6(() => bG(thumbhash), [thumbhash]);
  return u("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "block",
      ...(n
        ? { backgroundImage: `url(${n})`, backgroundSize: "100% 100%" }
        : {}),
    },
  });
};

function up({ items, onShowInChat, scrollRoot }) {
  const s = Kn(c => c.open);

  const o = as(c => c.open);

  const l = A(Bt()).current;
  const i = A(null);

  const a = items.filter(c => c.att.type === "image");

  const h = (c, u) => {
    if (!Ce(l)) {
      return;
    }
    const f = Mt(u);
    const d = Math.max(0, a.indexOf(c));

    const m = (p) => {
      if (!Ce(l) ||
      matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return null;
      }
      const E = i.current;
      if (!E) {
        return null;
      }
      const S = E.querySelectorAll("[data-chatinfo-image]")[p];
      return S
        ? (S.scrollIntoView({ behavior: "instant", block: "nearest" }),
          Mt(S, scrollRoot.current))
        : null;
    };

    const g = bA.getState().activeChatId;
    s(
      Yn(
        g,
        a.map(p => ({
          id: p.key,
          sourceMessageId: p.messageId,
          name: p.att.name,
          fileId: p.att.id || undefined,
          url: p.att.url,
          thumbUrl: p.att.thumbUrl,
          thumbhash: p.att.thumbhash,
          width: p.att.width,
          height: p.att.height
        }))
      ),
      d,
      f,
      m,
      { zoomable: true }
    );
  };

  return u("div", {
    className: ye.mediaGrid,
    ref: i,
    children: items.map(c => u(
      "div",
      {
        "data-chatinfo-message": c.messageId,
        className: ye.mediaCellWrap,
        children: [
          c.att.type === "image"
            ? u("button", {
                type: "button",
                "aria-label": "Открыть изображение",
                className: ye.mediaCell,
                onClick: (u) => {
                  if (!Ce(l)) {
                    return;
                  }
                  const f = u.currentTarget.querySelector("img");
                  h(c, f ?? u.currentTarget);
                },
                children: u(Qr, { att: c.att, dataAttr: true }),
              })
            : u("button", {
                type: "button",
                "aria-label": "Открыть видео",
                className: ye.mediaCell,
                onClick: (u) => {
                  if (!Ce(l)) {
                    return;
                  }
                  const f = c.att;
                  const d = u.currentTarget;
                  const m = Mt(d, scrollRoot.current);

                  const g =
                    Ai(f.id || undefined, f.thumbUrl ?? "") ?? bG(f.thumbhash);

                  const p = bA.getState().activeChatId;
                  Ct(p, f.id, f.url)
                    .then((E) => {
                    if (Ce(l)) {
                      o({
                        source: p
                          ? { chatId: p, messageId: c.messageId }
                          : undefined,
                        url: E,
                        resolveUrl: async () => Ce(l) ? Ct(p, f.id, E) : null,
                        width: f.width,
                        height: f.height,
                        poster: g,
                        sourceRect: m,
                        resolveCloseRect: () => Ce(l) ? Mt(d, scrollRoot.current) : null,
                      });
                    }
                  })
                    .catch(() => {});
                },
                children: [
                  c.att.thumbUrl
                    ? u(Qr, { att: c.att })
                    : u(lp, { thumbhash: c.att.thumbhash }),
                  u("span", {
                    className: ye.playOverlay,
                    children: u(en, {}),
                  }),
                ],
              }),
          u("button", {
            type: "button",
            className: ye.showInChat,
            title: "Показать в чате",
            "aria-label": "Показать в чате",
            onClick: () => onShowInChat(c.messageId),
            children: u(Us, { size: 13 }),
          }),
        ],
      },
      c.key
    )
    ),
  });
}

const dp = Zn(() => er(
  () => import("./adc79afafc13dac21fc.js"),
  __vite__mapDeps([4, 1, 2, 5])
).then(e => ({
  default: e.ConfirmModal
}))
  );

const hp = Zn(() => er(
  () => import("./a80e192bc1d4f534241.js"),
  __vite__mapDeps([6, 1, 2, 7, 8])
).then(e => ({
  default: e.ReportModal
}))
);

function fp({ chat, profile }) {
  const r = At()?.id;
  const [s, o] = d(null);
  const [l, i] = d(false);
  const [a, h] = d(null);
  const [c, u] = d(false);
  const [f, d] = d(null);
  const m = A(null);
  const g = A(null);
  const p = A(true);
  h(
    () => () => {
      p.current = false;
    },
    []
  );

  const E = q(() => {
    d(null);
    m.current?.focus({ preventScroll: true });
  }, []);

  const {
    closing,
    requestClose,
    cancelClose,
  } = or({ open: !!f, onClosed: E });

  const N = ir({ open: !!f, interactive: !closing, point: f, menuRef: g, onClose: requestClose });

  h(() => {
    if (N?.visible &&
      !closing) {
      g.current
        ?.querySelector("button:not(:disabled)")
        ?.focus({ preventScroll: true });
    }
  }, [N?.visible, closing]);

  if (!chat) {
    return null;
  }

  const x = chat.other_user_id;

  const k =
    chat.chat_type === 0 &&
    !!x &&
    x !== r &&
    !ms(chat) &&
    !chat.other_user_deleted &&
    !profile?.isDeleted;

  const $ = a ?? profile?.interaction?.isBlocking ?? false;
  const O = Pe();

  const F = () => {
    const B = bA.getState();
    return (p.current &&
    ie(O) && (chat.chat_id ? B.activeChatId === chat.chat_id : !B.activeChatId && B.draftUser?.id === x));
  };

  const z = () => {
    const B = m.current?.getBoundingClientRect();

    if (B) {
      cancelClose();
      d({ x: B.right, y: B.bottom + 6 });
      u(false);

      k &&
        x &&
        kt
          .getProfileByUsername(x, { force: true, silent: true })
          .then((K) => {
          if (F()) {
            u(
              K.hasNuksta === false &&
                K.subscription?.isActive !== true &&
                !K.isDeleted
            );
          }
        })
          .catch(() => {});
    }
  };

  const Y = (B) => {
    d(null);

    if (F()) {
      B();
    }
  };

  const Q = async () => {
    if (!(l || !F())) {
      i(true);
      try {
        await bA.getState().toggleMuted(chat.chat_id);
      } finally {
        if (F()) {
          i(false);
        }
      }
    }
  };

  const C = async () => {
    if (!(!x || !F())) {
      try {
        if ($) {
          await hn.unblockUser(x);
        } else {
          await hn.blockUser(x);
        }

        if (F()) {
          h(!$);

          window.dispatchEvent(
            new CustomEvent("itd:message-access-changed", { detail: x })
          );
        }
      } catch (B) {
        if (F()) {
          Ae.error("Не удалось изменить блокировку");
        }

        throw B;
      }
    }
  };

  const R = (B, K, A = false) => u("button", {
    role: "menuitem",
    type: "button",
    className: be.item,
    disabled: A,
    onClick: () => Y(K),
    children: B,
  });

  return u(Ve, {
    children: [
      u("button", {
        ref: m,
        type: "button",
        className: ye.chatActionsTrigger,
        "aria-label": "Действия с чатом",
        "aria-haspopup": "menu",
        "aria-expanded": !!f && !closing,
        onClick: z,
        children: u("svg", {
          width: "20",
          height: "20",
          viewBox: "0 0 24 24",
          fill: "currentColor",
          "aria-hidden": "true",
          children: [
            u("circle", { cx: "5", cy: "12", r: "2" }),
            u("circle", { cx: "12", cy: "12", r: "2" }),
            u("circle", { cx: "19", cy: "12", r: "2" }),
          ],
        }),
      }),
      f &&
        N &&
        aB(
          u("div", {
            ref: g,
            role: "menu",
            "aria-label": "Действия с чатом",
            "aria-hidden": closing || !N.visible,
            inert: closing || !N.visible,
            className: `${be.menu} ${
              closing ? be.menuOut : N.visible ? be.menuIn : ""
            } ${ye.chatActionsMenu}`,
            style: {
              position: "fixed",
              top: N.top,
              left: N.left,
              maxHeight: N.maxHeight,
              visibility: N.visible ? "visible" : "hidden",
              transformOrigin: N.origin,
              zIndex: 1000/* 1e3 */,
            },
            onKeyDown: (B) => {
              if (!["ArrowDown", "ArrowUp", "Home", "End", "Tab"].includes(B.key)) {
                return;
              }
              const K = [
                ...g.current.querySelectorAll("button:not(:disabled)"),
              ];
              if (!K.length) {
                return;
              }
              const A = K.indexOf(document.activeElement);

              const U =
                B.key === "Home"
                  ? 0
                  : B.key === "End"
                  ? K.length - 1
                  : (A +
                      (B.key === "ArrowUp" || (B.key === "Tab" && B.shiftKey)
                        ? -1
                        : 1) +
                      K.length) %
                    K.length;

              B.preventDefault();
              K[U]?.focus({ preventScroll: true });
            },
            children: [
              profile?.username &&
                !profile.isDeleted &&
                R("Открыть профиль", () => pt(`/@${encodeURIComponent(profile.username)}`)
                ),
              chat.chat_id &&
                R(
                  chat.is_muted ? "Включить уведомления" : "Выключить уведомления",
                  () => {
                    Q();
                  },
                  l
                ),
              k &&
                R(
                  "Подарить НУКСТУ",
                  () => {
                    if (c) {
                      window.dispatchEvent(
                        new CustomEvent(pn, {
                          detail: `https://xn--d1ah4a.com/chats?gift=${x}`,
                        })
                      );
                    }
                  },
                  !c
                ),
              k && R($ ? "Разблокировать" : "Заблокировать", () => o("block")),
              k && R("Пожаловаться на пользователя", () => o("report")),
            ],
          }),
          document.body
        ),
      s &&
        u(Zt, {
          fallback: null,
          children:
            s === "report" && x
              ? u(hp, {
                  targetType: "user",
                  targetId: x,
                  onClose: () => o(null),
                })
              : u(dp, {
                  title: $
                    ? "Разблокировать пользователя?"
                    : "Заблокировать пользователя?",
                  message: $
                    ? "Пользователь снова сможет писать вам, если это разрешено настройками приватности."
                    : "Пользователь не сможет писать вам. История переписки сохранится.",
                  confirmText: $ ? "Разблокировать" : "Заблокировать",
                  danger: !$,
                  onConfirm: C,
                  onClose: () => o(null),
                }),
        }),
    ],
  });
}
function mp({ chatDto, profile }) {
  const r = ms(chatDto);
  const s = chatDto?.other_user_deleted === true || profile?.isDeleted === true;
  const o = chatDto && chatDto.chat_type === 0 ? chatDto.other_user_id ?? null : null;

  const l = bA(p => o ? p.onlineUsers.has(o) : false);

  const i = bA(p => p.wsConnected);

  const a = !!chatDto && chatDto.chat_type !== 0;

  const h = r
    ? "ИТД"
    : s
    ? "Удалённый аккаунт"
    : profile?.displayName || chatDto?.title || (a ? "Группа" : "Чат");

  const c = r ? Ln : s ? null : profile?.username ?? null;
  const u = !r && !s && Ii(i, l);

  const { avatar, avatarEmoji } = r
    ? { avatar: Vn, avatarEmoji: undefined }
    : s
    ? { avatar: undefined, avatarEmoji: "👤" }
    : ss(profile?.avatar, chatDto?.avatar);

  const m = r
    ? "Системные уведомления"
    : s
    ? "Аккаунт удалён"
    : a
    ? "Группа"
    : i
    ? u
      ? "в сети"
      : ps(profile?.lastSeen, profile?.gender)
    : "Соединение...";

  const g = q(() => {
    if (c) {
      pt(`/@${c}`);
    }
  }, [c]);

  return u("div", {
    className: ye.profileHeader,
    children: [
      u("button", {
        type: "button",
        className: `${ye.profileAvatar} ${ye.profileLink}`,
        onClick: g,
        disabled: !c,
        "aria-label": "Открыть профиль",
        children: [
          u(nn, {
            src: avatar,
            emoji: avatarEmoji,
            name: h,
            fallbackClass: ye.profileAvatarFallback,
          }),
          !a && u && u("span", { className: ye.profileOnlineDot }),
        ],
      }),
      u("div", {
        className: ye.profileNameRow,
        children: [
          u("button", {
            type: "button",
            className: `${ye.profileName} ${ye.profileLink}`,
            onClick: g,
            disabled: !c,
            children: u(Gn, {
              userId: r || s || a ? undefined : o ?? undefined,
              name: h,
              size: "md",
              verified: r || (!s && (profile?.verified ?? profile?.isVerified)),
              pin: s || r ? null : profile?.pin,
              hasNuksta: !r && profile?.hasNuksta,
            }),
          }),
          u(fp, { chat: chatDto, profile: profile }, chatDto?.chat_id || chatDto?.other_user_id),
        ],
      }),
      c &&
        u("button", {
          type: "button",
          className: `${ye.profileUsername} ${ye.profileLink}`,
          onClick: g,
          children: ["@", c],
        }),
      u("span", {
        className: `${ye.profileStatus} ${
          !a && u ? ye.profileStatusOnline : ""
        }`,
        children: m,
      }),
    ],
  });
}

const pp = [
    { key: "media", label: "Медиа" },
    { key: "files", label: "Файлы" },
    { key: "music", label: "Музыка" },
    { key: "voice", label: "Голосовые" },
  ];

const gp = { media: 0, files: 1, music: 2, voice: 3 };
const an = 40;

const vp = {
  media: "Нет медиа",
  files: "Нет файлов",
  music: "Нет музыки",
  voice: "Нет голосовых",
};

function bp() {
  const e = A(null);
  const n = A(true);
  h(
    () => () => {
      n.current = false;
    },
    []
  );

  const r = bA(v => v.infoPanelOpen);

  const s = bA(v => v.infoPanelTab);

  const o = bA(v => v.setInfoPanelTab);

  const i = bA(v => v.closeInfoPanel);

  const a = bA(v => v.activeChatId);

  const h = A({ open: r, chatId: a, tab: s });
  h.current = { open: r, chatId: a, tab: s };

  const c = bA(v => v.jumpToMessage);

  const u = bA(v => v.activeChatId
    ? v.chats.find(q => q.chat_id === v.activeChatId) ?? null
    : null
  );

  const f = bA(v => v.draftUser);

  const d =
    u ??
    (!a && f
      ? {
          chat_id: "",
          chat_type: 0,
          other_user_id: f.id,
          other_user_deleted: f.deleted,
          title: f.name,
          avatar: f.avatar ?? f.avatarEmoji ?? null,
          last_message: null,
          other_read_message_id: null,
          unread_count: 0,
          is_pinned: false,
          is_muted: false,
        }
      : null);

  const m = d && d.chat_type === 0 ? d.other_user_id ?? null : null;
  const g = nr(m, r && d?.other_user_deleted !== true);
  const p = r;
  const [E, S] = d(r);

  b6(() => {
    if (!r) {
      return;
    }

    const v =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

    const q = location.href;
    const oe = crypto.randomUUID();
    history.pushState({ ...history.state, itdChatInfo: oe }, "", q);

    const de = () => {
      if (history.state?.itdChatInfo !== oe) {
        i();
      }
    };

    const D = (H) => {
      if (!(H.defaultPrevented || H.isComposing)) {
        if (H.key === "Escape") {
          H.preventDefault();
          H.stopPropagation();
          i();
        } else if (
          H.key === "Tab" &&
          matchMedia("(max-width: 1173px)").matches
        ) {
          const W = [
              ...(e.current?.querySelectorAll(
                'button:not(:disabled),a[href],[tabindex="0"]'
              ) ?? []),
            ].filter(Ne => Ne.getClientRects().length > 0);

          const ve = W[0];
          const De = W.at(-1);

          if (ve &&
            De &&
            (H.shiftKey
              ? document.activeElement === ve
              : document.activeElement === De)) {
            H.preventDefault();
            (H.shiftKey ? De : ve).focus();
          }
        }
      }
    };

    const Z = requestAnimationFrame(() => e.current?.querySelector("button")?.focus({ preventScroll: true })
    );

    window.addEventListener("popstate", de);
    window.addEventListener("keydown", D);

    return () => {
      cancelAnimationFrame(Z);
      window.removeEventListener("popstate", de);
      window.removeEventListener("keydown", D);

      if (location.href === q &&
        history.state?.itdChatInfo === oe) {
        history.back();
      }

      if (v?.isConnected &&
        (!document.activeElement ||
          document.activeElement === document.body ||
          e.current?.contains(document.activeElement))) {
        v.focus({ preventScroll: true });
      }
    };
  }, [r, i]);

  b6(() => {
    if (r) {
      S(true);
      return;
    }
    const v = window.setTimeout(() => S(false), 340);
    return () => clearTimeout(v);
  }, [r]);

  const [y, P] = d({});
  const N = A(y);
  N.current = y;
  const x = A(new Map());

  const k = q(async (v, q, oe) => {
    const de = Pe();
    const D = `${v}:${q}`;
    const Z = (x.current.get(D) ?? 0) + 1;
    x.current.set(D, Z);
    const H = () => n.current &&
    ie(de) &&
    x.current.get(D) === Z &&
    h.current.open &&
    h.current.chatId === v &&
    h.current.tab === q;
    P(W => ({
      ...W,

      [D]: {
        items: W[D]?.items ?? [],
        nextBefore: W[D]?.nextBefore ?? null,
        status: "loading",
      }
    }));
    try {
      const W = oe ? an : Math.max(an, N.current[D]?.items.length ?? 0);
      const ve = [];
      const De = new Set();
      let Ne = oe ?? undefined;
      let _ = null;
      const ne = Math.ceil(W / an) + 4;
      for (let ce = 0; ce < ne; ce++) {
        if (!H()) {
          return;
        }
        const J = await xt.getChatMedia(v, gp[q], { before: Ne, limit: an });
        if (!H()) {
          return;
        }
        for (const V of J.items) {
          Li([V.file]);

          ve.push({
            key: `${V.message_id}:${V.file.fileId}`,
            messageId: V.message_id,
            att: Pi(V.file),
          });
        }
        (_ = J.next_before);

        if (oe || ve.length >= W || !_) {
          break;
        }

        if (De.has(_) || ce === ne - 1) {
          throw Error("Media pagination did not advance");
        }
        De.add(_);
        (Ne = _);
      }
      P((ce) => {
        const J = ce[D]?.items ?? [];
        const V = oe ? J : [];

        const Se = new Set(V.map(me => me.key));

        return {
          ...ce,
          [D]: {
            items: [
              ...V,
              ...ve.filter(me => Se.has(me.key) ? false : (Se.add(me.key), true)
              ),
            ],
            nextBefore: _,
            status: "ready",
          },
        };
      });
    } catch {
      if (!H()) {
        return;
      }
      P(W => ({
        ...W,

        [D]: {
          items: W[D]?.items ?? [],
          nextBefore: W[D]?.nextBefore ?? null,
          status: "error",
        }
      }));
    }
  }, []);

  h(() => {
    if (r && a) {
      k(a, s, null);
    }
  }, [r, a, s, k]);

  h(() => {
    if (!(!r || !a)) {
      return Xn(a, (v) => {
        if (v?.type !== "message_edited") {
          if (
            v?.type === "message_deleted" ||
            v?.type === "messages_deleted"
          ) {
            const q = new Set(
                v.message_ids ?? (v.message_id ? [v.message_id] : [])
              );

            const oe = `${a}:${s}`;
            x.current.set(oe, (x.current.get(oe) ?? 0) + 1);

            P(de => de[oe]
              ? {
                  ...de,
                  [oe]: {
                    ...de[oe],
                    items: de[oe].items.filter(
                      D => !q.has(D.messageId)
                    ),
                    status: "ready",
                  },
                }
              : de
            );

            return;
          }
          k(a, s, null);
        }
      });
    }
  }, [r, a, s, k]);

  const $ = a ? y[`${a}:${s}`] : undefined;
  const O = $?.items ?? [];
  const F = $?.status === "loading";

  const z = q(
    (v) => {
      const q = bA.getState().activeChatId;

      if (q) {
        c(q, v);
      }
    },
    [c]
  );

  const Y = () => {
    if (a && $?.nextBefore && !F) {
      k(a, s, $.nextBefore);
    }
  };

  const Q = () => {
    if (a && !F) {
      k(a, s, null);
    }
  };

  const C = A(null);

  const R = () => {
    const v = C.current;
    if (!v) {
      return;
    }

    if (v.scrollHeight - v.scrollTop - v.clientHeight < 200) {
      Y();
    }
  };

  h(() => {
    const v = C.current;

    if (v && a && $ && $.status === "ready" && $.nextBefore) {
      if (v.scrollHeight <= v.clientHeight + 40) {
        k(a, s, $.nextBefore);
      }
    }
  }, [$, a, s, k]);

  const B = O.filter(v => v.att.type === "image" || v.att.type === "video");

  const K = A(null);

  const A = (v) => {
    const q = v.touches[0];
    K.current = { x: q.clientX, y: q.clientY };
  };

  const U = (v) => {
    const q = K.current;
    if (!q) {
      return;
    }
    const oe = v.touches[0];
    const de = oe.clientX - q.x;
    const D = oe.clientY - q.y;

    if (de > 60 && Math.abs(D) < de * 0.6) {
      (K.current = null);
      i();
    }
  };

  const I = () => {
    K.current = null;
  };

  return u("aside", {
    ref: e,
    "aria-label": "Информация о чате",
    "aria-hidden": !p,
    inert: !p,
    className: `${ye.panel} ${p ? ye.panelOpen : ""}`,
    onTouchStart: A,
    onTouchMove: U,
    onTouchEnd: I,
    children:
      E &&
      u("div", {
        className: ye.inner,
        children: [
          u("div", {
            className: ye.header,
            children: [
              u("span", { className: ye.title, children: "Информация о чате" }),
              u("button", {
                type: "button",
                className: ye.close,
                onClick: i,
                "aria-label": "Закрыть",
                children: u(b8, { size: 20 }),
              }),
            ],
          }),
          u(mp, { chatDto: d, profile: g }),
          u("div", {
            className: ye.tabs,
            role: "group",
            "aria-label": "Вложения чата",
            children: pp.map(v => u(
              "button",
              {
                type: "button",
                "aria-pressed": s === v.key,
                className: `${ye.tab} ${s === v.key ? ye.tabActive : ""}`,
                onClick: () => o(v.key),
                children: v.label,
              },
              v.key
            )
            ),
          }),
          u("div", {
            className: ye.content,
            ref: C,
            onScroll: R,
            children:
              O.length === 0
                ? F
                  ? null
                  : $?.status === "error"
                  ? u("div", {
                      className: ye.empty,
                      children: [
                        "Не удалось загрузить",
                        u("button", {
                          type: "button",
                          className: ye.loadMore,
                          onClick: Q,
                          children: "Повторить",
                        }),
                      ],
                    })
                  : u("div", { className: ye.empty, children: vp[s] })
                : u(Ve, {
                    children: [
                      s === "media"
                        ? u(up, { items: B, onShowInChat: z, scrollRoot: C })
                        : u("div", {
                            className: ye.list,
                            children: O.map(v => u(
                              "div",
                              {
                                className: ye.listRow,
                                children: [
                                  u("div", {
                                    className: ye.listRowBody,
                                    children: [
                                      v.att.type === "file" &&
                                        u($s, {
                                          id: v.att.id,
                                          url: v.att.url,
                                          name: v.att.name,
                                          mime: v.att.mime,
                                          size: v.att.size,
                                        }),
                                      v.att.type === "audio" &&
                                        u(Ss, {
                                          messageId: v.messageId,
                                          id: v.att.id,
                                          url: v.att.url,
                                          name: v.att.name,
                                          size: v.att.size,
                                          durationMs: v.att.durationMs,
                                        }),
                                      v.att.type === "voice" &&
                                        u(Ts, {
                                          messageId: v.messageId,
                                          id: v.att.id,
                                          url: v.att.url,
                                          duration: v.att.duration,
                                          size: v.att.size,
                                          levels: v.att.levels,
                                        }),
                                    ],
                                  }),
                                  u("button", {
                                    type: "button",
                                    className: ye.showInChatRow,
                                    title: "Показать в чате",
                                    "aria-label": "Показать в чате",
                                    onClick: () => z(v.messageId),
                                    children: u(Us, {}),
                                  }),
                                ],
                              },
                              v.key
                            )
                            ),
                          }),
                      $?.status === "error" &&
                        u("div", {
                          className: ye.empty,
                          children: [
                            "Не удалось загрузить",
                            u("button", {
                              type: "button",
                              className: ye.loadMore,
                              onClick: Q,
                              children: "Повторить",
                            }),
                          ],
                        }),
                    ],
                  }),
          }),
        ],
      }),
  });
}
function yp({ gift, subscription }) {
  const r = At();
  const s = r?.id;
  const [o, l] = d(null);
  const i = A(0);
  h(() => {
    let h = true;
    l(null);
    i.current++;

    const c = async (f) => {
      const d = Ds(f);
      const m = ++i.current;
      const g = Pe();
      if (!d || !s) {
        return;
      }

      const p = () => h && m === i.current && ie(g);

      const E = new URL(d.href, location.origin).searchParams.get("gift");
      if (!E) {
        if (p()) {
          l("self");
        }

        return;
      }
      if (!(E === s || E === tr)) {
        try {
          const S = await kt.getProfileByUsername(E, { force: true });
          if (!p()) {
            return;
          }
          if (S.id !== E) {
            throw Error("recipient_mismatch");
          }
          l({
            id: S.id,
            name: S.displayName || S.username,
            username: S.username,
            avatar: S.avatar,
          });
        } catch {
          if (p()) {
            Ae.error(
              "Не удалось открыть получателя подарка. Попробуйте ещё раз."
            );
          }
        }
      }
    };

    const u = (f) => {
      const d = f.detail;

      if (typeof d == "string") {
        c(d);
      }
    };

    window.addEventListener(pn, u);

    if (gift && subscription === undefined) {
      c(`https://xn--d1ah4a.com/chats?gift=${encodeURIComponent(gift)}`);
    } else if (subscription === "self" &&
        gift === undefined) {
      c("https://xn--d1ah4a.com/chats?subscription=self");
    }

    return () => {
      (h = false);
      i.current++;
      window.removeEventListener(pn, u);
    };
  }, [s, gift, subscription]);
  const a = () => {
    i.current++;
    l(null);
    const h = new URL(location.href);
    h.searchParams.delete("gift");
    h.searchParams.delete("subscription");
    history.replaceState(history.state, "", h.pathname + h.search + h.hash);
  };
  return o
    ? u(Zt, {
        fallback: null,
        children:
          o === "self"
            ? u(hs, { isOpen: true, onClose: a })
            : u(fs, { isOpen: true, recipient: o, onClose: a }),
      })
    : null;
}
function wp(e, n, r) {
  return new Promise((s, o) => {
    let l;
    let i;

    const h = (f) => {
      if (!a) {
        (a = true);
        l?.();
        clearTimeout(i);
        r.removeEventListener("abort", c);
        f ? o(f) : s();
      }
    };

    const c = () => h(new DOMException("Chat navigation cancelled", "AbortError"));

    const u = (f) => {
      if (r.aborted || f.activeChatId !== n) {
        c();
        return;
      }

      if (!f.openingChat) {
        h();
      }
    };

    r.addEventListener("abort", c, { once: true });
    (l = e.subscribe(u));

    (i = setTimeout(() => h(Error("Initial chat load timed out")), 20000/* 2e4 */));

    u(e.getState());
  });
}
function kp(e, n, r) {
  const [s, o] = d({ ownerId: e, peerId: n, notice: null });
  const [l, i] = d(0);
  const [a, h] = d(false);
  const c = `${e}:${n}`;
  const u = A(c);

  b6(() => {
    (u.current = c);
    h(false);
  }, [c]);

  h(() => {
    if (!n || !e) {
      return;
    }
    const d = Pe();
    let m = false;
    let g = false;
    let p = 0;
    let E = 0;

    const S = O => o({ ownerId: e, peerId: n, notice: O });

    const y = () => !m && u.current === c && ie(d);

    const P = async (O = false) => {
      if (!y() ||
      g ||
      document.visibilityState === "hidden" ||
      (!O && Date.now() - E < 1000/* 1e3 */)) {
        return;
      }
      (g = true);
      (E = Date.now());
      const F = p;
      try {
        const z = await kt.getProfileByUsername(n, {
          force: true,
          silent: true,
        });
        if (!y() || F !== p) {
          return;
        }
        const Y = z.isDeleted === true;

        Bi({
          ownerId: e,
          peerId: n,
          session: d,
          displayName: z.displayName,
          deleted: Y,
          avatar: z.avatar,
        });

        S(
          Y
            ? "deleted"
            : z.interaction?.isBlocking
            ? "me"
            : z.interaction?.isBlockedBy
            ? "them"
            : z.canMessage === false
            ? "privacy"
            : null
        );
      } catch {
      } finally {
        g = false;
      }
    };

    const N = Di((O) => {
      if (y() && O.chatId === r) {
        p++;
        S(O.notice);
      }
    });

    const x = () => {
      P();
    };

    P(true);
    const k = subscribePeerProfilePoll(e, n, x);

    const $ = (O) => {
      if (O.detail === n) {
        i(F => F + 1);
      }
    };

    window.addEventListener("itd:message-access-changed", $);
    window.addEventListener("focus", x);
    document.addEventListener("visibilitychange", x);

    return () => {
      (m = true);
      N();
      k();
      window.removeEventListener("itd:message-access-changed", $);
      window.removeEventListener("focus", x);
      document.removeEventListener("visibilitychange", x);
    };
  }, [e, n, r, l, c]);

  const f = q(async () => {
    if (!n || a) {
      return;
    }
    const d = Pe();
    h(true);
    try {
      await hn.unblockUser(n);

      if (u.current === c && ie(d)) {
        i(m => m + 1);
      }
    } catch {
      if (u.current === c &&
        ie(d)) {
        Ae.error("Не удалось разблокировать пользователя. Попробуйте снова");
      }
    } finally {
      if (u.current === c && ie(d)) {
        h(false);
      }
    }
  }, [n, a, c]);
  return {
    notice: s.ownerId === e && s.peerId === n ? s.notice : null,
    unblock: f,
    unblocking: a,
  };
}
const Cp = ({
  chatId,
  draftUserId,
  gift,
  subscription,
  message,
}) => {
  const l = At();
  const i = l?.id ?? null;
  h(() => {
    if (!i) {
      return;
    }
    const w = Pe();
    let re = true;

    _i
      .post("/messenger/entry", {}, { skipErrorToast: true })
      .then(async () => {
      if (re && ie(w)) {
        (await yt.getState().fetchProfile());
      }
    })
      .catch(() => {});

    return () => {
      re = false;
    };
  }, [i]);
  const a = l?.displayName ?? null;
  const h = A(true);
  const c = A(null);
  b6(() => {
    An(i, window.location.pathname);
    (c.current = null);
  }, [i, draftUserId, chatId]);

  const u = (w, re) => {
    const pe = i;
    const Ie = Pe();
    const Re = window.location.pathname;

    if (pe && h.current && yt.getState().profile?.id === pe && Re === `/chats/new/${re}`) {
      w()
        .then((Te) => {
        if (!Te ||
        !pe ||
        !h.current ||
        !ie(Ie) ||
        yt.getState().profile?.id !== pe ||
        window.location.pathname !== Re) {
          return;
        }
        const ze = c.current;

        if (ze?.ownerId === pe &&
          ze.peerId === re) {
          Nm({ ownerId: pe, peerId: re, chatId: Te }, Ie);
        }

        pt(`/chats/${Te}`, true);
        An(yt.getState().profile?.id, window.location.pathname);
      })
        .catch(() => {});
    }
  };

  const f = bA(w => w.chats);

  const d = bA(w => w.activeChatId);

  const m = bA(w => w.messagesByChat);

  const g = bA(w => w.readCursors);

  const p = bA(w => w.onlineUsers);

  const E = bA(w => w.draftUser);

  const S = bA(w => w.confirmedDraft);

  const y = bA(w => w.setActiveChat);

  const P = bA(w => w.clearDraft);

  const N = bA(w => w.sendMessage);

  const x = bA(w => w.sendVoiceMessage);

  const k = bA(w => w.retryMessage);

  const $ = bA(w => w.sendFirstMessage);

  const O = bA(w => w.sendFirstVoice);

  const F = bA(w => w.sendTyping);

  const z = bA(w => w.editMessage);

  const Y = bA(w => w.deleteMessage);

  const Q = bA(w => w.bulkDeleteMessages);

  const C = bA(w => w.forwardMessages);

  const R = bA(w => w.markRead);

  const B = bA(w => w.setChatAtLiveBottom);

  const K = bA(w => w.loadMoreMessages);

  const A = bA(w => w.hasMoreByChat);

  const U = bA(w => w.isLoadingMoreByChat);

  const I = bA(w => w.olderLoadErrorByChat);

  const v = bA(w => w.jumpToMessage);

  const q = bA(w => w.loadNewerMessages);

  const oe = bA(w => w.exitToLatest);

  const de = bA(w => w.requestScrollToBottom);

  const D = bA(w => w.scrollIntent);

  const Z = bA(w => w.hasNewerByChat);

  const H = bA(w => w.isLoadingNewerByChat);

  const W = bA(w => w.init);

  const ve = bA(w => w.dispose);

  const De = bA(w => w.closeInfoPanel);

  const Ne = bA(w => w.infoPanelOpen);

  const _ = Fi();
  h(() => {
    if (_) {
      De();
    }
  }, [_, d, De]);
  const [ne, ce] = d(null);
  const J = A(0);
  const V = A(null);
  h(
    () => ts((w) => {
      const re = chatId ?? d;

      if (w.chat_id === re) {
        ce((pe) => {
          const Ie = pe?.id ?? V.current;
          return w.type === "history_cleared" ||
            w.type === "chat_deleted" ||
            (w.type === "message_deleted" && w.message_id === Ie) ||
            (w.type === "messages_deleted" &&
              Ie &&
              w.message_ids?.includes(Ie))
            ? (J.current++,
              (V.current = null),
              re && ct.saveReplyDraft(re, null),
              null)
            : pe;
        });
      }
    }),
    [d, chatId]
  );
  const Se = A(null);

  const me = q((w) => {
    J.current++;
    (V.current = w.id);
    ce(w);
    ct.saveReplyDraft(w.chatId, w.id);
    Se.current?.focus();
  }, []);

  const ke = q(() => {
    J.current++;
    (V.current = null);
    ce(null);
    const w = bA.getState().activeChatId;

    if (w) {
      ct.saveReplyDraft(w, null);
    }
  }, []);

  const Be = q(() => {
    const w = bA.getState().activeChatId;

    if (w) {
      K(w);
    }
  }, [K]);

  const Ge = q(() => {
    const w = bA.getState().activeChatId;

    if (w) {
      q(w);
    }
  }, [q]);

  const _e = q(
    (w) => {
      const re = bA.getState().activeChatId;

      if (re) {
        v(re, w);
      }
    },
    [v]
  );

  const Ze = q(() => {
    const w = bA.getState();
    const re = w.activeChatId;

    if (re) {
      if (w.isJumpedByChat[re]) {
        oe(re);
      } else {
        de(re);
      }
    }
  }, [oe, de]);

  const et = q(
    (w) => {
      const re = bA.getState().activeChatId;

      if (re) {
        B(re, w);
      }
    },
    [B]
  );

  h(
    () => {
      (h.current = true);
      W().catch(() => {});

      return () => {
        (h.current = false);
        An(yt.getState().profile?.id, window.location.pathname);
        ve();
      };
    },
    []
  );
  const He = A(true);

  h(() => {
    const w = He.current;
    He.current = false;
    const re = chatId ?? null;
    let pe = false;
    const Ie = new AbortController();
    const Re = Pe();

    const Te =
      message &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-1[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        message
      )
        ? message
        : null;

    (async () => {
      if (Te) {
        try {
          await W();
        } catch {
          return;
        }
        if (pe || !ie(Re)) {
          return;
        }
      }
      if ((w && re) || bA.getState().activeChatId !== re) {
        await y(re);

        if (pe || !ie(Re)) {
          return;
        }

        ce(null);
      }
      const ze = bA.getState();

      if (re &&
        ze.draftUser &&
        (ze.confirmedDraft?.chatId !== re ||
          ze.messagesStatus[re] === "ready")) {
        P();
      }

      if (re &&
        Te &&
        !pe &&
        ie(Re) &&
        bA.getState().activeChatId === re) {
        await wp(bA, re, Ie.signal);
        !pe && ie(Re) && (await v(re, Te));
      }
    })().catch(() => {
      if (!pe &&
        ie(Re)) {
        Ae.error("Не удалось открыть сообщение. Повторите переход");
      }
    });

    return () => {
      (pe = true);
      Ie.abort();
    };
  }, [chatId, message, y, P, v, W]);

  h(() => {
    const w = ++J.current;
    (V.current = null);
    ce(null);

    if (!i || !chatId) {
      return;
    }

    const re = chatId;
    const pe = Pe();

    const Ie = () => J.current === w && ie(pe);

    (async () => {
      const Re = await ct.loadReplyDraft(re);
      if (!(!Re || !Ie())) {
        V.current = Re;
        try {
          const Te = await Oi(
            re,
            () => xt.getMessagesAround(re, Re, 1, { skipErrorToast: true }),
            Ie
          );
          if (!Ie()) {
            return;
          }
          const ze = Te.messages.find(
            M => M.message_id === Re && !M.is_deleted && !M.unavailable
          );
          if (!ze) {
            ct.saveReplyDraft(re, null);
            return;
          }
          const Ht = bA.getState().chats.find(M => M.chat_id === re);
          ce(Cn(ze, re, i, { participants: In(Ht ?? null, i, a) }));
        } catch (Te) {
          if (Ie() &&
            Te?.status === 404) {
            (V.current = null);
            ct.saveReplyDraft(re, null);
          }
        }
      }
    })();

    return () => {
      if (J.current === w) {
        J.current++;
      }
    };
  }, [chatId, i]);

  h(() => {
    if (!draftUserId || !i || E?.id === draftUserId) {
      return;
    }
    const w = Pe();
    const re = i;
    let pe = false;

    kt
      .getProfileByUsername(draftUserId, { silent: true, force: true })
      .then((Ie) => {
      if (!pe && ie(w) && yt.getState().profile?.id === re) {
        bA.getState().startDraft({
          id: Ie.id,
          name: Ie.displayName,
          username: Ie.username,
          ...dn(Ie.avatar),
          verified: Ie.isVerified || Ie.verified,
        });
      }
    })
      .catch(() => {
      if (!pe && ie(w) && yt.getState().profile?.id === re) {
        Ae.error(
            "Не удалось открыть диалог. Попробуйте найти пользователя ещё раз"
          );

        pt("/chats", true);
      }
    });

    return () => {
      pe = true;
    };
  }, [draftUserId, E?.id, i]);

  h(() => {
    if (draftUserId &&
      S?.peerId === draftUserId &&
      f.some(w => w.chat_id === S.chatId)) {
      u(() => Promise.resolve(S.chatId), draftUserId);
    }
  }, [draftUserId, S, f, i]);

  const Ke = a6(() => {
    const re = f
        .filter(Re => Re.chat_type !== 0 || Re.other_user_id !== i)
        .map((Re) => {
      const Te = ji(Re, p);

      if (Te.user.id === i) {
        (Te.user.online = false);
      }

      if (Te.lastMessage &&
        Re.last_message) {
        (Te.lastMessage.isOutgoing = Re.last_message.sender_id === i);

        (Te.lastMessage.isRead = !!Re.other_read_message_id &&
        !!Re.last_message.id &&
        _n(Re.other_read_message_id, Re.last_message.id));
      }

      return Te;
    });

    const pe = re.filter(Re => Re.isPinned);

    const Ie = re.filter(Re => !Re.isPinned);

    return [...pe, ...Ie];
  }, [f, p, i]);

  const je = draftUserId && S?.peerId === draftUserId ? S.chatId : undefined;
  const tt = chatId ?? je ?? d;

  const ct = a6(() => Ke.find(w => w.id === tt) ?? null, [Ke, tt]);

  const qe = !!ct || (!!draftUserId && E?.id === draftUserId);

  const Ye = a6(() => f.find(w => w.chat_id === tt) ?? null, [f, tt]);

  const Je = a6(() => In(Ye, i, a), [Ye, i, a]);

  const Rt = a6(() => {
    if (!tt) {
      return [];
    }
    const w = m[tt] ?? [];
    const re = g[tt] ?? {};
    let pe = null;
    for (const [Te, ze] of Object.entries(re)) {
      if (Te !== i && (!pe || _n(ze, pe))) {
        (pe = ze);
      }
    }
    const Ie = new Map();
    for (const Te of w) {
      Ie.set(Te.message_id, Te);
    }
    const Re = Te => Ie.get(Te);
    return w
      .map((Te) => {
      const ze = Cn(Te, tt, i, { resolveOriginal: Re, participants: Je });

      if (ze.isOutgoing && pe) {
        (ze.isRead = zi(Te.message_id, pe));
      }

      return ze;
    })
      .reverse();
  }, [tt, m, g, i, Je]);

  const xe = !!draftUserId;

  const Nt = a6(() => xe && E ? { id: "", user: E, isGroup: false } : null, [xe, E]);

  const j = a6(
    () => !xe || !draftUserId
      ? []
      : (m[`draft:${draftUserId}`] ?? [])
          .map(re => Cn(re, "", i, { participants: Je }))
          .reverse(),
    [xe, draftUserId, m, i, Je]
  );

  const ee = xe && !je ? Nt : ct ?? Nt;
  const fe = xe && !je ? j : Rt;

  const ge = bA(w => w.messagesStatus);

  const Qe = bA(w => w.openingChat);

  const rt = bA(w => d ? w.firstUnreadByChat[d] : undefined);

  const lt =
    xe ||
    (S?.chatId === tt && fe.length > 0) ||
    (!!tt && !Qe && ge[tt] === "ready");

  const zt = ee && !ee.isGroup && ee.user.id !== i ? ee.user.id : null;

  const {
    notice,
    unblock,
    unblocking,
  } = kp(i, zt, xe && draftUserId ? `draft:${draftUserId}` : d ?? "");

  const Tt = ne?.chatId === (chatId ?? d) ? ne : null;
  return u("div", {
    className: `${Jt.messenger} ym-hide-content`,
    children: [
      u(yp, { gift: gift, subscription: subscription }, i),
      u("div", {
        className: `${Jt.container} ${Ne ? Jt.containerWithPanel : ""}`,
        children: [
          u(
            nl,
            {
              chats: Ke,
              activeChatId: d,
              onSelect: (w) => {
                ce(null);
                pt(`/chats/${w}`, true);
              },
            },
            `chat-list:${i}`
          ),
          u(Tm, {
            chat: ee,
            messages: fe,
            composerKey:
              xe && draftUserId
                ? `draft:${draftUserId}`
                : ee && !ee.isGroup
                ? `draft:${ee.user.id}`
                : undefined,
            recipientWarningHandoffChatId: chatId,
            messagesReady: lt,
            firstUnreadId: rt,
            loadError: !!d && ge[d] === "error",
            chatRequested: !!chatId || !!draftUserId,
            chatLoading: xe
              ? E?.id !== draftUserId
              : !!chatId &&
                (Qe || !ge[e] || ge[e] === "loading" || ge[e] === "idle"),
            onRetryLoad: () => {
              if (d) {
                y(d);
              }
            },
            blockNotice: notice,
            onUnblock: unblock,
            unblocking: unblocking,
            onSend: (w, re, pe) => {
              if (xe && draftUserId) {
                u(() => $(draftUserId, w, re, pe), draftUserId);
                return;
              }

              if (d) {
                N(d, w, Tt?.id ?? null, re, pe);
                ke();
              }
            },
            onSendVoice: (w, re, pe) => {
              if (xe && draftUserId) {
                u(() => O(draftUserId, w, re, pe), draftUserId);
                return;
              }

              if (d) {
                x(d, w, re, pe, Tt?.id ?? null);
                ke();
              }
            },
            onRecipientWarningDismissed: (w, re) => {
              if (draftUserId === re && i === w) {
                (c.current = { ownerId: w, peerId: re });
              }
            },
            onRetryMessage: (w) => {
              if (xe && draftUserId) {
                u(() => k(w), draftUserId);
              } else {
                k(w);
              }
            },
            onTyping: (w) => {
              if (!xe && d) {
                F(d, w);
              }
            },
            onBack: () => {
              ce(null);

              if (xe) {
                P();
              }

              pt("/chats", true);
            },
            replyingTo: Tt,
            onReply: me,
            onCancelReply: ke,
            participants: Je,
            textareaRef: Se,
            hasMore: d ? A[d] ?? false : false,
            isLoadingMore: d ? U[d] ?? false : false,
            olderLoadError: !!d && !!I?.[d],
            onLoadMore: Be,
            hasNewer: !xe && d ? Z[d] ?? false : false,
            isLoadingNewer: !xe && d ? H[d] ?? false : false,
            onLoadNewer: xe ? undefined : Ge,
            scrollIntent: !xe && D && D.chatId === d ? D : null,
            onReplyClick: xe ? undefined : _e,
            onScrollToBottomClick: xe ? undefined : Ze,
            onLiveBottomChange: !xe && d ? et : undefined,
            availableChats: Ke,
            onDeleteMessage: (w, re) => {
              if (d) {
                Y(d, w, re);
              }
            },
            onDeleteSelected: (w, re) => d ? Q(d, w, re) : Promise.resolve([]),
            onEditMessage: (w, re) => d ? z(d, w, re) : Promise.resolve(false),
            onForwardSelected: (w, re, pe) => d ? C(d, w, re, pe) : false,
            onMessageVisible: (w) => {
              if (d) {
                R(d, w).catch(() => {});
              }
            },
          }),
          qe && u(bp, {}, `chat-info:${i}`),
        ],
      }),
    ],
  });
};
function Np({ reset }) {
  const [n, r] = d(false);

  const s = async () => {
    if (n) {
      return;
    }
    r(true);
    const o = Pe();
    const l = bA.getState();
    try {
      const i = await l.loadChats();
      if (!ie(o)) {
        return;
      }
      const a =
        !l.activeChatId ||
        (await l.loadMessages(l.activeChatId, { forceNetwork: true }));

      if (i && a && ie(o)) {
        reset();
      }
    } catch {
    } finally {
      r(false);
    }
  };

  return u("div", {
    className: Jt.messenger,
    children: u("div", {
      className: Jt.container,
      children: u(Wi, {
        kind: "server",
        title: "Не удалось открыть переписку",
        description:
          "Попробуйте загрузить её ещё раз. Сохранённые черновики останутся на месте.",
        action: u(Lt, {
          loading: n,
          onClick: () => {
            s();
          },
          children: "Попробовать снова",
        }),
      }),
    }),
  });
}
function Sp({ children }) {
  return u(Hi, {
    fallback: ({ resetError }) => u(Np, { reset: resetError }),
    children: children,
  });
}

export function default(e) {
  const n = At()?.id;
  return u(Sp, { children: u(Cp, { ...e }) }, n ?? "");
}

export { default as default };
