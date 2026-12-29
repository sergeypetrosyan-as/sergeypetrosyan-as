(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Gu="modulepreload",Wu=function(i,t){return new URL(i,t).href},Il={},re=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=Promise.allSettled(e.map(l=>{if(l=Wu(l,n),l in Il)return;Il[l]=!0;const h=l.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!n)for(let m=o.length-1;m>=0;m--){const v=o[m];if(v.href===l&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${d}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":Gu,h||(u.as="script"),u.crossOrigin="",u.href=l,c&&u.setAttribute("nonce",c),document.head.appendChild(u),h)return new Promise((m,v)=>{u.addEventListener("load",m),u.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Yn=Object.freeze([{code:"hy",native:"Հայերեն",english:"Armenian",dir:"ltr",primary:!0},{code:"ru",native:"Русский",english:"Russian",dir:"ltr",primary:!0},{code:"en",native:"English",english:"English",dir:"ltr",primary:!0},{code:"es",native:"Español",english:"Spanish",dir:"ltr"},{code:"fr",native:"Français",english:"French",dir:"ltr"},{code:"de",native:"Deutsch",english:"German",dir:"ltr"},{code:"pt",native:"Português",english:"Portuguese",dir:"ltr"},{code:"it",native:"Italiano",english:"Italian",dir:"ltr"},{code:"tr",native:"Türkçe",english:"Turkish",dir:"ltr"},{code:"zh-CN",native:"简体中文",english:"Chinese (Simplified)",dir:"ltr"},{code:"ja",native:"日本語",english:"Japanese",dir:"ltr"},{code:"ko",native:"한국어",english:"Korean",dir:"ltr"},{code:"ar",native:"العربية",english:"Arabic",dir:"rtl"},{code:"hi",native:"हिन्दी",english:"Hindi",dir:"ltr"},{code:"uk",native:"Українська",english:"Ukrainian",dir:"ltr"}]),Pn="en",Ul=Object.freeze(Yn.map(i=>i.code)),gh="mw:lang";function Hi(i){if(!i)return null;const t=String(i).trim(),e=Ul.find(s=>s.toLowerCase()===t.toLowerCase());if(e)return e;const n=t.toLowerCase().split(/[-_]/)[0];return n==="zh"?/tw|hk|mo|hant/i.test(t)?null:"zh-CN":Ul.find(s=>s.toLowerCase()===n)??null}function Xu(i){return Yn.find(t=>t.code===i)??Yn.find(t=>t.code===Pn)}const qu=new Set(["zero","one","two","few","many","other"]),$a=new Map,Nr=new Map,jo=new Set,Zo=new Set;let xn=Pn,vh="common",Nl=null;const Fr=(i,t)=>`${i}|${t}`,$u=i=>Hi(i.split("/").pop().replace(/\.json$/,""));function Ko(i,t){const e=new Map;for(const[n,s]of Object.entries(t)){const r=$u(n);r&&e.set(r,s)}$a.set(i,e)}async function Fl(i,t){if(Nr.has(Fr(i,t)))return;const e=$a.get(i)?.get(t);if(!e)return;const n=await e();Nr.set(Fr(i,t),n.default??n)}const xh=i=>Promise.all([...$a.keys()].flatMap(t=>[Fl(t,Pn),Fl(t,i)]));function Yu(){try{const t=Hi(new URLSearchParams(location.search).get("lang"));if(t)return t}catch{}try{const t=Hi(localStorage.getItem(gh));if(t)return t}catch{}const i=typeof navigator<"u"?[...navigator.languages??[],navigator.language]:[];for(const t of i){const e=Hi(t);if(e)return e}return Pn}function _h(i){if(typeof document>"u")return;const t=document.documentElement;t.lang=i,t.dir=Xu(i).dir,t.dataset.lang=i}function ju(i={}){for(const[e,n]of Object.entries(i.namespaces??{}))Ko(e,n);i.defaultNamespace&&(vh=i.defaultNamespace);const t=Hi(i.lang)??Yu();return Nl=xh(t).then(()=>{xn=t,_h(t)}),Nl}const oo=()=>xn;async function yh(i){const t=Hi(i);if(t){await xh(t),xn=t;try{localStorage.setItem(gh,t)}catch{}_h(t);for(const e of[...jo])try{e(t)}catch(n){console.error(n)}}}function Rs(i){return jo.add(i),()=>jo.delete(i)}function zl(i,t){if(!i)return;if(t in i)return i[t];let e=i;for(const n of t.split("."))if(e&&typeof e=="object"&&n in e)e=e[n];else return;return e}const Zu=i=>!!i&&typeof i=="object"&&"other"in i&&Object.keys(i).every(t=>qu.has(t)),Ol=new Map;function Ku(i,t){let e=Ol.get(i);return e||(e=new Intl.PluralRules(i),Ol.set(i,e)),e.select(t)}function kl(i,t){return t?i.replace(/\{(\w+)\}/g,(e,n)=>{if(!(n in t))return e;const s=t[n];return typeof s=="number"?ze(s,Math.abs(s)>=1e4?{}:{useGrouping:!1}):String(s)}):i}function Bl(i,t,e){if(typeof t=="string")return kl(t,e);if(Zu(t)){const n=Number(e?.count??0),s=t[Ku(i,n)]??t.other;return kl(s,e)}}function Hl(i,t){const e=`${t}:${i}`;Zo.has(e)||(Zo.add(e),t===Pn&&console.warn(`[i18n] missing key "${i}"`))}function Dn(i,t){const e=i.indexOf(":"),n=e>0?i.slice(0,e):vh,s=e>0?i.slice(e+1):i,r=Bl(xn,zl(Nr.get(Fr(n,xn)),s),t);if(r!==void 0)return r;xn!==Pn&&Hl(`${n}:${s}`,xn);const o=Bl(Pn,zl(Nr.get(Fr(n,Pn)),s),t);return o!==void 0?o:(Hl(`${n}:${s}`,Pn),s)}function Ju(i){return(t,e)=>Dn(t.includes(":")?t:`${i}:${t}`,e)}const Vl=new Map;function ze(i,t={}){const e=`${xn}|${JSON.stringify(t)}`;let n=Vl.get(e);return n||(n=new Intl.NumberFormat(xn,t),Vl.set(e,n)),n.format(i)}typeof window<"u"&&(window.__i18n={get lang(){return xn},missing:Zo,locales:Yn,setLang:yh,t:Dn});const Jo=new WeakMap,Qo=new Set,Mh=new Map;function Ya(i){let t=Jo.get(i);return t||(t={},Jo.set(i,t),Qo.add(new WeakRef(i))),t}function $r(i,t){if(t.text&&(i.textContent=Dn(t.text.key,t.text.params)),t.html&&i instanceof Element&&(i.innerHTML=Dn(t.html.key,t.html.params)),t.attrs&&i instanceof Element)for(const[e,n]of t.attrs)i.setAttribute(e,Dn(n.key,n.params))}function Sh(i,t,e){const n=Ya(i);return n.text={key:t,params:e},n.html=void 0,$r(i,n),i}function Qu(i,t,e){const n=Ya(i);return n.html={key:t,params:e},n.text=void 0,$r(i,n),i}function wh(i,t,e,n){const s=Ya(i);return(s.attrs??=new Map).set(t,{key:e,params:n}),$r(i,s),i}function td(i){const t=Mh.get(i);if(!t)return;const e=document.querySelector(`meta[name="${i}"], meta[property="${i}"]`);e&&(e.content=Dn(t.key,t.params))}function ed(i){const t=i.getAttribute("data-i18n-params");if(t)try{return JSON.parse(t)}catch{return}}function nd(i=document){const t=i instanceof Element?[i,...i.querySelectorAll("*")]:[...i.querySelectorAll("*")];for(const e of t){const n=e.getAttribute("data-i18n"),s=e.getAttribute("data-i18n-html"),r=e.getAttribute("data-i18n-attr");if(!n&&!s&&!r)continue;const o=ed(e);if(n&&Sh(e,n,o),s&&Qu(e,s,o),r)for(const a of r.split(";")){const c=a.indexOf(":");c>0&&wh(e,a.slice(0,c).trim(),a.slice(c+1).trim(),o)}}}function id(){for(const i of[...Qo]){const t=i.deref(),e=t&&Jo.get(t);if(!t||!e){Qo.delete(i);continue}$r(t,e)}for(const i of Mh.keys())td(i)}typeof window<"u"&&Rs(id);const Mi=(i,t,e,n=-90)=>{const s=[];for(let r=0;r<10;r++){const o=(n+r*36)*Math.PI/180,a=r%2?e*.4:e;s.push(`${(i+a*Math.cos(o)).toFixed(2)},${(t+a*Math.sin(o)).toFixed(2)}`)}return`<polygon points="${s.join(" ")}"/>`},Ws=(i,t,e)=>`<rect width="30" height="20" fill="${i}"/><rect y="6.67" width="30" height="6.67" fill="${t}"/><rect y="13.33" width="30" height="6.67" fill="${e}"/>`,Gl=(i,t,e)=>`<rect width="30" height="20" fill="${t}"/><rect width="10" height="20" fill="${i}"/><rect x="20" width="10" height="20" fill="${e}"/>`,ta={hy:Ws("#D90012","#0033A0","#F2A800"),ru:Ws("#FFFFFF","#0039A6","#D52B1E"),en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>',es:'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',fr:Gl("#002395","#FFFFFF","#ED2939"),de:Ws("#000000","#DD0000","#FFCE00"),pt:'<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>',it:Gl("#009246","#FFFFFF","#CE2B37"),tr:`<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${Mi(17.6,10,2.4,180)}</g>`,"zh-CN":`<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${Mi(5,5,3)}${Mi(10,2,1,-60)}${Mi(12,4,1,-80)}${Mi(12,7,1,-100)}${Mi(10,9,1,-120)}</g>`,ja:'<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',ko:'<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>',ar:'<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>',hi:`${Ws("#FF9933","#FFFFFF","#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,uk:'<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>'};function Wl(i,{width:t=21,height:e=14,title:n=""}={}){const s=ta[i]??ta.en,r=n?`<title>${n}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${t}" height="${e}" role="img" aria-hidden="${n?"false":"true"}">${r}<clipPath id="f-${i}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${i})">${s}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`}Object.freeze(Object.keys(ta));const sd=`
.lsw{position:relative;display:inline-block;font:600 13px/1.2 var(--lsw-font,system-ui,-apple-system,"Segoe UI",sans-serif);color:var(--lsw-fg,#F1EDE7);letter-spacing:0;text-transform:none}
.lsw *{box-sizing:border-box}
.lsw-btn{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;min-height:36px;padding:6px 12px;border:1px solid var(--lsw-line,rgba(233,107,116,.55));border-radius:999px;background:var(--lsw-bg,rgba(21,6,7,.82));color:inherit;font:inherit;cursor:pointer;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);transition:background .15s,border-color .15s}
.lsw-btn:hover{border-color:var(--lsw-accent,#E96B74)}
.lsw-btn:focus-visible,.lsw-opt:focus-visible{outline:2px solid var(--lsw-accent,#E96B74);outline-offset:2px}
.lsw-btn svg,.lsw-opt svg{flex:none;border-radius:2px}
.lsw-code{font-variant-caps:all-small-caps;letter-spacing:.04em}
.lsw-chev{width:10px;height:10px;flex:none;transition:transform .18s ease}
.lsw[data-open] .lsw-chev{transform:rotate(180deg)}
.lsw-list{position:absolute;z-index:2147483600;inset-inline-end:0;top:calc(100% + 6px);width:max-content;min-width:220px;max-width:min(300px,calc(100vw - 20px));max-height:min(70vh,520px);overflow:auto;margin:0;padding:6px;list-style:none;border:1px solid var(--lsw-line,rgba(233,107,116,.55));border-radius:12px;background:var(--lsw-panel,rgba(21,6,7,.97));box-shadow:0 14px 40px rgba(0,0,0,.45);opacity:0;transform:translateY(-4px) scale(.98);transform-origin:top right;visibility:hidden;transition:opacity .16s ease,transform .16s ease,visibility 0s .16s;overscroll-behavior:contain}
.lsw[data-align="start"] .lsw-list{inset-inline-end:auto;inset-inline-start:0;transform-origin:top left}
.lsw[data-placement="up"] .lsw-list{top:auto;bottom:calc(100% + 6px);transform-origin:bottom right}
.lsw[data-open] .lsw-list{opacity:1;transform:none;visibility:visible;transition:opacity .16s ease,transform .16s ease}
.lsw-opt{display:flex;align-items:center;gap:10px;min-height:40px;padding:7px 10px;border-radius:8px;cursor:pointer;outline:none}
.lsw-opt[aria-selected="true"]{background:var(--lsw-active,rgba(114,21,29,.75))}
.lsw-opt[data-focus]{background:var(--lsw-hover,rgba(233,107,116,.22))}
.lsw-opt-text{display:flex;flex-direction:column;min-width:0;flex:1}
.lsw-native{font-weight:600;font-size:14px;line-height:1.35}
.lsw-english{font-weight:400;font-size:11px;opacity:.7;line-height:1.3}
.lsw-check{width:14px;height:14px;flex:none;opacity:0}
.lsw-opt[aria-selected="true"] .lsw-check{opacity:1}
.lsw-sep{height:1px;margin:5px 4px;background:var(--lsw-line,rgba(233,107,116,.35));opacity:.6}
@media (prefers-reduced-motion:reduce){.lsw-list,.lsw-chev{transition:none!important}}
@media (pointer:coarse){.lsw-btn{min-height:44px}.lsw-opt{min-height:46px}}
`,rd='<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',od='<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let Xl=!1,ad=0;function ld(){if(Xl||typeof document>"u")return;Xl=!0;const i=document.createElement("style");i.id="lsw-style",i.textContent=sd,document.head.append(i)}function ql(i,t={}){ld();const e=`lsw-${++ad}`,n=document.createElement("div");n.className=`lsw${t.className?` ${t.className}`:""}`,n.dataset.variant=t.variant??"pill",n.dataset.placement=t.placement??"down",n.dataset.align=t.align??"end",n.setAttribute("translate","no");const s=document.createElement("button");s.type="button",s.className="lsw-btn",s.setAttribute("aria-haspopup","listbox"),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",`${e}-list`);const r=document.createElement("ul");r.className="lsw-list",r.id=`${e}-list`,r.setAttribute("role","listbox"),r.tabIndex=-1;const o=Yn.map((_,x)=>{const P=document.createElement("li");return P.className="lsw-opt",P.id=`${e}-${_.code}`,P.setAttribute("role","option"),P.setAttribute("lang",_.code),P.setAttribute("dir",_.dir),P.dataset.code=_.code,P.innerHTML=`${Wl(_.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${od}`,P.querySelector(".lsw-native").textContent=_.native,P.querySelector(".lsw-english").textContent=_.english,P.addEventListener("click",()=>m(_.code)),P.addEventListener("pointermove",()=>d(x,!1)),P}),a=Yn.filter(_=>_.primary).length;o.forEach((_,x)=>{if(r.append(_),x===a-1){const P=document.createElement("li");P.className="lsw-sep",P.setAttribute("role","presentation"),r.append(P)}}),n.append(s,r),i.append(n);let c=!1,l=0;function h(){const _=oo(),x=Yn.find(S=>S.code===_),P=t.variant==="compact"?`<span class="lsw-code">${_.split("-")[0]}</span>`:`<span class="lsw-name" lang="${_}"></span>`;s.innerHTML=`${Wl(_)}${P}${rd}`,s.querySelector(".lsw-name")?.append(x.native),s.setAttribute("aria-label",`${Dn("common:language.label")}: ${x.native}`),s.title=Dn("common:language.change"),r.setAttribute("aria-label",Dn("common:language.label"));for(const S of o)S.setAttribute("aria-selected",String(S.dataset.code===_))}function d(_,x=!0){l=(_+o.length)%o.length,o.forEach((P,S)=>S===l?P.setAttribute("data-focus",""):P.removeAttribute("data-focus")),r.setAttribute("aria-activedescendant",o[l].id),x&&o[l].scrollIntoView({block:"nearest"})}function f(_,x=!0){c!==_&&(c=_,s.setAttribute("aria-expanded",String(c)),c?(n.setAttribute("data-open",""),d(Math.max(0,o.findIndex(P=>P.dataset.code===oo()))),r.focus({preventScroll:!0}),document.addEventListener("pointerdown",u,!0)):(n.removeAttribute("data-open"),document.removeEventListener("pointerdown",u,!0),x&&s.focus({preventScroll:!0})))}function u(_){n.contains(_.target)||f(!1,!1)}function m(_){f(!1),_!==oo()&&yh(_)}const v=_=>_.stopPropagation();n.addEventListener("keyup",v),s.addEventListener("click",()=>f(!c)),s.addEventListener("keydown",_=>{_.stopPropagation(),(_.key==="ArrowDown"||_.key==="ArrowUp")&&(_.preventDefault(),f(!0))});let g="",p=0;r.addEventListener("keydown",_=>{switch(_.stopPropagation(),_.key){case"ArrowDown":_.preventDefault(),d(l+1);break;case"ArrowUp":_.preventDefault(),d(l-1);break;case"Home":_.preventDefault(),d(0);break;case"End":_.preventDefault(),d(o.length-1);break;case"Enter":case" ":_.preventDefault(),m(o[l].dataset.code);break;case"Escape":_.preventDefault(),f(!1);break;case"Tab":f(!1,!1);break;default:if(_.key.length===1&&!_.ctrlKey&&!_.metaKey&&!_.altKey){const x=performance.now();g=x-p>700?_.key.toLowerCase():g+_.key.toLowerCase(),p=x;const P=Yn.findIndex(S=>S.native.toLowerCase().startsWith(g)||S.english.toLowerCase().startsWith(g)||S.code.toLowerCase().startsWith(g));P>=0&&d(P)}}}),h();const M=Rs(h);return()=>{M(),document.removeEventListener("pointerdown",u,!0),n.remove()}}const cd=`
:root{--i18n-fallback:"Segoe UI",system-ui,-apple-system,"Noto Sans",sans-serif}
:root:lang(hy){--i18n-fallback:"Noto Sans Armenian","Arian AMU","Sylfaen","Segoe UI",system-ui,sans-serif}
:root:lang(zh-CN){--i18n-fallback:"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC",sans-serif}
:root:lang(ja){--i18n-fallback:"Hiragino Sans","Yu Gothic UI","Yu Gothic","Meiryo","Noto Sans JP","Noto Sans CJK JP",sans-serif}
:root:lang(ko){--i18n-fallback:"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR",sans-serif}
:root:lang(ar){--i18n-fallback:"Segoe UI","Noto Naskh Arabic","Noto Sans Arabic","Geeza Pro","Tahoma",sans-serif}
:root:lang(hi){--i18n-fallback:"Nirmala UI","Noto Sans Devanagari","Kohinoor Devanagari","Mangal",sans-serif}
:root:is(:lang(ar),:lang(hi),:lang(zh-CN),:lang(ja),:lang(ko)) body *:not(svg):not(svg *):not(canvas){letter-spacing:0!important}
:root:is(:lang(ar),:lang(hi)) body *:not(svg):not(svg *){text-transform:none!important}
:root:is(:lang(ar),:lang(hi),:lang(hy)) body{line-height:max(1.5,1em)}
:root:is(:lang(zh-CN),:lang(ja)) body{line-break:strict;word-break:normal;overflow-wrap:anywhere}
:root:lang(ko) body{word-break:keep-all;overflow-wrap:anywhere}
:root[dir="rtl"] .i18n-mirror{transform:scaleX(-1)}
`;if(typeof document<"u"&&!document.getElementById("i18n-typography")){const i=document.createElement("style");i.id="i18n-typography",i.textContent=cd,document.head.prepend(i)}const hd=Object.assign({"../locales/common/ar.json":()=>re(()=>import("./ar-zUXRTJsN.js"),[],import.meta.url),"../locales/common/de.json":()=>re(()=>import("./de-BeP7f2kb.js"),[],import.meta.url),"../locales/common/en.json":()=>re(()=>import("./en-BOwkj4Z-.js"),[],import.meta.url),"../locales/common/es.json":()=>re(()=>import("./es-xAeaPNVF.js"),[],import.meta.url),"../locales/common/fr.json":()=>re(()=>import("./fr-BA7svgP9.js"),[],import.meta.url),"../locales/common/hi.json":()=>re(()=>import("./hi-CF1glos2.js"),[],import.meta.url),"../locales/common/hy.json":()=>re(()=>import("./hy-Sk03C4kV.js"),[],import.meta.url),"../locales/common/it.json":()=>re(()=>import("./it-BEHj9Pnh.js"),[],import.meta.url),"../locales/common/ja.json":()=>re(()=>import("./ja-DZo6TSuj.js"),[],import.meta.url),"../locales/common/ko.json":()=>re(()=>import("./ko-B4g5RuwU.js"),[],import.meta.url),"../locales/common/pt.json":()=>re(()=>import("./pt-RqQvNGyl.js"),[],import.meta.url),"../locales/common/ru.json":()=>re(()=>import("./ru-B5TwxW41.js"),[],import.meta.url),"../locales/common/tr.json":()=>re(()=>import("./tr-CpcU-Yt3.js"),[],import.meta.url),"../locales/common/uk.json":()=>re(()=>import("./uk-Cbae7HG-.js"),[],import.meta.url),"../locales/common/zh-CN.json":()=>re(()=>import("./zh-CN-CSItBRcm.js"),[],import.meta.url)});async function ud(i){Ko("common",hd);for(const[e,n]of Object.entries(i.extra??{}))Ko(e,n);await ju({namespaces:{[i.ns]:i.files},defaultNamespace:i.ns}),nd(document);const t=document.getElementById("arcade-back");t&&(Sh(t,"common:nav.arcadeShort"),wh(t,"aria-label","common:nav.backToArcade"))}const V=Ju("saltcrown");function dd(){return ud({ns:"saltcrown",files:Object.assign({"../../../i18n/locales/saltcrown/ar.json":()=>re(()=>import("./ar-pcZ8lP4Y.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/de.json":()=>re(()=>import("./de-DbuDvHTz.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/en.json":()=>re(()=>import("./en-DWZ4iErf.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/es.json":()=>re(()=>import("./es-Zjzn9FHp.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/fr.json":()=>re(()=>import("./fr-DPgBVrG8.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/hi.json":()=>re(()=>import("./hi-DJuRQjQV.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/hy.json":()=>re(()=>import("./hy-wpSJ7H-4.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/it.json":()=>re(()=>import("./it-BkhvJvo6.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/ja.json":()=>re(()=>import("./ja-DDIECjIL.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/ko.json":()=>re(()=>import("./ko-BouRwxQE.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/pt.json":()=>re(()=>import("./pt-BQ0s0iBi.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/ru.json":()=>re(()=>import("./ru-D84xAWV3.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/tr.json":()=>re(()=>import("./tr-BXwyb4lV.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/uk.json":()=>re(()=>import("./uk-b4zTbTKo.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/zh-CN.json":()=>re(()=>import("./zh-CN-vvs2ZwXl.js"),[],import.meta.url)})})}class fd{held=new Set;pressed=[];dx=0;dy=0;wheel=0;spy=!1;drag=null;canvas;active=!1;onUnlock=()=>{};constructor(t){this.canvas=t,window.addEventListener("keydown",n=>{n.ctrlKey||n.metaKey||n.altKey||(this.active&&["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.repeat||this.pressed.push(n.code),this.held.add(n.code))}),window.addEventListener("keyup",n=>this.held.delete(n.code)),window.addEventListener("blur",()=>this.release()),t.addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("pointerdown",n=>{if(this.active){if(n.button===2){this.spy=!0;return}if(document.pointerLockElement===t){this.pressed.push("Fire");return}t.setPointerCapture(n.pointerId),this.drag={id:n.pointerId,x:n.clientX,y:n.clientY,moved:0}}}),t.addEventListener("pointermove",n=>{document.pointerLockElement===t?(this.dx+=n.movementX,this.dy+=n.movementY):this.drag&&n.pointerId===this.drag.id&&(this.dx+=n.clientX-this.drag.x,this.dy+=n.clientY-this.drag.y,this.drag.moved+=Math.abs(n.clientX-this.drag.x)+Math.abs(n.clientY-this.drag.y),this.drag.x=n.clientX,this.drag.y=n.clientY)});const e=n=>{n.button===2&&(this.spy=!1),!(!this.drag||n.pointerId!==this.drag.id)&&(this.drag.moved<6&&n.pointerType==="mouse"&&this.active&&this.lock(),this.drag=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",n=>{this.wheel+=Math.sign(n.deltaY),n.preventDefault()},{passive:!1}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==t&&this.onUnlock()})}get locked(){return document.pointerLockElement===this.canvas}lock(){try{Promise.resolve(this.canvas.requestPointerLock?.()).catch(()=>{})}catch{}}unlock(){this.locked&&document.exitPointerLock()}down(...t){return t.some(e=>this.held.has(e))}hold(t,e){e?this.held.add(t):this.held.delete(t)}press(t){this.pressed.push(t)}drain(){return this.pressed.splice(0)}release(){this.held.clear(),this.spy=!1,this.drag=null}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ja="170",pd=0,$l=1,md=2,Za=1,gd=2,Rn=3,Qn=0,Oe=1,Ae=2,In=0,mi=1,qi=2,Yl=3,jl=4,vd=5,ci=100,xd=101,_d=102,yd=103,Md=104,Sd=200,wd=201,bd=202,Ed=203,ea=204,na=205,Td=206,Ad=207,Cd=208,Rd=209,Pd=210,Ld=211,Dd=212,Id=213,Ud=214,ia=0,zr=1,sa=2,$i=3,ra=4,oa=5,aa=6,la=7,bh=0,Nd=1,Fd=2,Kn=0,zd=1,Od=2,kd=3,Bd=4,Hd=5,Vd=6,Gd=7,Eh=300,Yi=301,ji=302,Or=303,ca=304,Yr=306,Us=1e3,ui=1001,ha=1002,je=1003,Wd=1004,Xs=1005,un=1006,ao=1007,jn=1008,Nn=1009,Th=1010,Ah=1011,Ns=1012,Ka=1013,gi=1014,dn=1015,Fn=1016,Ja=1017,Qa=1018,Zi=1020,Ch=35902,Rh=1021,Ph=1022,fn=1023,Lh=1024,Dh=1025,Vi=1026,Ki=1027,tl=1028,el=1029,Ih=1030,nl=1031,il=1033,Er=33776,Tr=33777,Ar=33778,Cr=33779,ua=35840,da=35841,fa=35842,pa=35843,ma=36196,ga=37492,va=37496,xa=37808,_a=37809,ya=37810,Ma=37811,Sa=37812,wa=37813,ba=37814,Ea=37815,Ta=37816,Aa=37817,Ca=37818,Ra=37819,Pa=37820,La=37821,Rr=36492,Da=36494,Ia=36495,Uh=36283,Ua=36284,Na=36285,Fa=36286,Xd=3200,qd=3201,Nh=0,$d=1,$n="",Ve="srgb",is="srgb-linear",jr="linear",le="srgb",Si=7680,Zl=519,Yd=512,jd=513,Zd=514,Fh=515,Kd=516,Jd=517,Qd=518,tf=519,Kl=35044,ef=35048,Jl="300 es",Ln=2e3,kr=2001;class ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lo=Math.PI/180,za=180/Math.PI;function rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function nf(i,t){return(i%t+t)%t}function co(i,t,e){return(1-e)*i+e*t}function ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],v=s[0],g=s[3],p=s[6],M=s[1],_=s[4],x=s[7],P=s[2],S=s[5],E=s[8];return r[0]=o*v+a*M+c*P,r[3]=o*g+a*_+c*S,r[6]=o*p+a*x+c*E,r[1]=l*v+h*M+d*P,r[4]=l*g+h*_+d*S,r[7]=l*p+h*x+d*E,r[2]=f*v+u*M+m*P,r[5]=f*g+u*_+m*S,r[8]=f*p+u*x+m*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,u=l*r-o*c,m=e*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ho.makeScale(t,e)),this}rotate(t){return this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ho=new qt;function zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){const i=Br("canvas");return i.style.display="block",i}const Ql={};function Es(i){i in Ql||(Ql[i]=!0,console.warn(i))}function rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function of(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function af(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Qt={enabled:!0,workingColorSpace:is,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const tc=[.64,.33,.3,.6,.15,.06],ec=[.2126,.7152,.0722],nc=[.3127,.329],ic=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[is]:{primaries:tc,whitePoint:nc,transfer:jr,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:ec,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:tc,whitePoint:nc,transfer:le,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:ec,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});let wi;class lf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wi===void 0&&(wi=Br("canvas")),wi.width=t.width,wi.height=t.height;const n=wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Un(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cf=0;class Oh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uo(s[o].image)):r.push(uo(s[o]))}else r=uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hf=0;class Ie extends ss{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=ui,s=ui,r=un,o=jn,a=fn,c=Nn,l=Ie.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=rs(),this.name="",this.source=new Oh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Us:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Us:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Eh;Ie.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,s=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,x=(u+1)/2,P=(p+1)/2,S=(h+f)/4,E=(d+v)/4,C=(m+g)/4;return _>x&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=E/n):x>P?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=E/r,s=C/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-v)/M,this.z=(f-h)/M,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uf extends ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ie(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Oh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tn extends uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class kh extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const f=r[o+0],u=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(d!==v||c!==f||l!==u||h!==m){let g=1-a;const p=c*f+l*u+h*m+d*v,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const P=Math.sqrt(_),S=Math.atan2(P,p*M);g=Math.sin(g*S)/P,a=Math.sin(a*S)/P}const x=a*M;if(c=c*g+f*x,l=l*g+u*x,h=h*g+m*x,d=d*g+v*x,g===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+c*u-l*f,t[e+1]=c*m+h*f+l*d-a*u,t[e+2]=l*m+h*u+a*f-c*d,t[e+3]=h*m-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"YZX":this._x=f*h*d+l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d-f*u*m;break;case"XZY":this._x=f*h*d-l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fo.copy(this).projectOnVector(t),this.sub(fo)}reflect(t){return this.sub(fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new L,rc=new os;class _i{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(t.matrixWorld),this.union(qs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),$s.subVectors(this.max,ms),bi.subVectors(t.a,ms),Ei.subVectors(t.b,ms),Ti.subVectors(t.c,ms),Bn.subVectors(Ei,bi),Hn.subVectors(Ti,Ei),ni.subVectors(bi,Ti);let e=[0,-Bn.z,Bn.y,0,-Hn.z,Hn.y,0,-ni.z,ni.y,Bn.z,0,-Bn.x,Hn.z,0,-Hn.x,ni.z,0,-ni.x,-Bn.y,Bn.x,0,-Hn.y,Hn.x,0,-ni.y,ni.x,0];return!po(e,bi,Ei,Ti,$s)||(e=[1,0,0,0,1,0,0,0,1],!po(e,bi,Ei,Ti,$s))?!1:(Ys.crossVectors(Bn,Hn),e=[Ys.x,Ys.y,Ys.z],po(e,bi,Ei,Ti,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new L,new L,new L,new L,new L,new L,new L,new L],rn=new L,qs=new _i,bi=new L,Ei=new L,Ti=new L,Bn=new L,Hn=new L,ni=new L,ms=new L,$s=new L,Ys=new L,ii=new L;function po(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ii.fromArray(i,r);const a=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),c=t.dot(ii),l=e.dot(ii),h=n.dot(ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const ff=new _i,gs=new L,mo=new L;class as{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);const e=gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(mo)),this.expandByPoint(gs.copy(t.center).sub(mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new L,go=new L,js=new L,Vn=new L,vo=new L,Zs=new L,xo=new L;class Bh{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){go.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(go);const r=t.distanceTo(e)*.5,o=-this.direction.dot(js),a=Vn.dot(this.direction),c=-Vn.dot(js),l=Vn.lengthSq(),h=Math.abs(1-o*o);let d,f,u,m;if(h>0)if(d=o*c-a,f=o*a-c,m=r*h,d>=0)if(f>=-m)if(f<=m){const v=1/h;d*=v,f*=v,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(go).addScaledVector(js,f),u}intersectSphere(t,e){En.subVectors(t.center,this.origin);const n=En.dot(this.direction),s=En.dot(En)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,r){vo.subVectors(e,t),Zs.subVectors(n,t),xo.crossVectors(vo,Zs);let o=this.direction.dot(xo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const c=a*this.direction.dot(Zs.crossVectors(Vn,Zs));if(c<0)return null;const l=a*this.direction.dot(vo.cross(Vn));if(l<0||c+l>o)return null;const h=-a*Vn.dot(xo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,r,o,a,c,l,h,d,f,u,m,v,g){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,u,m,v,g)}set(t,e,n,s,r,o,a,c,l,h,d,f,u,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),o=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,m=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+m*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,m=l*h,v=l*d;e[0]=f+v*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,m=l*h,v=l*d;e[0]=f-v*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,u=o*d,m=a*h,v=a*d;e[0]=c*h,e[4]=m*l-u,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,u=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=v-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+m,e[10]=f-v*d}else if(t.order==="XZY"){const f=o*c,u=o*l,m=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Gn.crossVectors(n,qe),Gn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Gn.crossVectors(n,qe)),Gn.normalize(),Ks.crossVectors(qe,Gn),s[0]=Gn.x,s[4]=Ks.x,s[8]=qe.x,s[1]=Gn.y,s[5]=Ks.y,s[9]=qe.y,s[2]=Gn.z,s[6]=Ks.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],v=n[6],g=n[10],p=n[14],M=n[3],_=n[7],x=n[11],P=n[15],S=s[0],E=s[4],C=s[8],w=s[12],y=s[1],D=s[5],B=s[9],k=s[13],G=s[2],I=s[6],U=s[10],Y=s[14],O=s[3],J=s[7],it=s[11],ot=s[15];return r[0]=o*S+a*y+c*G+l*O,r[4]=o*E+a*D+c*I+l*J,r[8]=o*C+a*B+c*U+l*it,r[12]=o*w+a*k+c*Y+l*ot,r[1]=h*S+d*y+f*G+u*O,r[5]=h*E+d*D+f*I+u*J,r[9]=h*C+d*B+f*U+u*it,r[13]=h*w+d*k+f*Y+u*ot,r[2]=m*S+v*y+g*G+p*O,r[6]=m*E+v*D+g*I+p*J,r[10]=m*C+v*B+g*U+p*it,r[14]=m*w+v*k+g*Y+p*ot,r[3]=M*S+_*y+x*G+P*O,r[7]=M*E+_*D+x*I+P*J,r[11]=M*C+_*B+x*U+P*it,r[15]=M*w+_*k+x*Y+P*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*u-n*c*u)+v*(+e*c*u-e*l*f+r*o*f-s*o*u+s*l*h-r*c*h)+g*(+e*l*d-e*a*u-r*o*d+n*o*u+r*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],v=t[13],g=t[14],p=t[15],M=d*g*l-v*f*l+v*c*u-a*g*u-d*c*p+a*f*p,_=m*f*l-h*g*l-m*c*u+o*g*u+h*c*p-o*f*p,x=h*v*l-m*d*l+m*a*u-o*v*u-h*a*p+o*d*p,P=m*d*c-h*v*c-m*a*f+o*v*f+h*a*g-o*d*g,S=e*M+n*_+s*x+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=M*E,t[1]=(v*f*r-d*g*r-v*s*u+n*g*u+d*s*p-n*f*p)*E,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*p+n*c*p)*E,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*u-n*c*u)*E,t[4]=_*E,t[5]=(h*g*r-m*f*r+m*s*u-e*g*u-h*s*p+e*f*p)*E,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*u+e*c*u)*E,t[8]=x*E,t[9]=(m*d*r-h*v*r-m*n*u+e*v*u+h*n*p-e*d*p)*E,t[10]=(o*v*r-m*a*r+m*n*l-e*v*l-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*u-e*a*u)*E,t[12]=P*E,t[13]=(h*v*s-m*d*s+m*n*f-e*v*f-h*n*g+e*d*g)*E,t[14]=(m*a*s-o*v*s-m*n*c+e*v*c+o*n*g-e*a*g)*E,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,u=r*h,m=r*d,v=o*h,g=o*d,p=a*d,M=c*l,_=c*h,x=c*d,P=n.x,S=n.y,E=n.z;return s[0]=(1-(v+p))*P,s[1]=(u+x)*P,s[2]=(m-_)*P,s[3]=0,s[4]=(u-x)*S,s[5]=(1-(f+p))*S,s[6]=(g+M)*S,s[7]=0,s[8]=(m+_)*E,s[9]=(g-M)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ai.set(s[0],s[1],s[2]).length();const o=Ai.set(s[4],s[5],s[6]).length(),a=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const l=1/r,h=1/o,d=1/a;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ln){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let u,m;if(a===Ln)u=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===kr)u=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,u=(n+s)*h;let m,v;if(a===Ln)m=(o+r)*d,v=-2*d;else if(a===kr)m=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ai=new L,on=new ee,pf=new L(0,0,0),mf=new L(1,1,1),Gn=new L,Ks=new L,qe=new L,oc=new ee,ac=new os;class en{constructor(t=0,e=0,n=0,s=en.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ac.setFromEuler(this),this.setFromQuaternion(ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class Hh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gf=0;const lc=new L,Ci=new os,Tn=new ee,Js=new L,vs=new L,vf=new L,xf=new os,cc=new L(1,0,0),hc=new L(0,1,0),uc=new L(0,0,1),dc={type:"added"},_f={type:"removed"},Ri={type:"childadded",child:null},_o={type:"childremoved",child:null};class _e extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new L,e=new en,n=new os,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new qt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(cc,t)}rotateY(t){return this.rotateOnAxis(hc,t)}rotateZ(t){return this.rotateOnAxis(uc,t)}translateOnAxis(t,e){return lc.copy(t).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cc,t)}translateY(t){return this.translateOnAxis(hc,t)}translateZ(t){return this.translateOnAxis(uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Js.copy(t):Js.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(vs,Js,this.up):Tn.lookAt(Js,vs,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_f),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new L(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new L,An=new L,yo=new L,Cn=new L,Pi=new L,Li=new L,fc=new L,Mo=new L,So=new L,wo=new L,bo=new ne,Eo=new ne,To=new ne;class hn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),An.subVectors(n,e),yo.subVectors(t,e);const o=an.dot(an),a=an.dot(An),c=an.dot(yo),l=An.dot(An),h=An.dot(yo),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Cn.x),c.addScaledVector(o,Cn.y),c.addScaledVector(a,Cn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return bo.setScalar(0),Eo.setScalar(0),To.setScalar(0),bo.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,n),To.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bo,r.x),o.addScaledVector(Eo,r.y),o.addScaledVector(To,r.z),o}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),An.subVectors(t,e),an.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),An.subVectors(this.a,this.b),an.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Pi.subVectors(s,n),Li.subVectors(r,n),Mo.subVectors(t,n);const c=Pi.dot(Mo),l=Li.dot(Mo);if(c<=0&&l<=0)return e.copy(n);So.subVectors(t,s);const h=Pi.dot(So),d=Li.dot(So);if(h>=0&&d<=h)return e.copy(s);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Pi,o);wo.subVectors(t,r);const u=Pi.dot(wo),m=Li.dot(wo);if(m>=0&&u<=m)return e.copy(r);const v=u*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Li,a);const g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return fc.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(fc,a);const p=1/(g+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(Pi,o).addScaledVector(Li,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=nf(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ao(o,r,t+1/3),this.g=Ao(o,r,t),this.b=Ao(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=Vh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Qt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(De(Pe.r*255,0,255))*65536+Math.round(De(Pe.g*255,0,255))*256+Math.round(De(Pe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,s=Pe.g,r=Pe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Ve){Qt.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,s=Pe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Qs);const n=co(Wn.h,Qs.h,e),s=co(Wn.s,Qs.s,e),r=co(Wn.l,Qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new Ft;Ft.NAMES=Vh;let yf=0;class ls extends ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=rs(),this.name="",this.blending=mi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zr extends ls{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new L,tr=new ut;class Se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kl&&(t.usage=this.usage),t}}class Gh extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wh extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Mf=0;const Je=new ee,Co=new _e,Di=new L,$e=new _i,xs=new _i,Ee=new L;class me extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?Wh:Gh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Co.lookAt(t),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors($e.min,xs.min),$e.expandByPoint(Ee),Ee.addVectors($e.max,xs.max),$e.expandByPoint(Ee)):($e.expandByPoint(xs.min),$e.expandByPoint(xs.max))}$e.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ee.fromBufferAttribute(a,l),c&&(Di.fromBufferAttribute(t,l),Ee.add(Di)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;const l=new L,h=new L,d=new L,f=new ut,u=new ut,m=new ut,v=new L,g=new L;function p(C,w,y){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,C),u.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),h.sub(l),d.sub(l),u.sub(f),m.sub(f);const D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(D),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(D),a[C].add(v),a[w].add(v),a[y].add(v),c[C].add(g),c[w].add(g),c[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,w=M.length;C<w;++C){const y=M[C],D=y.start,B=y.count;for(let k=D,G=D+B;k<G;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const _=new L,x=new L,P=new L,S=new L;function E(C){P.fromBufferAttribute(s,C),S.copy(P);const w=a[C];_.copy(w),_.sub(P.multiplyScalar(P.dot(w))).normalize(),x.crossVectors(S,w);const D=x.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,D)}for(let C=0,w=M.length;C<w;++C){const y=M[C],D=y.start,B=y.count;for(let k=D,G=D+B;k<G;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let f=0,u=t.count;f<u;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h);let u=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[u++]}return new Se(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new me,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pc=new ee,si=new Bh,er=new as,mc=new L,nr=new L,ir=new L,sr=new L,Ro=new L,rr=new L,gc=new L,or=new L;class ce extends _e{constructor(t=new me,e=new Zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(Ro.fromBufferAttribute(d,t),o?rr.addScaledVector(Ro,h):rr.addScaledVector(Ro.sub(e),h))}e.add(rr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(er.containsPoint(si.origin)===!1&&(si.intersectSphere(er,mc)===null||si.origin.distanceToSquared(mc)>(t.far-t.near)**2))&&(pc.copy(r).invert(),si.copy(t.ray).applyMatrix4(pc),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],M=Math.max(g.start,u.start),_=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,P=_;x<P;x+=3){const S=a.getX(x),E=a.getX(x+1),C=a.getX(x+2);s=ar(this,p,t,n,l,h,d,S,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const M=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=ar(this,o,t,n,l,h,d,M,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=o[g.materialIndex],M=Math.max(g.start,u.start),_=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=M,P=_;x<P;x+=3){const S=x,E=x+1,C=x+2;s=ar(this,p,t,n,l,h,d,S,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const M=g,_=g+1,x=g+2;s=ar(this,o,t,n,l,h,d,M,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Sf(i,t,e,n,s,r,o,a){let c;if(t.side===Oe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Qn,a),c===null)return null;or.copy(a),or.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(or);return l<e.near||l>e.far?null:{distance:l,point:or.clone(),object:i}}function ar(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,nr),i.getVertexPosition(c,ir),i.getVertexPosition(l,sr);const h=Sf(i,t,e,n,nr,ir,sr,gc);if(h){const d=new L;hn.getBarycoord(gc,nr,ir,sr,d),s&&(h.uv=hn.getInterpolatedAttribute(s,a,c,l,d,new ut)),r&&(h.uv1=hn.getInterpolatedAttribute(r,a,c,l,d,new ut)),o&&(h.normal=hn.getInterpolatedAttribute(o,a,c,l,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};hn.getNormal(nr,ir,sr,f.normal),h.face=f,h.barycoord=d}return h}class ti extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let f=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function m(v,g,p,M,_,x,P,S,E,C,w){const y=x/E,D=P/C,B=x/2,k=P/2,G=S/2,I=E+1,U=C+1;let Y=0,O=0;const J=new L;for(let it=0;it<U;it++){const ot=it*D-k;for(let Ct=0;Ct<I;Ct++){const kt=Ct*y-B;J[v]=kt*M,J[g]=ot*_,J[p]=G,l.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[p]=S>0?1:-1,h.push(J.x,J.y,J.z),d.push(Ct/E),d.push(1-it/C),Y+=1}}for(let it=0;it<C;it++)for(let ot=0;ot<E;ot++){const Ct=f+ot+I*it,kt=f+ot+I*(it+1),q=f+(ot+1)+I*(it+1),Q=f+(ot+1)+I*it;c.push(Ct,kt,Q),c.push(kt,q,Q),O+=6}a.addGroup(u,O,w),u+=O,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ji(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fe(i){const t={};for(let e=0;e<i.length;e++){const n=Ji(i[e]);for(const s in n)t[s]=n[s]}return t}function wf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const bf={clone:Ji,merge:Fe};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ne extends ls{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qh extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new L,vc=new ut,xc=new ut;class Ge extends qh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,vc,xc),e.subVectors(xc,vc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ii=-90,Ui=1;class Af extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ge(Ii,Ui,t,e);s.layers=this.layers,this.add(s);const r=new Ge(Ii,Ui,t,e);r.layers=this.layers,this.add(r);const o=new Ge(Ii,Ui,t,e);o.layers=this.layers,this.add(o);const a=new Ge(Ii,Ui,t,e);a.layers=this.layers,this.add(a);const c=new Ge(Ii,Ui,t,e);c.layers=this.layers,this.add(c);const l=new Ge(Ii,Ui,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class $h extends Ie{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Yi,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cf extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $h(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ti(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:In});r.uniforms.tEquirect.value=e;const o=new ce(s,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=un),new Af(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Po=new L,Rf=new L,Pf=new qt;class qn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Po.subVectors(n,e).cross(Rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pf.getNormalMatrix(t),s=this.coplanarPoint(Po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new as,lr=new L;class sl{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],u=s[8],m=s[9],v=s[10],g=s[11],p=s[12],M=s[13],_=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,g-u,x-p).normalize(),n[1].setComponents(c+r,f+l,g+u,x+p).normalize(),n[2].setComponents(c+o,f+h,g+m,x+M).normalize(),n[3].setComponents(c-o,f-h,g-m,x-M).normalize(),n[4].setComponents(c-a,f-d,g-v,x-_).normalize(),e===Ln)n[5].setComponents(c+a,f+d,g+v,x+_).normalize();else if(e===kr)n[5].setComponents(a,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lf(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){const m=d[f],v=d[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){const v=d[u];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Ze extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,u=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const M=p*f-o;for(let _=0;_<l;_++){const x=_*d-r;m.push(x,-M,0),v.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const _=M+l*p,x=M+l*(p+1),P=M+1+l*(p+1),S=M+1+l*p;u.push(_,x,S),u.push(x,P,S)}this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.width,t.height,t.widthSegments,t.heightSegments)}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ep=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,np=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ip=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,bp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Pp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Om=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,km=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ym=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,n0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,o0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,a0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,c0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Df,alphahash_pars_fragment:If,alphamap_fragment:Uf,alphamap_pars_fragment:Nf,alphatest_fragment:Ff,alphatest_pars_fragment:zf,aomap_fragment:Of,aomap_pars_fragment:kf,batching_pars_vertex:Bf,batching_vertex:Hf,begin_vertex:Vf,beginnormal_vertex:Gf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Zf,color_fragment:Kf,color_pars_fragment:Jf,color_pars_vertex:Qf,color_vertex:tp,common:ep,cube_uv_reflection_fragment:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:op,emissivemap_pars_fragment:ap,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:hp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:bp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:vp,fog_pars_fragment:xp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:wp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Cp,lights_physical_fragment:Rp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Lp,lights_fragment_maps:Dp,lights_fragment_end:Ip,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:zp,map_fragment:Op,map_pars_fragment:kp,map_particle_fragment:Bp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Gp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:qp,morphtarget_pars_vertex:$p,morphtarget_vertex:Yp,normal_fragment_begin:jp,normal_fragment_maps:Zp,normal_pars_fragment:Kp,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:om,premultiplied_alpha_fragment:am,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:vm,skinning_pars_vertex:xm,skinning_vertex:_m,skinnormal_vertex:ym,specularmap_fragment:Mm,specularmap_pars_fragment:Sm,tonemapping_fragment:wm,tonemapping_pars_fragment:bm,transmission_fragment:Em,transmission_pars_fragment:Tm,uv_pars_fragment:Am,uv_pars_vertex:Cm,uv_vertex:Rm,worldpos_vertex:Pm,background_vert:Lm,background_frag:Dm,backgroundCube_vert:Im,backgroundCube_frag:Um,cube_vert:Nm,cube_frag:Fm,depth_vert:zm,depth_frag:Om,distanceRGBA_vert:km,distanceRGBA_frag:Bm,equirect_vert:Hm,equirect_frag:Vm,linedashed_vert:Gm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:qm,meshlambert_vert:$m,meshlambert_frag:Ym,meshmatcap_vert:jm,meshmatcap_frag:Zm,meshnormal_vert:Km,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:t0,meshphysical_vert:e0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:o0,shadow_vert:a0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0},dt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},vn={basic:{uniforms:Fe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Fe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Fe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Fe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Fe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Fe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Fe([dt.points,dt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Fe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Fe([dt.common,dt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Fe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Fe([dt.sprite,dt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Fe([dt.common,dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Fe([dt.lights,dt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};vn.physical={uniforms:Fe([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const cr={r:0,b:0,g:0},oi=new en,u0=new ee;function d0(i,t,e,n,s,r,o){const a=new Ft(0);let c=r===!0?0:1,l,h,d=null,f=0,u=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const x=m(M);x===null?p(a,c):x&&x.isColor&&(p(x,1),_=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,_){const x=m(_);x&&(x.isCubeTexture||x.mapping===Yr)?(h===void 0&&(h=new ce(new ti(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Ji(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oi.copy(_.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(oi)),h.material.toneMapped=Qt.getTransfer(x.colorSpace)!==le,(d!==x||f!==x.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,u=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ce(new Ze(2,2),new Ne({name:"BackgroundMaterial",uniforms:Ji(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(x.colorSpace)!==le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(cr,Xh(i)),n.buffers.color.setClear(cr.r,cr.g,cr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:g}}function f0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,D,B,k,G){let I=!1;const U=d(k,B,D);r!==U&&(r=U,l(r.object)),I=u(y,k,B,G),I&&m(y,k,B,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,x(y,D,B,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,D,B){const k=B.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let I=G[D.id];I===void 0&&(I={},G[D.id]=I);let U=I[k];return U===void 0&&(U=f(c()),I[k]=U),U}function f(y){const D=[],B=[],k=[];for(let G=0;G<e;G++)D[G]=0,B[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:k,object:y,attributes:{},index:null}}function u(y,D,B,k){const G=r.attributes,I=D.attributes;let U=0;const Y=B.getAttributes();for(const O in Y)if(Y[O].location>=0){const it=G[O];let ot=I[O];if(ot===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor)),it===void 0||it.attribute!==ot||ot&&it.data!==ot.data)return!0;U++}return r.attributesNum!==U||r.index!==k}function m(y,D,B,k){const G={},I=D.attributes;let U=0;const Y=B.getAttributes();for(const O in Y)if(Y[O].location>=0){let it=I[O];it===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));const ot={};ot.attribute=it,it&&it.data&&(ot.data=it.data),G[O]=ot,U++}r.attributes=G,r.attributesNum=U,r.index=k}function v(){const y=r.newAttributes;for(let D=0,B=y.length;D<B;D++)y[D]=0}function g(y){p(y,0)}function p(y,D){const B=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;B[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),G[y]!==D&&(i.vertexAttribDivisor(y,D),G[y]=D)}function M(){const y=r.newAttributes,D=r.enabledAttributes;for(let B=0,k=D.length;B<k;B++)D[B]!==y[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function _(y,D,B,k,G,I,U){U===!0?i.vertexAttribIPointer(y,D,B,G,I):i.vertexAttribPointer(y,D,B,k,G,I)}function x(y,D,B,k){v();const G=k.attributes,I=B.getAttributes(),U=D.defaultAttributeValues;for(const Y in I){const O=I[Y];if(O.location>=0){let J=G[Y];if(J===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const it=J.normalized,ot=J.itemSize,Ct=t.get(J);if(Ct===void 0)continue;const kt=Ct.buffer,q=Ct.type,Q=Ct.bytesPerElement,ht=q===i.INT||q===i.UNSIGNED_INT||J.gpuType===Ka;if(J.isInterleavedBufferAttribute){const K=J.data,st=K.stride,gt=J.offset;if(K.isInstancedInterleavedBuffer){for(let Mt=0;Mt<O.locationSize;Mt++)p(O.location+Mt,K.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Mt=0;Mt<O.locationSize;Mt++)g(O.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let Mt=0;Mt<O.locationSize;Mt++)_(O.location+Mt,ot/O.locationSize,q,it,st*Q,(gt+ot/O.locationSize*Mt)*Q,ht)}else{if(J.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,J.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let K=0;K<O.locationSize;K++)g(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let K=0;K<O.locationSize;K++)_(O.location+K,ot/O.locationSize,q,it,ot*Q,ot/O.locationSize*K*Q,ht)}}else if(U!==void 0){const it=U[Y];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(O.location,it);break;case 3:i.vertexAttrib3fv(O.location,it);break;case 4:i.vertexAttrib4fv(O.location,it);break;default:i.vertexAttrib1fv(O.location,it)}}}}M()}function P(){C();for(const y in n){const D=n[y];for(const B in D){const k=D[B];for(const G in k)h(k[G].object),delete k[G];delete D[B]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const B in D){const k=D[B];for(const G in k)h(k[G].object),delete k[G];delete D[B]}delete n[y.id]}function E(y){for(const D in n){const B=n[D];if(B[y.id]===void 0)continue;const k=B[y.id];for(const G in k)h(k[G].object),delete k[G];delete B[y.id]}}function C(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function p0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*f[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function m0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Nn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==dn&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:P,maxSamples:S}}function g0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new qn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,_=M*4;let x=p.clippingState||null;c.value=x,x=h(m,f,_,u);for(let P=0;P!==_;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=u+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,x=u;_!==v;++_,x+=4)o.copy(d[_]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function v0(i){let t=new WeakMap;function e(o,a){return a===Or?o.mapping=Yi:a===ca&&(o.mapping=ji),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Or||a===ca)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Cf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class cs extends qh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const zi=4,_c=[.125,.215,.35,.446,.526,.582],hi=20,Lo=new cs,yc=new Ft;let Do=null,Io=0,Uo=0,No=!1;const li=(1+Math.sqrt(5))/2,Ni=1/li,Mc=[new L(-li,Ni,0),new L(li,Ni,0),new L(-Ni,0,li),new L(Ni,0,li),new L(0,li,-Ni),new L(0,li,Ni),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Oa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Do=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Do,Io,Uo),this._renderer.xr.enabled=No,t.scissorTest=!1,hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Do=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Fn,format:fn,colorSpace:is,depthBuffer:!1},s=Sc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x0(r)),this._blurMaterial=_0(r,t,e)}return s}_compileMaterial(t){const e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Lo)}_sceneToCubeUV(t,e,n,s){const a=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(yc),h.toneMapping=Kn,h.autoClear=!1;const u=new Zr({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),m=new ce(new ti,u);let v=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,v=!0):(u.color.copy(yc),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const _=this._cubeSize;hr(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Yi||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;hr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Lo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mc[(s-r-1)%Mc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ce(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*hi-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):hi;g>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hi}`);const p=[];let M=0;for(let E=0;E<hi;++E){const C=E/v,w=Math.exp(-C*C/2);p.push(w),E===0?M+=w:E<g&&(M+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;const x=this._sizeLods[s],P=3*x*(s>_-zi?s-_+zi:0),S=4*(this._cubeSize-x);hr(e,P,S,3*x,2*x),c.setRenderTarget(e),c.render(d,Lo)}}function x0(i){const t=[],e=[],n=[];let s=i;const r=i-zi+1+_c.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-zi?c=_c[o-i+zi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,v=3,g=2,p=1,M=new Float32Array(v*m*u),_=new Float32Array(g*m*u),x=new Float32Array(p*m*u);for(let S=0;S<u;S++){const E=S%3*2/3-1,C=S>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];M.set(w,v*m*S),_.set(f,g*m*S);const y=[S,S,S,S,S,S];x.set(y,p*m*S)}const P=new me;P.setAttribute("position",new Se(M,v)),P.setAttribute("uv",new Se(_,g)),P.setAttribute("faceIndex",new Se(x,p)),t.push(P),s>zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sc(i,t,e){const n=new tn(i,t,e);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _0(i,t,e){const n=new Float32Array(hi),s=new L(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function wc(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function bc(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function rl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function y0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Or||c===ca,h=c===Yi||c===ji;if(l||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Oa(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Oa(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function M0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Es("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function S0(i,t,e,n){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER);const u=d.morphAttributes;for(const m in u){const v=u[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],i.ARRAY_BUFFER)}}function l(d){const f=[],u=d.index,m=d.attributes.position;let v=0;if(u!==null){const M=u.array;v=u.version;for(let _=0,x=M.length;_<x;_+=3){const P=M[_+0],S=M[_+1],E=M[_+2];f.push(P,S,S,E,E,P)}}else if(m!==void 0){const M=m.array;v=m.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const P=_+0,S=_+1,E=_+2;f.push(P,S,S,E,E,P)}}else return;const g=new(zh(f)?Wh:Gh)(f,1);g.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function w0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*o,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function d(f,u,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,u[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,v,0,m);let p=0;for(let M=0;M<m;M++)p+=u[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function b0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E0(i,t,e){const n=new WeakMap,s=new ne;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;u===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,P=1;x>t.maxTextureSize&&(P=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const S=new Float32Array(x*P*4*d),E=new kh(S,x,P,d);E.type=dn,E.needsUpdate=!0;const C=_*4;for(let y=0;y<d;y++){const D=g[y],B=p[y],k=M[y],G=x*P*4*y;for(let I=0;I<D.count;I++){const U=I*C;u===!0&&(s.fromBufferAttribute(D,I),S[G+U+0]=s.x,S[G+U+1]=s.y,S[G+U+2]=s.z,S[G+U+3]=0),m===!0&&(s.fromBufferAttribute(B,I),S[G+U+4]=s.x,S[G+U+5]=s.y,S[G+U+6]=s.z,S[G+U+7]=0),v===!0&&(s.fromBufferAttribute(k,I),S[G+U+8]=s.x,S[G+U+9]=s.y,S[G+U+10]=s.z,S[G+U+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:E,size:new ut(x,P)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];const m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function T0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class ol extends Ie{constructor(t,e,n,s,r,o,a,c,l,h=Vi){if(h!==Vi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vi&&(n=gi),n===void 0&&h===Ki&&(n=Zi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:je,this.minFilter=c!==void 0?c:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const jh=new Ie,Ec=new ol(1,1),Zh=new kh,Kh=new df,Jh=new $h,Tc=[],Ac=[],Cc=new Float32Array(16),Rc=new Float32Array(9),Pc=new Float32Array(4);function hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Tc[s];if(r===void 0&&(r=new Float32Array(s),Tc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kr(i,t){let e=Ac[t];e===void 0&&(e=new Int32Array(t),Ac[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function A0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function P0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function L0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;Pc.set(n),i.uniformMatrix2fv(this.addr,!1,Pc),be(e,n)}}function D0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;Rc.set(n),i.uniformMatrix3fv(this.addr,!1,Rc),be(e,n)}}function I0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;Cc.set(n),i.uniformMatrix4fv(this.addr,!1,Cc),be(e,n)}}function U0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function F0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function O0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function B0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function H0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function V0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ec.compareFunction=Fh,r=Ec):r=jh,e.setTexture2D(t||r,s)}function G0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kh,s)}function W0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jh,s)}function X0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zh,s)}function q0(i){switch(i){case 5126:return A0;case 35664:return C0;case 35665:return R0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return I0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return F0;case 35669:case 35673:return z0;case 5125:return O0;case 36294:return k0;case 36295:return B0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function $0(i,t){i.uniform1fv(this.addr,t)}function Y0(i,t){const e=hs(t,this.size,2);i.uniform2fv(this.addr,e)}function j0(i,t){const e=hs(t,this.size,3);i.uniform3fv(this.addr,e)}function Z0(i,t){const e=hs(t,this.size,4);i.uniform4fv(this.addr,e)}function K0(i,t){const e=hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function J0(i,t){const e=hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Q0(i,t){const e=hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tg(i,t){i.uniform1iv(this.addr,t)}function eg(i,t){i.uniform2iv(this.addr,t)}function ng(i,t){i.uniform3iv(this.addr,t)}function ig(i,t){i.uniform4iv(this.addr,t)}function sg(i,t){i.uniform1uiv(this.addr,t)}function rg(i,t){i.uniform2uiv(this.addr,t)}function og(i,t){i.uniform3uiv(this.addr,t)}function ag(i,t){i.uniform4uiv(this.addr,t)}function lg(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||jh,r[o])}function cg(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kh,r[o])}function hg(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jh,r[o])}function ug(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zh,r[o])}function dg(i){switch(i){case 5126:return $0;case 35664:return Y0;case 35665:return j0;case 35666:return Z0;case 35674:return K0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return og;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}class fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=q0(e.type)}}class pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dg(e.type)}}class mg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function Lc(i,t){i.seq.push(t),i.map[t.id]=t}function gg(i,t,e){const n=i.name,s=n.length;for(Fo.lastIndex=0;;){const r=Fo.exec(n),o=Fo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Lc(e,l===void 0?new fg(a,i,t):new pg(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new mg(a),Lc(e,d)),e=d}}}class Pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);gg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Dc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const vg=37297;let xg=0;function _g(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ic=new qt;function yg(i){Qt._getMatrix(Ic,Qt.workingColorSpace,i);const t=`mat3( ${Ic.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_g(i.getShaderSource(t),o)}else return s}function Mg(i,t){const e=yg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sg(i,t){let e;switch(t){case zd:e="Linear";break;case Od:e="Reinhard";break;case kd:e="Cineon";break;case Bd:e="ACESFilmic";break;case Vd:e="AgX";break;case Gd:e="Neutral";break;case Hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ur=new L;function wg(){Qt.getLuminanceCoefficients(ur);const i=ur.x.toFixed(4),t=ur.y.toFixed(4),e=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function Eg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ts(i){return i!==""}function Nc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(i){return i.replace(Ag,Rg)}const Cg=new Map;function Rg(i,t){let e=Yt[t];if(e===void 0){const n=Cg.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ka(e)}const Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(i){return i.replace(Pg,Lg)}function Lg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Dg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Za?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ig(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case ji:t="ENVMAP_TYPE_CUBE";break;case Yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ug(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:t="ENVMAP_MODE_REFRACTION";break}return t}function Ng(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bh:t="ENVMAP_BLENDING_MULTIPLY";break;case Nd:t="ENVMAP_BLENDING_MIX";break;case Fd:t="ENVMAP_BLENDING_ADD";break}return t}function Fg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function zg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Dg(e),l=Ig(e),h=Ug(e),d=Ng(e),f=Fg(e),u=bg(e),m=Eg(r),v=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ts).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(g=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Mg("linearToOutputTexel",e.outputColorSpace),wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),o=ka(o),o=Nc(o,e),o=Fc(o,e),a=ka(a),a=Nc(a,e),a=Fc(a,e),o=zc(o),a=zc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+g+o,x=M+p+a,P=Dc(s,s.VERTEX_SHADER,_),S=Dc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(D){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(P).trim(),G=s.getShaderInfoLog(S).trim();let I=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,S);else{const Y=Uc(s,P,"vertex"),O=Uc(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+Y+`
`+O)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||G==="")&&(U=!1);U&&(D.diagnostics={runnable:I,programLog:B,vertexShader:{log:k,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(P),s.deleteShader(S),C=new Pr(s,v),w=Tg(s,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,vg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=S,this}let Og=0;class kg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Bg(t),e.set(t,n)),n}}class Bg{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}}function Hg(i,t,e,n,s,r,o){const a=new Hh,c=new kg,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,y,D,B,k){const G=B.fog,I=k.geometry,U=w.isMeshStandardMaterial?B.environment:null,Y=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),O=Y&&Y.mapping===Yr?Y.image.height:null,J=m[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));const it=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ot=it!==void 0?it.length:0;let Ct=0;I.morphAttributes.position!==void 0&&(Ct=1),I.morphAttributes.normal!==void 0&&(Ct=2),I.morphAttributes.color!==void 0&&(Ct=3);let kt,q,Q,ht;if(J){const oe=vn[J];kt=oe.vertexShader,q=oe.fragmentShader}else kt=w.vertexShader,q=w.fragmentShader,c.update(w),Q=c.getVertexShaderID(w),ht=c.getFragmentShaderID(w);const K=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),gt=k.isInstancedMesh===!0,Mt=k.isBatchedMesh===!0,zt=!!w.map,Rt=!!w.matcap,$=!!Y,R=!!w.aoMap,ft=!!w.lightMap,ct=!!w.bumpMap,It=!!w.normalMap,wt=!!w.displacementMap,Ot=!!w.emissiveMap,At=!!w.metalnessMap,A=!!w.roughnessMap,b=w.anisotropy>0,H=w.clearcoat>0,et=w.dispersion>0,rt=w.iridescence>0,tt=w.sheen>0,Ut=w.transmission>0,vt=b&&!!w.anisotropyMap,bt=H&&!!w.clearcoatMap,Jt=H&&!!w.clearcoatNormalMap,at=H&&!!w.clearcoatRoughnessMap,Et=rt&&!!w.iridescenceMap,Bt=rt&&!!w.iridescenceThicknessMap,Vt=tt&&!!w.sheenColorMap,Tt=tt&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,$t=!!w.specularColorMap,he=!!w.specularIntensityMap,N=Ut&&!!w.transmissionMap,pt=Ut&&!!w.thicknessMap,Z=!!w.gradientMap,nt=!!w.alphaMap,St=w.alphaTest>0,_t=!!w.alphaHash,Wt=!!w.extensions;let ve=Kn;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ve=i.toneMapping);const Ce={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:kt,fragmentShader:q,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:ht,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Mt,batchingColor:Mt&&k._colorsTexture!==null,instancing:gt,instancingColor:gt&&k.instanceColor!==null,instancingMorph:gt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:is,alphaToCoverage:!!w.alphaToCoverage,map:zt,matcap:Rt,envMap:$,envMapMode:$&&Y.mapping,envMapCubeUVHeight:O,aoMap:R,lightMap:ft,bumpMap:ct,normalMap:It,displacementMap:f&&wt,emissiveMap:Ot,normalMapObjectSpace:It&&w.normalMapType===$d,normalMapTangentSpace:It&&w.normalMapType===Nh,metalnessMap:At,roughnessMap:A,anisotropy:b,anisotropyMap:vt,clearcoat:H,clearcoatMap:bt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:at,dispersion:et,iridescence:rt,iridescenceMap:Et,iridescenceThicknessMap:Bt,sheen:tt,sheenColorMap:Vt,sheenRoughnessMap:Tt,specularMap:Kt,specularColorMap:$t,specularIntensityMap:he,transmission:Ut,transmissionMap:N,thicknessMap:pt,gradientMap:Z,opaque:w.transparent===!1&&w.blending===mi&&w.alphaToCoverage===!1,alphaMap:nt,alphaTest:St,alphaHash:_t,combine:w.combine,mapUv:zt&&v(w.map.channel),aoMapUv:R&&v(w.aoMap.channel),lightMapUv:ft&&v(w.lightMap.channel),bumpMapUv:ct&&v(w.bumpMap.channel),normalMapUv:It&&v(w.normalMap.channel),displacementMapUv:wt&&v(w.displacementMap.channel),emissiveMapUv:Ot&&v(w.emissiveMap.channel),metalnessMapUv:At&&v(w.metalnessMap.channel),roughnessMapUv:A&&v(w.roughnessMap.channel),anisotropyMapUv:vt&&v(w.anisotropyMap.channel),clearcoatMapUv:bt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(w.sheenRoughnessMap.channel),specularMapUv:Kt&&v(w.specularMap.channel),specularColorMapUv:$t&&v(w.specularColorMap.channel),specularIntensityMapUv:he&&v(w.specularIntensityMap.channel),transmissionMapUv:N&&v(w.transmissionMap.channel),thicknessMapUv:pt&&v(w.thicknessMap.channel),alphaMapUv:nt&&v(w.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(It||b),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!I.attributes.uv&&(zt||nt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:st,skinning:k.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Ct,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:zt&&w.map.isVideoTexture===!0&&Qt.getTransfer(w.map.colorSpace)===le,decodeVideoTextureEmissive:Ot&&w.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(w.emissiveMap.colorSpace)===le,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ae,flipSided:w.side===Oe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Wt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&w.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)y.push(D),y.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(M(y,w),_(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function _(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const y=m[w.type];let D;if(y){const B=vn[y];D=bf.clone(B.uniforms)}else D=w.uniforms;return D}function P(w,y){let D;for(let B=0,k=h.length;B<k;B++){const G=h[B];if(G.cacheKey===y){D=G,++D.usedTimes;break}}return D===void 0&&(D=new zg(i,y,w,r),h.push(D)),D}function S(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:C}}function Vg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,u,m,v,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function a(d,f,u,m,v,g){const p=o(d,f,u,m,v,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,m,v,g){const p=o(d,f,u,m,v,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||Gg),n.length>1&&n.sort(f||kc),s.length>1&&s.sort(f||kc)}function h(){for(let d=t,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Wg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Bc,i.set(n,[o])):s>=r.length?(o=new Bc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ft};break;case"SpotLight":e={position:new L,direction:new L,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function qg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let $g=0;function Yg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jg(i){const t=new Xg,e=qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new ee,o=new ee;function a(l){let h=0,d=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let u=0,m=0,v=0,g=0,p=0,M=0,_=0,x=0,P=0,S=0,E=0;l.sort(Yg);for(let w=0,y=l.length;w<y;w++){const D=l[w],B=D.color,k=D.intensity,G=D.distance,I=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=B.r*k,d+=B.g*k,f+=B.b*k;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],k);E++}else if(D.isDirectionalLight){const U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,O=e.get(D);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.directionalShadow[u]=O,n.directionalShadowMap[u]=I,n.directionalShadowMatrix[u]=D.shadow.matrix,M++}n.directional[u]=U,u++}else if(D.isSpotLight){const U=t.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(B).multiplyScalar(k),U.distance=G,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[v]=U;const Y=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,Y.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[v]=Y.matrix,D.castShadow){const O=e.get(D);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=I,x++}v++}else if(D.isRectAreaLight){const U=t.get(D);U.color.copy(B).multiplyScalar(k),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=U,g++}else if(D.isPointLight){const U=t.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){const Y=D.shadow,O=e.get(D);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,O.shadowCameraNear=Y.camera.near,O.shadowCameraFar=Y.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=I,n.pointShadowMatrix[m]=D.shadow.matrix,_++}n.point[m]=U,m++}else if(D.isHemisphereLight){const U=t.get(D);U.skyColor.copy(D.color).multiplyScalar(k),U.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[p]=U,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==u||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==E)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+P-S,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,C.directionalLength=u,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=E,n.version=$g++)}function c(l,h){let d=0,f=0,u=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const _=l[p];if(_.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(_.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(_.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Hc(i){const t=new jg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Zg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Hc(i),t.set(s,[a])):r>=o.length?(a=new Hc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Kg extends ls{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jg extends ls{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ev(i,t,e){let n=new sl;const s=new ut,r=new ut,o=new ne,a=new Kg({depthPacking:qd}),c=new Jg,l={},h=e.maxTextureSize,d={[Qn]:Oe,[Oe]:Qn,[Ae]:Ae},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Qg,fragmentShader:tv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const m=new me;m.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ce(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let p=this.type;this.render=function(S,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(In),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const k=p!==Rn&&this.type===Rn,G=p===Rn&&this.type!==Rn;for(let I=0,U=S.length;I<U;I++){const Y=S[I],O=Y.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const J=O.getFrameExtents();if(s.multiply(J),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,O.mapSize.y=r.y)),O.map===null||k===!0||G===!0){const ot=this.type!==Rn?{minFilter:je,magFilter:je}:{};O.map!==null&&O.map.dispose(),O.map=new tn(s.x,s.y,ot),O.map.texture.name=Y.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const it=O.getViewportCount();for(let ot=0;ot<it;ot++){const Ct=O.getViewport(ot);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),B.viewport(o),O.updateMatrices(Y,ot),n=O.getFrustum(),x(E,C,O.camera,Y,this.type)}O.isPointLightShadow!==!0&&this.type===Rn&&M(O,C),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,y,D)};function M(S,E){const C=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new tn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,v,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,C,u,v,null)}function _(S,E,C,w){let y=null;const D=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)y=D;else if(y=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const B=y.uuid,k=E.uuid;let G=l[B];G===void 0&&(G={},l[B]=G);let I=G[k];I===void 0&&(I=y.clone(),G[k]=I,E.addEventListener("dispose",P)),y=I}if(y.visible=E.visible,y.wireframe=E.wireframe,w===Rn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:d[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=i.properties.get(y);B.light=C}return y}function x(S,E,C,w,y){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Rn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const k=t.update(S),G=S.material;if(Array.isArray(G)){const I=k.groups;for(let U=0,Y=I.length;U<Y;U++){const O=I[U],J=G[O.materialIndex];if(J&&J.visible){const it=_(S,J,w,y);S.onBeforeShadow(i,S,E,C,k,it,O),i.renderBufferDirect(C,null,k,it,S,O),S.onAfterShadow(i,S,E,C,k,it,O)}}}else if(G.visible){const I=_(S,G,w,y);S.onBeforeShadow(i,S,E,C,k,I,null),i.renderBufferDirect(C,null,k,I,S,null),S.onAfterShadow(i,S,E,C,k,I,null)}}const B=S.children;for(let k=0,G=B.length;k<G;k++)x(B[k],E,C,w,y)}function P(S){S.target.removeEventListener("dispose",P);for(const C in l){const w=l[C],y=S.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const nv={[ia]:zr,[sa]:aa,[ra]:la,[$i]:oa,[zr]:ia,[aa]:sa,[la]:ra,[oa]:$i};function iv(i,t){function e(){let N=!1;const pt=new ne;let Z=null;const nt=new ne(0,0,0,0);return{setMask:function(St){Z!==St&&!N&&(i.colorMask(St,St,St,St),Z=St)},setLocked:function(St){N=St},setClear:function(St,_t,Wt,ve,Ce){Ce===!0&&(St*=ve,_t*=ve,Wt*=ve),pt.set(St,_t,Wt,ve),nt.equals(pt)===!1&&(i.clearColor(St,_t,Wt,ve),nt.copy(pt))},reset:function(){N=!1,Z=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,pt=!1,Z=null,nt=null,St=null;return{setReversed:function(_t){if(pt!==_t){const Wt=t.get("EXT_clip_control");pt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const ve=St;St=null,this.setClear(ve)}pt=_t},getReversed:function(){return pt},setTest:function(_t){_t?K(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(_t){Z!==_t&&!N&&(i.depthMask(_t),Z=_t)},setFunc:function(_t){if(pt&&(_t=nv[_t]),nt!==_t){switch(_t){case ia:i.depthFunc(i.NEVER);break;case zr:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=_t}},setLocked:function(_t){N=_t},setClear:function(_t){St!==_t&&(pt&&(_t=1-_t),i.clearDepth(_t),St=_t)},reset:function(){N=!1,Z=null,nt=null,St=null,pt=!1}}}function s(){let N=!1,pt=null,Z=null,nt=null,St=null,_t=null,Wt=null,ve=null,Ce=null;return{setTest:function(oe){N||(oe?K(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(oe){pt!==oe&&!N&&(i.stencilMask(oe),pt=oe)},setFunc:function(oe,nn,Sn){(Z!==oe||nt!==nn||St!==Sn)&&(i.stencilFunc(oe,nn,Sn),Z=oe,nt=nn,St=Sn)},setOp:function(oe,nn,Sn){(_t!==oe||Wt!==nn||ve!==Sn)&&(i.stencilOp(oe,nn,Sn),_t=oe,Wt=nn,ve=Sn)},setLocked:function(oe){N=oe},setClear:function(oe){Ce!==oe&&(i.clearStencil(oe),Ce=oe)},reset:function(){N=!1,pt=null,Z=null,nt=null,St=null,_t=null,Wt=null,ve=null,Ce=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],m=null,v=!1,g=null,p=null,M=null,_=null,x=null,P=null,S=null,E=new Ft(0,0,0),C=0,w=!1,y=null,D=null,B=null,k=null,G=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Y=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=Y>=2);let J=null,it={};const ot=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),kt=new ne().fromArray(ot),q=new ne().fromArray(Ct);function Q(N,pt,Z,nt){const St=new Uint8Array(4),_t=i.createTexture();i.bindTexture(N,_t),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Z;Wt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(pt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return _t}const ht={};ht[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc($i),ct(!1),It($l),K(i.CULL_FACE),R(In);function K(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function st(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function gt(N,pt){return d[N]!==pt?(i.bindFramebuffer(N,pt),d[N]=pt,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Mt(N,pt){let Z=u,nt=!1;if(N){Z=f.get(pt),Z===void 0&&(Z=[],f.set(pt,Z));const St=N.textures;if(Z.length!==St.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Wt=St.length;_t<Wt;_t++)Z[_t]=i.COLOR_ATTACHMENT0+_t;Z.length=St.length,nt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,nt=!0);nt&&i.drawBuffers(Z)}function zt(N){return m!==N?(i.useProgram(N),m=N,!0):!1}const Rt={[ci]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[_d]:i.FUNC_REVERSE_SUBTRACT};Rt[yd]=i.MIN,Rt[Md]=i.MAX;const $={[Sd]:i.ZERO,[wd]:i.ONE,[bd]:i.SRC_COLOR,[ea]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Cd]:i.DST_COLOR,[Td]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Ld]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function R(N,pt,Z,nt,St,_t,Wt,ve,Ce,oe){if(N===In){v===!0&&(st(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),N!==vd){if(N!==g||oe!==w){if((p!==ci||x!==ci)&&(i.blendEquation(i.FUNC_ADD),p=ci,x=ci),oe)switch(N){case mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,_=null,P=null,S=null,E.set(0,0,0),C=0,g=N,w=oe}return}St=St||pt,_t=_t||Z,Wt=Wt||nt,(pt!==p||St!==x)&&(i.blendEquationSeparate(Rt[pt],Rt[St]),p=pt,x=St),(Z!==M||nt!==_||_t!==P||Wt!==S)&&(i.blendFuncSeparate($[Z],$[nt],$[_t],$[Wt]),M=Z,_=nt,P=_t,S=Wt),(ve.equals(E)===!1||Ce!==C)&&(i.blendColor(ve.r,ve.g,ve.b,Ce),E.copy(ve),C=Ce),g=N,w=!1}function ft(N,pt){N.side===Ae?st(i.CULL_FACE):K(i.CULL_FACE);let Z=N.side===Oe;pt&&(Z=!Z),ct(Z),N.blending===mi&&N.transparent===!1?R(In):R(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const nt=N.stencilWrite;a.setTest(nt),nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function It(N){N!==pd?(K(i.CULL_FACE),N!==D&&(N===$l?i.cullFace(i.BACK):N===md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),D=N}function wt(N){N!==B&&(U&&i.lineWidth(N),B=N)}function Ot(N,pt,Z){N?(K(i.POLYGON_OFFSET_FILL),(k!==pt||G!==Z)&&(i.polygonOffset(pt,Z),k=pt,G=Z)):st(i.POLYGON_OFFSET_FILL)}function At(N){N?K(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+I-1),J!==N&&(i.activeTexture(N),J=N)}function b(N,pt,Z){Z===void 0&&(J===null?Z=i.TEXTURE0+I-1:Z=J);let nt=it[Z];nt===void 0&&(nt={type:void 0,texture:void 0},it[Z]=nt),(nt.type!==N||nt.texture!==pt)&&(J!==Z&&(i.activeTexture(Z),J=Z),i.bindTexture(N,pt||ht[N]),nt.type=N,nt.texture=pt)}function H(){const N=it[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Vt(N){kt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),kt.copy(N))}function Tt(N){q.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function Kt(N,pt){let Z=l.get(pt);Z===void 0&&(Z=new WeakMap,l.set(pt,Z));let nt=Z.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(pt,N.name),Z.set(N,nt))}function $t(N,pt){const nt=l.get(pt).get(N);c.get(pt)!==nt&&(i.uniformBlockBinding(pt,nt,N.__bindingPointIndex),c.set(pt,nt))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,it={},d={},f=new WeakMap,u=[],m=null,v=!1,g=null,p=null,M=null,_=null,x=null,P=null,S=null,E=new Ft(0,0,0),C=0,w=!1,y=null,D=null,B=null,k=null,G=null,kt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:st,bindFramebuffer:gt,drawBuffers:Mt,useProgram:zt,setBlending:R,setMaterial:ft,setFlipSided:ct,setCullFace:It,setLineWidth:wt,setPolygonOffset:Ot,setScissorTest:At,activeTexture:A,bindTexture:b,unbindTexture:H,compressedTexImage2D:et,compressedTexImage3D:rt,texImage2D:Et,texImage3D:Bt,updateUBOMapping:Kt,uniformBlockBinding:$t,texStorage2D:Jt,texStorage3D:at,texSubImage2D:tt,texSubImage3D:Ut,compressedTexSubImage2D:vt,compressedTexSubImage3D:bt,scissor:Vt,viewport:Tt,reset:he}}function Vc(i,t,e,n){const s=sv(n);switch(e){case Rh:return i*t;case Lh:return i*t;case Dh:return i*t*2;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case Ih:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:case pa:return Math.max(i,16)*Math.max(t,8)/4;case ua:case fa:return Math.max(i,8)*Math.max(t,8)/2;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rr:case Da:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uh:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Na:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sv(i){switch(i){case Nn:case Th:return{byteLength:1,components:1};case Ns:case Ah:case Fn:return{byteLength:2,components:1};case Ja:case Qa:return{byteLength:2,components:4};case gi:case Ka:case dn:return{byteLength:4,components:1};case Ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function rv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return u?new OffscreenCanvas(A,b):Br("canvas")}function v(A,b,H){let et=1;const rt=At(A);if((rt.width>H||rt.height>H)&&(et=H/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const tt=Math.floor(et*rt.width),Ut=Math.floor(et*rt.height);d===void 0&&(d=m(tt,Ut));const vt=b?m(tt,Ut):d;return vt.width=tt,vt.height=Ut,vt.getContext("2d").drawImage(A,0,0,tt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Ut+")."),vt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,b,H,et,rt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let tt=b;if(b===i.RED&&(H===i.FLOAT&&(tt=i.R32F),H===i.HALF_FLOAT&&(tt=i.R16F),H===i.UNSIGNED_BYTE&&(tt=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.R8UI),H===i.UNSIGNED_SHORT&&(tt=i.R16UI),H===i.UNSIGNED_INT&&(tt=i.R32UI),H===i.BYTE&&(tt=i.R8I),H===i.SHORT&&(tt=i.R16I),H===i.INT&&(tt=i.R32I)),b===i.RG&&(H===i.FLOAT&&(tt=i.RG32F),H===i.HALF_FLOAT&&(tt=i.RG16F),H===i.UNSIGNED_BYTE&&(tt=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RG8UI),H===i.UNSIGNED_SHORT&&(tt=i.RG16UI),H===i.UNSIGNED_INT&&(tt=i.RG32UI),H===i.BYTE&&(tt=i.RG8I),H===i.SHORT&&(tt=i.RG16I),H===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),H===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),H===i.UNSIGNED_INT&&(tt=i.RGB32UI),H===i.BYTE&&(tt=i.RGB8I),H===i.SHORT&&(tt=i.RGB16I),H===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),H===i.UNSIGNED_INT&&(tt=i.RGBA32UI),H===i.BYTE&&(tt=i.RGBA8I),H===i.SHORT&&(tt=i.RGBA16I),H===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),b===i.RGBA){const Ut=rt?jr:Qt.getTransfer(et);H===i.FLOAT&&(tt=i.RGBA32F),H===i.HALF_FLOAT&&(tt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(tt=Ut===le?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(A,b){let H;return A?b===null||b===gi||b===Zi?H=i.DEPTH24_STENCIL8:b===dn?H=i.DEPTH32F_STENCIL8:b===Ns&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===gi||b===Zi?H=i.DEPTH_COMPONENT24:b===dn?H=i.DEPTH_COMPONENT32F:b===Ns&&(H=i.DEPTH_COMPONENT16),H}function P(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==je&&A.minFilter!==un?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function S(A){const b=A.target;b.removeEventListener("dispose",S),C(b),b.isVideoTexture&&h.delete(b)}function E(A){const b=A.target;b.removeEventListener("dispose",E),y(b)}function C(A){const b=n.get(A);if(b.__webglInit===void 0)return;const H=A.source,et=f.get(H);if(et){const rt=et[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(A),Object.keys(et).length===0&&f.delete(H)}n.remove(A)}function w(A){const b=n.get(A);i.deleteTexture(b.__webglTexture);const H=A.source,et=f.get(H);delete et[b.__cacheKey],o.memory.textures--}function y(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let rt=0;rt<b.__webglFramebuffer[et].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[et][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=A.textures;for(let et=0,rt=H.length;et<rt;et++){const tt=n.get(H[et]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(H[et])}n.remove(A)}let D=0;function B(){D=0}function k(){const A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function G(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function I(A,b){const H=n.get(A);if(A.isVideoTexture&&wt(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const et=A.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,A,b);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function U(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){q(H,A,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function Y(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){q(H,A,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function O(A,b){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Q(H,A,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const J={[Us]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},it={[je]:i.NEAREST,[Wd]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[ao]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},ot={[Yd]:i.NEVER,[tf]:i.ALWAYS,[jd]:i.LESS,[Fh]:i.LEQUAL,[Zd]:i.EQUAL,[Qd]:i.GEQUAL,[Kd]:i.GREATER,[Jd]:i.NOTEQUAL};function Ct(A,b){if(b.type===dn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===un||b.magFilter===ao||b.magFilter===Xs||b.magFilter===jn||b.minFilter===un||b.minFilter===ao||b.minFilter===Xs||b.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,J[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,J[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,J[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,it[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,it[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ot[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===je||b.minFilter!==Xs&&b.minFilter!==jn||b.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function kt(A,b){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",S));const et=b.source;let rt=f.get(et);rt===void 0&&(rt={},f.set(et,rt));const tt=G(b);if(tt!==A.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),rt[tt].usedTimes++;const Ut=rt[A.__cacheKey];Ut!==void 0&&(rt[A.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(b)),A.__cacheKey=tt,A.__webglTexture=rt[tt].texture}return H}function q(A,b,H){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);const rt=kt(A,b),tt=b.source;e.bindTexture(et,A.__webglTexture,i.TEXTURE0+H);const Ut=n.get(tt);if(tt.version!==Ut.__version||rt===!0){e.activeTexture(i.TEXTURE0+H);const vt=Qt.getPrimaries(Qt.workingColorSpace),bt=b.colorSpace===$n?null:Qt.getPrimaries(b.colorSpace),Jt=b.colorSpace===$n||vt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let at=v(b.image,!1,s.maxTextureSize);at=Ot(b,at);const Et=r.convert(b.format,b.colorSpace),Bt=r.convert(b.type);let Vt=_(b.internalFormat,Et,Bt,b.colorSpace,b.isVideoTexture);Ct(et,b);let Tt;const Kt=b.mipmaps,$t=b.isVideoTexture!==!0,he=Ut.__version===void 0||rt===!0,N=tt.dataReady,pt=P(b,at);if(b.isDepthTexture)Vt=x(b.format===Ki,b.type),he&&($t?e.texStorage2D(i.TEXTURE_2D,1,Vt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Vt,at.width,at.height,0,Et,Bt,null));else if(b.isDataTexture)if(Kt.length>0){$t&&he&&e.texStorage2D(i.TEXTURE_2D,pt,Vt,Kt[0].width,Kt[0].height);for(let Z=0,nt=Kt.length;Z<nt;Z++)Tt=Kt[Z],$t?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Bt,Tt.data):e.texImage2D(i.TEXTURE_2D,Z,Vt,Tt.width,Tt.height,0,Et,Bt,Tt.data);b.generateMipmaps=!1}else $t?(he&&e.texStorage2D(i.TEXTURE_2D,pt,Vt,at.width,at.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Et,Bt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,at.width,at.height,0,Et,Bt,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){$t&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Vt,Kt[0].width,Kt[0].height,at.depth);for(let Z=0,nt=Kt.length;Z<nt;Z++)if(Tt=Kt[Z],b.format!==fn)if(Et!==null)if($t){if(N)if(b.layerUpdates.size>0){const St=Vc(Tt.width,Tt.height,b.format,b.type);for(const _t of b.layerUpdates){const Wt=Tt.data.subarray(_t*St/Tt.data.BYTES_PER_ELEMENT,(_t+1)*St/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,_t,Tt.width,Tt.height,1,Et,Wt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,at.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Vt,Tt.width,Tt.height,at.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,at.depth,Et,Bt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Vt,Tt.width,Tt.height,at.depth,0,Et,Bt,Tt.data)}else{$t&&he&&e.texStorage2D(i.TEXTURE_2D,pt,Vt,Kt[0].width,Kt[0].height);for(let Z=0,nt=Kt.length;Z<nt;Z++)Tt=Kt[Z],b.format!==fn?Et!==null?$t?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Vt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Bt,Tt.data):e.texImage2D(i.TEXTURE_2D,Z,Vt,Tt.width,Tt.height,0,Et,Bt,Tt.data)}else if(b.isDataArrayTexture)if($t){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Vt,at.width,at.height,at.depth),N)if(b.layerUpdates.size>0){const Z=Vc(at.width,at.height,b.format,b.type);for(const nt of b.layerUpdates){const St=at.data.subarray(nt*Z/at.data.BYTES_PER_ELEMENT,(nt+1)*Z/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,Et,Bt,St)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Bt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,at.width,at.height,at.depth,0,Et,Bt,at.data);else if(b.isData3DTexture)$t?(he&&e.texStorage3D(i.TEXTURE_3D,pt,Vt,at.width,at.height,at.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Bt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,at.width,at.height,at.depth,0,Et,Bt,at.data);else if(b.isFramebufferTexture){if(he)if($t)e.texStorage2D(i.TEXTURE_2D,pt,Vt,at.width,at.height);else{let Z=at.width,nt=at.height;for(let St=0;St<pt;St++)e.texImage2D(i.TEXTURE_2D,St,Vt,Z,nt,0,Et,Bt,null),Z>>=1,nt>>=1}}else if(Kt.length>0){if($t&&he){const Z=At(Kt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Vt,Z.width,Z.height)}for(let Z=0,nt=Kt.length;Z<nt;Z++)Tt=Kt[Z],$t?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Et,Bt,Tt):e.texImage2D(i.TEXTURE_2D,Z,Vt,Et,Bt,Tt);b.generateMipmaps=!1}else if($t){if(he){const Z=At(at);e.texStorage2D(i.TEXTURE_2D,pt,Vt,Z.width,Z.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Bt,at)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Et,Bt,at);g(b)&&p(et),Ut.__version=tt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Q(A,b,H){if(b.image.length!==6)return;const et=kt(A,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);const tt=n.get(rt);if(rt.version!==tt.__version||et===!0){e.activeTexture(i.TEXTURE0+H);const Ut=Qt.getPrimaries(Qt.workingColorSpace),vt=b.colorSpace===$n?null:Qt.getPrimaries(b.colorSpace),bt=b.colorSpace===$n||Ut===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Jt=b.isCompressedTexture||b.image[0].isCompressedTexture,at=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let nt=0;nt<6;nt++)!Jt&&!at?Et[nt]=v(b.image[nt],!0,s.maxCubemapSize):Et[nt]=at?b.image[nt].image:b.image[nt],Et[nt]=Ot(b,Et[nt]);const Bt=Et[0],Vt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),Kt=_(b.internalFormat,Vt,Tt,b.colorSpace),$t=b.isVideoTexture!==!0,he=tt.__version===void 0||et===!0,N=rt.dataReady;let pt=P(b,Bt);Ct(i.TEXTURE_CUBE_MAP,b);let Z;if(Jt){$t&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Kt,Bt.width,Bt.height);for(let nt=0;nt<6;nt++){Z=Et[nt].mipmaps;for(let St=0;St<Z.length;St++){const _t=Z[St];b.format!==fn?Vt!==null?$t?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,Kt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,0,0,_t.width,_t.height,Vt,Tt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,Kt,_t.width,_t.height,0,Vt,Tt,_t.data)}}}else{if(Z=b.mipmaps,$t&&he){Z.length>0&&pt++;const nt=At(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Kt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(at){$t?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Et[nt].width,Et[nt].height,Vt,Tt,Et[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Kt,Et[nt].width,Et[nt].height,0,Vt,Tt,Et[nt].data);for(let St=0;St<Z.length;St++){const Wt=Z[St].image[nt].image;$t?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,0,0,Wt.width,Wt.height,Vt,Tt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,Kt,Wt.width,Wt.height,0,Vt,Tt,Wt.data)}}else{$t?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Vt,Tt,Et[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Kt,Vt,Tt,Et[nt]);for(let St=0;St<Z.length;St++){const _t=Z[St];$t?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,0,0,Vt,Tt,_t.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,Kt,Vt,Tt,_t.image[nt])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),tt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ht(A,b,H,et,rt,tt){const Ut=r.convert(H.format,H.colorSpace),vt=r.convert(H.type),bt=_(H.internalFormat,Ut,vt,H.colorSpace),Jt=n.get(b),at=n.get(H);if(at.__renderTarget=b,!Jt.__hasExternalTextures){const Et=Math.max(1,b.width>>tt),Bt=Math.max(1,b.height>>tt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,bt,Et,Bt,b.depth,0,Ut,vt,null):e.texImage2D(rt,tt,bt,Et,Bt,0,Ut,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),It(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,rt,at.__webglTexture,0,ct(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,rt,at.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(A,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){const et=b.depthTexture,rt=et&&et.isDepthTexture?et.type:null,tt=x(b.stencilBuffer,rt),Ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=ct(b);It(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,tt,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,tt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,A)}else{const et=b.textures;for(let rt=0;rt<et.length;rt++){const tt=et[rt],Ut=r.convert(tt.format,tt.colorSpace),vt=r.convert(tt.type),bt=_(tt.internalFormat,Ut,vt,tt.colorSpace),Jt=ct(b);H&&It(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,bt,b.width,b.height):It(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,bt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,bt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(b.depthTexture);et.__renderTarget=b,(!et.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),I(b.depthTexture,0);const rt=et.__webglTexture,tt=ct(b);if(b.depthTexture.format===Vi)It(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(b.depthTexture.format===Ki)It(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function gt(A){const b=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const et=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){const rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=et}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");st(b.__webglFramebuffer,A)}else if(H){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),K(b.__webglDepthbuffer[et],A,!1);else{const rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),K(b.__webglDepthbuffer,A,!1);else{const et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(A,b,H){const et=n.get(A);b!==void 0&&ht(et.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&gt(A)}function zt(A){const b=A.texture,H=n.get(A),et=n.get(b);A.addEventListener("dispose",E);const rt=A.textures,tt=A.isWebGLCubeRenderTarget===!0,Ut=rt.length>1;if(Ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,o.memory.textures++),tt){H.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[vt]=[];for(let bt=0;bt<b.mipmaps.length;bt++)H.__webglFramebuffer[vt][bt]=i.createFramebuffer()}else H.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)H.__webglFramebuffer[vt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let vt=0,bt=rt.length;vt<bt;vt++){const Jt=n.get(rt[vt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&It(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let vt=0;vt<rt.length;vt++){const bt=rt[vt];H.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[vt]);const Jt=r.convert(bt.format,bt.colorSpace),at=r.convert(bt.type),Et=_(bt.internalFormat,Jt,at,bt.colorSpace,A.isXRRenderTarget===!0),Bt=ct(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Et,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,H.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),K(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)ht(H.__webglFramebuffer[vt][bt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,bt);else ht(H.__webglFramebuffer[vt],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let vt=0,bt=rt.length;vt<bt;vt++){const Jt=rt[vt],at=n.get(Jt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Ct(i.TEXTURE_2D,Jt),ht(H.__webglFramebuffer,A,Jt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),g(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(vt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,et.__webglTexture),Ct(vt,b),b.mipmaps&&b.mipmaps.length>0)for(let bt=0;bt<b.mipmaps.length;bt++)ht(H.__webglFramebuffer[bt],A,b,i.COLOR_ATTACHMENT0,vt,bt);else ht(H.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,vt,0);g(b)&&p(vt),e.unbindTexture()}A.depthBuffer&&gt(A)}function Rt(A){const b=A.textures;for(let H=0,et=b.length;H<et;H++){const rt=b[H];if(g(rt)){const tt=M(A),Ut=n.get(rt).__webglTexture;e.bindTexture(tt,Ut),p(tt),e.unbindTexture()}}}const $=[],R=[];function ft(A){if(A.samples>0){if(It(A)===!1){const b=A.textures,H=A.width,et=A.height;let rt=i.COLOR_BUFFER_BIT;const tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(A),vt=b.length>1;if(vt)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[bt]);const Jt=n.get(b[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,H,et,0,0,H,et,rt,i.NEAREST),c===!0&&($.length=0,R.length=0,$.push(i.COLOR_ATTACHMENT0+bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&($.push(tt),R.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[bt]);const Jt=n.get(b[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ct(A){return Math.min(s.maxSamples,A.samples)}function It(A){const b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(A){const b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Ot(A,b){const H=A.colorSpace,et=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==is&&H!==$n&&(Qt.getTransfer(H)===le?(et!==fn||rt!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function At(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=I,this.setTexture2DArray=U,this.setTexture3D=Y,this.setTextureCube=O,this.rebindTextures=Mt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=It}function ov(i,t){function e(n,s=$n){let r;const o=Qt.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.BYTE;if(n===Ah)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ph)return i.RGB;if(n===fn)return i.RGBA;if(n===Lh)return i.LUMINANCE;if(n===Dh)return i.LUMINANCE_ALPHA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Ih)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===Er||n===Tr||n===Ar||n===Cr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ma||n===ga||n===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ma||n===ga)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xa||n===_a||n===ya||n===Ma||n===Sa||n===wa||n===ba||n===Ea||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===La)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_a)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ba)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ta)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ca)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===La)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===Da||n===Ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uh||n===Ua||n===Na||n===Fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class av extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class We extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lv={type:"move"};class zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;l.inputState.pinching&&f>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class uv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ie,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ne({vertexShader:cv,fragmentShader:hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dv extends ss{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,m=null;const v=new uv,g=e.getContextAttributes();let p=null,M=null;const _=[],x=[],P=new ut;let S=null;const E=new Ge;E.viewport=new ne;const C=new Ge;C.viewport=new ne;const w=[E,C],y=new av;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=_[q];return Q===void 0&&(Q=new zo,_[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=_[q];return Q===void 0&&(Q=new zo,_[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=_[q];return Q===void 0&&(Q=new zo,_[q]=Q),Q.getHandSpace()};function k(q){const Q=x.indexOf(q.inputSource);if(Q===-1)return;const ht=_[Q];ht!==void 0&&(ht.update(q.inputSource,q.frame,l||o),ht.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",I);for(let q=0;q<_.length;q++){const Q=x[q];Q!==null&&(x[q]=null,_[q].disconnect(Q))}D=null,B=null,v.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,M=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new tn(u.framebufferWidth,u.framebufferHeight,{format:fn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,ht=null,K=null;g.depth&&(K=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?Ki:Vi,ht=g.stencil?Zi:gi);const st={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(st),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new tn(f.textureWidth,f.textureHeight,{format:fn,type:Nn,depthTexture:new ol(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(q){for(let Q=0;Q<q.removed.length;Q++){const ht=q.removed[Q],K=x.indexOf(ht);K>=0&&(x[K]=null,_[K].disconnect(ht))}for(let Q=0;Q<q.added.length;Q++){const ht=q.added[Q];let K=x.indexOf(ht);if(K===-1){for(let gt=0;gt<_.length;gt++)if(gt>=x.length){x.push(ht),K=gt;break}else if(x[gt]===null){x[gt]=ht,K=gt;break}if(K===-1)break}const st=_[K];st&&st.connect(ht)}}const U=new L,Y=new L;function O(q,Q,ht){U.setFromMatrixPosition(Q.matrixWorld),Y.setFromMatrixPosition(ht.matrixWorld);const K=U.distanceTo(Y),st=Q.projectionMatrix.elements,gt=ht.projectionMatrix.elements,Mt=st[14]/(st[10]-1),zt=st[14]/(st[10]+1),Rt=(st[9]+1)/st[5],$=(st[9]-1)/st[5],R=(st[8]-1)/st[0],ft=(gt[8]+1)/gt[0],ct=Mt*R,It=Mt*ft,wt=K/(-R+ft),Ot=wt*-R;if(Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ot),q.translateZ(wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),st[10]===-1)q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const At=Mt+wt,A=zt+wt,b=ct-Ot,H=It+(K-Ot),et=Rt*zt/A*At,rt=$*zt/A*At;q.projectionMatrix.makePerspective(b,H,et,rt,At,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function J(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Q=q.near,ht=q.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),y.near=C.near=E.near=Q,y.far=C.far=E.far=ht,(D!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,B=y.far),E.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,y.layers.mask=E.layers.mask|C.layers.mask;const K=q.parent,st=y.cameras;J(y,K);for(let gt=0;gt<st.length;gt++)J(st[gt],K);st.length===2?O(y,E,C):y.projectionMatrix.copy(E.projectionMatrix),it(q,y,K)};function it(q,Q,ht){ht===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(ht.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=za*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ot=null;function Ct(q,Q){if(h=Q.getViewerPose(l||o),m=Q,h!==null){const ht=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let K=!1;ht.length!==y.cameras.length&&(y.cameras.length=0,K=!0);for(let gt=0;gt<ht.length;gt++){const Mt=ht[gt];let zt=null;if(u!==null)zt=u.getViewport(Mt);else{const $=d.getViewSubImage(f,Mt);zt=$.viewport,gt===0&&(t.setRenderTargetTextures(M,$.colorTexture,f.ignoreDepthValues?void 0:$.depthStencilTexture),t.setRenderTarget(M))}let Rt=w[gt];Rt===void 0&&(Rt=new Ge,Rt.layers.enable(gt),Rt.viewport=new ne,w[gt]=Rt),Rt.matrix.fromArray(Mt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Mt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(zt.x,zt.y,zt.width,zt.height),gt===0&&(y.matrix.copy(Rt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),K===!0&&y.cameras.push(Rt)}const st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){const gt=d.getDepthInformation(ht[0]);gt&&gt.isValid&&gt.texture&&v.init(t,gt,s.renderState)}}for(let ht=0;ht<_.length;ht++){const K=x[ht],st=_[ht];K!==null&&st!==void 0&&st.update(K,Q,l||o)}ot&&ot(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}const kt=new Yh;kt.setAnimationLoop(Ct),this.setAnimationLoop=function(q){ot=q},this.dispose=function(){}}}const ai=new en,fv=new ee;function pv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Xh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Oe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Oe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),_=M.envMap,x=M.envMapRotation;_&&(g.envMap.value=_,ai.copy(x),ai.x*=-1,ai.y*=-1,ai.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),g.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(ai)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const x=_.program;n.uniformBlockBinding(M,x)}function l(M,_){let x=s[M.id];x===void 0&&(m(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));const P=_.program;n.updateUBOMapping(M,P);const S=t.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function h(M){const _=d();M.__bindingPointIndex=_;const x=i.createBuffer(),P=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const _=s[M.id],x=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,E=x.length;S<E;S++){const C=Array.isArray(x[S])?x[S]:[x[S]];for(let w=0,y=C.length;w<y;w++){const D=C[w];if(u(D,S,w,P)===!0){const B=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let G=0;for(let I=0;I<k.length;I++){const U=k[I],Y=v(U);typeof U=="number"||typeof U=="boolean"?(D.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,B+G,D.__data)):U.isMatrix3?(D.__data[0]=U.elements[0],D.__data[1]=U.elements[1],D.__data[2]=U.elements[2],D.__data[3]=0,D.__data[4]=U.elements[3],D.__data[5]=U.elements[4],D.__data[6]=U.elements[5],D.__data[7]=0,D.__data[8]=U.elements[6],D.__data[9]=U.elements[7],D.__data[10]=U.elements[8],D.__data[11]=0):(U.toArray(D.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,_,x,P){const S=M.value,E=_+"_"+x;if(P[E]===void 0)return typeof S=="number"||typeof S=="boolean"?P[E]=S:P[E]=S.clone(),!0;{const C=P[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return P[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(M){const _=M.uniforms;let x=0;const P=16;for(let E=0,C=_.length;E<C;E++){const w=Array.isArray(_[E])?_[E]:[_[E]];for(let y=0,D=w.length;y<D;y++){const B=w[y],k=Array.isArray(B.value)?B.value:[B.value];for(let G=0,I=k.length;G<I;G++){const U=k[G],Y=v(U),O=x%P,J=O%Y.boundary,it=O+J;x+=J,it!==0&&P-it<Y.storage&&(x+=P-it),B.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=Y.storage}}}const S=x%P;return S>0&&(x+=P-S),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){const _=M.target;_.removeEventListener("dispose",g);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class gv{constructor(t={}){const{canvas:e=sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=Kn,this.toneMappingExposure=1;const x=this;let P=!1,S=0,E=0,C=null,w=-1,y=null;const D=new ne,B=new ne;let k=null;const G=new Ft(0);let I=0,U=e.width,Y=e.height,O=1,J=null,it=null;const ot=new ne(0,0,U,Y),Ct=new ne(0,0,U,Y);let kt=!1;const q=new sl;let Q=!1,ht=!1;const K=new ee,st=new ee,gt=new L,Mt=new ne,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function $(){return C===null?O:1}let R=n;function ft(T,F){return e.getContext(T,F)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ja}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",_t,!1),R===null){const F="webgl2";if(R=ft(F,T),R===null)throw ft(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ct,It,wt,Ot,At,A,b,H,et,rt,tt,Ut,vt,bt,Jt,at,Et,Bt,Vt,Tt,Kt,$t,he,N;function pt(){ct=new M0(R),ct.init(),$t=new ov(R,ct),It=new m0(R,ct,t,$t),wt=new iv(R,ct),It.reverseDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),Ot=new b0(R),At=new Vg,A=new rv(R,ct,wt,At,It,$t,Ot),b=new v0(x),H=new y0(x),et=new Lf(R),he=new f0(R,et),rt=new S0(R,et,Ot,he),tt=new T0(R,rt,et,Ot),Vt=new E0(R,It,A),at=new g0(At),Ut=new Hg(x,b,H,ct,It,he,at),vt=new pv(x,At),bt=new Wg,Jt=new Zg(ct),Bt=new d0(x,b,H,wt,tt,u,c),Et=new ev(x,tt,It),N=new mv(R,Ot,It,wt),Tt=new p0(R,ct,Ot),Kt=new w0(R,ct,Ot),Ot.programs=Ut.programs,x.capabilities=It,x.extensions=ct,x.properties=At,x.renderLists=bt,x.shadowMap=Et,x.state=wt,x.info=Ot}pt();const Z=new dv(x,R);this.xr=Z,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const T=ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(U,Y,!1))},this.getSize=function(T){return T.set(U,Y)},this.setSize=function(T,F,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=T,Y=F,e.width=Math.floor(T*O),e.height=Math.floor(F*O),W===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(U*O,Y*O).floor()},this.setDrawingBufferSize=function(T,F,W){U=T,Y=F,O=W,e.width=Math.floor(T*W),e.height=Math.floor(F*W),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(ot)},this.setViewport=function(T,F,W,X){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,F,W,X),wt.viewport(D.copy(ot).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,F,W,X){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,F,W,X),wt.scissor(B.copy(Ct).multiplyScalar(O).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(T){wt.setScissorTest(kt=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){it=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(T=!0,F=!0,W=!0){let X=0;if(T){let z=!1;if(C!==null){const lt=C.texture.format;z=lt===il||lt===nl||lt===el}if(z){const lt=C.texture.type,yt=lt===Nn||lt===gi||lt===Ns||lt===Zi||lt===Ja||lt===Qa,Pt=Bt.getClearColor(),Lt=Bt.getClearAlpha(),Gt=Pt.r,Xt=Pt.g,Dt=Pt.b;yt?(m[0]=Gt,m[1]=Xt,m[2]=Dt,m[3]=Lt,R.clearBufferuiv(R.COLOR,0,m)):(v[0]=Gt,v[1]=Xt,v[2]=Dt,v[3]=Lt,R.clearBufferiv(R.COLOR,0,v))}else X|=R.COLOR_BUFFER_BIT}F&&(X|=R.DEPTH_BUFFER_BIT),W&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),Jt.dispose(),At.dispose(),b.dispose(),H.dispose(),tt.dispose(),he.dispose(),N.dispose(),Ut.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",El),Z.removeEventListener("sessionend",Tl),ei.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=Ot.autoReset,F=Et.enabled,W=Et.autoUpdate,X=Et.needsUpdate,z=Et.type;pt(),Ot.autoReset=T,Et.enabled=F,Et.autoUpdate=W,Et.needsUpdate=X,Et.type=z}function _t(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Wt(T){const F=T.target;F.removeEventListener("dispose",Wt),ve(F)}function ve(T){Ce(T),At.remove(T)}function Ce(T){const F=At.get(T).programs;F!==void 0&&(F.forEach(function(W){Ut.releaseProgram(W)}),T.isShaderMaterial&&Ut.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,W,X,z,lt){F===null&&(F=zt);const yt=z.isMesh&&z.matrixWorld.determinant()<0,Pt=Bu(T,F,W,X,z);wt.setMaterial(X,yt);let Lt=W.index,Gt=1;if(X.wireframe===!0){if(Lt=rt.getWireframeAttribute(W),Lt===void 0)return;Gt=2}const Xt=W.drawRange,Dt=W.attributes.position;let te=Xt.start*Gt,ue=(Xt.start+Xt.count)*Gt;lt!==null&&(te=Math.max(te,lt.start*Gt),ue=Math.min(ue,(lt.start+lt.count)*Gt)),Lt!==null?(te=Math.max(te,0),ue=Math.min(ue,Lt.count)):Dt!=null&&(te=Math.max(te,0),ue=Math.min(ue,Dt.count));const fe=ue-te;if(fe<0||fe===1/0)return;he.setup(z,X,Pt,W,Lt);let Be,ie=Tt;if(Lt!==null&&(Be=et.get(Lt),ie=Kt,ie.setIndex(Be)),z.isMesh)X.wireframe===!0?(wt.setLineWidth(X.wireframeLinewidth*$()),ie.setMode(R.LINES)):ie.setMode(R.TRIANGLES);else if(z.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),wt.setLineWidth(Nt*$()),z.isLineSegments?ie.setMode(R.LINES):z.isLineLoop?ie.setMode(R.LINE_LOOP):ie.setMode(R.LINE_STRIP)}else z.isPoints?ie.setMode(R.POINTS):z.isSprite&&ie.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ie.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ie.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Nt=z._multiDrawStarts,wn=z._multiDrawCounts,se=z._multiDrawCount,sn=Lt?et.get(Lt).bytesPerElement:1,yi=At.get(X).currentProgram.getUniforms();for(let Xe=0;Xe<se;Xe++)yi.setValue(R,"_gl_DrawID",Xe),ie.render(Nt[Xe]/sn,wn[Xe])}else if(z.isInstancedMesh)ie.renderInstances(te,fe,z.count);else if(W.isInstancedBufferGeometry){const Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wn=Math.min(W.instanceCount,Nt);ie.renderInstances(te,fe,wn)}else ie.render(te,fe)};function oe(T,F,W){T.transparent===!0&&T.side===Ae&&T.forceSinglePass===!1?(T.side=Oe,T.needsUpdate=!0,Gs(T,F,W),T.side=Qn,T.needsUpdate=!0,Gs(T,F,W),T.side=Ae):Gs(T,F,W)}this.compile=function(T,F,W=null){W===null&&(W=T),p=Jt.get(W),p.init(F),_.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==W&&T.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const lt=z.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){const Pt=lt[yt];oe(Pt,W,z),X.add(Pt)}else oe(lt,W,z),X.add(lt)}),_.pop(),p=null,X},this.compileAsync=function(T,F,W=null){const X=this.compile(T,F,W);return new Promise(z=>{function lt(){if(X.forEach(function(yt){At.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){z(T);return}setTimeout(lt,10)}ct.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let nn=null;function Sn(T){nn&&nn(T)}function El(){ei.stop()}function Tl(){ei.start()}const ei=new Yh;ei.setAnimationLoop(Sn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(T){nn=T,Z.setAnimationLoop(T),T===null?ei.stop():ei.start()},Z.addEventListener("sessionstart",El),Z.addEventListener("sessionend",Tl),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,F,C),p=Jt.get(T,_.length),p.init(F),_.push(p),st.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(st),ht=this.localClippingEnabled,Q=at.init(this.clippingPlanes,ht),g=bt.get(T,M.length),g.init(),M.push(g),Z.enabled===!0&&Z.isPresenting===!0){const lt=x.xr.getDepthSensingMesh();lt!==null&&ro(lt,F,-1/0,x.sortObjects)}ro(T,F,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(J,it),Rt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Rt&&Bt.addToRenderList(g,T),this.info.render.frame++,Q===!0&&at.beginShadows();const W=p.state.shadowsArray;Et.render(W,T,F),Q===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,z=g.transmissive;if(p.setupLights(),F.isArrayCamera){const lt=F.cameras;if(z.length>0)for(let yt=0,Pt=lt.length;yt<Pt;yt++){const Lt=lt[yt];Cl(X,z,T,Lt)}Rt&&Bt.render(T);for(let yt=0,Pt=lt.length;yt<Pt;yt++){const Lt=lt[yt];Al(g,T,Lt,Lt.viewport)}}else z.length>0&&Cl(X,z,T,F),Rt&&Bt.render(T),Al(g,T,F);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,F),he.resetDefaultState(),w=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],Q===!0&&at.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function ro(T,F,W,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){X&&Mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(st);const yt=tt.update(T),Pt=T.material;Pt.visible&&g.push(T,yt,Pt,W,Mt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const yt=tt.update(T),Pt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Mt.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Mt.copy(yt.boundingSphere.center)),Mt.applyMatrix4(T.matrixWorld).applyMatrix4(st)),Array.isArray(Pt)){const Lt=yt.groups;for(let Gt=0,Xt=Lt.length;Gt<Xt;Gt++){const Dt=Lt[Gt],te=Pt[Dt.materialIndex];te&&te.visible&&g.push(T,yt,te,W,Mt.z,Dt)}}else Pt.visible&&g.push(T,yt,Pt,W,Mt.z,null)}}const lt=T.children;for(let yt=0,Pt=lt.length;yt<Pt;yt++)ro(lt[yt],F,W,X)}function Al(T,F,W,X){const z=T.opaque,lt=T.transmissive,yt=T.transparent;p.setupLightsView(W),Q===!0&&at.setGlobalState(x.clippingPlanes,W),X&&wt.viewport(D.copy(X)),z.length>0&&Vs(z,F,W),lt.length>0&&Vs(lt,F,W),yt.length>0&&Vs(yt,F,W),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Cl(T,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new tn(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Fn:Nn,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const lt=p.state.transmissionRenderTarget[X.id],yt=X.viewport||D;lt.setSize(yt.z,yt.w);const Pt=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(G),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Rt&&Bt.render(W);const Lt=x.toneMapping;x.toneMapping=Kn;const Gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Q===!0&&at.setGlobalState(x.clippingPlanes,X),Vs(T,W,X),A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Dt=0,te=F.length;Dt<te;Dt++){const ue=F[Dt],fe=ue.object,Be=ue.geometry,ie=ue.material,Nt=ue.group;if(ie.side===Ae&&fe.layers.test(X.layers)){const wn=ie.side;ie.side=Oe,ie.needsUpdate=!0,Rl(fe,W,X,Be,ie,Nt),ie.side=wn,ie.needsUpdate=!0,Xt=!0}}Xt===!0&&(A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt))}x.setRenderTarget(Pt),x.setClearColor(G,I),Gt!==void 0&&(X.viewport=Gt),x.toneMapping=Lt}function Vs(T,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let z=0,lt=T.length;z<lt;z++){const yt=T[z],Pt=yt.object,Lt=yt.geometry,Gt=X===null?yt.material:X,Xt=yt.group;Pt.layers.test(W.layers)&&Rl(Pt,F,W,Lt,Gt,Xt)}}function Rl(T,F,W,X,z,lt){T.onBeforeRender(x,F,W,X,z,lt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(x,F,W,X,T,lt),z.transparent===!0&&z.side===Ae&&z.forceSinglePass===!1?(z.side=Oe,z.needsUpdate=!0,x.renderBufferDirect(W,F,X,z,T,lt),z.side=Qn,z.needsUpdate=!0,x.renderBufferDirect(W,F,X,z,T,lt),z.side=Ae):x.renderBufferDirect(W,F,X,z,T,lt),T.onAfterRender(x,F,W,X,z,lt)}function Gs(T,F,W){F.isScene!==!0&&(F=zt);const X=At.get(T),z=p.state.lights,lt=p.state.shadowsArray,yt=z.state.version,Pt=Ut.getParameters(T,z.state,lt,F,W),Lt=Ut.getProgramCacheKey(Pt);let Gt=X.programs;X.environment=T.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(T.isMeshStandardMaterial?H:b).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",Wt),Gt=new Map,X.programs=Gt);let Xt=Gt.get(Lt);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===yt)return Ll(T,Pt),Xt}else Pt.uniforms=Ut.getUniforms(T),T.onBeforeCompile(Pt,x),Xt=Ut.acquireProgram(Pt,Lt),Gt.set(Lt,Xt),X.uniforms=Pt.uniforms;const Dt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=at.uniform),Ll(T,Pt),X.needsLights=Vu(T),X.lightsStateVersion=yt,X.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Xt,X.uniformsList=null,Xt}function Pl(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Pr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Ll(T,F){const W=At.get(T);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Bu(T,F,W,X,z){F.isScene!==!0&&(F=zt),A.resetTextureUnits();const lt=F.fog,yt=X.isMeshStandardMaterial?F.environment:null,Pt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:is,Lt=(X.isMeshStandardMaterial?H:b).get(X.envMap||yt),Gt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color;let fe=Kn;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(fe=x.toneMapping);const Be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ie=Be!==void 0?Be.length:0,Nt=At.get(X),wn=p.state.lights;if(Q===!0&&(ht===!0||T!==y)){const Ke=T===y&&X.id===w;at.setState(X,T,Ke)}let se=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==wn.state.version||Nt.outputColorSpace!==Pt||z.isBatchedMesh&&Nt.batching===!1||!z.isBatchedMesh&&Nt.batching===!0||z.isBatchedMesh&&Nt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Nt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Nt.instancing===!1||!z.isInstancedMesh&&Nt.instancing===!0||z.isSkinnedMesh&&Nt.skinning===!1||!z.isSkinnedMesh&&Nt.skinning===!0||z.isInstancedMesh&&Nt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Nt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Nt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Nt.instancingMorph===!1&&z.morphTexture!==null||Nt.envMap!==Lt||X.fog===!0&&Nt.fog!==lt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==at.numPlanes||Nt.numIntersection!==at.numIntersection)||Nt.vertexAlphas!==Gt||Nt.vertexTangents!==Xt||Nt.morphTargets!==Dt||Nt.morphNormals!==te||Nt.morphColors!==ue||Nt.toneMapping!==fe||Nt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Nt.__version=X.version);let sn=Nt.currentProgram;se===!0&&(sn=Gs(X,F,z));let yi=!1,Xe=!1,ds=!1;const pe=sn.getUniforms(),gn=Nt.uniforms;if(wt.useProgram(sn.program)&&(yi=!0,Xe=!0,ds=!0),X.id!==w&&(w=X.id,Xe=!0),yi||y!==T){wt.buffers.depth.getReversed()?(K.copy(T.projectionMatrix),of(K),af(K),pe.setValue(R,"projectionMatrix",K)):pe.setValue(R,"projectionMatrix",T.projectionMatrix),pe.setValue(R,"viewMatrix",T.matrixWorldInverse);const On=pe.map.cameraPosition;On!==void 0&&On.setValue(R,gt.setFromMatrixPosition(T.matrixWorld)),It.logarithmicDepthBuffer&&pe.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Xe=!0,ds=!0)}if(z.isSkinnedMesh){pe.setOptional(R,z,"bindMatrix"),pe.setOptional(R,z,"bindMatrixInverse");const Ke=z.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),pe.setValue(R,"boneTexture",Ke.boneTexture,A))}z.isBatchedMesh&&(pe.setOptional(R,z,"batchingTexture"),pe.setValue(R,"batchingTexture",z._matricesTexture,A),pe.setOptional(R,z,"batchingIdTexture"),pe.setValue(R,"batchingIdTexture",z._indirectTexture,A),pe.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&pe.setValue(R,"batchingColorTexture",z._colorsTexture,A));const fs=W.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&Vt.update(z,W,sn),(Xe||Nt.receiveShadow!==z.receiveShadow)&&(Nt.receiveShadow=z.receiveShadow,pe.setValue(R,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(gn.envMap.value=Lt,gn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(gn.envMapIntensity.value=F.environmentIntensity),Xe&&(pe.setValue(R,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&Hu(gn,ds),lt&&X.fog===!0&&vt.refreshFogUniforms(gn,lt),vt.refreshMaterialUniforms(gn,X,O,Y,p.state.transmissionRenderTarget[T.id]),Pr.upload(R,Pl(Nt),gn,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Pr.upload(R,Pl(Nt),gn,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(R,"center",z.center),pe.setValue(R,"modelViewMatrix",z.modelViewMatrix),pe.setValue(R,"normalMatrix",z.normalMatrix),pe.setValue(R,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ke=X.uniformsGroups;for(let On=0,kn=Ke.length;On<kn;On++){const Dl=Ke[On];N.update(Dl,sn),N.bind(Dl,sn)}}return sn}function Hu(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Vu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,F,W){At.get(T.texture).__webglTexture=F,At.get(T.depthTexture).__webglTexture=W;const X=At.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const W=At.get(T);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,W=0){C=T,S=F,E=W;let X=!0,z=null,lt=!1,yt=!1;if(T){const Lt=At.get(T);if(Lt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Lt.__hasExternalTextures)A.rebindTextures(T,At.get(T.texture).__webglTexture,At.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Dt=T.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&At.has(Dt)&&(T.width!==Dt.image.width||T.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}const Gt=T.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(yt=!0);const Xt=At.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?z=Xt[F][W]:z=Xt[F],lt=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?z=At.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?z=Xt[W]:z=Xt,D.copy(T.viewport),B.copy(T.scissor),k=T.scissorTest}else D.copy(ot).multiplyScalar(O).floor(),B.copy(Ct).multiplyScalar(O).floor(),k=kt;if(wt.bindFramebuffer(R.FRAMEBUFFER,z)&&X&&wt.drawBuffers(T,z),wt.viewport(D),wt.scissor(B),wt.setScissorTest(k),lt){const Lt=At.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Lt.__webglTexture,W)}else if(yt){const Lt=At.get(T.texture),Gt=F||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Lt.__webglTexture,W||0,Gt)}w=-1},this.readRenderTargetPixels=function(T,F,W,X,z,lt,yt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){wt.bindFramebuffer(R.FRAMEBUFFER,Pt);try{const Lt=T.texture,Gt=Lt.format,Xt=Lt.type;if(!It.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&W>=0&&W<=T.height-z&&R.readPixels(F,W,X,z,$t.convert(Gt),$t.convert(Xt),lt)}finally{const Lt=C!==null?At.get(C).__webglFramebuffer:null;wt.bindFramebuffer(R.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,F,W,X,z,lt,yt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=At.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){const Lt=T.texture,Gt=Lt.format,Xt=Lt.type;if(!It.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-X&&W>=0&&W<=T.height-z){wt.bindFramebuffer(R.FRAMEBUFFER,Pt);const Dt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Dt),R.bufferData(R.PIXEL_PACK_BUFFER,lt.byteLength,R.STREAM_READ),R.readPixels(F,W,X,z,$t.convert(Gt),$t.convert(Xt),0);const te=C!==null?At.get(C).__webglFramebuffer:null;wt.bindFramebuffer(R.FRAMEBUFFER,te);const ue=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await rf(R,ue,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Dt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,lt),R.deleteBuffer(Dt),R.deleteSync(ue),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,W=0){T.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-W),z=Math.floor(T.image.width*X),lt=Math.floor(T.image.height*X),yt=F!==null?F.x:0,Pt=F!==null?F.y:0;A.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,yt,Pt,z,lt),wt.unbindTexture()},this.copyTextureToTexture=function(T,F,W=null,X=null,z=0){T.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],F=arguments[2],z=arguments[3]||0,W=null);let lt,yt,Pt,Lt,Gt,Xt,Dt,te,ue;const fe=T.isCompressedTexture?T.mipmaps[z]:T.image;W!==null?(lt=W.max.x-W.min.x,yt=W.max.y-W.min.y,Pt=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,Gt=W.min.y,Xt=W.isBox3?W.min.z:0):(lt=fe.width,yt=fe.height,Pt=fe.depth||1,Lt=0,Gt=0,Xt=0),X!==null?(Dt=X.x,te=X.y,ue=X.z):(Dt=0,te=0,ue=0);const Be=$t.convert(F.format),ie=$t.convert(F.type);let Nt;F.isData3DTexture?(A.setTexture3D(F,0),Nt=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Nt=R.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Nt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const wn=R.getParameter(R.UNPACK_ROW_LENGTH),se=R.getParameter(R.UNPACK_IMAGE_HEIGHT),sn=R.getParameter(R.UNPACK_SKIP_PIXELS),yi=R.getParameter(R.UNPACK_SKIP_ROWS),Xe=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,fe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,fe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Lt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Gt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xt);const ds=T.isDataArrayTexture||T.isData3DTexture,pe=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const gn=At.get(T),fs=At.get(F),Ke=At.get(gn.__renderTarget),On=At.get(fs.__renderTarget);wt.bindFramebuffer(R.READ_FRAMEBUFFER,Ke.__webglFramebuffer),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let kn=0;kn<Pt;kn++)ds&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,At.get(T).__webglTexture,z,Xt+kn),T.isDepthTexture?(pe&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,At.get(F).__webglTexture,z,ue+kn),R.blitFramebuffer(Lt,Gt,lt,yt,Dt,te,lt,yt,R.DEPTH_BUFFER_BIT,R.NEAREST)):pe?R.copyTexSubImage3D(Nt,z,Dt,te,ue+kn,Lt,Gt,lt,yt):R.copyTexSubImage2D(Nt,z,Dt,te,ue+kn,Lt,Gt,lt,yt);wt.bindFramebuffer(R.READ_FRAMEBUFFER,null),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else pe?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Nt,z,Dt,te,ue,lt,yt,Pt,Be,ie,fe.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(Nt,z,Dt,te,ue,lt,yt,Pt,Be,fe.data):R.texSubImage3D(Nt,z,Dt,te,ue,lt,yt,Pt,Be,ie,fe):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,z,Dt,te,lt,yt,Be,ie,fe.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,z,Dt,te,fe.width,fe.height,Be,fe.data):R.texSubImage2D(R.TEXTURE_2D,z,Dt,te,lt,yt,Be,ie,fe);R.pixelStorei(R.UNPACK_ROW_LENGTH,wn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,se),R.pixelStorei(R.UNPACK_SKIP_PIXELS,sn),R.pixelStorei(R.UNPACK_SKIP_ROWS,yi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xe),z===0&&F.generateMipmaps&&R.generateMipmap(Nt),wt.unbindTexture()},this.copyTextureToTexture3D=function(T,F,W=null,X=null,z=0){return T.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],F=arguments[3],z=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,W,X,z)},this.initRenderTarget=function(T){At.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,wt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}class Fs extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const dr=new L,Gc=new L;class vv extends _e{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,s=e.length;n<s;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const s=this.levels;let r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){dr.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(dr);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){dr.setFromMatrixPosition(t.matrixWorld),Gc.setFromMatrixPosition(this.matrixWorld);const n=dr.distanceTo(Gc)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}}class Qh extends Ie{constructor(t=null,e=1,n=1,s,r,o,a,c,l=je,h=je,d,f){super(null,o,a,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fi=new ee,Wc=new ee,fr=[],Xc=new _i,xv=new ee,_s=new ce,ys=new as;class Oi extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),Xc.copy(t.boundingBox).applyMatrix4(Fi),this.boundingBox.union(Xc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),ys.copy(t.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),t.ray.intersectsSphere(ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fi),Wc.multiplyMatrices(n,Fi),_s.matrixWorld=Wc,_s.raycast(t,fr);for(let o=0,a=fr.length;o<a;o++){const c=fr[o];c.instanceId=r,c.object=this,e.push(c)}fr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qh(new Float32Array(s*this.count),s,this.count,tl,dn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Hr extends ls{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vr=new L,Gr=new L,qc=new ee,Ms=new Bh,pr=new as,Oo=new L,$c=new L;class _v extends _e{constructor(t=new me,e=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vr.fromBufferAttribute(e,s-1),Gr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vr.distanceTo(Gr);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(s),pr.radius+=r,t.ray.intersectsSphere(pr)===!1)return;qc.copy(s).invert(),Ms.copy(t.ray).applyMatrix4(qc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=u,g=m-1;v<g;v+=l){const p=h.getX(v),M=h.getX(v+1),_=mr(this,t,Ms,c,p,M);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(u),p=mr(this,t,Ms,c,v,g);p&&e.push(p)}}else{const u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=u,g=m-1;v<g;v+=l){const p=mr(this,t,Ms,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=mr(this,t,Ms,c,m-1,u);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Vr.fromBufferAttribute(o,s),Gr.fromBufferAttribute(o,r),e.distanceSqToSegment(Vr,Gr,Oo,$c)>n)return;Oo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Oo);if(!(c<t.near||c>t.far))return{distance:c,point:$c.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Yc=new L,jc=new L;class ki extends _v{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yc.fromBufferAttribute(e,s),jc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yc.distanceTo(jc);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tu extends Ie{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ut:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],o=[],a=new L,c=new ee;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(De(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(De(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class al extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yv extends al{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ll(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const gr=new L,ko=new ll,Bo=new ll,Ho=new ll;class Mv extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(gr.subVectors(s[0],s[1]).add(s[0]),l=gr);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ko.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,m,v,g),Bo.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,m,v,g),Ho.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(ko.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Bo.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Ho.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(ko.calc(c),Bo.calc(c),Ho.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Sv(i,t){const e=1-i;return e*e*t}function wv(i,t){return 2*(1-i)*i*t}function bv(i,t){return i*i*t}function Ps(i,t,e,n){return Sv(i,t)+wv(i,e)+bv(i,n)}function Ev(i,t){const e=1-i;return e*e*e*t}function Tv(i,t){const e=1-i;return 3*e*e*i*t}function Av(i,t){return 3*(1-i)*i*i*t}function Cv(i,t){return i*i*i*t}function Ls(i,t,e,n,s){return Ev(i,t)+Tv(i,e)+Av(i,n)+Cv(i,s)}class eu extends Mn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,s.x,r.x,o.x,a.x),Ls(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rv extends Mn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,s.x,r.x,o.x,a.x),Ls(t,s.y,r.y,o.y,a.y),Ls(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nu extends Mn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pv extends Mn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class iu extends Mn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lv extends Mn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y),Ps(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class su extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Zc(a,c.x,l.x,h.x,d.x),Zc(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var Kc=Object.freeze({__proto__:null,ArcCurve:yv,CatmullRomCurve3:Mv,CubicBezierCurve:eu,CubicBezierCurve3:Rv,EllipseCurve:al,LineCurve:nu,LineCurve3:Pv,QuadraticBezierCurve:iu,QuadraticBezierCurve3:Lv,SplineCurve:su});class Dv extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Kc[s.type]().fromJSON(s))}return this}}class Jc extends Dv{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new nu(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new iu(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new eu(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new su(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new al(t,e,n,s,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class cl extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class vi extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let m=0;const v=[],g=n/2;let p=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(u,2));function M(){const x=new L,P=new L;let S=0;const E=(e-t)/n;for(let C=0;C<=r;C++){const w=[],y=C/r,D=y*(e-t)+t;for(let B=0;B<=s;B++){const k=B/s,G=k*c+a,I=Math.sin(G),U=Math.cos(G);P.x=D*I,P.y=-y*n+g,P.z=D*U,d.push(P.x,P.y,P.z),x.set(I,E,U).normalize(),f.push(x.x,x.y,x.z),u.push(k,1-y),w.push(m++)}v.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){const y=v[w][C],D=v[w+1][C],B=v[w+1][C+1],k=v[w][C+1];(t>0||w!==0)&&(h.push(y,D,k),S+=3),(e>0||w!==r-1)&&(h.push(D,B,k),S+=3)}l.addGroup(p,S,0),p+=S}function _(x){const P=m,S=new ut,E=new L;let C=0;const w=x===!0?t:e,y=x===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,g*y,0),f.push(0,y,0),u.push(.5,.5),m++;const D=m;for(let B=0;B<=s;B++){const G=B/s*c+a,I=Math.cos(G),U=Math.sin(G);E.x=w*U,E.y=g*y,E.z=w*I,d.push(E.x,E.y,E.z),f.push(0,y,0),S.x=I*.5+.5,S.y=U*.5*y+.5,u.push(S.x,S.y),m++}for(let B=0;B<s;B++){const k=P+B,G=D+B;x===!0?h.push(G,G+1,k):h.push(G+1,G,k),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hl extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const _=new L,x=new L,P=new L;for(let S=0;S<e.length;S+=3)u(e[S+0],_),u(e[S+1],x),u(e[S+2],P),c(_,x,P,M)}function c(M,_,x,P){const S=P+1,E=[];for(let C=0;C<=S;C++){E[C]=[];const w=M.clone().lerp(x,C/S),y=_.clone().lerp(x,C/S),D=S-C;for(let B=0;B<=D;B++)B===0&&C===S?E[C][B]=w:E[C][B]=w.clone().lerp(y,B/D)}for(let C=0;C<S;C++)for(let w=0;w<2*(S-C)-1;w++){const y=Math.floor(w/2);w%2===0?(f(E[C][y+1]),f(E[C+1][y]),f(E[C][y])):(f(E[C][y+1]),f(E[C+1][y+1]),f(E[C+1][y]))}}function l(M){const _=new L;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(M),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const M=new L;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const x=g(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;o.push(x,1-P)}m(),d()}function d(){for(let M=0;M<o.length;M+=6){const _=o[M+0],x=o[M+2],P=o[M+4],S=Math.max(_,x,P),E=Math.min(_,x,P);S>.9&&E<.1&&(_<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function u(M,_){const x=M*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function m(){const M=new L,_=new L,x=new L,P=new L,S=new ut,E=new ut,C=new ut;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),S.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),P.copy(M).add(_).add(x).divideScalar(3);const D=g(P);v(S,y+0,M,D),v(E,y+2,_,D),v(C,y+4,x,D)}}function v(M,_,x,P){P<0&&M.x===1&&(o[_]=M.x-1),x.x===0&&x.z===0&&(o[_]=P/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.vertices,t.indices,t.radius,t.details)}}class ul extends Jc{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Jc().fromJSON(s))}return this}}const Iv={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ru(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,f,u;if(n&&(r=Ov(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)d=i[m],f=i[m+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return zs(r,o,e,a,c,u,0),o}};function ru(i,t,e,n,s){let r,o;if(s===jv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Qc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Qc(r,i[r],i[r+1],o);return o&&Jr(o,o.next)&&(ks(o),o=o.next),o}function xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jr(e,e.next)||ge(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Gv(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Nv(i,n,s,r):Uv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ks(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Fv(xi(i),t,e),zs(i,t,e,n,s,r,2)):o===2&&zv(i,t,e,n,s,r):zs(xi(i),t,e,n,s,r,1);break}}}function Uv(i){const t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&Bi(s,a,r,c,o,l,m.x,m.y)&&ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Nv(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ge(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,f=o.y,u=a<c?a<l?a:l:c<l?c:l,m=h<d?h<f?h:f:d<f?d:f,v=a>c?a>l?a:l:c>l?c:l,g=h>d?h>f?h:f:d>f?d:f,p=Ba(u,m,t,e,n),M=Ba(v,g,t,e,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=M;){if(_.x>=u&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Bi(a,h,c,d,l,f,_.x,_.y)&&ge(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Bi(a,h,c,d,l,f,x.x,x.y)&&ge(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=u&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Bi(a,h,c,d,l,f,_.x,_.y)&&ge(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Bi(a,h,c,d,l,f,x.x,x.y)&&ge(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Fv(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Jr(s,r)&&ou(s,n,n.next,r)&&Os(s,r)&&Os(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=i=r),n=n.next}while(n!==i);return xi(n)}function zv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qv(o,a)){let c=au(o,a);o=xi(o,o.next),c=xi(c,c.next),zs(o,t,e,n,s,r,0),zs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ov(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ru(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Xv(l));for(s.sort(kv),r=0;r<s.length;r++)e=Bv(s[r],e);return e}function kv(i,t){return i.x-t.x}function Bv(i,t){const e=Hv(i,t);if(!e)return t;const n=au(e,i);return xi(n,n.next),xi(e,e.next)}function Hv(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Bi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Os(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Vv(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Vv(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function Gv(i,t,e,n){let s=i;do s.z===0&&(s.z=Ba(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wv(s)}function Wv(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Ba(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$v(i,t)&&(Os(i,t)&&Os(t,i)&&Yv(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Jr(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jr(i,t){return i.x===t.x&&i.y===t.y}function ou(i,t,e,n){const s=xr(ge(i,t,e)),r=xr(ge(i,t,n)),o=xr(ge(e,n,i)),a=xr(ge(e,n,t));return!!(s!==r&&o!==a||s===0&&vr(i,e,t)||r===0&&vr(i,n,t)||o===0&&vr(e,i,n)||a===0&&vr(e,t,n))}function vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xr(i){return i>0?1:i<0?-1:0}function $v(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Os(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function Yv(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function au(i,t){const e=new Ha(i.i,i.x,i.y),n=new Ha(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qc(i,t,e,n){const s=new Ha(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ha(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Ds{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ds.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];th(t),eh(n,t);let o=t.length;e.forEach(th);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,eh(n,e[c]);const a=Iv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function th(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function eh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Hs extends hl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hs(t.radius,t.detail)}}class Qr extends me{constructor(t=new ul([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function l(h){const d=s.length/3,f=h.extractPoints(e);let u=f.shape;const m=f.holes;Ds.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];Ds.isClockWise(M)===!0&&(m[g]=M.reverse())}const v=Ds.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];u=u.concat(M)}for(let g=0,p=u.length;g<p;g++){const M=u[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,p=v.length;g<p;g++){const M=v[g],_=M[0]+d,x=M[1]+d,P=M[2]+d;n.push(_,x,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Zv(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Qr(n,t.curveSegments)}}function Zv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class to extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new L,f=new L,u=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const M=[],_=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const S=P/e;d.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(S+x,1-_),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const _=h[p][M+1],x=h[p][M],P=h[p+1][M],S=h[p+1][M+1];(p!==0||o>0)&&u.push(_,x,S),(p!==n-1||c<Math.PI)&&u.push(x,P,S)}this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new to(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wr extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,d=new L,f=new L;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){const v=m/s*r,g=u/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){const v=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,M=(s+1)*u+m;o.push(v,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Te extends ls{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nh,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dl extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kv extends dl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vo=new ee,nh=new L,ih=new L;class lu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(nh),ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ih),e.updateMatrixWorld(),Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const sh=new ee,Ss=new L,Go=new L;class Jv extends lu{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ss.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ss),Go.copy(n.position),Go.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Go),n.updateMatrixWorld(),s.makeTranslation(-Ss.x,-Ss.y,-Ss.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh)}}class Qv extends dl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class tx extends lu{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ex extends dl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new tx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nx extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ja);const Lr=Math.PI*2,eo=9.81,mt=(i,t,e)=>i<t?t:i>e?e:i,Ue=(i,t,e)=>i+(t-i)*e,Ye=(i,t,e)=>{const n=mt((e-i)/(t-i),0,1);return n*n*(3-2*n)},xe=i=>{let t=i%Lr;return t>Math.PI&&(t-=Lr),t<=-Math.PI&&(t+=Lr),t},jt=(i,t,e,n)=>Math.hypot(i-e,t-n);class yn{state;constructor(t){this.state=t>>>0}next(){this.state=this.state+1831565813>>>0;let t=this.state;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}chance(t){return this.next()<t}}function _r(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function ix(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Ue(Ue(_r(e,n),_r(e+1,n),o),Ue(_r(e,n+1),_r(e+1,n+1),o),a)}function Xi(i,t,e=4){let n=0,s=.5,r=0;for(let o=0;o<e;o++)n+=ix(i,t)*s,r+=s,i=i*2.03+17.1,t=t*2.03+9.7,s*=.5;return n/r}const Ht={sloop:{id:"sloop",length:22,beam:6.6,free:2.1,draft:2.1,hull:420,speed:13.5,inertia:6,turn:.36,guns:4,reload:6,crew:30,cargo:140,price:0,castle:1.1,masts:[{at:.04,height:23,squares:0}]},brigantine:{id:"brigantine",length:30,beam:8.4,free:2.6,draft:2.7,hull:720,speed:13,inertia:9,turn:.28,guns:7,reload:7,crew:60,cargo:200,price:2400,castle:1.7,masts:[{at:.17,height:27,squares:3},{at:-.19,height:29,squares:0}]},merchant:{id:"merchant",length:32,beam:10,free:3.2,draft:3.3,hull:760,speed:9,inertia:14,turn:.18,guns:3,reload:10,crew:32,cargo:420,price:3e3,castle:2.6,masts:[{at:.21,height:24,squares:2},{at:-.05,height:27,squares:2},{at:-.31,height:18,squares:0}]},frigate:{id:"frigate",length:42,beam:11,free:3.5,draft:3.6,hull:1300,speed:14,inertia:13,turn:.22,guns:13,reload:8,crew:140,cargo:320,price:7500,castle:1.9,masts:[{at:.26,height:34,squares:3},{at:0,height:39,squares:3},{at:-.27,height:29,squares:2}]},galleon:{id:"galleon",length:48,beam:13.6,free:4.4,draft:4.2,hull:2100,speed:10.5,inertia:18,turn:.15,guns:16,reload:10,crew:190,cargo:500,price:14e3,castle:4.2,masts:[{at:.27,height:35,squares:3},{at:.02,height:42,squares:3},{at:-.26,height:30,squares:2}]},warship:{id:"warship",length:58,beam:15.4,free:5.4,draft:5,hull:3200,speed:11.5,inertia:22,turn:.13,guns:22,reload:11,crew:320,cargo:480,price:28e3,castle:3,masts:[{at:.27,height:43,squares:4},{at:.02,height:50,squares:4},{at:-.26,height:37,squares:3}]}},sx=["sloop","brigantine","merchant","frigate","galleon","warship"];function Bs(i){if(i>=.5||i<=-.5)return i>=.5?.02:.62;if(i>.12){const t=(i-.12)/.38;return Math.max(.02,Math.pow(Math.max(0,1-Math.pow(t,2.1)),.62))}if(i<-.2){const t=(-.2-i)/.3;return 1-.38*t*t}return 1}const Is=5200,Dr=-34,ke=[{id:"gallows",kind:"haven",x:0,z:0,r:230,peak:62,danger:0,seed:11},{id:"ambergate",kind:"port",x:1750,z:-850,r:250,peak:48,danger:0,seed:23},{id:"mangrove",kind:"tropical",x:-900,z:1150,r:200,peak:55,danger:0,seed:31},{id:"teeth",kind:"rocky",x:950,z:1500,r:170,peak:88,danger:1,seed:47},{id:"bastion",kind:"fort",x:2700,z:850,r:190,peak:40,danger:2,seed:53},{id:"palmreach",kind:"tropical",x:-2150,z:-500,r:260,peak:70,danger:1,seed:61},{id:"hollow",kind:"cave",x:-650,z:-1900,r:210,peak:96,danger:1,seed:71},{id:"saltmere",kind:"ruins",x:1100,z:-2600,r:220,peak:52,danger:2,seed:83},{id:"graveyard",kind:"wreck",x:-2500,z:1900,r:150,peak:20,danger:2,seed:97},{id:"blackreef",kind:"hideout",x:-3300,z:-2300,r:240,peak:104,danger:3,seed:101},{id:"crownwatch",kind:"fort",x:3200,z:-2700,r:210,peak:58,danger:3,seed:113},{id:"widow",kind:"rocky",x:600,z:3300,r:190,peak:110,danger:3,seed:127}],Qe=i=>ke.find(t=>t.id===i);function Le(i,t,e){const n=t-i.x,s=e-i.z,r=Math.hypot(n,s);if(r>i.r*1.7)return Dr;const o=Math.atan2(s,n),a=.72+.55*Xi(Math.cos(o)*1.7+i.seed,Math.sin(o)*1.7-i.seed,3),c=r/(i.r*a),l=Dr+(Dr*-1+2.2)*(1-Ye(.92,1.45,c)),h=i.kind==="rocky"||i.kind==="cave"||i.kind==="hideout",d=1-Ye(h?.45:.25,.9,c),f=Xi(t*.016+i.seed,e*.016,4),u=h?1-Math.abs(Xi(t*.028,e*.028+i.seed,4)*2-1):f,m=d*i.peak*mt(.15+(h?u*u:f*f*1.9),0,1.1);return l+m}function cn(i,t){let e=Dr;for(const n of ke)e=Math.max(e,Le(n,i,t));return e}function Xr(i,t,e=90){let n=i.r*.7;const s=Math.cos(t),r=Math.sin(t);for(;n<i.r*2&&Le(i,i.x+s*n,i.z+r*n)>-9;)n+=8;return{x:i.x+s*(n+e),z:i.z+r*(n+e)}}const cu=[{id:"fort-bastion",islandId:"bastion",angle:Math.PI*.85,guns:5,hp:700},{id:"fort-crownwatch",islandId:"crownwatch",angle:Math.PI*.75,guns:7,hp:1100}];function hu(i){const t=Qe(i.islandId),e=Math.cos(i.angle),n=Math.sin(i.angle);let s=t.r*1.5;for(;s>20&&Le(t,t.x+e*s,t.z+n*s)<4;)s-=4;const r=t.x+e*s,o=t.z+n*s;return{x:r,y:Math.max(4,Le(t,r,o)),z:o}}const Va=[{length:173,amp:.95,dir:0,steep:.55},{length:101,amp:.55,dir:.42,steep:.6},{length:63,amp:.34,dir:-.55,steep:.65},{length:39,amp:.21,dir:.78,steep:.7},{length:24,amp:.13,dir:-.25,steep:.72},{length:15,amp:.082,dir:1.15,steep:.72},{length:9.2,amp:.05,dir:-1.05,steep:.7},{length:5.7,amp:.03,dir:.2,steep:.65}],Ga=.7;function fl(i){return Va.map((t,e)=>{const n=Lr/t.length,s=e<3?i:.45+i*.55,r=t.amp*s,o=Math.min(t.steep/(n*Math.max(r,.001)*Va.length),1.6)*mt(.45+i*.3,0,1);return{dx:Math.sin(Ga+t.dir),dz:Math.cos(Ga+t.dir),k:n,w:Math.sqrt(eo*n),amp:r,q:o}})}function rx(i,t){let e=1;for(const n of ke){const s=Math.hypot(i-n.x,t-n.z),r=mt((s-n.r*.95)/(n.r*1.1),0,1);e=Math.min(e,.18+.82*r*r*(3-2*r))}return e}function pn(i,t,e,n){const s=rx(t,e);let r=t,o=e,a=0;for(let c=0;c<3;c++){let l=0,h=0;a=0;for(const d of i){const f=d.k*(d.dx*r+d.dz*o)-d.w*n,u=d.amp*s,m=Math.cos(f);l+=d.q*u*d.dx*m,h+=d.q*u*d.dz*m,a+=u*Math.sin(f)}r=t-l,o=e-h}return a}const rh=[0,.42,.72,1],ox=[-.4,-.2,0,.2,.4],ax=[-.42,0,.42],Qi=(i,t,e)=>t===i.player?i.profile.upgrades[e]:0;function lx(i){const t=Math.abs(i);return t>2.62?.06:t>2.1?Ue(.62,.06,(t-2.1)/.52):t>1?Ue(1,.62,(t-1)/1.1):Ue(.82,1,t)}const uu=i=>mt(i*.5,-1.05,1.05);function cx(i){const t=Ht[i.cls];let e=0,n=0;return t.masts.forEach((s,r)=>{n+=s.height,e+=s.height*((i.masts[r]??0)>0?1:0)}),e/n*Ue(.2,1,i.sails)}function du(i){return i.vx*Math.sin(i.heading)+i.vz*Math.cos(i.heading)}function hx(i,t,e){const n=Ht[t.cls],s=Math.sin(t.heading),r=Math.cos(t.heading);let o=t.vx*s+t.vz*r,a=t.vx*r-t.vz*s;const c=t.sinking===0,l=xe(i.weather.windHeading-t.heading),h=uu(l),d=t.controls.trim??h,f=.5*mt(t.crew/n.crew,.35,1);t.yard+=mt(d-t.yard,-f*e,f*e),t.trimEfficiency=mt(1-Math.abs(t.yard-h)*.9,.25,1),t.sailSet+=mt((c?t.controls.sail:0)-t.sailSet,-e*.9,e*.9);const u=Ue(rh[Math.floor(t.sailSet)]??1,rh[Math.ceil(t.sailSet)]??1,t.sailSet%1),m=mt(i.weather.windSpeed/11,.35,1.45),v=1+Qi(i,t,"sails")*.07,g=1-mt(t.water,0,1)*.55;let p=n.speed*v*g*m*lx(l)*t.trimEfficiency*u*cx(t);(t.controls.anchor||t.aground||!c)&&(p=0);const M=p>o?1/n.inertia:1/(n.inertia*(t.controls.anchor?.22:1.5));o+=(p-o)*M*e,a+=-a*mt(e*(t.controls.anchor?2:.9),0,1),a+=Math.sin(l)*u*i.weather.windSpeed*.006*e*(t.controls.anchor?0:1);const _=c?t.controls.helm:0;t.rudder+=mt(_-t.rudder,-e*1.4,e*1.4);const x=mt(Math.abs(o)/(n.speed*.45),.16,1)*Ue(.25,1,t.rudderHp),P=1+Qi(i,t,"rudder")*.1,S=-t.rudder*n.turn*P*x*(o<-.3?-1:1)*(t.aground?.3:1);t.yawRate+=(S-t.yawRate)*mt(e*(3/Math.sqrt(n.inertia)),0,1),t.heading=xe(t.heading+t.yawRate*e);const E=Math.sin(t.heading),C=Math.cos(t.heading);t.vx=o*E+a*C,t.vz=o*C-a*E;const w=t.x+t.vx*e,y=t.z+t.vz*e,D=w+E*n.length*.46,B=y+C*n.length*.46,k=o<0?-1:1,G=k>0?D:w-E*n.length*.46,I=k>0?B:y-C*n.length*.46;if(cn(G,I)>-n.draft||cn(w,y)>-n.draft){const U=Math.abs(o);!t.aground&&U>2.5&&(t.hp-=U*U*.9,t.leaks+=1,i.events.push({kind:"aground",x:G,y:0,z:I,size:U,ship:t.id})),t.aground=!0,t.vx*=-.25,t.vz*=-.25;const Y=cn(t.x+25,t.z)-cn(t.x-25,t.z),O=cn(t.x,t.z+25)-cn(t.x,t.z-25),J=Math.hypot(Y,O)||1;t.x-=Y/J*e*3,t.z-=O/J*e*3}else t.x=w,t.z=y,t.aground=!1;fu(i,t,l,u,e)}function fu(i,t,e,n,s){const r=Ht[t.cls],o=Math.sin(t.heading),a=Math.cos(t.heading);let c=0,l=0,h=0,d=0,f=0,u=0;for(const C of ox){const w=r.beam/2*Bs(C),y=C*r.length;for(const D of ax){const B=D*2*w,k=Bs(C),G=t.x+y*o+B*a,I=t.z+y*a-B*o,U=pn(i.waves,G,I,i.time),Y=t.y+y*Math.sin(t.pitch)+B*Math.sin(t.roll),O=mt(U-Y,-r.draft,r.free);c+=O*k,l+=O*k*y,h+=O*k*B,d+=k,f+=k*y*y,u+=k*B*B}}const m=eo/(r.draft*.55),v=t.sinking>0?t.sinking*.09:0,g=t.water*r.free*.8+v*r.free,p=(c/d-g)*m;t.vy+=(p-t.vy*1.5)*s,t.y+=t.vy*s;const M=l/f*m*.75;t.pitchRate+=(M-t.pitchRate*1.5)*s,t.pitch=mt(t.pitch+t.pitchRate*s,-.5,.5);const _=Math.sin(e)*n*mt(i.weather.windSpeed/14,0,1.6)*.16,x=t.yawRate*du(t)*.012,P=t.sinking>0?Math.min(.9,t.sinking*.05)*(t.id%2?1:-1):t.water*.18,S=(t.recoil.port<1?-(1-t.recoil.port):0)+(t.recoil.starboard<1?1-t.recoil.starboard:0),E=h/u*m*.55+(_+x+P+S*.05-t.roll*.15)*2.2;t.rollRate+=(E-t.rollRate*1.1)*s,t.roll=mt(t.roll+t.rollRate*s,-.9,.9)}const us={round:{speed:112,drag:7e-4,damage:27,pellets:1,spread:.011},chain:{speed:88,drag:.0012,damage:8,pellets:1,spread:.018},grape:{speed:84,drag:.0028,damage:3.2,pellets:6,spread:.055},shell:{speed:98,drag:9e-4,damage:34,pellets:1,spread:.016}},ux=.27,pl=.62,ml=i=>Math.max(1,Ht[i.cls].guns-Math.floor(i.gunsLost/2)),pu=(i,t)=>Ht[t.cls].reload*(1-Qi(i,t,"reload")*.09)*(1+1.4*mt(1-t.crew/(Ht[t.cls].crew*.7),0,1));function mu(i,t,e){const n=Ht[i.cls],s=-.3+.6*(e+.5)/n.guns,o=(t==="port"?1:-1)*(n.beam/2)*Bs(s),a=s*n.length,c=Math.sin(i.heading),l=Math.cos(i.heading);return{x:i.x+a*c+o*l,y:i.y+n.free*.72+a*Math.sin(i.pitch)+o*Math.sin(i.roll),z:i.z+a*l-o*c}}function ts(i,t,e){const n=Math.atan2(t-i.x,e-i.z),s=xe(n-i.heading);return{side:s>0?"port":"starboard",off:Math.abs(Math.abs(s)-Math.PI/2),angle:n}}function dx(i,t,e){const n=us[i];let s=0,r=0,o=Math.cos(t)*n.speed,a=Math.sin(t)*n.speed;const c=1/30;for(let l=0;l<300&&s<e;l++){const h=Math.hypot(o,a);if(o-=n.drag*h*o*c,a-=(n.drag*h*a+eo)*c,s+=o*c,r+=a*c,r<-60)break}return s>=e?r:-1e3}function gu(i,t,e){let n=-.12,s=ux;for(let r=0;r<16;r++){const o=(n+s)/2;dx(i,o,t)<e?n=o:s=o}return(n+s)/2}function vu(i,t,e,n,s,r){if(t.sinking>0||t.boarding!==null)return!1;const o=ts(t,n,r);if(o.off>pl||t.reload[o.side]>0)return!1;let a=ml(t);if(t===i.player){if(a=Math.min(a,i.profile.ammo[e]),a<=0)return i.events.push({kind:"empty",x:t.x,y:t.y,z:t.z,size:1,ship:t.id}),!1;i.profile.ammo[e]-=a}t.reload[o.side]=pu(i,t),t.recoil[o.side]=0;for(let c=0;c<a;c++)i.pending.push({delay:c*.05+i.rng.range(0,.08),ship:t.id,side:o.side,gun:c,ammo:e,tx:n,ty:s,tz:r});return!0}function fx(i,t){for(const e of i.pending){if(e.delay-=t,e.delay>0)continue;const n=i.ships.find(f=>f.id===e.ship);if(!n||n.sinking>0)continue;const s=us[e.ammo],r=mu(n,e.side,e.gun),o=jt(r.x,r.z,e.tx,e.tz),a=ts(n,e.tx,e.tz),c=o>1?Math.atan2(e.tx-r.x,e.tz-r.z):a.angle,l=(e.side==="port"?1:-1)*n.rollRate*.09,h=gu(e.ammo,o,e.ty-r.y)+l,d=s.damage*(1+Qi(i,n,"guns")*.12);for(let f=0;f<s.pellets;f++){const u=c+i.rng.range(-s.spread,s.spread),m=h+i.rng.range(-s.spread,s.spread)*.45,v=s.speed*i.rng.range(.97,1.03);i.balls.push({id:i.nextId++,ammo:e.ammo,owner:n.id,faction:n.faction,x:r.x,y:r.y,z:r.z,vx:Math.sin(u)*Math.cos(m)*v+n.vx,vy:Math.sin(m)*v,vz:Math.cos(u)*Math.cos(m)*v+n.vz,life:12,damage:d,hitSails:[]})}i.events.push({kind:"fire",x:r.x,y:r.y,z:r.z,size:Math.atan2(Math.sin(c),Math.cos(c)),ship:n.id})}i.pending=i.pending.filter(e=>e.delay>0)}function Ir(i,t,e){t.crew=Math.max(0,t.crew-e),t===i.player&&(i.profile.morale=mt(i.profile.morale-e*.4,0,100))}function Wa(i,t,e,n){t.fires.length>=4||!i.rng.chance(n)||(t.fires.push({at:mt(e,-.45,.45),heat:.35}),i.events.push({kind:"ignite",x:t.x,y:t.y,z:t.z,size:1,ship:t.id}))}function di(i,t,e){const n=1-Qi(i,t,"hull")*.1;t.hp=Math.max(0,t.hp-e*n)}function Wo(i,t,e){if(!(e!==i.player.id||t===i.player)){t.byPlayer=!0;for(const n of i.ships)(n===t||n.faction===t.faction&&jt(n.x,n.z,t.x,t.z)<700)&&(n.ai.hostile=!0)}}function px(i,t,e,n,s,r,o,a){const c=Ht[e.cls],l=Math.sin(e.heading),h=Math.cos(e.heading),d=(n-e.x)*l+(r-e.z)*h,f=(n-e.x)*h-(r-e.z)*l;if(Math.abs(d)>c.length*.62||Math.abs(f)>c.beam*1.2)return!1;const u=s-(e.y+d*Math.sin(e.pitch)+f*Math.sin(e.roll)),m=d/c.length,v=(_,x=1)=>{i.events.push({kind:_,x:n,y:s,z:r,size:x,ship:e.id})};for(let _=0;_<c.masts.length;_++){const x=c.masts[_],P=x.at*c.length,S=e.masts[_]??0;if(S<=0||u<c.free||u>c.free+x.height)continue;const E=t.ammo==="chain"?2.2:.75;if(Math.hypot(f,d-P)<E)return e.masts[_]=S-(t.ammo==="chain"?.3:t.ammo==="grape"?.01:.34),e.sails=Math.max(0,e.sails-.02),Wo(i,e,t.owner),(e.masts[_]??0)<=0?(e.masts[_]=0,e.sails=Math.max(0,e.sails-.12),i.events.push({kind:"mastFall",x:n,y:s,z:r,size:_,ship:e.id}),Ir(i,e,i.rng.int(1,5))):v("hitMast"),!0;if(t.hitSails.includes(e.id*8+_)||u<c.free+4)continue;const C=o-e.x,w=a-e.z;if(x.squares>0?(C*l+w*h-P)*(d-P)<=0&&Math.abs(f)<c.beam*.75:(C*h-w*l)*f<=0&&Math.abs(d-P)<c.length*.22){t.hitSails.push(e.id*8+_);const D=t.ammo==="chain"?.085:t.ammo==="grape"?.006:.018;e.sails=Math.max(0,e.sails-D*(30/c.length)),Wo(i,e,t.owner),v("hitSail",D*20)}}const g=m<-.24?c.castle:0;if(Math.abs(d)>c.length/2||Math.abs(f)>c.beam/2*Bs(m)+.35||u<-1.3||u>c.free+g+.9)return!1;if(Wo(i,e,t.owner),m<-.45&&u<1.2)return e.rudderHp=Math.max(0,e.rudderHp-(t.ammo==="grape"?.01:.25)),di(i,e,t.damage*.5),v("hitRudder"),!0;if(t.ammo==="grape")return di(i,e,t.damage*.35),u>c.free*.5&&i.rng.chance(.2)&&Ir(i,e,1),v("hitHull",.25),!0;const M=Math.abs(t.vx*l+t.vz*h)/(Math.hypot(t.vx,t.vz)||1)>.8?1.6:1;return di(i,e,t.damage*M),u<.7&&t.ammo!=="chain"&&i.rng.chance(.3)?e.leaks=Math.min(8,e.leaks+1):u>c.free*.45&&u<c.free*1.1&&i.rng.chance(.14)&&(e.gunsLost+=1,v("hitGun")),i.rng.chance(.28*M)&&Ir(i,e,i.rng.int(1,3)),t.ammo==="shell"?(v("explode",1.4),Wa(i,e,m,.45)):(v("hitHull",1),Wa(i,e,m,.015)),e.hp<e.maxHp*.3&&i.rng.chance(.012)&&(di(i,e,e.maxHp*.3),i.events.push({kind:"explode",x:e.x,y:e.y+c.free,z:e.z,size:5,ship:e.id})),!0}function mx(i,t){for(const e of i.balls){const n=us[e.ammo],s=Math.hypot(e.vx,e.vy,e.vz);e.vx-=n.drag*s*e.vx*t,e.vy-=(n.drag*s*e.vy+eo)*t,e.vz-=n.drag*s*e.vz*t,e.life-=t;const r=Math.max(1,Math.ceil(s*t/.9)),o=t/r;for(let a=0;a<r&&e.life>0;a++){const c=e.x,l=e.z;e.x+=e.vx*o,e.y+=e.vy*o,e.z+=e.vz*o;for(const h of i.ships)if(h.id!==e.owner&&!h.sunk&&px(i,e,h,e.x,e.y,e.z,c,l)){e.life=0;break}if(e.life<=0)break;for(const h of i.forts)e.faction==="player"&&h.hp>0&&jt(e.x,e.z,h.x,h.z)<17&&e.y>h.y-3&&e.y<h.y+13&&(h.hp=Math.max(0,h.hp-e.damage*(e.ammo==="grape"||e.ammo==="chain"?.2:1)),i.events.push({kind:h.hp>0?"hitLand":"fortDown",x:e.x,y:e.y,z:e.z,size:2,ship:0}),e.life=0);if(e.life<=0)break;e.y<6&&e.y<pn(i.waves,e.x,e.z,i.time)?(i.events.push({kind:"splash",x:e.x,y:e.y,z:e.z,size:e.ammo==="grape"?.25:1,ship:0}),e.life=0):e.y>-1&&e.y<cn(e.x,e.z)&&(i.events.push({kind:"hitLand",x:e.x,y:e.y,z:e.z,size:e.ammo==="grape"?.25:1,ship:0}),e.life=0)}}i.balls=i.balls.filter(e=>e.life>0)}function gx(i,t,e){if(t.reload.port=Math.max(0,t.reload.port-e),t.reload.starboard=Math.max(0,t.reload.starboard-e),t.recoil.port+=e,t.recoil.starboard+=e,t.sinking>0){t.sinking+=e,t.sinking>34&&(t.sunk=!0);return}const n=Ht[t.cls],s=mt(t.crew/n.crew,0,1),r=i.weather.rain;let o=!1;for(const c of t.fires)di(i,t,c.heat*4.2*e),t.sails=Math.max(0,t.sails-c.heat*.006*e),c.heat=Math.min(1,c.heat+(.05-s*.11-r*.08)*e),c.heat>.8&&i.rng.chance(e*.05)&&(o=!0);o&&Wa(i,t,(t.fires[0]?.at??0)+i.rng.range(-.3,.3),1),t.fires=t.fires.filter(c=>c.heat>0);const a=(.012+Qi(i,t,"pumps")*.007)*s;t.water=mt(t.water+(t.leaks*.0035-a*(t.leaks>0?.6:1))*e,0,1),t.leaks>0&&i.rng.chance(e*.05*s)&&(t.leaks-=1),(t.hp<=0||t.water>=1)&&(t.sinking=e,t.hp=0,t.boarding=null,i.events.push({kind:"sink",x:t.x,y:t.y,z:t.z,size:n.length,ship:t.id}))}function vx(i){for(let t=0;t<i.ships.length;t++)for(let e=t+1;e<i.ships.length;e++){const n=i.ships[t],s=i.ships[e];if(n.sunk||s.sunk||n.boarding!==null||s.boarding!==null)continue;const r=Ht[n.cls],o=Ht[s.cls];if(jt(n.x,n.z,s.x,s.z)>(r.length+o.length)/2)continue;let a=0,c=0,l=0;for(const v of[-.32,0,.32])for(const g of[-.32,0,.32]){const p=n.x+Math.sin(n.heading)*v*r.length,M=n.z+Math.cos(n.heading)*v*r.length,_=s.x+Math.sin(s.heading)*g*o.length,x=s.z+Math.cos(s.heading)*g*o.length,P=Math.hypot(_-p,x-M)||1,S=(r.beam+o.beam)/2-P;S>a&&(a=S,c=(_-p)/P,l=(x-M)/P)}if(a<=0)continue;const h=r.hull,d=o.hull,f=d/(h+d),u=h/(h+d);n.x-=c*a*f,n.z-=l*a*f,s.x+=c*a*u,s.z+=l*a*u;const m=(n.vx-s.vx)*c+(n.vz-s.vz)*l;m<=0||(n.vx-=c*m*f,n.vz-=l*m*f,s.vx+=c*m*u,s.vz+=l*m*u,m>2&&(n===i.player&&(s.byPlayer=!0),s===i.player&&(n.byPlayer=!0),di(i,n,m*m*1.6*f),di(i,s,m*m*1.6*u),n.rollRate+=.05*m*f,s.rollRate-=.05*m*u,i.events.push({kind:"collide",x:(n.x+s.x)/2,y:1,z:(n.z+s.z)/2,size:m,ship:n.id})))}}function gl(i){const t=i.player;for(const e of i.ships){if(e===t||e.sinking>0||e.captured)continue;const n=(Ht[t.cls].beam+Ht[e.cls].beam)/2+12,s=Math.hypot(t.vx-e.vx,t.vz-e.vz),r=jt(t.x,t.z,e.x,e.z);if(s<5&&r<n+Math.min(Ht[t.cls].length,Ht[e.cls].length)*.3)return e}return null}function no(i,t,e,n){const s=(d,f)=>{let u=Math.imul((d%e+e)%e,374761393)+Math.imul((f%e+e)%e,668265263)+n;return u=Math.imul(u^u>>>13,1274126177),((u^u>>>16)>>>0)/4294967296},r=Math.floor(i),o=Math.floor(t),a=(i-r)*(i-r)*(3-2*(i-r)),c=(t-o)*(t-o)*(3-2*(t-o)),l=s(r,o)+(s(r+1,o)-s(r,o))*a,h=s(r,o+1)+(s(r+1,o+1)-s(r,o+1))*a;return l+(h-l)*c}const mn=(i,t,e,n,s=4)=>{let r=0,o=.5,a=0;for(let c=0;c<s;c++)r+=no(i*(1<<c),t*(1<<c),e<<c,n+c*101)*o,a+=o,o*=.5;return r/a};function zn(i,t,e){const n=new Uint8Array(i*i*4),s=[0,0,0,255];for(let o=0;o<i;o++)for(let a=0;a<i;a++){s[3]=255,t(a/i,o/i,s);for(let c=0;c<4;c++)n[(o*i+a)*4+c]=mt(s[c],0,255)}const r=new Qh(n,i,i);return r.wrapS=r.wrapT=Us,r.magFilter=un,r.minFilter=jn,r.generateMipmaps=!0,r.anisotropy=8,e&&(r.colorSpace=Ve),r.needsUpdate=!0,r}function io(i,t,e){const n=1/i;return zn(i,(s,r,o)=>{const a=(t(s+n,r)-t(s-n,r))*e,c=(t(s,r+n)-t(s,r-n))*e,l=Math.hypot(a,c,1);o[0]=-a/l*127+128,o[1]=-c/l*127+128,o[2]=1/l*127+128},!1)}function oh(i,t,e=8){const n=new yn(t),s=[],r=[];for(let h=0;h<e;h++)s.push(n.range(.72,1.18)),r.push(n.next());const o=(h,d)=>{const f=(d%1+1)%1,u=Math.floor(f*e)%e,m=f*e-u,v=((h-r[u])%.5+.5)%.5,g=m<.07||m>.95||v<.006?1:0,p=mn(h*6+no(h*12,d*48,12,t)*.8,d*96,6,t+u,3),M=mn(h*7,d*7,7,t+7,4),_=Math.hypot((v-.022)*40,(Math.abs(m-.5)-.25)*6)<.28?1:0;return{seam:g,row:u,grain:p,wear:M,nail:_}},a=zn(512,(h,d,f)=>{const u=o(h,d),m=s[u.row]*(.66+u.grain*.68)*(u.seam?.3:1)*(u.nail?.45:1),v=mt((u.wear-.58)*2.4,0,.55);for(let g=0;g<3;g++)f[g]=i[g]*m*(1-v)+150*v},!0),c=(h,d)=>{const f=o(h,d);return(f.seam?0:1)+f.grain*.45+f.nail*.3},l=zn(256,(h,d,f)=>{const u=o(h,d);f[0]=f[1]=f[2]=150+u.wear*100-u.grain*40},!1);return{map:a,normalMap:io(512,c,2.2),roughnessMap:l}}function xx(i,t){return zn(512,(e,n,s)=>{const r=.94+.06*Math.sin(e*900)*Math.sin(n*900),o=e*9%1<.03?.72:1,a=Math.abs(n-.7)<.006||Math.abs(n-.46)<.006?.75:1,c=.72+mn(e*5,n*5,5,t,5)*.56,l=e<.02||e>.98||n<.02||n>.98?.65:1,h=r*o*a*c*l;s[0]=i[0]*h,s[1]=i[1]*h,s[2]=i[2]*h},!0)}function _x(i){const t=(s,r)=>{const o=Math.floor((r%1+1)%1*10),a=((s*6+o%2*.5)%1+1)%1,c=(r*10%1+1)%1;return(a<.05||c<.08?0:1)+mn(s*12,r*12,12,i)*.8},e=zn(256,(s,r,o)=>{const a=.45+t(s,r)*.34+mn(s*4,r*4,4,i+3)*.3;o[0]=122*a,o[1]=112*a,o[2]=98*a},!0),n=zn(4,(s,r,o)=>{o[0]=o[1]=o[2]=235},!1);return{map:e,normalMap:io(256,t,1.6),roughnessMap:n}}function yx(i){const t=(n,s)=>mn(n*10,s*10,10,i,5);return{map:zn(512,(n,s,r)=>{const o=.62+t(n,s)*.6+(no(n*128,s*128,128,i+9)-.5)*.3;r[0]=r[1]=r[2]=215*o},!0),normalMap:io(512,t,9)}}const Mx=()=>io(512,(i,t)=>mn(i*8,t*8,8,5,5)+.35*mn(i*24,t*24,24,9,3),6),Sx=()=>zn(512,(i,t,e)=>{const n=1-Math.abs(mn(i*9,t*9,9,21,4)*2-1),s=1-Math.abs(mn(i*23,t*23,23,33,3)*2-1);e[0]=e[1]=e[2]=Math.pow(n,5)*190+Math.pow(s,6)*120+no(i*180,t*180,180,4)*30},!1);function wx(){return zn(128,(i,t,e)=>{const n=Math.hypot(i-.5,t-.5)*2,s=mn(i*6,t*6,6,77,4),r=mt(1-n*(.75+s*.75),0,1);e[0]=e[1]=e[2]=150+s*105,e[3]=Math.pow(r,1.25)*330},!1)}function vl(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}const xl=i=>{const t=new tu(i);return t.colorSpace=Ve,t.anisotropy=4,t};function bx(){const[i,t]=vl(256,128),e=new yn(3);t.lineCap="round";for(let n=8;n<250;n+=5){const s=62*Math.sin(n/256*Math.PI*.92+.15);for(const r of[-1,1])t.strokeStyle=`hsl(${e.range(78,112)}, ${e.range(32,52)}%, ${e.range(15,30)}%)`,t.lineWidth=e.range(2.5,5),t.beginPath(),t.moveTo(n,64),t.quadraticCurveTo(n+18,64+r*s*.45,n+e.range(22,38),64+r*s),t.stroke()}return t.strokeStyle="#5a5326",t.lineWidth=4,t.beginPath(),t.moveTo(0,64),t.lineTo(250,64),t.stroke(),xl(i)}function Ex(){const[i,t]=vl(256,256),e=new yn(17);for(let n=0;n<620;n++){const s=e.range(0,7),r=Math.sqrt(e.next())*112;t.fillStyle=`hsl(${e.range(74,125)}, ${e.range(28,48)}%, ${e.range(10,30)}%)`,t.beginPath(),t.ellipse(128+Math.cos(s)*r,128+Math.sin(s)*r,e.range(8,16),e.range(4,7),e.range(0,3.2),0,7),t.fill()}return xl(i)}function Tx(i){const[t,e]=vl(256,160),n={player:"#4d0d10",crown:"#14233f",ledger:"#1d3b2a",choir:"#0c0b0d"}[i],s={player:"#d9b15e",crown:"#e8e2d0",ledger:"#d8c690",choir:"#cfc9bb"}[i];if(e.fillStyle=n,e.fillRect(0,0,256,160),e.strokeStyle=e.fillStyle=s,e.lineWidth=9,e.lineCap=e.lineJoin="round",e.beginPath(),i==="player"){e.moveTo(84,96);for(const[r,o]of[[76,46],[104,72],[128,34],[152,72],[180,46],[172,96]])e.lineTo(r,o);e.closePath(),e.fill(),e.beginPath();for(let r=62;r<=194;r+=4)e.lineTo(r,122+Math.sin(r/11)*7);e.stroke()}else if(i==="choir")e.moveTo(92,112),e.quadraticCurveTo(98,34,128,34),e.quadraticCurveTo(158,34,164,112),e.closePath(),e.fill(),e.fillRect(80,110,96,11),e.beginPath(),e.arc(128,134,9,0,7),e.fill();else if(i==="crown")e.fillRect(112,0,32,160),e.fillRect(0,64,256,32);else{e.moveTo(68,50),e.lineTo(188,50),e.moveTo(128,34),e.lineTo(128,126),e.stroke();for(const r of[72,184])e.beginPath(),e.arc(r,84,24,0,Math.PI),e.fill()}for(let r=0;r<900;r++)e.fillStyle=`rgba(0,0,0,${r%7/40})`,e.fillRect(r*97%256,r*57%160,3,3);return xl(t)}const Ax=`
  attribute vec4 iPos;
  attribute vec4 iColor;
  attribute float iSpin;
  varying vec2 vUv;
  varying vec4 vColor;
  void main() {
    float c = cos(iSpin), s = sin(iSpin);
    vec2 corner = mat2(c, s, -s, c) * position.xy;
    vec4 mv = viewMatrix * vec4(iPos.xyz, 1.0);
    mv.xy += corner * iPos.w;
    vUv = uv;
    vColor = iColor;
    // Fade out sprites about to pass through the lens.
    vColor.a *= smoothstep(1.0, 6.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`,Cx=`
  uniform sampler2D uMap;
  uniform vec3 uLight;
  varying vec2 vUv;
  varying vec4 vColor;
  void main() {
    vec4 t = texture2D(uMap, vUv);
    float a = t.a * vColor.a;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor.rgb * t.r * uLight * (0.75 + vUv.y * 0.5), a);
  }
`;class Xo{mesh;list=[];pos;col;spin;geometry=new nx;light=new Ft(1,1,1);max;constructor(t,e,n){this.max=t;const s=new Ze(2,2);this.geometry.index=s.index,this.geometry.setAttribute("position",s.getAttribute("position")),this.geometry.setAttribute("uv",s.getAttribute("uv")),this.pos=new Wi(new Float32Array(t*4),4),this.col=new Wi(new Float32Array(t*4),4),this.spin=new Wi(new Float32Array(t),1);for(const r of[this.pos,this.col,this.spin])r.setUsage(ef);this.geometry.setAttribute("iPos",this.pos),this.geometry.setAttribute("iColor",this.col),this.geometry.setAttribute("iSpin",this.spin),this.mesh=new ce(this.geometry,new Ne({uniforms:{uMap:{value:e},uLight:{value:this.light}},vertexShader:Ax,fragmentShader:Cx,transparent:!0,depthWrite:!1,blending:n?qi:mi})),this.mesh.frustumCulled=!1,this.mesh.layers.set(2)}add(t){this.list.length>=this.max&&this.list.shift(),this.list.push({vx:0,vy:0,vz:0,age:0,grow:0,r:1,g:1,b:1,a:1,gravity:0,drag:0,wind:0,spin:Math.random()*6.3,...t})}update(t,e,n){let s=0;for(let r=0;r<this.list.length;r++){const o=this.list[r];if(o.age+=t,o.age>=o.life)continue;const a=Math.max(0,1-o.drag*t);o.vx=o.vx*a+e*o.wind*t,o.vz=o.vz*a+n*o.wind*t,o.vy=o.vy*a-o.gravity*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.size+=o.grow*t,o.grow*=Math.max(0,1-t*.7),this.list[s]=o;const c=o.age/o.life;this.pos.setXYZW(s,o.x,o.y,o.z,o.size),this.col.setXYZW(s,o.r,o.g,o.b,o.a*Math.min(1,c*14)*(1-c*c)),this.spin.setX(s,o.spin+o.age*.15),s++}this.list.length=s,this.geometry.instanceCount=s,this.pos.needsUpdate=this.col.needsUpdate=this.spin.needsUpdate=!0}dispose(){this.geometry.dispose(),this.mesh.material.dispose()}}class Rx{target=new tn(1024,1024,{depthBuffer:!1});centre=new ut;size=700;list=[];scene=new Fs;camera=new cs(-350,350,350,-350,0,10);mesh;dummy=new _e;alpha;max=1400;constructor(t){const e=new Ze(2,2);this.alpha=new Wi(new Float32Array(this.max),1),e.setAttribute("iAlpha",this.alpha),this.mesh=new Oi(e,new Ne({uniforms:{uMap:{value:t}},vertexShader:"attribute float iAlpha; varying vec2 vUv; varying float vA; void main(){ vUv = uv; vA = iAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D uMap; varying vec2 vUv; varying float vA; void main(){ gl_FragColor = vec4(vec3(texture2D(uMap, vUv).a * vA), 1.0); }",transparent:!0,depthTest:!1,depthWrite:!1,blending:qi,side:Ae}),this.max),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.camera.position.set(0,-5,0),this.camera.up.set(0,0,1),this.camera.lookAt(0,0,0)}add(t,e,n,s,r,o){this.list.length>=this.max&&this.list.shift(),this.list.push({x:t,z:e,size:n,grow:o,age:0,life:r,strength:s})}render(t,e,n,s){this.centre.set(e,n);let r=0;for(const a of this.list)a.age+=s,!(a.age>=a.life)&&(a.size+=a.grow*s,this.list[r]=a,this.dummy.position.set(a.x-e,0,a.z-n),this.dummy.rotation.set(Math.PI/2,0,(a.x+a.z)%6.3),this.dummy.scale.setScalar(a.size),this.dummy.updateMatrix(),this.mesh.setMatrixAt(r,this.dummy.matrix),this.alpha.setX(r,a.strength*Math.pow(1-a.age/a.life,1.5)*Math.min(1,a.age*5)),r++);this.list.length=r,this.mesh.count=r,this.mesh.instanceMatrix.needsUpdate=!0,this.alpha.needsUpdate=!0;const o=t.getRenderTarget();t.setRenderTarget(this.target),t.setClearColor(0,0),t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(o)}dispose(){this.target.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}class Px{group=new We;solids=new We;wake;flash=0;shake=0;puff=wx();smoke;glow;spray;balls;splinters;shards=[];crates;rain;rainUniforms={uTime:{value:0},uCentre:{value:new L},uSlant:{value:new ut},uColour:{value:new Ft}};bolt;boltLife=0;lamps=[];lamp=0;gulls;trail;markers;dummy=new _e;rng=new yn(5150);wakeClock=0;density;constructor(t){this.density=t,this.smoke=new Xo(Math.round(1400*t),this.puff,!1),this.glow=new Xo(Math.round(600*t),this.puff,!0),this.spray=new Xo(Math.round(1800*t),this.puff,!1),this.wake=new Rx(this.puff),this.group.add(this.smoke.mesh,this.spray.mesh,this.glow.mesh),this.balls=new Oi(new to(.24,8,6),new Te({color:1513242,roughness:.4,metalness:.8}),400),this.splinters=new Oi(new ti(.16,.09,1),new Te({color:9071172,roughness:.9}),260),this.crates=new Oi(new ti(1.3,1.1,1.3),new Te({color:9268031,roughness:.85,emissive:3811334}),40);for(const l of[this.balls,this.splinters,this.crates])l.frustumCulled=!1,l.count=0,l.castShadow=l!==this.balls,this.solids.add(l);const e=Math.round(3200*t),n=new Float32Array(e*6),s=new Float32Array(e*2);for(let l=0;l<e;l++){const h=this.rng.range(0,90),d=this.rng.range(0,50),f=this.rng.range(0,90);n.set([h,d,f,h,d,f],l*6),s[l*2+1]=1}const r=new me;r.setAttribute("position",new Se(n,3)),r.setAttribute("aTail",new Se(s,1)),this.rain=new ki(r,new Ne({uniforms:this.rainUniforms,vertexShader:`attribute float aTail; uniform float uTime; uniform vec3 uCentre; uniform vec2 uSlant; varying float vA;
        void main(){
          vec3 p = position + vec3(uSlant.x * uTime, -34.0 * uTime, uSlant.y * uTime);
          vec3 box = vec3(90.0, 50.0, 90.0);
          p = mod(p - uCentre + box * 0.5, box) + uCentre - box * 0.5;
          p -= aTail * vec3(uSlant.x, -34.0, uSlant.y) * 0.035;
          vA = 1.0 - aTail * 0.8;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:"uniform vec3 uColour; varying float vA; void main(){ gl_FragColor = vec4(uColour, 0.28 * vA); }",transparent:!0,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.layers.set(2),this.group.add(this.rain),this.bolt=new ki(new me,new Hr({color:new Ft(14,16,24)})),this.bolt.geometry.setAttribute("position",new Se(new Float32Array(600),3)),this.bolt.frustumCulled=!1,this.bolt.layers.set(2),this.bolt.visible=!1,this.group.add(this.bolt);for(let l=0;l<4;l++){const h=new Qv(16756832,0,120,1.6);h.layers.enableAll(),this.lamps.push(h),this.group.add(h)}const o=new me;o.setAttribute("position",new Zt([0,0,.3,-1.3,.35,-.2,0,0,-.15,0,0,.3,0,0,-.15,1.3,.35,-.2],3)),o.computeVertexNormals(),this.gulls=new Oi(o,new Te({color:14210248,side:Ae,roughness:.8}),24),this.gulls.frustumCulled=!1,this.solids.add(this.gulls),this.trail=new ki(new me,new Hr({color:16767370,transparent:!0,opacity:.75,depthWrite:!1})),this.trail.geometry.setAttribute("position",new Se(new Float32Array(1200),3)),this.trail.frustumCulled=!1,this.trail.layers.set(2),this.group.add(this.trail),this.markers=new We;const a=new vi(1.6,1.6,60,12,1,!0);a.translate(0,30,0);const c=new Zr({color:new Ft(1.6,1.1,.4),transparent:!0,opacity:.16,depthWrite:!1,side:Ae,blending:qi});for(let l=0;l<3;l++){const h=new ce(a,c);h.layers.set(2),h.visible=!1,this.markers.add(h)}this.group.add(this.markers),this.solids.traverse(l=>l.layers.set(1))}light(t,e,n,s){const r=this.lamps[this.lamp++%this.lamps.length];r.position.set(t,e,n),r.intensity=s}splash(t,e,n,s){const r=Math.ceil(26*s*this.density);for(let o=0;o<r;o++){const a=this.rng.range(7,22)*Math.sqrt(s);this.spray.add({x:t+this.rng.range(-1,1),y:n,z:e+this.rng.range(-1,1),vx:this.rng.range(-2.6,2.6),vy:a,vz:this.rng.range(-2.6,2.6),gravity:14,drag:.4,life:this.rng.range(.9,2.1),size:this.rng.range(.3,1.1)*s,grow:1.6*s,a:.85})}this.wake.add(t,e,4*s,1.1,9,1.4)}event(t,e,n){const s=mt(1-n.position.distanceTo(this.dummy.position.set(t.x,t.y,t.z))/220,0,1);switch(t.kind){case"fire":{const r=Math.sin(t.size),o=Math.cos(t.size);for(let a=0;a<Math.ceil(4*this.density);a++)this.glow.add({x:t.x+r*(1+a),y:t.y,z:t.z+o*(1+a),vx:r*9,vz:o*9,life:.11+a*.012,size:1.5-a*.2,grow:9,r:9,g:4.6,b:1.4});for(let a=0;a<Math.ceil(9*this.density);a++){const c=this.rng.range(3,20),l=this.rng.range(.55,.8);this.smoke.add({x:t.x+r*1.4,y:t.y,z:t.z+o*1.4,vx:r*c+this.rng.range(-1.5,1.5),vy:this.rng.range(-.3,1.6),vz:o*c+this.rng.range(-1.5,1.5),drag:1.5,wind:.22,life:this.rng.range(3.5,7),size:.8,grow:3.4,r:l,g:l,b:l,a:.55})}this.light(t.x+r*2,t.y+1,t.z+o*2,900),this.shake=Math.max(this.shake,s*.5);break}case"splash":this.splash(t.x,t.z,pn(e.waves,t.x,t.z,e.time),t.size);break;case"hitHull":case"hitMast":case"hitGun":case"hitRudder":case"mastFall":case"collide":case"aground":case"hitLand":{const r=t.kind==="hitLand",o=Math.ceil((t.kind==="mastFall"?40:18)*mt(t.size,.2,1.5)*this.density);for(let a=0;a<o;a++)this.shards.length>=260&&this.shards.shift(),this.shards.push({p:new L(t.x,t.y+.5,t.z),v:new L(this.rng.range(-9,9),this.rng.range(2,13),this.rng.range(-9,9)),r:new en(this.rng.range(0,6),this.rng.range(0,6),0),spin:this.rng.range(-9,9),age:0,s:this.rng.range(.3,1.5)});for(let a=0;a<Math.ceil(5*this.density);a++)this.smoke.add({x:t.x,y:t.y,z:t.z,vx:this.rng.range(-3,3),vy:this.rng.range(0,3),vz:this.rng.range(-3,3),drag:1.4,wind:.2,life:this.rng.range(1.2,2.6),size:.6,grow:3,r:r?.5:.34,g:r?.44:.26,b:r?.34:.18,a:.6});this.shake=Math.max(this.shake,s*(t.ship===e.player.id?1:.35));break}case"fortDown":case"explode":{const r=Math.min(5,t.size);for(let o=0;o<Math.ceil(10*r*this.density);o++)this.glow.add({x:t.x+this.rng.range(-r,r),y:t.y+this.rng.range(0,r),z:t.z+this.rng.range(-r,r),vx:this.rng.range(-4,4)*r,vy:this.rng.range(0,5)*r,vz:this.rng.range(-4,4)*r,drag:2.4,life:this.rng.range(.25,.9),size:.7*r,grow:4,r:7,g:2.6,b:.6}),this.smoke.add({x:t.x,y:t.y+1,z:t.z,vx:this.rng.range(-3,3)*r,vy:this.rng.range(1,6),vz:this.rng.range(-3,3)*r,drag:1,wind:.2,life:this.rng.range(3,8),size:r*.8,grow:3*r,r:.16,g:.14,b:.13,a:.8});this.light(t.x,t.y+2,t.z,2200*r),this.shake=Math.max(this.shake,s*1.2);break}case"hitSail":for(let r=0;r<4;r++)this.smoke.add({x:t.x,y:t.y,z:t.z,vx:this.rng.range(-4,4),vy:this.rng.range(-1,3),vz:this.rng.range(-4,4),gravity:3,drag:1.2,life:1.4,size:.35,r:.75,g:.7,b:.6});break;case"thunder":{const r=this.bolt.geometry.getAttribute("position");let o=t.x,a=t.z,c=620;for(let l=0;l<r.count;l+=2){if(l===90||l===140){const h=l===90?20:44;o=r.getX(h),c=r.getY(h),a=r.getZ(h)}r.setXYZ(l,o,c,a),c>0&&(o+=this.rng.range(-13,13),a+=this.rng.range(-13,13),c-=this.rng.range(l>=90?4:8,18)),r.setXYZ(l+1,o,Math.max(0,c),a)}r.needsUpdate=!0,this.boltLife=.22,this.flash=1;break}}}update(t,e,n,s,r){const o=Math.sin(e.weather.windHeading)*e.weather.windSpeed,a=Math.cos(e.weather.windHeading)*e.weather.windSpeed;this.flash=Math.max(0,this.flash-n*3.2),this.shake=Math.max(0,this.shake-n*1.8),this.boltLife-=n,this.bolt.visible=this.boltLife>0&&Math.sin(this.boltLife*90)>-.4;for(const u of this.lamps)u.intensity*=Math.pow(.001,n*2.5);this.wakeClock+=n;const c=this.wakeClock>.09;c&&(this.wakeClock=0);let l=!1;for(const u of e.ships){const m=Ht[u.cls],v=Math.sin(u.heading),g=Math.cos(u.heading),p=Math.hypot(u.vx,u.vz),M=(x,P)=>[u.x+P*v+x*g,u.z+P*g-x*v];if(c){const[x,P]=M(0,-m.length*.46);if(p>.8){this.wake.add(x,P,m.beam*.55,mt(p/7,.15,1),15,m.beam*.16);for(const S of[-1,1]){const[E,C]=M(S*m.beam*.42,m.length*.26);this.wake.add(E,C,1.8,mt(p/12,.1,.8),6,1.9)}}for(const S of[-.25,.05,.3]){const[E,C]=M((this.rng.next()<.5?-1:1)*m.beam*.46,m.length*S);this.wake.add(E,C,2.2,.22+p*.015+e.weather.sea*.06,2.4,.8)}}const _=Math.max(0,-u.pitchRate*9)+Math.max(0,p-5)*.12;if(this.rng.next()<_*n*14*this.density&&u.sinking===0){const x=this.rng.next()<.5?-1:1,[P,S]=M(x*m.beam*.22,m.length*.44);for(let E=0;E<5;E++)this.spray.add({x:P,y:u.y+.8,z:S,vx:u.vx*.7+g*x*this.rng.range(1,5),vy:this.rng.range(2,7)+_,vz:u.vz*.7-v*x*this.rng.range(1,5),gravity:10,wind:.3,life:this.rng.range(.7,1.5),size:this.rng.range(.4,1),grow:2.2,a:.6})}for(const x of u.fires){const[P,S]=M(0,x.at*m.length),E=u.y+m.free+.5+x.at*m.length*Math.sin(u.pitch);this.rng.next()<n*28*x.heat&&this.glow.add({x:P+this.rng.range(-1.5,1.5),y:E,z:S+this.rng.range(-1.5,1.5),vx:u.vx,vy:this.rng.range(2,6),vz:u.vz,wind:.3,life:this.rng.range(.3,.9),size:this.rng.range(.5,1.6)*(.4+x.heat),grow:-.6,r:6,g:2.1,b:.4}),this.rng.next()<n*9*x.heat&&this.smoke.add({x:P,y:E+2,z:S,vx:u.vx*.5,vy:this.rng.range(3,6),vz:u.vz*.5,wind:.25,drag:.3,life:this.rng.range(5,9),size:1.4,grow:2.6,r:.11,g:.1,b:.1,a:.75}),l||(l=!0,this.light(P,E+2,S,350*x.heat*this.rng.range(.7,1.2)))}if(u.sinking>0&&u.sinking<26&&this.rng.next()<n*12){const[x,P]=M(this.rng.range(-3,3),this.rng.range(-.4,.4)*m.length);this.spray.add({x,y:pn(e.waves,x,P,e.time),z:P,vy:this.rng.range(1,4),gravity:6,life:1.4,size:1.4,grow:3,a:.6}),c&&this.wake.add(x,P,5,.9,10,2)}}for(const u of ke){if(Math.hypot(u.x-s.position.x,u.z-s.position.z)>u.r+450||this.rng.next()>n*5*e.weather.sea)continue;const m=this.rng.range(0,6.3),v=u.x+Math.cos(m)*u.r*1.02,g=u.z+Math.sin(m)*u.r*1.02;this.splash(v,g,0,mt(e.weather.sea*.45,.2,1))}let h=0;for(const u of e.balls){if(h>=400)break;this.dummy.position.set(u.x,u.y,u.z),this.dummy.rotation.set(0,0,0),this.dummy.scale.setScalar(u.ammo==="grape"?.45:u.ammo==="chain"?1.5:1),this.dummy.updateMatrix(),this.balls.setMatrixAt(h++,this.dummy.matrix),u.ammo==="shell"&&this.rng.next()<n*40&&this.glow.add({x:u.x,y:u.y,z:u.z,life:.25,size:.6,r:6,g:2.4,b:.5})}this.balls.count=h,this.balls.instanceMatrix.needsUpdate=!0;for(let u=this.shards.length-1;u>=0;u--){const m=this.shards[u];m.age+=n,m.v.y-=9.8*n,m.p.addScaledVector(m.v,n),m.p.y<0&&m.age>.3?(m.s>1&&this.wake.add(m.p.x,m.p.z,1,.8,3,1),this.shards.splice(u,1)):m.r.x+=m.spin*n}this.shards.forEach((u,m)=>{this.dummy.position.copy(u.p),this.dummy.rotation.copy(u.r),this.dummy.scale.setScalar(u.s),this.dummy.updateMatrix(),this.splinters.setMatrixAt(m,this.dummy.matrix)}),this.splinters.count=this.shards.length,this.splinters.instanceMatrix.needsUpdate=!0;let d=0;for(const u of e.loot)for(let m=0;m<4&&d<40;m++){const v=u.x+Math.cos(m*2.4)*(2+m),g=u.z+Math.sin(m*2.4)*(2+m);this.dummy.position.set(v,pn(e.waves,v,g,e.time)+.15,g),this.dummy.rotation.set(Math.sin(e.time*1.3+m)*.25,m,Math.cos(e.time+m*2)*.2),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.crates.setMatrixAt(d++,this.dummy.matrix)}this.crates.count=d,this.crates.instanceMatrix.needsUpdate=!0;let f=ke[0];for(const u of ke)Math.hypot(u.x-s.position.x,u.z-s.position.z)<Math.hypot(f.x-s.position.x,f.z-s.position.z)&&(f=u);this.gulls.count=r>.3&&e.weather.rain<.4?24:0;for(let u=0;u<this.gulls.count;u++){const m=e.time*(.11+u%5*.014)*(u%3?1:-1)+u*1.9,v=f.r*(.5+u%7*.13);this.dummy.position.set(f.x+Math.cos(m)*v,24+u%9*5+Math.sin(e.time*.6+u)*3,f.z+Math.sin(m)*v),this.dummy.rotation.set(0,-m+(u%3?0:Math.PI),0),this.dummy.scale.set(1,1+Math.sin(e.time*(5+u%4)+u)*1.6,1),this.dummy.updateMatrix(),this.gulls.setMatrixAt(u,this.dummy.matrix)}this.gulls.instanceMatrix.needsUpdate=!0,this.markers.children.forEach((u,m)=>{const v=e.profile.maps[m];u.visible=!!v,v&&u.position.set(v.x,0,v.z)}),this.rainUniforms.uTime.value=e.time%600,this.rainUniforms.uCentre.value.copy(s.position),this.rainUniforms.uSlant.value.set(o*.55,a*.55),this.rainUniforms.uColour.value.setRGB(.45,.52,.62).multiplyScalar(.3+r*.7+this.flash*2),this.rain.visible=e.weather.rain>.03,this.rain.geometry.setDrawRange(0,Math.floor(this.rain.geometry.getAttribute("position").count/2*mt(e.weather.rain,0,1))*2),this.smoke.light.setScalar(.12+r*.75+this.flash),this.spray.light.setScalar(.16+r*.85+this.flash),this.smoke.update(n,o,a),this.glow.update(n,o,a),this.spray.update(n,o,a),this.wake.render(t,s.position.x,s.position.z,n)}setTrajectory(t){const e=this.trail.geometry.getAttribute("position"),n=Math.min(e.count,t.length/3);for(let s=0;s<n;s++)e.setXYZ(s,t[s*3],t[s*3+1],t[s*3+2]);e.needsUpdate=!0,this.trail.geometry.setDrawRange(0,n),this.trail.visible=n>1}dispose(){this.smoke.dispose(),this.glow.dispose(),this.spray.dispose(),this.wake.dispose(),this.puff.dispose();for(const t of[this.group,this.solids])t.traverse(e=>{(e instanceof ce||e instanceof ki)&&e.geometry.dispose()})}}function _l(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new me;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(d)}for(const h in r){const d=ah(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][f]);const m=ah(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function ah(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Se(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){const v=h.getComponent(f,m);a.setComponent(f+d,m,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Zn=["round","chain","grape","shell"],Lx=["hull","sails","guns","reload","rudder","pumps"],Jn=[{islandId:"gallows",...Xr(Qe("gallows"),.15,75)},{islandId:"ambergate",...Xr(Qe("ambergate"),Math.PI*.95,75)}],Dx=110,xu={round:{each:2,lot:20},chain:{each:3,lot:10},grape:{each:3,lot:10},shell:{each:9,lot:10},timber:{each:4,lot:10},rum:{each:3,lot:10},crew:{each:15,lot:5}},_u=3,Xa=i=>[500,1100,2400][i]??0,Ix=i=>250*i*i,yu=i=>Math.floor(Math.sqrt(Math.max(0,i)/250)),Mu={sloop:0,brigantine:1,merchant:1,frigate:2,galleon:3,warship:4};function Su(){return{gold:450,ship:"sloop",owned:["sloop"],upgrades:{hull:0,sails:0,guns:0,reload:0,rudder:0,pumps:0},ammo:{round:120,chain:30,grape:30,shell:0},timber:30,rum:20,crew:30,morale:75,xp:0,reputation:{crown:0,ledger:10,choir:-20},quest:{step:0,count:0},maps:[],discovered:["gallows"],silenced:[],sunk:0,hp:1,day:1}}const wu=i=>Math.ceil(Zn.reduce((t,e)=>t+i.ammo[e],0)/4+i.timber+i.rum);function Ux(i,t){const e=i.profile,{each:n,lot:s}=xu[t],r=Ht[e.ship];let o=s;if(t==="crew")o=Math.min(s,r.crew-e.crew);else{const a=r.cargo-wu(e);o=Math.min(s,t==="timber"||t==="rum"?a:a*4)}return o=Math.min(o,Math.floor(e.gold/n)),o<=0?!1:(e.gold-=o*n,t==="crew"?(e.crew+=o,i.player.crew=e.crew):t==="timber"||t==="rum"?e[t]+=o:e.ammo[t]+=o,!0)}const bu=i=>{const t=i.player,e=t.maxHp-t.hp+(1-t.sails)*150+t.masts.reduce((n,s)=>n+(1-s)*140,0)+(1-t.rudderHp)*80+t.gunsLost*20+t.leaks*15;return Math.ceil(e*.45)};function yl(i){i.hp=i.maxHp,i.sails=1,i.masts=i.masts.map(()=>1),i.rudderHp=1,i.gunsLost=0,i.leaks=0,i.water=0,i.fires=[]}function Nx(i){const t=bu(i);return t<=0||i.profile.gold<t?!1:(i.profile.gold-=t,yl(i.player),!0)}const so=(i,t)=>Math.round(Ht[t].hull*(1+i.upgrades.hull*.12));function Fx(i,t){const e=i.profile,n=e.upgrades[t],s=Xa(n);if(n>=_u||e.gold<s)return!1;if(e.gold-=s,e.upgrades[t]=n+1,t==="hull"){const r=so(e,e.ship);i.player.hp+=r-i.player.maxHp,i.player.maxHp=r}return!0}function Eu(i,t){return i.owned.includes(t)?"owned":yu(i.xp)<Mu[t]?"rank":i.gold>=Ht[t].price?"ok":"gold"}function lh(i,t){const e=i.profile,n=Eu(e,t);if(n!=="ok"&&n!=="owned")return!1;n==="ok"&&(e.gold-=Ht[t].price,e.owned.push(t)),e.ship=t;const s=i.player,r=n==="owned"?{hp:s.hp/s.maxHp,sails:s.sails,rudder:s.rudderHp}:null;return s.cls=t,s.maxHp=so(e,t),s.masts=Ht[t].masts.map(()=>1),yl(s),r&&(s.hp=s.maxHp*r.hp,s.sails=r.sails,s.rudderHp=r.rudder),e.crew=Math.min(e.crew,Ht[t].crew),s.crew=e.crew,s.maxCrew=Ht[t].crew,!0}function zx(i,t){const e=i.reputation;t==="choir"?(e.choir-=4,e.ledger+=3,e.crown+=2):t==="ledger"?(e.ledger-=10,e.crown-=5,e.choir+=4):t==="crown"&&(e.crown-=10,e.choir+=5);for(const n of["crown","ledger","choir"])e[n]=mt(e[n],-100,100)}const qr=[{id:"firstBlood",goal:1,reward:300,islandId:"mangrove"},{id:"ledger",goal:1,reward:250,islandId:"ambergate"},{id:"treasure",goal:1,reward:500,islandId:null},{id:"bastion",goal:1,reward:1500,islandId:"bastion"},{id:"blackreef",goal:2,reward:2500,islandId:"blackreef"},{id:"sovereign",goal:1,reward:1e4,islandId:"crownwatch"}];function fi(i,t){const e=qr[i.profile.quest.step];!e||e.id!==t||(i.profile.quest.count+=1,!(i.profile.quest.count<e.goal)&&(i.profile.gold+=e.reward,i.profile.xp+=e.reward,i.profile.quest={step:i.profile.quest.step+1,count:0},i.events.push({kind:"message",x:0,y:0,z:0,size:1,ship:0,key:"msg.questDone",params:{gold:e.reward}})))}function Ox(i){if(i===0)return null;const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,256,256),e.fillStyle="#000";const n=new yn(91);for(let s=0;s<i*14;s++){const r=n.range(10,246),o=n.range(20,246),a=n.range(3,6+i*5);e.beginPath();for(let c=0;c<7;c+=.5)e.lineTo(r+Math.cos(c)*a*n.range(.4,1.5),o+Math.sin(c)*a*n.range(.5,1.8));e.fill()}if(i===3)for(let s=0;s<9;s++)e.fillRect(n.range(0,250),n.range(100,220),n.range(3,14),160);return new tu(t)}function kx(){const i=oh([104,70,44],4),t=oh([158,124,86],9,14),e=[...Object.values(i),...Object.values(t)],n=f=>{const u=new Te(f);return e.push(u),u},s=new Map,r=[],o={player:{hull:10125938,band:7216152,trim:4863270,sail:[196,180,148]},crown:{hull:5591116,band:12160316,trim:2301726,sail:[216,208,188]},ledger:{hull:13807754,band:3103298,trim:7031340,sail:[206,196,170]},choir:{hull:4866624,band:9275256,trim:1512207,sail:[78,70,66]}},a=[0,1,2,3].map(Ox),c=new Map,l=new Map,h=new Map,d=new Hr({color:1314828});return{rope:d,get(f){let u=s.get(f);if(!u){const m=o[f],v={...i,roughness:1,vertexColors:!0};u={hull:n({...v,color:m.hull,side:Ae}),deck:n({...t,color:16777215,roughness:1,vertexColors:!0}),trim:n({...v,color:m.trim}),band:n({color:m.band,roughness:.62,normalMap:i.normalMap,vertexColors:!0}),gilt:n({color:9071152,roughness:.42,metalness:.9,vertexColors:!0}),iron:n({color:1776670,roughness:.48,metalness:.85,vertexColors:!0}),spar:n({color:6966320,roughness:.74,normalMap:i.normalMap,vertexColors:!0}),window:n({color:1709064,roughness:.15,metalness:.4,emissive:16753479,emissiveIntensity:0,vertexColors:!0}),dark:n({color:657414,roughness:.95,vertexColors:!0})},r.push(u.window),s.set(f,u)}return u},sail(f,u){const m=`${f}:${u}`;let v=c.get(m);if(!v){let g=l.get(f);g||(g=xx(o[f].sail,13),l.set(f,g),e.push(g)),v=n({map:g,roughness:.93,side:Ae,alphaMap:a[u]??null,alphaTest:u?.5:0,emissive:16777215,emissiveMap:g,emissiveIntensity:.07}),c.set(m,v)}return v},flag(f){let u=h.get(f);if(!u){const m=Tx(f);e.push(m),u=n({map:m,roughness:.9,side:Ae}),h.set(f,u)}return u},setNight(f){for(const u of r)u.emissiveIntensity=f*2.4;for(const u of c.values())u.emissiveIntensity=.07*(1-f*.8)},dispose(){for(const f of e)f.dispose();for(const f of a)f?.dispose();d.dispose()}}}class es{parts=new Map;m=new ee;q=new os;up=new L(0,1,0);add(t,e,n=1){const s=e.index?e.toNonIndexed():e;s!==e&&e.dispose();const r=s.getAttribute("position").count;s.getAttribute("uv")||s.setAttribute("uv",new Se(new Float32Array(r*2),2)),s.getAttribute("color")||s.setAttribute("color",new Se(new Float32Array(r*3).fill(n),3)),s.getAttribute("normal")||s.computeVertexNormals();for(const a of Object.keys(s.attributes))["position","normal","uv","color"].includes(a)||s.deleteAttribute(a);let o=this.parts.get(t);o||this.parts.set(t,o=[]),o.push(s)}box(t,e,n,s,r,o,a,c=0,l=1,h=0,d=0){const f=new ti(e,n,s),u=f.getAttribute("uv"),m=[s,n,s,n,e,s,e,s,e,n,e,n];for(let v=0;v<u.count;v++){const g=Math.floor(v/4);u.setXY(v,u.getX(v)*m[g*2]/3,u.getY(v)*m[g*2+1]/3)}f.applyMatrix4(this.m.compose(new L(r,o,a),this.q.setFromEuler(new en(h,c,d)),new L(1,1,1))),this.add(t,f,l)}rod(t,e,n,s,r,o=8,a=1){const c=new L().subVectors(n,e),l=c.length(),h=new vi(r,s,l,o,1);h.applyMatrix4(this.m.compose(new L().addVectors(e,n).multiplyScalar(.5),this.q.setFromUnitVectors(this.up,c.normalize()),new L(1,1,1))),this.add(t,h,a)}build(t,e=!0){const n=new We;for(const[s,r]of this.parts){const o=_l(r,!1);for(const c of r)c.dispose();if(!o)continue;const a=new ce(o,t[s]);a.castShadow=e,a.receiveShadow=e,n.add(a)}return this.parts.clear(),n}}const xt=(i,t,e)=>new L(i,t,e),Me=(i,t)=>i.free+Math.max(0,t-.25)*i.free*.9+Math.max(0,-t-.25)*i.free*.3,Ml=(i,t)=>t<-.24?i.castle:0,As=(i,t)=>-i.draft*(1-Ye(.3,.52,t)*.75-Ye(-.35,-.52,t)*.35);function ln(i,t,e){const n=Me(i,t)+Ml(i,t)+.95,s=As(i,t);let r;return e<0?r=.1+.83*Math.pow(mt((e-s)/-s,0,1),.42):e<i.free*.55?r=.93+.07*(e/(i.free*.55)):r=1-.13*mt((e-i.free*.55)/Math.max(1,n-i.free*.55),0,1),i.beam/2*Bs(t)*r}function yr(i,t,e,n,s,r,o,a,c){const l=Math.max(2,Math.round((n-e)*48)),h=[],d=[],f=[],u=[];for(let v=0;v<=l;v++){const g=Ue(e,n,v/l),p=s(g),M=r(g);for(let _=0;_<=a;_++){const x=Ue(p,M,_/a);h.push(t*(ln(i,g,x)+o),x,g*i.length),d.push(g*i.length/6,x/2.4),f.push(...c(x,g))}}for(let v=0;v<l;v++)for(let g=0;g<a;g++){const p=v*(a+1)+g,M=p+a+1;t>0?u.push(p,p+1,M,p+1,M+1,M):u.push(p,M,p+1,p+1,M,M+1)}const m=new me;return m.setAttribute("position",new Zt(h,3)),m.setAttribute("uv",new Zt(d,2)),m.setAttribute("color",new Zt(f,3)),m.setIndex(u),m.computeVertexNormals(),m}function ch(i,t,e,n){const s=Math.max(2,Math.round((e-t)*40)),r=[],o=[],a=[],c=[];for(let h=0;h<=s;h++){const d=Ue(t,e,h/s),f=ln(i,d,n(d))-.12;for(let u=0;u<=4;u++){const m=-f+u/4*2*f;r.push(m,n(d)+(1-Math.pow(u/2-1,2))*.12,d*i.length),o.push(d*i.length/7,m/3.5);const v=u===0||u===4?.55:1;a.push(v,v,v)}}for(let h=0;h<s;h++)for(let d=0;d<4;d++){const f=h*5+d;c.push(f,f+5,f+1,f+1,f+5,f+6)}const l=new me;return l.setAttribute("position",new Zt(r,3)),l.setAttribute("uv",new Zt(o,2)),l.setAttribute("color",new Zt(a,3)),l.setIndex(c),l.computeVertexNormals(),l}function Tu(i,t){const e=new es,n=i.length,s=new yn(n*7),r=S=>{if(S<.15)return[.42,.52,.42];const C=(S<.7?.62:1)*(.88+s.next()*.2);return[C,C,C]},o=S=>Me(i,S)+Ml(i,S)+.95;for(const S of[-1,1]){for(const[E,C]of[[-.5,-.2401],[-.24,.5]])e.add("hull",yr(i,S,E,C,w=>As(i,w),o,0,14,r)),e.add("trim",yr(i,S,E,C,w=>o(w)-.08,w=>o(w)+.14,.1,1,()=>[1,1,1]));e.add("band",yr(i,S,-.5,.49,()=>i.free*.36,()=>i.free*.92,.045,2,()=>[1,1,1]));for(const E of[.28,.98])e.add("trim",yr(i,S,-.5,.49,()=>i.free*E,()=>i.free*E+.2,.13,1,()=>[.8,.8,.8]))}e.add("deck",ch(i,-.24,.47,S=>Me(i,S))),e.add("deck",ch(i,-.5,-.24,S=>Me(i,S)+i.castle));const a=-n/2,c=Me(i,-.5)+i.castle+.95,l=new ul,h=12;for(let S=0;S<=h;S++){const E=Ue(As(i,-.5),c,S/h);S===0?l.moveTo(ln(i,-.5,E),E):l.lineTo(ln(i,-.5,E),E)}for(let S=h;S>=0;S--){const E=Ue(As(i,-.5),c,S/h);l.lineTo(-ln(i,-.5,E),E)}const d=new Qr(l);d.translate(0,0,a);const f=d.getAttribute("uv");for(let S=0;S<f.count;S++)f.setXY(S,f.getX(S)/6,f.getY(S)/2.4);e.add("hull",d,.85);const u=ln(i,-.5,i.free)*2,m=i.castle>2?2:1;for(let S=0;S<m;S++){const E=Me(i,-.5)+i.castle-.85-S*1.7,C=Math.max(2,Math.floor(u/1.25));for(let w=0;w<C;w++){const y=-u*.4+u*.8*w/(C-1);e.box("window",.6,.85,.08,y,E,a-.06),e.box("gilt",.74,.09,.12,y,E+.5,a-.08),e.box("gilt",.74,.09,.12,y,E-.5,a-.08),e.box("gilt",.04,.85,.1,y,E,a-.1)}e.box("gilt",u*.94,.16,.24,0,E-.75,a-.08)}const v=ln(i,-.24,i.free+1)*2-.3;e.box("trim",v,i.castle,.2,0,i.free+i.castle/2,-.24*n),e.box("dark",1.1,Math.min(1.7,i.castle),.06,0,i.free+Math.min(1.7,i.castle)/2,-.24*n+.11);for(const S of[-v*.3,v*.3])e.box("window",.7,.55,.06,S,i.free+i.castle*.58,-.24*n+.11);const g=Math.ceil(i.castle/.35);for(let S=0;S<g;S++)for(const E of[-v*.42,v*.42])e.box("deck",1.1,.12,.34,E,i.free+.16+S*i.castle/g,-.24*n+(g-S)*.33);for(let S=-v/2;S<=v/2;S+=.9)e.rod("trim",xt(S,i.free+i.castle,-.24*n),xt(S,i.free+i.castle+.95,-.24*n),.06,.05,6);e.box("trim",v,.1,.14,0,i.free+i.castle+.95,-.24*n);for(const[S,E,C]of[[.1,2.2,2.6],[-.08,1.8,2.2]]){const w=Me(i,S)+.2;e.box("trim",E,.34,C,0,w,S*n);for(let y=-3;y<=3;y++)e.box("dark",.12,.06,C-.3,y*(E-.3)/7,w+.18,S*n)}e.rod("spar",xt(0,i.free,n*.3),xt(0,i.free+1.15,n*.3),.55,.42,10);for(let S=0;S<6;S++){const E=S/6*Math.PI*2;e.rod("spar",xt(0,i.free+.9,n*.3),xt(Math.cos(E)*1.5,i.free+.9,n*.3+Math.sin(E)*1.5),.06,.05,5)}const p=Math.round(n/4);for(let S=0;S<p;S++){const E=s.range(-.18,.34),w=(s.chance(.5)?-1:1)*s.range(.25,.55)*(ln(i,E,i.free)-1),y=Me(i,E);if(s.chance(.55)){e.rod("spar",xt(w,y,E*n),xt(w,y+.95,E*n),.36,.36,10,.9);for(const D of[.18,.76])e.rod("iron",xt(w,y+D,E*n),xt(w,y+D+.08,E*n),.385,.385,10)}else e.box("trim",.8,.7,.9,w,y+.35,E*n,s.range(0,1.5),1.3)}const M=-.36*n,_=Me(i,-.36)+i.castle;e.box("trim",.24,1,.3,0,_+.5,M),e.box("gilt",.4,.35,.4,0,_+.85,M+1.1);const x=new Wr(.72,.06,6,24);x.translate(0,_+1.25,M-.2),e.add("spar",x);for(let S=0;S<8;S++){const E=S/8*Math.PI*2;e.rod("spar",xt(0,_+1.25,M-.2),xt(Math.cos(E)*.95,_+1.25+Math.sin(E)*.95,M-.2),.04,.035,5)}for(const S of[-u*.38,u*.38])e.rod("iron",xt(S,c,a),xt(S,c+1.1,a-.3),.06,.05,5),e.box("window",.34,.5,.34,S,c+1.3,a-.3),e.box("gilt",.48,.1,.48,S,c+1.6,a-.3);e.box("trim",.28,i.draft+i.free*.5,1.3,0,(i.free*.5-i.draft)/2,a-.6),e.rod("trim",xt(0,As(i,.46),n*.46),xt(0,Me(i,.5)+.9,n*.5),.34,.26,6),e.rod("spar",xt(0,Me(i,.42)+.4,n*.4),xt(0,Me(i,.5)+n*.17,n*.74),n*.0085,n*.004,8),e.rod("gilt",xt(0,i.free*.45,n*.49),xt(0,Me(i,.5)+.5,n*.545),.16,.34,7);const P=new Hs(.34,1);P.translate(0,Me(i,.5)+.85,n*.555),e.add("gilt",P);for(const S of[-1,1]){const C=S*(ln(i,.34,i.free*.6)+.3),w=i.free*.75,y=.34*n,D=.5+n/60;e.rod("iron",xt(C,w+D,y),xt(C,w-D,y),.09,.09,6),e.rod("spar",xt(C,w+D*.8,y-D*.6),xt(C,w+D*.8,y+D*.6),.09,.09,6);const B=new Wr(D*.7,.1,5,12,Math.PI);B.rotateY(Math.PI/2),B.rotateX(Math.PI),B.translate(C,w-D*.35,y),e.add("iron",B)}return e.build(t)}function hh(i,t,e){const n=new es,s=new es,r=.55+i.length/90;for(let o=0;o<i.guns;o++){const a=-.3+.6*(o+.5)/i.guns,c=a*i.length,l=i.free*.66,h=t*ln(i,a,l);n.box("dark",.16,.8*r,.9*r,h+t*.04,l,c),n.box("band",.1,.62*r,.92*r,h+t*.42,l+.7*r,c,0,1,0,t*.95),s.rod("iron",xt(h-t*.6,l,c),xt(h+t*r*.95,l,c),.2*r,.13*r,8),s.rod("iron",xt(h+t*r*.82,l,c),xt(h+t*r,l,c),.17*r,.17*r,8)}return{ports:n.build(e),guns:s.build(e)}}function Mr(i,t,e,n){const o=new Ze(1,1,10,8),a=o.getAttribute("position"),c=new Float32Array(a.count),l=new L,h=new L;for(let f=0;f<a.count;f++){const u=a.getX(f)+.5,m=.5-a.getY(f);l.lerpVectors(i[0],i[1],u),h.lerpVectors(i[2],i[3],u),l.lerp(h,m),a.setXYZ(f,l.x,l.y,l.z),c[f]=Math.sin(u*Math.PI)*Math.sin(Math.min(1,m*.9)*Math.PI)}o.computeVertexNormals();const d=new ce(o,t);return d.castShadow=!0,d.receiveShadow=!0,{mesh:d,base:Float32Array.from(a.array),weight:c,belly:e,phase:n}}class Bx{root=new We;cls;masts=[];guns;flags=[];damageLevel=0;shadows=!0;mats;faction;spec;constructor(t,e,n){this.cls=t,this.mats=n,this.faction=e;const s=this.spec=Ht[t],r=n.get(e);this.root.rotation.order="YXZ",this.root.add(Tu(s,r));const o=hh(s,1,r),a=hh(s,-1,r);this.guns={port:o.guns,starboard:a.guns},this.root.add(o.ports,a.ports,o.guns,a.guns),s.masts.forEach((c,l)=>this.addMast(c,l,r)),this.root.traverse(c=>c.layers.set(1))}addMast(t,e,n){const s=this.spec,r=s.length,o=new We,a=new We,c=t.at*r,l=Me(s,t.at)+Ml(s,t.at);o.position.set(0,l,c),o.add(a);const h=t.height,d=r*.0085+.08,f=new es,u=new es,m=[];f.rod("spar",xt(0,-s.free,0),xt(0,h*.62,0),d,d*.78,10),f.rod("spar",xt(0,h*.57,.28),xt(0,h,.28),d*.6,d*.25,8);const v=h*.57;f.box("trim",d*7,.16,d*5,0,v,.1);for(const E of[.12,.28,.44])f.rod("iron",xt(0,h*E,0),xt(0,h*E+.14,0),d*1.08,d*1.08,10);if(t.squares>0){const E=s.beam*1.55*(.82+h/260);let C=h*.2;const w=h*.96-C;for(let y=0;y<t.squares;y++){const D=w/t.squares*(t.squares===4?[1.3,1.12,.92,.66][y]:t.squares===3?[1.22,1.02,.76][y]:[1.15,.85][y]),B=E*(1-y*.17),k=E*(1-(y+1)*.17)+.5,G=C+D;u.rod("spar",xt(-k/2-.6,G,.62),xt(k/2+.6,G,.62),d*.2,d*.2,6),u.rod("spar",xt(0,G,.62),xt(k/2+.6,G,.62),d*.3,d*.14,6),u.rod("spar",xt(0,G,.62),xt(-k/2-.6,G,.62),d*.3,d*.14,6);const I=Mr([xt(-k/2,G-.15,.75),xt(k/2,G-.15,.75),xt(-B/2,C+.5,.75),xt(B/2,C+.5,.75)],this.mats.sail(this.faction,0),D*.24,e*1.7+y);m.push(I),a.add(I.mesh),C=G+.15}}else{const E=r*.34,C=2.6,w=h*.66,y=h*.9;u.rod("spar",xt(0,C,-.2),xt(0,C+.3,-E),d*.45,d*.3,8),u.rod("spar",xt(0,w,-.2),xt(0,y,-E*.7),d*.35,d*.2,8);const D=Mr([xt(0,w-.2,-.5),xt(0,y-.2,-E*.68),xt(0,C+.35,-.5),xt(0,C+.6,-E*.96)],this.mats.sail(this.faction,0),r*.075,e*2.3);if(m.push(D),a.add(D.mesh),e===0){const B=r*.72-c,k=Mr([xt(0,h*.93,.4),xt(0,h*.92,.55),xt(0,3,1.4),xt(0,Me(s,.5)-l+r*.15,B)],this.mats.sail(this.faction,0),r*.055,4);m.push(k),a.add(k.mesh)}}const g=[],p=(E,C)=>{g.push(E.x,E.y,E.z,C.x,C.y,C.z)},M=ln(s,t.at,Me(s,t.at))+.15;for(const E of[-1,1]){const C=[];for(let y=0;y<5;y++){const D=xt(E*M,.9,-y*r*.019-.2);C.push(D),p(D,xt(E*d*2.5,v,0))}const w=xt(E*d*2.5,v,0);for(let y=.08;y<.93;y+=.055)p(C[0].clone().lerp(w,y),C[4].clone().lerp(w,y));p(xt(E*M,.9,-r*.1),xt(0,h*.97,.28)),p(xt(E*d*3,v,0),xt(0,h*.95,.28))}const _=e===0?xt(0,Me(s,.5)-l+r*.14,r*.72-c):xt(0,h*.2,(s.masts[e-1].at-t.at)*r);p(xt(0,h*.98,.28),_),p(xt(0,v,0),_.clone().multiplyScalar(.75).setY(_.y*.75+.5));const x=new ki(new me,this.mats.rope);x.geometry.setAttribute("position",new Zt(g,3)),o.add(f.build(n),x),a.add(u.build(n));const P=e===(s.masts.length>1?1:0),S=Mr([xt(0,h+1.9,.2),xt(0,h+1.9,-3.4),xt(0,h+.1,.2),xt(0,h+.1,-3.4)],this.mats.flag(this.faction),0,0);P||S.mesh.scale.set(1,.999,.999),S.mesh.visible=P,S.mesh.position.z=.28,this.flags.push(S),o.add(S.mesh),this.root.add(o),this.masts.push({group:o,yardGroup:a,sails:m,square:t.squares>0,fall:0,top:h})}setShadows(t){t!==this.shadows&&(this.shadows=t,this.root.traverse(e=>{e instanceof ce&&(e.castShadow=t)}))}update(t,e,n,s,r){this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(-t.pitch,t.heading,t.roll);for(const d of["port","starboard"]){const f=t.recoil[d],u=f<.12?f/.12:Math.max(0,1-(f-.12)/2.2);this.guns[d].position.x=(d==="port"?-1:1)*u*.75}const o=t.sails>.85?0:t.sails>.6?1:t.sails>.3?2:3;if(o!==this.damageLevel){this.damageLevel=o;for(const d of this.masts)for(const f of d.sails)f.mesh.material=this.mats.sail(this.faction,o)}const a=xe(n-t.heading),c=mt(t.sailSet/3,0,1),l=mt(s/14,.25,1.2)*t.trimEfficiency,h=Ye(2.1,2.9,Math.abs(a))+(1-t.trimEfficiency)*.8;this.masts.forEach((d,f)=>{const u=(t.masts[f]??0)<=0;d.fall=mt(d.fall+(u?r*(.15+d.fall*1.4):-r*3),0,1),d.group.rotation.z=d.fall*1.38*(f%2?-1:1),d.group.rotation.x=d.fall*-.22,d.yardGroup.rotation.y=d.square?t.yard*.85:mt(a*.42,-1.1,1.1)*(1-Math.abs(a)/3.6);for(const p of d.sails){const M=d.square?mt(c*1.25-.02,.07,1):c>.05?mt(.35+c*.65,.35,1):.07,_=p.mesh.geometry.getAttribute("position"),x=_.array,P=d.square?Math.cos(a-t.yard*.85)>-.2?1:-.35:Math.sin(a)>0?1:-1;let S=-1/0;for(let E=1;E<p.base.length;E+=3)S=Math.max(S,p.base[E]);for(let E=0;E<_.count;E++){const C=p.base[E*3],w=p.base[E*3+1],y=p.base[E*3+2],D=p.weight[E],B=Math.sin(e*9+w*1.3+C*.9+y*.7+p.phase)*h*.45+Math.sin(e*1.7+p.phase+w*.2)*.07,k=D*p.belly*M*(l*P+B);x[E*3+1]=S-(S-w)*M,d.square?x[E*3+2]=y+k:x[E*3]=C+k}_.needsUpdate=!0,p.mesh.geometry.computeVertexNormals()}const m=this.flags[f];if(!m.mesh.visible)return;m.mesh.rotation.y=a+Math.PI;const v=m.mesh.geometry.getAttribute("position"),g=v.array;for(let p=0;p<v.count;p++){const M=-(m.base[p*3+2]-.2)/3.6;g[p*3]=Math.sin(e*(4+s*.4)-M*6)*M*.5,g[p*3+1]=m.base[p*3+1]-M*M*mt(1-s/16,0,.8)}v.needsUpdate=!0,m.mesh.geometry.computeVertexNormals()})}deckEye(t){const e=this.spec;return this.root.localToWorld(t.set(e.beam*.2,Me(e,-.33)+e.castle+2.1,-.33*e.length))}dispose(){this.root.traverse(t=>{(t instanceof ce||t instanceof ki)&&t.geometry.dispose()}),this.root.removeFromParent()}}function uh(i,t,e){const n=i.r*3,s=new Ze(n,n,t,t);s.rotateX(-Math.PI/2),s.translate(i.x,0,i.z);const r=s.getAttribute("position");for(let p=0;p<r.count;p++)r.setY(p,Le(i,r.getX(p),r.getZ(p)));s.computeVertexNormals();const o=s.getAttribute("normal"),a=s.getAttribute("uv"),c=new Float32Array(r.count*3),l=new Ft(11902060),h=new Ft(6706232),d=new Ft(4152140),f=new Ft(i.kind==="ruins"?7039546:4872744),u=new Ft(1913880),m=new Ft(i.kind==="hideout"?3814708:6643026),v=new Ft;for(let p=0;p<r.count;p++){const M=r.getX(p),_=r.getY(p),x=r.getZ(p),P=Xi(M*.045,x*.045,3);_<-2?v.copy(d).lerp(l,Ye(-14,-2,_)):_<.9?v.copy(h).lerp(l,Ye(.2,.9,_)):(v.copy(l).lerp(f,Ye(2.2,5.5,_+(P-.5)*6)),v.lerp(u,Ye(.45,.62,P)*Ye(5,12,_)));const S=1-o.getY(p);v.lerp(m,Ye(.18,.38,S+(P-.5)*.15)*Ye(-1,2,_)),v.multiplyScalar(.82+Xi(M*.2,x*.2,2)*.36),c.set([v.r,v.g,v.b],p*3),a.setXY(p,M/14,x/14)}s.setAttribute("color",new Se(c,3));const g=new ce(s,e);return g.receiveShadow=!0,g}function Hx(){const i=new vi(.2,.38,9,7,8);i.translate(0,4.5,0);const t=i.getAttribute("position");for(let s=0;s<t.count;s++){const r=t.getY(s)/9;t.setX(s,t.getX(s)*(1+.14*Math.sin(t.getY(s)*7))+r*r*1.8)}i.computeVertexNormals();const e=[];for(let s=0;s<9;s++){const r=new Ze(6,2.2,8,2);r.translate(3,0,0),r.rotateX(-Math.PI/2);const o=r.getAttribute("position");for(let a=0;a<o.count;a++){const c=o.getX(a)/6;o.setY(a,1.7*c-3.4*c*c+Math.abs(o.getZ(a))*-.3)}r.rotateY(s/9*Math.PI*2+s%2*.2),r.translate(1.8,8.9+s%3*.25,0),r.computeVertexNormals(),e.push(r)}const n=_l(e,!1);for(const s of e)s.dispose();return{trunk:i,crown:n}}function Vx(){const i=new yn(5),t=[];for(let n=0;n<16;n++){const s=new Ze(4.4,4.4);s.rotateX(i.range(-1.4,.2)),s.rotateY(i.range(0,6.3));const r=new L(i.range(-2.6,2.6),5.4+i.range(-1.6,2.4),i.range(-2.6,2.6));s.translate(r.x,r.y,r.z);const o=s.getAttribute("normal"),a=r.clone().setY(r.y-4.2).normalize();for(let c=0;c<o.count;c++)o.setXYZ(c,a.x,a.y,a.z);t.push(s)}const e=_l(t,!1);for(const n of t)n.dispose();return e}function Gx(i){const t=new Hs(1,3),e=t.getAttribute("position"),n=new L;for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s);const r=.62+Xi(n.x*2.2+i,(n.z+n.y*1.3)*2.2,3)*.85;n.multiplyScalar(r),e.setXYZ(s,n.x,n.y*.75,n.z)}return t.computeVertexNormals(),t}function Wx(i,t){const e=new We,n=_x(2),s=yx(8),r=new Te({map:s.map,normalMap:s.normalMap,roughness:.96,vertexColors:!0}),o={stone:new Te({...n,vertexColors:!0,roughness:1}),wood:new Te({color:7031859,roughness:.9,vertexColors:!0}),roof:new Te({color:9060138,roughness:.85,vertexColors:!0,normalMap:n.normalMap}),plaster:new Te({color:12759441,roughness:.92,vertexColors:!0,normalMap:n.normalMap}),glow:new Te({color:2365192,emissive:16752704,emissiveIntensity:0,vertexColors:!0}),iron:new Te({color:1776670,roughness:.5,metalness:.8,vertexColors:!0}),dark:new Te({color:328707,roughness:1,vertexColors:!0})},a=bx(),c=Ex(),l=new Te({map:a,alphaTest:.35,side:Ae,roughness:.8}),h=new Te({map:c,alphaTest:.4,side:Ae,roughness:.85}),d=new Te({color:7232064,roughness:.95}),f=new Te({map:n.map,normalMap:n.normalMap,color:11577500,roughness:.95}),u=Hx(),m=Vx(),v=new vi(.22,.4,6,6);v.translate(0,3,0);const g=Gx(3),p=[],M=(I,U,Y,O,J,it,ot,Ct)=>{const q=Math.cos(J),Q=Math.sin(J),ht=($,R)=>[U+$*q+R*Q,O-$*Q+R*q];if(I.box("stone",it+.4,2.4,ot+.4,U,Y-.6,O,J),Ct){for(const[$,R,ft,ct,It]of[[0,-ot/2,it,.4,2.6],[-it/2,0,.4,ot,1.7],[it/2,ot*.2,.4,ot*.5,3.1]]){const[wt,Ot]=ht($,R);I.box("plaster",ft,It,ct,wt,Y+It/2,Ot,J,.6)}I.box("wood",.25,.25,ot*1.1,U,Y+1.6,O,J+.5,.6,.35);return}I.box("plaster",it,3.6,ot,U,Y+3.6/2,O,J);const K=it*.34,st=Math.atan2(K,it/2),gt=Math.hypot(K,it/2)+.5;for(const $ of[-1,1]){const[R,ft]=ht($*it/4,0);I.box("roof",gt,.22,ot+.8,R,Y+3.6+K/2,ft,J,1,0,-$*st)}const Mt=new ul([new ut(-it/2,0),new ut(it/2,0),new ut(0,K)]);for(const $ of[-1,1]){const R=new Qr(Mt);$<0&&R.rotateY(Math.PI),R.translate(0,3.6,$*ot/2),R.rotateY(J),R.translate(U,Y,O),I.add("plaster",R)}for(const $ of[-1,1])for(const R of[-it*.27,it*.27]){const[ft,ct]=ht(R,$*ot/2+$*.06);I.box("glow",.7,.9,.1,ft,Y+2,ct,J),I.box("wood",.9,.12,.2,ft,Y+2.55,ct,J)}const[zt,Rt]=ht(0,ot/2+.07);I.box("wood",1.1,2.1,.12,zt,Y+1.05,Rt,J,.7)},_=(I,U,Y,O)=>{for(let J=0;J<40;J++){const it=U.range(0,6.283),ot=U.range(.05,1.05)*I.r,Ct=I.x+Math.cos(it)*ot,kt=I.z+Math.sin(it)*ot,q=Le(I,Ct,kt);if(q>=Y&&q<=O&&Math.abs(Le(I,Ct+3,kt)-q)<2.4)return new L(Ct,q,kt)}return null},x=(I,U,Y,O,J,it)=>{let ot=0;for(let Ct=0;Ct<O*8&&ot<O;Ct++){const kt=it+Y.range(-1.1,1.1);let q=U.r*1.2;for(;q>0&&Le(U,U.x+Math.cos(kt)*q,U.z+Math.sin(kt)*q)<2;)q-=4;q-=Y.range(5,55);const Q=U.x+Math.cos(kt)*q,ht=U.z+Math.sin(kt)*q,K=Le(U,Q,ht);K<1.4||K>26||(M(I,Q,K,ht,Y.range(0,6.3),Y.range(5,8),Y.range(6,10),J),ot++)}},P=(I,U,Y,O)=>{const J=Math.atan2(O-U.z,Y-U.x);let it=U.r*1.5;for(;it>0&&Le(U,U.x+Math.cos(J)*it,U.z+Math.sin(J)*it)<1.6;)it-=2;const ot=Math.hypot(Y-U.x,O-U.z)-22,Ct=Math.atan2(Math.cos(J),Math.sin(J));for(let kt=it-4;kt<ot;kt+=3){const q=U.x+Math.cos(J)*kt,Q=U.z+Math.sin(J)*kt;I.box("wood",6,.3,3.05,q,2.1,Q,Ct,.85+kt*7%3*.12);for(const ht of[-2.7,2.7]){const K=q-Math.sin(J)*ht,st=Q+Math.cos(J)*ht;I.box("wood",.5,9,.5,K,-1.7,st,Ct,.55)}Math.round(kt)%12<3&&(I.box("wood",1.1,1.1,1.1,q-Math.sin(J)*1.8,2.8,Q+Math.cos(J)*1.8,Ct+.3,1.1),I.box("glow",.35,.5,.35,q+Math.sin(J)*2.5,3.9,Q-Math.cos(J)*2.5),I.box("wood",.15,1.6,.15,q+Math.sin(J)*2.5,2.9,Q-Math.cos(J)*2.5))}},S=new _e,E=(I,U,Y,O,J)=>{if(!O.length)return;const it=new Oi(U,Y,O.length);O.forEach((ot,Ct)=>{S.position.copy(ot.p),S.rotation.set(ot.tilt,ot.ry,ot.tilt*.5),S.scale.setScalar(ot.s),S.updateMatrix(),it.setMatrixAt(Ct,S.matrix)}),it.castShadow=J,it.receiveShadow=!0,it.computeBoundingSphere(),I.add(it)};for(const I of ke){const U=new yn(I.seed*991),Y=new vv;Y.position.set(I.x,0,I.z);const O=new We;O.position.set(-I.x,0,-I.z);const J=new We;J.position.copy(O.position),O.add(uh(I,190,r)),J.add(uh(I,56,r));const it={haven:1,port:.6,fort:.45,tropical:1.5,rocky:.15,hideout:.45,ruins:.8,wreck:.25,cave:.6}[I.kind],ot=[],Ct=[],kt=[];for(let K=0;K<160*it*t;K++){const st=_(I,U,1.2,9);st&&ot.push({p:st.setY(st.y-.2),ry:U.range(0,6.3),s:U.range(.7,1.35),tilt:U.range(-.12,.12)})}for(let K=0;K<720*it*t;K++){const st=_(I,U,6,I.peak);st&&Ct.push({p:st.setY(st.y-.8),ry:U.range(0,6.3),s:U.range(.7,1.5),tilt:U.range(-.08,.08)})}const q=(I.kind==="rocky"||I.kind==="cave"||I.kind==="hideout"?130:45)*t;for(let K=0;K<q;K++){const st=U.range(0,6.3);let gt=I.r*1.4;for(;gt>0&&Le(I,I.x+Math.cos(st)*gt,I.z+Math.sin(st)*gt)<-3;)gt-=5;gt+=U.range(-14,6);const Mt=I.x+Math.cos(st)*gt,zt=I.z+Math.sin(st)*gt;kt.push({p:new L(Mt,Le(I,Mt,zt),zt),ry:U.range(0,6.3),s:U.range(1,U.chance(.08)?13:5),tilt:U.range(-.4,.4)})}E(O,u.trunk,d,ot,!0),E(O,u.crown,l,ot,!0),E(O,v,d,Ct,!1),E(O,m,h,Ct,!0),E(O,g,f,kt,!0),E(J,m,h,Ct.filter((K,st)=>st%3===0).map(K=>({...K,s:K.s*1.7})),!1),E(J,g,f,kt.filter(K=>K.s>4),!1);const Q=new es,ht=Jn.find(K=>K.islandId===I.id);if(ht){const K=Math.atan2(ht.z-I.z,ht.x-I.x);x(Q,I,U,14,!1,K),P(Q,I,ht.x,ht.z);let st=I.r*1.4;const gt=K+.7;for(;st>0&&Le(I,I.x+Math.cos(gt)*st,I.z+Math.sin(gt)*st)<3;)st-=4;const Mt=I.x+Math.cos(gt)*(st-6),zt=I.z+Math.sin(gt)*(st-6),Rt=Le(I,Mt,zt);Q.rod("plaster",new L(Mt,Rt-2,zt),new L(Mt,Rt+19,zt),3.4,2.1,12),Q.rod("stone",new L(Mt,Rt+19,zt),new L(Mt,Rt+19.6,zt),3,3,12),Q.rod("glow",new L(Mt,Rt+19.6,zt),new L(Mt,Rt+22,zt),1.5,1.5,10),Q.rod("roof",new L(Mt,Rt+22,zt),new L(Mt,Rt+24.4,zt),2.2,.1,10),p.push(new L(Mt,Rt+21,zt))}if(I.kind==="ruins"&&x(Q,I,U,16,!0,1.6),I.kind==="hideout"){x(Q,I,U,9,!1,.7);for(let K=0;K<4;K++){const st=_(I,U,2,14);st&&p.push(st.setY(st.y+.8))}}for(const K of cu.filter(st=>st.islandId===I.id)){const st=hu(K),gt=Math.atan2(Math.cos(K.angle),Math.sin(K.angle)),Mt=Math.cos(gt),zt=Math.sin(gt),Rt=(R,ft,ct)=>[st.x+R*Mt+ct*zt,st.y+ft,st.z-R*zt+ct*Mt],$=(R,ft,ct,It,wt,Ot,At,A=1)=>Q.box(R,ft,ct,It,...Rt(wt,Ot,At),gt,A);$("stone",34,16,14,0,1,-4);for(let R=-16;R<=16;R+=4)$("stone",2.2,1.6,1.4,R,9.8,2.4);for(let R=0;R<K.guns;R++){const ft=(R-(K.guns-1)/2)*4.2;$("dark",1.3,1.3,.3,ft,6,3.05),Q.rod("iron",new L(...Rt(ft,9.3,.4)),new L(...Rt(ft,9.3,4)),.34,.22,8)}for(const R of[-19,19]){Q.rod("stone",new L(...Rt(R,-8,-2)),new L(...Rt(R,15,-2)),6,4.6,12),Q.rod("roof",new L(...Rt(R,15,-2)),new L(...Rt(R,20,-2)),5.4,.2,12);for(const ft of[5,10])$("glow",.8,1.2,.4,R,ft,3.1)}$("wood",.3,12,.3,0,15,-8),$("roof",5,3,.1,2.7,19.4,-8)}if(I.kind==="cave"){let st=I.r*1.4;for(;st>0&&Le(I,I.x+Math.cos(1.4)*st,I.z+Math.sin(1.4)*st)<1;)st-=4;const gt=I.x+Math.cos(1.4)*st,Mt=I.z+Math.sin(1.4)*st,zt=[];for(let $=0;$<=14;$++){const R=$/14*Math.PI;zt.push({p:new L(gt+Math.cos(R)*17*Math.sin(1.4),Math.sin(R)*19,Mt-Math.cos(R)*17*Math.cos(1.4)),ry:$*2.1,s:U.range(6,9),tilt:U.range(-.5,.5)})}E(O,g,f,zt,!0);const Rt=new cl(15,24,0,Math.PI);Rt.rotateY(Math.atan2(Math.cos(1.4),Math.sin(1.4))),Rt.translate(gt-Math.cos(1.4)*3,-.5,Mt-Math.sin(1.4)*3),Q.add("dark",Rt)}if(I.kind==="wreck")for(let K=0;K<4;K++){const st=K*1.7+.4,gt=I.r*U.range(.85,1.25),Mt=Tu(Ht[K%2?"frigate":"brigantine"],i.get(K%2?"choir":"crown"));Mt.position.set(I.x+Math.cos(st)*gt,U.range(-1.8,.4),I.z+Math.sin(st)*gt),Mt.rotation.set(U.range(-.25,.25),U.range(0,6.3),U.range(.25,.75)*(K%2?1:-1)),O.add(Mt);const zt=new ce(new vi(.18,.42,22,7),d);zt.position.copy(Mt.position).y+=8,zt.rotation.set(U.range(-.5,.5),0,U.range(.3,.8)),O.add(zt)}O.add(Q.build(o)),Y.addLevel(O,0),Y.addLevel(J,I.r+1500),e.add(Y)}const C=new yn(404),w=[];for(let I=0;I<26;I++){const U=I/26*6.283+C.range(-.1,.1),Y=C.range(6400,8200);w.push({p:new L(Math.cos(U)*Y,-20,Math.sin(U)*Y),ry:C.range(0,6.3),s:C.range(90,300),tilt:0})}E(e,g,r.clone(),w,!1);const y=e.children[e.children.length-1],D=new Te({color:2898476,roughness:1});y.material.dispose(),y.material=D;const B=new Zr({color:new Ft(8,3.2,.7)}),k=new Hs(.55,1),G=p.map(I=>{const U=new ce(k,B);return U.position.copy(I),e.add(U),U});return e.traverse(I=>I.layers.set(1)),{group:e,update(I,U){o.glow.emissiveIntensity=U*3,G.forEach((Y,O)=>{Y.visible=U>.2,Y.scale.setScalar(Ue(.7,1.3,mt(.5+.5*Math.sin(I*11+O*9)*Math.sin(I*7.3+O),0,1)))})},dispose(){e.traverse(I=>{I instanceof ce&&I.geometry.dispose()});for(const I of[...Object.values(o),r,l,h,d,f,D,B])I.dispose();for(const I of[...Object.values(n),s.map,s.normalMap,a,c])I.dispose()}}}const Au=`
  vec2 skyUv(vec3 d) {
    return vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  }
`,Xx=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,qx=`
  uniform vec3 uSunDir, uSunColor, uZenith, uHorizon, uGround;
  uniform float uCloud, uTime, uFog, uFlash;
  varying vec2 vUv;

  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float density(vec3 p, int oct) {
    vec3 q = p * 0.00125 + vec3(uTime * 0.008, 0.0, uTime * 0.003);
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) {
      if (i >= oct) break;
      s += a * noise(q); q = q * 2.31 + 7.1; a *= 0.5;
    }
    float h = clamp((p.y - 700.0) / 700.0, 0.0, 1.0);
    float shape = smoothstep(0.0, 0.18, h) * smoothstep(1.0, 0.35, h);
    float cover = mix(0.72, 0.22, uCloud);
    return clamp((s - cover) * 3.2, 0.0, 1.0) * shape;
  }

  void main() {
    float az = (vUv.x - 0.5) * 6.2831853;
    float el = (vUv.y - 0.5) * 3.14159265;
    vec3 d = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az));
    float up = max(d.y, 0.0);
    vec3 sky = mix(uHorizon, uZenith, pow(up, 0.52));
    float sd = max(dot(d, uSunDir), 0.0);
    // Forward scattering around the sun, strongest along the horizon.
    sky += uSunColor * (pow(sd, 6.0) * 0.16 + pow(sd, 90.0) * 0.55) * (1.0 - uCloud * 0.75) * smoothstep(-0.12, 0.05, uSunDir.y);
    float clear = 1.0;
    if (d.y > 0.012) {
      float t0 = 700.0 / d.y, t1 = 1400.0 / d.y;
      float steps = 15.0;
      float dt = min((t1 - t0) / steps, 330.0);
      float t = t0 + dt * hash(vec3(vUv * 911.0, 1.0));
      vec3 sum = vec3(0.0);
      vec3 lit = uSunColor * (0.55 + 2.2 * pow(sd, 5.0));
      vec3 amb = mix(uHorizon, uZenith, 0.35) * mix(1.0, 0.42, uCloud * uCloud);
      for (int i = 0; i < 15; i++) {
        vec3 p = d * t;
        float den = density(p, 5);
        if (den > 0.01) {
          float shadow = density(p + uSunDir * 110.0, 3) + density(p + uSunDir * 290.0, 3);
          vec3 c = amb * (0.55 + 0.45 * clamp((p.y - 700.0) / 700.0, 0.0, 1.0)) + lit * exp(-shadow * 2.4) * 0.6 * (1.0 - uCloud * 0.6);
          c += vec3(0.75, 0.8, 1.0) * uFlash * noise(p * 0.004) * 3.0;
          float a = 1.0 - exp(-den * dt * 0.012);
          sum += c * a * clear;
          clear *= 1.0 - a;
          if (clear < 0.02) break;
        }
        t += dt;
      }
      float far = exp(-t0 * 0.00009);
      sky = mix(sky, sky * clear + sum, far);
      clear = mix(1.0, clear, far);
    }
    sky = mix(sky, uHorizon, clamp(uFog * (1.0 - up * 1.6), 0.0, 1.0));
    clear *= 1.0 - clamp(uFog * (1.0 - up), 0.0, 1.0);
    if (d.y < 0.0) sky = mix(uHorizon, uGround, smoothstep(0.0, 0.3, -d.y));
    gl_FragColor = vec4(sky + uFlash * 0.25, clear);
  }
`,$x=`
  uniform sampler2D uPano;
  uniform vec3 uSunDir, uSunColor, uMoonDir;
  uniform float uNight;
  varying vec3 vDir;
  ${Au}
  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  void main() {
    vec3 d = normalize(vDir);
    vec4 s = texture2D(uPano, skyUv(d));
    vec3 c = s.rgb;
    float clear = s.a;
    float above = smoothstep(-0.01, 0.01, d.y);
    c += uSunColor * smoothstep(0.99988, 0.99996, dot(d, uSunDir)) * 40.0 * clear * clear * above;
    float md = dot(d, uMoonDir);
    float disc = smoothstep(0.99975, 0.99982, md);
    float crater = 0.75 + 0.25 * hash(floor(d * 260.0));
    c += vec3(0.75, 0.8, 0.9) * (disc * crater * 3.0 + pow(max(md, 0.0), 600.0) * 0.22) * uNight * clear * above;
    vec3 cell = floor(d * 520.0);
    float star = step(0.9975, hash(cell)) * hash(cell + 3.0);
    c += vec3(0.8, 0.86, 1.0) * star * uNight * clear * clear * above * 1.4;
    gl_FragColor = vec4(c, 1.0);
  }
`,Sr=[{e:-.3,zenith:132108,horizon:659746,sun:9414872,power:0},{e:-.06,zenith:858168,horizon:3811908,sun:16734754,power:.1},{e:.07,zenith:2046574,horizon:14254154,sun:16747068,power:2},{e:.25,zenith:1854607,horizon:12891548,sun:16763274,power:3.2},{e:.7,zenith:1727142,horizon:11125718,sun:16773336,power:3.8},{e:1,zenith:1727142,horizon:11125718,sun:16774372,power:4}];class Yx{dome;texture;sunDir=new L;moonDir=new L;lightDir=new L;lightColor=new Ft;horizon=new Ft;zenith=new Ft;sunColor=new Ft;night=0;lightPower=3;target;quad;quadScene=new Fs;quadCamera=new cs(-1,1,1,-1,0,1);uniforms;pmrem;env=null;strip=0;sinceEnv=99;strips=24;renderer;scratch=new Ft;constructor(t,e){this.renderer=t,this.pmrem=new Oa(t),this.target=new tn(e,e/2,{type:Fn,depthBuffer:!1,wrapS:Us}),this.texture=this.target.texture,this.texture.mapping=Or,this.uniforms={uSunDir:{value:this.lightDir},uSunColor:{value:this.sunColor},uZenith:{value:this.zenith},uHorizon:{value:this.horizon},uGround:{value:new Ft(726299)},uCloud:{value:.2},uTime:{value:0},uFog:{value:0},uFlash:{value:0}},this.quad=new ce(new Ze(2,2),new Ne({uniforms:this.uniforms,vertexShader:Xx,fragmentShader:qx,depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.dome=new ce(new to(1,48,24),new Ne({uniforms:{uPano:{value:this.texture},uSunDir:{value:this.sunDir},uSunColor:{value:this.sunColor},uMoonDir:{value:this.moonDir},uNight:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:$x,side:Oe,depthWrite:!1})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10}get environment(){return this.env?.texture??null}palette(t,e){const n=(t-6)/24*Math.PI*2,s=Math.sin(n)*.86;this.sunDir.set(Math.cos(n)*.92,s,Math.cos(n)*.3+.28).normalize(),this.moonDir.set(-Math.cos(n)*.7,Math.max(.25,-s),-.55).normalize(),this.night=Ye(.08,-.14,this.sunDir.y);const r=this.sunDir.y;let o=0;for(;o<Sr.length-2&&r>Sr[o+1].e;)o++;const a=Sr[o],c=Sr[o+1],l=mt((r-a.e)/(c.e-a.e),0,1);this.zenith.setHex(a.zenith).lerp(this.scratch.setHex(c.zenith),l),this.horizon.setHex(a.horizon).lerp(this.scratch.setHex(c.horizon),l),this.sunColor.setHex(a.sun).lerp(this.scratch.setHex(c.sun),l);let h=Ue(a.power,c.power,l);const d=mt((e.cloud-.55)*2,0,1),f=1-mt((e.sea-1)*.3,0,.55),u=m=>m.r*.25+m.g*.6+m.b*.15;for(const m of[this.zenith,this.horizon])m.lerp(this.scratch.setScalar(u(m)*f).multiply(new Ft(.86,.95,1.05)),d*.92);h*=1-d*.82,this.lightPower=h,this.lightDir.copy(this.sunDir),this.lightColor.copy(this.sunColor),this.sunDir.y<-.03&&(this.lightDir.copy(this.moonDir),this.lightColor.setHex(9348829),this.lightPower=.55*(1-d*.7),this.sunColor.setHex(2504798).multiplyScalar(1-d*.7))}update(t,e,n,s,r){this.palette(t,e),this.uniforms.uCloud.value=e.cloud,this.uniforms.uTime.value=n,this.uniforms.uFog.value=mt(e.fog,0,1)*.95,this.uniforms.uFlash.value=r,this.dome.material.uniforms.uNight.value=this.night;const o=this.env===null,a=this.target.height/this.strips;this.target.scissorTest=!o,this.target.scissor.set(0,this.strip*a,this.target.width,a),this.strip=(this.strip+1)%this.strips;const c=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.target),this.renderer.render(this.quadScene,this.quadCamera),this.renderer.setRenderTarget(c),this.sinceEnv+=s,(o||this.sinceEnv>4)&&(this.sinceEnv=0,this.target.scissorTest=!1,this.env=this.pmrem.fromEquirectangular(this.texture,this.env))}reset(){this.env?.dispose(),this.env=null}dispose(){this.reset(),this.pmrem.dispose(),this.target.dispose()}}const ns=Va.length,dh=ke.length,Cu=`
  uniform vec4 uWaveA[${ns}];
  uniform vec2 uWaveB[${ns}];
  uniform vec3 uIsles[${dh}];
  uniform float uTime;
  float shelter(vec2 p) {
    float f = 1.0;
    for (int i = 0; i < ${dh}; i++) {
      float t = clamp((length(p - uIsles[i].xy) - uIsles[i].z * 0.95) / (uIsles[i].z * 1.1), 0.0, 1.0);
      f = min(f, 0.18 + 0.82 * t * t * (3.0 - 2.0 * t));
    }
    return f;
  }
`,jx=`
  uniform vec2 uCentre;
  uniform mat4 uReflMatrix;
  varying vec3 vWorld;
  varying vec2 vSource;
  varying float vDamp;
  varying float vHeight;
  varying vec4 vRefl;
  ${Cu}
  void main() {
    vec2 p = position.xz + uCentre;
    float dist = length(position.xz);
    float damp = shelter(p);
    vec3 pos = vec3(p.x, 0.0, p.y);
    for (int i = 0; i < ${ns}; i++) {
      vec4 a = uWaveA[i];
      float len = 6.2831853 / a.z;
      // Waves shorter than the mesh can carry at this range are left to the normals.
      float keep = 1.0 - smoothstep(len * 9.0, len * 22.0, dist);
      float amp = uWaveB[i].x * damp * keep;
      float th = a.z * dot(a.xy, p) - a.w * uTime;
      pos.x += uWaveB[i].y * amp * a.x * cos(th);
      pos.z += uWaveB[i].y * amp * a.y * cos(th);
      pos.y += amp * sin(th);
    }
    vWorld = pos;
    vSource = p;
    vDamp = damp;
    vHeight = pos.y;
    vRefl = uReflMatrix * vec4(pos.x, 0.0, pos.z, 1.0);
    gl_Position = projectionMatrix * viewMatrix * vec4(pos, 1.0);
  }
`,Zx=`
  uniform sampler2D uScene, uDepth, uSky, uRipple, uFoam, uWake, uRefl;
  uniform vec2 uResolution, uWakeCentre, uWindDir;
  uniform float uWakeSize, uNear, uFar, uWind, uRain, uReflOn, uFlash;
  uniform vec3 uSunDir, uSunColor, uAmbient;
  uniform float uSunPower;
  varying vec3 vWorld;
  varying vec2 vSource;
  varying float vDamp;
  varying float vHeight;
  varying vec4 vRefl;
  ${Cu}
  ${Au}

  float linearDepth(float d) { return uNear * uFar / (uFar - d * (uFar - uNear)); }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  vec2 rainRipple(vec2 p) {
    vec2 sum = vec2(0.0);
    for (int i = 0; i < 2; i++) {
      vec2 q = p * (0.9 + float(i) * 0.53) + float(i) * 19.7;
      vec2 cell = floor(q);
      vec2 f = fract(q) - 0.5;
      float h = hash(cell);
      vec2 o = vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5;
      float age = fract(uTime * 1.3 + h);
      vec2 v = f - o * 0.5;
      float r = length(v);
      float ring = sin((r - age * 0.55) * 42.0) * smoothstep(0.09, 0.0, abs(r - age * 0.55)) * (1.0 - age);
      sum += v / max(r, 0.001) * ring;
    }
    return sum;
  }

  void main() {
    vec3 toEye = cameraPosition - vWorld;
    float dist = length(toEye);
    vec3 V = toEye / dist;

    // Analytic slope of the swell, per pixel, so distant water keeps its shape.
    vec2 slope = vec2(0.0);
    float pinch = 0.0;
    for (int i = 0; i < ${ns}; i++) {
      vec4 a = uWaveA[i];
      float len = 6.2831853 / a.z;
      float amp = uWaveB[i].x * vDamp * (1.0 - smoothstep(len * 60.0, len * 180.0, dist));
      float th = a.z * dot(a.xy, vSource) - a.w * uTime;
      slope += a.xy * a.z * amp * cos(th);
      pinch += uWaveB[i].y * a.z * amp * sin(th);
    }
    float chop = 0.14 + clamp(uWind / 24.0, 0.0, 1.0) * 0.42;
    vec2 drift = uWindDir * uTime;
    vec2 n1 = texture2D(uRipple, (vSource - drift * 1.7) / 21.0).xy * 2.0 - 1.0;
    vec2 n2 = texture2D(uRipple, (vSource.yx + drift * 0.9) / 7.3).xy * 2.0 - 1.0;
    vec2 n3 = texture2D(uRipple, (vSource - drift * 4.1) / 91.0).xy * 2.0 - 1.0;
    float fine = 1.0 - smoothstep(40.0, 420.0, dist);
    vec2 detail = n1 * chop * (1.0 - smoothstep(300.0, 2200.0, dist)) + n2 * chop * 0.65 * fine + n3 * chop * 0.55;
    if (uRain > 0.02 && dist < 110.0) detail += rainRipple(vSource) * uRain * 0.55 * (1.0 - dist / 110.0);
    vec3 N = normalize(vec3(-slope.x - detail.x, 1.0, -slope.y - detail.y));
    bool under = !gl_FrontFacing;
    if (under) N = -N;

    vec2 screen = gl_FragCoord.xy / uResolution;
    float surfaceDist = linearDepth(gl_FragCoord.z);
    float bedDist = linearDepth(texture2D(uDepth, screen).x);
    float thick = max(bedDist - surfaceDist, 0.0);

    vec2 bend = N.xz * 0.045 * clamp(thick * 0.12, 0.0, 1.0);
    vec2 ruv = clamp(screen + bend, 0.001, 0.999);
    float rDist = linearDepth(texture2D(uDepth, ruv).x);
    if (rDist < surfaceDist) { ruv = screen; rDist = bedDist; }
    vec3 seen = texture2D(uScene, ruv).rgb;
    float through = max(rDist - surfaceDist, 0.0);

    float sunUp = clamp(uSunDir.y * 2.5 + 0.15, 0.05, 1.0);
    vec3 light = uSunColor * uSunPower * 0.16 * sunUp + uAmbient;
    vec3 deep = vec3(0.006, 0.042, 0.058) * light * 1.7;
    vec3 absorb = exp(-through * vec3(0.42, 0.11, 0.085));
    vec3 shallow = vec3(0.03, 0.2, 0.19) * light;
    float murk = 1.0 - exp(-through * 0.11);
    vec3 body = seen * absorb * (1.0 - murk * 0.6) + mix(shallow, deep, clamp(through * 0.055, 0.0, 1.0)) * murk;
    // Light scattering through the thin crests when looking toward the sun.
    float sss = pow(max(dot(V, -normalize(vec3(uSunDir.x, -0.15, uSunDir.z))), 0.0), 3.0) * clamp(vHeight * 0.45 + 0.35, 0.0, 1.0);
    body += vec3(0.02, 0.21, 0.17) * uSunColor * sss * sunUp * uSunPower * 0.2;

    vec3 col;
    if (under) {
      float window = smoothstep(0.62, 0.78, abs(dot(V, N)));
      vec3 above = texture2D(uSky, skyUv(normalize(vec3(-V.x * 0.7, abs(V.y) + 0.3, -V.z * 0.7)))).rgb;
      col = mix(vec3(0.004, 0.05, 0.066) * light * 2.0, above * vec3(0.55, 0.85, 0.9), window);
      gl_FragColor = vec4(col, 1.0);
      return;
    }

    float rough = clamp(0.035 + uWind * 0.0032 + dist * 0.000085 + uRain * 0.08, 0.035, 0.42);
    vec3 R = reflect(-V, N);
    R.y = abs(R.y);
    vec3 refl = texture2D(uSky, skyUv(R)).rgb;
    if (uReflOn > 0.5) {
      vec4 r = texture2DProj(uRefl, vRefl + vec4(N.xz * 1.4 * vRefl.w / max(8.0, dist * 0.22), 0.0, 0.0));
      refl = mix(refl, r.rgb, clamp(r.a, 0.0, 1.0));
    }
    float NdotV = max(dot(N, V), 0.0);
    float F = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);
    F *= 1.0 - rough * 0.9;
    col = mix(body, refl, F);

    // Sun and moon glitter.
    vec3 H = normalize(V + uSunDir);
    float a2 = rough * rough * rough * rough + 0.00006;
    float NdotH = max(dot(N, H), 0.0);
    float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
    float spec = a2 / (3.14159 * denom * denom);
    col += uSunColor * uSunPower * min(spec * 0.025, 14.0) * (0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0)) * smoothstep(-0.02, 0.06, uSunDir.y);

    // Foam: breaking crests, surf along the coast, wakes and splashes.
    vec4 lace = texture2D(uFoam, (vSource - drift * 0.8) / 27.0);
    float lace2 = texture2D(uFoam, (vSource.yx + drift * 0.35) / 8.5).r;
    float grain = lace.r * 0.75 + lace2 * 0.55;
    float breaking = smoothstep(0.34, 0.62, pinch + (n3.x + n3.y) * 0.1) * smoothstep(6.0, 16.0, uWind);
    float caps = breaking * smoothstep(0.18, 0.75, grain + breaking * 0.25);
    float column = thick * max(V.y, 0.08);
    float surfBand = 0.5 + 0.5 * sin(column * 4.2 - uTime * 1.9 + n3.x * 3.0);
    float surf = (1.0 - smoothstep(0.0, 2.6, column)) * smoothstep(0.55, 1.0, surfBand * 0.6 + grain * 0.8);
    surf = max(surf, (1.0 - smoothstep(0.0, 0.5, column)) * clamp(grain * 1.1 - 0.12, 0.0, 0.75));
    vec2 wuv = (vSource - uWakeCentre) / uWakeSize + 0.5;
    float wake = 0.0;
    if (wuv.x > 0.0 && wuv.x < 1.0 && wuv.y > 0.0 && wuv.y < 1.0) wake = clamp(texture2D(uWake, wuv).r, 0.0, 1.4);
    float wakeFoam = smoothstep(0.16, 1.25, wake * (0.22 + grain * 1.35));
    float foam = clamp(caps + surf + wakeFoam, 0.0, 1.0);
    vec3 foamColor = (uSunColor * uSunPower * 0.14 * sunUp + uAmbient * 1.3) * (0.7 + 0.3 * grain);
    col = mix(col, foamColor, foam * 0.92);
    col += vec3(0.02, 0.09, 0.085) * light * clamp(wake, 0.0, 1.0) * (1.0 - foam);
    col += uFlash * vec3(0.16, 0.2, 0.27) * (F + 0.1);
    gl_FragColor = vec4(col, 1.0);
  }
`;function Kx(i,t){const e=[0];let n=0;for(;n<14e3;)n+=Math.max(t,n*t*.032),e.push(n);const s=[0,0,0],r=[];for(let a=1;a<e.length;a++)for(let c=0;c<i;c++){const l=c/i*Math.PI*2;s.push(Math.cos(l)*e[a],0,Math.sin(l)*e[a])}for(let a=0;a<i;a++)r.push(0,1+(a+1)%i,1+a);for(let a=1;a<e.length-1;a++){const c=1+(a-1)*i,l=c+i;for(let h=0;h<i;h++){const d=(h+1)%i;r.push(c+h,c+d,l+h,c+d,l+d,l+h)}}const o=new me;return o.setAttribute("position",new Zt(s,3)),o.setIndex(r),o}class Jx{mesh;uniforms;constructor(t){const e=Array.from({length:ns},()=>new ne),n=Array.from({length:ns},()=>new ut);this.uniforms={uWaveA:{value:e},uWaveB:{value:n},uIsles:{value:ke.map(r=>new L(r.x,r.z,r.r))},uTime:{value:0},uCentre:{value:new ut},uScene:{value:null},uDepth:{value:null},uSky:{value:null},uRipple:{value:Mx()},uFoam:{value:Sx()},uWake:{value:null},uWakeCentre:{value:new ut},uWakeSize:{value:800},uRefl:{value:null},uReflMatrix:{value:new ee},uReflOn:{value:0},uResolution:{value:new ut},uNear:{value:.5},uFar:{value:2e4},uWind:{value:8},uWindDir:{value:new ut(0,1)},uRain:{value:0},uFlash:{value:0},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new Ft},uSunPower:{value:3},uAmbient:{value:new Ft}};const s=t>=2?{radial:360,step:.75}:t===1?{radial:240,step:1.1}:{radial:160,step:1.7};this.mesh=new ce(Kx(s.radial,s.step),new Ne({uniforms:this.uniforms,vertexShader:jx,fragmentShader:Zx,side:Ae})),this.mesh.frustumCulled=!1}setWaves(t,e){t.forEach((n,s)=>{this.uniforms.uWaveA.value[s].set(n.dx,n.dz,n.k,n.w),this.uniforms.uWaveB.value[s].set(n.amp,mt(n.q,0,2))}),this.uniforms.uTime.value=e}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.uniforms.uRipple.value.dispose(),this.uniforms.uFoam.value.dispose()}}const Qx="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",t_=`
  uniform sampler2D uTex; uniform vec2 uTexel; uniform float uThreshold; varying vec2 vUv;
  void main(){
    vec3 c = (texture2D(uTex, vUv + uTexel * vec2(-1,-1)).rgb + texture2D(uTex, vUv + uTexel * vec2(1,-1)).rgb
            + texture2D(uTex, vUv + uTexel * vec2(-1,1)).rgb + texture2D(uTex, vUv + uTexel * vec2(1,1)).rgb) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    c *= max(l - uThreshold, 0.0) / max(l, 0.001);
    gl_FragColor = vec4(min(c, vec3(24.0)), 1.0);
  }
`,e_=`
  uniform sampler2D uTex; uniform vec2 uTexel; varying vec2 vUv;
  void main(){
    vec3 c = vec3(0.0);
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++)
      c += texture2D(uTex, vUv + uTexel * vec2(x, y)).rgb * float((2 - abs(x)) * (2 - abs(y))) / 16.0;
    gl_FragColor = vec4(c, 1.0);
  }
`,n_=`
  uniform sampler2D uTex, uDepth, uBloom;
  uniform mat4 uInvProj, uCamWorld;
  uniform vec3 uFogColor, uSunColor, uSunDir;
  uniform float uFogDensity, uTime, uRain, uUnder, uNight, uHurt, uExposure, uAspect;
  uniform vec2 uTexel;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }

  void main() {
    vec2 uv = vUv;
    // Drops running down the glass in a downpour.
    if (uRain > 0.05) {
      for (int i = 0; i < 2; i++) {
        vec2 grid = vec2(uAspect, 1.0) * (7.0 + float(i) * 5.0);
        vec2 p = uv * grid + vec2(0.0, uTime * (0.22 + float(i) * 0.18));
        vec2 cell = floor(p);
        vec2 f = fract(p) - 0.5 - (vec2(hash(cell), hash(cell + 9.0)) - 0.5) * 0.6;
        float on = step(1.0 - uRain * 0.14, hash(cell + float(i) * 31.0));
        float d = length(f * vec2(1.0, 0.7));
        uv -= f * smoothstep(0.17, 0.05, d) * on * 0.06;
      }
    }
    if (uUnder > 0.5) uv += vec2(sin(uv.y * 26.0 + uTime * 2.1), cos(uv.x * 22.0 + uTime * 1.7)) * 0.004;

    // A small edge filter: smooth only where neighbours disagree.
    vec3 c = texture2D(uTex, uv).rgb;
    vec3 a = texture2D(uTex, uv + uTexel * vec2(-0.5, -0.5)).rgb, b = texture2D(uTex, uv + uTexel * vec2(0.5, -0.5)).rgb;
    vec3 d2 = texture2D(uTex, uv + uTexel * vec2(-0.5, 0.5)).rgb, e = texture2D(uTex, uv + uTexel * vec2(0.5, 0.5)).rgb;
    vec3 avg = (a + b + d2 + e) * 0.25;
    float edge = clamp(dot(abs(c - avg), vec3(0.6)) / (dot(avg, vec3(0.33)) + 0.1), 0.0, 1.0);
    c = mix(c, avg, edge * 0.7);

    float depth = texture2D(uDepth, uv).x;
    vec4 view = uInvProj * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    view /= view.w;
    vec3 world = (uCamWorld * view).xyz;
    vec3 eye = uCamWorld[3].xyz;
    vec3 ray = world - eye;
    float dist = length(ray);
    vec3 dir = ray / dist;
    if (uUnder > 0.5) {
      float murk = 1.0 - exp(-min(dist, 400.0) * 0.045);
      c = mix(c * vec3(0.45, 0.8, 0.85), vec3(0.006, 0.055, 0.072) * (1.0 - uNight * 0.8), murk);
    } else if (depth < 0.9999999) {
      // Haze thins with altitude and glows toward the sun.
      float height = exp(-max(mix(eye.y, world.y, 0.5), 0.0) * 0.006);
      float x = dist * uFogDensity;
      float fog = (1.0 - exp(-x * x)) * mix(0.35, 1.0, height);
      vec3 hazed = uFogColor + uSunColor * pow(max(dot(dir, uSunDir), 0.0), 8.0) * 0.35;
      c = mix(c, hazed, clamp(fog, 0.0, 1.0));
    }
    c += texture2D(uBloom, uv).rgb * 0.55;
    c = aces(c * uExposure);
    // Cool shadows, warm highlights, restrained colour.
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, 0.93);
    c *= mix(vec3(0.93, 0.99, 1.07), vec3(1.05, 1.0, 0.94), smoothstep(0.05, 0.7, l));
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
    vec2 q = vUv - 0.5;
    float vig = dot(q, q);
    c *= 1.0 - vig * 0.55;
    c = mix(c, vec3(0.42, 0.02, 0.01), clamp(uHurt * vig * 2.6, 0.0, 0.8));
    c = pow(c, vec3(1.0 / 2.2));
    c += (hash(vUv * 917.0 + uTime) - 0.5) / 180.0;
    gl_FragColor = vec4(c, 1.0);
  }
`;class i_{scene=new Fs;camera=new cs(-1,1,1,-1,0,1);quad=new ce(new Ze(2,2));downMat;upMat;material;mips=[];constructor(){const t=(e,n,s=!1)=>new Ne({vertexShader:Qx,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1,blending:s?qi:In,transparent:s});this.downMat=t(t_,{uTex:{value:null},uTexel:{value:new ut},uThreshold:{value:1}}),this.upMat=t(e_,{uTex:{value:null},uTexel:{value:new ut}},!0),this.material=t(n_,{uTex:{value:null},uDepth:{value:null},uBloom:{value:null},uInvProj:{value:new ee},uCamWorld:{value:new ee},uFogColor:{value:new Ft},uSunColor:{value:new Ft},uSunDir:{value:new L},uFogDensity:{value:0},uTime:{value:0},uRain:{value:0},uUnder:{value:0},uNight:{value:0},uHurt:{value:0},uExposure:{value:1},uAspect:{value:1.6},uTexel:{value:new ut}}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}setSize(t,e){for(const n of this.mips)n.dispose();this.mips=[];for(let n=1;n<=5;n++)this.mips.push(new tn(Math.max(2,t>>n),Math.max(2,e>>n),{type:Fn,depthBuffer:!1}));this.material.uniforms.uTexel.value.set(1/t,1/e),this.material.uniforms.uAspect.value=t/e}pass(t,e,n){this.quad.material=e,t.setRenderTarget(n),t.render(this.scene,this.camera)}render(t,e,n){const s=this.material.uniforms;t.autoClear=!1;let r=e;const o=n?this.mips.length:1;for(let a=0;a<o;a++)this.downMat.uniforms.uTex.value=r.texture,this.downMat.uniforms.uTexel.value.set(.5/r.width,.5/r.height),this.downMat.uniforms.uThreshold.value=a===0?n?1.15:1e3:0,this.pass(t,this.downMat,this.mips[a]),r=this.mips[a];for(let a=o-2;a>=0;a--)this.upMat.uniforms.uTex.value=this.mips[a+1].texture,this.upMat.uniforms.uTexel.value.set(1/this.mips[a+1].width,1/this.mips[a+1].height),this.pass(t,this.upMat,this.mips[a]);s.uTex.value=e.texture,s.uDepth.value=e.depthTexture,s.uBloom.value=this.mips[0].texture,this.pass(t,this.material,null),t.autoClear=!0}dispose(){for(const t of this.mips)t.dispose();for(const t of[this.downMat,this.upMat,this.material])t.dispose();this.quad.geometry.dispose()}}const Ru={low:{tier:0,ratio:.75,shadow:0,reflect:0,bloom:!1,sky:512,density:.4},medium:{tier:1,ratio:1,shadow:1024,reflect:.35,bloom:!0,sky:768,density:.65},high:{tier:2,ratio:1.25,shadow:2048,reflect:.5,bloom:!0,sky:768,density:1},ultra:{tier:2,ratio:2,shadow:4096,reflect:.75,bloom:!0,sky:1536,density:1.4}};class s_{gl;scene=new Fs;camera=new Ge(55,1,.5,2e4);mirror=new Ge;quality;sky;ocean;islands;fx;mats=kx();post=new i_;ships=new Map;sun=new ex(16777215,3);hemi=new Kv(12571903,2240568,.4);solid;main;reflection;copy;copyScene=new Fs;copyCamera=new cs(-1,1,1,-1,0,1);eye=new L;target=new L;tmp=new L;tmp2=new L;shown=null;cine=0;hurt=0;lastHp=0;clock=0;dynamicScale=1;slow=0;fast=0;constructor(t,e){this.quality=Ru[e],this.gl=new gv({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.gl.shadowMap.enabled=this.quality.shadow>0,this.gl.shadowMap.type=Za,this.gl.info.autoReset=!1,this.sky=new Yx(this.gl,this.quality.sky),this.ocean=new Jx(this.quality.tier),this.islands=Wx(this.mats,this.quality.density),this.fx=new Px(this.quality.density);const n=this.sun.shadow;this.sun.castShadow=this.quality.shadow>0,n.mapSize.setScalar(this.quality.shadow||512),n.camera.left=n.camera.bottom=-75,n.camera.right=n.camera.top=75,n.camera.near=10,n.camera.far=500,n.bias=-4e-4,n.normalBias=.6,this.sun.layers.enableAll(),this.hemi.layers.enableAll(),this.sky.dome.layers.set(0),this.ocean.mesh.layers.set(3),this.scene.add(this.sky.dome,this.sun,this.sun.target,this.hemi,this.islands.group,this.ocean.mesh,this.fx.group,this.fx.solids),this.copy=new ce(new Ze(2,2),new Ne({uniforms:{uTex:{value:null},uDepth:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uTex, uDepth; varying vec2 vUv; void main(){ gl_FragColor = texture2D(uTex, vUv); gl_FragDepth = texture2D(uDepth, vUv).x; }",depthTest:!0,depthWrite:!0,depthFunc:zr})),this.copy.frustumCulled=!1,this.copyScene.add(this.copy),this.resize()}resize(){const t=window.innerWidth,e=window.innerHeight,n=Math.min(window.devicePixelRatio||1,this.quality.ratio)*this.dynamicScale;this.gl.setPixelRatio(n),this.gl.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix();const s=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));for(const c of[this.solid,this.main,this.reflection])c?.dispose();const o=c=>new tn(s,r,{type:Fn,samples:c,depthTexture:new ol(s,r,dn)});this.solid=o(this.quality.ratio>=2?4:this.quality.tier===2?2:0),this.main=o(0);const a=this.quality.reflect||.1;this.reflection=new tn(Math.max(2,Math.round(s*a)),Math.max(2,Math.round(r*a)),{type:Fn}),this.post.setSize(s,r),this.ocean.uniforms.uResolution.value.set(s,r)}adapt(t){this.slow=t>37?this.slow+1:Math.max(0,this.slow-2),this.fast=t<17.5?this.fast+1:0,this.slow>90&&this.dynamicScale>.55?(this.dynamicScale-=.15,this.slow=0,this.resize()):this.fast>900&&this.dynamicScale<1&&(this.dynamicScale+=.15,this.fast=0,this.resize())}reset(t){for(const e of this.ships.values())e.dispose();this.ships.clear(),this.sky.reset(),this.shown=null,this.lastHp=t.player.hp,this.hurt=0}event(t,e){this.fx.event(t,e,this.camera)}syncShips(t,e){const n=new Set;for(const s of t.ships){n.add(s.id);let r=this.ships.get(s.id);r&&r.cls!==s.cls&&(r.dispose(),r=void 0),r||(r=new Bx(s.cls,s.faction,this.mats),this.scene.add(r.root),this.ships.set(s.id,r)),r.root.visible=s===t.player||jt(s.x,s.z,this.camera.position.x,this.camera.position.z)<2600,r.root.visible&&(r.update(s,t.time,t.weather.windHeading,t.weather.windSpeed,e),r.setShadows(jt(s.x,s.z,t.player.x,t.player.z)<110))}for(const[s,r]of this.ships)n.has(s)||(r.dispose(),this.ships.delete(s))}placeCamera(t,e,n){const s=t.player,r=Ht[s.cls],o=this.camera,a=this.shown!==e.mode;this.shown=e.mode;const c=e.spyglass?16:e.mode==="deck"?68:55;if(o.fov+=(c-o.fov)*mt(n*8,0,1),e.orbit||e.mode==="cinematic"){this.cine+=n;const l=e.orbit?0:Math.floor(this.cine/9)%4,h=this.cine%9,d=s.heading+(e.orbit?this.cine*.045+2.3:[.9+h*.06,2.6+h*.03,-1.45+h*.04,-2.7-h*.05][l]),f=r.length*(e.orbit?2.3:[1.5,2.6,1.15,2.1][l]),u=e.orbit?r.length*.42:[r.free+3,r.length*.9,r.free+1,r.length*.4][l];this.eye.set(s.x+Math.sin(d)*f,s.y+u,s.z+Math.cos(d)*f),this.target.set(s.x,s.y+r.masts[0].height*.32,s.z),o.position.copy(this.eye)}else if(e.mode==="deck"){const l=this.ships.get(s.id);l&&(l.root.updateMatrixWorld(),l.deckEye(this.eye)),o.position.copy(this.eye);const h=e.yaw;this.target.set(this.eye.x+Math.sin(h)*Math.cos(e.pitch),this.eye.y-Math.sin(e.pitch),this.eye.z+Math.cos(h)*Math.cos(e.pitch))}else{const l=r.length*1.9*e.zoom+8,h=s.y+r.free+r.length*.2;this.eye.set(s.x-Math.sin(e.yaw)*Math.cos(e.pitch)*l,h+Math.sin(e.pitch)*l,s.z-Math.cos(e.yaw)*Math.cos(e.pitch)*l),a?o.position.copy(this.eye):o.position.lerp(this.eye,mt(n*9,0,1)),this.target.set(s.x+Math.sin(e.yaw)*r.length,h,s.z+Math.cos(e.yaw)*r.length)}if(e.mode!=="deck"||e.orbit){const l=Math.max(pn(t.waves,o.position.x,o.position.z,t.time)+1.4,cn(o.position.x,o.position.z)+3);o.position.y=Math.max(o.position.y,l)}if(o.up.set(0,1,0),e.mode==="deck"&&e.shake&&!e.orbit){const l=xe(e.yaw-s.heading),h=s.roll*Math.cos(l)-s.pitch*Math.sin(l);o.up.set(Math.cos(e.yaw)*h*.6,1,-Math.sin(e.yaw)*h*.6).normalize()}if(o.lookAt(this.target),e.shake){const l=this.fx.shake*this.fx.shake*.02+t.weather.lightning*.0012;o.rotateX(Math.sin(this.clock*61)*l),o.rotateY(Math.sin(this.clock*47)*l),o.rotateZ(Math.sin(this.clock*53)*l*.6)}o.updateProjectionMatrix(),o.updateMatrixWorld()}aim(t,e,n){const s=t.player,r=this.camera.getWorldDirection(this.tmp),o=this.camera.position;let a=0,c=o.x,l=o.z;for(let M=8;M<900&&(c=o.x+r.x*M,l=o.z+r.z*M,!(o.y+r.y*M<=1));M+=4);a=jt(s.x,s.z,c,l);let h=Math.atan2(c-s.x,l-s.z);(a<30||e.mode==="chase"&&jt(o.x,o.z,c,l)<jt(o.x,o.z,s.x,s.z))&&(h=Math.atan2(r.x,r.z),a=200);const d=n==="grape"?190:n==="chain"?320:480;a=mt(a,30,d);let f=1,u=.09,m=null;for(const M of t.ships){if(M===s||M.sinking>0)continue;const _=this.tmp2.set(M.x-o.x,M.y+Ht[M.cls].free-o.y,M.z-o.z),x=Math.abs(xe(Math.atan2(_.x,_.z)-Math.atan2(r.x,r.z))),P=jt(s.x,s.z,M.x,M.z);x<u&&P<d&&(u=x,m=M)}if(m){a=jt(s.x,s.z,m.x,m.z),h=Math.atan2(m.x-s.x,m.z-s.z)+mt(xe(h-Math.atan2(m.x-s.x,m.z-s.z)),-.05,.05);const M=Math.atan2(r.y,Math.hypot(r.x,r.z));f=m.y+Ht[m.cls].free*.55+mt((M+e.pitch*0)*a*.25+4,-2,n==="chain"?18:6)}for(const M of t.forts){if(M.hp<=0)continue;const _=Math.abs(xe(Math.atan2(M.x-o.x,M.z-o.z)-Math.atan2(r.x,r.z))),x=jt(s.x,s.z,M.x,M.z);_<u&&x<d&&(u=_,a=x,h=Math.atan2(M.x-s.x,M.z-s.z),f=M.y+5)}const v=s.x+Math.sin(h)*a,g=s.z+Math.cos(h)*a,p=ts(s,v,g);return{x:v,y:f,z:g,range:a,side:p.side,bears:p.off<=pl}}trajectory(t,e,n){const s=[],r=t.player;if(e&&e.bears&&r.sinking===0){const o=us[n],a=ml(r);for(const c of[0,Math.floor(a/2),a-1]){const l=mu(r,e.side,c),h=jt(l.x,l.z,e.x,e.z),d=Math.atan2(e.x-l.x,e.z-l.z),f=gu(n,h,e.y-l.y);let{x:u,y:m,z:v}=l,g=Math.sin(d)*Math.cos(f)*o.speed,p=Math.sin(f)*o.speed,M=Math.cos(d)*Math.cos(f)*o.speed;for(let _=0;_<160&&m>-.5&&Math.hypot(u-l.x,v-l.z)<h+8;_++){const x=Math.hypot(g,p,M);g-=o.drag*x*g*.05,p-=(o.drag*x*p+9.81)*.05,M-=o.drag*x*M*.05;const P=u+g*.05,S=m+p*.05,E=v+M*.05;_%2===0&&s.push(u,m,v,P,S,E),u=P,m=S,v=E}}}this.fx.setTrajectory(s)}reflect(){const t=this.camera,e=this.mirror;e.fov=t.fov,e.aspect=t.aspect,e.position.set(t.position.x,-t.position.y,t.position.z);const n=t.getWorldDirection(this.tmp);e.up.set(0,1,0).applyQuaternion(t.quaternion),e.up.y*=-1,e.lookAt(e.position.x+n.x,e.position.y-n.y,e.position.z+n.z),e.updateMatrixWorld(),e.projectionMatrix.copy(t.projectionMatrix);const s=this.ocean.uniforms.uReflMatrix.value;s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(e.projectionMatrix).multiply(e.matrixWorldInverse);const r=new qn(new L(0,1,0),.3).applyMatrix4(e.matrixWorldInverse),o=new ne(r.normal.x,r.normal.y,r.normal.z,r.constant),a=e.projectionMatrix.elements,c=new ne((Math.sign(o.x)+a[8])/a[0],(Math.sign(o.y)+a[9])/a[5],-1,(1+a[10])/a[14]);o.multiplyScalar(2/o.dot(c)),a[2]=o.x,a[6]=o.y,a[10]=o.z+1,a[14]=o.w,e.layers.set(1),this.gl.shadowMap.autoUpdate=!1,this.gl.setRenderTarget(this.reflection),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,e),this.gl.shadowMap.autoUpdate=!0}render(t,e,n,s){this.clock+=s;const r=this.gl;r.info.reset(),this.placeCamera(t,e,s);const o=this.fx.flash*(.55+.45*Math.sin(this.clock*55));this.sky.update(t.hour,t.weather,t.time,s,o),this.syncShips(t,s);const a=this.sky,c=1-a.night;this.scene.environment=a.environment,this.scene.environmentIntensity=.75+a.night*.5,this.sun.color.copy(a.lightColor),this.sun.intensity=a.lightPower+o*5,this.sun.target.position.set(t.player.x,0,t.player.z),this.sun.position.copy(a.lightDir).multiplyScalar(220).add(this.sun.target.position),this.sun.position.y=Math.max(this.sun.position.y,25),this.hemi.color.copy(a.zenith).lerp(a.horizon,.5),this.hemi.intensity=.35+a.night*.5+o*3,this.mats.setNight(a.night),this.islands.update(t.time,a.night),this.fx.update(r,t,s,this.camera,c);const l=n?this.aim(t,e,n):null;this.trajectory(t,l&&e.mode!=="cinematic"?l:null,n??"round");const h=this.ocean.uniforms;this.ocean.setWaves(t.waves,t.time),h.uCentre.value.set(Math.round(this.camera.position.x*.5)*2,Math.round(this.camera.position.z*.5)*2),h.uSky.value=a.texture,h.uSunDir.value.copy(a.lightDir),h.uSunColor.value.copy(a.lightColor),h.uSunPower.value=a.lightPower,h.uAmbient.value.copy(a.zenith).lerp(a.horizon,.4).multiplyScalar(.9),h.uWind.value=t.weather.windSpeed,h.uWindDir.value.set(Math.sin(t.weather.windHeading),Math.cos(t.weather.windHeading)),h.uWindDir.value.set(.644,.765),h.uRain.value=t.weather.rain,h.uFlash.value=o,h.uWake.value=this.fx.wake.target.texture,h.uWakeCentre.value.copy(this.fx.wake.centre),h.uWakeSize.value=this.fx.wake.size,h.uNear.value=this.camera.near,h.uFar.value=this.camera.far,h.uReflOn.value=this.quality.reflect>0?1:0,this.quality.reflect>0&&this.reflect(),h.uRefl.value=this.reflection.texture,this.camera.layers.set(0),this.camera.layers.enable(1),r.setRenderTarget(this.solid),r.setClearColor(0,1),r.clear(),r.render(this.scene,this.camera);const d=this.copy.material.uniforms;d.uTex.value=this.solid.texture,d.uDepth.value=this.solid.depthTexture,r.setRenderTarget(this.main),r.clear(),r.render(this.copyScene,this.copyCamera),r.autoClear=!1,r.shadowMap.autoUpdate=!1,h.uScene.value=this.solid.texture,h.uDepth.value=this.solid.depthTexture,this.camera.layers.set(3),r.render(this.scene,this.camera),this.camera.layers.set(2),r.render(this.scene,this.camera),r.shadowMap.autoUpdate=!0,r.autoClear=!0;const f=t.player.hp;f<this.lastHp-1&&(this.hurt=Math.min(1,this.hurt+(this.lastHp-f)/120)),this.lastHp=f,this.hurt=Math.max(0,this.hurt-s*.5);const u=this.post.material.uniforms;return u.uInvProj.value.copy(this.camera.projectionMatrixInverse),u.uCamWorld.value.copy(this.camera.matrixWorld),u.uFogColor.value.copy(a.horizon).multiplyScalar(1+o),u.uSunColor.value.copy(a.lightColor).multiplyScalar(c*(1-t.weather.cloud*.8)),u.uSunDir.value.copy(a.lightDir),u.uFogDensity.value=9e-5+Math.pow(mt(t.weather.fog,0,1),2)*.0036+t.weather.rain*4e-4,u.uTime.value=this.clock%1e3,u.uRain.value=t.weather.rain,u.uUnder.value=this.camera.position.y<pn(t.waves,this.camera.position.x,this.camera.position.z,t.time)?1:0,u.uNight.value=a.night,u.uHurt.value=this.hurt+(t.player.hp<t.player.maxHp*.25?.25:0),u.uExposure.value=.95+a.night*.9,this.post.render(r,this.main,this.quality.bloom),l}project(t,e,n){return this.tmp2.set(t,e,n).project(this.camera),this.tmp2.z>1?null:{x:(this.tmp2.x*.5+.5)*window.innerWidth,y:(-this.tmp2.y*.5+.5)*window.innerHeight}}dispose(){for(const t of this.ships.values())t.dispose();this.sky.dispose(),this.ocean.dispose(),this.islands.dispose(),this.fx.dispose(),this.mats.dispose(),this.post.dispose();for(const t of[this.solid,this.main,this.reflection])t.dispose();this.gl.dispose()}}class r_{ctx=null;master;muffle;noise;brown;loops;volume=.8;listener={x:0,y:0,z:0,fx:0,fz:1};next={creak:2,gull:4,bell:3,flap:0,chant:12,swell:0};voices=0;unlock(){if(this.ctx){this.ctx.resume();return}const t=this.ctx=new AudioContext;this.muffle=t.createBiquadFilter(),this.muffle.type="lowpass",this.muffle.frequency.value=18e3;const e=t.createDynamicsCompressor();e.threshold.value=-16,this.master=t.createGain(),this.master.gain.value=this.volume,this.master.connect(this.muffle).connect(e).connect(t.destination),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate),this.brown=t.createBuffer(1,t.sampleRate*5,t.sampleRate);const n=this.noise.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=Math.random()*2-1;const s=this.brown.getChannelData(0);let r=0;for(let a=0;a<s.length;a++)r=(r+.02*(Math.random()*2-1))/1.02,s[a]=r*3.4;const o=(a,c,l,h)=>{const d=t.createBufferSource();d.buffer=a,d.loop=!0;const f=t.createBiquadFilter();f.type=c,f.frequency.value=l,f.Q.value=h;const u=t.createGain();return u.gain.value=0,d.connect(f).connect(u).connect(this.master),d.start(0,Math.random()*2),{gain:u,filter:f}};this.loops={surf:o(this.brown,"lowpass",520,.4),wash:o(this.noise,"bandpass",1500,.5),wind:o(this.brown,"bandpass",420,.9),whistle:o(this.noise,"bandpass",900,9),rain:o(this.noise,"highpass",2600,.3),harbour:o(this.brown,"bandpass",330,2.5)}}setVolume(t){this.volume=t,this.ctx&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}setListener(t){this.listener=t}place(t,e,n){const s=this.ctx,r=t-this.listener.x,o=e-this.listener.z,a=Math.hypot(r,o),c=1/(1+a/n);if(c<.04)return null;const l=s.createStereoPanner();l.pan.value=Math.max(-.9,Math.min(.9,(-r*this.listener.fz+o*this.listener.fx)/(a+20)));const h=s.createBiquadFilter();return h.type="lowpass",h.frequency.value=Math.max(500,16e3/(1+a/90)),h.connect(l).connect(this.master),{out:h,level:c,delay:Math.min(3,a/343)}}burst(t,e,n,s,r,o,a,c,l,h=.7){const d=this.ctx;if(this.voices>90)return;this.voices++;const f=d.createBufferSource();f.buffer=n,f.loop=!0;const u=d.createBiquadFilter();u.type=s,u.Q.value=h,u.frequency.setValueAtTime(r,e),u.frequency.exponentialRampToValueAtTime(Math.max(30,o),e+l);const m=d.createGain();m.gain.setValueAtTime(1e-4,e),m.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),e+c),m.gain.exponentialRampToValueAtTime(1e-4,e+l),f.connect(u).connect(m).connect(t),f.onended=()=>this.voices--,f.start(e,Math.random()*2),f.stop(e+l+.05)}tone(t,e,n,s,r,o,a,c,l){const h=this.ctx;if(this.voices>90)return;this.voices++;const d=h.createOscillator();d.type=n,d.frequency.setValueAtTime(s,e),d.frequency.exponentialRampToValueAtTime(Math.max(20,r),e+c);const f=h.createGain();if(f.gain.setValueAtTime(1e-4,e),f.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),e+a),f.gain.exponentialRampToValueAtTime(1e-4,e+c),l){const u=h.createBiquadFilter();u.type="bandpass",u.frequency.value=l,u.Q.value=3,d.connect(u).connect(f).connect(t)}else d.connect(f).connect(t);d.onended=()=>this.voices--,d.start(e),d.stop(e+c+.05)}cannon(t,e){if(!this.ctx)return;const n=this.place(t,e,90);if(!n)return;const s=this.ctx.currentTime+n.delay,r=.9+Math.random()*.25;this.burst(n.out,s,this.noise,"lowpass",5e3*r,300,n.level*.9,.004,.22),this.burst(n.out,s,this.brown,"lowpass",700*r,60,n.level*1.5,.008,1.7),this.tone(n.out,s,"sine",95*r,28,n.level*1.1,.005,.55)}impact(t,e,n){if(!this.ctx)return;const s=this.place(t,e,70);if(!s)return;const r=this.ctx.currentTime+s.delay;this.tone(s.out,r,"triangle",190,55,s.level*.55*n,.003,.3),this.burst(s.out,r,this.noise,"bandpass",2400,500,s.level*.7*n,.003,.35,1.4);for(let o=0;o<5;o++)this.burst(s.out,r+Math.random()*.28,this.noise,"bandpass",900+Math.random()*2600,700,s.level*.35*n,.002,.05,7)}splash(t,e){if(!this.ctx)return;const n=this.place(t,e,55);if(!n)return;const s=this.ctx.currentTime+n.delay;this.burst(n.out,s,this.noise,"bandpass",700,2600,n.level*.4,.05,1.1,.6),this.burst(n.out,s,this.brown,"lowpass",500,120,n.level*.5,.01,.4)}explosion(t,e){if(!this.ctx)return;const n=this.place(t,e,220);if(!n)return;const s=this.ctx.currentTime+n.delay;this.burst(n.out,s,this.noise,"lowpass",7e3,200,n.level,.004,.7),this.burst(n.out,s,this.brown,"lowpass",900,35,n.level*1.8,.01,3.2),this.tone(n.out,s,"sine",70,22,n.level*1.2,.008,1.3)}thunder(t,e){if(!this.ctx)return;const n=this.place(t,e,900);if(!n)return;const s=this.ctx.currentTime+n.delay;this.burst(n.out,s,this.noise,"bandpass",3e3,300,n.level*.7,.01,.6,.5);for(let r=0;r<4;r++)this.burst(n.out,s+r*.45+Math.random()*.3,this.brown,"lowpass",360,45,n.level*(1.4-r*.22),.09,2.4)}shout(t=.25,e=700){if(!this.ctx)return;const n=this.ctx.currentTime;for(let s=0;s<4;s++){const r=105+Math.random()*70;this.tone(this.master,n+Math.random()*.09,"sawtooth",r*1.15,r*.82,t*.5,.05,.45+Math.random()*.15,e+Math.random()*180)}}coin(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of[1760,2350,2790].entries())this.tone(this.master,t+e*.07,"sine",n,n*.995,.12,.004,.5)}click(){this.ctx&&this.burst(this.master,this.ctx.currentTime,this.noise,"bandpass",1900,900,.14,.002,.06,5)}update(t,e){const n=this.ctx;if(!n||n.state!=="running")return;const s=n.currentTime,r=(c,l,h)=>{c.gain.gain.setTargetAtTime(l,s,.3),h&&c.filter.frequency.setTargetAtTime(h,s,.4)};this.muffle.frequency.setTargetAtTime(t.muffled?450:18e3,s,.1),this.next.swell+=e;const o=.75+.25*Math.sin(this.next.swell*.7)*Math.sin(this.next.swell*.23+1),a=Math.min(1,t.wind/22);if(r(this.loops.surf,(.14+t.sea*.09+t.coast*.08)*o,420+t.sea*160),r(this.loops.wash,Math.min(.16,t.speed*.011)+t.coast*.03*o),r(this.loops.wind,.05+a*a*.55,260+a*420+Math.sin(this.next.swell*1.3)*90),r(this.loops.whistle,Math.max(0,a-.55)*.07,800+Math.sin(this.next.swell*.9)*240),r(this.loops.rain,t.rain*.16),r(this.loops.harbour,t.harbour*.12*(.7+.3*Math.sin(this.next.swell*5.3)*Math.sin(this.next.swell*2.1))),this.next.creak-=e,this.next.creak<=0){this.next.creak=1.2+Math.random()*4/(.5+t.strain*3);const c=70+Math.random()*120;this.tone(this.master,s,"sawtooth",c,c*(.7+Math.random()*.6),.03+t.strain*.05,.12,.35+Math.random()*.6,500+Math.random()*700),Math.random()<.3&&this.tone(this.master,s+.2,"triangle",640,910,.012,.1,.3,900)}if(this.next.flap-=e,t.luff>.3&&this.next.flap<=0&&(this.next.flap=.12+Math.random()*.3,this.burst(this.master,s,this.brown,"lowpass",900,200,.18*t.luff,.01,.14)),this.next.gull-=e,this.next.gull<=0&&(this.next.gull=2+Math.random()*7,t.coast>.15&&t.night<.5&&t.rain<.4)){const c=1300+Math.random()*500;for(let l=0;l<1+Math.floor(Math.random()*3);l++)this.tone(this.master,s+l*.28,"sawtooth",c*1.25,c*.8,.02*t.coast,.04,.24,c*1.4)}if(this.next.bell-=e,this.next.bell<=0&&(this.next.bell=9+Math.random()*14,t.harbour>.3))for(const[c,l]of[[1,.09],[2.76,.04],[5.4,.015]])this.tone(this.master,s,"sine",520*c,519*c,l*t.harbour,.005,2.6);this.next.chant-=e,this.next.chant<=0&&(this.next.chant=14+Math.random()*18,t.speed>2&&this.shout(.07,520))}}function ws(i,t,e){const n=Ht[t.cls];let s=e;const r=xe(s-i.weather.windHeading);if(Math.abs(r)>2.15){const c=xe(t.heading-i.weather.windHeading)>=0?1:-1;s=xe(i.weather.windHeading+2.1*c)}const o=n.length*2+Math.max(0,du(t))*9,a=c=>{for(const l of[.35,.7,1])if(cn(t.x+Math.sin(c)*o*l,t.z+Math.cos(c)*o*l)>-n.draft-2)return!0;return!1};if(a(s)){for(const c of[.5,-.5,1,-1,1.6,-1.6,2.4,-2.4])if(!a(s+c)){s+=c;break}}t.controls.helm=mt(-xe(s-t.heading)*1.8,-1,1)}function o_(i,t,e,n){return n<90&&e.crew>12?"grape":e.sails>.55&&Math.hypot(e.vx,e.vz)>7&&n<260?"chain":(t.cls==="warship"||t.cls==="galleon")&&i.rng.chance(.25)?"shell":"round"}function a_(i,t,e){if(t===i.player||t.sinking>0)return;if(t.boarding!==null||t.captured){t.controls.sail=0,t.controls.helm=0;return}const n=Ht[t.cls],s=i.player,r=jt(t.x,t.z,s.x,s.z),o=t.ai;if(t.faction==="choir"&&r<620&&(o.hostile=!0),t.faction==="crown"&&i.profile.reputation.crown<-10&&r<620&&(o.hostile=!0),o.think-=e,o.think<=0){o.think=i.rng.range(1.5,3);const c=t.hp<t.maxHp*.3||t.crew<n.crew*.25||t.water>.55;o.hostile&&s.sinking===0?c||t.cls==="merchant"?o.mode="flee":t.crew>s.crew*1.6&&s.hp<s.maxHp*.45&&r<260?o.mode="board":o.mode="engage":o.mode=t.cls==="merchant"?"trade":"patrol",(o.mode==="patrol"||o.mode==="trade")&&jt(t.x,t.z,o.goalX,o.goalZ)<90&&(o.goalX=t.x+i.rng.range(-800,800),o.goalZ=t.z+i.rng.range(-800,800))}const a=Math.atan2(s.x-t.x,s.z-t.z);if(t.controls.sail=2,o.mode==="flee"){const c=xe(a+Math.PI);ws(i,t,xe(c+xe(i.weather.windHeading-c)*.4)),t.controls.sail=3}else if(o.mode==="board")ws(i,t,Math.atan2(s.x+s.vx*4-t.x,s.z+s.vz*4-t.z)),t.controls.sail=r>90?3:1;else if(o.mode==="engage"){const l=t.hp/t.maxHp>.6?150:250;if(r>l*2.2){const h=l*.9;ws(i,t,Math.atan2(s.x+Math.sin(s.heading+o.flank)*h-t.x,s.z+Math.cos(s.heading+o.flank)*h-t.z)),t.controls.sail=3}else{const h=mt((r-l)/l,-.7,.9);let d=Math.sign(xe(t.heading-a))||1;const f=d>0?"starboard":"port",u=d>0?"port":"starboard";t.reload[f]>4&&t.reload[u]<=0&&r>110&&(d=-d),ws(i,t,xe(a+d*(Math.PI/2-h)))}}else ws(i,t,Math.atan2(o.goalX-t.x,o.goalZ-t.z)),t.controls.sail=o.mode==="trade"?2:1;if(o.hostile&&s.sinking===0&&s.boarding===null){const c=ts(t,s.x,s.z);if(c.off<pl*.8&&t.reload[c.side]<=0){const l=o_(i,t,s,r);if(r<(l==="grape"?140:l==="chain"?260:340)){const d=r/(us[l].speed*.85),f=r*(t.cls==="sloop"?.05:.032),u=s.y+(l==="chain"?Ht[s.cls].masts[0].height*.5:Ht[s.cls].free*.5);vu(i,t,l,s.x+s.vx*d+i.rng.range(-f,f),u,s.z+s.vz*d+i.rng.range(-f,f)),t.reload[c.side]*=1.25}}}}const qa={clear:{windSpeed:9,sea:.75,cloud:.22,fog:.05,rain:0,lightning:0},cloudy:{windSpeed:11,sea:1,cloud:.62,fog:.12,rain:0,lightning:0},fog:{windSpeed:5,sea:.45,cloud:.55,fog:1,rain:0,lightning:0},rain:{windSpeed:12,sea:1.25,cloud:.86,fog:.35,rain:.65,lightning:0},storm:{windSpeed:18,sea:2.3,cloud:.97,fog:.42,rain:.9,lightning:.25},thunder:{windSpeed:21,sea:2.8,cloud:1,fog:.45,rain:1,lightning:1}},l_=1200;function Pu(i,t){let e=1,n=1/0;for(const s of ke){const r=Math.hypot(i-s.x,t-s.z);r<n&&(n=r,e=s.danger)}return e}function Lu(i){const t=Pu(i.player.x,i.player.z),e=["clear","clear","clear","cloudy","cloudy","fog","rain"],n=["clear","cloudy","fog","rain","rain","storm","thunder"];return i.rng.pick(t>=2?n:e)}function c_(i,t){Object.assign(i.weather,qa[t],{id:t}),i.forecast=t,i.waves=fl(i.weather.sea),i.waveSea=i.weather.sea}function Du(i,t){i.forecastIn-=t,i.forecastIn<=0&&(i.forecast=Lu(i),i.forecastIn=i.rng.range(110,220));const e=i.weather,n=qa[i.forecast],s=mt(t/22,0,1);e.windSpeed+=(n.windSpeed-e.windSpeed)*s,e.sea+=(n.sea-e.sea)*s*.6,e.cloud+=(n.cloud-e.cloud)*s,e.fog+=(n.fog-e.fog)*s,e.rain+=(n.rain-e.rain)*s,e.lightning+=(n.lightning-e.lightning)*s,Math.abs(e.sea-qa[e.id].sea)>Math.abs(e.sea-n.sea)&&(e.id=i.forecast);const r=Ga+Math.sin(i.time/140)*.7+Math.sin(i.time/53)*.2;if(e.windHeading=xe(e.windHeading+xe(r-e.windHeading)*mt(t*.2,0,1)),Math.abs(e.sea-i.waveSea)>.008&&(i.waves=fl(e.sea),i.waveSea=e.sea),i.hour=(i.hour+t*24/l_)%24,e.lightning>.1&&(i.strikeIn-=t*e.lightning,i.strikeIn<=0)){i.strikeIn=i.rng.range(3,11);const o=i.rng.range(0,Math.PI*2),a=i.rng.range(200,1400);i.events.push({kind:"thunder",x:i.player.x+Math.cos(o)*a,y:260,z:i.player.z+Math.sin(o)*a,size:a,ship:0})}}const _n=1/60,Ur="Sovereign’s Grief",h_={player:["Saltcrown"],choir:["Drowned Hymn","Widow’s Tithe","Black Antiphon","Gull’s Debt","Red Vesper","The Low Note"],crown:["Resolute","Steadfast","Vigil","Magistrate","Iron Decree"],ledger:["Fair Margin","Patient Sum","Amber Weight","Good Account","Tally"]};function Sl(i,t,e,n,s,r,o){const a=Ht[t],c={id:i.nextId++,cls:t,faction:e,name:o??i.rng.pick(h_[e]),x:n,z:s,heading:r,vx:0,vz:0,yawRate:0,rudder:0,y:0,vy:0,pitch:0,pitchRate:0,roll:0,rollRate:0,yard:0,trimEfficiency:1,sailSet:2,controls:{helm:0,sail:2,anchor:!1,trim:null},hp:a.hull,maxHp:a.hull,sails:1,masts:a.masts.map(()=>1),rudderHp:1,gunsLost:0,crew:a.crew,maxCrew:a.crew,water:0,leaks:0,fires:[],reload:{port:2,starboard:2},recoil:{port:9,starboard:9},sinking:0,sunk:!1,captured:!1,byPlayer:!1,boarding:null,aground:!1,ai:{mode:"patrol",hostile:!1,goalX:n,goalZ:s,flank:i.rng.range(-2,2),think:0,fleet:0}};return i.ships.push(c),c}function u_(i,t){const n={rng:new yn(t),time:0,hour:16.4,weather:{id:"clear",windHeading:.7,windSpeed:9,sea:.75,cloud:.3,fog:.05,rain:0,lightning:0},forecast:"clear",forecastIn:150,waves:fl(.75),waveSea:.75,ships:[],player:null,profile:i,balls:[],pending:[],forts:[],loot:[],events:[],boarding:null,digging:null,nextId:1,spawnIn:6,strikeIn:5,over:null};c_(n,"clear");const s=Jn[0];n.player=Sl(n,i.ship,"player",s.x+60,s.z+20,1.5,"Saltcrown");const r=n.player;r.maxHp=so(i,i.ship),r.hp=Math.max(r.maxHp*.25,r.maxHp*i.hp),r.crew=i.crew,r.controls.sail=0,r.sailSet=0,r.y=pn(n.waves,r.x,r.z,0);for(const o of cu){const a=hu(o),c=i.silenced.includes(o.id)?0:o.hp;n.forts.push({id:o.id,...a,guns:o.guns,hp:c,maxHp:o.hp,reload:4})}return n}function d_(i,t,e){for(let n=0;n<12;n++){const s=i.rng.range(0,Math.PI*2),r=i.rng.range(t,e),o=i.player.x+Math.cos(s)*r,a=i.player.z+Math.sin(s)*r;if(Math.hypot(o,a)<Is&&cn(o,a)<-20)return{x:o,z:a}}return null}function f_(i){const t=Pu(i.player.x,i.player.z),e=d_(i,560,900);if(!e)return;const n=i.rng.next();let s,r;if(n<.3)s="ledger",r=t>=2?["merchant","brigantine"]:["merchant"];else if(n<.42&&t>=1)s="crown",r=t>=3?["frigate","frigate"]:["brigantine"];else{s="choir";const c=[[["sloop"]],[["sloop"],["brigantine"],["sloop","sloop"]],[["brigantine"],["frigate"],["brigantine","sloop"]],[["frigate","sloop"],["galleon"],["frigate","brigantine","brigantine"]]];r=i.rng.pick(c[t])}const o=i.rng.range(0,Math.PI*2),a=i.nextId;r.forEach((c,l)=>{const h=Sl(i,c,s,e.x+l*75,e.z+l*40,o);h.ai.fleet=a,h.ai.flank=l===0?1.4:l===1?-1.4:3,h.ai.goalX=e.x+i.rng.range(-600,600),h.ai.goalZ=e.z+i.rng.range(-600,600),h.y=pn(i.waves,h.x,h.z,i.time)})}function p_(i){const t=i.profile.quest.step,e=i.player,n=o=>jt(e.x,e.z,Qe(o).x,Qe(o).z)<1100,s=o=>i.ships.some(a=>a.name===o),r=(o,a,c,l,h)=>{const d=Xr(Qe(c),l,160);if(jt(d.x,d.z,e.x,e.z)<250)return;const f=Sl(i,o,a,d.x,d.z,l+Math.PI/2,h);f.ai.goalX=d.x,f.ai.goalZ=d.z};if(t===0&&n("mangrove")&&!s("Little Psalm")){r("sloop","choir","mangrove",-1.2,"Little Psalm");const o=i.ships[i.ships.length-1];o.name==="Little Psalm"&&(o.hp=o.maxHp=260,o.crew=18,o.gunsLost=4)}if(t===5&&n("crownwatch")&&!s(Ur)){r("warship","crown","crownwatch",2.6,Ur),r("frigate","crown","crownwatch",3.3,"Iron Decree");for(const o of i.ships)(o.name===Ur||o.name==="Iron Decree")&&(o.ai.hostile=!0)}}function m_(i,t){const e=i.player;for(const n of i.forts){if(n.hp<=0)continue;n.reload-=t;const s=jt(e.x,e.z,n.x,n.z);if(n.reload>0||s>390||s<30||e.sinking>0)continue;n.reload=i.rng.range(8,11);const r=us.round,o=s/(r.speed*.85);for(let a=0;a<n.guns;a++){const c=e.x+e.vx*o+i.rng.range(-s,s)*.055,l=e.z+e.vz*o+i.rng.range(-s,s)*.055,h=Math.atan2(c-n.x,l-n.z),d=Math.hypot(c-n.x,l-n.z),f=Math.atan2(2-(n.y+9),d)+9.81*d/(2*(r.speed*.86)**2);i.balls.push({id:i.nextId++,ammo:"round",owner:-1,faction:"crown",x:n.x+(a-n.guns/2)*2.5,y:n.y+9,z:n.z,vx:Math.sin(h)*Math.cos(f)*r.speed,vy:Math.sin(f)*r.speed,vz:Math.cos(h)*Math.cos(f)*r.speed,life:12,damage:22,hitSails:[]}),i.events.push({kind:"fire",x:n.x+(a-n.guns/2)*2.5,y:n.y+9,z:n.z,size:h,ship:0})}}}function g_(i,t){const e=Ht[t.cls].hull*(t.faction==="ledger"?.8:.45);i.loot.push({id:i.nextId++,x:t.x+i.rng.range(-18,18),z:t.z+i.rng.range(-18,18),gold:Math.round(e*i.rng.range(.7,1.3)),timber:i.rng.int(3,14),round:i.rng.int(8,30),life:180})}function Iu(i,t){const e=i.profile;if(e.sunk+=1,e.xp+=Math.round(Ht[t.cls].hull*.35),zx(e,t.faction),t.faction==="choir"){fi(i,"firstBlood");const n=Qe("blackreef");jt(t.x,t.z,n.x,n.z)<1400&&fi(i,"blackreef")}t.name===Ur&&(fi(i,"sovereign"),i.over="won"),t.faction!=="ledger"&&i.rng.chance(.4)&&wl(i)}function wl(i){if(i.profile.maps.length>=3)return;const t=ke.filter(s=>s.kind!=="haven"&&s.kind!=="port"&&s.kind!=="fort"),e=i.rng.pick(t),n=Xr(e,i.rng.range(0,Math.PI*2),14);i.profile.maps.push({islandId:e.id,x:n.x,z:n.z,gold:250+e.danger*250+i.rng.int(0,200)}),i.events.push({kind:"message",x:0,y:0,z:0,size:1,ship:0,key:"msg.newMap",params:{place:e.id}})}const Cs=(i,t,e)=>{i.events.push({kind:"message",x:0,y:0,z:0,size:1,ship:0,key:t,params:e})};function v_(i){const t=gl(i);return!t||i.boarding||i.player.sinking>0?!1:(i.boarding={target:t.id,ours:i.player.crew,theirs:t.crew,timer:2,order:"charge"},t.boarding=i.player.id,t.byPlayer=!0,i.player.boarding=t.id,i.events.push({kind:"boardStart",x:t.x,y:t.y,z:t.z,size:1,ship:t.id}),!0)}function x_(i,t,e){const n=i.player,s=i.ships.find(d=>d.id===t.target);if(!s||s.sinking>0||n.sinking>0){qo(i,s);return}for(const d of[n,s])d.vx*=.95,d.vz*=.95;if(t.timer-=e,t.timer>0)return;t.timer=1.6;const r=.6+i.profile.morale/150,o={charge:1.45,volley:1.1,hold:.6}[t.order];let a={charge:1.25,volley:.8,hold:.45}[t.order],c=o;t.order==="volley"&&(i.profile.ammo.grape>=2?i.profile.ammo.grape-=2:(c=.7,a=1));const l=Math.min(s.crew,Math.max(1,Math.round(n.crew*.075*c*r*i.rng.range(.6,1.4)))),h=Math.min(n.crew,Math.round(s.crew*.065*a*i.rng.range(.6,1.4)));if(s.crew-=l,Ir(i,n,h),t.ours=n.crew,t.theirs=s.crew,s.crew<=Ht[s.cls].crew*.18){s.captured=!0,s.ai.hostile=!1;const d=Math.round(Ht[s.cls].hull*.8);i.profile.gold+=d,i.profile.timber+=10,i.profile.ammo.round+=25,i.profile.morale=mt(i.profile.morale+12,0,100),Cs(i,"msg.captured",{name:s.name,gold:d}),Iu(i,s),s.sinking=_n,qo(i,s)}else n.crew<=3&&(i.over="sunk",qo(i,s))}function qo(i,t){i.boarding=null,i.player.boarding=null,t&&(t.boarding=null),i.events.push({kind:"boardEnd",x:0,y:0,z:0,size:1,ship:t?.id??0})}function bl(i){return i.profile.maps.findIndex(t=>jt(t.x,t.z,i.player.x,i.player.z)<70)}function __(i){const t=i.profile.maps[bl(i)];return!t||i.digging||Math.hypot(i.player.vx,i.player.vz)>3?!1:(i.player.controls.anchor=!0,i.digging={map:t,progress:0},i.events.push({kind:"dig",x:t.x,y:0,z:t.z,size:1,ship:0}),!0)}function Uu(i){const t=i.player;return Math.hypot(t.vx,t.vz)>4.5||t.sinking>0||i.ships.some(e=>e!==t&&e.ai.hostile&&e.sinking===0&&jt(e.x,e.z,t.x,t.z)<420)?null:Jn.find(e=>jt(e.x,e.z,t.x,t.z)<Dx)?.islandId??null}function y_(i){const t=i.player;return i.profile.timber<5||t.sinking>0||t.hp>=t.maxHp&&t.leaks===0&&t.sails>=1&&t.rudderHp>=1?!1:(i.profile.timber-=5,t.hp=Math.min(t.maxHp*.75>t.hp?t.maxHp*.75:t.hp,t.hp+t.maxHp*.08),t.leaks=Math.max(0,t.leaks-2),t.sails=Math.min(1,t.sails+.1),t.rudderHp=Math.min(1,t.rudderHp+.25),t.fires=t.fires.slice(1),!0)}function M_(i){Nu(i.profile),yl(i.player)}function Nu(i){return i.gold=Math.floor(i.gold*.6),i.crew=Math.max(i.crew,Math.ceil(Ht[i.ship].crew*.5)),i.morale=55,i.ammo.round=Math.max(i.ammo.round,80),i.hp=1,i}function S_(i){i.time+=_n,Du(i,_n);for(const t of i.ships)fu(i,t,0,0,_n)}function w_(i){const t=_n;i.time+=t;const e=i.hour;if(Du(i,t),i.hour<e){i.profile.day+=1;const r=Math.ceil(i.profile.crew/12);i.profile.morale=mt(i.profile.morale+(i.profile.rum>=r?6:-14),0,100),i.profile.rum=Math.max(0,i.profile.rum-r)}i.forecastIn<=_n&&(i.forecast=Lu(i));const n=i.player;i.spawnIn-=t,i.spawnIn<=0&&(i.spawnIn=i.rng.range(24,44),!Jn.some(o=>jt(o.x,o.z,n.x,n.z)<420)&&i.ships.length<6&&f_(i),p_(i));for(const r of i.ships){a_(i,r,t),hx(i,r,t);const o=r.sinking;gx(i,r,t),o===0&&r.sinking>0&&r!==n&&r.byPlayer&&(g_(i,r),Iu(i,r))}vx(i),m_(i,t),fx(i,t),mx(i,t),i.boarding&&x_(i,i.boarding,t);for(const r of i.forts)if(r.hp<=0&&!i.profile.silenced.includes(r.id)){i.profile.silenced.push(r.id);const o=Math.round(r.maxHp);i.profile.gold+=o,i.profile.xp+=o,Cs(i,"msg.fortSilenced",{gold:o}),r.id==="fort-bastion"&&fi(i,"bastion")}i.profile.silenced.includes("fort-bastion")&&fi(i,"bastion");for(const r of i.loot)r.life-=t,jt(r.x,r.z,n.x,n.z)<Ht[n.cls].length*.5+12&&(r.life=0,i.profile.gold+=r.gold,i.profile.timber+=r.timber,i.profile.ammo.round+=r.round,i.events.push({kind:"loot",x:r.x,y:0,z:r.z,size:1,ship:0}),Cs(i,"msg.loot",{gold:r.gold,timber:r.timber,shot:r.round}));if(i.loot=i.loot.filter(r=>r.life>0),i.digging){const r=i.digging;Math.hypot(n.vx,n.vz)>4||jt(r.map.x,r.map.z,n.x,n.z)>110?i.digging=null:(r.progress+=t/9,r.progress>=1&&(i.profile.gold+=r.map.gold,i.profile.xp+=r.map.gold/2,i.profile.maps=i.profile.maps.filter(o=>o!==r.map),i.events.push({kind:"loot",x:r.map.x,y:0,z:r.map.z,size:2,ship:0}),Cs(i,"msg.treasure",{gold:r.map.gold}),i.digging=null,fi(i,"treasure")))}i.profile.quest.step===2&&i.profile.maps.length===0&&wl(i);for(const r of ke)!i.profile.discovered.includes(r.id)&&jt(n.x,n.z,r.x,r.z)<r.r+380&&(i.profile.discovered.push(r.id),i.profile.xp+=40,Cs(i,"msg.discovered",{place:r.id}));jt(n.x,n.z,Qe("ambergate").x,Qe("ambergate").z)<480&&fi(i,"ledger");const s=Math.hypot(n.x,n.z);s>Is&&(n.x*=Is/s,n.z*=Is/s),i.ships=i.ships.filter(r=>r===n||!r.sunk&&jt(r.x,r.z,n.x,n.z)<1900),i.profile.crew=n.crew,i.profile.hp=n.hp/n.maxHp,n.sinking>6&&!i.over&&(i.over="sunk")}function b_(i,t,e,n,s){return vu(i,i.player,t,e,n,s)}function fh(i){const t=i.events;return i.events=[],t}const Fu="saltcrown:save:v1",zu="saltcrown:settings:v1";function Ou(i){try{const t=localStorage.getItem(i);return t?JSON.parse(t):null}catch{return null}}function ku(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function E_(){const i=document.createElement("canvas").getContext("webgl2"),t=i?.getExtension("WEBGL_debug_renderer_info"),e=i&&t?String(i.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return i?.getExtension("WEBGL_lose_context")?.loseContext(),/nvidia|geforce|rtx|radeon rx|apple m\d/i.test(e)}function T_(){return{quality:matchMedia("(pointer: coarse)").matches?"low":E_()?"high":"medium",volume:.8,sensitivity:1,shake:!matchMedia("(prefers-reduced-motion: reduce)").matches,stats:!1}}const pi=(i,t)=>typeof i=="number"&&Number.isFinite(i)?i:t;function bs(i,t){const e=t&&typeof t=="object"?t:{};return Object.fromEntries(Object.entries(i).map(([n,s])=>[n,typeof s=="number"?pi(e[n],s):s]))}const ph=(i,t)=>Array.isArray(i)?i.filter(e=>typeof e=="string"):t;function A_(){const i=T_(),t=Ou(zu)??{};return{quality:t.quality&&Object.hasOwn(Ru,t.quality)?t.quality:i.quality,volume:pi(t.volume,i.volume),sensitivity:pi(t.sensitivity,i.sensitivity),shake:typeof t.shake=="boolean"?t.shake:i.shake,stats:typeof t.stats=="boolean"?t.stats:i.stats}}const mh=i=>ku(zu,i);function $o(){const i=Ou(Fu);if(!i?.profile||typeof i.profile!="object")return null;const t=Su(),e=i.profile,n=a=>typeof a=="string"&&Object.hasOwn(Ht,a),s=Array.isArray(e.owned)?e.owned.filter(n):t.owned,r=n(e.ship)?e.ship:t.ship,o=a=>!!a&&typeof a.islandId=="string"&&ke.some(c=>c.id===a.islandId)&&[a.x,a.z,a.gold].every(Number.isFinite);return{x:pi(i.x,60),z:pi(i.z,0),heading:pi(i.heading,1.5),hour:pi(i.hour,16),profile:{...bs(t,e),ship:r,owned:s.includes(r)?s:[...s,r],upgrades:bs(t.upgrades,e.upgrades),ammo:bs(t.ammo,e.ammo),reputation:bs(t.reputation,e.reputation),quest:bs(t.quest,e.quest),maps:Array.isArray(e.maps)?e.maps.filter(o):t.maps,discovered:ph(e.discovered,t.discovered),silenced:ph(e.silenced,t.silenced)}}}const wr=i=>ku(Fu,i);function j(i,t="",...e){const n=document.createElement(i);t&&(n.className=t);for(const s of e)s&&n.append(s);return n}function ae(i,t,e="btn",n=!1){const s=j("button",e,i);return s.type="button",s.disabled=n,s.addEventListener("click",t),s}function de(i,t){i.textContent!==t&&(i.textContent=t)}const Yo=i=>((180-i*180/Math.PI)%360+360)%360;class C_{root=j("div","hud");compass=j("canvas","compass");windText=j("div","wind-text");objective=j("div","panel objective");objTitle=j("strong");objBrief=j("p");objDist=j("small");purse=j("div","panel purse");meters;alarms=j("div","alarms");shipName=j("strong");ammoButtons=new Map;guns;speed=j("div","speed");sailText=j("div");trimText=j("div","dim");helm=j("i");prompt=j("div","prompt");toasts=j("div","toasts");reticle=j("div","reticle");rangeText=j("span");labels=j("div","labels");labelPool=[];stats=j("div","stats");constructor(t){this.compass.width=720,this.compass.height=80,this.compass.setAttribute("role","img"),this.objective.append(j("em"),this.objTitle,this.objBrief,this.objDist),this.meters=["hud.hull","hud.sails","hud.rudder","hud.crew","hud.morale","hud.water"].map(a=>{const c=j("i"),l=j("b"),h=j("span");return{key:a,fill:c,value:l,label:h,row:j("div","meter",h,j("div","bar",c),l)}});const e=j("div","panel condition",this.shipName,...this.meters.map(a=>a.row),this.alarms),n=j("div","ammo-row");Zn.forEach((a,c)=>{const l=j("b"),h=j("span"),d=ae("",()=>t(a),"ammo");d.append(j("kbd","",String(c+1)),h,l),this.ammoButtons.set(a,{el:d,count:l,name:h}),n.append(d)});const s=()=>{const a=j("i"),c=j("span");return{fill:a,text:c,box:j("div","battery",j("div","bar",a),c)}};this.guns={port:s(),starboard:s()};const r=j("div","gunnery",j("div","batteries",this.guns.port.box,this.guns.starboard.box),n),o=j("div","panel sailing",this.speed,this.sailText,this.trimText,j("div","helm",this.helm));this.reticle.append(this.rangeText),this.root.append(j("div","top",this.compass,this.windText),this.objective,this.purse,e,r,o,this.labels,this.reticle,this.prompt,this.toasts,this.stats)}toast(t,e=""){const n=j("div",`toast ${e}`,t);for(this.toasts.append(n);this.toasts.children.length>4;)this.toasts.firstChild?.remove();setTimeout(()=>n.remove(),4600)}drawCompass(t){const e=this.compass.getContext("2d"),n=720;e.clearRect(0,0,n,80);const s=Yo(t.player.heading),r=4,o=l=>{const h=(l-s+540)%360-180;return Math.abs(h)>88?null:n/2+h*r};e.textAlign="center",e.strokeStyle="rgba(233,218,178,.55)",e.fillStyle="#e9dab2";for(let l=0;l<360;l+=15){const h=o(l);h!==null&&(e.beginPath(),e.moveTo(h,34),e.lineTo(h,l%45===0?48:41),e.stroke(),l%45===0&&(e.font=`${l%90===0?24:17}px Rye, Georgia, serif`,e.fillText(["N","NE","E","SE","S","SW","W","NW"][l/45],h,72)))}const a=(l,h,d)=>{const u=o(Yo(l))??((Yo(l)-s+540)%360-180<0?12:n-12);e.fillStyle=h,e.font="26px Georgia, serif",e.fillText(d,u,26)},c=qr[t.profile.quest.step];if(c?.islandId){const l=Qe(c.islandId);a(Math.atan2(l.x-t.player.x,l.z-t.player.z),"#f0b449","◆")}for(const l of t.profile.maps)a(Math.atan2(l.x-t.player.x,l.z-t.player.z),"#e2604c","✕");a(t.weather.windHeading,"#9fd4e8","➤"),e.fillStyle="#fff3d0",e.fillRect(n/2-1.5,30,3,22)}update(t,e,n){const s=t.player,r=Ht[s.cls];this.drawCompass(t),this.compass.setAttribute("aria-label",V("a11y.compass"));const o=Math.round(t.weather.windSpeed*1.94);de(this.windText,`${V("hud.wind")} ${V("hud.knots",{speed:ze(o)})} · ${V(`weather.${t.weather.id}`)}`);const a=qr[t.profile.quest.step],c=a?.id??"done";de(this.objective.firstElementChild,V("quest.heading")),de(this.objTitle,V(`quest.${c}.title`)),de(this.objBrief,V(`quest.${c}.brief`));let l="";if(a?.islandId){const x=Qe(a.islandId);l=`${V(`isle.${x.id}`)} · ${V("hud.range",{range:ze(Math.round(jt(s.x,s.z,x.x,x.z)/10)*10)})}`}a&&a.goal>1&&(l+=` · ${V("quest.count",{count:t.profile.quest.count,goal:a.goal})}`),de(this.objDist,l);const h=Math.floor(t.hour),d=Math.floor(t.hour%1*6)*10;de(this.purse,`${V("hud.gold")} ${ze(t.profile.gold)} · ${V("hud.day",{day:t.profile.day})} · ${String(h).padStart(2,"0")}:${String(d).padStart(2,"0")}`),de(this.shipName,`${V(`ship.${s.cls}`)} · ${s.name}`);const f=[s.hp/s.maxHp,s.sails*(s.masts.reduce((x,P)=>x+(P>0?1:0),0)/s.masts.length),s.rudderHp,s.crew/r.crew,t.profile.morale/100,s.water];this.meters.forEach((x,P)=>{const S=mt(f[P],0,1);de(x.label,V(x.key)),x.fill.style.transform=`scaleX(${S.toFixed(3)})`,de(x.value,P===3?ze(s.crew):`${Math.round(S*100)}%`),x.row.classList.toggle("bad",P===5?S>.3:S<.3),P===5&&(x.row.hidden=S<.01)});const u=[s.fires.length?V("hud.fire"):"",s.leaks>0?V("hud.leak"):"",s.aground?V("hud.aground"):""].filter(Boolean).join(" · ");de(this.alarms,u);for(const[x,P]of this.ammoButtons)de(P.name,V(`ammo.${x}`)),de(P.count,ze(t.profile.ammo[x])),P.el.classList.toggle("on",x===e.ammo),P.el.setAttribute("aria-pressed",String(x===e.ammo)),P.el.title=V(`ammoNote.${x}`);for(const x of["port","starboard"]){const P=this.guns[x],S=s.reload[x];P.fill.style.transform=`scaleX(${(1-mt(S/pu(t,s),0,1)).toFixed(3)})`,de(P.text,`${V(`hud.${x}`)} ×${ml(s)}${S<=0?` · ${V("hud.ready")}`:""}`),P.box.classList.toggle("aimed",!!e.aim&&e.aim.bears&&e.aim.side===x),P.box.classList.toggle("ready",S<=0)}const m=Math.hypot(s.vx,s.vz)*1.94;de(this.speed,V("hud.knots",{speed:ze(Math.round(m*10)/10)}));const v=["hud.furled","hud.reefed","hud.battle","hud.full"][s.controls.sail];de(this.sailText,s.controls.anchor?V("hud.anchored"):V(v)),de(this.trimText,`${s.controls.trim===null?V("hud.autoTrim"):V("hud.handTrim")} · ${V("hud.trim",{percent:Math.round(s.trimEfficiency*100)})}`),this.helm.style.insetInlineStart="auto",this.helm.style.left=`${50+s.rudder*46}%`;let g="";const p=Uu(t),M=gl(t);t.digging?g=V("prompt.digging",{percent:Math.round(t.digging.progress*100)}):M&&!t.boarding?g=V("prompt.board",{name:M.name}):p?g=V("prompt.dock",{place:V(`isle.${p}`)}):bl(t)>=0?g=V("prompt.dig"):t.loot.some(x=>jt(x.x,x.z,s.x,s.z)<180)?g=V("prompt.loot"):e.aim&&!e.aim.bears?g=V("hud.noBear"):!e.locked&&!e.touch&&(g=V("hud.lockHint")),e.touch&&(g=g.replace(/^[FB] — /,"")),de(this.prompt,g);const _=e.aim?n.project(e.aim.x,e.aim.y,e.aim.z):null;this.reticle.hidden=!_,_&&e.aim&&(this.reticle.style.transform=`translate(${_.x}px, ${_.y}px)`,this.reticle.classList.toggle("bears",e.aim.bears),this.reticle.classList.toggle("ready",e.aim.bears&&s.reload[e.aim.side]<=0),de(this.rangeText,V("hud.range",{range:ze(Math.round(e.aim.range))}))),this.drawLabels(t,n),de(this.stats,e.fps)}drawLabels(t,e){const n=t.player,s=[];for(const o of t.ships){const a=jt(n.x,n.z,o.x,o.z);o===n||o.sinking>0||a>900||s.push({x:o.x,y:o.y+Ht[o.cls].masts[0].height+9,z:o.z,name:`${o.name} · ${V(`faction.${o.faction}`)} · ${V("hud.range",{range:ze(Math.round(a/10)*10)})}`,frac:o.hp/o.maxHp,hostile:o.ai.hostile})}for(const o of t.forts)o.hp>0&&jt(n.x,n.z,o.x,o.z)<900&&s.push({x:o.x,y:o.y+28,z:o.z,name:V(`isle.${o.id.slice(5)}`),frac:o.hp/o.maxHp,hostile:!0});let r=0;for(const o of s){const a=e.project(o.x,o.y,o.z);if(!a)continue;let c=this.labelPool[r];if(!c){const l=j("span"),h=j("i");c={el:j("div","label",l,j("div","bar",h)),name:l,bar:h},this.labelPool.push(c),this.labels.append(c.el)}c.el.hidden=!1,c.el.style.transform=`translate(${a.x}px, ${a.y}px) translate(-50%, -100%)`,c.el.classList.toggle("hostile",o.hostile),de(c.name,o.name),c.bar.style.transform=`scaleX(${mt(o.frac,0,1)})`,r++}for(let o=r;o<this.labelPool.length;o++)this.labelPool[o].el.hidden=!0}}function R_(i,t){i.width=i.height=900;const n=i.getContext("2d"),s=(900/2-30)/(Is*.82),r=l=>900/2+l*s,o=l=>900/2+l*s;n.fillStyle="#cdb98c",n.fillRect(0,0,900,900);for(let l=0;l<2600;l++)n.fillStyle=`rgba(90,62,30,${l%9/130})`,n.fillRect(l*373%900,l*719%900,2+l%4,2);n.strokeStyle="rgba(80,55,28,.22)";for(let l=0;l<=900;l+=90)n.beginPath(),n.moveTo(l,0),n.lineTo(l,900),n.moveTo(0,l),n.lineTo(900,l),n.stroke();n.textAlign="center";for(const l of ke){const h=t.profile.discovered.includes(l.id);n.beginPath();for(let d=0;d<=40;d++){const f=d/40*Math.PI*2;let u=l.r*1.5;for(;u>0&&Le(l,l.x+Math.cos(f)*u,l.z+Math.sin(f)*u)<0;)u-=12;n.lineTo(r(l.x+Math.cos(f)*u),o(l.z+Math.sin(f)*u))}n.fillStyle=h?"#8d7a4a":"rgba(141,122,74,.35)",n.fill(),n.strokeStyle="#4a3418",n.lineWidth=2,n.stroke(),n.fillStyle="#2e1f0d",n.font="17px Rye, Georgia, serif",n.fillText(h?V(`isle.${l.id}`):"?",r(l.x),o(l.z)-l.r*s-8)}n.fillStyle="#6e1c18",n.font="22px Georgia, serif";for(const l of Jn)n.fillText("⚓︎",r(l.x),o(l.z)+7);const a=qr[t.profile.quest.step];if(a?.islandId){const l=Qe(a.islandId);n.strokeStyle="#a0231b",n.setLineDash([10,8]),n.lineWidth=3,n.beginPath(),n.arc(r(l.x),o(l.z),l.r*s*1.7+6,0,7),n.stroke(),n.setLineDash([]),n.fillStyle="#a0231b",n.font="17px Rye, Georgia, serif",n.fillText(V("chart.objective"),r(l.x),o(l.z)+l.r*s*1.7+26)}n.fillStyle="#a0231b",n.font="bold 30px Georgia, serif";for(const l of t.profile.maps)n.fillText("✕",r(l.x),o(l.z)+10);const c=(l,h,d,f,u)=>{n.save(),n.translate(r(l),o(h)),n.rotate(Math.atan2(Math.cos(d),Math.sin(d))),n.fillStyle=f,n.beginPath(),n.moveTo(u,0),n.lineTo(-u*.7,u*.6),n.lineTo(-u*.7,-u*.6),n.fill(),n.restore()};for(const l of t.ships)l!==t.player&&l.sinking===0&&jt(l.x,l.z,t.player.x,t.player.z)<1500&&c(l.x,l.z,l.heading,l.ai.hostile?"#8a1c14":"#3d4a5c",9);c(t.player.x,t.player.z,t.player.heading,"#10261f",16),n.fillStyle="#10261f",n.font="17px Rye, Georgia, serif",n.fillText(V("chart.you"),r(t.player.x),o(t.player.z)+34),n.save(),n.translate(820,820),n.strokeStyle=n.fillStyle="#2e1f0d",n.beginPath(),n.arc(0,0,40,0,7),n.stroke(),n.rotate(Math.atan2(Math.cos(t.weather.windHeading),Math.sin(t.weather.windHeading))),n.font="44px Georgia, serif",n.textBaseline="middle",n.fillText("➤",0,0),n.restore()}const br=180;class P_{root=j("div","menus");screen=null;tab="supplies";back="title";confirmNew=!1;disposeSwitcher=null;host;constructor(t){this.host=t}open(t){(t==="settings"||t==="help")&&this.screen!=="settings"&&this.screen!=="help"&&(this.back=this.screen),t!=="title"&&(this.confirmNew=!1);const e=t!==this.screen;this.screen=t,this.render(e)}escape(){this.screen==="settings"||this.screen==="help"?this.goBack():(this.screen==="pause"||this.screen==="port"||this.screen==="log"||this.screen==="chart")&&this.host.resume()}goBack(){this.back?this.open(this.back):this.host.resume()}render(t=!1){this.disposeSwitcher?.(),this.disposeSwitcher=null;const e=this.root.querySelector(".scroll")?.scrollTop??0;if(this.root.replaceChildren(),document.body.dataset.screen=this.screen??"play",!this.screen)return;const n=this[this.screen]();n.setAttribute("role","dialog"),this.root.append(n);const s=this.root.querySelector(".scroll");s&&(s.scrollTop=e),t&&n.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}act(t,e="click"){return()=>{t()!==!1&&this.host.sound(e),this.render()}}title(){const t=()=>{if(this.host.hasSave()&&!this.confirmNew){this.confirmNew=!0,this.render();return}this.confirmNew=!1,this.host.newVoyage()},e=j("div","language");return this.disposeSwitcher=ql(e,{variant:"compact",align:"start"}),j("section","title-screen",j("h1","","SALTCROWN"),j("p","tagline",V("title.tagline")),j("p","lore",V("title.lore")),j("nav","",this.host.hasSave()&&ae(V("title.continue"),()=>this.host.continueVoyage(),"btn primary"),ae(V("title.newGame"),t,this.host.hasSave()?"btn":"btn primary"),ae(V("title.settings"),()=>this.open("settings")),ae(V("title.help"),()=>this.open("help"))),this.confirmNew&&j("p","warn",V("title.confirmNew")),e)}pause(){return j("section","panel dialog narrow",j("h2","",V("menu.paused")),ae(V("menu.resume"),()=>this.host.resume(),"btn primary"),ae(V("title.settings"),()=>this.open("settings")),ae(V("title.help"),()=>this.open("help")),ae(V("menu.quit"),()=>this.host.toTitle()))}settings(){const t=this.host.settings,e=j("div","choices",...["low","medium","high","ultra"].map(o=>ae(V(`settings.${o}`),()=>this.host.quality(o),`btn small${t.quality===o?" on":""}`))),n=(o,a,c,l,h)=>{const d=j("input");return d.type="range",d.min=String(c),d.max=String(l),d.step="0.05",d.value=String(a),d.addEventListener("input",()=>{h(Number(d.value)),this.host.apply()}),j("label","row",j("span","",o),d)},s=(o,a,c)=>{const l=j("input");return l.type="checkbox",l.checked=a,l.addEventListener("change",()=>{c(l.checked),this.host.apply()}),j("label","row",j("span","",o),l)},r=j("div","language");return this.disposeSwitcher=ql(r,{variant:"compact",align:"start"}),j("section","panel dialog narrow scroll",j("h2","",V("title.settings")),j("div","row",j("span","",V("settings.quality"))),e,j("p","dim",V("settings.qualityNote")),n(V("settings.volume"),t.volume,0,1,o=>t.volume=o),n(V("settings.sensitivity"),t.sensitivity,.3,2.5,o=>t.sensitivity=o),s(V("settings.shake"),t.shake,o=>t.shake=o),s(V("settings.stats"),t.stats,o=>t.stats=o),j("div","row",j("span","",V("settings.language")),r),ae(V("menu.back"),()=>this.goBack(),"btn primary"))}help(){const t=n=>V(`help.keys.${n}`),e=[[["A","D"],"helm"],[["W","S"],"sail"],[["Q","E","T"],"trim"],[["X"],"anchor"],[[t("mouse")],"look"],[[t("space"),t("leftClick")],"fire"],[[t("rightClick")],"spyglass"],[["1","2","3","4"],"ammo"],[["C"],"camera"],[["F"],"interact"],[["B"],"board"],[["R"],"repair"],[["M"],"chart"],[["Tab"],"log"],[["Esc","P"],"pause"]];return j("section","panel dialog scroll",j("h2","",V("title.help")),j("dl","",...e.flatMap(([n,s])=>[j("dt","",...n.map(r=>j("kbd","",r))),j("dd","",V(`help.${s}`))])),j("p","dim",V("help.tip")),ae(V("menu.back"),()=>this.goBack(),"btn primary"))}port(){const t=this.host.game(),e=t.profile,n=j("div","tabs",...["supplies","shipyard","vessels","tavern"].map(a=>ae(V(`port.${a}`),()=>{this.tab=a,this.render()},`btn small${this.tab===a?" on":""}`))),s=(a,c,l,h)=>j("article","card",j("div","",j("strong","",a),j("p","dim",c),j("small","",l)),h),r=(a,c,l,h)=>{const d=xu[a];return s(c,l,V("port.stock",{count:ze(h)}),ae(V("port.buy",{count:d.lot,price:d.each*d.lot}),this.act(()=>Ux(t,a),"coin"),"btn small",e.gold<d.each))};let o;if(this.tab==="supplies")o=[j("p","dim",V("port.hold",{used:wu(e),room:Ht[e.ship].cargo})),...Zn.map(a=>r(a,V(`ammo.${a}`),V(`ammoNote.${a}`),e.ammo[a])),r("timber",V("port.timber"),V("help.repair"),e.timber),r("rum",V("port.rum"),V("hud.morale"),e.rum)];else if(this.tab==="shipyard"){const a=bu(t);o=[ae(a>0?V("port.repair",{price:a}):V("port.sound"),this.act(()=>Nx(t),"coin"),"btn primary",a<=0||e.gold<a),...Lx.map(c=>{const l=e.upgrades[c];return s(V(`upgrade.${c}`),V(`upgradeNote.${c}`),V("port.upgradeLevel",{level:l}),l>=_u?j("em","",V("port.maxed")):ae(V("port.upgradeBuy",{price:Xa(l)}),this.act(()=>Fx(t,c),"coin"),"btn small",e.gold<Xa(l)))})]}else if(this.tab==="vessels")o=sx.map(a=>{const c=Ht[a],l=Eu(e,a),h=V("port.shipStats",{hull:so(e,a),guns:c.guns,crew:c.crew,speed:Math.round(c.speed*1.94)}),d=e.ship===a?j("em","",V("port.current")):l==="owned"?ae(V("port.command"),this.act(()=>lh(t,a)),"btn small"):l==="rank"?j("em","",V("port.needRank",{rank:Mu[a]})):ae(V("port.buyShip",{price:ze(c.price)}),this.act(()=>lh(t,a),"coin"),"btn small",l!=="ok");return s(V(`ship.${a}`),h,"",d)});else{const a=["rumourWind","rumourRake","rumourFort","rumourStorm"][e.day%4];o=[r("crew",V("port.hire"),`${V("hud.crew")} ${e.crew} / ${Ht[e.ship].crew}`,e.crew),s(V("port.mapOffer"),e.maps.length>=3?V("port.noMaps"):V("prompt.dig").replace(/^F — /,""),"",ae(V("port.buyMap",{price:br}),this.act(()=>e.maps.length>=3||e.gold<br?!1:(e.gold-=br,wl(t),!0),"coin"),"btn small",e.maps.length>=3||e.gold<br)),j("blockquote","",j("small","",V("port.rumours")),j("p","",V(`port.${a}`)))]}return j("section","panel dialog wide",j("header","",j("h2","",V("port.welcome",{place:V(`isle.${this.host.portName()}`)})),j("span","gold",`${V("hud.gold")} ${ze(e.gold)}`)),n,j("div","scroll cards",...o),ae(V("port.sail"),()=>this.host.resume(),"btn primary"))}log(){const e=this.host.game().profile,n=yu(e.xp);return j("section","panel dialog scroll",j("h2","",V("log.title")),j("p","",`${V("log.renown",{rank:n})} · ${V("log.nextRenown",{xp:ze(Math.ceil(Ix(n+1)-e.xp))})}`),j("p","",V("log.sunk",{count:e.sunk})),j("h3","",V("log.standing")),j("ul","",...["crown","ledger","choir"].map(s=>j("li","",`${V(`faction.${s}`)}: ${ze(Math.round(e.reputation[s]))}`))),j("h3","",V("log.shot")),j("ul","",...Zn.map(s=>j("li","",`${V(`ammo.${s}`)}: ${ze(e.ammo[s])}`)),j("li","",`${V("hud.timber")}: ${e.timber}`),j("li","",`${V("port.rum")}: ${e.rum}`)),j("h3","",V("log.charts")),e.maps.length?j("ul","",...e.maps.map(s=>j("li","",V("log.chartAt",{place:V(`isle.${s.islandId}`)})))):j("p","dim",V("log.noCharts")),ae(V("menu.close"),()=>this.host.resume(),"btn primary"))}chart(){const t=j("canvas","chart");return R_(t,this.host.game()),j("section","panel dialog chart-panel",j("h2","",V("chart.title")),t,ae(V("menu.close"),()=>this.host.resume(),"btn primary"))}sunk(){return j("section","panel dialog narrow",j("h2","",V("over.sunkTitle")),j("p","",V("over.sunkBody")),ae(V("over.rise"),()=>this.host.rise(),"btn primary"),ae(V("menu.quit"),()=>this.host.toTitle()))}won(){return j("section","panel dialog narrow",j("h2","",V("over.wonTitle")),j("p","",V("over.wonBody")),ae(V("over.keepSailing"),()=>this.host.resume(),"btn primary"),ae(V("menu.quit"),()=>this.host.toTitle()))}}async function L_(){await dd();const i=document.getElementById("scene"),t=document.getElementById("ui"),e=document.getElementById("loading"),n=A_(),s=new r_;s.setVolume(n.volume);const r=new fd(i),o=()=>i.setAttribute("aria-label",V("a11y.view"));o(),Rs(o);let a;try{a=new s_(i,n.quality)}catch($){console.error($),e.textContent=V("title.failed");return}const c={mode:"chase",yaw:1.5,pitch:.2,zoom:1,spyglass:!1,shake:n.shake,orbit:!0};let l,h="round",d="gallows",f=!1,u=null,m=matchMedia("(pointer: coarse)").matches,v=0,g=!1;const p=new C_($=>h=$),M=()=>({profile:l.profile,x:l.player.x,z:l.player.z,heading:l.player.heading,hour:l.hour}),_=()=>{f&&(l.player.sinking===0&&l.over!=="sunk"?wr(M()):wr(x()))},x=()=>({profile:Nu(structuredClone(l.profile)),...P()}),P=()=>({x:Jn[0].x+60,z:Jn[0].z+20,heading:1.5,hour:8}),S=$=>{l=u_($?.profile??Su(),Math.random()*2**31|0),$&&cn($.x,$.z)<-Ht[$.profile.ship].draft&&(l.player.x=$.x,l.player.z=$.z,l.player.heading=$.heading,l.player.y=pn(l.waves,$.x,$.z,0)),$&&(l.hour=$.hour),c.yaw=l.player.heading+.5,c.pitch=.2,g=!1,a.reset(l)},E=new P_({game:()=>l,settings:n,hasSave:()=>$o()!==null,portName:()=>d,newVoyage:()=>{S(null),wr(M()),y(),E.open("help")},continueVoyage:()=>{S($o()),y()},resume:()=>w(),toTitle:()=>{_(),f=!1,c.orbit=!0,E.open("title")},apply:()=>{c.shake=n.shake,s.setVolume(n.volume),mh(n)},quality:$=>{$!==n.quality&&(n.quality=$,mh(n),_(),location.reload())},rise:()=>{M_(l);const $=l.profile;S({profile:$,...P()}),y(),wr(M())},sound:$=>s[$]()}),C=()=>f&&E.screen===null,w=()=>{E.open(null),r.active=!0,i.focus()},y=()=>{f=!0,c.orbit=!1,s.unlock(),w()},D=$=>{r.active=!1,r.release(),E.open($),r.unlock(),_()};r.onUnlock=()=>{C()&&!l.boarding&&D("pause")},window.addEventListener("pointerdown",$=>{s.unlock();const R=$.pointerType==="touch";R!==m&&(R||$.pointerType==="mouse")&&(m=R,document.body.classList.toggle("touch",m))}),document.body.classList.toggle("touch",m),window.addEventListener("resize",()=>a.resize()),document.addEventListener("visibilitychange",()=>{s.suspend(document.hidden),document.hidden&&C()&&D("pause")}),window.addEventListener("pagehide",_),i.addEventListener("webglcontextlost",$=>{$.preventDefault(),_(),location.reload()}),Rs(()=>E.render());const B=j("section","panel boarding"),k=j("h2"),G=j("span"),I=j("span"),U=["charge","volley","hold"].map($=>{const R=j("strong"),ft=j("small"),ct=ae("",()=>{l.boarding&&(l.boarding.order=$)},"btn");return ct.append(R,ft),{id:$,el:ct,name:R,note:ft}});B.append(k,j("div","tally",G,I),j("div","orders",...U.map($=>$.el))),B.hidden=!0;const Y=($,R,ft,ct="")=>{const It=ae("",()=>{},`pad ${ct}`);It.dataset.label=$,It.addEventListener("pointerdown",wt=>{wt.preventDefault(),ft?r.hold(R,!0):r.press(R)});for(const wt of["pointerup","pointercancel","pointerleave"])It.addEventListener(wt,()=>ft&&r.hold(R,!1));return It},O=[Y("left","KeyA",!0),Y("right","KeyD",!0),Y("more","KeyW",!1),Y("less","KeyS",!1),Y("fire","Fire",!1,"big"),Y("shot","NextAmmo",!1),Y("act","Act",!1),Y("camera","KeyC",!1),Y("menu","KeyP",!1)],J=j("div","touch-controls",j("div","pads-left",...O.slice(0,4)),j("div","pads-right",...O.slice(4)));t.append(p.root,B,J,E.root);const it=()=>{for(const $ of O)de($,V(`touch.${$.dataset.label}`))};it(),Rs(it);const ot=()=>{const $=Uu(l);$?(d=$,l.player.controls.sail=0,l.player.controls.anchor=!0,l.ships=l.ships.filter(R=>R===l.player||!R.ai.hostile),E.tab="supplies",D("port")):bl(l)>=0&&__(l)},Ct=$=>{const R=l.player,ft=R.controls;switch($){case"KeyW":case"ArrowUp":ft.anchor=!1,ft.sail=Math.min(3,ft.sail+1);break;case"KeyS":case"ArrowDown":ft.sail=Math.max(0,ft.sail-1);break;case"KeyX":ft.anchor=!ft.anchor;break;case"KeyT":ft.trim=null;break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":h=Zn[Number($.slice(5))-1];break;case"NextAmmo":h=Zn[(Zn.indexOf(h)+1)%Zn.length];break;case"KeyC":{const ct=["chase","deck","cinematic"];c.mode=ct[(ct.indexOf(c.mode)+1)%ct.length],c.yaw=R.heading+(c.mode==="deck"?0:.3),c.pitch=c.mode==="deck"?.08:.2;break}case"Space":case"Fire":{let ct=u;if(m||c.mode==="cinematic"){const It=A=>ts(R,A.x,A.z).off<.6&&jt(A.x,A.z,R.x,R.z)<420,wt=A=>jt(A.x,A.z,R.x,R.z),Ot=[...l.ships.filter(A=>A!==R&&A.sinking===0&&It(A)).map(A=>({x:A.x,y:A.y+2,z:A.z,threat:A.ai.hostile})),...l.forts.filter(A=>A.hp>0&&It(A)).map(A=>({x:A.x,y:A.y+5,z:A.z,threat:!0}))];Ot.sort((A,b)=>Number(b.threat)-Number(A.threat)||wt(A)-wt(b));const At=Ot[0];At&&(ct={x:At.x,y:At.y,z:At.z,range:0,side:ts(R,At.x,At.z).side,bears:!0})}if(!ct)break;l.profile.ammo[h]<=0?p.toast(V("hud.noShot",{ammo:V(`ammo.${h}`)}),"bad"):b_(l,h,ct.x,ct.y,ct.z);break}case"KeyF":ot();break;case"KeyB":v_(l)?r.unlock():p.toast(V("msg.noBoard"));break;case"Act":gl(l)?Ct("KeyB"):ot();break;case"KeyR":p.toast(V(y_(l)?"msg.repaired":"msg.noRepair"));break;case"KeyM":D("chart");break;case"Tab":case"KeyI":D("log");break;case"KeyP":D("pause");break}},kt=$=>{a.event($,l);const R=$.ship===l.player.id;switch($.kind){case"fire":s.cannon($.x,$.z);break;case"splash":($.size>.5||Math.random()<.15)&&s.splash($.x,$.z);break;case"hitHull":case"hitMast":case"hitGun":case"hitRudder":case"hitLand":($.size>.5||Math.random()<.2)&&s.impact($.x,$.z,mt($.size,.4,1.4));break;case"collide":case"aground":s.impact($.x,$.z,1.4);break;case"mastFall":{s.impact($.x,$.z,1.8);const ft=l.ships.find(ct=>ct.id===$.ship)?.name??"";p.toast(R?V("msg.ourMast"):V("msg.mastFell",{name:ft}),R?"bad":"good");break}case"explode":case"fortDown":s.explosion($.x,$.z);break;case"thunder":s.thunder($.x,$.z);break;case"ignite":R&&(p.toast(V("msg.ourFire"),"bad"),s.shout(.2,850));break;case"sink":{s.explosion($.x,$.z);const ft=l.ships.find(ct=>ct.id===$.ship)?.name??"";R||(p.toast(V("msg.enemySunk",{name:ft}),"good"),s.shout(.22,620));break}case"loot":case"dig":s.coin();break;case"boardStart":s.shout(.35,750);break;case"message":{const ft={...$.params};typeof ft.place=="string"&&(ft.place=V(`isle.${ft.place}`)),p.toast(V($.key,ft),"good");break}}},q=$=>{const R=l.player.controls,ft=(r.down("KeyD","ArrowRight")?1:0)-(r.down("KeyA","ArrowLeft")?1:0);R.helm=ft;const ct=(r.down("KeyE")?1:0)-(r.down("KeyQ")?1:0);ct&&(R.trim=mt((R.trim??uu(xe(l.weather.windHeading-l.player.heading)))+ct*$*.7,-1.05,1.05))},Q=()=>{const $=.0026*n.sensitivity*(r.spy?.3:1);c.yaw=xe(c.yaw-r.dx*$),c.pitch=mt(c.pitch+r.dy*$,c.mode==="deck"?-.7:-.06,c.mode==="deck"?.7:1.15),c.zoom=mt(c.zoom+r.wheel*.1,.5,2.6),c.spyglass=r.spy,r.dx=r.dy=r.wheel=0},ht=$=>{const R=l.player,ft=a.camera,ct=ft.getWorldDirection(ft.userData.dir??(ft.userData.dir=ft.position.clone())),It=Math.hypot(ct.x,ct.z)||1;s.setListener({x:ft.position.x,y:ft.position.y,z:ft.position.z,fx:ct.x/It,fz:ct.z/It});let wt=0;for(const A of ke)wt=Math.max(wt,mt(1-(jt(R.x,R.z,A.x,A.z)-A.r)/300,0,1));let Ot=0;for(const A of Jn)Ot=Math.max(Ot,mt(1-(jt(R.x,R.z,A.x,A.z)-60)/250,0,1));const At=Math.abs(xe(l.weather.windHeading-R.heading));s.update({wind:l.weather.windSpeed,sea:l.weather.sea,speed:Math.hypot(R.vx,R.vz),rain:l.weather.rain,strain:mt(Math.abs(R.rollRate)*5+Math.abs(R.pitchRate)*6,0,1),luff:R.sailSet>.5?mt((At-2.1)*2+(1-R.trimEfficiency),0,1):0,harbour:Ot,coast:wt,night:l.hour<6||l.hour>19?1:0,muffled:ft.position.y<pn(l.waves,ft.position.x,ft.position.z,l.time)},$)};S($o()),l.hour=17.3,E.open("title");let K=performance.now(),st=0,gt=0,Mt=0,zt="";const Rt=$=>{requestAnimationFrame(Rt);const R=Math.min(100,$-K);K=$;const ft=R/1e3;if(gt++,Mt+=ft,Mt>=.5){const Ot=a.gl.info.render;zt=n.stats?`${Math.round(gt/Mt)} fps · ${Ot.calls} draws · ${Math.round(Ot.triangles/1e3)}k tris`:"",gt=0,Mt=0}const ct=r.drain();if(C()&&ct.includes("Escape"))D("pause");else if(ct.includes("Escape")||ct.includes("KeyP")&&!C()&&f)E.escape();else if(C())for(const Ot of ct)Ct(Ot);else f&&(ct.includes("KeyM")&&E.screen==="chart"||ct.includes("Tab")&&E.screen==="log")&&w();if(C()){for(q(ft),Q(),st+=ft;st>=_n;){w_(l);for(const Ot of fh(l))kt(Ot);st-=_n}v+=ft,v>15&&(v=0,_()),l.over==="sunk"?D("sunk"):l.over==="won"&&!g&&(g=!0,D("won"),l.over=null)}else if(r.dx=r.dy=r.wheel=0,E.screen==="title"){for(st+=ft;st>=_n;st-=_n)S_(l);fh(l)}else st=0;const It=l.boarding;if(B.hidden=!It||!C(),It){de(k,V("board.title",{name:l.ships.find(Ot=>Ot.id===It.target)?.name??""})),de(G,V("board.ours",{count:It.ours})),de(I,V("board.theirs",{count:It.theirs}));for(const Ot of U)de(Ot.name,V(`board.${Ot.id}`)),de(Ot.note,V(`board.${Ot.id}Note`)),Ot.el.classList.toggle("on",It.order===Ot.id)}const wt=C()||E.screen==="title";u=a.render(l,c,C()&&c.mode!=="cinematic"&&!m?h:null,wt?ft:0),f&&p.update(l,{ammo:h,aim:u,locked:r.locked,touch:m,fps:zt},a),C()&&(a.adapt(R),ht(ft))};requestAnimationFrame($=>{K=$,Rt($),e.remove()})}L_();
