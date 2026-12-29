(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ld="modulepreload",cd=function(i,t){return new URL(i,t).href},Wl={},re=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=Promise.allSettled(e.map(l=>{if(l=cd(l,n),l in Wl)return;Wl[l]=!0;const h=l.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let g=o.length-1;g>=0;g--){const _=o[g];if(_.href===l&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":ld,h||(p.as="script"),p.crossOrigin="",p.href=l,c&&p.setAttribute("nonce",c),document.head.appendChild(p),h)return new Promise((g,_)=>{p.addEventListener("load",g),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Zn=Object.freeze([{code:"hy",native:"Հայերեն",english:"Armenian",dir:"ltr",primary:!0},{code:"ru",native:"Русский",english:"Russian",dir:"ltr",primary:!0},{code:"en",native:"English",english:"English",dir:"ltr",primary:!0},{code:"es",native:"Español",english:"Spanish",dir:"ltr"},{code:"fr",native:"Français",english:"French",dir:"ltr"},{code:"de",native:"Deutsch",english:"German",dir:"ltr"},{code:"pt",native:"Português",english:"Portuguese",dir:"ltr"},{code:"it",native:"Italiano",english:"Italian",dir:"ltr"},{code:"tr",native:"Türkçe",english:"Turkish",dir:"ltr"},{code:"zh-CN",native:"简体中文",english:"Chinese (Simplified)",dir:"ltr"},{code:"ja",native:"日本語",english:"Japanese",dir:"ltr"},{code:"ko",native:"한국어",english:"Korean",dir:"ltr"},{code:"ar",native:"العربية",english:"Arabic",dir:"rtl"},{code:"hi",native:"हिन्दी",english:"Hindi",dir:"ltr"},{code:"uk",native:"Українська",english:"Ukrainian",dir:"ltr"}]),Un="en",Xl=Object.freeze(Zn.map(i=>i.code)),Ph="mw:lang";function Xi(i){if(!i)return null;const t=String(i).trim(),e=Xl.find(s=>s.toLowerCase()===t.toLowerCase());if(e)return e;const n=t.toLowerCase().split(/[-_]/)[0];return n==="zh"?/tw|hk|mo|hant/i.test(t)?null:"zh-CN":Xl.find(s=>s.toLowerCase()===n)??null}function hd(i){return Zn.find(t=>t.code===i)??Zn.find(t=>t.code===Un)}const ud=new Set(["zero","one","two","few","many","other"]),rl=new Map,qr=new Map,aa=new Set,la=new Set;let yn=Un,Dh="common",ql=null;const Yr=(i,t)=>`${i}|${t}`,dd=i=>Xi(i.split("/").pop().replace(/\.json$/,""));function ca(i,t){const e=new Map;for(const[n,s]of Object.entries(t)){const r=dd(n);r&&e.set(r,s)}rl.set(i,e)}async function Yl(i,t){if(qr.has(Yr(i,t)))return;const e=rl.get(i)?.get(t);if(!e)return;const n=await e();qr.set(Yr(i,t),n.default??n)}const Lh=i=>Promise.all([...rl.keys()].flatMap(t=>[Yl(t,Un),Yl(t,i)]));function fd(){try{const t=Xi(new URLSearchParams(location.search).get("lang"));if(t)return t}catch{}try{const t=Xi(localStorage.getItem(Ph));if(t)return t}catch{}const i=typeof navigator<"u"?[...navigator.languages??[],navigator.language]:[];for(const t of i){const e=Xi(t);if(e)return e}return Un}function Ih(i){if(typeof document>"u")return;const t=document.documentElement;t.lang=i,t.dir=hd(i).dir,t.dataset.lang=i}function pd(i={}){for(const[e,n]of Object.entries(i.namespaces??{}))ca(e,n);i.defaultNamespace&&(Dh=i.defaultNamespace);const t=Xi(i.lang)??fd();return ql=Lh(t).then(()=>{yn=t,Ih(t)}),ql}const go=()=>yn;async function Uh(i){const t=Xi(i);if(t){await Lh(t),yn=t;try{localStorage.setItem(Ph,t)}catch{}Ih(t);for(const e of[...aa])try{e(t)}catch(n){console.error(n)}}}function Us(i){return aa.add(i),()=>aa.delete(i)}function $l(i,t){if(!i)return;if(t in i)return i[t];let e=i;for(const n of t.split("."))if(e&&typeof e=="object"&&n in e)e=e[n];else return;return e}const md=i=>!!i&&typeof i=="object"&&"other"in i&&Object.keys(i).every(t=>ud.has(t)),jl=new Map;function gd(i,t){let e=jl.get(i);return e||(e=new Intl.PluralRules(i),jl.set(i,e)),e.select(t)}function Kl(i,t){return t?i.replace(/\{(\w+)\}/g,(e,n)=>{if(!(n in t))return e;const s=t[n];return typeof s=="number"?ke(s,Math.abs(s)>=1e4?{}:{useGrouping:!1}):String(s)}):i}function Zl(i,t,e){if(typeof t=="string")return Kl(t,e);if(md(t)){const n=Number(e?.count??0),s=t[gd(i,n)]??t.other;return Kl(s,e)}}function Jl(i,t){const e=`${t}:${i}`;la.has(e)||(la.add(e),t===Un&&console.warn(`[i18n] missing key "${i}"`))}function zn(i,t){const e=i.indexOf(":"),n=e>0?i.slice(0,e):Dh,s=e>0?i.slice(e+1):i,r=Zl(yn,$l(qr.get(Yr(n,yn)),s),t);if(r!==void 0)return r;yn!==Un&&Jl(`${n}:${s}`,yn);const o=Zl(Un,$l(qr.get(Yr(n,Un)),s),t);return o!==void 0?o:(Jl(`${n}:${s}`,Un),s)}function vd(i){return(t,e)=>zn(t.includes(":")?t:`${i}:${t}`,e)}const Ql=new Map;function ke(i,t={}){const e=`${yn}|${JSON.stringify(t)}`;let n=Ql.get(e);return n||(n=new Intl.NumberFormat(yn,t),Ql.set(e,n)),n.format(i)}typeof window<"u"&&(window.__i18n={get lang(){return yn},missing:la,locales:Zn,setLang:Uh,t:zn});const ha=new WeakMap,ua=new Set,Nh=new Map;function ol(i){let t=ha.get(i);return t||(t={},ha.set(i,t),ua.add(new WeakRef(i))),t}function io(i,t){if(t.text&&(i.textContent=zn(t.text.key,t.text.params)),t.html&&i instanceof Element&&(i.innerHTML=zn(t.html.key,t.html.params)),t.attrs&&i instanceof Element)for(const[e,n]of t.attrs)i.setAttribute(e,zn(n.key,n.params))}function zh(i,t,e){const n=ol(i);return n.text={key:t,params:e},n.html=void 0,io(i,n),i}function xd(i,t,e){const n=ol(i);return n.html={key:t,params:e},n.text=void 0,io(i,n),i}function Fh(i,t,e,n){const s=ol(i);return(s.attrs??=new Map).set(t,{key:e,params:n}),io(i,s),i}function _d(i){const t=Nh.get(i);if(!t)return;const e=document.querySelector(`meta[name="${i}"], meta[property="${i}"]`);e&&(e.content=zn(t.key,t.params))}function yd(i){const t=i.getAttribute("data-i18n-params");if(t)try{return JSON.parse(t)}catch{return}}function Md(i=document){const t=i instanceof Element?[i,...i.querySelectorAll("*")]:[...i.querySelectorAll("*")];for(const e of t){const n=e.getAttribute("data-i18n"),s=e.getAttribute("data-i18n-html"),r=e.getAttribute("data-i18n-attr");if(!n&&!s&&!r)continue;const o=yd(e);if(n&&zh(e,n,o),s&&xd(e,s,o),r)for(const a of r.split(";")){const c=a.indexOf(":");c>0&&Fh(e,a.slice(0,c).trim(),a.slice(c+1).trim(),o)}}}function Sd(){for(const i of[...ua]){const t=i.deref(),e=t&&ha.get(t);if(!t||!e){ua.delete(i);continue}io(t,e)}for(const i of Nh.keys())_d(i)}typeof window<"u"&&Us(Sd);const Ei=(i,t,e,n=-90)=>{const s=[];for(let r=0;r<10;r++){const o=(n+r*36)*Math.PI/180,a=r%2?e*.4:e;s.push(`${(i+a*Math.cos(o)).toFixed(2)},${(t+a*Math.sin(o)).toFixed(2)}`)}return`<polygon points="${s.join(" ")}"/>`},Qs=(i,t,e)=>`<rect width="30" height="20" fill="${i}"/><rect y="6.67" width="30" height="6.67" fill="${t}"/><rect y="13.33" width="30" height="6.67" fill="${e}"/>`,tc=(i,t,e)=>`<rect width="30" height="20" fill="${t}"/><rect width="10" height="20" fill="${i}"/><rect x="20" width="10" height="20" fill="${e}"/>`,da={hy:Qs("#D90012","#0033A0","#F2A800"),ru:Qs("#FFFFFF","#0039A6","#D52B1E"),en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>',es:'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',fr:tc("#002395","#FFFFFF","#ED2939"),de:Qs("#000000","#DD0000","#FFCE00"),pt:'<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>',it:tc("#009246","#FFFFFF","#CE2B37"),tr:`<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${Ei(17.6,10,2.4,180)}</g>`,"zh-CN":`<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${Ei(5,5,3)}${Ei(10,2,1,-60)}${Ei(12,4,1,-80)}${Ei(12,7,1,-100)}${Ei(10,9,1,-120)}</g>`,ja:'<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',ko:'<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>',ar:'<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>',hi:`${Qs("#FF9933","#FFFFFF","#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,uk:'<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>'};function ec(i,{width:t=21,height:e=14,title:n=""}={}){const s=da[i]??da.en,r=n?`<title>${n}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${t}" height="${e}" role="img" aria-hidden="${n?"false":"true"}">${r}<clipPath id="f-${i}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${i})">${s}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`}Object.freeze(Object.keys(da));const wd=`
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
`,bd='<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',Ed='<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let nc=!1,Td=0;function Ad(){if(nc||typeof document>"u")return;nc=!0;const i=document.createElement("style");i.id="lsw-style",i.textContent=wd,document.head.append(i)}function ic(i,t={}){Ad();const e=`lsw-${++Td}`,n=document.createElement("div");n.className=`lsw${t.className?` ${t.className}`:""}`,n.dataset.variant=t.variant??"pill",n.dataset.placement=t.placement??"down",n.dataset.align=t.align??"end",n.setAttribute("translate","no");const s=document.createElement("button");s.type="button",s.className="lsw-btn",s.setAttribute("aria-haspopup","listbox"),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",`${e}-list`);const r=document.createElement("ul");r.className="lsw-list",r.id=`${e}-list`,r.setAttribute("role","listbox"),r.tabIndex=-1;const o=Zn.map((x,y)=>{const D=document.createElement("li");return D.className="lsw-opt",D.id=`${e}-${x.code}`,D.setAttribute("role","option"),D.setAttribute("lang",x.code),D.setAttribute("dir",x.dir),D.dataset.code=x.code,D.innerHTML=`${ec(x.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${Ed}`,D.querySelector(".lsw-native").textContent=x.native,D.querySelector(".lsw-english").textContent=x.english,D.addEventListener("click",()=>g(x.code)),D.addEventListener("pointermove",()=>u(y,!1)),D}),a=Zn.filter(x=>x.primary).length;o.forEach((x,y)=>{if(r.append(x),y===a-1){const D=document.createElement("li");D.className="lsw-sep",D.setAttribute("role","presentation"),r.append(D)}}),n.append(s,r),i.append(n);let c=!1,l=0;function h(){const x=go(),y=Zn.find(C=>C.code===x),D=t.variant==="compact"?`<span class="lsw-code">${x.split("-")[0]}</span>`:`<span class="lsw-name" lang="${x}"></span>`;s.innerHTML=`${ec(x)}${D}${bd}`,s.querySelector(".lsw-name")?.append(y.native),s.setAttribute("aria-label",`${zn("common:language.label")}: ${y.native}`),s.title=zn("common:language.change"),r.setAttribute("aria-label",zn("common:language.label"));for(const C of o)C.setAttribute("aria-selected",String(C.dataset.code===x))}function u(x,y=!0){l=(x+o.length)%o.length,o.forEach((D,C)=>C===l?D.setAttribute("data-focus",""):D.removeAttribute("data-focus")),r.setAttribute("aria-activedescendant",o[l].id),y&&o[l].scrollIntoView({block:"nearest"})}function d(x,y=!0){c!==x&&(c=x,s.setAttribute("aria-expanded",String(c)),c?(n.setAttribute("data-open",""),u(Math.max(0,o.findIndex(D=>D.dataset.code===go()))),r.focus({preventScroll:!0}),document.addEventListener("pointerdown",p,!0)):(n.removeAttribute("data-open"),document.removeEventListener("pointerdown",p,!0),y&&s.focus({preventScroll:!0})))}function p(x){n.contains(x.target)||d(!1,!1)}function g(x){d(!1),x!==go()&&Uh(x)}const _=x=>x.stopPropagation();n.addEventListener("keyup",_),s.addEventListener("click",()=>d(!c)),s.addEventListener("keydown",x=>{x.stopPropagation(),(x.key==="ArrowDown"||x.key==="ArrowUp")&&(x.preventDefault(),d(!0))});let m="",f=0;r.addEventListener("keydown",x=>{switch(x.stopPropagation(),x.key){case"ArrowDown":x.preventDefault(),u(l+1);break;case"ArrowUp":x.preventDefault(),u(l-1);break;case"Home":x.preventDefault(),u(0);break;case"End":x.preventDefault(),u(o.length-1);break;case"Enter":case" ":x.preventDefault(),g(o[l].dataset.code);break;case"Escape":x.preventDefault(),d(!1);break;case"Tab":d(!1,!1);break;default:if(x.key.length===1&&!x.ctrlKey&&!x.metaKey&&!x.altKey){const y=performance.now();m=y-f>700?x.key.toLowerCase():m+x.key.toLowerCase(),f=y;const D=Zn.findIndex(C=>C.native.toLowerCase().startsWith(m)||C.english.toLowerCase().startsWith(m)||C.code.toLowerCase().startsWith(m));D>=0&&u(D)}}}),h();const v=Us(h);return()=>{v(),document.removeEventListener("pointerdown",p,!0),n.remove()}}const Cd=`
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
`;if(typeof document<"u"&&!document.getElementById("i18n-typography")){const i=document.createElement("style");i.id="i18n-typography",i.textContent=Cd,document.head.prepend(i)}const Rd=Object.assign({"../locales/common/ar.json":()=>re(()=>import("./ar-zUXRTJsN.js"),[],import.meta.url),"../locales/common/de.json":()=>re(()=>import("./de-BeP7f2kb.js"),[],import.meta.url),"../locales/common/en.json":()=>re(()=>import("./en-BOwkj4Z-.js"),[],import.meta.url),"../locales/common/es.json":()=>re(()=>import("./es-xAeaPNVF.js"),[],import.meta.url),"../locales/common/fr.json":()=>re(()=>import("./fr-BA7svgP9.js"),[],import.meta.url),"../locales/common/hi.json":()=>re(()=>import("./hi-CF1glos2.js"),[],import.meta.url),"../locales/common/hy.json":()=>re(()=>import("./hy-Sk03C4kV.js"),[],import.meta.url),"../locales/common/it.json":()=>re(()=>import("./it-BEHj9Pnh.js"),[],import.meta.url),"../locales/common/ja.json":()=>re(()=>import("./ja-DZo6TSuj.js"),[],import.meta.url),"../locales/common/ko.json":()=>re(()=>import("./ko-B4g5RuwU.js"),[],import.meta.url),"../locales/common/pt.json":()=>re(()=>import("./pt-RqQvNGyl.js"),[],import.meta.url),"../locales/common/ru.json":()=>re(()=>import("./ru-B5TwxW41.js"),[],import.meta.url),"../locales/common/tr.json":()=>re(()=>import("./tr-CpcU-Yt3.js"),[],import.meta.url),"../locales/common/uk.json":()=>re(()=>import("./uk-Cbae7HG-.js"),[],import.meta.url),"../locales/common/zh-CN.json":()=>re(()=>import("./zh-CN-CSItBRcm.js"),[],import.meta.url)});async function Pd(i){ca("common",Rd);for(const[e,n]of Object.entries(i.extra??{}))ca(e,n);await pd({namespaces:{[i.ns]:i.files},defaultNamespace:i.ns}),Md(document);const t=document.getElementById("arcade-back");t&&(zh(t,"common:nav.arcadeShort"),Fh(t,"aria-label","common:nav.backToArcade"))}const V=vd("saltcrown");function Dd(){return Pd({ns:"saltcrown",files:Object.assign({"../../../i18n/locales/saltcrown/ar.json":()=>re(()=>import("./ar-pcZ8lP4Y.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/de.json":()=>re(()=>import("./de-DbuDvHTz.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/en.json":()=>re(()=>import("./en-DWZ4iErf.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/es.json":()=>re(()=>import("./es-Zjzn9FHp.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/fr.json":()=>re(()=>import("./fr-DPgBVrG8.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/hi.json":()=>re(()=>import("./hi-DJuRQjQV.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/hy.json":()=>re(()=>import("./hy-wpSJ7H-4.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/it.json":()=>re(()=>import("./it-BkhvJvo6.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/ja.json":()=>re(()=>import("./ja-DDIECjIL.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/ko.json":()=>re(()=>import("./ko-BouRwxQE.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/pt.json":()=>re(()=>import("./pt-BQ0s0iBi.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/ru.json":()=>re(()=>import("./ru-D84xAWV3.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/tr.json":()=>re(()=>import("./tr-BXwyb4lV.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/uk.json":()=>re(()=>import("./uk-b4zTbTKo.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/zh-CN.json":()=>re(()=>import("./zh-CN-vvs2ZwXl.js"),[],import.meta.url)})})}class Ld{held=new Set;pressed=[];dx=0;dy=0;wheel=0;spy=!1;drag=null;canvas;active=!1;onUnlock=()=>{};constructor(t){this.canvas=t,window.addEventListener("keydown",n=>{n.ctrlKey||n.metaKey||n.altKey||(this.active&&["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.repeat||this.pressed.push(n.code),this.held.add(n.code))}),window.addEventListener("keyup",n=>this.held.delete(n.code)),window.addEventListener("blur",()=>this.release()),t.addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("pointerdown",n=>{if(this.active){if(n.button===2){this.spy=!0;return}if(document.pointerLockElement===t){this.pressed.push("Fire");return}t.setPointerCapture(n.pointerId),this.drag={id:n.pointerId,x:n.clientX,y:n.clientY,moved:0}}}),t.addEventListener("pointermove",n=>{document.pointerLockElement===t?(this.dx+=n.movementX,this.dy+=n.movementY):this.drag&&n.pointerId===this.drag.id&&(this.dx+=n.clientX-this.drag.x,this.dy+=n.clientY-this.drag.y,this.drag.moved+=Math.abs(n.clientX-this.drag.x)+Math.abs(n.clientY-this.drag.y),this.drag.x=n.clientX,this.drag.y=n.clientY)});const e=n=>{n.button===2&&(this.spy=!1),!(!this.drag||n.pointerId!==this.drag.id)&&(this.drag.moved<6&&n.pointerType==="mouse"&&this.active&&this.lock(),this.drag=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",n=>{this.wheel+=Math.sign(n.deltaY),n.preventDefault()},{passive:!1}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==t&&this.onUnlock()})}get locked(){return document.pointerLockElement===this.canvas}lock(){try{Promise.resolve(this.canvas.requestPointerLock?.()).catch(()=>{})}catch{}}unlock(){this.locked&&document.exitPointerLock()}down(...t){return t.some(e=>this.held.has(e))}hold(t,e){e?this.held.add(t):this.held.delete(t)}press(t){this.pressed.push(t)}drain(){return this.pressed.splice(0)}release(){this.held.clear(),this.spy=!1,this.drag=null}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const al="170",Id=0,sc=1,Ud=2,ll=1,Oh=2,In=3,si=0,Be=1,Ae=2,Fn=0,yi=1,ji=2,rc=3,oc=4,Nd=5,fi=100,zd=101,Fd=102,Od=103,kd=104,Bd=200,Hd=201,Vd=202,Gd=203,fa=204,pa=205,Wd=206,Xd=207,qd=208,Yd=209,$d=210,jd=211,Kd=212,Zd=213,Jd=214,ma=0,$r=1,ga=2,Ki=3,va=4,xa=5,_a=6,ya=7,kh=0,Qd=1,tf=2,ni=0,ef=1,nf=2,sf=3,rf=4,of=5,af=6,lf=7,Bh=300,Zi=301,Ji=302,jr=303,Ma=304,so=306,Bs=1e3,Jn=1001,Sa=1002,Je=1003,cf=1004,tr=1005,fn=1006,vo=1007,Qn=1008,kn=1009,Hh=1010,Vh=1011,Hs=1012,cl=1013,Mi=1014,pn=1015,wn=1016,hl=1017,ul=1018,Qi=1020,Gh=35902,Wh=1021,Xh=1022,mn=1023,qh=1024,Yh=1025,qi=1026,ts=1027,ro=1028,dl=1029,$h=1030,fl=1031,pl=1033,zr=33776,Fr=33777,Or=33778,kr=33779,wa=35840,ba=35841,Ea=35842,Ta=35843,Aa=36196,Ca=37492,Ra=37496,Pa=37808,Da=37809,La=37810,Ia=37811,Ua=37812,Na=37813,za=37814,Fa=37815,Oa=37816,ka=37817,Ba=37818,Ha=37819,Va=37820,Ga=37821,Br=36492,Wa=36494,Xa=36495,jh=36283,qa=36284,Ya=36285,$a=36286,hf=3200,uf=3201,Kh=0,df=1,Kn="",We="srgb",os="srgb-linear",oo="linear",le="srgb",Ti=7680,ac=519,ff=512,pf=513,mf=514,Zh=515,gf=516,vf=517,xf=518,_f=519,lc=35044,yf=35048,cc="300 es",Nn=2e3,Kr=2001;class as{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xo=Math.PI/180,ja=180/Math.PI;function ls(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function Mf(i,t){return(i%t+t)%t}function _o(i,t,e){return(1-e)*i+e*t}function xs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],v=s[1],x=s[4],y=s[7],D=s[2],C=s[5],b=s[8];return r[0]=o*_+a*v+c*D,r[3]=o*m+a*x+c*C,r[6]=o*f+a*y+c*b,r[1]=l*_+h*v+u*D,r[4]=l*m+h*x+u*C,r[7]=l*f+h*y+u*b,r[2]=d*_+p*v+g*D,r[5]=d*m+p*x+g*C,r[8]=d*f+p*y+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yo=new qt;function Jh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){const i=Zr("canvas");return i.style.display="block",i}const hc={};function Ps(i){i in hc||(hc[i]=!0,console.warn(i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function bf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ef(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?oo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const uc=[.64,.33,.3,.6,.15,.06],dc=[.2126,.7152,.0722],fc=[.3127,.329],pc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[os]:{primaries:uc,whitePoint:fc,transfer:oo,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:dc,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:uc,whitePoint:fc,transfer:le,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:dc,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});let Ai;class Tf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ai===void 0&&(Ai=Zr("canvas")),Ai.width=t.width,Ai.height=t.height;const n=Ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=On(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Af=0;class Qh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mo(s[o].image)):r.push(Mo(s[o]))}else r=Mo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cf=0;class ze extends as{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Jn,s=Jn,r=fn,o=Qn,a=mn,c=kn,l=ze.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ls(),this.name="",this.source=new Qh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Bh;ze.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,s=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,y=(p+1)/2,D=(f+1)/2,C=(h+d)/4,b=(u+_)/4,T=(g+m)/4;return x>y&&x>D?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=C/n,r=b/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=T/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=b/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rf extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Qh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ye extends Rf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class tu extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pf extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let m=1-a;const f=c*d+l*p+h*g+u*_,v=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const D=Math.sqrt(x),C=Math.atan2(D,f*v);m=Math.sin(m*C)/D,a=Math.sin(a*C)/D}const y=a*v;if(c=c*m+d*y,l=l*m+p*y,h=h*m+g*y,u=u*m+_*y,m===1-a){const D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return So.copy(this).projectOnVector(t),this.sub(So)}reflect(t){return this.sub(So.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const So=new L,gc=new cs;class wi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ln):ln.fromBufferAttribute(r,o),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),nr.subVectors(this.max,_s),Ci.subVectors(t.a,_s),Ri.subVectors(t.b,_s),Pi.subVectors(t.c,_s),Gn.subVectors(Ri,Ci),Wn.subVectors(Pi,Ri),oi.subVectors(Ci,Pi);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-oi.z,oi.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,oi.z,0,-oi.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-oi.y,oi.x,0];return!wo(e,Ci,Ri,Pi,nr)||(e=[1,0,0,0,1,0,0,0,1],!wo(e,Ci,Ri,Pi,nr))?!1:(ir.crossVectors(Gn,Wn),e=[ir.x,ir.y,ir.z],wo(e,Ci,Ri,Pi,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const An=[new L,new L,new L,new L,new L,new L,new L,new L],ln=new L,er=new wi,Ci=new L,Ri=new L,Pi=new L,Gn=new L,Wn=new L,oi=new L,_s=new L,nr=new L,ir=new L,ai=new L;function wo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ai.fromArray(i,r);const a=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),c=t.dot(ai),l=e.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Df=new wi,ys=new L,bo=new L;class hs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(bo)),this.expandByPoint(ys.copy(t.center).sub(bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new L,Eo=new L,sr=new L,Xn=new L,To=new L,rr=new L,Ao=new L;class eu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eo.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Eo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(sr),a=Xn.dot(this.direction),c=-Xn.dot(sr),l=Xn.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Eo).addScaledVector(sr,d),p}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,s,r){To.subVectors(e,t),rr.subVectors(n,t),Ao.crossVectors(To,rr);let o=this.direction.dot(Ao),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);const c=a*this.direction.dot(rr.crossVectors(Xn,rr));if(c<0)return null;const l=a*this.direction.dot(To.cross(Xn));if(l<0||c+l>o)return null;const h=-a*Xn.dot(Ao);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),o=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lf,t,If)}lookAt(t,e,n){const s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),qn.crossVectors(n,je),qn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),qn.crossVectors(n,je)),qn.normalize(),or.crossVectors(je,qn),s[0]=qn.x,s[4]=or.x,s[8]=je.x,s[1]=qn.y,s[5]=or.y,s[9]=je.y,s[2]=qn.z,s[6]=or.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],x=n[7],y=n[11],D=n[15],C=s[0],b=s[4],T=s[8],S=s[12],M=s[1],R=s[5],I=s[9],U=s[13],H=s[2],K=s[6],q=s[10],et=s[14],$=s[3],O=s[7],Y=s[11],ct=s[15];return r[0]=o*C+a*M+c*H+l*$,r[4]=o*b+a*R+c*K+l*O,r[8]=o*T+a*I+c*q+l*Y,r[12]=o*S+a*U+c*et+l*ct,r[1]=h*C+u*M+d*H+p*$,r[5]=h*b+u*R+d*K+p*O,r[9]=h*T+u*I+d*q+p*Y,r[13]=h*S+u*U+d*et+p*ct,r[2]=g*C+_*M+m*H+f*$,r[6]=g*b+_*R+m*K+f*O,r[10]=g*T+_*I+m*q+f*Y,r[14]=g*S+_*U+m*et+f*ct,r[3]=v*C+x*M+y*H+D*$,r[7]=v*b+x*R+y*K+D*O,r[11]=v*T+x*I+y*q+D*Y,r[15]=v*S+x*U+y*et+D*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+_*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],v=u*m*l-_*d*l+_*c*p-a*m*p-u*c*f+a*d*f,x=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,y=h*_*l-g*u*l+g*a*p-o*_*p-h*a*f+o*u*f,D=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,C=e*v+n*x+s*y+r*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/C;return t[0]=v*b,t[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*b,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*f+n*c*f)*b,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*b,t[4]=x*b,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*b,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*b,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*b,t[8]=y*b,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*b,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*f+e*a*f)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*b,t[12]=D*b,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*b,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*b,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,_=o*h,m=o*u,f=a*u,v=c*l,x=c*h,y=c*u,D=n.x,C=n.y,b=n.z;return s[0]=(1-(_+f))*D,s[1]=(p+y)*D,s[2]=(g-x)*D,s[3]=0,s[4]=(p-y)*C,s[5]=(1-(d+f))*C,s[6]=(m+v)*C,s[7]=0,s[8]=(g+x)*b,s[9]=(m-v)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Di.set(s[0],s[1],s[2]).length();const o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);const l=1/r,h=1/o,u=1/a;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Nn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(a===Nn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Kr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,p=(n+s)*h;let g,_;if(a===Nn)g=(o+r)*u,_=-2*u;else if(a===Kr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Di=new L,cn=new Zt,Lf=new L(0,0,0),If=new L(1,1,1),qn=new L,or=new L,je=new L,vc=new Zt,xc=new cs;class rn{constructor(t=0,e=0,n=0,s=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class nu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Uf=0;const _c=new L,Li=new cs,Rn=new Zt,ar=new L,Ms=new L,Nf=new L,zf=new cs,yc=new L(1,0,0),Mc=new L(0,1,0),Sc=new L(0,0,1),wc={type:"added"},Ff={type:"removed"},Ii={type:"childadded",child:null},Co={type:"childremoved",child:null};class _e extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new L,e=new rn,n=new cs,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new qt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(Sc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(Sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ar.copy(t):ar.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Ms,ar,this.up):Rn.lookAt(ar,Ms,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Rn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),Co.child=t,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new L(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new L,Pn=new L,Ro=new L,Dn=new L,Ui=new L,Ni=new L,bc=new L,Po=new L,Do=new L,Lo=new L,Io=new ne,Uo=new ne,No=new ne;class dn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),Pn.subVectors(n,e),Ro.subVectors(t,e);const o=hn.dot(hn),a=hn.dot(Pn),c=hn.dot(Ro),l=Pn.dot(Pn),h=Pn.dot(Ro),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(o,Dn.y),c.addScaledVector(a,Dn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Io.setScalar(0),Uo.setScalar(0),No.setScalar(0),Io.fromBufferAttribute(t,e),Uo.fromBufferAttribute(t,n),No.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Io,r.x),o.addScaledVector(Uo,r.y),o.addScaledVector(No,r.z),o}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),Pn.subVectors(t,e),hn.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),hn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ui.subVectors(s,n),Ni.subVectors(r,n),Po.subVectors(t,n);const c=Ui.dot(Po),l=Ni.dot(Po);if(c<=0&&l<=0)return e.copy(n);Do.subVectors(t,s);const h=Ui.dot(Do),u=Ni.dot(Do);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ui,o);Lo.subVectors(t,r);const p=Ui.dot(Lo),g=Ni.dot(Lo);if(g>=0&&p<=g)return e.copy(r);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ni,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return bc.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(bc,a);const f=1/(m+_+d);return o=_*f,a=d*f,e.copy(n).addScaledVector(Ui,o).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},lr={h:0,s:0,l:0};function zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Mf(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zo(o,r,t+1/3),this.g=zo(o,r,t),this.b=zo(o,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const n=iu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return te.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ne(Ie.r*255,0,255))*65536+Math.round(Ne(Ie.g*255,0,255))*256+Math.round(Ne(Ie.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=We){te.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,s=Ie.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(lr);const n=_o(Yn.h,lr.h,e),s=_o(Yn.s,lr.s,e),r=_o(Yn.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Lt;Lt.NAMES=iu;let Of=0;class us extends as{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=ls(),this.name="",this.blending=yi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=pa,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fa&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ao extends us{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new L,cr=new gt;class Se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lc&&(t.usage=this.usage),t}}class su extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ru extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kf=0;const nn=new Zt,Fo=new _e,zi=new L,Ke=new wi,Ss=new wi,Ee=new L;class ge extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jh(t)?ru:su)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(Ke.min,Ss.min),Ke.expandByPoint(Ee),Ee.addVectors(Ke.max,Ss.max),Ke.expandByPoint(Ee)):(Ke.expandByPoint(Ss.min),Ke.expandByPoint(Ss.max))}Ke.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ee.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(t,l),Ee.add(zi)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new L,c[T]=new L;const l=new L,h=new L,u=new L,d=new gt,p=new gt,g=new gt,_=new L,m=new L;function f(T,S,M){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[T].add(_),a[S].add(_),a[M].add(_),c[T].add(m),c[S].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,S=v.length;T<S;++T){const M=v[T],R=M.start,I=M.count;for(let U=R,H=R+I;U<H;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new L,y=new L,D=new L,C=new L;function b(T){D.fromBufferAttribute(s,T),C.copy(D);const S=a[T];x.copy(S),x.sub(D.multiplyScalar(D.dot(S))).normalize(),y.crossVectors(C,S);const R=y.dot(c[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,R)}for(let T=0,S=v.length;T<S;++T){const M=v[T],R=M.start,I=M.count;for(let U=R,H=R+I;U<H;U+=3)b(t.getX(U+0)),b(t.getX(U+1)),b(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ec=new Zt,li=new eu,hr=new hs,Tc=new L,ur=new L,dr=new L,fr=new L,Oo=new L,pr=new L,Ac=new L,mr=new L;class ce extends _e{constructor(t=new ge,e=new ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Oo.fromBufferAttribute(u,t),o?pr.addScaledVector(Oo,h):pr.addScaledVector(Oo.sub(e),h))}e.add(pr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(hr.containsPoint(li.origin)===!1&&(li.intersectSphere(hr,Tc)===null||li.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(Ec.copy(r).invert(),li.copy(t.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,D=x;y<D;y+=3){const C=a.getX(y),b=a.getX(y+1),T=a.getX(y+2);s=gr(this,f,t,n,l,h,u,C,b,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=gr(this,o,t,n,l,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,D=x;y<D;y+=3){const C=y,b=y+1,T=y+2;s=gr(this,f,t,n,l,h,u,C,b,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=m,x=m+1,y=m+2;s=gr(this,o,t,n,l,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Bf(i,t,e,n,s,r,o,a){let c;if(t.side===Be?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===si,a),c===null)return null;mr.copy(a),mr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(mr);return l<e.near||l>e.far?null:{distance:l,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ur),i.getVertexPosition(c,dr),i.getVertexPosition(l,fr);const h=Bf(i,t,e,n,ur,dr,fr,Ac);if(h){const u=new L;dn.getBarycoord(Ac,ur,dr,fr,u),s&&(h.uv=dn.getInterpolatedAttribute(s,a,c,l,u,new gt)),r&&(h.uv1=dn.getInterpolatedAttribute(r,a,c,l,u,new gt)),o&&(h.normal=dn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new L,materialIndex:0};dn.getNormal(ur,dr,fr,d.normal),h.face=d,h.barycoord=u}return h}class gn extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(_,m,f,v,x,y,D,C,b,T,S){const M=y/b,R=D/T,I=y/2,U=D/2,H=C/2,K=b+1,q=T+1;let et=0,$=0;const O=new L;for(let Y=0;Y<q;Y++){const ct=Y*R-U;for(let vt=0;vt<K;vt++){const St=vt*M-I;O[_]=St*v,O[m]=ct*x,O[f]=H,l.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[f]=C>0?1:-1,h.push(O.x,O.y,O.z),u.push(vt/b),u.push(1-Y/T),et+=1}}for(let Y=0;Y<T;Y++)for(let ct=0;ct<b;ct++){const vt=d+ct+K*Y,St=d+ct+K*(Y+1),G=d+(ct+1)+K*(Y+1),Q=d+(ct+1)+K*Y;c.push(vt,St,Q),c.push(St,G,Q),$+=6}a.addGroup(p,$,S),p+=$,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=es(i[e]);for(const s in n)t[s]=n[s]}return t}function Hf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ou(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Vf={clone:es,merge:Oe};var Gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends us{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class au extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new L,Cc=new gt,Rc=new gt;class Xe extends au{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Rc),e.subVectors(Rc,Cc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Oi=1;class Xf extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Xe(Fi,Oi,t,e);s.layers=this.layers,this.add(s);const r=new Xe(Fi,Oi,t,e);r.layers=this.layers,this.add(r);const o=new Xe(Fi,Oi,t,e);o.layers=this.layers,this.add(o);const a=new Xe(Fi,Oi,t,e);a.layers=this.layers,this.add(a);const c=new Xe(Fi,Oi,t,e);c.layers=this.layers,this.add(c);const l=new Xe(Fi,Oi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class lu extends ze{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Zi,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qf extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Fn});r.uniforms.tEquirect.value=e;const o=new ce(s,r),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=fn),new Xf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const ko=new L,Yf=new L,$f=new qt;class jn{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ko.subVectors(n,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$f.getNormalMatrix(t),s=this.coplanarPoint(ko).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new hs,vr=new L;class ml{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],v=s[13],x=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,m-p,y-f).normalize(),n[1].setComponents(c+r,d+l,m+p,y+f).normalize(),n[2].setComponents(c+o,d+h,m+g,y+v).normalize(),n[3].setComponents(c-o,d-h,m-g,y-v).normalize(),n[4].setComponents(c-a,d-u,m-_,y-x).normalize(),e===Nn)n[5].setComponents(c+a,d+u,m+_,y+x).normalize();else if(e===Kr)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(vr.x=s.normal.x>0?t.max.x:t.min.x,vr.y=s.normal.y>0?t.max.y:t.min.y,vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jf(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class tn extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const v=f*d-o;for(let x=0;x<l;x++){const y=x*u-r;g.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){const x=v+l*f,y=v+l*(f+1),D=v+1+l*(f+1),C=v+1+l*f;p.push(x,y,C),p.push(y,D,C)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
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
}`,Op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,jp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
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
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,Sm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,Am=`uniform float rotation;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Kf,alphahash_pars_fragment:Zf,alphamap_fragment:Jf,alphamap_pars_fragment:Qf,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:lp,iridescence_fragment:cp,bumpmap_pars_fragment:hp,clipping_planes_fragment:up,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:vp,color_vertex:xp,common:_p,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:Sp,displacementmap_vertex:wp,emissivemap_fragment:bp,emissivemap_pars_fragment:Ep,colorspace_fragment:Tp,colorspace_pars_fragment:Ap,envmap_fragment:Cp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Pp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Vp,envmap_vertex:Lp,fog_vertex:Ip,fog_pars_vertex:Up,fog_fragment:Np,fog_pars_fragment:zp,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:Op,lights_lambert_fragment:kp,lights_lambert_pars_fragment:Bp,lights_pars_begin:Hp,lights_toon_fragment:Gp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:qp,lights_physical_fragment:Yp,lights_physical_pars_fragment:$p,lights_fragment_begin:jp,lights_fragment_maps:Kp,lights_fragment_end:Zp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:h0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:v0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:S0,opaque_fragment:w0,packing:b0,premultiplied_alpha_fragment:E0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:C0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:L0,shadowmap_vertex:I0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:z0,skinning_vertex:F0,skinnormal_vertex:O0,specularmap_fragment:k0,specularmap_pars_fragment:B0,tonemapping_fragment:H0,tonemapping_pars_fragment:V0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:$0,background_vert:j0,background_frag:K0,backgroundCube_vert:Z0,backgroundCube_frag:J0,cube_vert:Q0,cube_frag:tm,depth_vert:em,depth_frag:nm,distanceRGBA_vert:im,distanceRGBA_frag:sm,equirect_vert:rm,equirect_frag:om,linedashed_vert:am,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:dm,meshmatcap_vert:fm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:vm,meshphong_frag:xm,meshphysical_vert:_m,meshphysical_frag:ym,meshtoon_vert:Mm,meshtoon_frag:Sm,points_vert:wm,points_frag:bm,shadow_vert:Em,shadow_frag:Tm,sprite_vert:Am,sprite_frag:Cm},_t={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},_n={basic:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Oe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Oe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Oe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Oe([_t.points,_t.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Oe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Oe([_t.common,_t.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Oe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Oe([_t.sprite,_t.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Oe([_t.common,_t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Oe([_t.lights,_t.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};_n.physical={uniforms:Oe([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const xr={r:0,b:0,g:0},hi=new rn,Rm=new Zt;function Pm(i,t,e,n,s,r,o){const a=new Lt(0);let c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const y=g(v);y===null?f(a,c):y&&y.isColor&&(f(y,1),x=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){const y=g(x);y&&(y.isCubeTexture||y.mapping===so)?(h===void 0&&(h=new ce(new gn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:es(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,C,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hi.copy(x.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(hi)),h.material.toneMapped=te.getTransfer(y.colorSpace)!==le,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ce(new tn(2,2),new Fe({name:"BackgroundMaterial",uniforms:es(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=te.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,x){v.getRGB(xr,ou(i)),n.buffers.color.setClear(xr.r,xr.g,xr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:_,addToRenderList:m}}function Dm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,R,I,U,H){let K=!1;const q=u(U,I,R);r!==q&&(r=q,l(r.object)),K=p(M,U,I,H),K&&g(M,U,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(M,R,I,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,R,I){const U=I.wireframe===!0;let H=n[M.id];H===void 0&&(H={},n[M.id]=H);let K=H[R.id];K===void 0&&(K={},H[R.id]=K);let q=K[U];return q===void 0&&(q=d(c()),K[U]=q),q}function d(M){const R=[],I=[],U=[];for(let H=0;H<e;H++)R[H]=0,I[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:U,object:M,attributes:{},index:null}}function p(M,R,I,U){const H=r.attributes,K=R.attributes;let q=0;const et=I.getAttributes();for(const $ in et)if(et[$].location>=0){const Y=H[$];let ct=K[$];if(ct===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),Y===void 0||Y.attribute!==ct||ct&&Y.data!==ct.data)return!0;q++}return r.attributesNum!==q||r.index!==U}function g(M,R,I,U){const H={},K=R.attributes;let q=0;const et=I.getAttributes();for(const $ in et)if(et[$].location>=0){let Y=K[$];Y===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor));const ct={};ct.attribute=Y,Y&&Y.data&&(ct.data=Y.data),H[$]=ct,q++}r.attributes=H,r.attributesNum=q,r.index=U}function _(){const M=r.newAttributes;for(let R=0,I=M.length;R<I;R++)M[R]=0}function m(M){f(M,0)}function f(M,R){const I=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;I[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),H[M]!==R&&(i.vertexAttribDivisor(M,R),H[M]=R)}function v(){const M=r.newAttributes,R=r.enabledAttributes;for(let I=0,U=R.length;I<U;I++)R[I]!==M[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function x(M,R,I,U,H,K,q){q===!0?i.vertexAttribIPointer(M,R,I,H,K):i.vertexAttribPointer(M,R,I,U,H,K)}function y(M,R,I,U){_();const H=U.attributes,K=I.getAttributes(),q=R.defaultAttributeValues;for(const et in K){const $=K[et];if($.location>=0){let O=H[et];if(O===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(O=M.instanceColor)),O!==void 0){const Y=O.normalized,ct=O.itemSize,vt=t.get(O);if(vt===void 0)continue;const St=vt.buffer,G=vt.type,Q=vt.bytesPerElement,ht=G===i.INT||G===i.UNSIGNED_INT||O.gpuType===cl;if(O.isInterleavedBufferAttribute){const rt=O.data,pt=rt.stride,Ct=O.offset;if(rt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<$.locationSize;Ft++)f($.location+Ft,rt.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ft=0;Ft<$.locationSize;Ft++)m($.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,St);for(let Ft=0;Ft<$.locationSize;Ft++)x($.location+Ft,ct/$.locationSize,G,Y,pt*Q,(Ct+ct/$.locationSize*Ft)*Q,ht)}else{if(O.isInstancedBufferAttribute){for(let rt=0;rt<$.locationSize;rt++)f($.location+rt,O.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let rt=0;rt<$.locationSize;rt++)m($.location+rt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let rt=0;rt<$.locationSize;rt++)x($.location+rt,ct/$.locationSize,G,Y,ct*Q,ct/$.locationSize*rt*Q,ht)}}else if(q!==void 0){const Y=q[et];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv($.location,Y);break;case 3:i.vertexAttrib3fv($.location,Y);break;case 4:i.vertexAttrib4fv($.location,Y);break;default:i.vertexAttrib1fv($.location,Y)}}}}v()}function D(){T();for(const M in n){const R=n[M];for(const I in R){const U=R[I];for(const H in U)h(U[H].object),delete U[H];delete R[I]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const I in R){const U=R[I];for(const H in U)h(U[H].object),delete U[H];delete R[I]}delete n[M.id]}function b(M){for(const R in n){const I=n[R];if(I[M.id]===void 0)continue;const U=I[M.id];for(const H in U)h(U[H].object),delete U[H];delete I[M.id]}}function T(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Lm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Im(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==mn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const T=b===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==kn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==pn&&!T)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:D,maxSamples:C}}function Um(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new jn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,x=v*4;let y=f.clippingState||null;c.value=y,y=h(g,d,x,p);for(let D=0;D!==x;++D)y[D]=e[D];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const f=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,y=p;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Nm(i){let t=new WeakMap;function e(o,a){return a===jr?o.mapping=Zi:a===Ma&&(o.mapping=Ji),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===jr||a===Ma)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new qf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ds extends au{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Gi=4,Pc=[.125,.215,.35,.446,.526,.582],pi=20,Bo=new ds,Dc=new Lt;let Ho=null,Vo=0,Go=0,Wo=!1;const di=(1+Math.sqrt(5))/2,ki=1/di,Lc=[new L(-di,ki,0),new L(di,ki,0),new L(-ki,0,di),new L(ki,0,di),new L(0,di,-ki),new L(0,di,ki),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ho=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ho,Vo,Go),this._renderer.xr.enabled=Wo,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ho=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:wn,format:mn,colorSpace:os,depthBuffer:!1},s=Ic(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(r)),this._blurMaterial=Fm(r,t,e)}return s}_compileMaterial(t){const e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Bo)}_sceneToCubeUV(t,e,n,s){const a=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Dc),h.toneMapping=ni,h.autoClear=!1;const p=new ao({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new ce(new gn,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Dc),_=!0);for(let f=0;f<6;f++){const v=f%3;v===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):v===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));const x=this._cubeSize;_r(s,v*x,f>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Zi||t.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;_r(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Bo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lc[(s-r-1)%Lc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ce(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*pi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):pi;m>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);const f=[];let v=0;for(let b=0;b<pi;++b){const T=b/_,S=Math.exp(-T*T/2);f.push(S),b===0?v+=S:b<m&&(v+=2*S)}for(let b=0;b<f.length;b++)f[b]=f[b]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const y=this._sizeLods[s],D=3*y*(s>x-Gi?s-x+Gi:0),C=4*(this._cubeSize-y);_r(e,D,C,3*y,2*y),c.setRenderTarget(e),c.render(u,Bo)}}function zm(i){const t=[],e=[],n=[];let s=i;const r=i-Gi+1+Pc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Gi?c=Pc[o-i+Gi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*p),x=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let C=0;C<p;C++){const b=C%3*2/3-1,T=C>2?0:-1,S=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];v.set(S,_*g*C),x.set(d,m*g*C);const M=[C,C,C,C,C,C];y.set(M,f*g*C)}const D=new ge;D.setAttribute("position",new Se(v,_)),D.setAttribute("uv",new Se(x,m)),D.setAttribute("faceIndex",new Se(y,f)),t.push(D),s>Gi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ic(i,t,e){const n=new Ye(i,t,e);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fm(i,t,e){const n=new Float32Array(pi),s=new L(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Uc(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Nc(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function Om(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===jr||c===Ma,h=c===Zi||c===Ji;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ka(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ka(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function km(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let x=0,y=v.length;x<y;x+=3){const D=v[x+0],C=v[x+1],b=v[x+2];d.push(D,C,C,b,b,D)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const D=x+0,C=x+1,b=x+2;d.push(D,C,C,b,b,D)}}else return;const m=new(Jh(d)?ru:su)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Hm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*_[v];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,t,e){const n=new WeakMap,s=new ne;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,D=1;y>t.maxTextureSize&&(D=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const C=new Float32Array(y*D*4*u),b=new tu(C,y,D,u);b.type=pn,b.needsUpdate=!0;const T=x*4;for(let M=0;M<u;M++){const R=m[M],I=f[M],U=v[M],H=y*D*4*M;for(let K=0;K<R.count;K++){const q=K*T;p===!0&&(s.fromBufferAttribute(R,K),C[H+q+0]=s.x,C[H+q+1]=s.y,C[H+q+2]=s.z,C[H+q+3]=0),g===!0&&(s.fromBufferAttribute(I,K),C[H+q+4]=s.x,C[H+q+5]=s.y,C[H+q+6]=s.z,C[H+q+7]=0),_===!0&&(s.fromBufferAttribute(U,K),C[H+q+8]=s.x,C[H+q+9]=s.y,C[H+q+10]=s.z,C[H+q+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new gt(y,D)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class vl extends ze{constructor(t,e,n,s,r,o,a,c,l,h=qi){if(h!==qi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qi&&(n=Mi),n===void 0&&h===ts&&(n=Qi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Je,this.minFilter=c!==void 0?c:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const hu=new ze,zc=new vl(1,1),uu=new tu,du=new Pf,fu=new lu,Fc=[],Oc=[],kc=new Float32Array(16),Bc=new Float32Array(9),Hc=new Float32Array(4);function fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Fc[s];if(r===void 0&&(r=new Float32Array(s),Fc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lo(i,t){let e=Oc[t];e===void 0&&(e=new Int32Array(t),Oc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function jm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;Hc.set(n),i.uniformMatrix2fv(this.addr,!1,Hc),be(e,n)}}function Km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;Bc.set(n),i.uniformMatrix3fv(this.addr,!1,Bc),be(e,n)}}function Zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;kc.set(n),i.uniformMatrix4fv(this.addr,!1,kc),be(e,n)}}function Jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function ng(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function og(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zc.compareFunction=Zh,r=zc):r=hu,e.setTexture2D(t||r,s)}function ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||du,s)}function lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fu,s)}function cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uu,s)}function hg(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return $m;case 35674:return jm;case 35675:return Km;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Qm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,t){i.uniform1fv(this.addr,t)}function dg(i,t){const e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function fg(i,t){const e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function pg(i,t){const e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function mg(i,t){const e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gg(i,t){const e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vg(i,t){const e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xg(i,t){i.uniform1iv(this.addr,t)}function _g(i,t){i.uniform2iv(this.addr,t)}function yg(i,t){i.uniform3iv(this.addr,t)}function Mg(i,t){i.uniform4iv(this.addr,t)}function Sg(i,t){i.uniform1uiv(this.addr,t)}function wg(i,t){i.uniform2uiv(this.addr,t)}function bg(i,t){i.uniform3uiv(this.addr,t)}function Eg(i,t){i.uniform4uiv(this.addr,t)}function Tg(i,t,e){const n=this.cache,s=t.length,r=lo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hu,r[o])}function Ag(i,t,e){const n=this.cache,s=t.length,r=lo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||du,r[o])}function Cg(i,t,e){const n=this.cache,s=t.length,r=lo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||fu,r[o])}function Rg(i,t,e){const n=this.cache,s=t.length,r=lo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||uu,r[o])}function Pg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return wg;case 36295:return bg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}class Dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}}class Lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pg(e.type)}}class Ig{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Xo=/(\w+)(\])?(\[|\.)?/g;function Vc(i,t){i.seq.push(t),i.map[t.id]=t}function Ug(i,t,e){const n=i.name,s=n.length;for(Xo.lastIndex=0;;){const r=Xo.exec(n),o=Xo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vc(e,l===void 0?new Dg(a,i,t):new Lg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ig(a),Vc(e,u)),e=u}}}class Hr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ug(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Gc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ng=37297;let zg=0;function Fg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Wc=new qt;function Og(i){te._getMatrix(Wc,te.workingColorSpace,i);const t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fg(i.getShaderSource(t),o)}else return s}function kg(i,t){const e=Og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bg(i,t){let e;switch(t){case ef:e="Linear";break;case nf:e="Reinhard";break;case sf:e="Cineon";break;case rf:e="ACESFilmic";break;case af:e="AgX";break;case lf:e="Neutral";break;case of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yr=new L;function Hg(){te.getLuminanceCoefficients(yr);const i=yr.x.toFixed(4),t=yr.y.toFixed(4),e=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function Gg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ds(i){return i!==""}function qc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Za(i){return i.replace(Xg,Yg)}const qg=new Map;function Yg(i,t){let e=$t[t];if(e===void 0){const n=qg.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Za(e)}const $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(i){return i.replace($g,jg)}function jg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Kg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ll?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(t="SHADOWMAP_TYPE_VSM"),t}function Zg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ji:t="ENVMAP_TYPE_CUBE";break;case so:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function Qg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case kh:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case tf:t="ENVMAP_BLENDING_ADD";break}return t}function tv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ev(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Kg(e),l=Zg(e),h=Jg(e),u=Qg(e),d=tv(e),p=Vg(e),g=Gg(r),_=s.createProgram();let m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),f.length>0&&(f+=`
`)):(m=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),f=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?$t.tonemapping_pars_fragment:"",e.toneMapping!==ni?Bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),o=Za(o),o=qc(o,e),o=Yc(o,e),a=Za(a),a=qc(a,e),a=Yc(a,e),o=$c(o),a=$c(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=v+m+o,y=v+f+a,D=Gc(s,s.VERTEX_SHADER,x),C=Gc(s,s.FRAGMENT_SHADER,y);s.attachShader(_,D),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(R){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(D).trim(),H=s.getShaderInfoLog(C).trim();let K=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,C);else{const et=Xc(s,D,"vertex"),$=Xc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+et+`
`+$)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||H==="")&&(q=!1);q&&(R.diagnostics={runnable:K,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:H,prefix:f}})}s.deleteShader(D),s.deleteShader(C),T=new Hr(s,_),S=Wg(s,_)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Ng)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=C,this}let nv=0;class iv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new sv(t),e.set(t,n)),n}}class sv{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}}function rv(i,t,e,n,s,r,o){const a=new nu,c=new iv,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,I,U){const H=I.fog,K=U.geometry,q=S.isMeshStandardMaterial?I.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),$=et&&et.mapping===so?et.image.height:null,O=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const Y=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ct=Y!==void 0?Y.length:0;let vt=0;K.morphAttributes.position!==void 0&&(vt=1),K.morphAttributes.normal!==void 0&&(vt=2),K.morphAttributes.color!==void 0&&(vt=3);let St,G,Q,ht;if(O){const oe=_n[O];St=oe.vertexShader,G=oe.fragmentShader}else St=S.vertexShader,G=S.fragmentShader,c.update(S),Q=c.getVertexShaderID(S),ht=c.getFragmentShaderID(S);const rt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Ct=U.isInstancedMesh===!0,Ft=U.isBatchedMesh===!0,Ot=!!S.map,Bt=!!S.matcap,B=!!et,P=!!S.aoMap,mt=!!S.lightMap,at=!!S.bumpMap,lt=!!S.normalMap,ot=!!S.displacementMap,Tt=!!S.emissiveMap,ut=!!S.metalnessMap,A=!!S.roughnessMap,w=S.anisotropy>0,k=S.clearcoat>0,tt=S.dispersion>0,it=S.iridescence>0,J=S.sheen>0,Dt=S.transmission>0,yt=w&&!!S.anisotropyMap,At=k&&!!S.clearcoatMap,Qt=k&&!!S.clearcoatNormalMap,dt=k&&!!S.clearcoatRoughnessMap,Rt=it&&!!S.iridescenceMap,kt=it&&!!S.iridescenceThicknessMap,Vt=J&&!!S.sheenColorMap,Pt=J&&!!S.sheenRoughnessMap,Jt=!!S.specularMap,Yt=!!S.specularColorMap,he=!!S.specularIntensityMap,N=Dt&&!!S.transmissionMap,Mt=Dt&&!!S.thicknessMap,Z=!!S.gradientMap,nt=!!S.alphaMap,Et=S.alphaTest>0,wt=!!S.alphaHash,Wt=!!S.extensions;let ye=ni;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ye=i.toneMapping);const De={shaderID:O,shaderType:S.type,shaderName:S.name,vertexShader:St,fragmentShader:G,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:ht,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ft,batchingColor:Ft&&U._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&U.instanceColor!==null,instancingMorph:Ct&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:os,alphaToCoverage:!!S.alphaToCoverage,map:Ot,matcap:Bt,envMap:B,envMapMode:B&&et.mapping,envMapCubeUVHeight:$,aoMap:P,lightMap:mt,bumpMap:at,normalMap:lt,displacementMap:d&&ot,emissiveMap:Tt,normalMapObjectSpace:lt&&S.normalMapType===df,normalMapTangentSpace:lt&&S.normalMapType===Kh,metalnessMap:ut,roughnessMap:A,anisotropy:w,anisotropyMap:yt,clearcoat:k,clearcoatMap:At,clearcoatNormalMap:Qt,clearcoatRoughnessMap:dt,dispersion:tt,iridescence:it,iridescenceMap:Rt,iridescenceThicknessMap:kt,sheen:J,sheenColorMap:Vt,sheenRoughnessMap:Pt,specularMap:Jt,specularColorMap:Yt,specularIntensityMap:he,transmission:Dt,transmissionMap:N,thicknessMap:Mt,gradientMap:Z,opaque:S.transparent===!1&&S.blending===yi&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:Et,alphaHash:wt,combine:S.combine,mapUv:Ot&&_(S.map.channel),aoMapUv:P&&_(S.aoMap.channel),lightMapUv:mt&&_(S.lightMap.channel),bumpMapUv:at&&_(S.bumpMap.channel),normalMapUv:lt&&_(S.normalMap.channel),displacementMapUv:ot&&_(S.displacementMap.channel),emissiveMapUv:Tt&&_(S.emissiveMap.channel),metalnessMapUv:ut&&_(S.metalnessMap.channel),roughnessMapUv:A&&_(S.roughnessMap.channel),anisotropyMapUv:yt&&_(S.anisotropyMap.channel),clearcoatMapUv:At&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&_(S.sheenRoughnessMap.channel),specularMapUv:Jt&&_(S.specularMap.channel),specularColorMapUv:Yt&&_(S.specularColorMap.channel),specularIntensityMapUv:he&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:Mt&&_(S.thicknessMap.channel),alphaMapUv:nt&&_(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(lt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!K.attributes.uv&&(Ot||nt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Ot&&S.map.isVideoTexture===!0&&te.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:Tt&&S.emissiveMap.isVideoTexture===!0&&te.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ae,flipSided:S.side===Be,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&S.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function f(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(v(M,S),x(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const M=g[S.type];let R;if(M){const I=_n[M];R=Vf.clone(I.uniforms)}else R=S.uniforms;return R}function D(S,M){let R;for(let I=0,U=h.length;I<U;I++){const H=h[I];if(H.cacheKey===M){R=H,++R.usedTimes;break}}return R===void 0&&(R=new ev(i,M,S,r),h.push(R)),R}function C(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function b(S){c.remove(S)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:D,releaseProgram:C,releaseShaderCache:b,programs:h,dispose:T}}function ov(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function av(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,g,_,m){const f=o(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,_,m){const f=o(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||av),n.length>1&&n.sort(d||Kc),s.length>1&&s.sort(d||Kc)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function lv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Zc,i.set(n,[o])):s>=r.length?(o=new Zc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Lt};break;case"SpotLight":e={position:new L,direction:new L,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function hv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let uv=0;function dv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fv(i){const t=new cv,e=hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new Zt,o=new Zt;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,x=0,y=0,D=0,C=0,b=0;l.sort(dv);for(let S=0,M=l.length;S<M;S++){const R=l[S],I=R.color,U=R.intensity,H=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*U,u+=I.g*U,d+=I.b*U;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],U);b++}else if(R.isDirectionalLight){const q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const et=R.shadow,$=e.get(R);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=R.shadow.matrix,v++}n.directional[p]=q,p++}else if(R.isSpotLight){const q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(I).multiplyScalar(U),q.distance=H,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[_]=q;const et=R.shadow;if(R.map&&(n.spotLightMap[D]=R.map,D++,et.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[_]=et.matrix,R.castShadow){const $=e.get(R);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=K,y++}_++}else if(R.isRectAreaLight){const q=t.get(R);q.color.copy(I).multiplyScalar(U),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=q,m++}else if(R.isPointLight){const q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const et=R.shadow,$=e.get(R);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,$.shadowCameraNear=et.camera.near,$.shadowCameraFar=et.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=R.shadow.matrix,x++}n.point[g]=q,g++}else if(R.isHemisphereLight){const q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(U),q.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[f]=q,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==f||T.numDirectionalShadows!==v||T.numPointShadows!==x||T.numSpotShadows!==y||T.numSpotMaps!==D||T.numLightProbes!==b)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+D-C,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=b,T.directionalLength=p,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=f,T.numDirectionalShadows=v,T.numPointShadows=x,T.numSpotShadows=y,T.numSpotMaps=D,T.numLightProbes=b,n.version=uv++)}function c(l,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){const x=l[f];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Jc(i){const t=new fv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function pv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Jc(i),t.set(s,[a])):r>=o.length?(a=new Jc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class mv extends us{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gv extends us{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
}`;function _v(i,t,e){let n=new ml;const s=new gt,r=new gt,o=new ne,a=new mv({depthPacking:uf}),c=new gv,l={},h=e.maxTextureSize,u={[si]:Be,[Be]:si,[Ae]:Ae},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:vv,fragmentShader:xv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ll;let f=this.type;this.render=function(C,b,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Fn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=f!==In&&this.type===In,H=f===In&&this.type!==In;for(let K=0,q=C.length;K<q;K++){const et=C[K],$=et.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const O=$.getFrameExtents();if(s.multiply(O),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,$.mapSize.y=r.y)),$.map===null||U===!0||H===!0){const ct=this.type!==In?{minFilter:Je,magFilter:Je}:{};$.map!==null&&$.map.dispose(),$.map=new Ye(s.x,s.y,ct),$.map.texture.name=et.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const Y=$.getViewportCount();for(let ct=0;ct<Y;ct++){const vt=$.getViewport(ct);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),I.viewport(o),$.updateMatrices(et,ct),n=$.getFrustum(),y(b,T,$.camera,et,this.type)}$.isPointLightShadow!==!0&&this.type===In&&v($,T),$.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,R)};function v(C,b){const T=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ye(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(b,null,T,d,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(b,null,T,p,_,null)}function x(C,b,T,S){let M=null;const R=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)M=R;else if(M=T.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const I=M.uuid,U=b.uuid;let H=l[I];H===void 0&&(H={},l[I]=H);let K=H[U];K===void 0&&(K=M.clone(),H[U]=K,b.addEventListener("dispose",D)),M=K}if(M.visible=b.visible,M.wireframe=b.wireframe,S===In?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:u[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=i.properties.get(M);I.light=T}return M}function y(C,b,T,S,M){if(C.visible===!1)return;if(C.layers.test(b.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===In)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);const U=t.update(C),H=C.material;if(Array.isArray(H)){const K=U.groups;for(let q=0,et=K.length;q<et;q++){const $=K[q],O=H[$.materialIndex];if(O&&O.visible){const Y=x(C,O,S,M);C.onBeforeShadow(i,C,b,T,U,Y,$),i.renderBufferDirect(T,null,U,Y,C,$),C.onAfterShadow(i,C,b,T,U,Y,$)}}}else if(H.visible){const K=x(C,H,S,M);C.onBeforeShadow(i,C,b,T,U,K,null),i.renderBufferDirect(T,null,U,K,C,null),C.onAfterShadow(i,C,b,T,U,K,null)}}const I=C.children;for(let U=0,H=I.length;U<H;U++)y(I[U],b,T,S,M)}function D(C){C.target.removeEventListener("dispose",D);for(const T in l){const S=l[T],M=C.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const yv={[ma]:$r,[ga]:_a,[va]:ya,[Ki]:xa,[$r]:ma,[_a]:ga,[ya]:va,[xa]:Ki};function Mv(i,t){function e(){let N=!1;const Mt=new ne;let Z=null;const nt=new ne(0,0,0,0);return{setMask:function(Et){Z!==Et&&!N&&(i.colorMask(Et,Et,Et,Et),Z=Et)},setLocked:function(Et){N=Et},setClear:function(Et,wt,Wt,ye,De){De===!0&&(Et*=ye,wt*=ye,Wt*=ye),Mt.set(Et,wt,Wt,ye),nt.equals(Mt)===!1&&(i.clearColor(Et,wt,Wt,ye),nt.copy(Mt))},reset:function(){N=!1,Z=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,Mt=!1,Z=null,nt=null,Et=null;return{setReversed:function(wt){if(Mt!==wt){const Wt=t.get("EXT_clip_control");Mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const ye=Et;Et=null,this.setClear(ye)}Mt=wt},getReversed:function(){return Mt},setTest:function(wt){wt?rt(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(wt){Z!==wt&&!N&&(i.depthMask(wt),Z=wt)},setFunc:function(wt){if(Mt&&(wt=yv[wt]),nt!==wt){switch(wt){case ma:i.depthFunc(i.NEVER);break;case $r:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=wt}},setLocked:function(wt){N=wt},setClear:function(wt){Et!==wt&&(Mt&&(wt=1-wt),i.clearDepth(wt),Et=wt)},reset:function(){N=!1,Z=null,nt=null,Et=null,Mt=!1}}}function s(){let N=!1,Mt=null,Z=null,nt=null,Et=null,wt=null,Wt=null,ye=null,De=null;return{setTest:function(oe){N||(oe?rt(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(oe){Mt!==oe&&!N&&(i.stencilMask(oe),Mt=oe)},setFunc:function(oe,on,En){(Z!==oe||nt!==on||Et!==En)&&(i.stencilFunc(oe,on,En),Z=oe,nt=on,Et=En)},setOp:function(oe,on,En){(wt!==oe||Wt!==on||ye!==En)&&(i.stencilOp(oe,on,En),wt=oe,Wt=on,ye=En)},setLocked:function(oe){N=oe},setClear:function(oe){De!==oe&&(i.clearStencil(oe),De=oe)},reset:function(){N=!1,Mt=null,Z=null,nt=null,Et=null,wt=null,Wt=null,ye=null,De=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,x=null,y=null,D=null,C=null,b=new Lt(0,0,0),T=0,S=!1,M=null,R=null,I=null,U=null,H=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,et=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec($)[1]),q=et>=1):$.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=et>=2);let O=null,Y={};const ct=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),St=new ne().fromArray(ct),G=new ne().fromArray(vt);function Q(N,Mt,Z,nt){const Et=new Uint8Array(4),wt=i.createTexture();i.bindTexture(N,wt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Z;Wt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(Mt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return wt}const ht={};ht[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Ki),at(!1),lt(sc),rt(i.CULL_FACE),P(Fn);function rt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function pt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ct(N,Mt){return u[N]!==Mt?(i.bindFramebuffer(N,Mt),u[N]=Mt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Mt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Ft(N,Mt){let Z=p,nt=!1;if(N){Z=d.get(Mt),Z===void 0&&(Z=[],d.set(Mt,Z));const Et=N.textures;if(Z.length!==Et.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Wt=Et.length;wt<Wt;wt++)Z[wt]=i.COLOR_ATTACHMENT0+wt;Z.length=Et.length,nt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,nt=!0);nt&&i.drawBuffers(Z)}function Ot(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Bt={[fi]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[Fd]:i.FUNC_REVERSE_SUBTRACT};Bt[Od]=i.MIN,Bt[kd]=i.MAX;const B={[Bd]:i.ZERO,[Hd]:i.ONE,[Vd]:i.SRC_COLOR,[fa]:i.SRC_ALPHA,[$d]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[jd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[Zd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,Mt,Z,nt,Et,wt,Wt,ye,De,oe){if(N===Fn){_===!0&&(pt(i.BLEND),_=!1);return}if(_===!1&&(rt(i.BLEND),_=!0),N!==Nd){if(N!==m||oe!==S){if((f!==fi||y!==fi)&&(i.blendEquation(i.FUNC_ADD),f=fi,y=fi),oe)switch(N){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,x=null,D=null,C=null,b.set(0,0,0),T=0,m=N,S=oe}return}Et=Et||Mt,wt=wt||Z,Wt=Wt||nt,(Mt!==f||Et!==y)&&(i.blendEquationSeparate(Bt[Mt],Bt[Et]),f=Mt,y=Et),(Z!==v||nt!==x||wt!==D||Wt!==C)&&(i.blendFuncSeparate(B[Z],B[nt],B[wt],B[Wt]),v=Z,x=nt,D=wt,C=Wt),(ye.equals(b)===!1||De!==T)&&(i.blendColor(ye.r,ye.g,ye.b,De),b.copy(ye),T=De),m=N,S=!1}function mt(N,Mt){N.side===Ae?pt(i.CULL_FACE):rt(i.CULL_FACE);let Z=N.side===Be;Mt&&(Z=!Z),at(Z),N.blending===yi&&N.transparent===!1?P(Fn):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const nt=N.stencilWrite;a.setTest(nt),nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Tt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function lt(N){N!==Id?(rt(i.CULL_FACE),N!==R&&(N===sc?i.cullFace(i.BACK):N===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),R=N}function ot(N){N!==I&&(q&&i.lineWidth(N),I=N)}function Tt(N,Mt,Z){N?(rt(i.POLYGON_OFFSET_FILL),(U!==Mt||H!==Z)&&(i.polygonOffset(Mt,Z),U=Mt,H=Z)):pt(i.POLYGON_OFFSET_FILL)}function ut(N){N?rt(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+K-1),O!==N&&(i.activeTexture(N),O=N)}function w(N,Mt,Z){Z===void 0&&(O===null?Z=i.TEXTURE0+K-1:Z=O);let nt=Y[Z];nt===void 0&&(nt={type:void 0,texture:void 0},Y[Z]=nt),(nt.type!==N||nt.texture!==Mt)&&(O!==Z&&(i.activeTexture(Z),O=Z),i.bindTexture(N,Mt||ht[N]),nt.type=N,nt.texture=Mt)}function k(){const N=Y[O];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Vt(N){St.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),St.copy(N))}function Pt(N){G.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),G.copy(N))}function Jt(N,Mt){let Z=l.get(Mt);Z===void 0&&(Z=new WeakMap,l.set(Mt,Z));let nt=Z.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(Mt,N.name),Z.set(N,nt))}function Yt(N,Mt){const nt=l.get(Mt).get(N);c.get(Mt)!==nt&&(i.uniformBlockBinding(Mt,nt,N.__bindingPointIndex),c.set(Mt,nt))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,Y={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,x=null,y=null,D=null,C=null,b=new Lt(0,0,0),T=0,S=!1,M=null,R=null,I=null,U=null,H=null,St.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:pt,bindFramebuffer:Ct,drawBuffers:Ft,useProgram:Ot,setBlending:P,setMaterial:mt,setFlipSided:at,setCullFace:lt,setLineWidth:ot,setPolygonOffset:Tt,setScissorTest:ut,activeTexture:A,bindTexture:w,unbindTexture:k,compressedTexImage2D:tt,compressedTexImage3D:it,texImage2D:Rt,texImage3D:kt,updateUBOMapping:Jt,uniformBlockBinding:Yt,texStorage2D:Qt,texStorage3D:dt,texSubImage2D:J,texSubImage3D:Dt,compressedTexSubImage2D:yt,compressedTexSubImage3D:At,scissor:Vt,viewport:Pt,reset:he}}function Qc(i,t,e,n){const s=Sv(n);switch(e){case Wh:return i*t;case qh:return i*t;case Yh:return i*t*2;case ro:return i*t/s.components*s.byteLength;case dl:return i*t/s.components*s.byteLength;case $h:return i*t*2/s.components*s.byteLength;case fl:return i*t*2/s.components*s.byteLength;case Xh:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case zr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case wa:case Ea:return Math.max(i,8)*Math.max(t,8)/2;case Aa:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Br:case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jh:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ya:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sv(i){switch(i){case kn:case Hh:return{byteLength:1,components:1};case Hs:case Vh:case wn:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Mi:case cl:case pn:return{byteLength:4,components:1};case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function wv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return p?new OffscreenCanvas(A,w):Zr("canvas")}function _(A,w,k){let tt=1;const it=ut(A);if((it.width>k||it.height>k)&&(tt=k/Math.max(it.width,it.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const J=Math.floor(tt*it.width),Dt=Math.floor(tt*it.height);u===void 0&&(u=g(J,Dt));const yt=w?g(J,Dt):u;return yt.width=J,yt.height=Dt,yt.getContext("2d").drawImage(A,0,0,J,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+Dt+")."),yt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,w,k,tt,it=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=w;if(w===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),w===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),w===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),w===i.RGBA){const Dt=it?oo:te.getTransfer(tt);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=Dt===le?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(A,w){let k;return A?w===null||w===Mi||w===Qi?k=i.DEPTH24_STENCIL8:w===pn?k=i.DEPTH32F_STENCIL8:w===Hs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Mi||w===Qi?k=i.DEPTH_COMPONENT24:w===pn?k=i.DEPTH_COMPONENT32F:w===Hs&&(k=i.DEPTH_COMPONENT16),k}function D(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Je&&A.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function C(A){const w=A.target;w.removeEventListener("dispose",C),T(w),w.isVideoTexture&&h.delete(w)}function b(A){const w=A.target;w.removeEventListener("dispose",b),M(w)}function T(A){const w=n.get(A);if(w.__webglInit===void 0)return;const k=A.source,tt=d.get(k);if(tt){const it=tt[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(A),Object.keys(tt).length===0&&d.delete(k)}n.remove(A)}function S(A){const w=n.get(A);i.deleteTexture(w.__webglTexture);const k=A.source,tt=d.get(k);delete tt[w.__cacheKey],o.memory.textures--}function M(A){const w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let it=0;it<w.__webglFramebuffer[tt].length;it++)i.deleteFramebuffer(w.__webglFramebuffer[tt][it]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const k=A.textures;for(let tt=0,it=k.length;tt<it;tt++){const J=n.get(k[tt]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(k[tt])}n.remove(A)}let R=0;function I(){R=0}function U(){const A=R;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function H(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function K(A,w){const k=n.get(A);if(A.isVideoTexture&&ot(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){const tt=A.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,A,w);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function q(A,w){const k=n.get(A);if(A.version>0&&k.__version!==A.version){G(k,A,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function et(A,w){const k=n.get(A);if(A.version>0&&k.__version!==A.version){G(k,A,w);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function $(A,w){const k=n.get(A);if(A.version>0&&k.__version!==A.version){Q(k,A,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}const O={[Bs]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},Y={[Je]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},ct={[ff]:i.NEVER,[_f]:i.ALWAYS,[pf]:i.LESS,[Zh]:i.LEQUAL,[mf]:i.EQUAL,[xf]:i.GEQUAL,[gf]:i.GREATER,[vf]:i.NOTEQUAL};function vt(A,w){if(w.type===pn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===vo||w.magFilter===tr||w.magFilter===Qn||w.minFilter===fn||w.minFilter===vo||w.minFilter===tr||w.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,O[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,O[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,O[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Y[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Y[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ct[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Je||w.minFilter!==tr&&w.minFilter!==Qn||w.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function St(A,w){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",C));const tt=w.source;let it=d.get(tt);it===void 0&&(it={},d.set(tt,it));const J=H(w);if(J!==A.__cacheKey){it[J]===void 0&&(it[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),it[J].usedTimes++;const Dt=it[A.__cacheKey];Dt!==void 0&&(it[A.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(w)),A.__cacheKey=J,A.__webglTexture=it[J].texture}return k}function G(A,w,k){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);const it=St(A,w),J=w.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+k);const Dt=n.get(J);if(J.version!==Dt.__version||it===!0){e.activeTexture(i.TEXTURE0+k);const yt=te.getPrimaries(te.workingColorSpace),At=w.colorSpace===Kn?null:te.getPrimaries(w.colorSpace),Qt=w.colorSpace===Kn||yt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let dt=_(w.image,!1,s.maxTextureSize);dt=Tt(w,dt);const Rt=r.convert(w.format,w.colorSpace),kt=r.convert(w.type);let Vt=x(w.internalFormat,Rt,kt,w.colorSpace,w.isVideoTexture);vt(tt,w);let Pt;const Jt=w.mipmaps,Yt=w.isVideoTexture!==!0,he=Dt.__version===void 0||it===!0,N=J.dataReady,Mt=D(w,dt);if(w.isDepthTexture)Vt=y(w.format===ts,w.type),he&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Vt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,dt.width,dt.height,0,Rt,kt,null));else if(w.isDataTexture)if(Jt.length>0){Yt&&he&&e.texStorage2D(i.TEXTURE_2D,Mt,Vt,Jt[0].width,Jt[0].height);for(let Z=0,nt=Jt.length;Z<nt;Z++)Pt=Jt[Z],Yt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,Rt,kt,Pt.data):e.texImage2D(i.TEXTURE_2D,Z,Vt,Pt.width,Pt.height,0,Rt,kt,Pt.data);w.generateMipmaps=!1}else Yt?(he&&e.texStorage2D(i.TEXTURE_2D,Mt,Vt,dt.width,dt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Rt,kt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,dt.width,dt.height,0,Rt,kt,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Yt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Vt,Jt[0].width,Jt[0].height,dt.depth);for(let Z=0,nt=Jt.length;Z<nt;Z++)if(Pt=Jt[Z],w.format!==mn)if(Rt!==null)if(Yt){if(N)if(w.layerUpdates.size>0){const Et=Qc(Pt.width,Pt.height,w.format,w.type);for(const wt of w.layerUpdates){const Wt=Pt.data.subarray(wt*Et/Pt.data.BYTES_PER_ELEMENT,(wt+1)*Et/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,wt,Pt.width,Pt.height,1,Rt,Wt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Pt.width,Pt.height,dt.depth,Rt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Vt,Pt.width,Pt.height,dt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Pt.width,Pt.height,dt.depth,Rt,kt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Vt,Pt.width,Pt.height,dt.depth,0,Rt,kt,Pt.data)}else{Yt&&he&&e.texStorage2D(i.TEXTURE_2D,Mt,Vt,Jt[0].width,Jt[0].height);for(let Z=0,nt=Jt.length;Z<nt;Z++)Pt=Jt[Z],w.format!==mn?Rt!==null?Yt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,Rt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Vt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Pt.width,Pt.height,Rt,kt,Pt.data):e.texImage2D(i.TEXTURE_2D,Z,Vt,Pt.width,Pt.height,0,Rt,kt,Pt.data)}else if(w.isDataArrayTexture)if(Yt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Vt,dt.width,dt.height,dt.depth),N)if(w.layerUpdates.size>0){const Z=Qc(dt.width,dt.height,w.format,w.type);for(const nt of w.layerUpdates){const Et=dt.data.subarray(nt*Z/dt.data.BYTES_PER_ELEMENT,(nt+1)*Z/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,dt.width,dt.height,1,Rt,kt,Et)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Rt,kt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,dt.width,dt.height,dt.depth,0,Rt,kt,dt.data);else if(w.isData3DTexture)Yt?(he&&e.texStorage3D(i.TEXTURE_3D,Mt,Vt,dt.width,dt.height,dt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Rt,kt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,dt.width,dt.height,dt.depth,0,Rt,kt,dt.data);else if(w.isFramebufferTexture){if(he)if(Yt)e.texStorage2D(i.TEXTURE_2D,Mt,Vt,dt.width,dt.height);else{let Z=dt.width,nt=dt.height;for(let Et=0;Et<Mt;Et++)e.texImage2D(i.TEXTURE_2D,Et,Vt,Z,nt,0,Rt,kt,null),Z>>=1,nt>>=1}}else if(Jt.length>0){if(Yt&&he){const Z=ut(Jt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Vt,Z.width,Z.height)}for(let Z=0,nt=Jt.length;Z<nt;Z++)Pt=Jt[Z],Yt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Rt,kt,Pt):e.texImage2D(i.TEXTURE_2D,Z,Vt,Rt,kt,Pt);w.generateMipmaps=!1}else if(Yt){if(he){const Z=ut(dt);e.texStorage2D(i.TEXTURE_2D,Mt,Vt,Z.width,Z.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,kt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Rt,kt,dt);m(w)&&f(tt),Dt.__version=J.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Q(A,w,k){if(w.image.length!==6)return;const tt=St(A,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);const J=n.get(it);if(it.version!==J.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);const Dt=te.getPrimaries(te.workingColorSpace),yt=w.colorSpace===Kn?null:te.getPrimaries(w.colorSpace),At=w.colorSpace===Kn||Dt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,dt=w.image[0]&&w.image[0].isDataTexture,Rt=[];for(let nt=0;nt<6;nt++)!Qt&&!dt?Rt[nt]=_(w.image[nt],!0,s.maxCubemapSize):Rt[nt]=dt?w.image[nt].image:w.image[nt],Rt[nt]=Tt(w,Rt[nt]);const kt=Rt[0],Vt=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),Jt=x(w.internalFormat,Vt,Pt,w.colorSpace),Yt=w.isVideoTexture!==!0,he=J.__version===void 0||tt===!0,N=it.dataReady;let Mt=D(w,kt);vt(i.TEXTURE_CUBE_MAP,w);let Z;if(Qt){Yt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Jt,kt.width,kt.height);for(let nt=0;nt<6;nt++){Z=Rt[nt].mipmaps;for(let Et=0;Et<Z.length;Et++){const wt=Z[Et];w.format!==mn?Vt!==null?Yt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,0,0,wt.width,wt.height,Vt,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,Jt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,0,0,wt.width,wt.height,Vt,Pt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,Jt,wt.width,wt.height,0,Vt,Pt,wt.data)}}}else{if(Z=w.mipmaps,Yt&&he){Z.length>0&&Mt++;const nt=ut(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Jt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(dt){Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Rt[nt].width,Rt[nt].height,Vt,Pt,Rt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Jt,Rt[nt].width,Rt[nt].height,0,Vt,Pt,Rt[nt].data);for(let Et=0;Et<Z.length;Et++){const Wt=Z[Et].image[nt].image;Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,0,0,Wt.width,Wt.height,Vt,Pt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,Jt,Wt.width,Wt.height,0,Vt,Pt,Wt.data)}}else{Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Vt,Pt,Rt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Jt,Vt,Pt,Rt[nt]);for(let Et=0;Et<Z.length;Et++){const wt=Z[Et];Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,0,0,Vt,Pt,wt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,Jt,Vt,Pt,wt.image[nt])}}}m(w)&&f(i.TEXTURE_CUBE_MAP),J.__version=it.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function ht(A,w,k,tt,it,J){const Dt=r.convert(k.format,k.colorSpace),yt=r.convert(k.type),At=x(k.internalFormat,Dt,yt,k.colorSpace),Qt=n.get(w),dt=n.get(k);if(dt.__renderTarget=w,!Qt.__hasExternalTextures){const Rt=Math.max(1,w.width>>J),kt=Math.max(1,w.height>>J);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,J,At,Rt,kt,w.depth,0,Dt,yt,null):e.texImage2D(it,J,At,Rt,kt,0,Dt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),lt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,it,dt.__webglTexture,0,at(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,it,dt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(A,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){const tt=w.depthTexture,it=tt&&tt.isDepthTexture?tt.type:null,J=y(w.stencilBuffer,it),Dt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=at(w);lt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,J,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,A)}else{const tt=w.textures;for(let it=0;it<tt.length;it++){const J=tt[it],Dt=r.convert(J.format,J.colorSpace),yt=r.convert(J.type),At=x(J.internalFormat,Dt,yt,J.colorSpace),Qt=at(w);k&&lt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,At,w.width,w.height):lt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,At,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,At,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(w.depthTexture);tt.__renderTarget=w,(!tt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),K(w.depthTexture,0);const it=tt.__webglTexture,J=at(w);if(w.depthTexture.format===qi)lt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(w.depthTexture.format===ts)lt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ct(A){const w=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const tt=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){const it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",it)};tt.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=tt}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");pt(w.__webglFramebuffer,A)}else if(k){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),rt(w.__webglDepthbuffer[tt],A,!1);else{const it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),rt(w.__webglDepthbuffer,A,!1);else{const tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(A,w,k){const tt=n.get(A);w!==void 0&&ht(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ct(A)}function Ot(A){const w=A.texture,k=n.get(A),tt=n.get(w);A.addEventListener("dispose",b);const it=A.textures,J=A.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,o.memory.textures++),J){k.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[yt]=[];for(let At=0;At<w.mipmaps.length;At++)k.__webglFramebuffer[yt][At]=i.createFramebuffer()}else k.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let yt=0;yt<w.mipmaps.length;yt++)k.__webglFramebuffer[yt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let yt=0,At=it.length;yt<At;yt++){const Qt=n.get(it[yt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&lt(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let yt=0;yt<it.length;yt++){const At=it[yt];k.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[yt]);const Qt=r.convert(At.format,At.colorSpace),dt=r.convert(At.type),Rt=x(At.internalFormat,Qt,dt,At.colorSpace,A.isXRRenderTarget===!0),kt=at(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Rt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,k.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),vt(i.TEXTURE_CUBE_MAP,w);for(let yt=0;yt<6;yt++)if(w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)ht(k.__webglFramebuffer[yt][At],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,At);else ht(k.__webglFramebuffer[yt],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(w)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let yt=0,At=it.length;yt<At;yt++){const Qt=it[yt],dt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),vt(i.TEXTURE_2D,Qt),ht(k.__webglFramebuffer,A,Qt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(Qt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(yt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,tt.__webglTexture),vt(yt,w),w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)ht(k.__webglFramebuffer[At],A,w,i.COLOR_ATTACHMENT0,yt,At);else ht(k.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,yt,0);m(w)&&f(yt),e.unbindTexture()}A.depthBuffer&&Ct(A)}function Bt(A){const w=A.textures;for(let k=0,tt=w.length;k<tt;k++){const it=w[k];if(m(it)){const J=v(A),Dt=n.get(it).__webglTexture;e.bindTexture(J,Dt),f(J),e.unbindTexture()}}}const B=[],P=[];function mt(A){if(A.samples>0){if(lt(A)===!1){const w=A.textures,k=A.width,tt=A.height;let it=i.COLOR_BUFFER_BIT;const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(A),yt=w.length>1;if(yt)for(let At=0;At<w.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let At=0;At<w.length;At++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[At]);const Qt=n.get(w[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,it,i.NEAREST),c===!0&&(B.length=0,P.length=0,B.push(i.COLOR_ATTACHMENT0+At),A.depthBuffer&&A.resolveDepthBuffer===!1&&(B.push(J),P.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,B))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let At=0;At<w.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[At]);const Qt=n.get(w[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function at(A){return Math.min(s.maxSamples,A.samples)}function lt(A){const w=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ot(A){const w=o.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function Tt(A,w){const k=A.colorSpace,tt=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==os&&k!==Kn&&(te.getTransfer(k)===le?(tt!==mn||it!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function ut(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=et,this.setTextureCube=$,this.rebindTextures=Ft,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=lt}function bv(i,t){function e(n,s=Kn){let r;const o=te.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.BYTE;if(n===Vh)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===mn)return i.RGBA;if(n===qh)return i.LUMINANCE;if(n===Yh)return i.LUMINANCE_ALPHA;if(n===qi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===ro)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===$h)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===zr||n===Fr||n===Or||n===kr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===ba||n===Ea||n===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Aa||n===Ca)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===Da||n===La||n===Ia||n===Ua||n===Na||n===za||n===Fa||n===Oa||n===ka||n===Ba||n===Ha||n===Va||n===Ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ka)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ba)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===Wa||n===Xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Br)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jh||n===qa||n===Ya||n===$a)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Ev extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class qe extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tv={type:"move"};class qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`;class Rv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:Av,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pv extends as{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const _=new Rv,m=e.getContextAttributes();let f=null,v=null;const x=[],y=[],D=new gt;let C=null;const b=new Xe;b.viewport=new ne;const T=new Xe;T.viewport=new ne;const S=[b,T],M=new Ev;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=x[G];return Q===void 0&&(Q=new qo,x[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=x[G];return Q===void 0&&(Q=new qo,x[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=x[G];return Q===void 0&&(Q=new qo,x[G]=Q),Q.getHandSpace()};function U(G){const Q=y.indexOf(G.inputSource);if(Q===-1)return;const ht=x[Q];ht!==void 0&&(ht.update(G.inputSource,G.frame,l||o),ht.dispatchEvent({type:G.type,data:G.inputSource}))}function H(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let G=0;G<x.length;G++){const Q=y[G];Q!==null&&(y[G]=null,x[G].disconnect(Q))}R=null,I=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,v=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ye(p.framebufferWidth,p.framebufferHeight,{format:mn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,ht=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?ts:qi,ht=m.stencil?Qi:Mi);const pt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ye(d.textureWidth,d.textureHeight,{format:mn,type:kn,depthTexture:new vl(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(G){for(let Q=0;Q<G.removed.length;Q++){const ht=G.removed[Q],rt=y.indexOf(ht);rt>=0&&(y[rt]=null,x[rt].disconnect(ht))}for(let Q=0;Q<G.added.length;Q++){const ht=G.added[Q];let rt=y.indexOf(ht);if(rt===-1){for(let Ct=0;Ct<x.length;Ct++)if(Ct>=y.length){y.push(ht),rt=Ct;break}else if(y[Ct]===null){y[Ct]=ht,rt=Ct;break}if(rt===-1)break}const pt=x[rt];pt&&pt.connect(ht)}}const q=new L,et=new L;function $(G,Q,ht){q.setFromMatrixPosition(Q.matrixWorld),et.setFromMatrixPosition(ht.matrixWorld);const rt=q.distanceTo(et),pt=Q.projectionMatrix.elements,Ct=ht.projectionMatrix.elements,Ft=pt[14]/(pt[10]-1),Ot=pt[14]/(pt[10]+1),Bt=(pt[9]+1)/pt[5],B=(pt[9]-1)/pt[5],P=(pt[8]-1)/pt[0],mt=(Ct[8]+1)/Ct[0],at=Ft*P,lt=Ft*mt,ot=rt/(-P+mt),Tt=ot*-P;if(Q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Tt),G.translateZ(ot),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),pt[10]===-1)G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ut=Ft+ot,A=Ot+ot,w=at-Tt,k=lt+(rt-Tt),tt=Bt*Ot/A*ut,it=B*Ot/A*ut;G.projectionMatrix.makePerspective(w,k,tt,it,ut,A),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function O(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Q=G.near,ht=G.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(ht=_.depthFar)),M.near=T.near=b.near=Q,M.far=T.far=b.far=ht,(R!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,I=M.far),b.layers.mask=G.layers.mask|2,T.layers.mask=G.layers.mask|4,M.layers.mask=b.layers.mask|T.layers.mask;const rt=G.parent,pt=M.cameras;O(M,rt);for(let Ct=0;Ct<pt.length;Ct++)O(pt[Ct],rt);pt.length===2?$(M,b,T):M.projectionMatrix.copy(b.projectionMatrix),Y(G,M,rt)};function Y(G,Q,ht){ht===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(ht.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ja*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ct=null;function vt(G,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){const ht=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let rt=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let Ct=0;Ct<ht.length;Ct++){const Ft=ht[Ct];let Ot=null;if(p!==null)Ot=p.getViewport(Ft);else{const B=u.getViewSubImage(d,Ft);Ot=B.viewport,Ct===0&&(t.setRenderTargetTextures(v,B.colorTexture,d.ignoreDepthValues?void 0:B.depthStencilTexture),t.setRenderTarget(v))}let Bt=S[Ct];Bt===void 0&&(Bt=new Xe,Bt.layers.enable(Ct),Bt.viewport=new ne,S[Ct]=Bt),Bt.matrix.fromArray(Ft.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Ft.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Ct===0&&(M.matrix.copy(Bt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push(Bt)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){const Ct=u.getDepthInformation(ht[0]);Ct&&Ct.isValid&&Ct.texture&&_.init(t,Ct,s.renderState)}}for(let ht=0;ht<x.length;ht++){const rt=y[ht],pt=x[ht];rt!==null&&pt!==void 0&&pt.update(rt,Q,l||o)}ct&&ct(G,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const St=new cu;St.setAnimationLoop(vt),this.setAnimationLoop=function(G){ct=G},this.dispose=function(){}}}const ui=new rn,Dv=new Zt;function Lv(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ou(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,x,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,v,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Be&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Be&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=t.get(f),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,ui.copy(y),ui.x*=-1,ui.y*=-1,ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),m.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(ui)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Be&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const y=x.program;n.uniformBlockBinding(v,y)}function l(v,x){let y=s[v.id];y===void 0&&(g(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",m));const D=x.program;n.updateUBOMapping(v,D);const C=t.render.frame;r[v.id]!==C&&(d(v),r[v.id]=C)}function h(v){const x=u();v.__bindingPointIndex=x;const y=i.createBuffer(),D=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const x=s[v.id],y=v.uniforms,D=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let C=0,b=y.length;C<b;C++){const T=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,M=T.length;S<M;S++){const R=T[S];if(p(R,C,S,D)===!0){const I=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let K=0;K<U.length;K++){const q=U[K],et=_(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,I+H,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,H),H+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,x,y,D){const C=v.value,b=x+"_"+y;if(D[b]===void 0)return typeof C=="number"||typeof C=="boolean"?D[b]=C:D[b]=C.clone(),!0;{const T=D[b];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return D[b]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function g(v){const x=v.uniforms;let y=0;const D=16;for(let b=0,T=x.length;b<T;b++){const S=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,R=S.length;M<R;M++){const I=S[M],U=Array.isArray(I.value)?I.value:[I.value];for(let H=0,K=U.length;H<K;H++){const q=U[H],et=_(q),$=y%D,O=$%et.boundary,Y=$+O;y+=O,Y!==0&&D-Y<et.storage&&(y+=D-Y),I.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=et.storage}}}const C=y%D;return C>0&&(y+=D-C),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}class Uv{constructor(t={}){const{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const v=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=ni,this.toneMappingExposure=1;const y=this;let D=!1,C=0,b=0,T=null,S=-1,M=null;const R=new ne,I=new ne;let U=null;const H=new Lt(0);let K=0,q=e.width,et=e.height,$=1,O=null,Y=null;const ct=new ne(0,0,q,et),vt=new ne(0,0,q,et);let St=!1;const G=new ml;let Q=!1,ht=!1;const rt=new Zt,pt=new Zt,Ct=new L,Ft=new ne,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function B(){return T===null?$:1}let P=n;function mt(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${al}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",wt,!1),P===null){const z="webgl2";if(P=mt(z,E),P===null)throw mt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let at,lt,ot,Tt,ut,A,w,k,tt,it,J,Dt,yt,At,Qt,dt,Rt,kt,Vt,Pt,Jt,Yt,he,N;function Mt(){at=new km(P),at.init(),Yt=new bv(P,at),lt=new Im(P,at,t,Yt),ot=new Mv(P,at),lt.reverseDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),Tt=new Vm(P),ut=new ov,A=new wv(P,at,ot,ut,lt,Yt,Tt),w=new Nm(y),k=new Om(y),tt=new jf(P),he=new Dm(P,tt),it=new Bm(P,tt,Tt,he),J=new Wm(P,it,tt,Tt),Vt=new Gm(P,lt,A),dt=new Um(ut),Dt=new rv(y,w,k,at,lt,he,dt),yt=new Lv(y,ut),At=new lv,Qt=new pv(at),kt=new Pm(y,w,k,ot,J,p,c),Rt=new _v(y,J,lt),N=new Iv(P,Tt,lt,ot),Pt=new Lm(P,at,Tt),Jt=new Hm(P,at,Tt),Tt.programs=Dt.programs,y.capabilities=lt,y.extensions=at,y.properties=ut,y.renderLists=At,y.shadowMap=Rt,y.state=ot,y.info=Tt}Mt();const Z=new Pv(y,P);this.xr=Z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E!==void 0&&($=E,this.setSize(q,et,!1))},this.getSize=function(E){return E.set(q,et)},this.setSize=function(E,z,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,et=z,e.width=Math.floor(E*$),e.height=Math.floor(z*$),W===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(q*$,et*$).floor()},this.setDrawingBufferSize=function(E,z,W){q=E,et=z,$=W,e.width=Math.floor(E*W),e.height=Math.floor(z*W),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(ct)},this.setViewport=function(E,z,W,X){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,z,W,X),ot.viewport(R.copy(ct).multiplyScalar($).round())},this.getScissor=function(E){return E.copy(vt)},this.setScissor=function(E,z,W,X){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,z,W,X),ot.scissor(I.copy(vt).multiplyScalar($).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(E){ot.setScissorTest(St=E)},this.setOpaqueSort=function(E){O=E},this.setTransparentSort=function(E){Y=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(E=!0,z=!0,W=!0){let X=0;if(E){let F=!1;if(T!==null){const ft=T.texture.format;F=ft===pl||ft===fl||ft===dl}if(F){const ft=T.texture.type,bt=ft===kn||ft===Mi||ft===Hs||ft===Qi||ft===hl||ft===ul,It=kt.getClearColor(),Ut=kt.getClearAlpha(),Gt=It.r,Xt=It.g,Nt=It.b;bt?(g[0]=Gt,g[1]=Xt,g[2]=Nt,g[3]=Ut,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Gt,_[1]=Xt,_[2]=Nt,_[3]=Ut,P.clearBufferiv(P.COLOR,0,_))}else X|=P.COLOR_BUFFER_BIT}z&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),At.dispose(),Qt.dispose(),ut.dispose(),w.dispose(),k.dispose(),J.dispose(),he.dispose(),N.dispose(),Dt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",zl),Z.removeEventListener("sessionend",Fl),ri.stop()};function nt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=Tt.autoReset,z=Rt.enabled,W=Rt.autoUpdate,X=Rt.needsUpdate,F=Rt.type;Mt(),Tt.autoReset=E,Rt.enabled=z,Rt.autoUpdate=W,Rt.needsUpdate=X,Rt.type=F}function wt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Wt(E){const z=E.target;z.removeEventListener("dispose",Wt),ye(z)}function ye(E){De(E),ut.remove(E)}function De(E){const z=ut.get(E).programs;z!==void 0&&(z.forEach(function(W){Dt.releaseProgram(W)}),E.isShaderMaterial&&Dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,W,X,F,ft){z===null&&(z=Ot);const bt=F.isMesh&&F.matrixWorld.determinant()<0,It=rd(E,z,W,X,F);ot.setMaterial(X,bt);let Ut=W.index,Gt=1;if(X.wireframe===!0){if(Ut=it.getWireframeAttribute(W),Ut===void 0)return;Gt=2}const Xt=W.drawRange,Nt=W.attributes.position;let ee=Xt.start*Gt,ue=(Xt.start+Xt.count)*Gt;ft!==null&&(ee=Math.max(ee,ft.start*Gt),ue=Math.min(ue,(ft.start+ft.count)*Gt)),Ut!==null?(ee=Math.max(ee,0),ue=Math.min(ue,Ut.count)):Nt!=null&&(ee=Math.max(ee,0),ue=Math.min(ue,Nt.count));const pe=ue-ee;if(pe<0||pe===1/0)return;he.setup(F,X,It,W,Ut);let Ve,ie=Pt;if(Ut!==null&&(Ve=tt.get(Ut),ie=Jt,ie.setIndex(Ve)),F.isMesh)X.wireframe===!0?(ot.setLineWidth(X.wireframeLinewidth*B()),ie.setMode(P.LINES)):ie.setMode(P.TRIANGLES);else if(F.isLine){let zt=X.linewidth;zt===void 0&&(zt=1),ot.setLineWidth(zt*B()),F.isLineSegments?ie.setMode(P.LINES):F.isLineLoop?ie.setMode(P.LINE_LOOP):ie.setMode(P.LINE_STRIP)}else F.isPoints?ie.setMode(P.POINTS):F.isSprite&&ie.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ie.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ie.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const zt=F._multiDrawStarts,Tn=F._multiDrawCounts,se=F._multiDrawCount,an=Ut?tt.get(Ut).bytesPerElement:1,bi=ut.get(X).currentProgram.getUniforms();for(let $e=0;$e<se;$e++)bi.setValue(P,"_gl_DrawID",$e),ie.render(zt[$e]/an,Tn[$e])}else if(F.isInstancedMesh)ie.renderInstances(ee,pe,F.count);else if(W.isInstancedBufferGeometry){const zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Tn=Math.min(W.instanceCount,zt);ie.renderInstances(ee,pe,Tn)}else ie.render(ee,pe)};function oe(E,z,W){E.transparent===!0&&E.side===Ae&&E.forceSinglePass===!1?(E.side=Be,E.needsUpdate=!0,Js(E,z,W),E.side=si,E.needsUpdate=!0,Js(E,z,W),E.side=Ae):Js(E,z,W)}this.compile=function(E,z,W=null){W===null&&(W=E),f=Qt.get(W),f.init(z),x.push(f),W.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),E!==W&&E.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const X=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ft=F.material;if(ft)if(Array.isArray(ft))for(let bt=0;bt<ft.length;bt++){const It=ft[bt];oe(It,W,F),X.add(It)}else oe(ft,W,F),X.add(ft)}),x.pop(),f=null,X},this.compileAsync=function(E,z,W=null){const X=this.compile(E,z,W);return new Promise(F=>{function ft(){if(X.forEach(function(bt){ut.get(bt).currentProgram.isReady()&&X.delete(bt)}),X.size===0){F(E);return}setTimeout(ft,10)}at.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let on=null;function En(E){on&&on(E)}function zl(){ri.stop()}function Fl(){ri.start()}const ri=new cu;ri.setAnimationLoop(En),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(E){on=E,Z.setAnimationLoop(E),E===null?ri.stop():ri.start()},Z.addEventListener("sessionstart",zl),Z.addEventListener("sessionend",Fl),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,T),f=Qt.get(E,x.length),f.init(z),x.push(f),pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G.setFromProjectionMatrix(pt),ht=this.localClippingEnabled,Q=dt.init(this.clippingPlanes,ht),m=At.get(E,v.length),m.init(),v.push(m),Z.enabled===!0&&Z.isPresenting===!0){const ft=y.xr.getDepthSensingMesh();ft!==null&&mo(ft,z,-1/0,y.sortObjects)}mo(E,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(O,Y),Bt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Bt&&kt.addToRenderList(m,E),this.info.render.frame++,Q===!0&&dt.beginShadows();const W=f.state.shadowsArray;Rt.render(W,E,z),Q===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,F=m.transmissive;if(f.setupLights(),z.isArrayCamera){const ft=z.cameras;if(F.length>0)for(let bt=0,It=ft.length;bt<It;bt++){const Ut=ft[bt];kl(X,F,E,Ut)}Bt&&kt.render(E);for(let bt=0,It=ft.length;bt<It;bt++){const Ut=ft[bt];Ol(m,E,Ut,Ut.viewport)}}else F.length>0&&kl(X,F,E,z),Bt&&kt.render(E),Ol(m,E,z);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(y,E,z),he.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(f=x[x.length-1],Q===!0&&dt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function mo(E,z,W,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||G.intersectsSprite(E)){X&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pt);const bt=J.update(E),It=E.material;It.visible&&m.push(E,bt,It,W,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||G.intersectsObject(E))){const bt=J.update(E),It=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ft.copy(bt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(pt)),Array.isArray(It)){const Ut=bt.groups;for(let Gt=0,Xt=Ut.length;Gt<Xt;Gt++){const Nt=Ut[Gt],ee=It[Nt.materialIndex];ee&&ee.visible&&m.push(E,bt,ee,W,Ft.z,Nt)}}else It.visible&&m.push(E,bt,It,W,Ft.z,null)}}const ft=E.children;for(let bt=0,It=ft.length;bt<It;bt++)mo(ft[bt],z,W,X)}function Ol(E,z,W,X){const F=E.opaque,ft=E.transmissive,bt=E.transparent;f.setupLightsView(W),Q===!0&&dt.setGlobalState(y.clippingPlanes,W),X&&ot.viewport(R.copy(X)),F.length>0&&Zs(F,z,W),ft.length>0&&Zs(ft,z,W),bt.length>0&&Zs(bt,z,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function kl(E,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new Ye(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?wn:kn,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const ft=f.state.transmissionRenderTarget[X.id],bt=X.viewport||R;ft.setSize(bt.z,bt.w);const It=y.getRenderTarget();y.setRenderTarget(ft),y.getClearColor(H),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),Bt&&kt.render(W);const Ut=y.toneMapping;y.toneMapping=ni;const Gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Q===!0&&dt.setGlobalState(y.clippingPlanes,X),Zs(E,W,X),A.updateMultisampleRenderTarget(ft),A.updateRenderTargetMipmap(ft),at.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Nt=0,ee=z.length;Nt<ee;Nt++){const ue=z[Nt],pe=ue.object,Ve=ue.geometry,ie=ue.material,zt=ue.group;if(ie.side===Ae&&pe.layers.test(X.layers)){const Tn=ie.side;ie.side=Be,ie.needsUpdate=!0,Bl(pe,W,X,Ve,ie,zt),ie.side=Tn,ie.needsUpdate=!0,Xt=!0}}Xt===!0&&(A.updateMultisampleRenderTarget(ft),A.updateRenderTargetMipmap(ft))}y.setRenderTarget(It),y.setClearColor(H,K),Gt!==void 0&&(X.viewport=Gt),y.toneMapping=Ut}function Zs(E,z,W){const X=z.isScene===!0?z.overrideMaterial:null;for(let F=0,ft=E.length;F<ft;F++){const bt=E[F],It=bt.object,Ut=bt.geometry,Gt=X===null?bt.material:X,Xt=bt.group;It.layers.test(W.layers)&&Bl(It,z,W,Ut,Gt,Xt)}}function Bl(E,z,W,X,F,ft){E.onBeforeRender(y,z,W,X,F,ft),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(y,z,W,X,E,ft),F.transparent===!0&&F.side===Ae&&F.forceSinglePass===!1?(F.side=Be,F.needsUpdate=!0,y.renderBufferDirect(W,z,X,F,E,ft),F.side=si,F.needsUpdate=!0,y.renderBufferDirect(W,z,X,F,E,ft),F.side=Ae):y.renderBufferDirect(W,z,X,F,E,ft),E.onAfterRender(y,z,W,X,F,ft)}function Js(E,z,W){z.isScene!==!0&&(z=Ot);const X=ut.get(E),F=f.state.lights,ft=f.state.shadowsArray,bt=F.state.version,It=Dt.getParameters(E,F.state,ft,z,W),Ut=Dt.getProgramCacheKey(It);let Gt=X.programs;X.environment=E.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(E.isMeshStandardMaterial?k:w).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",Wt),Gt=new Map,X.programs=Gt);let Xt=Gt.get(Ut);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===bt)return Vl(E,It),Xt}else It.uniforms=Dt.getUniforms(E),E.onBeforeCompile(It,y),Xt=Dt.acquireProgram(It,Ut),Gt.set(Ut,Xt),X.uniforms=It.uniforms;const Nt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=dt.uniform),Vl(E,It),X.needsLights=ad(E),X.lightsStateVersion=bt,X.needsLights&&(Nt.ambientLightColor.value=F.state.ambient,Nt.lightProbe.value=F.state.probe,Nt.directionalLights.value=F.state.directional,Nt.directionalLightShadows.value=F.state.directionalShadow,Nt.spotLights.value=F.state.spot,Nt.spotLightShadows.value=F.state.spotShadow,Nt.rectAreaLights.value=F.state.rectArea,Nt.ltc_1.value=F.state.rectAreaLTC1,Nt.ltc_2.value=F.state.rectAreaLTC2,Nt.pointLights.value=F.state.point,Nt.pointLightShadows.value=F.state.pointShadow,Nt.hemisphereLights.value=F.state.hemi,Nt.directionalShadowMap.value=F.state.directionalShadowMap,Nt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Nt.spotShadowMap.value=F.state.spotShadowMap,Nt.spotLightMatrix.value=F.state.spotLightMatrix,Nt.spotLightMap.value=F.state.spotLightMap,Nt.pointShadowMap.value=F.state.pointShadowMap,Nt.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Xt,X.uniformsList=null,Xt}function Hl(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=Hr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Vl(E,z){const W=ut.get(E);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function rd(E,z,W,X,F){z.isScene!==!0&&(z=Ot),A.resetTextureUnits();const ft=z.fog,bt=X.isMeshStandardMaterial?z.environment:null,It=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:os,Ut=(X.isMeshStandardMaterial?k:w).get(X.envMap||bt),Gt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!W.morphAttributes.position,ee=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color;let pe=ni;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(pe=y.toneMapping);const Ve=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ie=Ve!==void 0?Ve.length:0,zt=ut.get(X),Tn=f.state.lights;if(Q===!0&&(ht===!0||E!==M)){const en=E===M&&X.id===S;dt.setState(X,E,en)}let se=!1;X.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Tn.state.version||zt.outputColorSpace!==It||F.isBatchedMesh&&zt.batching===!1||!F.isBatchedMesh&&zt.batching===!0||F.isBatchedMesh&&zt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&zt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&zt.instancing===!1||!F.isInstancedMesh&&zt.instancing===!0||F.isSkinnedMesh&&zt.skinning===!1||!F.isSkinnedMesh&&zt.skinning===!0||F.isInstancedMesh&&zt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&zt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&zt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&zt.instancingMorph===!1&&F.morphTexture!==null||zt.envMap!==Ut||X.fog===!0&&zt.fog!==ft||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==dt.numPlanes||zt.numIntersection!==dt.numIntersection)||zt.vertexAlphas!==Gt||zt.vertexTangents!==Xt||zt.morphTargets!==Nt||zt.morphNormals!==ee||zt.morphColors!==ue||zt.toneMapping!==pe||zt.morphTargetsCount!==ie)&&(se=!0):(se=!0,zt.__version=X.version);let an=zt.currentProgram;se===!0&&(an=Js(X,z,F));let bi=!1,$e=!1,gs=!1;const me=an.getUniforms(),xn=zt.uniforms;if(ot.useProgram(an.program)&&(bi=!0,$e=!0,gs=!0),X.id!==S&&(S=X.id,$e=!0),bi||M!==E){ot.buffers.depth.getReversed()?(rt.copy(E.projectionMatrix),bf(rt),Ef(rt),me.setValue(P,"projectionMatrix",rt)):me.setValue(P,"projectionMatrix",E.projectionMatrix),me.setValue(P,"viewMatrix",E.matrixWorldInverse);const Hn=me.map.cameraPosition;Hn!==void 0&&Hn.setValue(P,Ct.setFromMatrixPosition(E.matrixWorld)),lt.logarithmicDepthBuffer&&me.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,$e=!0,gs=!0)}if(F.isSkinnedMesh){me.setOptional(P,F,"bindMatrix"),me.setOptional(P,F,"bindMatrixInverse");const en=F.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),me.setValue(P,"boneTexture",en.boneTexture,A))}F.isBatchedMesh&&(me.setOptional(P,F,"batchingTexture"),me.setValue(P,"batchingTexture",F._matricesTexture,A),me.setOptional(P,F,"batchingIdTexture"),me.setValue(P,"batchingIdTexture",F._indirectTexture,A),me.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&me.setValue(P,"batchingColorTexture",F._colorsTexture,A));const vs=W.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&Vt.update(F,W,an),($e||zt.receiveShadow!==F.receiveShadow)&&(zt.receiveShadow=F.receiveShadow,me.setValue(P,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(xn.envMap.value=Ut,xn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(xn.envMapIntensity.value=z.environmentIntensity),$e&&(me.setValue(P,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&od(xn,gs),ft&&X.fog===!0&&yt.refreshFogUniforms(xn,ft),yt.refreshMaterialUniforms(xn,X,$,et,f.state.transmissionRenderTarget[E.id]),Hr.upload(P,Hl(zt),xn,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Hr.upload(P,Hl(zt),xn,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(P,"center",F.center),me.setValue(P,"modelViewMatrix",F.modelViewMatrix),me.setValue(P,"normalMatrix",F.normalMatrix),me.setValue(P,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const en=X.uniformsGroups;for(let Hn=0,Vn=en.length;Hn<Vn;Hn++){const Gl=en[Hn];N.update(Gl,an),N.bind(Gl,an)}}return an}function od(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function ad(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,z,W){ut.get(E.texture).__webglTexture=z,ut.get(E.depthTexture).__webglTexture=W;const X=ut.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){const W=ut.get(E);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,W=0){T=E,C=z,b=W;let X=!0,F=null,ft=!1,bt=!1;if(E){const Ut=ut.get(E);if(Ut.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Ut.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Ut.__hasExternalTextures)A.rebindTextures(E,ut.get(E.texture).__webglTexture,ut.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Nt=E.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&ut.has(Nt)&&(E.width!==Nt.image.width||E.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const Gt=E.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(bt=!0);const Xt=ut.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?F=Xt[z][W]:F=Xt[z],ft=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?F=ut.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?F=Xt[W]:F=Xt,R.copy(E.viewport),I.copy(E.scissor),U=E.scissorTest}else R.copy(ct).multiplyScalar($).floor(),I.copy(vt).multiplyScalar($).floor(),U=St;if(ot.bindFramebuffer(P.FRAMEBUFFER,F)&&X&&ot.drawBuffers(E,F),ot.viewport(R),ot.scissor(I),ot.setScissorTest(U),ft){const Ut=ut.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ut.__webglTexture,W)}else if(bt){const Ut=ut.get(E.texture),Gt=z||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.__webglTexture,W||0,Gt)}S=-1},this.readRenderTargetPixels=function(E,z,W,X,F,ft,bt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(It=It[bt]),It){ot.bindFramebuffer(P.FRAMEBUFFER,It);try{const Ut=E.texture,Gt=Ut.format,Xt=Ut.type;if(!lt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&W>=0&&W<=E.height-F&&P.readPixels(z,W,X,F,Yt.convert(Gt),Yt.convert(Xt),ft)}finally{const Ut=T!==null?ut.get(T).__webglFramebuffer:null;ot.bindFramebuffer(P.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,z,W,X,F,ft,bt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(It=It[bt]),It){const Ut=E.texture,Gt=Ut.format,Xt=Ut.type;if(!lt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-X&&W>=0&&W<=E.height-F){ot.bindFramebuffer(P.FRAMEBUFFER,It);const Nt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),P.readPixels(z,W,X,F,Yt.convert(Gt),Yt.convert(Xt),0);const ee=T!==null?ut.get(T).__webglFramebuffer:null;ot.bindFramebuffer(P.FRAMEBUFFER,ee);const ue=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await wf(P,ue,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.deleteBuffer(Nt),P.deleteSync(ue),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,W=0){E.isTexture!==!0&&(Ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),F=Math.floor(E.image.width*X),ft=Math.floor(E.image.height*X),bt=z!==null?z.x:0,It=z!==null?z.y:0;A.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,bt,It,F,ft),ot.unbindTexture()},this.copyTextureToTexture=function(E,z,W=null,X=null,F=0){E.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],z=arguments[2],F=arguments[3]||0,W=null);let ft,bt,It,Ut,Gt,Xt,Nt,ee,ue;const pe=E.isCompressedTexture?E.mipmaps[F]:E.image;W!==null?(ft=W.max.x-W.min.x,bt=W.max.y-W.min.y,It=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Gt=W.min.y,Xt=W.isBox3?W.min.z:0):(ft=pe.width,bt=pe.height,It=pe.depth||1,Ut=0,Gt=0,Xt=0),X!==null?(Nt=X.x,ee=X.y,ue=X.z):(Nt=0,ee=0,ue=0);const Ve=Yt.convert(z.format),ie=Yt.convert(z.type);let zt;z.isData3DTexture?(A.setTexture3D(z,0),zt=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),zt=P.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),zt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);const Tn=P.getParameter(P.UNPACK_ROW_LENGTH),se=P.getParameter(P.UNPACK_IMAGE_HEIGHT),an=P.getParameter(P.UNPACK_SKIP_PIXELS),bi=P.getParameter(P.UNPACK_SKIP_ROWS),$e=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,pe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xt);const gs=E.isDataArrayTexture||E.isData3DTexture,me=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const xn=ut.get(E),vs=ut.get(z),en=ut.get(xn.__renderTarget),Hn=ut.get(vs.__renderTarget);ot.bindFramebuffer(P.READ_FRAMEBUFFER,en.__webglFramebuffer),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Vn=0;Vn<It;Vn++)gs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ut.get(E).__webglTexture,F,Xt+Vn),E.isDepthTexture?(me&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ut.get(z).__webglTexture,F,ue+Vn),P.blitFramebuffer(Ut,Gt,ft,bt,Nt,ee,ft,bt,P.DEPTH_BUFFER_BIT,P.NEAREST)):me?P.copyTexSubImage3D(zt,F,Nt,ee,ue+Vn,Ut,Gt,ft,bt):P.copyTexSubImage2D(zt,F,Nt,ee,ue+Vn,Ut,Gt,ft,bt);ot.bindFramebuffer(P.READ_FRAMEBUFFER,null),ot.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else me?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(zt,F,Nt,ee,ue,ft,bt,It,Ve,ie,pe.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(zt,F,Nt,ee,ue,ft,bt,It,Ve,pe.data):P.texSubImage3D(zt,F,Nt,ee,ue,ft,bt,It,Ve,ie,pe):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,F,Nt,ee,ft,bt,Ve,ie,pe.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,F,Nt,ee,pe.width,pe.height,Ve,pe.data):P.texSubImage2D(P.TEXTURE_2D,F,Nt,ee,ft,bt,Ve,ie,pe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Tn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,se),P.pixelStorei(P.UNPACK_SKIP_PIXELS,an),P.pixelStorei(P.UNPACK_SKIP_ROWS,bi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$e),F===0&&z.generateMipmaps&&P.generateMipmap(zt),ot.unbindTexture()},this.copyTextureToTexture3D=function(E,z,W=null,X=null,F=0){return E.isTexture!==!0&&(Ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],z=arguments[3],F=arguments[4]||0),Ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,W,X,F)},this.initRenderTarget=function(E){ut.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){C=0,b=0,T=null,ot.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class xl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new xl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vs extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Mr=new L,th=new L;class Nv extends _e{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,s=e.length;n<s;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const s=this.levels;let r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Mr.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(Mr);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Mr.setFromMatrixPosition(t.matrixWorld),th.setFromMatrixPosition(this.matrixWorld);const n=Mr.distanceTo(th)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}}class pu extends ze{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Je,h=Je,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bi=new Zt,eh=new Zt,Sr=[],nh=new wi,zv=new Zt,ws=new ce,bs=new hs;class ti extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),nh.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union(nh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),bs.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),eh.multiplyMatrices(n,Bi),ws.matrixWorld=eh,ws.raycast(t,Sr);for(let o=0,a=Sr.length;o<a;o++){const c=Sr[o];c.instanceId=r,c.object=this,e.push(c)}Sr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pu(new Float32Array(s*this.count),s,this.count,ro,pn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Jr extends us{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qr=new L,to=new L,ih=new Zt,Es=new eu,wr=new hs,Yo=new L,sh=new L;class Fv extends _e{constructor(t=new ge,e=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Qr.fromBufferAttribute(e,s-1),to.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qr.distanceTo(to);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,t.ray.intersectsSphere(wr)===!1)return;ih.copy(s).invert(),Es.copy(t.ray).applyMatrix4(ih);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=h.getX(_),v=h.getX(_+1),x=br(this,t,Es,c,f,v);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=br(this,t,Es,c,_,m);f&&e.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=l){const f=br(this,t,Es,c,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=br(this,t,Es,c,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function br(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Qr.fromBufferAttribute(o,s),to.fromBufferAttribute(o,r),e.distanceSqToSegment(Qr,to,Yo,sh)>n)return;Yo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Yo);if(!(c<t.near||c>t.far))return{distance:c,point:sh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const rh=new L,oh=new L;class gi extends Fv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)rh.fromBufferAttribute(e,s),oh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rh.distanceTo(oh);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mu extends ze{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new gt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],o=[],a=new L,c=new Zt;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _l extends bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ov extends _l{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Er=new L,$o=new yl,jo=new yl,Ko=new yl;class kv extends bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Er.subVectors(s[0],s[1]).add(s[0]),l=Er);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Er.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Er),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),$o.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),jo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),Ko.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&($o.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),jo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ko.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set($o.calc(c),jo.calc(c),Ko.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ah(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Bv(i,t){const e=1-i;return e*e*t}function Hv(i,t){return 2*(1-i)*i*t}function Vv(i,t){return i*i*t}function Ns(i,t,e,n){return Bv(i,t)+Hv(i,e)+Vv(i,n)}function Gv(i,t){const e=1-i;return e*e*e*t}function Wv(i,t){const e=1-i;return 3*e*e*i*t}function Xv(i,t){return 3*(1-i)*i*i*t}function qv(i,t){return i*i*i*t}function zs(i,t,e,n,s){return Gv(i,t)+Wv(i,e)+Xv(i,n)+qv(i,s)}class gu extends bn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yv extends bn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y),zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vu extends bn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $v extends bn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xu extends bn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ns(t,s.x,r.x,o.x),Ns(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jv extends bn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ns(t,s.x,r.x,o.x),Ns(t,s.y,r.y,o.y),Ns(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ah(a,c.x,l.x,h.x,u.x),ah(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var lh=Object.freeze({__proto__:null,ArcCurve:Ov,CatmullRomCurve3:kv,CubicBezierCurve:gu,CubicBezierCurve3:Yv,EllipseCurve:_l,LineCurve:vu,LineCurve3:$v,QuadraticBezierCurve:xu,QuadraticBezierCurve3:jv,SplineCurve:_u});class Kv extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new lh[s.type]().fromJSON(s))}return this}}class ch extends Kv{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new vu(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new xu(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new gu(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _u(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new _l(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ml extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Sn extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(p,2));function v(){const y=new L,D=new L;let C=0;const b=(e-t)/n;for(let T=0;T<=r;T++){const S=[],M=T/r,R=M*(e-t)+t;for(let I=0;I<=s;I++){const U=I/s,H=U*c+a,K=Math.sin(H),q=Math.cos(H);D.x=R*K,D.y=-M*n+m,D.z=R*q,u.push(D.x,D.y,D.z),y.set(K,b,q).normalize(),d.push(y.x,y.y,y.z),p.push(U,1-M),S.push(g++)}_.push(S)}for(let T=0;T<s;T++)for(let S=0;S<r;S++){const M=_[S][T],R=_[S+1][T],I=_[S+1][T+1],U=_[S][T+1];(t>0||S!==0)&&(h.push(M,R,U),C+=3),(e>0||S!==r-1)&&(h.push(R,I,U),C+=3)}l.addGroup(f,C,0),f+=C}function x(y){const D=g,C=new gt,b=new L;let T=0;const S=y===!0?t:e,M=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;const R=g;for(let I=0;I<=s;I++){const H=I/s*c+a,K=Math.cos(H),q=Math.sin(H);b.x=S*q,b.y=m*M,b.z=S*K,u.push(b.x,b.y,b.z),d.push(0,M,0),C.x=K*.5+.5,C.y=q*.5*M+.5,p.push(C.x,C.y),g++}for(let I=0;I<s;I++){const U=D+I,H=R+I;y===!0?h.push(H,H+1,U):h.push(H+1,H,U),T+=3}l.addGroup(f,T,y===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sl extends ge{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new L,y=new L,D=new L;for(let C=0;C<e.length;C+=3)p(e[C+0],x),p(e[C+1],y),p(e[C+2],D),c(x,y,D,v)}function c(v,x,y,D){const C=D+1,b=[];for(let T=0;T<=C;T++){b[T]=[];const S=v.clone().lerp(y,T/C),M=x.clone().lerp(y,T/C),R=C-T;for(let I=0;I<=R;I++)I===0&&T===C?b[T][I]=S:b[T][I]=S.clone().lerp(M,I/R)}for(let T=0;T<C;T++)for(let S=0;S<2*(C-T)-1;S++){const M=Math.floor(S/2);S%2===0?(d(b[T][M+1]),d(b[T+1][M]),d(b[T][M])):(d(b[T][M+1]),d(b[T+1][M+1]),d(b[T+1][M]))}}function l(v){const x=new L;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){const v=new L;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const y=m(v)/2/Math.PI+.5,D=f(v)/Math.PI+.5;o.push(y,1-D)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){const x=o[v+0],y=o[v+2],D=o[v+4],C=Math.max(x,y,D),b=Math.min(x,y,D);C>.9&&b<.1&&(x<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),D<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,x){const y=v*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const v=new L,x=new L,y=new L,D=new L,C=new gt,b=new gt,T=new gt;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),C.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),D.copy(v).add(x).add(y).divideScalar(3);const R=m(D);_(C,M+0,v,R),_(b,M+2,x,R),_(T,M+4,y,R)}}function _(v,x,y,D){D<0&&v.x===1&&(o[x]=v.x-1),y.x===0&&y.z===0&&(o[x]=D/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sl(t.vertices,t.indices,t.radius,t.details)}}class co extends ch{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ch().fromJSON(s))}return this}}const Zv={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=yu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,p;if(n&&(r=nx(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Gs(r,o,e,a,c,p,0),o}};function yu(i,t,e,n,s){let r,o;if(s===fx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=hh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=hh(r,i[r],i[r+1],o);return o&&ho(o,o.next)&&(Xs(o),o=o.next),o}function Si(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ho(e,e.next)||ve(e.prev,e,e.next)===0)){if(Xs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ax(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Qv(i,n,s,r):Jv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Xs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=tx(Si(i),t,e),Gs(i,t,e,n,s,r,2)):o===2&&ex(i,t,e,n,s,r):Gs(Si(i),t,e,n,s,r,1);break}}}function Jv(i){const t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Wi(s,a,r,c,o,l,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qv(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ve(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=Ja(p,g,t,e,n),v=Ja(_,m,t,e,n);let x=i.prevZ,y=i.nextZ;for(;x&&x.z>=f&&y&&y.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Wi(a,h,c,u,l,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Wi(a,h,c,u,l,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Wi(a,h,c,u,l,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Wi(a,h,c,u,l,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tx(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!ho(s,r)&&Mu(s,n,n.next,r)&&Ws(s,r)&&Ws(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Xs(n),Xs(n.next),n=i=r),n=n.next}while(n!==i);return Si(n)}function ex(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hx(o,a)){let c=Su(o,a);o=Si(o,o.next),c=Si(c,c.next),Gs(o,t,e,n,s,r,0),Gs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function nx(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=yu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(cx(l));for(s.sort(ix),r=0;r<s.length;r++)e=sx(s[r],e);return e}function ix(i,t){return i.x-t.x}function sx(i,t){const e=rx(i,t);if(!e)return t;const n=Su(e,i);return Si(n,n.next),Si(e,e.next)}function rx(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Wi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ws(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ox(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function ox(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function ax(i,t,e,n){let s=i;do s.z===0&&(s.z=Ja(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Ja(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function hx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ux(i,t)&&(Ws(i,t)&&Ws(t,i)&&dx(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||ho(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ho(i,t){return i.x===t.x&&i.y===t.y}function Mu(i,t,e,n){const s=Ar(ve(i,t,e)),r=Ar(ve(i,t,n)),o=Ar(ve(e,n,i)),a=Ar(ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Tr(i,e,t)||r===0&&Tr(i,n,t)||o===0&&Tr(e,i,n)||a===0&&Tr(e,t,n))}function Tr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ar(i){return i>0?1:i<0?-1:0}function ux(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ws(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function dx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Su(i,t){const e=new Qa(i.i,i.x,i.y),n=new Qa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hh(i,t,e,n){const s=new Qa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Fs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Fs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];uh(t),dh(n,t);let o=t.length;e.forEach(uh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,dh(n,e[c]);const a=Zv.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function uh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class $s extends Sl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $s(t.radius,t.detail)}}class js extends ge{constructor(t=new co([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let p=d.shape;const g=d.holes;Fs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){const v=g[m];Fs.isClockWise(v)===!0&&(g[m]=v.reverse())}const _=Fs.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){const v=g[m];p=p.concat(v)}for(let m=0,f=p.length;m<f;m++){const v=p[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,f=_.length;m<f;m++){const v=_[m],x=v[0]+u,y=v[1]+u,D=v[2]+u;n.push(x,y,D),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return px(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new js(n,t.curveSegments)}}function px(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ps extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,d=new L,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const v=[],x=f/n;let y=0;f===0&&o===0?y=.5/e:f===n&&c===Math.PI&&(y=-.5/e);for(let D=0;D<=e;D++){const C=D/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+y,1-x),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){const x=h[f][v+1],y=h[f][v],D=h[f+1][v],C=h[f+1][v+1];(f!==0||o>0)&&p.push(x,y,C),(f!==n-1||c<Math.PI)&&p.push(y,D,C)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Os extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,v=(s+1)*p+g;o.push(_,m,v),o.push(m,f,v)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Os(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Te extends us{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wl extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mx extends wl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Zo=new Zt,fh=new L,ph=new L;class wu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(fh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),Zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const mh=new Zt,Ts=new L,Jo=new L;class gx extends wu{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ts),Jo.copy(n.position),Jo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Jo),n.updateMatrixWorld(),s.makeTranslation(-Ts.x,-Ts.y,-Ts.z),mh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh)}}class vx extends wl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class xx extends wu{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _x extends wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new xx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yx extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=al);const Vr=Math.PI*2,uo=9.81,st=(i,t,e)=>i<t?t:i>e?e:i,Ce=(i,t,e)=>i+(t-i)*e,Ze=(i,t,e)=>{const n=st((e-i)/(t-i),0,1);return n*n*(3-2*n)},xe=i=>{let t=i%Vr;return t>Math.PI&&(t-=Vr),t<=-Math.PI&&(t+=Vr),t},jt=(i,t,e,n)=>Math.hypot(i-e,t-n);class vn{state;constructor(t){this.state=t>>>0}next(){this.state=this.state+1831565813>>>0;let t=this.state;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}chance(t){return this.next()<t}}function Cr(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Mx(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Ce(Ce(Cr(e,n),Cr(e+1,n),o),Ce(Cr(e,n+1),Cr(e+1,n+1),o),a)}function $i(i,t,e=4){let n=0,s=.5,r=0;for(let o=0;o<e;o++)n+=Mx(i,t)*s,r+=s,i=i*2.03+17.1,t=t*2.03+9.7,s*=.5;return n/r}const Ht={sloop:{id:"sloop",length:22,beam:6.6,free:2.1,draft:2.1,hull:420,speed:13.5,inertia:6,turn:.36,guns:4,reload:6,crew:30,cargo:140,price:0,castle:1.1,masts:[{at:.04,height:23,squares:0}]},brigantine:{id:"brigantine",length:30,beam:8.4,free:2.6,draft:2.7,hull:720,speed:13,inertia:9,turn:.28,guns:7,reload:7,crew:60,cargo:200,price:2400,castle:1.7,masts:[{at:.17,height:27,squares:3},{at:-.19,height:29,squares:0}]},merchant:{id:"merchant",length:32,beam:10,free:3.2,draft:3.3,hull:760,speed:9,inertia:14,turn:.18,guns:3,reload:10,crew:32,cargo:420,price:3e3,castle:2.6,masts:[{at:.21,height:24,squares:2},{at:-.05,height:27,squares:2},{at:-.31,height:18,squares:0}]},frigate:{id:"frigate",length:42,beam:11,free:3.5,draft:3.6,hull:1300,speed:14,inertia:13,turn:.22,guns:13,reload:8,crew:140,cargo:320,price:7500,castle:1.9,masts:[{at:.26,height:34,squares:3},{at:0,height:39,squares:3},{at:-.27,height:29,squares:2}]},galleon:{id:"galleon",length:48,beam:13.6,free:4.4,draft:4.2,hull:2100,speed:10.5,inertia:18,turn:.15,guns:16,reload:10,crew:190,cargo:500,price:14e3,castle:4.2,masts:[{at:.27,height:35,squares:3},{at:.02,height:42,squares:3},{at:-.26,height:30,squares:2}]},warship:{id:"warship",length:58,beam:15.4,free:5.4,draft:5,hull:3200,speed:11.5,inertia:22,turn:.13,guns:22,reload:11,crew:320,cargo:480,price:28e3,castle:3,masts:[{at:.27,height:43,squares:4},{at:.02,height:50,squares:4},{at:-.26,height:37,squares:3}]}},Sx=["sloop","brigantine","merchant","frigate","galleon","warship"];function qs(i){if(i>=.5||i<=-.5)return i>=.5?.02:.62;if(i>.12){const t=(i-.12)/.38;return Math.max(.02,Math.pow(Math.max(0,1-Math.pow(t,2.1)),.62))}if(i<-.2){const t=(-.2-i)/.3;return 1-.38*t*t}return 1}const ks=5200,Gr=-34,He=[{id:"gallows",kind:"haven",x:0,z:0,r:230,peak:62,danger:0,seed:11},{id:"ambergate",kind:"port",x:1750,z:-850,r:250,peak:48,danger:0,seed:23},{id:"mangrove",kind:"tropical",x:-900,z:1150,r:200,peak:55,danger:0,seed:31},{id:"teeth",kind:"rocky",x:950,z:1500,r:170,peak:88,danger:1,seed:47},{id:"bastion",kind:"fort",x:2700,z:850,r:190,peak:40,danger:2,seed:53},{id:"palmreach",kind:"tropical",x:-2150,z:-500,r:260,peak:70,danger:1,seed:61},{id:"hollow",kind:"cave",x:-650,z:-1900,r:210,peak:96,danger:1,seed:71},{id:"saltmere",kind:"ruins",x:1100,z:-2600,r:220,peak:52,danger:2,seed:83},{id:"graveyard",kind:"wreck",x:-2500,z:1900,r:150,peak:20,danger:2,seed:97},{id:"blackreef",kind:"hideout",x:-3300,z:-2300,r:240,peak:104,danger:3,seed:101},{id:"crownwatch",kind:"fort",x:3200,z:-2700,r:210,peak:58,danger:3,seed:113},{id:"widow",kind:"rocky",x:600,z:3300,r:190,peak:110,danger:3,seed:127}],sn=i=>He.find(t=>t.id===i);function Ue(i,t,e){const n=t-i.x,s=e-i.z,r=Math.hypot(n,s);if(r>i.r*1.7)return Gr;const o=Math.atan2(s,n),a=.72+.55*$i(Math.cos(o)*1.7+i.seed,Math.sin(o)*1.7-i.seed,3),c=r/(i.r*a),l=Gr+(Gr*-1+2.2)*(1-Ze(.92,1.45,c)),h=i.kind==="rocky"||i.kind==="cave"||i.kind==="hideout",u=1-Ze(h?.45:.25,.9,c),d=$i(t*.016+i.seed,e*.016,4),p=h?1-Math.abs($i(t*.028,e*.028+i.seed,4)*2-1):d,g=u*i.peak*st(.15+(h?p*p:d*d*1.9),0,1.1);return l+g}function un(i,t){let e=Gr;for(const n of He)e=Math.max(e,Ue(n,i,t));return e}function eo(i,t,e=90){let n=i.r*.7;const s=Math.cos(t),r=Math.sin(t);for(;n<i.r*2&&Ue(i,i.x+s*n,i.z+r*n)>-9;)n+=8;return{x:i.x+s*(n+e),z:i.z+r*(n+e)}}const bu=[{id:"fort-bastion",islandId:"bastion",angle:Math.PI*.85,guns:5,hp:700},{id:"fort-crownwatch",islandId:"crownwatch",angle:Math.PI*.75,guns:7,hp:1100}];function Eu(i){const t=sn(i.islandId),e=Math.cos(i.angle),n=Math.sin(i.angle);let s=t.r*1.5;for(;s>20&&Ue(t,t.x+e*s,t.z+n*s)<4;)s-=4;const r=t.x+e*s,o=t.z+n*s;return{x:r,y:Math.max(4,Ue(t,r,o)),z:o}}const tl=[{length:173,amp:.95,dir:0,steep:.55},{length:101,amp:.55,dir:.42,steep:.6},{length:63,amp:.34,dir:-.55,steep:.65},{length:39,amp:.21,dir:.78,steep:.7},{length:24,amp:.13,dir:-.25,steep:.72},{length:15,amp:.082,dir:1.15,steep:.72},{length:9.2,amp:.05,dir:-1.05,steep:.7},{length:5.7,amp:.03,dir:.2,steep:.65}],el=.7;function bl(i){return tl.map((t,e)=>{const n=Vr/t.length,s=e<3?i:.45+i*.55,r=t.amp*s,o=Math.min(t.steep/(n*Math.max(r,.001)*tl.length),1.6)*st(.45+i*.3,0,1);return{dx:Math.sin(el+t.dir),dz:Math.cos(el+t.dir),k:n,w:Math.sqrt(uo*n),amp:r,q:o}})}function wx(i,t){let e=1;for(const n of He){const s=Math.hypot(i-n.x,t-n.z),r=st((s-n.r*.95)/(n.r*1.1),0,1);e=Math.min(e,.18+.82*r*r*(3-2*r))}return e}function Pe(i,t,e,n){const s=wx(t,e);let r=t,o=e,a=0;for(let c=0;c<3;c++){let l=0,h=0;a=0;for(const u of i){const d=u.k*(u.dx*r+u.dz*o)-u.w*n,p=u.amp*s,g=Math.cos(d);l+=u.q*p*u.dx*g,h+=u.q*p*u.dz*g,a+=p*Math.sin(d)}r=t-l,o=e-h}return a}const gh=[0,.42,.72,1],bx=[-.4,-.2,0,.2,.4],Ex=[-.42,0,.42],ns=(i,t,e)=>t===i.player?i.profile.upgrades[e]:0;function Tx(i){const t=Math.abs(i);return t>2.62?.06:t>2.1?Ce(.62,.06,(t-2.1)/.52):t>1?Ce(1,.62,(t-1)/1.1):Ce(.82,1,t)}const Tu=i=>st(i*.5,-1.05,1.05);function Ax(i){const t=Ht[i.cls];let e=0,n=0;return t.masts.forEach((s,r)=>{n+=s.height,e+=s.height*((i.masts[r]??0)>0?1:0)}),e/n*Ce(.2,1,i.sails)}function Au(i){return i.vx*Math.sin(i.heading)+i.vz*Math.cos(i.heading)}function Cx(i,t,e){const n=Ht[t.cls],s=Math.sin(t.heading),r=Math.cos(t.heading);let o=t.vx*s+t.vz*r,a=t.vx*r-t.vz*s;const c=t.sinking===0,l=xe(i.weather.windHeading-t.heading),h=Tu(l),u=t.controls.trim??h,d=.5*st(t.crew/n.crew,.35,1);t.yard+=st(u-t.yard,-d*e,d*e),t.trimEfficiency=st(1-Math.abs(t.yard-h)*.9,.25,1),t.sailSet+=st((c?t.controls.sail:0)-t.sailSet,-e*.9,e*.9);const p=Ce(gh[Math.floor(t.sailSet)]??1,gh[Math.ceil(t.sailSet)]??1,t.sailSet%1),g=st(i.weather.windSpeed/11,.35,1.45),_=1+ns(i,t,"sails")*.07,m=1-st(t.water,0,1)*.55;let f=n.speed*_*m*g*Tx(l)*t.trimEfficiency*p*Ax(t);(t.controls.anchor||t.aground||!c)&&(f=0);const v=f>o?1/n.inertia:1/(n.inertia*(t.controls.anchor?.22:1.5));o+=(f-o)*v*e,a+=-a*st(e*(t.controls.anchor?2:.9),0,1),a+=Math.sin(l)*p*i.weather.windSpeed*.006*e*(t.controls.anchor?0:1);const x=c?t.controls.helm:0;t.rudder+=st(x-t.rudder,-e*1.4,e*1.4);const y=st(Math.abs(o)/(n.speed*.45),.16,1)*Ce(.25,1,t.rudderHp),D=1+ns(i,t,"rudder")*.1,C=-t.rudder*n.turn*D*y*(o<-.3?-1:1)*(t.aground?.3:1);t.yawRate+=(C-t.yawRate)*st(e*(3/Math.sqrt(n.inertia)),0,1),t.heading=xe(t.heading+t.yawRate*e);const b=Math.sin(t.heading),T=Math.cos(t.heading);t.vx=o*b+a*T,t.vz=o*T-a*b;const S=t.x+t.vx*e,M=t.z+t.vz*e,R=S+b*n.length*.46,I=M+T*n.length*.46,U=o<0?-1:1,H=U>0?R:S-b*n.length*.46,K=U>0?I:M-T*n.length*.46;if(un(H,K)>-n.draft||un(S,M)>-n.draft){const q=Math.abs(o);!t.aground&&q>2.5&&(t.hp-=q*q*.9,t.leaks+=1,i.events.push({kind:"aground",x:H,y:0,z:K,size:q,ship:t.id})),t.aground=!0,t.vx*=-.25,t.vz*=-.25;const et=un(t.x+25,t.z)-un(t.x-25,t.z),$=un(t.x,t.z+25)-un(t.x,t.z-25),O=Math.hypot(et,$)||1;t.x-=et/O*e*3,t.z-=$/O*e*3}else t.x=S,t.z=M,t.aground=!1;Cu(i,t,l,p,e)}function Cu(i,t,e,n,s){const r=Ht[t.cls],o=Math.sin(t.heading),a=Math.cos(t.heading);let c=0,l=0,h=0,u=0,d=0,p=0;for(const T of bx){const S=r.beam/2*qs(T),M=T*r.length;for(const R of Ex){const I=R*2*S,U=qs(T),H=t.x+M*o+I*a,K=t.z+M*a-I*o,q=Pe(i.waves,H,K,i.time),et=t.y+M*Math.sin(t.pitch)+I*Math.sin(t.roll),$=st(q-et,-r.draft,r.free);c+=$*U,l+=$*U*M,h+=$*U*I,u+=U,d+=U*M*M,p+=U*I*I}}const g=uo/(r.draft*.55),_=t.sinking>0?t.sinking*.09:0,m=t.water*r.free*.8+_*r.free,f=(c/u-m)*g;t.vy+=(f-t.vy*1.5)*s,t.y+=t.vy*s;const v=l/d*g*.75;t.pitchRate+=(v-t.pitchRate*1.5)*s,t.pitch=st(t.pitch+t.pitchRate*s,-.5,.5);const x=Math.sin(e)*n*st(i.weather.windSpeed/14,0,1.6)*.16,y=t.yawRate*Au(t)*.012,D=t.sinking>0?Math.min(.9,t.sinking*.05)*(t.id%2?1:-1):t.water*.18,C=(t.recoil.port<1?-(1-t.recoil.port):0)+(t.recoil.starboard<1?1-t.recoil.starboard:0),b=h/p*g*.55+(x+y+D+C*.05-t.roll*.15)*2.2;t.rollRate+=(b-t.rollRate*1.1)*s,t.roll=st(t.roll+t.rollRate*s,-.9,.9)}const ms={round:{speed:112,drag:7e-4,damage:27,pellets:1,spread:.011},chain:{speed:88,drag:.0012,damage:8,pellets:1,spread:.018},grape:{speed:84,drag:.0028,damage:3.2,pellets:6,spread:.055},shell:{speed:98,drag:9e-4,damage:34,pellets:1,spread:.016}},Rx=.27,El=.62,Tl=i=>Math.max(1,Ht[i.cls].guns-Math.floor(i.gunsLost/2)),Ru=(i,t)=>Ht[t.cls].reload*(1-ns(i,t,"reload")*.09)*(1+1.4*st(1-t.crew/(Ht[t.cls].crew*.7),0,1));function Pu(i,t,e){const n=Ht[i.cls],s=-.3+.6*(e+.5)/n.guns,o=(t==="port"?1:-1)*(n.beam/2)*qs(s),a=s*n.length,c=Math.sin(i.heading),l=Math.cos(i.heading);return{x:i.x+a*c+o*l,y:i.y+n.free*.72+a*Math.sin(i.pitch)+o*Math.sin(i.roll),z:i.z+a*l-o*c}}function is(i,t,e){const n=Math.atan2(t-i.x,e-i.z),s=xe(n-i.heading);return{side:s>0?"port":"starboard",off:Math.abs(Math.abs(s)-Math.PI/2),angle:n}}function Px(i,t,e){const n=ms[i];let s=0,r=0,o=Math.cos(t)*n.speed,a=Math.sin(t)*n.speed;const c=1/30;for(let l=0;l<300&&s<e;l++){const h=Math.hypot(o,a);if(o-=n.drag*h*o*c,a-=(n.drag*h*a+uo)*c,s+=o*c,r+=a*c,r<-60)break}return s>=e?r:-1e3}function Du(i,t,e){let n=-.12,s=Rx;for(let r=0;r<16;r++){const o=(n+s)/2;Px(i,o,t)<e?n=o:s=o}return(n+s)/2}function Lu(i,t,e,n,s,r){if(t.sinking>0||t.boarding!==null)return!1;const o=is(t,n,r);if(o.off>El||t.reload[o.side]>0)return!1;let a=Tl(t);if(t===i.player){if(a=Math.min(a,i.profile.ammo[e]),a<=0)return i.events.push({kind:"empty",x:t.x,y:t.y,z:t.z,size:1,ship:t.id}),!1;i.profile.ammo[e]-=a}t.reload[o.side]=Ru(i,t),t.recoil[o.side]=0;for(let c=0;c<a;c++)i.pending.push({delay:c*.05+i.rng.range(0,.08),ship:t.id,side:o.side,gun:c,ammo:e,tx:n,ty:s,tz:r});return!0}function Dx(i,t){for(const e of i.pending){if(e.delay-=t,e.delay>0)continue;const n=i.ships.find(d=>d.id===e.ship);if(!n||n.sinking>0)continue;const s=ms[e.ammo],r=Pu(n,e.side,e.gun),o=jt(r.x,r.z,e.tx,e.tz),a=is(n,e.tx,e.tz),c=o>1?Math.atan2(e.tx-r.x,e.tz-r.z):a.angle,l=(e.side==="port"?1:-1)*n.rollRate*.09,h=Du(e.ammo,o,e.ty-r.y)+l,u=s.damage*(1+ns(i,n,"guns")*.12);for(let d=0;d<s.pellets;d++){const p=c+i.rng.range(-s.spread,s.spread),g=h+i.rng.range(-s.spread,s.spread)*.45,_=s.speed*i.rng.range(.97,1.03);i.balls.push({id:i.nextId++,ammo:e.ammo,owner:n.id,faction:n.faction,x:r.x,y:r.y,z:r.z,vx:Math.sin(p)*Math.cos(g)*_+n.vx,vy:Math.sin(g)*_,vz:Math.cos(p)*Math.cos(g)*_+n.vz,life:12,damage:u,hitSails:[]})}i.events.push({kind:"fire",x:r.x,y:r.y,z:r.z,size:Math.atan2(Math.sin(c),Math.cos(c)),ship:n.id})}i.pending=i.pending.filter(e=>e.delay>0)}function Wr(i,t,e){t.crew=Math.max(0,t.crew-e),t===i.player&&(i.profile.morale=st(i.profile.morale-e*.4,0,100))}function nl(i,t,e,n){t.fires.length>=4||!i.rng.chance(n)||(t.fires.push({at:st(e,-.45,.45),heat:.35}),i.events.push({kind:"ignite",x:t.x,y:t.y,z:t.z,size:1,ship:t.id}))}function vi(i,t,e){const n=1-ns(i,t,"hull")*.1;t.hp=Math.max(0,t.hp-e*n)}function Qo(i,t,e){if(!(e!==i.player.id||t===i.player)){t.byPlayer=!0;for(const n of i.ships)(n===t||n.faction===t.faction&&jt(n.x,n.z,t.x,t.z)<700)&&(n.ai.hostile=!0)}}function Lx(i,t,e,n,s,r,o,a){const c=Ht[e.cls],l=Math.sin(e.heading),h=Math.cos(e.heading),u=(n-e.x)*l+(r-e.z)*h,d=(n-e.x)*h-(r-e.z)*l;if(Math.abs(u)>c.length*.62||Math.abs(d)>c.beam*1.2)return!1;const p=s-(e.y+u*Math.sin(e.pitch)+d*Math.sin(e.roll)),g=u/c.length,_=(x,y=1)=>{i.events.push({kind:x,x:n,y:s,z:r,size:y,ship:e.id})};for(let x=0;x<c.masts.length;x++){const y=c.masts[x],D=y.at*c.length,C=e.masts[x]??0;if(C<=0||p<c.free||p>c.free+y.height)continue;const b=t.ammo==="chain"?2.2:.75;if(Math.hypot(d,u-D)<b)return e.masts[x]=C-(t.ammo==="chain"?.3:t.ammo==="grape"?.01:.34),e.sails=Math.max(0,e.sails-.02),Qo(i,e,t.owner),(e.masts[x]??0)<=0?(e.masts[x]=0,e.sails=Math.max(0,e.sails-.12),i.events.push({kind:"mastFall",x:n,y:s,z:r,size:x,ship:e.id}),Wr(i,e,i.rng.int(1,5))):_("hitMast"),!0;if(t.hitSails.includes(e.id*8+x)||p<c.free+4)continue;const T=o-e.x,S=a-e.z;if(y.squares>0?(T*l+S*h-D)*(u-D)<=0&&Math.abs(d)<c.beam*.75:(T*h-S*l)*d<=0&&Math.abs(u-D)<c.length*.22){t.hitSails.push(e.id*8+x);const R=t.ammo==="chain"?.085:t.ammo==="grape"?.006:.018;e.sails=Math.max(0,e.sails-R*(30/c.length)),Qo(i,e,t.owner),_("hitSail",R*20)}}const m=g<-.24?c.castle:0;if(Math.abs(u)>c.length/2||Math.abs(d)>c.beam/2*qs(g)+.35||p<-1.3||p>c.free+m+.9)return!1;if(Qo(i,e,t.owner),g<-.45&&p<1.2)return e.rudderHp=Math.max(0,e.rudderHp-(t.ammo==="grape"?.01:.25)),vi(i,e,t.damage*.5),_("hitRudder"),!0;if(t.ammo==="grape")return vi(i,e,t.damage*.35),p>c.free*.5&&i.rng.chance(.2)&&Wr(i,e,1),_("hitHull",.25),!0;const v=Math.abs(t.vx*l+t.vz*h)/(Math.hypot(t.vx,t.vz)||1)>.8?1.6:1;return vi(i,e,t.damage*v),p<.7&&t.ammo!=="chain"&&i.rng.chance(.3)?e.leaks=Math.min(8,e.leaks+1):p>c.free*.45&&p<c.free*1.1&&i.rng.chance(.14)&&(e.gunsLost+=1,_("hitGun")),i.rng.chance(.28*v)&&Wr(i,e,i.rng.int(1,3)),t.ammo==="shell"?(_("explode",1.4),nl(i,e,g,.45)):(_("hitHull",1),nl(i,e,g,.015)),e.hp<e.maxHp*.3&&i.rng.chance(.012)&&(vi(i,e,e.maxHp*.3),i.events.push({kind:"explode",x:e.x,y:e.y+c.free,z:e.z,size:5,ship:e.id})),!0}function Ix(i,t){for(const e of i.balls){const n=ms[e.ammo],s=Math.hypot(e.vx,e.vy,e.vz);e.vx-=n.drag*s*e.vx*t,e.vy-=(n.drag*s*e.vy+uo)*t,e.vz-=n.drag*s*e.vz*t,e.life-=t;const r=Math.max(1,Math.ceil(s*t/.9)),o=t/r;for(let a=0;a<r&&e.life>0;a++){const c=e.x,l=e.z;e.x+=e.vx*o,e.y+=e.vy*o,e.z+=e.vz*o;for(const h of i.ships)if(h.id!==e.owner&&!h.sunk&&Lx(i,e,h,e.x,e.y,e.z,c,l)){e.life=0;break}if(e.life<=0)break;for(const h of i.forts)e.faction==="player"&&h.hp>0&&jt(e.x,e.z,h.x,h.z)<17&&e.y>h.y-3&&e.y<h.y+13&&(h.hp=Math.max(0,h.hp-e.damage*(e.ammo==="grape"||e.ammo==="chain"?.2:1)),i.events.push({kind:h.hp>0?"hitLand":"fortDown",x:e.x,y:e.y,z:e.z,size:2,ship:0}),e.life=0);if(e.life<=0)break;e.y<6&&e.y<Pe(i.waves,e.x,e.z,i.time)?(i.events.push({kind:"splash",x:e.x,y:e.y,z:e.z,size:e.ammo==="grape"?.25:1,ship:0}),e.life=0):e.y>-1&&e.y<un(e.x,e.z)&&(i.events.push({kind:"hitLand",x:e.x,y:e.y,z:e.z,size:e.ammo==="grape"?.25:1,ship:0}),e.life=0)}}i.balls=i.balls.filter(e=>e.life>0)}function Ux(i,t,e){if(t.reload.port=Math.max(0,t.reload.port-e),t.reload.starboard=Math.max(0,t.reload.starboard-e),t.recoil.port+=e,t.recoil.starboard+=e,t.sinking>0){t.sinking+=e,t.sinking>34&&(t.sunk=!0);return}const n=Ht[t.cls],s=st(t.crew/n.crew,0,1),r=i.weather.rain;let o=!1;for(const c of t.fires)vi(i,t,c.heat*4.2*e),t.sails=Math.max(0,t.sails-c.heat*.006*e),c.heat=Math.min(1,c.heat+(.05-s*.11-r*.08)*e),c.heat>.8&&i.rng.chance(e*.05)&&(o=!0);o&&nl(i,t,(t.fires[0]?.at??0)+i.rng.range(-.3,.3),1),t.fires=t.fires.filter(c=>c.heat>0);const a=(.012+ns(i,t,"pumps")*.007)*s;t.water=st(t.water+(t.leaks*.0035-a*(t.leaks>0?.6:1))*e,0,1),t.leaks>0&&i.rng.chance(e*.05*s)&&(t.leaks-=1),(t.hp<=0||t.water>=1)&&(t.sinking=e,t.hp=0,t.boarding=null,i.events.push({kind:"sink",x:t.x,y:t.y,z:t.z,size:n.length,ship:t.id}))}function Nx(i){for(let t=0;t<i.ships.length;t++)for(let e=t+1;e<i.ships.length;e++){const n=i.ships[t],s=i.ships[e];if(n.sunk||s.sunk||n.boarding!==null||s.boarding!==null)continue;const r=Ht[n.cls],o=Ht[s.cls];if(jt(n.x,n.z,s.x,s.z)>(r.length+o.length)/2)continue;let a=0,c=0,l=0;for(const _ of[-.32,0,.32])for(const m of[-.32,0,.32]){const f=n.x+Math.sin(n.heading)*_*r.length,v=n.z+Math.cos(n.heading)*_*r.length,x=s.x+Math.sin(s.heading)*m*o.length,y=s.z+Math.cos(s.heading)*m*o.length,D=Math.hypot(x-f,y-v)||1,C=(r.beam+o.beam)/2-D;C>a&&(a=C,c=(x-f)/D,l=(y-v)/D)}if(a<=0)continue;const h=r.hull,u=o.hull,d=u/(h+u),p=h/(h+u);n.x-=c*a*d,n.z-=l*a*d,s.x+=c*a*p,s.z+=l*a*p;const g=(n.vx-s.vx)*c+(n.vz-s.vz)*l;g<=0||(n.vx-=c*g*d,n.vz-=l*g*d,s.vx+=c*g*p,s.vz+=l*g*p,g>2&&(n===i.player&&(s.byPlayer=!0),s===i.player&&(n.byPlayer=!0),vi(i,n,g*g*1.6*d),vi(i,s,g*g*1.6*p),n.rollRate+=.05*g*d,s.rollRate-=.05*g*p,i.events.push({kind:"collide",x:(n.x+s.x)/2,y:1,z:(n.z+s.z)/2,size:g,ship:n.id})))}}function Al(i){const t=i.player;for(const e of i.ships){if(e===t||e.sinking>0||e.captured)continue;const n=(Ht[t.cls].beam+Ht[e.cls].beam)/2+12,s=Math.hypot(t.vx-e.vx,t.vz-e.vz),r=jt(t.x,t.z,e.x,e.z);if(s<5&&r<n+Math.min(Ht[t.cls].length,Ht[e.cls].length)*.3)return e}return null}function Ks(i,t,e,n){const s=(u,d)=>{let p=Math.imul((u%e+e)%e,374761393)+Math.imul((d%e+e)%e,668265263)+n;return p=Math.imul(p^p>>>13,1274126177),((p^p>>>16)>>>0)/4294967296},r=Math.floor(i),o=Math.floor(t),a=(i-r)*(i-r)*(3-2*(i-r)),c=(t-o)*(t-o)*(3-2*(t-o)),l=s(r,o)+(s(r+1,o)-s(r,o))*a,h=s(r,o+1)+(s(r+1,o+1)-s(r,o+1))*a;return l+(h-l)*c}const Qe=(i,t,e,n,s=4)=>{let r=0,o=.5,a=0;for(let c=0;c<s;c++)r+=Ks(i*(1<<c),t*(1<<c),e<<c,n+c*101)*o,a+=o,o*=.5;return r/a};function Bn(i,t,e){const n=new Uint8Array(i*i*4),s=[0,0,0,255];for(let o=0;o<i;o++)for(let a=0;a<i;a++){s[3]=255,t(a/i,o/i,s);for(let c=0;c<4;c++)n[(o*i+a)*4+c]=st(s[c],0,255)}const r=new pu(n,i,i);return r.wrapS=r.wrapT=Bs,r.magFilter=fn,r.minFilter=Qn,r.generateMipmaps=!0,r.anisotropy=8,e&&(r.colorSpace=We),r.needsUpdate=!0,r}function fo(i,t,e){const n=1/i;return Bn(i,(s,r,o)=>{const a=(t(s+n,r)-t(s-n,r))*e,c=(t(s,r+n)-t(s,r-n))*e,l=Math.hypot(a,c,1);o[0]=-a/l*127+128,o[1]=-c/l*127+128,o[2]=1/l*127+128},!1)}function vh(i,t,e=8){const n=new vn(t),s=[],r=[];for(let h=0;h<e;h++)s.push(n.range(.72,1.18)),r.push(n.next());const o=(h,u)=>{const d=(u%1+1)%1,p=Math.floor(d*e)%e,g=d*e-p,_=((h-r[p])%.5+.5)%.5,m=g<.07||g>.95||_<.006?1:0,f=Qe(h*6+Ks(h*12,u*48,12,t)*.8,u*96,6,t+p,3),v=Qe(h*7,u*7,7,t+7,4),x=Math.hypot((_-.022)*40,(Math.abs(g-.5)-.25)*6)<.28?1:0;return{seam:m,row:p,grain:f,wear:v,nail:x}},a=Bn(512,(h,u,d)=>{const p=o(h,u),g=s[p.row]*(.66+p.grain*.68)*(p.seam?.3:1)*(p.nail?.45:1),_=st((p.wear-.58)*2.4,0,.55);for(let m=0;m<3;m++)d[m]=i[m]*g*(1-_)+150*_},!0),c=(h,u)=>{const d=o(h,u);return(d.seam?0:1)+d.grain*.45+d.nail*.3},l=Bn(256,(h,u,d)=>{const p=o(h,u);d[0]=d[1]=d[2]=150+p.wear*100-p.grain*40},!1);return{map:a,normalMap:fo(512,c,2.2),roughnessMap:l}}function zx(i,t){return Bn(512,(e,n,s)=>{const r=.94+.06*Math.sin(e*900)*Math.sin(n*900),o=e*9%1<.03?.72:1,a=Math.abs(n-.7)<.006||Math.abs(n-.46)<.006?.75:1,c=.72+Qe(e*5,n*5,5,t,5)*.56,l=e<.02||e>.98||n<.02||n>.98?.65:1,h=r*o*a*c*l;s[0]=i[0]*h,s[1]=i[1]*h,s[2]=i[2]*h},!0)}function Fx(i){const t=(s,r)=>{const o=Math.floor((r%1+1)%1*10),a=((s*6+o%2*.5)%1+1)%1,c=(r*10%1+1)%1;return(a<.05||c<.08?0:1)+Qe(s*12,r*12,12,i)*.8},e=Bn(256,(s,r,o)=>{const a=.45+t(s,r)*.34+Qe(s*4,r*4,4,i+3)*.3;o[0]=122*a,o[1]=112*a,o[2]=98*a},!0),n=Bn(4,(s,r,o)=>{o[0]=o[1]=o[2]=235},!1);return{map:e,normalMap:fo(256,t,1.6),roughnessMap:n}}function Ox(i){const t=(n,s)=>Qe(n*10,s*10,10,i,5);return{map:Bn(512,(n,s,r)=>{const o=.62+t(n,s)*.6+(Ks(n*128,s*128,128,i+9)-.5)*.3;r[0]=r[1]=r[2]=215*o},!0),normalMap:fo(512,t,9)}}const kx=()=>fo(512,(i,t)=>Qe(i*8,t*8,8,5,5)+.35*Qe(i*24,t*24,24,9,3),6),Bx=()=>Bn(512,(i,t,e)=>{const n=1-Math.abs(Qe(i*9,t*9,9,21,4)*2-1),s=1-Math.abs(Qe(i*23,t*23,23,33,3)*2-1);e[0]=e[1]=e[2]=Math.pow(n,5)*190+Math.pow(s,6)*120+Ks(i*180,t*180,180,4)*30},!1);function Hx(){const i=Bn(256,(t,e,n)=>{const s=(t<.5?0:1)+(e<.5?0:2),r=t*2%1,o=e*2%1,a=Math.hypot(r-.5,o-.5)*2,c=Qe(r*6,o*6,6,77+s*13,4);let l;if(s===0)l=Math.pow(st(1-a*(.75+c*.75),0,1),1.25)*1.3;else if(s===1){const h=1-Math.abs(Qe(r*5,o*5,5,131,4)*2-1);l=Math.pow(st(1-a*1.05,0,1),.8)*st(h*1.9-.75+c*.5,0,1)*1.25}else if(s===2){const h=Qe(r*22,o*22,22,211,2);l=Math.pow(st(1-a*1.08,0,1),1.1)*(.22+st((h-.42)*5,0,1)*.95+c*.25)}else{const h=(.16+.34*Math.pow(1-o,.7))*(.75+c*.5),u=Math.abs(r-.5+(Ks(o*5,3,5,9)-.5)*.22*o);l=st(1-u/h,0,1)*st(o*9,0,1)*st((1-o)*3,0,1)*(.6+c*.8)}n[0]=n[1]=n[2]=150+c*105,n[3]=l*255},!1);return i.wrapS=i.wrapT=Jn,i}function Cl(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}const Rl=i=>{const t=new mu(i);return t.colorSpace=We,t.anisotropy=4,t};function Vx(){const[i,t]=Cl(256,128),e=new vn(3);t.lineCap="round";for(let n=8;n<250;n+=5){const s=62*Math.sin(n/256*Math.PI*.92+.15);for(const r of[-1,1])t.strokeStyle=`hsl(${e.range(78,112)}, ${e.range(32,52)}%, ${e.range(15,30)}%)`,t.lineWidth=e.range(2.5,5),t.beginPath(),t.moveTo(n,64),t.quadraticCurveTo(n+18,64+r*s*.45,n+e.range(22,38),64+r*s),t.stroke()}return t.strokeStyle="#5a5326",t.lineWidth=4,t.beginPath(),t.moveTo(0,64),t.lineTo(250,64),t.stroke(),Rl(i)}function Gx(){const[i,t]=Cl(256,256),e=new vn(17);for(let n=0;n<620;n++){const s=e.range(0,7),r=Math.sqrt(e.next())*112;t.fillStyle=`hsl(${e.range(74,125)}, ${e.range(28,50)}%, ${e.range(13,36)}%)`,t.beginPath(),t.ellipse(128+Math.cos(s)*r,128+Math.sin(s)*r,e.range(8,16),e.range(4,7),e.range(0,3.2),0,7),t.fill()}return Rl(i)}function Wx(i){const[t,e]=Cl(256,160),n={player:"#4d0d10",crown:"#14233f",ledger:"#1d3b2a",choir:"#0c0b0d"}[i],s={player:"#d9b15e",crown:"#e8e2d0",ledger:"#d8c690",choir:"#cfc9bb"}[i];if(e.fillStyle=n,e.fillRect(0,0,256,160),e.strokeStyle=e.fillStyle=s,e.lineWidth=9,e.lineCap=e.lineJoin="round",e.beginPath(),i==="player"){e.moveTo(84,96);for(const[r,o]of[[76,46],[104,72],[128,34],[152,72],[180,46],[172,96]])e.lineTo(r,o);e.closePath(),e.fill(),e.beginPath();for(let r=62;r<=194;r+=4)e.lineTo(r,122+Math.sin(r/11)*7);e.stroke()}else if(i==="choir")e.moveTo(92,112),e.quadraticCurveTo(98,34,128,34),e.quadraticCurveTo(158,34,164,112),e.closePath(),e.fill(),e.fillRect(80,110,96,11),e.beginPath(),e.arc(128,134,9,0,7),e.fill();else if(i==="crown")e.fillRect(112,0,32,160),e.fillRect(0,64,256,32);else{e.moveTo(68,50),e.lineTo(188,50),e.moveTo(128,34),e.lineTo(128,126),e.stroke();for(const r of[72,184])e.beginPath(),e.arc(r,84,24,0,Math.PI),e.fill()}for(let r=0;r<900;r++)e.fillStyle=`rgba(0,0,0,${r%7/40})`,e.fillRect(r*97%256,r*57%160,3,3);return Rl(t)}const Hi=0,Ln=1,As=2,Rr=3,Xx=`
  attribute vec4 iPos;
  attribute vec4 iColor;
  attribute vec4 iMotion;
  attribute vec3 iExtra;
  varying vec2 vUv;
  varying vec2 vOff;
  varying vec4 vColor;
  varying float vAbove;
  varying float vSize;
  varying float vDepth;
  varying float vTile;
  void main() {
    vec2 off;
    if (iExtra.x > 0.0) {
      vec2 vv = (viewMatrix * vec4(iMotion.xyz, 0.0)).xy;
      float sp = length(vv);
      vec2 dir = sp > 0.001 ? vv / sp : vec2(0.0, 1.0);
      off = dir * position.y * (1.0 + iExtra.x * sp) + vec2(dir.y, -dir.x) * position.x;
    } else {
      float c = cos(iMotion.w), s = sin(iMotion.w);
      off = mat2(c, s, -s, c) * position.xy;
    }
    vec4 mv = viewMatrix * vec4(iPos.xyz, 1.0);
    mv.xy += off * iPos.w;
    vUv = uv;
    vOff = off;
    vColor = iColor;
    // Fade out sprites about to pass through the lens.
    vColor.a *= smoothstep(1.0, 6.0, -mv.z);
    vAbove = iPos.y + off.y * iPos.w - iExtra.z;
    vSize = iPos.w;
    vDepth = -mv.z;
    vTile = iExtra.y;
    gl_Position = projectionMatrix * mv;
  }
`,qx=`
  uniform sampler2D uMap, uDepth;
  uniform vec3 uSun, uAmbient, uSunView;
  uniform vec2 uResolution;
  uniform float uLit, uNear, uFar, uSoft;
  varying vec2 vUv;
  varying vec2 vOff;
  varying vec4 vColor;
  varying float vAbove;
  varying float vSize;
  varying float vDepth;
  varying float vTile;
  void main() {
    vec2 cell = vec2(mod(vTile, 2.0), floor(vTile * 0.5));
    vec4 t = texture2D(uMap, (clamp(vUv, 0.02, 0.98) + cell) * 0.5);
    float a = t.a * vColor.a * smoothstep(-0.15, 0.5, vAbove);
    if (uSoft > 0.5) {
      float d = texture2D(uDepth, gl_FragCoord.xy / uResolution).x;
      float scene = uNear * uFar / (uFar - d * (uFar - uNear));
      a *= clamp((scene - vDepth) / max(vSize * 0.6, 0.15), 0.0, 1.0);
    }
    if (a < 0.004) discard;
    vec3 c = vColor.rgb;
    if (uLit > 0.5) {
      // Shade the sprite as a ball of vapour: wrapped sunlight, sky fill, and a bright rim when
      // the sun stands behind it.
      vec3 n = normalize(vec3(vOff, 0.8));
      float wrap = dot(n, uSunView) * 0.5 + 0.5;
      float back = pow(max(-uSunView.z, 0.0), 3.0) * (1.0 - t.a * 0.6);
      c *= t.r * (uAmbient + uSun * (0.25 + 0.75 * wrap * wrap + back * 0.7));
    } else c *= 0.5 + t.r;
    gl_FragColor = vec4(c, a);
  }
`;class ta{mesh;uniforms;list=[];pos;col;motion;extra;geometry=new yx;max;constructor(t,e,n){this.max=t;const s=new tn(2,2);this.geometry.index=s.index,this.geometry.setAttribute("position",s.getAttribute("position")),this.geometry.setAttribute("uv",s.getAttribute("uv")),this.pos=new mi(new Float32Array(t*4),4),this.col=new mi(new Float32Array(t*4),4),this.motion=new mi(new Float32Array(t*4),4),this.extra=new mi(new Float32Array(t*3),3);for(const r of[this.pos,this.col,this.motion,this.extra])r.setUsage(yf);this.geometry.setAttribute("iPos",this.pos),this.geometry.setAttribute("iColor",this.col),this.geometry.setAttribute("iMotion",this.motion),this.geometry.setAttribute("iExtra",this.extra),this.uniforms={uMap:{value:e},uDepth:{value:null},uResolution:{value:new gt(1,1)},uSun:{value:new Lt},uAmbient:{value:new Lt},uSunView:{value:new L(0,1,0)},uLit:{value:n?0:1},uNear:{value:.5},uFar:{value:2e4},uSoft:{value:0}},this.mesh=new ce(this.geometry,new Fe({uniforms:this.uniforms,vertexShader:Xx,fragmentShader:qx,transparent:!0,depthWrite:!1,blending:n?ji:yi})),this.mesh.frustumCulled=!1,this.mesh.layers.set(2)}add(t){this.list.length>=this.max&&this.list.shift(),this.list.push({vx:0,vy:0,vz:0,age:0,grow:0,r:1,g:1,b:1,a:1,gravity:0,drag:0,wind:0,spin:Math.random()*6.3,stretch:0,tile:Hi,floor:-1e4,delay:0,...t})}update(t,e,n){let s=0,r=0;for(let o=0;o<this.list.length;o++){const a=this.list[o];if(a.delay>0){a.delay-=t,this.list[s++]=a;continue}if(a.age+=t,a.age>=a.life)continue;const c=Math.max(0,1-a.drag*t);a.vx=a.vx*c+(e-a.vx)*Math.min(1,a.wind*t),a.vz=a.vz*c+(n-a.vz)*Math.min(1,a.wind*t),a.vy=a.vy*c-a.gravity*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.size+=a.grow*t,a.grow*=Math.max(0,1-t*.7),this.list[s++]=a;const l=a.age/a.life;this.pos.setXYZW(r,a.x,a.y,a.z,a.size),this.col.setXYZW(r,a.r,a.g,a.b,a.a*Math.min(1,l*14)*(1-l*l)),this.motion.setXYZW(r,a.vx,a.vy,a.vz,a.spin+a.age*.15),this.extra.setXYZ(r,a.stretch,a.tile,a.floor),r++}this.list.length=s,this.geometry.instanceCount=r,this.pos.needsUpdate=this.col.needsUpdate=this.motion.needsUpdate=this.extra.needsUpdate=!0}dispose(){this.geometry.dispose(),this.mesh.material.dispose()}}class Yx{target=new Ye(1024,1024,{depthBuffer:!1});centre=new gt;size=700;list=[];scene=new Vs;camera=new ds(-350,350,350,-350,0,10);mesh;dummy=new _e;alpha;max=1600;constructor(t){const e=new tn(2,2);this.alpha=new mi(new Float32Array(this.max),1),e.setAttribute("iAlpha",this.alpha),this.mesh=new ti(e,new Fe({uniforms:{uMap:{value:t}},vertexShader:"attribute float iAlpha; varying vec2 vUv; varying float vA; void main(){ vUv = uv; vA = iAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D uMap; varying vec2 vUv; varying float vA; void main(){ gl_FragColor = vec4(vec3(texture2D(uMap, clamp(vUv, 0.02, 0.98) * 0.5).a * vA), 1.0); }",transparent:!0,depthTest:!1,depthWrite:!1,blending:ji,side:Ae}),this.max),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.camera.position.set(0,-5,0),this.camera.up.set(0,0,1),this.camera.lookAt(0,0,0)}add(t,e,n,s,r,o){this.list.length>=this.max&&this.list.shift(),this.list.push({x:t,z:e,size:n,grow:o,age:0,life:r,strength:s})}render(t,e,n,s){this.centre.set(e,n);let r=0;for(const a of this.list)a.age+=s,!(a.age>=a.life)&&(a.size+=a.grow*s,this.list[r]=a,this.dummy.position.set(a.x-e,0,a.z-n),this.dummy.rotation.set(Math.PI/2,0,(a.x+a.z)%6.3),this.dummy.scale.setScalar(a.size),this.dummy.updateMatrix(),this.mesh.setMatrixAt(r,this.dummy.matrix),this.alpha.setX(r,a.strength*Math.pow(1-a.age/a.life,1.5)*Math.min(1,a.age*5)),r++);this.list.length=r,this.mesh.count=r,this.mesh.instanceMatrix.needsUpdate=!0,this.alpha.needsUpdate=!0;const o=t.getRenderTarget();t.setRenderTarget(this.target),t.setClearColor(0,0),t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(o)}dispose(){this.target.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const xh=320,$x=[-1,1],jx=[-.25,.05,.3];class Kx{group=new qe;solids=new qe;wake;flash=0;shake=0;atlas=Hx();smoke;glow;spray;balls;splinters;shards=[];crates;rain;rainUniforms={uTime:{value:0},uCentre:{value:new L},uSlant:{value:new gt},uColour:{value:new Lt}};bolt;boltLife=0;lamps=[];lamp=0;gulls;trail;markers;dummy=new _e;rng=new vn(5150);sunView=new L;wakeClock=0;density;constructor(t,e){this.density=t,this.smoke=new ta(Math.round(1800*t),this.atlas,!1),this.glow=new ta(Math.round(1100*t),this.atlas,!0),this.spray=new ta(Math.round(2600*t),this.atlas,!1);for(const h of[this.smoke,this.glow,this.spray])h.uniforms.uSoft.value=e?1:0;this.wake=new Yx(this.atlas),this.group.add(this.smoke.mesh,this.spray.mesh,this.glow.mesh),this.balls=new ti(new ps(.24,10,8),new Te({color:1513242,roughness:.45,metalness:.8}),400),this.splinters=new ti(new gn(1,1,1),new Te({color:9071172,roughness:.9}),xh),this.crates=new ti(new gn(1.3,1.1,1.3),new Te({color:9268031,roughness:.85,emissive:3811334}),40);for(const h of[this.balls,this.splinters,this.crates])h.frustumCulled=!1,h.count=0,h.castShadow=h!==this.balls,this.solids.add(h);const n=Math.round(3600*t),s=new Float32Array(n*6),r=new Float32Array(n*2);for(let h=0;h<n;h++){const u=this.rng.range(0,90),d=this.rng.range(0,50),p=this.rng.range(0,90);s.set([u,d,p,u,d,p],h*6),r[h*2+1]=1}const o=new ge;o.setAttribute("position",new Se(s,3)),o.setAttribute("aTail",new Se(r,1)),this.rain=new gi(o,new Fe({uniforms:this.rainUniforms,vertexShader:`attribute float aTail; uniform float uTime; uniform vec3 uCentre; uniform vec2 uSlant; varying float vA;
        void main(){
          vec3 p = position + vec3(uSlant.x * uTime, -34.0 * uTime, uSlant.y * uTime);
          vec3 box = vec3(90.0, 50.0, 90.0);
          p = mod(p - uCentre + box * 0.5, box) + uCentre - box * 0.5;
          p -= aTail * vec3(uSlant.x, -34.0, uSlant.y) * 0.035;
          vec4 mv = viewMatrix * vec4(p, 1.0);
          // Near drops are bright streaks, far ones only a veil.
          vA = (1.0 - aTail * 0.8) * mix(1.0, 0.35, smoothstep(6.0, 45.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:"uniform vec3 uColour; varying float vA; void main(){ gl_FragColor = vec4(uColour, 0.3 * vA); }",transparent:!0,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.layers.set(2),this.group.add(this.rain),this.bolt=new gi(new ge,new Jr({color:new Lt(14,16,24)})),this.bolt.geometry.setAttribute("position",new Se(new Float32Array(600),3)),this.bolt.frustumCulled=!1,this.bolt.layers.set(2),this.bolt.visible=!1,this.group.add(this.bolt);for(let h=0;h<4;h++){const u=new vx(16756832,0,140,1.6);u.layers.enableAll(),this.lamps.push(u),this.group.add(u)}const a=new ge;a.setAttribute("position",new Kt([0,0,.3,-1.3,.35,-.2,0,0,-.15,0,0,.3,0,0,-.15,1.3,.35,-.2],3)),a.computeVertexNormals(),this.gulls=new ti(a,new Te({color:14210248,side:Ae,roughness:.8}),24),this.gulls.frustumCulled=!1,this.solids.add(this.gulls),this.trail=new gi(new ge,new Jr({color:16767370,transparent:!0,opacity:.75,depthWrite:!1})),this.trail.geometry.setAttribute("position",new Se(new Float32Array(1200),3)),this.trail.frustumCulled=!1,this.trail.layers.set(2),this.group.add(this.trail),this.markers=new qe;const c=new Sn(1.6,1.6,60,12,1,!0);c.translate(0,30,0);const l=new ao({color:new Lt(1.6,1.1,.4),transparent:!0,opacity:.16,depthWrite:!1,side:Ae,blending:ji});for(let h=0;h<3;h++){const u=new ce(c,l);u.layers.set(2),u.visible=!1,this.markers.add(u)}this.group.add(this.markers),this.solids.traverse(h=>h.layers.set(1))}setScene(t,e,n,s,r){for(const o of[this.smoke,this.glow,this.spray])o.uniforms.uDepth.value=t,o.uniforms.uResolution.value.set(e,n),o.uniforms.uNear.value=s,o.uniforms.uFar.value=r}light(t,e,n,s,r=16756832){const o=this.lamps[this.lamp++%this.lamps.length];o.position.set(t,e,n),o.color.setHex(r),o.intensity=s}shard(t,e,n,s,r){this.shards.length>=xh&&this.shards.shift();const o=this.rng;this.shards.push({p:new L(t,e,n),v:new L(o.range(-1,1)*s,o.range(.3,1.4)*s,o.range(-1,1)*s),r:new rn(o.range(0,6),o.range(0,6),o.range(0,6)),spin:o.range(-11,11),age:0,sx:r?o.range(.14,.26):o.range(.04,.12),sy:r?o.range(.05,.09):o.range(.03,.07),sz:r?o.range(.6,1.5):o.range(.2,.7),afloat:0})}splash(t,e,n,s){const r=this.rng,o=Math.sqrt(s),a=Math.ceil(20*s*this.density);for(let l=0;l<a;l++){const h=r.range(9,24)*o;this.spray.add({x:t+r.range(-.5,.5)*s,y:n+.1,z:e+r.range(-.5,.5)*s,vx:r.range(-1.4,1.4),vy:h,vz:r.range(-1.4,1.4),gravity:17,drag:.5,wind:.15,life:r.range(.9,1.9),size:r.range(.35,.9)*s,grow:1.1*s,a:.95,tile:As,stretch:.11,floor:n,delay:r.range(0,.12)})}const c=Math.ceil(16*s*this.density);for(let l=0;l<c;l++){const h=r.range(0,6.283),u=r.range(3,8)*o;this.spray.add({x:t+Math.cos(h)*.6,y:n+.1,z:e+Math.sin(h)*.6,vx:Math.cos(h)*u,vy:r.range(4,10)*o,vz:Math.sin(h)*u,gravity:15,drag:.7,life:r.range(.6,1.3),size:r.range(.12,.3)*s,a:.9,tile:As,stretch:.16,floor:n})}for(let l=0;l<Math.ceil(5*s*this.density);l++)this.spray.add({x:t+r.range(-1,1),y:n+r.range(1,3)*o,z:e+r.range(-1,1),vy:r.range(1,4)*o,gravity:1.5,drag:1.2,wind:.5,life:r.range(2,4),size:1.2*s,grow:2.6*s,a:.32,tile:Ln,floor:n,delay:.25});this.wake.add(t,e,2*s,1.3,2.2,7*o),this.wake.add(t,e,3.2*s,.5,6.5,1.4)}event(t,e,n){const s=st(1-n.position.distanceTo(this.dummy.position.set(t.x,t.y,t.z))/220,0,1),r=this.rng,o=this.density;switch(t.kind){case"fire":{const a=Math.sin(t.size),c=Math.cos(t.size);this.glow.add({x:t.x+a*.8,y:t.y,z:t.z+c*.8,life:.09,size:1.9,grow:10,r:14,g:9,b:4});for(let l=0;l<Math.ceil(5*o);l++){const h=r.range(22,46);this.glow.add({x:t.x+a*.6,y:t.y,z:t.z+c*.6,vx:a*h+r.range(-4,4),vy:r.range(-2,3),vz:c*h+r.range(-4,4),drag:9,life:r.range(.09,.2),size:r.range(.5,.9),grow:5,r:11,g:4.6,b:1.1,tile:Rr,stretch:.055})}for(let l=0;l<Math.ceil(9*o);l++){const h=r.range(12,40);this.glow.add({x:t.x+a,y:t.y,z:t.z+c,vx:a*h+r.range(-7,7),vy:r.range(-3,7),vz:c*h+r.range(-7,7),drag:2.6,gravity:9,life:r.range(.25,.8),size:r.range(.05,.11),r:9,g:3.6,b:.7,stretch:.05})}for(let l=0;l<Math.ceil(13*o);l++){const h=r.range(3,26),u=r.range(.62,.9);this.smoke.add({x:t.x+a*1.4,y:t.y,z:t.z+c*1.4,vx:a*h+r.range(-1.8,1.8),vy:r.range(-.4,2),vz:c*h+r.range(-1.8,1.8),drag:1.9,wind:.16,life:r.range(4,9),size:r.range(.6,1.1),grow:r.range(2.6,4.4),r:u,g:u,b:u*.97,a:.6,tile:l%3===0?Ln:Hi})}this.light(t.x+a*2,t.y+1,t.z+c*2,1300),this.wake.add(t.x+a*9,t.z+c*9,3.5,.5,1.6,5),this.shake=Math.max(this.shake,s*.5);break}case"splash":this.splash(t.x,t.z,Pe(e.waves,t.x,t.z,e.time),t.size);break;case"hitHull":case"hitMast":case"hitGun":case"hitRudder":case"mastFall":case"collide":case"aground":case"hitLand":{const a=t.kind==="hitLand",c=t.kind==="mastFall"||t.kind==="collide"||t.kind==="aground",l=st(t.size,.2,1.5),h=Math.ceil((c?46:20)*l*o);for(let u=0;u<h;u++)this.shard(t.x+r.range(-.5,.5),t.y+.5,t.z+r.range(-.5,.5),r.range(4,11),!a&&u%4===0);for(let u=0;u<Math.ceil(9*o);u++)this.smoke.add({x:t.x,y:t.y+.3,z:t.z,vx:r.range(-6,6),vy:r.range(0,5),vz:r.range(-6,6),drag:3,wind:.2,life:r.range(1.2,3),size:.5,grow:r.range(2.4,4),r:a?.56:.5,g:a?.5:.4,b:a?.4:.28,a:.55,tile:u%2?Ln:Hi});if(t.kind==="hitGun"||t.kind==="hitHull")for(let u=0;u<Math.ceil(6*o);u++)this.glow.add({x:t.x,y:t.y+.4,z:t.z,vx:r.range(-9,9),vy:r.range(1,9),vz:r.range(-9,9),gravity:12,drag:1.5,life:r.range(.2,.6),size:.06,r:9,g:4,b:.9,stretch:.06});if((t.kind==="collide"||t.kind==="aground")&&this.splash(t.x,t.z,Pe(e.waves,t.x,t.z,e.time),st(t.size*.3,.6,2)),t.kind==="mastFall")for(let u=0;u<Math.ceil(14*o);u++)this.smoke.add({x:t.x+r.range(-2,2),y:t.y+r.range(0,9),z:t.z+r.range(-2,2),vx:r.range(-3,3),vy:r.range(-1,3),vz:r.range(-3,3),gravity:4,drag:1.4,wind:.5,life:r.range(1.5,3),size:r.range(.3,.7),r:.8,g:.75,b:.62,tile:Ln});this.shake=Math.max(this.shake,s*(t.ship===e.player.id?1:.35));break}case"fortDown":case"explode":{const a=Math.min(5,t.size);this.glow.add({x:t.x,y:t.y+1,z:t.z,life:.16,size:3*a,grow:30*a,r:16,g:11,b:6});for(let c=0;c<Math.ceil(12*a*o);c++){const l=r.range(0,6.283),h=r.range(1,7)*a;this.glow.add({x:t.x+r.range(-a,a),y:t.y+r.range(0,a),z:t.z+r.range(-a,a),vx:Math.cos(l)*h,vy:r.range(2,9)*a*.6,vz:Math.sin(l)*h,drag:2.2,gravity:-2,life:r.range(.35,1.1),size:r.range(.6,1.1)*a,grow:3.5*a,r:9,g:3.2,b:.6,tile:c%3===0?Rr:Hi,delay:r.range(0,.12)}),this.smoke.add({x:t.x+r.range(-a,a),y:t.y+1,z:t.z+r.range(-a,a),vx:Math.cos(l)*h*.7,vy:r.range(2,8),vz:Math.sin(l)*h*.7,drag:1,gravity:-1.2,wind:.14,life:r.range(4,10),size:a*.9,grow:2.6*a,r:.1,g:.09,b:.085,a:.85,tile:c%2?Ln:Hi,delay:r.range(.05,.4)})}for(let c=0;c<Math.ceil(26*a*o);c++){const l=r.range(0,6.283),h=r.range(4,22);this.glow.add({x:t.x,y:t.y+1,z:t.z,vx:Math.cos(l)*h,vy:r.range(6,26),vz:Math.sin(l)*h,gravity:11,drag:.5,wind:.2,life:r.range(1.2,3.4),size:r.range(.06,.14),r:9,g:3.4,b:.6,stretch:.05})}for(let c=0;c<Math.ceil(16*a*o);c++)this.shard(t.x+r.range(-a,a),t.y+1,t.z+r.range(-a,a),r.range(8,20),c%3===0);this.light(t.x,t.y+3,t.z,3600*a),this.wake.add(t.x,t.z,3*a,1.2,2.4,26),this.wake.add(t.x,t.z,4.5*a,.75,9,2),this.flash=Math.max(this.flash,s*.25),this.shake=Math.max(this.shake,s*1.2);break}case"ignite":for(let a=0;a<Math.ceil(8*o);a++)this.glow.add({x:t.x+r.range(-1,1),y:t.y+2.5,z:t.z+r.range(-1,1),vy:r.range(3,8),life:r.range(.3,.7),size:r.range(.6,1.2),r:9,g:3.5,b:.7,tile:Rr,stretch:.1});break;case"sink":{const a=Pe(e.waves,t.x,t.z,e.time);for(let c=0;c<5;c++){const l=r.range(0,6.283),h=r.range(0,t.size*.35);this.splash(t.x+Math.cos(l)*h,t.z+Math.sin(l)*h,a,r.range(.8,1.6)),this.wake.add(t.x+Math.cos(l)*h,t.z+Math.sin(l)*h,t.size*.25,1,20,1.5)}for(let c=0;c<Math.ceil(30*o);c++)this.shard(t.x+r.range(-.3,.3)*t.size,a+1.5,t.z+r.range(-.3,.3)*t.size,r.range(3,9),c%2===0);this.shake=Math.max(this.shake,s*.6);break}case"hitSail":for(let a=0;a<Math.ceil(6*o);a++)this.smoke.add({x:t.x,y:t.y,z:t.z,vx:r.range(-5,5),vy:r.range(-1,4),vz:r.range(-5,5),gravity:5,drag:1.6,wind:.6,life:r.range(1,2.2),size:r.range(.14,.4),r:.8,g:.75,b:.62,tile:Ln});break;case"thunder":{const a=this.bolt.geometry.getAttribute("position");let c=t.x,l=t.z,h=620;for(let u=0;u<a.count;u+=2){if(u===90||u===140){const d=u===90?20:44;c=a.getX(d),h=a.getY(d),l=a.getZ(d)}a.setXYZ(u,c,h,l),h>0&&(c+=r.range(-13,13),l+=r.range(-13,13),h-=r.range(u>=90?4:8,18)),a.setXYZ(u+1,c,Math.max(0,h),l)}a.needsUpdate=!0,this.boltLife=.22,this.flash=1,this.glow.add({x:t.x,y:6,z:t.z,life:.25,size:26,grow:60,r:9,g:10,b:14}),this.splash(t.x,t.z,Pe(e.waves,t.x,t.z,e.time),2.5);break}}}update(t,e,n,s,r,o){const a=Math.sin(e.weather.windHeading)*e.weather.windSpeed,c=Math.cos(e.weather.windHeading)*e.weather.windSpeed,l=this.rng,h=this.density;this.flash=Math.max(0,this.flash-n*3.2),this.shake=Math.max(0,this.shake-n*1.8),this.boltLife-=n,this.bolt.visible=this.boltLife>0&&Math.sin(this.boltLife*90)>-.4;for(const f of this.lamps)f.intensity*=Math.pow(.001,n*2.5);this.wakeClock+=n;const u=this.wakeClock>.09;u&&(this.wakeClock=0);let d=!1;for(const f of e.ships){const v=Ht[f.cls],x=Math.sin(f.heading),y=Math.cos(f.heading),D=Math.hypot(f.vx,f.vz),C=(S,M)=>f.x+M*x+S*y,b=(S,M)=>f.z+M*y-S*x;if(u){if(D>.8){this.wake.add(C(0,-v.length*.46),b(0,-v.length*.46),v.beam*.55,st(D/7,.15,1)*.7,16,v.beam*.16);for(const S of $x)this.wake.add(C(S*v.beam*.42,v.length*.26),b(S*v.beam*.42,v.length*.26),1.8,st(D/12,.1,.8),6,1.9),this.wake.add(C(S*v.beam*.2,v.length*.45),b(S*v.beam*.2,v.length*.45),1.3,st(D/9,.1,1),3.5,2.6)}for(const S of jx){const M=(l.next()<.5?-1:1)*v.beam*.46;this.wake.add(C(M,v.length*S),b(M,v.length*S),2.2,.08+D*.012+e.weather.sea*.04,2.4,.8)}}const T=Math.max(0,-f.pitchRate*9)+Math.max(0,D-5)*.12;if(l.next()<T*n*16*h&&f.sinking===0){const S=l.next()<.5?-1:1,M=C(S*v.beam*.22,v.length*.44),R=b(S*v.beam*.22,v.length*.44),I=f.y-.3;for(let U=0;U<6;U++)this.spray.add({x:M,y:f.y+.5,z:R,vx:f.vx*.7+y*S*l.range(1,6),vy:l.range(2,7)+T*1.5,vz:f.vz*.7-x*S*l.range(1,6),gravity:12,wind:.25,drag:.4,life:l.range(.6,1.4),size:l.range(.25,.7),grow:1.4,a:.75,tile:As,stretch:.1,floor:I});T>.9&&this.spray.add({x:M,y:f.y+1.4,z:R,vx:f.vx*.5+a*.2,vy:l.range(1,3),vz:f.vz*.5+c*.2,gravity:1.5,drag:.8,wind:.5,life:l.range(1.6,2.8),size:1.3,grow:3,a:.3,tile:Ln,floor:I})}for(const S of f.fires){const M=C(0,S.at*v.length),R=b(0,S.at*v.length),I=f.y+v.free+.4+S.at*v.length*Math.sin(f.pitch),U=S.heat,H=1.2+U*1.6;if(l.next()<n*34*U*h&&this.glow.add({x:M+l.range(-1,1)*H,y:I+l.range(0,.6),z:R+l.range(-1,1)*H,vx:f.vx+a*.12,vy:l.range(3,7)*(.6+U),vz:f.vz+c*.12,wind:.4,life:l.range(.35,.85),size:l.range(.5,1.3)*(.5+U),grow:-.5,r:5.2,g:1.9,b:.34,tile:Rr,stretch:.12}),l.next()<n*10*U*h&&this.glow.add({x:M+l.range(-1,1)*H,y:I+1,z:R+l.range(-1,1)*H,vx:f.vx+l.range(-2,2),vy:l.range(4,10),vz:f.vz+l.range(-2,2),wind:.5,gravity:2.5,drag:.3,life:l.range(1.2,3),size:l.range(.05,.1),r:9,g:3.2,b:.5,stretch:.05}),l.next()<n*11*U*h){const K=.2-U*.12;this.smoke.add({x:M+l.range(-1,1),y:I+2,z:R+l.range(-1,1),vx:f.vx*.5,vy:l.range(3,7),vz:f.vz*.5,wind:.22,drag:.3,gravity:-.6,life:l.range(6,11),size:1.3,grow:2.8,r:K,g:K*.95,b:K*.9,a:.8,tile:l.next()<.4?Ln:Hi})}d||(d=!0,this.light(M,I+2,R,420*U*l.range(.6,1.25),16747068))}if(f.sinking>0&&f.sinking<30){if(l.next()<n*14*h){const S=l.range(-.4,.4)*v.beam,M=l.range(-.45,.45)*v.length,R=C(S,M),I=b(S,M),U=Pe(e.waves,R,I,e.time);this.spray.add({x:R,y:U+.2,z:I,vx:l.range(-1.5,1.5),vy:l.range(2,7),vz:l.range(-1.5,1.5),gravity:9,life:l.range(.8,1.6),size:l.range(.5,1.2),grow:2.4,a:.7,tile:As,stretch:.08,floor:U}),u&&this.wake.add(R,I,4,1,11,2.2)}l.next()<n*1.6*h&&this.shard(C(l.range(-2,2),l.range(-.4,.4)*v.length),f.y+v.free,b(l.range(-2,2),l.range(-.4,.4)*v.length),l.range(1,4),!0)}}for(const f of He){if(Math.hypot(f.x-s.position.x,f.z-s.position.z)>f.r+450||l.next()>n*5*e.weather.sea)continue;const v=l.range(0,6.3);this.splash(f.x+Math.cos(v)*f.r*1.02,f.z+Math.sin(v)*f.r*1.02,0,st(e.weather.sea*.45,.2,1))}const p=st((e.weather.windSpeed-13)/8,0,1);if(p>0&&l.next()<n*22*p*h){const f=l.range(0,6.283),v=l.range(8,90),x=s.position.x+Math.cos(f)*v,y=s.position.z+Math.sin(f)*v,D=Pe(e.waves,x,y,e.time);D>e.weather.sea*.25&&this.spray.add({x,y:D+.3,z:y,vx:a*.7,vy:l.range(.5,2.5),vz:c*.7,wind:.8,gravity:1.2,drag:.1,life:l.range(1.2,2.6),size:l.range(1,2.2),grow:3,a:.28*p,tile:Ln,floor:D-.4})}let g=0;for(const f of e.balls){if(g>=400)break;this.dummy.position.set(f.x,f.y,f.z),this.dummy.rotation.set(0,0,0),this.dummy.scale.setScalar(f.ammo==="grape"?.45:f.ammo==="chain"?1.5:1),this.dummy.updateMatrix(),this.balls.setMatrixAt(g++,this.dummy.matrix),f.ammo==="shell"&&l.next()<n*40?this.glow.add({x:f.x,y:f.y,z:f.z,vx:f.vx*.2,vy:f.vy*.2,vz:f.vz*.2,life:.25,size:.4,r:8,g:3,b:.6,stretch:.03}):f.ammo!=="grape"&&f.life>11.45&&l.next()<n*26*h&&this.smoke.add({x:f.x,y:f.y,z:f.z,life:.9,size:.2,grow:.9,r:.7,g:.7,b:.7,a:.3,wind:.2})}this.balls.count=g,this.balls.instanceMatrix.needsUpdate=!0;for(let f=this.shards.length-1;f>=0;f--){const v=this.shards[f];if(v.age+=n,v.afloat>0){v.afloat-=n,v.p.x+=a*.012*n,v.p.z+=c*.012*n,v.p.y=Pe(e.waves,v.p.x,v.p.z,e.time)+.02-Math.max(0,1.5-v.afloat)*.5,v.r.x=Math.sin(e.time*1.1+v.spin)*.12,v.r.z=Math.cos(e.time*.9+v.spin*2)*.12,v.afloat<=0&&this.shards.splice(f,1);continue}v.v.y-=9.8*n,v.p.addScaledVector(v.v,n),v.age>.25&&v.v.y<0&&v.p.y<Pe(e.waves,v.p.x,v.p.z,e.time)?v.sz>.9?(this.wake.add(v.p.x,v.p.z,1,.8,3,1),this.spray.add({x:v.p.x,y:v.p.y+.2,z:v.p.z,vy:3,gravity:9,life:.6,size:.4,grow:1.5,a:.7,tile:As,floor:v.p.y}),v.afloat=l.range(14,30),v.r.set(0,v.r.y,0)):this.shards.splice(f,1):(v.r.x+=v.spin*n,v.r.z+=v.spin*.6*n)}for(let f=0;f<this.shards.length;f++){const v=this.shards[f];this.dummy.position.copy(v.p),this.dummy.rotation.copy(v.r),this.dummy.scale.set(v.sx,v.sy,v.sz),this.dummy.updateMatrix(),this.splinters.setMatrixAt(f,this.dummy.matrix)}this.splinters.count=this.shards.length,this.splinters.instanceMatrix.needsUpdate=!0;let _=0;for(const f of e.loot)for(let v=0;v<4&&_<40;v++){const x=f.x+Math.cos(v*2.4)*(2+v),y=f.z+Math.sin(v*2.4)*(2+v);this.dummy.position.set(x,Pe(e.waves,x,y,e.time)+.15,y),this.dummy.rotation.set(Math.sin(e.time*1.3+v)*.25,v,Math.cos(e.time+v*2)*.2),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.crates.setMatrixAt(_++,this.dummy.matrix)}this.crates.count=_,this.crates.instanceMatrix.needsUpdate=!0;let m=He[0];for(const f of He)Math.hypot(f.x-s.position.x,f.z-s.position.z)<Math.hypot(m.x-s.position.x,m.z-s.position.z)&&(m=f);this.gulls.count=r>.3&&e.weather.rain<.4?24:0;for(let f=0;f<this.gulls.count;f++){const v=e.time*(.11+f%5*.014)*(f%3?1:-1)+f*1.9,x=m.r*(.5+f%7*.13);this.dummy.position.set(m.x+Math.cos(v)*x,24+f%9*5+Math.sin(e.time*.6+f)*3,m.z+Math.sin(v)*x),this.dummy.rotation.set(0,-v+(f%3?0:Math.PI),0),this.dummy.scale.set(1,1+Math.sin(e.time*(5+f%4)+f)*1.6,1),this.dummy.updateMatrix(),this.gulls.setMatrixAt(f,this.dummy.matrix)}this.gulls.instanceMatrix.needsUpdate=!0,this.markers.children.forEach((f,v)=>{const x=e.profile.maps[v];f.visible=!!x,x&&f.position.set(x.x,0,x.z)}),this.rainUniforms.uTime.value=e.time%600,this.rainUniforms.uCentre.value.copy(s.position),this.rainUniforms.uSlant.value.set(a*.55,c*.55),this.rainUniforms.uColour.value.copy(o.horizon).multiplyScalar(1.5).addScalar(this.flash*2),this.rain.visible=e.weather.rain>.03,this.rain.geometry.setDrawRange(0,Math.floor(this.rain.geometry.getAttribute("position").count/2*st(e.weather.rain,0,1))*2),this.sunView.copy(o.lightDir).transformDirection(s.matrixWorldInverse);for(let f=0;f<2;f++){const v=f?this.spray:this.smoke;v.uniforms.uSun.value.copy(o.lightColor).multiplyScalar(o.lightPower/Math.PI),v.uniforms.uAmbient.value.copy(o.zenith).lerp(o.horizon,.5).multiplyScalar(.8).addScalar(this.flash*.6),v.uniforms.uSunView.value.copy(this.sunView)}this.smoke.update(n,a,c),this.glow.update(n,a,c),this.spray.update(n,a,c),this.wake.render(t,s.position.x,s.position.z,n)}setTrajectory(t){const e=this.trail.geometry.getAttribute("position"),n=Math.min(e.count,t.length/3);for(let s=0;s<n;s++)e.setXYZ(s,t[s*3],t[s*3+1],t[s*3+2]);e.needsUpdate=!0,this.trail.geometry.setDrawRange(0,n),this.trail.visible=n>1}dispose(){this.smoke.dispose(),this.glow.dispose(),this.spray.dispose(),this.wake.dispose(),this.atlas.dispose();for(const t of[this.group,this.solids])t.traverse(e=>{if(e instanceof ce||e instanceof gi){e.geometry.dispose();for(const n of Array.isArray(e.material)?e.material:[e.material])n.dispose()}})}}function Pl(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ge;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=_h(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][d]);const g=_h(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function _h(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Se(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ei=["round","chain","grape","shell"],Zx=["hull","sails","guns","reload","rudder","pumps"],ii=[{islandId:"gallows",...eo(sn("gallows"),.15,75)},{islandId:"ambergate",...eo(sn("ambergate"),Math.PI*.95,75)}],Jx=110,Iu={round:{each:2,lot:20},chain:{each:3,lot:10},grape:{each:3,lot:10},shell:{each:9,lot:10},timber:{each:4,lot:10},rum:{each:3,lot:10},crew:{each:15,lot:5}},Uu=3,il=i=>[500,1100,2400][i]??0,Qx=i=>250*i*i,Nu=i=>Math.floor(Math.sqrt(Math.max(0,i)/250)),zu={sloop:0,brigantine:1,merchant:1,frigate:2,galleon:3,warship:4};function Fu(){return{gold:450,ship:"sloop",owned:["sloop"],upgrades:{hull:0,sails:0,guns:0,reload:0,rudder:0,pumps:0},ammo:{round:120,chain:30,grape:30,shell:0},timber:30,rum:20,crew:30,morale:75,xp:0,reputation:{crown:0,ledger:10,choir:-20},quest:{step:0,count:0},maps:[],discovered:["gallows"],silenced:[],sunk:0,hp:1,day:1}}const Ou=i=>Math.ceil(ei.reduce((t,e)=>t+i.ammo[e],0)/4+i.timber+i.rum);function t_(i,t){const e=i.profile,{each:n,lot:s}=Iu[t],r=Ht[e.ship];let o=s;if(t==="crew")o=Math.min(s,r.crew-e.crew);else{const a=r.cargo-Ou(e);o=Math.min(s,t==="timber"||t==="rum"?a:a*4)}return o=Math.min(o,Math.floor(e.gold/n)),o<=0?!1:(e.gold-=o*n,t==="crew"?(e.crew+=o,i.player.crew=e.crew):t==="timber"||t==="rum"?e[t]+=o:e.ammo[t]+=o,!0)}const ku=i=>{const t=i.player,e=t.maxHp-t.hp+(1-t.sails)*150+t.masts.reduce((n,s)=>n+(1-s)*140,0)+(1-t.rudderHp)*80+t.gunsLost*20+t.leaks*15;return Math.ceil(e*.45)};function Dl(i){i.hp=i.maxHp,i.sails=1,i.masts=i.masts.map(()=>1),i.rudderHp=1,i.gunsLost=0,i.leaks=0,i.water=0,i.fires=[]}function e_(i){const t=ku(i);return t<=0||i.profile.gold<t?!1:(i.profile.gold-=t,Dl(i.player),!0)}const po=(i,t)=>Math.round(Ht[t].hull*(1+i.upgrades.hull*.12));function n_(i,t){const e=i.profile,n=e.upgrades[t],s=il(n);if(n>=Uu||e.gold<s)return!1;if(e.gold-=s,e.upgrades[t]=n+1,t==="hull"){const r=po(e,e.ship);i.player.hp+=r-i.player.maxHp,i.player.maxHp=r}return!0}function Bu(i,t){return i.owned.includes(t)?"owned":Nu(i.xp)<zu[t]?"rank":i.gold>=Ht[t].price?"ok":"gold"}function yh(i,t){const e=i.profile,n=Bu(e,t);if(n!=="ok"&&n!=="owned")return!1;n==="ok"&&(e.gold-=Ht[t].price,e.owned.push(t)),e.ship=t;const s=i.player,r=n==="owned"?{hp:s.hp/s.maxHp,sails:s.sails,rudder:s.rudderHp}:null;return s.cls=t,s.maxHp=po(e,t),s.masts=Ht[t].masts.map(()=>1),Dl(s),r&&(s.hp=s.maxHp*r.hp,s.sails=r.sails,s.rudderHp=r.rudder),e.crew=Math.min(e.crew,Ht[t].crew),s.crew=e.crew,s.maxCrew=Ht[t].crew,!0}function i_(i,t){const e=i.reputation;t==="choir"?(e.choir-=4,e.ledger+=3,e.crown+=2):t==="ledger"?(e.ledger-=10,e.crown-=5,e.choir+=4):t==="crown"&&(e.crown-=10,e.choir+=5);for(const n of["crown","ledger","choir"])e[n]=st(e[n],-100,100)}const no=[{id:"firstBlood",goal:1,reward:300,islandId:"mangrove"},{id:"ledger",goal:1,reward:250,islandId:"ambergate"},{id:"treasure",goal:1,reward:500,islandId:null},{id:"bastion",goal:1,reward:1500,islandId:"bastion"},{id:"blackreef",goal:2,reward:2500,islandId:"blackreef"},{id:"sovereign",goal:1,reward:1e4,islandId:"crownwatch"}];function xi(i,t){const e=no[i.profile.quest.step];!e||e.id!==t||(i.profile.quest.count+=1,!(i.profile.quest.count<e.goal)&&(i.profile.gold+=e.reward,i.profile.xp+=e.reward,i.profile.quest={step:i.profile.quest.step+1,count:0},i.events.push({kind:"message",x:0,y:0,z:0,size:1,ship:0,key:"msg.questDone",params:{gold:e.reward}})))}function s_(i){if(i===0)return null;const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,256,256),e.fillStyle="#000";const n=new vn(91);for(let s=0;s<i*14;s++){const r=n.range(10,246),o=n.range(20,246),a=n.range(3,6+i*5);e.beginPath();for(let c=0;c<7;c+=.5)e.lineTo(r+Math.cos(c)*a*n.range(.4,1.5),o+Math.sin(c)*a*n.range(.5,1.8));e.fill()}if(i===3)for(let s=0;s<9;s++)e.fillRect(n.range(0,250),n.range(100,220),n.range(3,14),160);return new mu(t)}function ea(i){return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vShipY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShipY = position.y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vShipY;`).replace("#include <color_fragment>",`#include <color_fragment>
float wetHull = 1.0 - smoothstep(0.1, 1.5, vShipY);
diffuseColor.rgb *= 1.0 - wetHull * 0.45;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor *= 1.0 - wetHull * 0.66;`)},i.customProgramCacheKey=()=>"soak",i}function r_(i){return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * max(dot(-normal, directionalLights[0].direction), 0.0) * 0.14;
      #endif`)},i.customProgramCacheKey=()=>"translucent",i}function o_(){const i=vh([104,70,44],4),t=vh([158,124,86],9,14),e=[...Object.values(i),...Object.values(t)],n=_=>{const m=new Te(_);return e.push(m),m},s=new Map,r=[],o={player:{hull:10125938,band:7216152,trim:4863270,sail:[196,180,148]},crown:{hull:5591116,band:12160316,trim:2301726,sail:[216,208,188]},ledger:{hull:13807754,band:3103298,trim:7031340,sail:[206,196,170]},choir:{hull:4866624,band:9275256,trim:1512207,sail:[78,70,66]}},a=[0,1,2,3].map(s_),c=new Map,l=new Map,h=new Map,u=new Jr({color:1314828}),d=n({color:328707,roughness:1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),p=n({color:11832408,roughness:.85}),g=new gt(1.5,1.5);return{rope:u,scar:d,raw:p,get(_){let m=s.get(_);if(!m){const f=o[_],v={...i,roughness:1,vertexColors:!0};m={hull:ea(n({...v,color:f.hull,side:Ae,normalScale:g})),deck:n({...t,color:16777215,roughness:1,vertexColors:!0,normalScale:g}),trim:ea(n({...v,color:f.trim,normalScale:g})),band:ea(n({color:f.band,roughness:.62,normalMap:i.normalMap,roughnessMap:i.roughnessMap,vertexColors:!0,normalScale:g})),cloth:n({color:16777215,roughness:.95,vertexColors:!0}),skin:n({color:11565654,roughness:.8,vertexColors:!0}),gilt:n({color:9071152,roughness:.42,metalness:.9,vertexColors:!0}),iron:n({color:1776670,roughness:.48,metalness:.85,vertexColors:!0}),spar:n({color:6966320,roughness:.74,normalMap:i.normalMap,vertexColors:!0}),window:n({color:1709064,roughness:.15,metalness:.4,emissive:16753479,emissiveIntensity:0,vertexColors:!0}),dark:n({color:657414,roughness:.95,vertexColors:!0})},r.push(m.window),s.set(_,m)}return m},sail(_,m){const f=`${_}:${m}`;let v=c.get(f);if(!v){let x=l.get(_);x||(x=zx(o[_].sail,13),l.set(_,x),e.push(x)),v=r_(n({map:x,roughness:.93,side:Ae,alphaMap:a[m]??null,alphaTest:m?.5:0,bumpMap:x,bumpScale:1.4,emissive:16777215,emissiveMap:x,emissiveIntensity:.03})),c.set(f,v)}return v},flag(_){let m=h.get(_);if(!m){const f=Wx(_);e.push(f),m=n({map:f,roughness:.9,side:Ae}),h.set(_,m)}return m},setNight(_){for(const m of r)m.emissiveIntensity=_*2.4;for(const m of c.values())m.emissiveIntensity=.03*(1-_*.8)},dispose(){for(const _ of e)_.dispose();for(const _ of a)_?.dispose();u.dispose()}}}class ss{parts=new Map;m=new Zt;q=new cs;up=new L(0,1,0);add(t,e,n=1){const s=e.index?e.toNonIndexed():e;s!==e&&e.dispose();const r=s.getAttribute("position").count;s.getAttribute("uv")||s.setAttribute("uv",new Se(new Float32Array(r*2),2)),s.getAttribute("color")||s.setAttribute("color",new Se(new Float32Array(r*3).fill(n),3)),s.getAttribute("normal")||s.computeVertexNormals();for(const a of Object.keys(s.attributes))["position","normal","uv","color"].includes(a)||s.deleteAttribute(a);let o=this.parts.get(t);o||this.parts.set(t,o=[]),o.push(s)}box(t,e,n,s,r,o,a,c=0,l=1,h=0,u=0){const d=new gn(e,n,s),p=d.getAttribute("uv"),g=[s,n,s,n,e,s,e,s,e,n,e,n];for(let _=0;_<p.count;_++){const m=Math.floor(_/4);p.setXY(_,p.getX(_)*g[m*2]/3,p.getY(_)*g[m*2+1]/3)}d.applyMatrix4(this.m.compose(new L(r,o,a),this.q.setFromEuler(new rn(h,c,u)),new L(1,1,1))),this.add(t,d,l)}rod(t,e,n,s,r,o=8,a=1){const c=new L().subVectors(n,e),l=c.length(),h=new Sn(r,s,l,o,1);h.applyMatrix4(this.m.compose(new L().addVectors(e,n).multiplyScalar(.5),this.q.setFromUnitVectors(this.up,c.normalize()),new L(1,1,1))),this.add(t,h,a)}build(t,e=!0){const n=new qe;for(const[s,r]of this.parts){const o=Pl(r,!1);for(const c of r)c.dispose();if(!o)continue;const a=new ce(o,t[s]);a.castShadow=e,a.receiveShadow=e,n.add(a)}return this.parts.clear(),n}}const xt=(i,t,e)=>new L(i,t,e),fe=(i,t)=>i.free+Math.max(0,t-.25)*i.free*.9+Math.max(0,-t-.25)*i.free*.3,Ys=(i,t)=>t<-.24?i.castle:0,Ls=(i,t)=>-i.draft*(1-Ze(.3,.52,t)*.75-Ze(-.35,-.52,t)*.35);function Re(i,t,e){const n=fe(i,t)+Ys(i,t)+.95,s=Ls(i,t);let r;return e<0?r=.1+.83*Math.pow(st((e-s)/-s,0,1),.42):e<i.free*.55?r=.93+.07*(e/(i.free*.55)):r=1-.13*st((e-i.free*.55)/Math.max(1,n-i.free*.55),0,1),i.beam/2*qs(t)*r}function Pr(i,t,e,n,s,r,o,a,c){const l=Math.max(2,Math.round((n-e)*48)),h=[],u=[],d=[],p=[];for(let _=0;_<=l;_++){const m=Ce(e,n,_/l),f=s(m),v=r(m);for(let x=0;x<=a;x++){const y=Ce(f,v,x/a);h.push(t*(Re(i,m,y)+o),y,m*i.length),u.push(m*i.length/6,y/2.4),d.push(...c(y,m))}}for(let _=0;_<l;_++)for(let m=0;m<a;m++){const f=_*(a+1)+m,v=f+a+1;t>0?p.push(f,f+1,v,f+1,v+1,v):p.push(f,v,f+1,f+1,v,v+1)}const g=new ge;return g.setAttribute("position",new Kt(h,3)),g.setAttribute("uv",new Kt(u,2)),g.setAttribute("color",new Kt(d,3)),g.setIndex(p),g.computeVertexNormals(),g}function Mh(i,t,e,n){const s=Math.max(2,Math.round((e-t)*40)),r=[],o=[],a=[],c=[];for(let h=0;h<=s;h++){const u=Ce(t,e,h/s),d=Re(i,u,n(u))-.12;for(let p=0;p<=4;p++){const g=-d+p/4*2*d;r.push(g,n(u)+(1-Math.pow(p/2-1,2))*.12,u*i.length),o.push(u*i.length/7,g/3.5);const _=p===0||p===4?.55:1;a.push(_,_,_)}}for(let h=0;h<s;h++)for(let u=0;u<4;u++){const d=h*5+u;c.push(d,d+5,d+1,d+1,d+5,d+6)}const l=new ge;return l.setAttribute("position",new Kt(r,3)),l.setAttribute("uv",new Kt(o,2)),l.setAttribute("color",new Kt(a,3)),l.setIndex(c),l.computeVertexNormals(),l}function Sh(i,t,e,n){const s=i.index?i.toNonIndexed():i;s!==i&&i.dispose();const r=s.getAttribute("position").count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([t,e,n],a*3);return s.setAttribute("color",new Se(o,3)),s}function na(i,t,e,n,s,r){const o=[[.82,.78,.68],[.5,.2,.17],[.22,.3,.42],[.62,.55,.4],[.3,.28,.26]],a=t.pick(o),c=t.range(.92,1.06),l=(h,u,d,p)=>(h.rotateX(r),h.translate(e+u,n+d*c,s+p),h);i.add("dark",l(new gn(.3,.86,.2),0,.43,0),2.2),i.add("cloth",Sh(l(new Sn(.17,.2,.62,6),0,1.16,0),a[0],a[1],a[2]));for(const h of[-1,1])i.add("cloth",Sh(l(new gn(.1,.58,.12),h*.25,1.14,.04),a[0]*.9,a[1]*.9,a[2]*.9));i.add("skin",l(new ps(.125,7,6),0,1.6,0)),t.chance(.6)&&i.add("dark",l(new Sn(.2,.22,.07,8),0,1.72,0),t.chance(.5)?2:6)}function Hu(i,t,e=!0){const n=new ss,s=i.length,r=new vn(s*7),o=b=>{if(b<.15)return[.42,.52,.42];const S=(b<.7?.62:1)*(.88+r.next()*.2);return[S,S,S]},a=b=>fe(i,b)+Ys(i,b)+.95;for(const b of[-1,1]){for(const[T,S]of[[-.5,-.2401],[-.24,.5]])n.add("hull",Pr(i,b,T,S,M=>Ls(i,M),a,0,14,o)),n.add("trim",Pr(i,b,T,S,M=>a(M)-.08,M=>a(M)+.14,.1,1,()=>[1,1,1]));n.add("band",Pr(i,b,-.5,.49,()=>i.free*.36,()=>i.free*.92,.045,2,()=>[1,1,1]));for(const T of[.28,.98])n.add("trim",Pr(i,b,-.5,.49,()=>i.free*T,()=>i.free*T+.2,.13,1,()=>[.8,.8,.8]))}n.add("deck",Mh(i,-.24,.47,b=>fe(i,b))),n.add("deck",Mh(i,-.5,-.24,b=>fe(i,b)+i.castle));const c=-s/2,l=fe(i,-.5)+i.castle+.95,h=new co,u=12;for(let b=0;b<=u;b++){const T=Ce(Ls(i,-.5),l,b/u);b===0?h.moveTo(Re(i,-.5,T),T):h.lineTo(Re(i,-.5,T),T)}for(let b=u;b>=0;b--){const T=Ce(Ls(i,-.5),l,b/u);h.lineTo(-Re(i,-.5,T),T)}const d=new js(h);d.translate(0,0,c);const p=d.getAttribute("uv");for(let b=0;b<p.count;b++)p.setXY(b,p.getX(b)/6,p.getY(b)/2.4);n.add("hull",d,.85);const g=Re(i,-.5,i.free)*2,_=i.castle>2?2:1;for(let b=0;b<_;b++){const T=fe(i,-.5)+i.castle-.85-b*1.7,S=Math.max(2,Math.floor(g/1.25));for(let M=0;M<S;M++){const R=-g*.4+g*.8*M/(S-1);n.box("window",.6,.85,.08,R,T,c-.06),n.box("gilt",.74,.09,.12,R,T+.5,c-.08),n.box("gilt",.74,.09,.12,R,T-.5,c-.08),n.box("gilt",.04,.85,.1,R,T,c-.1)}n.box("gilt",g*.94,.16,.24,0,T-.75,c-.08)}const m=Re(i,-.24,i.free+1)*2-.3;n.box("trim",m,i.castle,.2,0,i.free+i.castle/2,-.24*s),n.box("dark",1.1,Math.min(1.7,i.castle),.06,0,i.free+Math.min(1.7,i.castle)/2,-.24*s+.11);for(const b of[-m*.3,m*.3])n.box("window",.7,.55,.06,b,i.free+i.castle*.58,-.24*s+.11);const f=Math.ceil(i.castle/.35);for(let b=0;b<f;b++)for(const T of[-m*.42,m*.42])n.box("deck",1.1,.12,.34,T,i.free+.16+b*i.castle/f,-.24*s+(f-b)*.33);for(let b=-m/2;b<=m/2;b+=.9)n.rod("trim",xt(b,i.free+i.castle,-.24*s),xt(b,i.free+i.castle+.95,-.24*s),.06,.05,6);n.box("trim",m,.1,.14,0,i.free+i.castle+.95,-.24*s);for(const[b,T,S]of[[.1,2.2,2.6],[-.08,1.8,2.2]]){const M=fe(i,b)+.2;n.box("trim",T,.34,S,0,M,b*s);for(let R=-3;R<=3;R++)n.box("dark",.12,.06,S-.3,R*(T-.3)/7,M+.18,b*s)}n.rod("spar",xt(0,i.free,s*.3),xt(0,i.free+1.15,s*.3),.55,.42,10);for(let b=0;b<6;b++){const T=b/6*Math.PI*2;n.rod("spar",xt(0,i.free+.9,s*.3),xt(Math.cos(T)*1.5,i.free+.9,s*.3+Math.sin(T)*1.5),.06,.05,5)}const v=Math.round(s/4);for(let b=0;b<v;b++){const T=r.range(-.18,.34),M=(r.chance(.5)?-1:1)*r.range(.25,.55)*(Re(i,T,i.free)-1),R=fe(i,T);if(r.chance(.55)){n.rod("spar",xt(M,R,T*s),xt(M,R+.95,T*s),.36,.36,10,.9);for(const I of[.18,.76])n.rod("iron",xt(M,R+I,T*s),xt(M,R+I+.08,T*s),.385,.385,10)}else n.box("trim",.8,.7,.9,M,R+.35,T*s,r.range(0,1.5),1.3)}const x=-.36*s,y=fe(i,-.36)+i.castle;n.box("trim",.24,1,.3,0,y+.5,x),n.box("gilt",.4,.35,.4,0,y+.85,x+1.1);const D=new Os(.72,.06,6,24);D.translate(0,y+1.25,x-.2),n.add("spar",D);for(let b=0;b<8;b++){const T=b/8*Math.PI*2;n.rod("spar",xt(0,y+1.25,x-.2),xt(Math.cos(T)*.95,y+1.25+Math.sin(T)*.95,x-.2),.04,.035,5)}if(e){na(n,r,0,y,x-1.05,.05),na(n,r,.4,fe(i,.4),.4*s,-.1);const b=st(Math.round(i.crew/11),3,20);for(let T=0;T<b;T++){const S=r.range(-.46,.36),M=S<-.24,R=r.chance(.5)?-1:1,I=fe(i,S)+(M?i.castle:0),U=Re(i,S,I)-.75;na(n,r,R*(r.chance(.65)?U:r.range(.2,.7)*U),I+.1,S*s,r.range(-.12,.12))}}if(s>28){const b=new ps(1,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2);b.scale(.85,.6,2.5),b.translate(0,fe(i,0)+1.05,0*s),n.add("trim",b,1.25);for(const T of[-1.4,1.4])n.box("spar",2,.14,.2,0,fe(i,0)+.45,T)}for(const b of i.masts)for(const T of[-1,1]){const S=b.at-.04,M=fe(i,b.at)+Ys(i,b.at)+.25;n.box("trim",.5,.1,s*.1,T*(Re(i,S,M)+.22),M,S*s);for(let R=0;R<5;R++)n.rod("iron",xt(T*(Re(i,S,M)+.3),M+.05,b.at*s-R*s*.019-.2),xt(T*(Re(i,S,M)+.3),M+.5,b.at*s-R*s*.019-.2),.07,.07,5)}for(const b of[-1,1]){const T=new Os(.42+s/140,.07,5,14,Math.PI*1.5);T.rotateY(Math.PI/2),T.translate(b*.22,fe(i,.5)+.15,s*.52),n.add("gilt",T)}for(const b of[-g*.38,g*.38])n.rod("iron",xt(b,l,c),xt(b,l+1.1,c-.3),.06,.05,5),n.box("window",.34,.5,.34,b,l+1.3,c-.3),n.box("gilt",.48,.1,.48,b,l+1.6,c-.3);n.box("trim",.28,i.draft+i.free*.5,1.3,0,(i.free*.5-i.draft)/2,c-.6),n.rod("trim",xt(0,Ls(i,.46),s*.46),xt(0,fe(i,.5)+.9,s*.5),.34,.26,6),n.rod("spar",xt(0,fe(i,.42)+.4,s*.4),xt(0,fe(i,.5)+s*.17,s*.74),s*.0085,s*.004,8),n.rod("gilt",xt(0,i.free*.45,s*.49),xt(0,fe(i,.5)+.5,s*.545),.16,.34,7);const C=new $s(.34,1);C.translate(0,fe(i,.5)+.85,s*.555),n.add("gilt",C);for(const b of[-1,1]){const S=b*(Re(i,.34,i.free*.6)+.3),M=i.free*.75,R=.34*s,I=.5+s/60;n.rod("iron",xt(S,M+I,R),xt(S,M-I,R),.09,.09,6),n.rod("spar",xt(S,M+I*.8,R-I*.6),xt(S,M+I*.8,R+I*.6),.09,.09,6);const U=new Os(I*.7,.1,5,12,Math.PI);U.rotateY(Math.PI/2),U.rotateX(Math.PI),U.translate(S,M-I*.35,R),n.add("iron",U)}return n.build(t)}function wh(i,t,e){const n=new ss,s=new ss,r=.55+i.length/90;for(let o=0;o<i.guns;o++){const a=-.3+.6*(o+.5)/i.guns,c=a*i.length,l=i.free*.66,h=t*Re(i,a,l);n.box("dark",.16,.8*r,.9*r,h+t*.04,l,c),n.box("band",.1,.62*r,.92*r,h+t*.42,l+.7*r,c,0,1,0,t*.95),s.rod("iron",xt(h-t*.6,l,c),xt(h+t*r*.95,l,c),.2*r,.13*r,8),s.rod("iron",xt(h+t*r*.82,l,c),xt(h+t*r,l,c),.17*r,.17*r,8)}return{ports:n.build(e),guns:s.build(e)}}function Dr(i,t,e,n){const o=new tn(1,1,14,12),a=o.getAttribute("position"),c=new Float32Array(a.count),l=new L,h=new L;for(let d=0;d<a.count;d++){const p=a.getX(d)+.5,g=.5-a.getY(d);l.lerpVectors(i[0],i[1],p),h.lerpVectors(i[2],i[3],p),l.lerp(h,g),a.setXYZ(d,l.x,l.y,l.z),c[d]=Math.pow(Math.sin(p*Math.PI),.8)*Math.sin(Math.PI*Math.pow(g,.9)*.74)}o.computeVertexNormals();const u=new ce(o,t);return u.castShadow=!0,u.receiveShadow=!0,{mesh:u,base:Float32Array.from(a.array),weight:c,belly:e,phase:n}}const Lr=36;class a_{root=new qe;cls;masts=[];guns;flags=[];damageLevel=0;shadows=!0;holes;slivers;scars=0;dummy=new _e;local=new L;rng=new vn(77);mats;faction;spec;constructor(t,e,n){this.cls=t,this.mats=n,this.faction=e;const s=this.spec=Ht[t],r=n.get(e);this.root.rotation.order="YXZ",this.root.add(Hu(s,r));const o=wh(s,1,r),a=wh(s,-1,r);this.guns={port:o.guns,starboard:a.guns},this.root.add(o.ports,a.ports,o.guns,a.guns),s.masts.forEach((l,h)=>this.addMast(l,h,r));const c=new co;for(let l=0;l<14;l++){const h=l/14*Math.PI*2,u=l%2?this.rng.range(.45,.7):this.rng.range(.85,1.25);l===0?c.moveTo(Math.cos(h)*u,Math.sin(h)*u*.7):c.lineTo(Math.cos(h)*u,Math.sin(h)*u*.7)}this.holes=new ti(new js(c),n.scar,Lr),this.slivers=new ti(new gn(.07,.05,1),n.raw,Lr*4);for(const l of[this.holes,this.slivers])l.count=0,l.frustumCulled=!1,this.root.add(l);this.root.traverse(l=>l.layers.set(1))}addMast(t,e,n){const s=this.spec,r=s.length,o=new qe,a=new qe,c=t.at*r,l=fe(s,t.at)+Ys(s,t.at);o.position.set(0,l,c),o.add(a);const h=t.height,u=r*.0085+.08,d=new ss,p=new ss,g=[],_=[];d.rod("spar",xt(0,-s.free,0),xt(0,h*.62,0),u,u*.78,10),d.rod("spar",xt(0,h*.57,.28),xt(0,h,.28),u*.6,u*.25,8);const m=h*.57;d.box("trim",u*7,.16,u*5,0,m,.1);for(const T of[.12,.28,.44])d.rod("iron",xt(0,h*T,0),xt(0,h*T+.14,0),u*1.08,u*1.08,10);if(t.squares>0){const T=s.beam*1.55*(.82+h/260);let S=h*.2;const M=h*.96-S;for(let R=0;R<t.squares;R++){const I=M/t.squares*(t.squares===4?[1.3,1.12,.92,.66][R]:t.squares===3?[1.22,1.02,.76][R]:[1.15,.85][R]),U=T*(1-R*.17),H=T*(1-(R+1)*.17)+.5,K=S+I;p.rod("spar",xt(-H/2-.6,K,.62),xt(H/2+.6,K,.62),u*.2,u*.2,6),p.rod("spar",xt(0,K,.62),xt(H/2+.6,K,.62),u*.3,u*.14,6),p.rod("spar",xt(0,K,.62),xt(-H/2-.6,K,.62),u*.3,u*.14,6);for(const et of[-1,1])_.push(et*(H/2+.5),K,.62,0,K+I*.42,.3),_.push(et*U/2,S+.5,.75,et*(U/2+.3),S-.1,.62),_.push(et*(H/2+.55),K,.62,et*s.beam*.42,1.2-h*.02,-r*.2);const q=Dr([xt(-H/2,K-.15,.75),xt(H/2,K-.15,.75),xt(-U/2,S+.5,.75),xt(U/2,S+.5,.75)],this.mats.sail(this.faction,0),I*.24,e*1.7+R);g.push(q),a.add(q.mesh),S=K+.15}}else{const T=r*.34,S=2.6,M=h*.66,R=h*.9;p.rod("spar",xt(0,S,-.2),xt(0,S+.3,-T),u*.45,u*.3,8),p.rod("spar",xt(0,M,-.2),xt(0,R,-T*.7),u*.35,u*.2,8);const I=Dr([xt(0,M-.2,-.5),xt(0,R-.2,-T*.68),xt(0,S+.35,-.5),xt(0,S+.6,-T*.96)],this.mats.sail(this.faction,0),r*.075,e*2.3);if(g.push(I),a.add(I.mesh),e===0){const U=r*.72-c,H=Dr([xt(0,h*.93,.4),xt(0,h*.92,.55),xt(0,3,1.4),xt(0,fe(s,.5)-l+r*.15,U)],this.mats.sail(this.faction,0),r*.055,4);g.push(H),a.add(H.mesh)}}const f=[],v=(T,S)=>{f.push(T.x,T.y,T.z,S.x,S.y,S.z)},x=Re(s,t.at,fe(s,t.at))+.15;for(const T of[-1,1]){const S=[];for(let R=0;R<5;R++){const I=xt(T*x,.9,-R*r*.019-.2);S.push(I),v(I,xt(T*u*2.5,m,0))}const M=xt(T*u*2.5,m,0);for(let R=.08;R<.93;R+=.055)v(S[0].clone().lerp(M,R),S[4].clone().lerp(M,R));v(xt(T*x,.9,-r*.1),xt(0,h*.97,.28)),v(xt(T*u*3,m,0),xt(0,h*.95,.28)),v(xt(T*x,.9,-r*.17),xt(0,h*.8,.2)),v(xt(T*x,.9,-r*.21),xt(0,h*.99,.28))}const y=e===0?xt(0,fe(s,.5)-l+r*.14,r*.72-c):xt(0,h*.2,(s.masts[e-1].at-t.at)*r);v(xt(0,h*.98,.28),y),v(xt(0,m,0),y.clone().multiplyScalar(.75).setY(y.y*.75+.5));const D=new gi(new ge,this.mats.rope);if(D.geometry.setAttribute("position",new Kt(f,3)),o.add(d.build(n),D),a.add(p.build(n)),_.length){const T=new gi(new ge,this.mats.rope);T.geometry.setAttribute("position",new Kt(_,3)),a.add(T)}const C=e===(s.masts.length>1?1:0),b=Dr([xt(0,h+1.9,.2),xt(0,h+1.9,-3.4),xt(0,h+.1,.2),xt(0,h+.1,-3.4)],this.mats.flag(this.faction),0,0);C||b.mesh.scale.set(1,.999,.999),b.mesh.visible=C,b.mesh.position.z=.28,this.flags.push(b),o.add(b.mesh),this.root.add(o),this.masts.push({group:o,yardGroup:a,sails:g,square:t.squares>0,fall:0,top:h})}setShadows(t){t!==this.shadows&&(this.shadows=t,this.root.traverse(e=>{e instanceof ce&&(e.castShadow=t)}))}update(t,e,n,s,r){this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(-t.pitch,t.heading,t.roll);for(const d of["port","starboard"]){const p=t.recoil[d],g=p<.12?p/.12:Math.max(0,1-(p-.12)/2.2);this.guns[d].position.x=(d==="port"?-1:1)*g*.75}const o=t.sails>.85?0:t.sails>.6?1:t.sails>.3?2:3;if(o!==this.damageLevel){this.damageLevel=o;for(const d of this.masts)for(const p of d.sails)p.mesh.material=this.mats.sail(this.faction,o)}const a=xe(n-t.heading),c=st(t.sailSet/3,0,1),l=1+(Math.sin(e*.43+t.id)*Math.sin(e*.91+1.3)*.16+Math.sin(e*2.3+t.id*2)*.04)*st(s/10,.4,1.6),h=st(s*l/14,.25,1.3)*t.trimEfficiency,u=Ze(2.1,2.9,Math.abs(a))+(1-t.trimEfficiency)*.8;this.masts.forEach((d,p)=>{const g=(t.masts[p]??0)<=0;d.fall=st(d.fall+(g?r*(.15+d.fall*1.4):-r*3),0,1),d.group.rotation.z=d.fall*1.38*(p%2?-1:1),d.group.rotation.x=d.fall*-.22,d.yardGroup.rotation.y=d.square?t.yard*.85:st(a*.42,-1.1,1.1)*(1-Math.abs(a)/3.6);for(const v of d.sails){const x=d.square?st(c*1.25-.02,.07,1):c>.05?st(.35+c*.65,.35,1):.045,y=v.mesh.geometry.getAttribute("position"),D=y.array,C=d.square?Math.cos(a-t.yard*.85)>-.2?1:-.35:Math.sin(a)>0?1:-1;let b=-1/0,T=1/0;for(let M=1;M<v.base.length;M+=3)b=Math.max(b,v.base[M]),T=Math.min(T,v.base[M]);const S=d.square?b:T;for(let M=0;M<y.count;M++){const R=v.base[M*3],I=v.base[M*3+1],U=v.base[M*3+2],H=v.weight[M],K=Math.sin(e*9+I*1.3+R*.9+U*.7+v.phase)*u*.45+Math.sin(e*1.7+v.phase+I*.2)*.07+Math.sin(e*5.2-I*.9+v.phase*3)*.035*st(s/12,.2,1.5),q=H*v.belly*x*Math.min(1,x*2.5)*(h*C+K);D[M*3+1]=S+(I-S)*x,d.square?D[M*3+2]=U+q:D[M*3]=R+q}y.needsUpdate=!0,v.mesh.geometry.computeVertexNormals()}const _=this.flags[p];if(!_.mesh.visible)return;_.mesh.rotation.y=a+Math.PI;const m=_.mesh.geometry.getAttribute("position"),f=m.array;for(let v=0;v<m.count;v++){const x=-(_.base[v*3+2]-.2)/3.6;f[v*3]=Math.sin(e*(4+s*.4)-x*6)*x*.5,f[v*3+1]=_.base[v*3+1]-x*x*st(1-s/16,0,.8)}m.needsUpdate=!0,_.mesh.geometry.computeVertexNormals()})}event(t){if(t.kind!=="hitHull"&&t.kind!=="hitGun")return;const e=this.spec;this.root.updateMatrixWorld();const n=this.root.worldToLocal(this.local.set(t.x,t.y,t.z)),s=st(n.z/e.length,-.47,.44),r=n.x>=0?1:-1,o=st(n.y,.3,fe(e,s)+Ys(e,s)+.4),a=this.scars%Lr,c=st(t.size,.4,1.2)*this.rng.range(.4,.62),l=this.dummy;l.position.set(r*(Re(e,s,o)+.05),o,s*e.length),l.rotation.set(0,r*Math.PI/2,this.rng.range(-.5,.5)),l.scale.setScalar(c),l.updateMatrix(),this.holes.setMatrixAt(a,l.matrix);for(let h=0;h<4;h++){const u=this.rng.range(0,Math.PI*2);l.position.set(r*(Re(e,s,o)+.1),o+Math.sin(u)*c*.6,s*e.length+Math.cos(u)*c*.8),l.rotation.set(Math.sin(u)*.9,r*this.rng.range(.5,1.1),this.rng.range(0,3)),l.scale.set(1,1,c*this.rng.range(.5,1.1)),l.updateMatrix(),this.slivers.setMatrixAt(a*4+h,l.matrix)}this.scars++,this.holes.count=Math.min(this.scars,Lr),this.slivers.count=this.holes.count*4,this.holes.instanceMatrix.needsUpdate=this.slivers.instanceMatrix.needsUpdate=!0}deckEye(t){const e=this.spec;return this.root.localToWorld(t.set(e.beam*.2,fe(e,-.33)+e.castle+2.1,-.33*e.length))}dispose(){this.root.traverse(t=>{(t instanceof ce||t instanceof gi)&&t.geometry.dispose()}),this.holes.dispose(),this.slivers.dispose(),this.root.removeFromParent()}}function bh(i,t,e){const n=i.r*3,s=new tn(n,n,t,t);s.rotateX(-Math.PI/2),s.translate(i.x,0,i.z);const r=s.getAttribute("position");for(let f=0;f<r.count;f++)r.setY(f,Ue(i,r.getX(f),r.getZ(f)));s.computeVertexNormals();const o=s.getAttribute("normal"),a=s.getAttribute("uv"),c=new Float32Array(r.count*3),l=new Lt(11902060),h=new Lt(6706232),u=new Lt(4152140),d=new Lt(i.kind==="ruins"?7039546:4872744),p=new Lt(1913880),g=new Lt(i.kind==="hideout"?3814708:6643026),_=new Lt;for(let f=0;f<r.count;f++){const v=r.getX(f),x=r.getY(f),y=r.getZ(f),D=$i(v*.045,y*.045,3);x<-2?_.copy(u).lerp(l,Ze(-14,-2,x)):x<.9?_.copy(h).lerp(l,Ze(.2,.9,x)):(_.copy(l).lerp(d,Ze(2.2,5.5,x+(D-.5)*6)),_.lerp(p,Ze(.45,.62,D)*Ze(5,12,x)));const C=1-o.getY(f);_.lerp(g,Ze(.18,.38,C+(D-.5)*.15)*Ze(-1,2,x)),_.multiplyScalar(.82+$i(v*.2,y*.2,2)*.36),c.set([_.r,_.g,_.b],f*3),a.setXY(f,v/14,y/14)}s.setAttribute("color",new Se(c,3));const m=new ce(s,e);return m.receiveShadow=!0,m}function l_(){const i=new Sn(.2,.38,9,7,8);i.translate(0,4.5,0);const t=i.getAttribute("position");for(let s=0;s<t.count;s++){const r=t.getY(s)/9;t.setX(s,t.getX(s)*(1+.14*Math.sin(t.getY(s)*7))+r*r*1.8)}i.computeVertexNormals();const e=[];for(let s=0;s<9;s++){const r=new tn(6,2.2,8,2);r.translate(3,0,0),r.rotateX(-Math.PI/2);const o=r.getAttribute("position");for(let a=0;a<o.count;a++){const c=o.getX(a)/6;o.setY(a,1.7*c-3.4*c*c+Math.abs(o.getZ(a))*-.3)}r.rotateY(s/9*Math.PI*2+s%2*.2),r.translate(1.8,8.9+s%3*.25,0),r.computeVertexNormals(),e.push(r)}const n=Pl(e,!1);for(const s of e)s.dispose();return{trunk:i,crown:n}}function ia(i,t,e,n,s){const r=new vn(i),o=[];for(let c=0;c<t;c++){const l=r.range(2.6,4.6),h=new tn(l,l);h.rotateX(r.range(-1.4,.2)),h.rotateY(r.range(0,6.3));const u=r.next(),d=e*Math.sqrt(1-(u*1.25-.4)**2*.9)*Math.sqrt(r.next()),p=r.range(0,6.283),g=new L(Math.cos(p)*d,n+u*s,Math.sin(p)*d);h.translate(g.x,g.y,g.z);const _=h.getAttribute("normal"),m=g.clone().setY(g.y-n-s*.2+e*.55).normalize();for(let x=0;x<_.count;x++)_.setXYZ(x,m.x,m.y,m.z);const f=h.clone(),v=f.getIndex();for(let x=0;x<v.count;x+=3){const y=v.getX(x);v.setX(x,v.getX(x+2)),v.setX(x+2,y)}o.push(h,f)}const a=Pl(o,!1);for(const c of o)c.dispose();return a}function c_(i){const t=new $s(1,3),e=t.getAttribute("position"),n=new L;for(let s=0;s<e.count;s++){n.fromBufferAttribute(e,s);const r=.62+$i(n.x*2.2+i,(n.z+n.y*1.3)*2.2,3)*.85;n.multiplyScalar(r),e.setXYZ(s,n.x,n.y*.75,n.z)}return t.computeVertexNormals(),t}function h_(i,t){const e=new qe,n=Fx(2),s=Ox(8),r=new Te({map:s.map,normalMap:s.normalMap,roughness:.96,vertexColors:!0}),o={stone:new Te({...n,vertexColors:!0,roughness:1}),wood:new Te({color:7031859,roughness:.9,vertexColors:!0}),roof:new Te({color:9060138,roughness:.85,vertexColors:!0,normalMap:n.normalMap}),plaster:new Te({color:12759441,roughness:.92,vertexColors:!0,normalMap:n.normalMap}),glow:new Te({color:2365192,emissive:16752704,emissiveIntensity:0,vertexColors:!0}),iron:new Te({color:1776670,roughness:.5,metalness:.8,vertexColors:!0}),dark:new Te({color:328707,roughness:1,vertexColors:!0})},a=Vx(),c=Gx(),l=new Te({map:a,alphaTest:.35,side:Ae,roughness:.8}),h=new Te({map:c,alphaTest:.4,roughness:.85,shadowSide:Ae}),u=new Te({color:7232064,roughness:.95}),d=new Te({map:n.map,normalMap:n.normalMap,color:11577500,roughness:.95}),p=l_(),g=ia(5,22,3.1,3.9,4.4),_=ia(9,20,2.3,4.2,6.2),m=ia(13,9,2.2,.3,1.9),f=new Sn(.22,.4,6,6);f.translate(0,3,0);const v=new Sn(.2,.46,8.5,6);v.translate(0,4.25,0);const x=c_(3),y=[],D=(O,Y,ct,vt,St,G,Q,ht)=>{const pt=Math.cos(St),Ct=Math.sin(St),Ft=(lt,ot)=>[Y+lt*pt+ot*Ct,vt-lt*Ct+ot*pt];if(O.box("stone",G+.4,2.4,Q+.4,Y,ct-.6,vt,St),ht){for(const[lt,ot,Tt,ut,A]of[[0,-Q/2,G,.4,2.6],[-G/2,0,.4,Q,1.7],[G/2,Q*.2,.4,Q*.5,3.1]]){const[w,k]=Ft(lt,ot);O.box("plaster",Tt,A,ut,w,ct+A/2,k,St,.6)}O.box("wood",.25,.25,Q*1.1,Y,ct+1.6,vt,St+.5,.6,.35);return}O.box("plaster",G,3.6,Q,Y,ct+3.6/2,vt,St);const Ot=G*.34,Bt=Math.atan2(Ot,G/2),B=Math.hypot(Ot,G/2)+.5;for(const lt of[-1,1]){const[ot,Tt]=Ft(lt*G/4,0);O.box("roof",B,.22,Q+.8,ot,ct+3.6+Ot/2,Tt,St,1,0,-lt*Bt)}const P=new co([new gt(-G/2,0),new gt(G/2,0),new gt(0,Ot)]);for(const lt of[-1,1]){const ot=new js(P);lt<0&&ot.rotateY(Math.PI),ot.translate(0,3.6,lt*Q/2),ot.rotateY(St),ot.translate(Y,ct,vt),O.add("plaster",ot)}for(const lt of[-1,1])for(const ot of[-G*.27,G*.27]){const[Tt,ut]=Ft(ot,lt*Q/2+lt*.06);O.box("glow",.7,.9,.1,Tt,ct+2,ut,St),O.box("wood",.9,.12,.2,Tt,ct+2.55,ut,St)}const[mt,at]=Ft(0,Q/2+.07);O.box("wood",1.1,2.1,.12,mt,ct+1.05,at,St,.7)},C=(O,Y,ct,vt)=>{for(let St=0;St<40;St++){const G=Y.range(0,6.283),Q=Y.range(.05,1.05)*O.r,ht=O.x+Math.cos(G)*Q,rt=O.z+Math.sin(G)*Q,pt=Ue(O,ht,rt);if(pt>=ct&&pt<=vt&&Math.abs(Ue(O,ht+3,rt)-pt)<2.4)return new L(ht,pt,rt)}return null},b=(O,Y,ct,vt,St,G)=>{let Q=0;for(let ht=0;ht<vt*8&&Q<vt;ht++){const rt=G+ct.range(-1.1,1.1);let pt=Y.r*1.2;for(;pt>0&&Ue(Y,Y.x+Math.cos(rt)*pt,Y.z+Math.sin(rt)*pt)<2;)pt-=4;pt-=ct.range(5,55);const Ct=Y.x+Math.cos(rt)*pt,Ft=Y.z+Math.sin(rt)*pt,Ot=Ue(Y,Ct,Ft);Ot<1.4||Ot>26||(D(O,Ct,Ot,Ft,ct.range(0,6.3),ct.range(5,8),ct.range(6,10),St),Q++)}},T=(O,Y,ct,vt)=>{const St=Math.atan2(vt-Y.z,ct-Y.x);let G=Y.r*1.5;for(;G>0&&Ue(Y,Y.x+Math.cos(St)*G,Y.z+Math.sin(St)*G)<1.6;)G-=2;const Q=Math.hypot(ct-Y.x,vt-Y.z)-22,ht=Math.atan2(Math.cos(St),Math.sin(St));for(let rt=G-4;rt<Q;rt+=3){const pt=Y.x+Math.cos(St)*rt,Ct=Y.z+Math.sin(St)*rt;O.box("wood",6,.3,3.05,pt,2.1,Ct,ht,.85+rt*7%3*.12);for(const Ft of[-2.7,2.7]){const Ot=pt-Math.sin(St)*Ft,Bt=Ct+Math.cos(St)*Ft;O.box("wood",.5,9,.5,Ot,-1.7,Bt,ht,.55)}Math.round(rt)%12<3&&(O.box("wood",1.1,1.1,1.1,pt-Math.sin(St)*1.8,2.8,Ct+Math.cos(St)*1.8,ht+.3,1.1),O.box("glow",.35,.5,.35,pt+Math.sin(St)*2.5,3.9,Ct-Math.cos(St)*2.5),O.box("wood",.15,1.6,.15,pt+Math.sin(St)*2.5,2.9,Ct-Math.cos(St)*2.5))}},S=new _e,M=new Lt,R=(O,Y,ct,vt,St,G=!1)=>{if(!vt.length)return;const Q=new ti(Y,ct,vt.length);vt.forEach((ht,rt)=>{if(S.position.copy(ht.p),S.rotation.set(ht.tilt,ht.ry,ht.tilt*.5),S.scale.setScalar(ht.s),S.updateMatrix(),Q.setMatrixAt(rt,S.matrix),G){const pt=(Math.sin(ht.ry*37.7+ht.s*91.3)+1)/2,Ct=(Math.sin(ht.ry*13.1+ht.p.x*.37)+1)/2;Q.setColorAt(rt,M.setRGB(.68+pt*.36+Ct*.2,.76+pt*.32,.5+pt*.3-Ct*.12))}}),Q.castShadow=St,Q.receiveShadow=!G,Q.computeBoundingSphere(),O.add(Q)};for(const O of He){const Y=new vn(O.seed*991),ct=new Nv;ct.position.set(O.x,0,O.z);const vt=new qe;vt.position.set(-O.x,0,-O.z);const St=new qe;St.position.copy(vt.position),vt.add(bh(O,190,r)),St.add(bh(O,56,r));const G={haven:1,port:.6,fort:.45,tropical:1.5,rocky:.15,hideout:.45,ruins:.8,wreck:.25,cave:.6}[O.kind],Q=[],ht=[],rt=[],pt=[],Ct=[];for(let B=0;B<160*G*t;B++){const P=C(O,Y,1.2,9);P&&Q.push({p:P.setY(P.y-.2),ry:Y.range(0,6.3),s:Y.range(.7,1.35),tilt:Y.range(-.12,.12)})}for(let B=0;B<720*G*t;B++){const P=C(O,Y,6,O.peak);P&&(B%4===3?rt:ht).push({p:P.setY(P.y-.8),ry:Y.range(0,6.3),s:Y.range(.7,1.5),tilt:Y.range(-.08,.08)})}for(let B=0;B<520*(.25+G)*t;B++){const P=C(O,Y,2.4,O.peak*.8);P&&pt.push({p:P.setY(P.y-.25),ry:Y.range(0,6.3),s:Y.range(.45,1.25),tilt:Y.range(-.15,.15)})}const Ft=(O.kind==="rocky"||O.kind==="cave"||O.kind==="hideout"?130:45)*t;for(let B=0;B<Ft;B++){const P=Y.range(0,6.3);let mt=O.r*1.4;for(;mt>0&&Ue(O,O.x+Math.cos(P)*mt,O.z+Math.sin(P)*mt)<-3;)mt-=5;mt+=Y.range(-14,6);const at=O.x+Math.cos(P)*mt,lt=O.z+Math.sin(P)*mt;Ct.push({p:new L(at,Ue(O,at,lt),lt),ry:Y.range(0,6.3),s:Y.range(1,Y.chance(.08)?13:5),tilt:Y.range(-.4,.4)})}R(vt,p.trunk,u,Q,!0),R(vt,p.crown,l,Q,!0,!0),R(vt,f,u,ht,!1),R(vt,g,h,ht,!0,!0),R(vt,v,u,rt,!1),R(vt,_,h,rt,!0,!0),R(vt,m,h,pt,!1,!0),R(vt,x,d,Ct,!0),R(St,g,h,ht.filter((B,P)=>P%3===0).map(B=>({...B,s:B.s*1.7})),!1,!0),R(St,_,h,rt.filter((B,P)=>P%2===0).map(B=>({...B,s:B.s*1.5})),!1,!0),R(St,x,d,Ct.filter(B=>B.s>4),!1);const Ot=new ss,Bt=ii.find(B=>B.islandId===O.id);if(Bt){const B=Math.atan2(Bt.z-O.z,Bt.x-O.x);b(Ot,O,Y,14,!1,B),T(Ot,O,Bt.x,Bt.z);let P=O.r*1.4;const mt=B+.7;for(;P>0&&Ue(O,O.x+Math.cos(mt)*P,O.z+Math.sin(mt)*P)<3;)P-=4;const at=O.x+Math.cos(mt)*(P-6),lt=O.z+Math.sin(mt)*(P-6),ot=Ue(O,at,lt);Ot.rod("plaster",new L(at,ot-2,lt),new L(at,ot+19,lt),3.4,2.1,12),Ot.rod("stone",new L(at,ot+19,lt),new L(at,ot+19.6,lt),3,3,12),Ot.rod("glow",new L(at,ot+19.6,lt),new L(at,ot+22,lt),1.5,1.5,10),Ot.rod("roof",new L(at,ot+22,lt),new L(at,ot+24.4,lt),2.2,.1,10),y.push(new L(at,ot+21,lt))}if(O.kind==="ruins"&&b(Ot,O,Y,16,!0,1.6),O.kind==="hideout"){b(Ot,O,Y,9,!1,.7);for(let B=0;B<4;B++){const P=C(O,Y,2,14);P&&y.push(P.setY(P.y+.8))}}for(const B of bu.filter(P=>P.islandId===O.id)){const P=Eu(B),mt=Math.atan2(Math.cos(B.angle),Math.sin(B.angle)),at=Math.cos(mt),lt=Math.sin(mt),ot=(ut,A,w)=>[P.x+ut*at+w*lt,P.y+A,P.z-ut*lt+w*at],Tt=(ut,A,w,k,tt,it,J,Dt=1)=>Ot.box(ut,A,w,k,...ot(tt,it,J),mt,Dt);Tt("stone",34,16,14,0,1,-4);for(let ut=-16;ut<=16;ut+=4)Tt("stone",2.2,1.6,1.4,ut,9.8,2.4);for(let ut=0;ut<B.guns;ut++){const A=(ut-(B.guns-1)/2)*4.2;Tt("dark",1.3,1.3,.3,A,6,3.05),Ot.rod("iron",new L(...ot(A,9.3,.4)),new L(...ot(A,9.3,4)),.34,.22,8)}for(const ut of[-19,19]){Ot.rod("stone",new L(...ot(ut,-8,-2)),new L(...ot(ut,15,-2)),6,4.6,12),Ot.rod("roof",new L(...ot(ut,15,-2)),new L(...ot(ut,20,-2)),5.4,.2,12);for(const A of[5,10])Tt("glow",.8,1.2,.4,ut,A,3.1)}Tt("wood",.3,12,.3,0,15,-8),Tt("roof",5,3,.1,2.7,19.4,-8)}if(O.kind==="cave"){let P=O.r*1.4;for(;P>0&&Ue(O,O.x+Math.cos(1.4)*P,O.z+Math.sin(1.4)*P)<1;)P-=4;const mt=O.x+Math.cos(1.4)*P,at=O.z+Math.sin(1.4)*P,lt=[];for(let Tt=0;Tt<=14;Tt++){const ut=Tt/14*Math.PI;lt.push({p:new L(mt+Math.cos(ut)*17*Math.sin(1.4),Math.sin(ut)*19,at-Math.cos(ut)*17*Math.cos(1.4)),ry:Tt*2.1,s:Y.range(6,9),tilt:Y.range(-.5,.5)})}R(vt,x,d,lt,!0);const ot=new Ml(15,24,0,Math.PI);ot.rotateY(Math.atan2(Math.cos(1.4),Math.sin(1.4))),ot.translate(mt-Math.cos(1.4)*3,-.5,at-Math.sin(1.4)*3),Ot.add("dark",ot)}if(O.kind==="wreck")for(let B=0;B<4;B++){const P=B*1.7+.4,mt=O.r*Y.range(.85,1.25),at=Hu(Ht[B%2?"frigate":"brigantine"],i.get(B%2?"choir":"crown"),!1);at.position.set(O.x+Math.cos(P)*mt,Y.range(-1.8,.4),O.z+Math.sin(P)*mt),at.rotation.set(Y.range(-.25,.25),Y.range(0,6.3),Y.range(.25,.75)*(B%2?1:-1)),vt.add(at);const lt=new ce(new Sn(.18,.42,22,7),u);lt.position.copy(at.position).y+=8,lt.rotation.set(Y.range(-.5,.5),0,Y.range(.3,.8)),vt.add(lt)}vt.add(Ot.build(o)),ct.addLevel(vt,0),ct.addLevel(St,O.r+1500),e.add(ct)}const I=new vn(404),U=[];for(let O=0;O<26;O++){const Y=O/26*6.283+I.range(-.1,.1),ct=I.range(6400,8200);U.push({p:new L(Math.cos(Y)*ct,-20,Math.sin(Y)*ct),ry:I.range(0,6.3),s:I.range(90,300),tilt:0})}R(e,x,r.clone(),U,!1);const H=e.children[e.children.length-1],K=new Te({color:2898476,roughness:1});H.material.dispose(),H.material=K;const q=new ao({color:new Lt(8,3.2,.7)}),et=new $s(.55,1),$=y.map(O=>{const Y=new ce(et,q);return Y.position.copy(O),e.add(Y),Y});return e.traverse(O=>O.layers.set(1)),{group:e,update(O,Y){o.glow.emissiveIntensity=Y*3,$.forEach((ct,vt)=>{ct.visible=Y>.2,ct.scale.setScalar(Ce(.7,1.3,st(.5+.5*Math.sin(O*11+vt*9)*Math.sin(O*7.3+vt),0,1)))})},dispose(){e.traverse(O=>{O instanceof ce&&O.geometry.dispose()});for(const O of[...Object.values(o),r,l,h,u,d,K,q])O.dispose();for(const O of[...Object.values(n),s.map,s.normalMap,a,c])O.dispose()}}}const Vu=`
  vec2 skyUv(vec3 d) {
    return vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  }
`,Ll=`
  float cHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float cNoise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(cHash(i), cHash(i + vec3(1,0,0)), f.x), mix(cHash(i + vec3(0,1,0)), cHash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(cHash(i + vec3(0,0,1)), cHash(i + vec3(1,0,1)), f.x), mix(cHash(i + vec3(0,1,1)), cHash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float cloudField(vec3 p, float time, int oct) {
    vec3 q = p * 0.00125 + vec3(time * 0.008, 0.0, time * 0.003);
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) {
      if (i >= oct) break;
      s += a * cNoise(q); q = q * 2.31 + 7.1; a *= 0.5;
    }
    return s;
  }
  /** 1 in full sun, falling toward 0.3 under thick cloud. \`rel\` is the point relative to the camera. */
  float cloudShadow(vec3 rel, vec3 sunDir, float cover, float time) {
    vec3 p = rel + sunDir * ((1050.0 - rel.y) / max(sunDir.y, 0.14));
    float s = cloudField(vec3(p.x, 1050.0, p.z), time, 3) * 1.1;
    return 1.0 - clamp((s - mix(0.72, 0.22, cover)) * 3.2, 0.0, 1.0) * 0.7;
  }
`,u_=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Gu=2.3,Wu=2.4,Xu=.0045,Vi=.78,qu=.42,d_=i=>`
  uniform vec3 uLightDir, uSun, uLight, uHorizon, uGround, uMoonDir;
  uniform float uCloud, uTime, uFog, uFlash, uGrey, uDim, uNight;
  varying vec2 vUv;
  ${Ll}

  const vec3 BETA_R = vec3(5.804542996261093e-6, 1.3562911419845635e-5, 3.0265902468824876e-5);
  const vec3 MIE_K = vec3(1.8399918514433978e14, 2.7798023919660528e14, 4.0790479543861094e14);

  vec3 atmosphere(vec3 d) {
    float sunY = uSun.y;
    float sunE = 1000.0 * max(0.0, 1.0 - exp(-((1.6110731556870734 - acos(clamp(sunY, -1.0, 1.0))) / 1.5)));
    float fade = clamp(exp(sunY), 0.0, 1.0);
    vec3 betaR = BETA_R * (${Wu.toFixed(2)} - (1.0 - fade));
    vec3 betaM = 0.434 * (0.2 * ${Gu.toFixed(2)} * 1e-17) * MIE_K * ${Xu.toFixed(4)};
    float zenith = acos(max(0.0, d.y));
    float inv = 1.0 / (cos(zenith) + 0.15 * pow(93.885 - degrees(zenith), -1.253));
    vec3 fex = exp(-(betaR * 8400.0 * inv + betaM * 1250.0 * inv));
    float c = dot(d, uSun);
    float rPhase = 0.0596831 * (1.0 + pow(c * 0.5 + 0.5, 2.0));
    float g = ${Vi.toFixed(2)};
    float mPhase = 0.0795775 * (1.0 - g * g) / pow(1.0 - 2.0 * g * c + g * g, 1.5);
    vec3 scatter = (betaR * rPhase + betaM * mPhase) / (betaR + betaM);
    vec3 lin = pow(sunE * scatter * (1.0 - fex), vec3(1.5));
    lin *= mix(vec3(1.0), pow(sunE * scatter * fex, vec3(0.5)), clamp(pow(1.0 - sunY, 5.0), 0.0, 1.0));
    vec3 col = (lin + vec3(0.1) * fex) * 0.04 + vec3(0.0, 0.0003, 0.00075);
    return pow(col, vec3(1.0 / (1.2 + 1.2 * fade))) * ${qu.toFixed(2)};
  }

  float density(vec3 p, int oct) {
    float s = cloudField(p, uTime, oct);
    float h = clamp((p.y - 700.0) / 700.0, 0.0, 1.0);
    float shape = smoothstep(0.0, 0.18, h) * smoothstep(1.0, 0.35, h);
    return clamp((s - mix(0.7, 0.22, uCloud)) * 4.6, 0.0, 1.0) * shape;
  }

  void main() {
    float az = (vUv.x - 0.5) * 6.2831853;
    float el = (vUv.y - 0.5) * 3.14159265;
    vec3 d = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az));
    float up = max(d.y, 0.0);
    vec3 sky = atmosphere(vec3(d.x, max(d.y, 0.0), d.z));
    // Moonlight gives the night sky a faint body and a halo.
    float md = max(dot(d, uMoonDir), 0.0);
    sky += uNight * (vec3(0.006, 0.010, 0.022) * (1.0 - up * 0.5) + vec3(0.03, 0.04, 0.06) * pow(md, 24.0));
    // Overcast drains the colour and levels the brightness.
    float lum = dot(sky, vec3(0.25, 0.6, 0.15));
    sky = mix(sky, vec3(0.86, 0.95, 1.05) * mix(lum, 0.32 * (1.0 - uNight * 0.96), 0.55) * uDim, uGrey * 0.92);

    float sd = max(dot(d, uLightDir), 0.0);
    float clear = 1.0;
    if (d.y > 0.012) {
      // High, thin ice cloud, catching the light long before the lower deck does.
      vec2 cp = d.xz * (5200.0 / d.y);
      float wisp = cloudField(vec3(cp.x * 0.35, 0.0, cp.y * 1.3) * 0.6, uTime * 0.4, 4);
      float cirrus = smoothstep(0.58, 0.82, wisp + uCloud * 0.1) * (0.34 - uGrey * 0.3) * smoothstep(0.03, 0.25, d.y);
      sky = mix(sky, sky * 0.7 + uLight * (0.16 + 0.9 * pow(sd, 6.0)), cirrus);

      float t0 = 700.0 / d.y, t1 = 1400.0 / d.y;
      float dt = min((t1 - t0) / ${i.toFixed(1)}, 330.0 * 15.0 / ${i.toFixed(1)});
      float t = t0 + dt * cHash(vec3(vUv * 911.0, 1.0));
      vec3 sum = vec3(0.0);
      // Forward scattering: the silver lining toward the sun, on top of an even glow.
      float phase = 0.55 + 1.9 * pow(sd, 7.0) + 0.3 * pow(sd, 2.0);
      vec3 amb = mix(sky, uHorizon, 0.5) * mix(1.15, 0.5, uCloud * uCloud) + vec3(0.012, 0.016, 0.026) * uNight;
      for (int i = 0; i < ${i}; i++) {
        vec3 p = d * t;
        float den = density(p, 5);
        if (den > 0.01) {
          float shadow = density(p + uLightDir * 90.0, 3) + density(p + uLightDir * 240.0, 3) * 1.3;
          float h = clamp((p.y - 700.0) / 700.0, 0.0, 1.0);
          // Beer's law toward the sun, and a "powder" term that darkens the thin edges facing it.
          float beer = exp(-shadow * 2.6);
          float powder = 1.0 - exp(-den * 5.0) * 0.55;
          vec3 c = amb * (0.4 + 0.6 * h) + uLight * beer * powder * phase * (1.0 - uCloud * 0.55);
          c += vec3(0.75, 0.8, 1.0) * uFlash * cNoise(p * 0.004) * 3.0;
          float a = 1.0 - exp(-den * dt * 0.012);
          sum += c * a * clear;
          clear *= 1.0 - a;
          if (clear < 0.02) break;
        }
        t += dt;
      }
      float far = exp(-t0 * 0.00008);
      sky = mix(sky, sky * clear + sum, far);
      clear = mix(1.0, clear, far);
    }
    sky = mix(sky, uHorizon, clamp(uFog * (1.0 - up * 1.6), 0.0, 1.0));
    clear *= 1.0 - clamp(uFog * (1.0 - up), 0.0, 1.0);
    if (d.y < 0.0) sky = mix(sky, uGround, smoothstep(0.0, 0.3, -d.y));
    gl_FragColor = vec4(sky + uFlash * 0.25, clear);
  }
`,f_=`
  uniform sampler2D uPano;
  uniform vec3 uSunDir, uSunColor, uMoonDir;
  uniform float uNight;
  varying vec3 vDir;
  ${Vu}
  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  void main() {
    vec3 d = normalize(vDir);
    vec4 s = texture2D(uPano, skyUv(d));
    vec3 c = s.rgb;
    float clear = s.a;
    float above = smoothstep(-0.01, 0.01, d.y);
    float sun = dot(d, uSunDir);
    c += uSunColor * (smoothstep(0.99988, 0.99996, sun) * 60.0 + pow(max(sun, 0.0), 1800.0) * 4.0) * clear * clear * above;
    float md = dot(d, uMoonDir);
    float disc = smoothstep(0.99975, 0.99982, md);
    float crater = 0.75 + 0.25 * hash(floor(d * 260.0));
    c += vec3(0.75, 0.8, 0.9) * (disc * crater * 3.0 + pow(max(md, 0.0), 600.0) * 0.22) * uNight * clear * above;
    vec3 cell = floor(d * 520.0);
    float star = step(0.9975, hash(cell)) * hash(cell + 3.0);
    c += vec3(0.8, 0.86, 1.0) * star * uNight * clear * clear * above * 1.4;
    gl_FragColor = vec4(c, 1.0);
  }
`,p_=[5804542996261093e-21,13562911419845635e-21,30265902468824876e-21],m_=[18399918514433978e-2,27798023919660528e-2,40790479543861094e-2],g_=[0,0,0],v_=[0,3e-4,75e-5];function Eh(i,t,e,n){const s=1e3*Math.max(0,1-Math.exp(-((1.6110731556870734-Math.acos(st(e,-1,1)))/1.5))),r=st(Math.exp(e),0,1),o=Math.acos(Math.max(0,i)),a=1/(Math.cos(o)+.15*Math.pow(93.885-o*180/Math.PI,-1.253)),c=.0596831*(1+Math.pow(t*.5+.5,2)),l=.0795775*(1-Vi*Vi)/Math.pow(1-2*Vi*t+Vi*Vi,1.5),h=st(Math.pow(1-e,5),0,1),u=g_;for(let d=0;d<3;d++){const p=p_[d]*(Wu-(1-r)),g=.434*(.2*Gu*1e-17)*m_[d]*Xu,_=Math.exp(-(p*8400*a+g*1250*a)),m=(p*c+g*l)/(p+g);let f=Math.pow(s*m*(1-_),1.5);f*=Ce(1,Math.pow(s*m*_,.5),h);const v=(f+.1*_)*.04+v_[d];u[d]=Math.pow(v,1/(1.2+1.2*r))*qu}return n.setRGB(u[0],u[1],u[2])}const Ir=[{e:-.3,sun:9414872,power:0},{e:-.06,sun:16734754,power:.1},{e:.07,sun:16747068,power:2.2},{e:.25,sun:16763274,power:3.5},{e:.7,sun:16773336,power:4},{e:1,sun:16774372,power:4.2}];class x_{dome;texture;sunDir=new L;moonDir=new L;lightDir=new L;lightColor=new Lt;horizon=new Lt;zenith=new Lt;sunColor=new Lt;night=0;lightPower=3;grey=0;target;quad;quadScene=new Vs;quadCamera=new ds(-1,1,1,-1,0,1);uniforms;pmrem;env=null;strip=0;sinceEnv=99;strips=24;renderer;scratch=new Lt;tint=new Lt(.86,.95,1.05);light=new Lt;constructor(t,e,n){this.renderer=t,this.pmrem=new Ka(t),this.target=new Ye(e,e/2,{type:wn,depthBuffer:!1,wrapS:Bs}),this.texture=this.target.texture,this.texture.mapping=jr,this.uniforms={uLightDir:{value:this.lightDir},uSun:{value:this.sunDir},uMoonDir:{value:this.moonDir},uLight:{value:this.light},uHorizon:{value:this.horizon},uGround:{value:new Lt(726299)},uCloud:{value:.2},uTime:{value:0},uFog:{value:0},uFlash:{value:0},uGrey:{value:0},uDim:{value:1},uNight:{value:0}},this.quad=new ce(new tn(2,2),new Fe({uniforms:this.uniforms,vertexShader:u_,fragmentShader:d_(n),depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.dome=new ce(new ps(1,48,24),new Fe({uniforms:{uPano:{value:this.texture},uSunDir:{value:this.sunDir},uSunColor:{value:this.sunColor},uMoonDir:{value:this.moonDir},uNight:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:f_,side:Be,depthWrite:!1})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10}get environment(){return this.env?.texture??null}palette(t,e){const n=(t-6)/24*Math.PI*2,s=Math.sin(n)*.86;this.sunDir.set(Math.cos(n)*.92,s,Math.cos(n)*.3+.28).normalize(),this.moonDir.set(-Math.cos(n)*.7,Math.max(.25,-s),-.55).normalize(),this.night=Ze(.08,-.14,this.sunDir.y);const r=this.sunDir.y;let o=0;for(;o<Ir.length-2&&r>Ir[o+1].e;)o++;const a=Ir[o],c=Ir[o+1],l=st((r-a.e)/(c.e-a.e),0,1);this.sunColor.setHex(a.sun).lerp(this.scratch.setHex(c.sun),l);let h=Ce(a.power,c.power,l);const u=Math.hypot(this.sunDir.x,this.sunDir.z)||1;Eh(.05,-u*.35,r,this.horizon),Eh(.92,r*.92,r,this.zenith);const d=this.scratch.setRGB(.006,.01,.022).multiplyScalar(this.night);this.horizon.add(d),this.zenith.add(d);const p=this.grey=st((e.cloud-.55)*2,0,1),g=1-st((e.sea-1)*.3,0,.55);this.uniforms.uGrey.value=p,this.uniforms.uDim.value=g;const _=.32*(1-this.night*.96);for(let m=0;m<2;m++){const f=m?this.horizon:this.zenith,v=Ce(f.r*.25+f.g*.6+f.b*.15,_,.55)*g;f.lerp(this.scratch.copy(this.tint).multiplyScalar(v),p*.92)}h*=1-p*.86,this.lightPower=h,this.lightDir.copy(this.sunDir),this.lightColor.copy(this.sunColor),this.sunDir.y<-.03&&(this.lightDir.copy(this.moonDir),this.lightColor.setHex(9348829),this.lightPower=.5*(1-p*.7),this.sunColor.setHex(2504798).multiplyScalar(1-p*.7)),this.light.copy(this.lightColor).multiplyScalar(this.lightPower/Math.PI)}update(t,e,n,s,r){this.palette(t,e),this.uniforms.uCloud.value=e.cloud,this.uniforms.uTime.value=n,this.uniforms.uFog.value=st(e.fog,0,1)*.95,this.uniforms.uFlash.value=r,this.uniforms.uNight.value=this.night,this.dome.material.uniforms.uNight.value=this.night;const o=this.env===null,a=this.target.height/this.strips;this.target.scissorTest=!o,this.target.scissor.set(0,this.strip*a,this.target.width,a),this.strip=(this.strip+1)%this.strips;const c=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.target),this.renderer.render(this.quadScene,this.quadCamera),this.renderer.setRenderTarget(c),this.sinceEnv+=s,(o||this.sinceEnv>4)&&(this.sinceEnv=0,this.target.scissorTest=!1,this.env=this.pmrem.fromEquirectangular(this.texture,this.env))}reset(){this.env?.dispose(),this.env=null}dispose(){this.reset(),this.pmrem.dispose(),this.target.dispose(),this.quad.geometry.dispose(),this.quad.material.dispose(),this.dome.geometry.dispose(),this.dome.material.dispose()}}const rs=tl.length,Th=He.length,Yu=`
  uniform vec4 uWaveA[${rs}];
  uniform vec2 uWaveB[${rs}];
  uniform vec3 uIsles[${Th}];
  uniform float uTime;
  float shelter(vec2 p) {
    float f = 1.0;
    for (int i = 0; i < ${Th}; i++) {
      float t = clamp((length(p - uIsles[i].xy) - uIsles[i].z * 0.95) / (uIsles[i].z * 1.1), 0.0, 1.0);
      f = min(f, 0.18 + 0.82 * t * t * (3.0 - 2.0 * t));
    }
    return f;
  }
`,__=`
  uniform vec2 uCentre;
  uniform mat4 uReflMatrix;
  varying vec3 vWorld;
  varying vec2 vSource;
  varying float vDamp;
  varying float vHeight;
  varying vec4 vRefl;
  ${Yu}
  void main() {
    vec2 p = position.xz + uCentre;
    float dist = length(position.xz);
    float damp = shelter(p);
    vec3 pos = vec3(p.x, 0.0, p.y);
    for (int i = 0; i < ${rs}; i++) {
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
`,y_=`
  uniform sampler2D uScene, uDepth, uSky, uRipple, uFoam, uWake, uRefl;
  uniform vec2 uResolution, uWakeCentre, uWindDir;
  uniform float uWakeSize, uNear, uFar, uWind, uRain, uReflOn, uFlash;
  uniform vec3 uSunDir, uSunColor, uAmbient;
  uniform float uSunPower, uCloud, uCloudTime, uShadowOn, uShadowTexel;
  uniform sampler2D uShadowMap;
  uniform mat4 uShadowMatrix;
  varying vec3 vWorld;
  varying vec2 vSource;
  varying float vDamp;
  varying float vHeight;
  varying vec4 vRefl;
  ${Yu}
  ${Vu}
  ${Ll}
  #include <packing>

  /** Hulls, sails and cliffs shade the water beside them. */
  float sunShadow(vec3 w) {
    if (uShadowOn < 0.5) return 1.0;
    vec4 c = uShadowMatrix * vec4(w, 1.0);
    vec3 p = c.xyz / c.w;
    if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0 || p.z > 1.0) return 1.0;
    float s = 0.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++)
      s += step(p.z - 0.0012, unpackRGBAToDepth(texture2D(uShadowMap, p.xy + vec2(x, y) * uShadowTexel * 1.4)));
    vec2 e = min(p.xy, 1.0 - p.xy);
    return mix(1.0, s / 9.0, smoothstep(0.0, 0.08, min(e.x, e.y)));
  }

  /** Wind chop too short for the mesh or the swell table: crisp, directional, and only up close. */
  vec2 chopSlope(vec2 p, float t) {
    vec2 s = vec2(0.0);
    float len = 4.1;
    float a = 0.3;
    for (int i = 0; i < 6; i++) {
      float ang = a * (mod(float(i), 2.0) < 0.5 ? 1.0 : -1.0) + float(i) * 0.17;
      vec2 d = vec2(uWindDir.x * cos(ang) - uWindDir.y * sin(ang), uWindDir.x * sin(ang) + uWindDir.y * cos(ang));
      float k = 6.2831853 / len;
      s += d * cos(k * dot(d, p) - sqrt(9.81 * k) * t + float(i) * 1.9) * 0.05;
      len *= 0.71;
      a += 0.37;
    }
    return s;
  }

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
    for (int i = 0; i < ${rs}; i++) {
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
    float closeUp = 1.0 - smoothstep(8.0, 60.0, dist);
    if (closeUp > 0.0) detail += chopSlope(vSource, uTime) * closeUp * (0.35 + clamp(uWind / 13.0, 0.0, 1.6)) * vDamp;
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
    // Direct light reaches the water only between hulls, cliffs and clouds.
    float lit = sunShadow(vWorld + vec3(N.x, 0.0, N.z) * 0.8);
    if (uCloud > 0.02) lit *= cloudShadow(vWorld - cameraPosition, uSunDir, uCloud, uCloudTime);
    vec3 light = uSunColor * uSunPower * 0.16 * sunUp * (0.25 + 0.75 * lit) + uAmbient * 0.62;
    // Heavy weather stirs the sea grey-green; a calm tropical sea stays clear and blue.
    float storm = clamp((uWind - 12.0) / 10.0, 0.0, 1.0);
    vec3 deep = mix(vec3(0.004, 0.034, 0.062), vec3(0.016, 0.042, 0.044), storm) * light * 1.7;
    vec3 absorb = exp(-through * vec3(0.42, 0.11, 0.085));
    vec3 shallow = mix(vec3(0.02, 0.21, 0.2), vec3(0.05, 0.13, 0.11), storm) * light;
    float murk = 1.0 - exp(-through * 0.11);
    vec3 body = seen * absorb * (1.0 - murk * 0.6) + mix(shallow, deep, clamp(through * 0.055, 0.0, 1.0)) * murk;
    // Over a pale bed the light comes back up through the water: the turquoise of the shallows.
    float sound = through * max(V.y, 0.12);
    body += vec3(0.012, 0.21, 0.185) * light * exp(-sound * 0.16) * smoothstep(0.0, 1.2, sound) * (1.0 - storm * 0.6) * step(through, 400.0);
    // Light scattering through the thin crests when looking toward the sun.
    float sss = pow(max(dot(V, -normalize(vec3(uSunDir.x, -0.15, uSunDir.z))), 0.0), 3.0) * clamp(vHeight * 0.45 + 0.35, 0.0, 1.0);
    body += vec3(0.02, 0.21, 0.17) * uSunColor * sss * sunUp * uSunPower * 0.2 * lit;
    // Steep faces turned to the eye show the lit water inside the wave rather than the sky on it.
    float steepness = clamp(length(slope) * 1.6, 0.0, 1.0);
    body += vec3(0.012, 0.085, 0.082) * light * steepness * clamp(vHeight * 0.5 + 0.5, 0.0, 1.0);

    vec3 col;
    if (under) {
      float window = smoothstep(0.62, 0.78, abs(dot(V, N)));
      vec3 above = texture2D(uSky, skyUv(normalize(vec3(-V.x * 0.7, abs(V.y) + 0.3, -V.z * 0.7)))).rgb;
      col = mix(vec3(0.004, 0.05, 0.066) * light * 2.0, above * vec3(0.55, 0.85, 0.9), window);
      gl_FragColor = vec4(col, 0.0);
      return;
    }

    float rough = clamp(0.035 + uWind * 0.0032 + dist * 0.000085 + uRain * 0.08, 0.035, 0.42);
    vec3 R = reflect(-V, N);
    R.y = abs(R.y);
    vec3 refl = texture2D(uSky, skyUv(R)).rgb;
    if (uReflOn > 0.5) {
      // Ruffled water smears a mirror image down toward the eye: three taps, each pulled further.
      vec4 bendR = vec4(N.xz * 2.6 * vRefl.w / max(8.0, dist * 0.13), 0.0, 0.0);
      float pull = vRefl.w * (0.02 + rough * 0.3);
      vec4 r = texture2DProj(uRefl, vRefl + bendR) * 0.5
             + texture2DProj(uRefl, vRefl + bendR * 1.7 + vec4(0.0, pull, 0.0, 0.0)) * 0.3
             + texture2DProj(uRefl, vRefl + bendR * 2.5 + vec4(0.0, pull * 2.3, 0.0, 0.0)) * 0.2;
      refl = mix(refl, r.rgb / max(r.a, 0.001), clamp(r.a, 0.0, 1.0) * (1.0 - rough * 1.2));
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
    col += uSunColor * uSunPower * min(spec * 0.025, 14.0) * (0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0)) * smoothstep(-0.02, 0.06, uSunDir.y) * lit;

    // Foam: breaking crests, surf along the coast, wakes and splashes.
    vec4 lace = texture2D(uFoam, (vSource - drift * 0.8) / 27.0);
    float lace2 = texture2D(uFoam, (vSource.yx + drift * 0.35) / 8.5).r;
    float grain = lace.r * 0.75 + lace2 * 0.55;
    float breaking = smoothstep(0.34, 0.62, pinch + (n3.x + n3.y) * 0.1) * smoothstep(6.0, 16.0, uWind);
    float caps = breaking * smoothstep(0.18, 0.75, grain + breaking * 0.25);
    // In a gale the wind drags spent foam into long streaks down the backs of the seas.
    vec2 across = vec2(-uWindDir.y, uWindDir.x);
    float streak = texture2D(uFoam, vec2(dot(vSource, across) / 19.0, dot(vSource - drift * 1.6, uWindDir) / 120.0)).r;
    caps = max(caps, smoothstep(0.6, 1.08, streak * (0.7 + n3.x * 0.5 + lace.r * 0.5)) * storm * 0.26 * vDamp * (1.0 - smoothstep(180.0, 700.0, dist)));
    float column = thick * max(V.y, 0.08);
    float surfBand = 0.5 + 0.5 * sin(column * 4.2 - uTime * 1.9 + n3.x * 3.0);
    float surf = (1.0 - smoothstep(0.0, 2.6, column)) * smoothstep(0.55, 1.0, surfBand * 0.6 + grain * 0.8);
    surf = max(surf, (1.0 - smoothstep(0.0, 0.5, column)) * clamp(grain * 1.1 - 0.12, 0.0, 0.75));
    vec2 wuv = (vSource - uWakeCentre) / uWakeSize + 0.5;
    float wake = 0.0;
    if (wuv.x > 0.0 && wuv.x < 1.0 && wuv.y > 0.0 && wuv.y < 1.0) wake = clamp(texture2D(uWake, wuv).r, 0.0, 1.4);
    float wakeFoam = smoothstep(0.3, 1.3, wake * (0.1 + grain * 1.3));
    float foam = clamp(caps + surf + wakeFoam, 0.0, 1.0);
    vec3 foamColor = (uSunColor * uSunPower * 0.2 * sunUp * (0.2 + 0.8 * lit) + uAmbient * 0.85) * (0.72 + 0.28 * grain);
    // Aerated water under and around the foam is paler than the sea it floats on.
    col += vec3(0.03, 0.14, 0.13) * light * smoothstep(0.0, 0.7, caps + wakeFoam + surf * 0.6) * (1.0 - foam);
    col = mix(col, foamColor, foam * 0.92);
    col += vec3(0.02, 0.09, 0.085) * light * clamp(wake, 0.0, 1.0) * (1.0 - foam);
    col += uFlash * vec3(0.16, 0.2, 0.27) * (F + 0.1);
    gl_FragColor = vec4(col, 0.0);
  }
`;function M_(i,t){const e=[0];let n=0;for(;n<14e3;)n+=Math.max(t,n*t*.032),e.push(n);const s=[0,0,0],r=[];for(let a=1;a<e.length;a++)for(let c=0;c<i;c++){const l=c/i*Math.PI*2;s.push(Math.cos(l)*e[a],0,Math.sin(l)*e[a])}for(let a=0;a<i;a++)r.push(0,1+(a+1)%i,1+a);for(let a=1;a<e.length-1;a++){const c=1+(a-1)*i,l=c+i;for(let h=0;h<i;h++){const u=(h+1)%i;r.push(c+h,c+u,l+h,c+u,l+u,l+h)}}const o=new ge;return o.setAttribute("position",new Kt(s,3)),o.setIndex(r),o}class S_{mesh;uniforms;constructor(t){const e=Array.from({length:rs},()=>new ne),n=Array.from({length:rs},()=>new gt);this.uniforms={uWaveA:{value:e},uWaveB:{value:n},uIsles:{value:He.map(r=>new L(r.x,r.z,r.r))},uTime:{value:0},uCentre:{value:new gt},uScene:{value:null},uDepth:{value:null},uSky:{value:null},uRipple:{value:kx()},uFoam:{value:Bx()},uWake:{value:null},uWakeCentre:{value:new gt},uWakeSize:{value:800},uRefl:{value:null},uReflMatrix:{value:new Zt},uReflOn:{value:0},uResolution:{value:new gt},uNear:{value:.5},uFar:{value:2e4},uWind:{value:8},uWindDir:{value:new gt(0,1)},uRain:{value:0},uFlash:{value:0},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new Lt},uSunPower:{value:3},uAmbient:{value:new Lt},uCloud:{value:0},uCloudTime:{value:0},uShadowOn:{value:0},uShadowTexel:{value:1/2048},uShadowMap:{value:null},uShadowMatrix:{value:new Zt}};const s=t>=2?{radial:360,step:.75}:t===1?{radial:240,step:1.1}:{radial:160,step:1.7};this.mesh=new ce(M_(s.radial,s.step),new Fe({uniforms:this.uniforms,vertexShader:__,fragmentShader:y_,side:Ae})),this.mesh.frustumCulled=!1}setWaves(t,e){t.forEach((n,s)=>{this.uniforms.uWaveA.value[s].set(n.dx,n.dz,n.k,n.w),this.uniforms.uWaveB.value[s].set(n.amp,st(n.q,0,2))}),this.uniforms.uTime.value=e}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.uniforms.uRipple.value.dispose(),this.uniforms.uFoam.value.dispose()}}const w_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",b_=`
  uniform sampler2D uTex; uniform vec2 uTexel; uniform float uThreshold; varying vec2 vUv;
  void main(){
    vec3 c = (texture2D(uTex, vUv + uTexel * vec2(-1,-1)).rgb + texture2D(uTex, vUv + uTexel * vec2(1,-1)).rgb
            + texture2D(uTex, vUv + uTexel * vec2(-1,1)).rgb + texture2D(uTex, vUv + uTexel * vec2(1,1)).rgb) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    // A soft knee, so highlights roll into the glow instead of switching it on.
    float soft = clamp(l - uThreshold + 0.4, 0.0, 0.8);
    c *= max(l - uThreshold, soft * soft / 1.6) / max(l, 0.001);
    gl_FragColor = vec4(min(c, vec3(24.0)), 1.0);
  }
`,E_=`
  uniform sampler2D uTex; uniform vec2 uTexel; varying vec2 vUv;
  void main(){
    vec3 c = vec3(0.0);
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++)
      c += texture2D(uTex, vUv + uTexel * vec2(x, y)).rgb * float((2 - abs(x)) * (2 - abs(y))) / 16.0;
    gl_FragColor = vec4(c, 1.0);
  }
`,T_=`
  uniform sampler2D uDepth;
  uniform mat4 uProj, uInvProj;
  uniform vec2 uTexel;
  varying vec2 vUv;
  vec3 viewPos(vec2 uv) {
    vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, texture2D(uDepth, uv).x * 2.0 - 1.0, 1.0);
    return v.xyz / v.w;
  }
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  void main() {
    float d = texture2D(uDepth, vUv).x;
    if (d >= 0.9999999) { gl_FragColor = vec4(1.0); return; }
    vec3 p = viewPos(vUv);
    float dist = -p.z;
    if (dist > 420.0) { gl_FragColor = vec4(1.0); return; }
    vec3 x1 = viewPos(vUv + vec2(uTexel.x, 0.0)) - p, x0 = p - viewPos(vUv - vec2(uTexel.x, 0.0));
    vec3 y1 = viewPos(vUv + vec2(0.0, uTexel.y)) - p, y0 = p - viewPos(vUv - vec2(0.0, uTexel.y));
    vec3 n = normalize(cross(abs(x1.z) < abs(x0.z) ? x1 : x0, abs(y1.z) < abs(y0.z) ? y1 : y0));
    float radius = 0.9 + dist * 0.014;
    float turn = ign(gl_FragCoord.xy) * 6.2831853;
    float occ = 0.0;
    for (int i = 0; i < 10; i++) {
      float t = (float(i) + 0.5) / 10.0;
      float a = turn + float(i) * 2.399963;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * sqrt(t) * vec2(uProj[0][0], uProj[1][1]) * radius / dist * 0.5;
      vec3 v = viewPos(uv) - p;
      float l = length(v);
      occ += max(dot(n, v) / (l + 0.0001) - 0.1, 0.0) * smoothstep(radius * 1.7, radius * 0.4, l);
    }
    float ao = clamp(1.0 - occ * 0.21, 0.0, 1.0);
    gl_FragColor = vec4(mix(ao, 1.0, smoothstep(260.0, 420.0, dist)));
  }
`,A_=`
  uniform sampler2D uTex, uDepth;
  uniform vec2 uSunUv;
  uniform float uStrength;
  varying vec2 vUv;
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  void main() {
    vec2 delta = (uSunUv - vUv) / 30.0 * 0.92;
    vec2 uv = vUv + delta * ign(gl_FragCoord.xy);
    vec3 sum = vec3(0.0);
    float decay = 1.0;
    for (int i = 0; i < 30; i++) {
      if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
        float sky = step(0.9999999, texture2D(uDepth, uv).x);
        sum += max(min(texture2D(uTex, uv).rgb, vec3(9.0)) - 1.25, 0.0) * sky * decay;
      }
      decay *= 0.95;
      uv += delta;
    }
    gl_FragColor = vec4(sum / 30.0 * uStrength, 1.0);
  }
`,C_=`
  uniform sampler2D uTex, uDepth, uBloom, uAo, uRays;
  uniform mat4 uInvProj, uCamWorld;
  uniform vec3 uFogColor, uSunColor, uSunDir;
  uniform float uFogDensity, uTime, uRain, uUnder, uNight, uHurt, uExposure, uAspect;
  uniform float uAoOn, uRaysOn, uDof, uFocus, uCloud, uCloudTime, uShade, uSpy, uGrain;
  uniform vec2 uTexel;
  varying vec2 vUv;
  ${Ll}
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
  float luma(vec3 c) { c = c / (1.0 + c); return dot(c, vec3(0.299, 0.587, 0.114)); }

  /** Edge anti-aliasing on the tone-compressed image, so bright sails and sun glints behave. */
  vec3 smoothEdges(vec2 uv) {
    vec3 m = texture2D(uTex, uv).rgb;
    float lNW = luma(texture2D(uTex, uv + uTexel * vec2(-1.0, -1.0)).rgb);
    float lNE = luma(texture2D(uTex, uv + uTexel * vec2(1.0, -1.0)).rgb);
    float lSW = luma(texture2D(uTex, uv + uTexel * vec2(-1.0, 1.0)).rgb);
    float lSE = luma(texture2D(uTex, uv + uTexel * vec2(1.0, 1.0)).rgb);
    float lM = luma(m);
    float lo = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
    float hi = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
    if (hi - lo < max(0.03, hi * 0.11)) return m;
    vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
    float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
    dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + reduce), -8.0, 8.0) * uTexel;
    vec3 a = 0.5 * (texture2D(uTex, uv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(uTex, uv + dir * (2.0 / 3.0 - 0.5)).rgb);
    vec3 b = a * 0.5 + 0.25 * (texture2D(uTex, uv - dir * 0.5).rgb + texture2D(uTex, uv + dir * 0.5).rgb);
    float lB = luma(b);
    return lB < lo || lB > hi ? a : b;
  }

  float viewDistance(vec2 uv) {
    vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, texture2D(uDepth, uv).x * 2.0 - 1.0, 1.0);
    return min(length(v.xyz / v.w), 6000.0);
  }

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

    float depth = texture2D(uDepth, uv).x;
    vec4 view = uInvProj * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    view /= view.w;
    vec3 world = (uCamWorld * view).xyz;
    vec3 eye = uCamWorld[3].xyz;
    vec3 ray = world - eye;
    float dist = length(ray);
    vec3 dir = ray / dist;

    vec3 c;
    float coc = 0.0;
    if (uDof > 0.001) {
      // Circle of confusion from distance to the focal plane; the foreground blurs more gently.
      float d = min(dist, 6000.0);
      coc = clamp((d - uFocus) / max(uFocus, 1.0), -0.6, 1.0);
      coc = abs(coc) * (coc < 0.0 ? 0.7 : 1.0) * uDof;
    }
    if (coc > 0.04) {
      vec3 sum = texture2D(uTex, uv).rgb;
      float n = 1.0;
      float turn = hash(vUv * 613.0) * 6.2831853;
      for (int i = 0; i < 14; i++) {
        float a = turn + float(i) * 2.399963;
        vec2 o = vec2(cos(a), sin(a) * uAspect) * sqrt((float(i) + 0.5) / 14.0) * coc * 0.011;
        // Sharp things in front must not bleed onto the blurred background.
        float sd = viewDistance(uv + o);
        float w = sd < uFocus * 1.15 && dist > uFocus * 1.3 ? 0.08 : 1.0;
        vec3 s = texture2D(uTex, uv + o).rgb;
        w *= 1.0 + dot(s, vec3(0.3)) * 0.6;
        sum += s * w;
        n += w;
      }
      c = sum / n;
    } else c = smoothEdges(uv);

    float solid = texture2D(uTex, uv).a * step(depth, 0.9999998);
    if (solid > 0.01 && uUnder < 0.5) {
      float shade = 1.0;
      if (uAoOn > 0.5) {
        float ao = (texture2D(uAo, uv + uTexel * vec2(1.0, 1.0)).r + texture2D(uAo, uv + uTexel * vec2(-1.0, 1.0)).r
                  + texture2D(uAo, uv + uTexel * vec2(1.0, -1.0)).r + texture2D(uAo, uv + uTexel * vec2(-1.0, -1.0)).r) * 0.25;
        shade *= mix(1.0, ao, 0.85);
      }
      if (uCloud > 0.02 && uShade > 0.01) shade *= mix(1.0, cloudShadow(ray, uSunDir, uCloud, uCloudTime), uShade);
      c *= mix(1.0, shade, solid);
    }

    if (uUnder > 0.5) {
      float murk = 1.0 - exp(-min(dist, 400.0) * 0.045);
      c = mix(c * vec3(0.45, 0.8, 0.85), vec3(0.006, 0.055, 0.072) * (1.0 - uNight * 0.8), murk);
    } else if (depth < 0.9999999) {
      // Haze thins with altitude, glows toward the sun and takes the blue out of nothing: distance
      // first drains contrast, then colour, the way sea air does.
      float height = exp(-max(mix(eye.y, world.y, 0.5), 0.0) * 0.006);
      float x = dist * uFogDensity;
      float fog = (1.0 - exp(-x * x - x * 0.35)) * mix(0.35, 1.0, height);
      float toSun = max(dot(dir, uSunDir), 0.0);
      vec3 hazed = uFogColor + uSunColor * (pow(toSun, 8.0) * 0.3 + pow(toSun, 64.0) * 0.5);
      c = mix(c, hazed, clamp(fog, 0.0, 1.0));
    }
    if (uRaysOn > 0.5) c += texture2D(uRays, uv).rgb;
    c += texture2D(uBloom, uv).rgb * 0.45;
    c = aces(c * uExposure);
    // Cool shadows, warm highlights, restrained colour.
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, 0.96);
    c *= mix(vec3(0.95, 0.99, 1.05), vec3(1.04, 1.0, 0.95), smoothstep(0.05, 0.7, l));
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.14);
    vec2 q = vUv - 0.5;
    float vig = dot(q, q);
    c *= 1.0 - vig * 0.42;
    // The spyglass: a round field with a dark, soft rim.
    if (uSpy > 0.01) c *= mix(1.0, smoothstep(0.52, 0.4, length(q * vec2(uAspect, 1.0))), uSpy);
    c = mix(c, vec3(0.42, 0.02, 0.01), clamp(uHurt * vig * 2.2, 0.0, 0.55));
    c = pow(c, vec3(1.0 / 2.2));
    c += (hash(vUv * 917.0 + uTime) - 0.5) * uGrain;
    gl_FragColor = vec4(c, 1.0);
  }
`;class R_{scene=new Vs;camera=new ds(-1,1,1,-1,0,1);quad=new ce(new tn(2,2));downMat;upMat;aoMat;rayMat;material;mips=[];aoTarget=null;rayTarget=null;sun=new L;look=new L;constructor(){const t=(e,n,s=!1)=>new Fe({vertexShader:w_,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1,blending:s?ji:Fn,transparent:s});this.downMat=t(b_,{uTex:{value:null},uTexel:{value:new gt},uThreshold:{value:1}}),this.upMat=t(E_,{uTex:{value:null},uTexel:{value:new gt}},!0),this.aoMat=t(T_,{uDepth:{value:null},uProj:{value:new Zt},uInvProj:{value:new Zt},uTexel:{value:new gt}}),this.rayMat=t(A_,{uTex:{value:null},uDepth:{value:null},uSunUv:{value:new gt},uStrength:{value:0}}),this.material=t(C_,{uTex:{value:null},uDepth:{value:null},uBloom:{value:null},uAo:{value:null},uRays:{value:null},uInvProj:{value:new Zt},uCamWorld:{value:new Zt},uFogColor:{value:new Lt},uSunColor:{value:new Lt},uSunDir:{value:new L},uFogDensity:{value:0},uTime:{value:0},uRain:{value:0},uUnder:{value:0},uNight:{value:0},uHurt:{value:0},uExposure:{value:1},uAspect:{value:1.6},uTexel:{value:new gt},uAoOn:{value:0},uRaysOn:{value:0},uDof:{value:0},uFocus:{value:60},uCloud:{value:0},uCloudTime:{value:0},uShade:{value:0},uSpy:{value:0},uGrain:{value:1/200}}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}setSize(t,e){for(const n of[...this.mips,this.aoTarget,this.rayTarget])n?.dispose();this.mips=[];for(let n=1;n<=5;n++)this.mips.push(new Ye(Math.max(2,t>>n),Math.max(2,e>>n),{type:wn,depthBuffer:!1}));this.aoTarget=new Ye(Math.max(2,t>>1),Math.max(2,e>>1),{format:ro,depthBuffer:!1}),this.rayTarget=new Ye(Math.max(2,t>>2),Math.max(2,e>>2),{type:wn,depthBuffer:!1}),this.aoMat.uniforms.uTexel.value.set(2/t,2/e),this.material.uniforms.uTexel.value.set(1/t,1/e),this.material.uniforms.uAspect.value=t/e}pass(t,e,n){this.quad.material=e,t.setRenderTarget(n),t.render(this.scene,this.camera)}render(t,e,n,s,r,o){const a=this.material.uniforms;t.autoClear=!1;let c=e;const l=o.bloom?this.mips.length:1;for(let h=0;h<l;h++)this.downMat.uniforms.uTex.value=c.texture,this.downMat.uniforms.uTexel.value.set(.5/c.width,.5/c.height),this.downMat.uniforms.uThreshold.value=h===0?o.bloom?1.5:1e3:0,this.pass(t,this.downMat,this.mips[h]),c=this.mips[h];for(let h=l-2;h>=0;h--)this.upMat.uniforms.uTex.value=this.mips[h+1].texture,this.upMat.uniforms.uTexel.value.set(1/this.mips[h+1].width,1/this.mips[h+1].height),this.pass(t,this.upMat,this.mips[h]);if(a.uAoOn.value=0,o.ao&&this.aoTarget){const h=this.aoMat.uniforms;h.uDepth.value=e.depthTexture,h.uProj.value.copy(n.projectionMatrix),h.uInvProj.value.copy(n.projectionMatrixInverse),this.pass(t,this.aoMat,this.aoTarget),a.uAo.value=this.aoTarget.texture,a.uAoOn.value=1}if(a.uRaysOn.value=0,o.rays&&this.rayTarget&&r>.01){this.sun.copy(s).multiplyScalar(5e3).add(n.position).project(n);const h=n.getWorldDirection(this.look).dot(s);if(h>.05&&Math.abs(this.sun.x)<2.2&&Math.abs(this.sun.y)<2.2){const u=this.rayMat.uniforms;u.uTex.value=e.texture,u.uDepth.value=e.depthTexture,u.uSunUv.value.set(this.sun.x*.5+.5,this.sun.y*.5+.5),u.uStrength.value=r*Math.min(1,h*2.5)*.85,this.pass(t,this.rayMat,this.rayTarget),a.uRays.value=this.rayTarget.texture,a.uRaysOn.value=1}}a.uTex.value=e.texture,a.uDepth.value=e.depthTexture,a.uBloom.value=this.mips[0].texture,this.pass(t,this.material,null),t.autoClear=!0}dispose(){for(const t of[...this.mips,this.aoTarget,this.rayTarget])t?.dispose();for(const t of[this.downMat,this.upMat,this.aoMat,this.rayMat,this.material])t.dispose();this.quad.geometry.dispose()}}const $u={low:{tier:0,ratio:.75,shadow:0,reflect:0,bloom:!1,sky:512,density:.4,clouds:12,ao:!1,rays:!1,dof:!1},medium:{tier:1,ratio:1,shadow:1024,reflect:.35,bloom:!0,sky:768,density:.65,clouds:16,ao:!1,rays:!0,dof:!1},high:{tier:2,ratio:1.25,shadow:2048,reflect:.5,bloom:!0,sky:1024,density:1,clouds:22,ao:!0,rays:!0,dof:!0},ultra:{tier:2,ratio:2,shadow:4096,reflect:.75,bloom:!0,sky:1536,density:1.4,clouds:30,ao:!0,rays:!0,dof:!0}};class P_{gl;scene=new Vs;camera=new Xe(55,1,.5,2e4);mirror=new Xe;quality;sky;ocean;islands;fx;mats=o_();post=new R_;ships=new Map;sun=new _x(16777215,3);hemi=new mx(12571903,2240568,.4);lightRight=new L;lightUp=new L;mirrorFog=new xl(16777215,0);mirrorDensity=2e-4;clipPlane=new jn;clip=new ne;clipQ=new ne;waterUp=new L(0,1,0);followY=0;speedEase=0;punch=0;dof=0;focus=60;solid;main;reflection;copy;copyScene=new Vs;copyCamera=new ds(-1,1,1,-1,0,1);eye=new L;target=new L;tmp=new L;tmp2=new L;shown=null;cine=0;hurt=0;lastHp=0;clock=0;dynamicScale=1;slow=0;fast=0;constructor(t,e){this.quality=$u[e],this.gl=new Uv({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.gl.shadowMap.enabled=this.quality.shadow>0,this.gl.shadowMap.type=this.quality.tier===2?Oh:ll,this.gl.info.autoReset=!1,this.sky=new x_(this.gl,this.quality.sky,this.quality.clouds),this.ocean=new S_(this.quality.tier),this.islands=h_(this.mats,this.quality.density),this.fx=new Kx(this.quality.density,this.quality.tier>0);const n=this.sun.shadow;this.sun.castShadow=this.quality.shadow>0,n.mapSize.setScalar(this.quality.shadow||512),n.camera.left=n.camera.bottom=-75,n.camera.right=n.camera.top=75,n.camera.near=10,n.camera.far=500,n.bias=-4e-4,n.normalBias=.45,n.radius=1.6,this.ocean.uniforms.uShadowTexel.value=1/(this.quality.shadow||512),this.sun.layers.enableAll(),this.hemi.layers.enableAll(),this.sky.dome.layers.set(0),this.ocean.mesh.layers.set(3),this.scene.add(this.sky.dome,this.sun,this.sun.target,this.hemi,this.islands.group,this.ocean.mesh,this.fx.group,this.fx.solids),this.copy=new ce(new tn(2,2),new Fe({uniforms:{uTex:{value:null},uDepth:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uTex, uDepth; varying vec2 vUv; void main(){ gl_FragColor = texture2D(uTex, vUv); gl_FragDepth = texture2D(uDepth, vUv).x; }",depthTest:!0,depthWrite:!0,depthFunc:$r})),this.copy.frustumCulled=!1,this.copyScene.add(this.copy),this.resize()}resize(){const t=window.innerWidth,e=window.innerHeight,n=Math.min(window.devicePixelRatio||1,this.quality.ratio)*this.dynamicScale;this.gl.setPixelRatio(n),this.gl.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix();const s=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));for(const c of[this.solid,this.main,this.reflection])c?.dispose();const o=c=>new Ye(s,r,{type:wn,samples:c,depthTexture:new vl(s,r,pn)});this.solid=o(this.quality.ratio>=2?4:this.quality.tier===2?2:0),this.main=o(0);const a=this.quality.reflect||.1;this.reflection=new Ye(Math.max(2,Math.round(s*a)),Math.max(2,Math.round(r*a)),{type:wn}),this.post.setSize(s,r),this.fx.setScene(this.solid.depthTexture,s,r,this.camera.near,this.camera.far),this.ocean.uniforms.uResolution.value.set(s,r)}adapt(t){this.slow=t>37?this.slow+1:Math.max(0,this.slow-2),this.fast=t<17.5?this.fast+1:0,this.slow>90&&this.dynamicScale>.55?(this.dynamicScale-=.15,this.slow=0,this.resize()):this.fast>900&&this.dynamicScale<1&&(this.dynamicScale+=.15,this.fast=0,this.resize())}reset(t){for(const e of this.ships.values())e.dispose();this.ships.clear(),this.sky.reset(),this.shown=null,this.lastHp=t.player.hp,this.hurt=0,this.followY=t.player.y,this.punch=0}event(t,e){this.fx.event(t,e,this.camera),this.ships.get(t.ship)?.event(t),t.ship===e.player.id&&(t.kind==="fire"?this.punch=Math.min(1,this.punch+.22):(t.kind==="hitHull"||t.kind==="collide"||t.kind==="aground"||t.kind==="mastFall")&&(this.punch=Math.min(1.4,this.punch+.5)))}syncShips(t,e){const n=new Set;for(const s of t.ships){n.add(s.id);let r=this.ships.get(s.id);r&&r.cls!==s.cls&&(r.dispose(),r=void 0),r||(r=new a_(s.cls,s.faction,this.mats),this.scene.add(r.root),this.ships.set(s.id,r)),r.root.visible=s===t.player||jt(s.x,s.z,this.camera.position.x,this.camera.position.z)<2600,r.root.visible&&(r.update(s,t.time,t.weather.windHeading,t.weather.windSpeed,e),r.setShadows(jt(s.x,s.z,t.player.x,t.player.z)<110))}for(const[s,r]of this.ships)n.has(s)||(r.dispose(),this.ships.delete(s))}placeCamera(t,e,n){const s=t.player,r=Ht[s.cls],o=this.camera,a=this.shown!==e.mode;this.shown=e.mode;const c=st(Math.hypot(s.vx,s.vz)/r.speed,0,1.2);this.speedEase+=(c-this.speedEase)*st(n*.8,0,1),this.punch=Math.max(0,this.punch-n*2.4);const l=e.shake?1:0,h=e.spyglass?16:(e.mode==="deck"?68:52+this.speedEase*5*l)+this.punch*2.2*l;if(o.fov+=(h-o.fov)*st(n*8,0,1),a&&(this.followY=s.y),this.followY+=(s.y-this.followY)*st(n*.9,0,1),e.orbit||e.mode==="cinematic"){this.cine+=n;const u=e.orbit?0:Math.floor(this.cine/9)%4,d=this.cine%9,p=s.heading+(e.orbit?this.cine*.045+2.3:[.9+d*.06,2.6+d*.03,-1.45+d*.04,-2.7-d*.05][u]),g=r.length*(e.orbit?2.3:[1.5,2.6,1.15,2.1][u]),_=e.orbit?r.length*.42:[r.free+3,r.length*.9,r.free+1,r.length*.4][u];this.eye.set(s.x+Math.sin(p)*g,s.y+_,s.z+Math.cos(p)*g),this.target.set(s.x,s.y+r.masts[0].height*.32,s.z),o.position.copy(this.eye),this.focus=o.position.distanceTo(this.target)}else if(e.mode==="deck"){const u=this.ships.get(s.id);u&&(u.root.updateMatrixWorld(),u.deckEye(this.eye)),o.position.copy(this.eye);const d=e.yaw;this.target.set(this.eye.x+Math.sin(d)*Math.cos(e.pitch),this.eye.y-Math.sin(e.pitch),this.eye.z+Math.cos(d)*Math.cos(e.pitch))}else{const u=(r.length*1.9*e.zoom+8)*(1+this.speedEase*.1*l),d=this.followY+r.free+r.length*.2;this.eye.set(s.x-Math.sin(e.yaw)*Math.cos(e.pitch)*u,d+Math.sin(e.pitch)*u,s.z-Math.cos(e.yaw)*Math.cos(e.pitch)*u),a?o.position.copy(this.eye):o.position.lerp(this.eye,st(n*9,0,1)),this.target.set(s.x+Math.sin(e.yaw)*r.length,d,s.z+Math.cos(e.yaw)*r.length)}if(e.mode!=="deck"||e.orbit){const u=Math.max(Pe(t.waves,o.position.x,o.position.z,t.time)+1.4,un(o.position.x,o.position.z)+3);o.position.y=Math.max(o.position.y,u)}if(o.up.set(0,1,0),e.mode==="chase"&&e.shake&&!e.orbit){const u=xe(e.yaw-s.heading),d=(s.roll*Math.cos(u)-s.pitch*Math.sin(u))*.14;o.up.set(Math.cos(e.yaw)*d,1,-Math.sin(e.yaw)*d).normalize()}if(e.mode==="deck"&&e.shake&&!e.orbit){const u=xe(e.yaw-s.heading),d=s.roll*Math.cos(u)-s.pitch*Math.sin(u);o.up.set(Math.cos(e.yaw)*d*.6,1,-Math.sin(e.yaw)*d*.6).normalize()}if(o.lookAt(this.target),e.shake){const u=this.fx.shake*this.fx.shake*.016+t.weather.lightning*.001+st(t.weather.sea-1.6,0,1.5)*.0012,d=this.clock;o.rotateX((Math.sin(d*61)+Math.sin(d*23.7+1.3)*.6)*u),o.rotateY((Math.sin(d*47)+Math.sin(d*31.1+4.1)*.6)*u),o.rotateZ((Math.sin(d*53)+Math.sin(d*17.3+2.2)*.5)*u*.6)}o.updateProjectionMatrix(),o.updateMatrixWorld()}aim(t,e,n){const s=t.player,r=this.camera.getWorldDirection(this.tmp),o=this.camera.position;let a=0,c=o.x,l=o.z;for(let v=8;v<900&&(c=o.x+r.x*v,l=o.z+r.z*v,!(o.y+r.y*v<=1));v+=4);a=jt(s.x,s.z,c,l);let h=Math.atan2(c-s.x,l-s.z);(a<30||e.mode==="chase"&&jt(o.x,o.z,c,l)<jt(o.x,o.z,s.x,s.z))&&(h=Math.atan2(r.x,r.z),a=200);const u=n==="grape"?190:n==="chain"?320:480;a=st(a,30,u);let d=1,p=.09,g=null;for(const v of t.ships){if(v===s||v.sinking>0)continue;const x=this.tmp2.set(v.x-o.x,v.y+Ht[v.cls].free-o.y,v.z-o.z),y=Math.abs(xe(Math.atan2(x.x,x.z)-Math.atan2(r.x,r.z))),D=jt(s.x,s.z,v.x,v.z);y<p&&D<u&&(p=y,g=v)}if(g){a=jt(s.x,s.z,g.x,g.z),h=Math.atan2(g.x-s.x,g.z-s.z)+st(xe(h-Math.atan2(g.x-s.x,g.z-s.z)),-.05,.05);const v=Math.atan2(r.y,Math.hypot(r.x,r.z));d=g.y+Ht[g.cls].free*.55+st((v+e.pitch*0)*a*.25+4,-2,n==="chain"?18:6)}for(const v of t.forts){if(v.hp<=0)continue;const x=Math.abs(xe(Math.atan2(v.x-o.x,v.z-o.z)-Math.atan2(r.x,r.z))),y=jt(s.x,s.z,v.x,v.z);x<p&&y<u&&(p=x,a=y,h=Math.atan2(v.x-s.x,v.z-s.z),d=v.y+5)}const _=s.x+Math.sin(h)*a,m=s.z+Math.cos(h)*a,f=is(s,_,m);return{x:_,y:d,z:m,range:a,side:f.side,bears:f.off<=El}}trajectory(t,e,n){const s=[],r=t.player;if(e&&e.bears&&r.sinking===0){const o=ms[n],a=Tl(r);for(const c of[0,Math.floor(a/2),a-1]){const l=Pu(r,e.side,c),h=jt(l.x,l.z,e.x,e.z),u=Math.atan2(e.x-l.x,e.z-l.z),d=Du(n,h,e.y-l.y);let{x:p,y:g,z:_}=l,m=Math.sin(u)*Math.cos(d)*o.speed,f=Math.sin(d)*o.speed,v=Math.cos(u)*Math.cos(d)*o.speed;for(let x=0;x<160&&g>-.5&&Math.hypot(p-l.x,_-l.z)<h+8;x++){const y=Math.hypot(m,f,v);m-=o.drag*y*m*.05,f-=(o.drag*y*f+9.81)*.05,v-=o.drag*y*v*.05;const D=p+m*.05,C=g+f*.05,b=_+v*.05;x%2===0&&s.push(p,g,_,D,C,b),p=D,g=C,_=b}}}this.fx.setTrajectory(s)}reflect(){const t=this.camera,e=this.mirror;e.fov=t.fov,e.aspect=t.aspect,e.position.set(t.position.x,-t.position.y,t.position.z);const n=t.getWorldDirection(this.tmp);e.up.set(0,1,0).applyQuaternion(t.quaternion),e.up.y*=-1,e.lookAt(e.position.x+n.x,e.position.y-n.y,e.position.z+n.z),e.updateMatrixWorld(),e.projectionMatrix.copy(t.projectionMatrix);const s=this.ocean.uniforms.uReflMatrix.value;s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(e.projectionMatrix).multiply(e.matrixWorldInverse);const r=this.clipPlane.set(this.waterUp,.3).applyMatrix4(e.matrixWorldInverse),o=this.clip.set(r.normal.x,r.normal.y,r.normal.z,r.constant),a=e.projectionMatrix.elements,c=this.clipQ.set((Math.sign(o.x)+a[8])/a[0],(Math.sign(o.y)+a[9])/a[5],-1,(1+a[10])/a[14]);o.multiplyScalar(2/o.dot(c)),a[2]=o.x,a[6]=o.y,a[10]=o.z+1,a[14]=o.w,e.layers.set(1),this.gl.shadowMap.autoUpdate=!1,this.gl.setRenderTarget(this.reflection),this.gl.setClearColor(0,0),this.gl.clear(),this.scene.fog=this.mirrorFog,this.mirrorFog.density=this.mirrorDensity,this.gl.render(this.scene,e),this.mirrorFog.density=0,this.gl.shadowMap.autoUpdate=!0}render(t,e,n,s){this.clock+=s;const r=this.gl;r.info.reset(),this.placeCamera(t,e,s);const o=this.fx.flash*(.55+.45*Math.sin(this.clock*55));this.sky.update(t.hour,t.weather,t.time,s,o),this.syncShips(t,s);const a=this.sky,c=1-a.night;this.scene.environment=a.environment,this.scene.environmentIntensity=1+a.night*.6,this.sun.color.copy(a.lightColor),this.sun.intensity=a.lightPower+o*5;const l=150/(this.quality.shadow||512),h=this.lightRight.set(0,1,0).cross(a.lightDir).normalize(),u=this.lightUp.copy(a.lightDir).cross(h),d=this.sun.target.position.set(t.player.x,0,t.player.z),p=Math.round(d.dot(h)/l)*l,g=Math.round(d.dot(u)/l)*l,_=d.dot(a.lightDir);d.set(0,0,0).addScaledVector(h,p).addScaledVector(u,g).addScaledVector(a.lightDir,_),this.sun.position.copy(a.lightDir).multiplyScalar(220).add(d),this.hemi.color.copy(a.zenith).lerp(a.horizon,.5);const m=this.hemi.groundColor.copy(a.lightColor).multiplyScalar(.08*c);m.setRGB(m.r+.02,m.g+.05,m.b+.06),this.hemi.intensity=.22+a.night*.5+o*3,this.mats.setNight(a.night),this.islands.update(t.time,a.night),this.fx.update(r,t,s,this.camera,c,a);const f=n?this.aim(t,e,n):null;this.trajectory(t,f&&e.mode!=="cinematic"?f:null,n??"round");const v=this.ocean.uniforms;this.ocean.setWaves(t.waves,t.time),v.uCentre.value.set(Math.round(this.camera.position.x*.5)*2,Math.round(this.camera.position.z*.5)*2),v.uSky.value=a.texture,v.uSunDir.value.copy(a.lightDir),v.uSunColor.value.copy(a.lightColor),v.uSunPower.value=a.lightPower,v.uAmbient.value.copy(a.zenith).lerp(a.horizon,.4).multiplyScalar(.9),v.uCloud.value=t.weather.cloud,v.uCloudTime.value=t.time;const x=this.sun.shadow;v.uShadowOn.value=this.quality.shadow>0&&x.map?1:0,v.uShadowMap.value=x.map?.texture??null,v.uShadowMatrix.value.copy(x.matrix),v.uWind.value=t.weather.windSpeed,v.uWindDir.value.set(Math.sin(t.weather.windHeading),Math.cos(t.weather.windHeading)),v.uWindDir.value.set(.644,.765),v.uRain.value=t.weather.rain,v.uFlash.value=o,v.uWake.value=this.fx.wake.target.texture,v.uWakeCentre.value.copy(this.fx.wake.centre),v.uWakeSize.value=this.fx.wake.size,v.uNear.value=this.camera.near,v.uFar.value=this.camera.far,this.mirrorFog.color.copy(a.horizon),this.mirrorDensity=(12e-5+Math.pow(st(t.weather.fog,0,1),2)*.0036+t.weather.rain*4e-4)*1.5,v.uReflOn.value=this.quality.reflect>0?1:0,this.quality.reflect>0&&this.reflect(),v.uRefl.value=this.reflection.texture,this.camera.layers.set(0),this.camera.layers.enable(1),r.setRenderTarget(this.solid),r.setClearColor(0,1),r.clear(),r.render(this.scene,this.camera);const y=this.copy.material.uniforms;y.uTex.value=this.solid.texture,y.uDepth.value=this.solid.depthTexture,r.setRenderTarget(this.main),r.clear(),r.render(this.copyScene,this.copyCamera),r.autoClear=!1,r.shadowMap.autoUpdate=!1,v.uScene.value=this.solid.texture,v.uDepth.value=this.solid.depthTexture,this.camera.layers.set(3),r.render(this.scene,this.camera),this.camera.layers.set(2),r.render(this.scene,this.camera),r.shadowMap.autoUpdate=!0,r.autoClear=!0;const D=t.player.hp;D<this.lastHp-1&&(this.hurt=Math.min(1,this.hurt+(this.lastHp-D)/120)),this.lastHp=D,this.hurt=Math.max(0,this.hurt-s*.5);const C=this.post.material.uniforms;C.uInvProj.value.copy(this.camera.projectionMatrixInverse),C.uCamWorld.value.copy(this.camera.matrixWorld),C.uFogColor.value.copy(a.horizon).multiplyScalar(1+o),C.uSunColor.value.copy(a.lightColor).multiplyScalar(.7*c*(1-t.weather.cloud*.8)),C.uSunDir.value.copy(a.lightDir),C.uFogDensity.value=12e-5+Math.pow(st(t.weather.fog,0,1),2)*.0036+t.weather.rain*4e-4,C.uTime.value=this.clock%1e3,C.uRain.value=t.weather.rain,C.uUnder.value=this.camera.position.y<Pe(t.waves,this.camera.position.x,this.camera.position.z,t.time)?1:0,C.uNight.value=a.night,C.uHurt.value=this.hurt+(t.player.hp<t.player.maxHp*.25?.25:0),C.uExposure.value=.74+a.night*1.3+a.grey*.25*c,C.uCloud.value=t.weather.cloud,C.uCloudTime.value=t.time,C.uShade.value=.55*c*(1-a.grey*.75);const b=e.orbit||e.mode==="cinematic",T=this.quality.dof?b?.75:e.spyglass?.5:0:0;this.dof+=(T-this.dof)*st(s*3,0,1),b||(this.focus=f?this.camera.position.distanceTo(this.tmp.set(f.x,f.y,f.z)):300),C.uDof.value=this.dof,C.uFocus.value=this.focus,C.uSpy.value+=((e.spyglass?1:0)-C.uSpy.value)*st(s*9,0,1);const S=c*(1-a.grey)*st(a.lightPower/3,0,1)*(1-st(t.weather.fog,0,1)*.6);return this.post.render(r,this.main,this.camera,a.lightDir,S,this.quality),f}project(t,e,n){return this.tmp2.set(t,e,n).project(this.camera),this.tmp2.z>1?null:{x:(this.tmp2.x*.5+.5)*window.innerWidth,y:(-this.tmp2.y*.5+.5)*window.innerHeight}}dispose(){for(const t of this.ships.values())t.dispose();this.sky.dispose(),this.ocean.dispose(),this.islands.dispose(),this.fx.dispose(),this.mats.dispose(),this.post.dispose();for(const t of[this.solid,this.main,this.reflection])t.dispose();this.gl.dispose()}}class D_{ctx=null;master;muffle;noise;brown;loops;firePan;volume=.8;listener={x:0,y:0,z:0,fx:0,fz:1};next={creak:2,gull:4,bell:3,flap:0,chant:12,swell:0,crackle:0,drip:0,slam:0,gust:6,rope:3};gust=0;lastEcho=-10;voices=0;unlock(){if(this.ctx){this.ctx.resume();return}const t=this.ctx=new AudioContext;this.muffle=t.createBiquadFilter(),this.muffle.type="lowpass",this.muffle.frequency.value=18e3;const e=t.createDynamicsCompressor();e.threshold.value=-16,this.master=t.createGain(),this.master.gain.value=this.volume,this.master.connect(this.muffle).connect(e).connect(t.destination),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate),this.brown=t.createBuffer(1,t.sampleRate*5,t.sampleRate);const n=this.noise.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=Math.random()*2-1;const s=this.brown.getChannelData(0);let r=0;for(let a=0;a<s.length;a++)r=(r+.02*(Math.random()*2-1))/1.02,s[a]=r*3.4;this.firePan=t.createStereoPanner(),this.firePan.connect(this.master);const o=(a,c,l,h,u=this.master)=>{const d=t.createBufferSource();d.buffer=a,d.loop=!0;const p=t.createBiquadFilter();p.type=c,p.frequency.value=l,p.Q.value=h;const g=t.createGain();return g.gain.value=0,d.connect(p).connect(g).connect(u),d.start(0,Math.random()*2),{gain:g,filter:p}};this.loops={surf:o(this.brown,"lowpass",520,.4),wash:o(this.noise,"bandpass",1500,.5),wind:o(this.brown,"bandpass",420,.9),whistle:o(this.noise,"bandpass",900,9),rain:o(this.noise,"highpass",2600,.3),harbour:o(this.brown,"bandpass",330,2.5),deck:o(this.brown,"bandpass",240,.8),fire:o(this.noise,"bandpass",2100,.6,this.firePan),roar:o(this.brown,"lowpass",300,.5,this.firePan)}}quiet(){if(!this.ctx)return;const t=this.ctx.currentTime;this.loops.fire.gain.gain.setTargetAtTime(0,t,.2),this.loops.roar.gain.gain.setTargetAtTime(0,t,.2)}setVolume(t){this.volume=t,this.ctx&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}setListener(t){this.listener=t}place(t,e,n){const s=this.ctx,r=t-this.listener.x,o=e-this.listener.z,a=Math.hypot(r,o),c=1/(1+a/n);if(c<.04)return null;const l=s.createStereoPanner();l.pan.value=Math.max(-.9,Math.min(.9,(-r*this.listener.fz+o*this.listener.fx)/(a+20)));const h=s.createBiquadFilter();return h.type="lowpass",h.frequency.value=Math.max(500,16e3/(1+a/90)),h.connect(l).connect(this.master),{out:h,level:c,delay:Math.min(3,a/343)}}burst(t,e,n,s,r,o,a,c,l,h=.7){const u=this.ctx;if(this.voices>90)return;this.voices++;const d=u.createBufferSource();d.buffer=n,d.loop=!0;const p=u.createBiquadFilter();p.type=s,p.Q.value=h,p.frequency.setValueAtTime(r,e),p.frequency.exponentialRampToValueAtTime(Math.max(30,o),e+l);const g=u.createGain();g.gain.setValueAtTime(1e-4,e),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),e+c),g.gain.exponentialRampToValueAtTime(1e-4,e+l),d.connect(p).connect(g).connect(t),d.onended=()=>this.voices--,d.start(e,Math.random()*2),d.stop(e+l+.05)}tone(t,e,n,s,r,o,a,c,l){const h=this.ctx;if(this.voices>90)return;this.voices++;const u=h.createOscillator();u.type=n,u.frequency.setValueAtTime(s,e),u.frequency.exponentialRampToValueAtTime(Math.max(20,r),e+c);const d=h.createGain();if(d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),e+a),d.gain.exponentialRampToValueAtTime(1e-4,e+c),l){const p=h.createBiquadFilter();p.type="bandpass",p.frequency.value=l,p.Q.value=3,u.connect(p).connect(d).connect(t)}else u.connect(d).connect(t);u.onended=()=>this.voices--,u.start(e),u.stop(e+c+.05)}cannon(t,e){if(!this.ctx)return;const n=this.place(t,e,90);if(!n)return;const s=this.ctx.currentTime+n.delay,r=.9+Math.random()*.25;this.burst(n.out,s,this.noise,"lowpass",5e3*r,300,n.level*.9,.004,.22),this.burst(n.out,s,this.brown,"lowpass",700*r,60,n.level*1.5,.008,1.7),this.tone(n.out,s,"sine",95*r,28,n.level*1.1,.005,.55),s-this.lastEcho>.5&&this.voices<50&&(this.lastEcho=s,this.burst(n.out,s+.32+Math.random()*.12,this.brown,"lowpass",420,70,n.level*.7,.2,2.6)),n.level>.45&&this.voices<45&&this.burst(n.out,s+.05,this.brown,"bandpass",150,90,n.level*.35,.03,.5,2)}rip(t,e){if(!this.ctx)return;const n=this.place(t,e,60);if(!n)return;const s=this.ctx.currentTime+n.delay;this.burst(n.out,s,this.noise,"bandpass",3800,1100,n.level*.4,.004,.32,1.2),this.burst(n.out,s+.02,this.brown,"lowpass",800,180,n.level*.35,.01,.2)}mastFall(t,e){if(!this.ctx)return;const n=this.place(t,e,110);if(!n)return;const s=this.ctx.currentTime+n.delay;this.burst(n.out,s,this.noise,"bandpass",1700,500,n.level*1.1,.002,.12,3),this.tone(n.out,s,"triangle",240,70,n.level*.6,.003,.25);for(let o=0;o<14;o++){const a=s+.15+Math.pow(Math.random(),.7)*1.9;this.burst(n.out,a,this.noise,"bandpass",700+Math.random()*2400,500,n.level*.4,.002,.04+Math.random()*.06,6)}const r=85+Math.random()*30;this.tone(n.out,s+.2,"sawtooth",r*1.5,r*.6,n.level*.25,.3,1.9,420),this.burst(n.out,s+2.2,this.brown,"lowpass",600,60,n.level*1.3,.02,1.4),this.burst(n.out,s+2.25,this.noise,"bandpass",900,2400,n.level*.45,.06,1.3,.6)}sinking(t,e){if(!this.ctx)return;const n=this.place(t,e,150);if(!n)return;const s=this.ctx.currentTime+n.delay;for(let r=0;r<5;r++){const o=48+Math.random()*55,a=s+.6+r*1.7+Math.random()*.8;this.tone(n.out,a,"sawtooth",o*(.9+Math.random()*.5),o*(.6+Math.random()*.5),n.level*.3,.5,1.6+Math.random()*1.2,260+Math.random()*260)}for(let r=0;r<26&&this.voices<60;r++){const o=s+1+Math.random()*9,a=180+Math.random()*500;this.tone(n.out,o,"sine",a,a*1.9,n.level*.09,.01,.07+Math.random()*.08)}this.burst(n.out,s+1,this.noise,"bandpass",500,1500,n.level*.3,2.5,9,.5)}impact(t,e,n){if(!this.ctx)return;const s=this.place(t,e,70);if(!s)return;const r=this.ctx.currentTime+s.delay;this.tone(s.out,r,"triangle",190,55,s.level*.55*n,.003,.3),this.burst(s.out,r,this.noise,"bandpass",2400,500,s.level*.7*n,.003,.35,1.4);for(let o=0;o<5;o++)this.burst(s.out,r+Math.random()*.28,this.noise,"bandpass",900+Math.random()*2600,700,s.level*.35*n,.002,.05,7)}splash(t,e){if(!this.ctx)return;const n=this.place(t,e,55);if(!n)return;const s=this.ctx.currentTime+n.delay;this.burst(n.out,s,this.noise,"bandpass",700,2600,n.level*.4,.05,1.1,.6),this.burst(n.out,s,this.brown,"lowpass",500,120,n.level*.5,.01,.4)}explosion(t,e){if(!this.ctx)return;const n=this.place(t,e,220);if(!n)return;const s=this.ctx.currentTime+n.delay;this.burst(n.out,s,this.noise,"lowpass",7e3,200,n.level,.004,.7),this.burst(n.out,s,this.brown,"lowpass",900,35,n.level*1.8,.01,3.2),this.tone(n.out,s,"sine",70,22,n.level*1.2,.008,1.3);for(let r=0;r<9;r++){const o=s+.9+Math.random()*2.2;this.burst(n.out,o,this.noise,"bandpass",600+Math.random()*500,2200,n.level*.14,.03,.5,.7),r%3===0&&this.tone(n.out,o,"triangle",150+Math.random()*90,60,n.level*.16,.003,.18)}}thunder(t,e){if(!this.ctx)return;const n=this.place(t,e,900);if(!n)return;const s=this.ctx.currentTime+n.delay;this.burst(n.out,s,this.noise,"bandpass",3e3,300,n.level*.7,.01,.6,.5);for(let r=0;r<4;r++)this.burst(n.out,s+r*.45+Math.random()*.3,this.brown,"lowpass",360,45,n.level*(1.4-r*.22),.09,2.4)}shout(t=.25,e=700){if(!this.ctx)return;const n=this.ctx.currentTime;for(let s=0;s<4;s++){const r=105+Math.random()*70;this.tone(this.master,n+Math.random()*.09,"sawtooth",r*1.15,r*.82,t*.5,.05,.45+Math.random()*.15,e+Math.random()*180)}}coin(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,n]of[1760,2350,2790].entries())this.tone(this.master,t+e*.07,"sine",n,n*.995,.12,.004,.5)}click(){this.ctx&&this.burst(this.master,this.ctx.currentTime,this.noise,"bandpass",1900,900,.14,.002,.06,5)}update(t,e){const n=this.ctx;if(!n||n.state!=="running")return;const s=n.currentTime,r=(h,u,d)=>{h.gain.gain.setTargetAtTime(u,s,.3),d&&h.filter.frequency.setTargetAtTime(d,s,.4)};this.muffle.frequency.setTargetAtTime(t.muffled?450:18e3,s,.1),this.next.swell+=e;const o=.75+.25*Math.sin(this.next.swell*.7)*Math.sin(this.next.swell*.23+1),a=Math.min(1,t.wind/22);r(this.loops.surf,(.14+t.sea*.09+t.coast*.08)*o,420+t.sea*160),r(this.loops.wash,Math.min(.16,t.speed*.011)+t.coast*.03*o),this.next.gust-=e,this.next.gust<=0&&(this.next.gust=5+Math.random()*11,this.gust=.5+Math.random()*.5),this.gust=Math.max(0,this.gust-e*.22);const c=Math.min(1.25,a*(1+Math.sin(Math.min(1,this.gust)*Math.PI)*.45));r(this.loops.wind,.05+c*c*.55,260+c*420+Math.sin(this.next.swell*1.3)*90),r(this.loops.whistle,Math.max(0,c-.55)*.07,800+c*160+Math.sin(this.next.swell*.9)*240),r(this.loops.rain,t.rain*.16),r(this.loops.deck,t.rain*.11,200+t.rain*90);const l=.75+.25*Math.sin(this.next.swell*13.7)*Math.sin(this.next.swell*5.1);if(r(this.loops.fire,t.fire*.05*l,1700+t.fire*900),r(this.loops.roar,t.fire*t.fire*.3*l,220+t.fire*160),this.firePan.pan.setTargetAtTime(Math.max(-.8,Math.min(.8,t.firePan)),s,.2),t.fire>.03&&(this.next.crackle-=e,this.next.crackle<=0)){this.next.crackle=(.02+Math.random()*.16)/(.4+t.fire);const h=1200+Math.random()*4200;this.burst(this.firePan,s,this.noise,"bandpass",h,h*.6,t.fire*(.05+Math.random()*.16),.001,.012+Math.random()*.03,4),Math.random()<.06&&this.tone(this.firePan,s,"triangle",300+Math.random()*200,90,t.fire*.2,.002,.12)}if(t.rain>.05&&!t.muffled&&(this.next.drip-=e,this.next.drip<=0)){this.next.drip=(.03+Math.random()*.1)/t.rain;const h=1500+Math.random()*3500;this.burst(this.master,s,this.noise,"bandpass",h,h*.8,t.rain*(.01+Math.random()*.025),.001,.02,9)}if(this.next.slam-=e,t.plunge>.35&&this.next.slam<=0&&(this.next.slam=1.6+Math.random()*1.2,this.burst(this.master,s,this.brown,"lowpass",300,50,t.plunge*.5,.03,.7),this.burst(this.master,s+.08,this.noise,"bandpass",900,3200,t.plunge*.16,.12,1.5,.5)),this.next.rope-=e,this.next.rope<=0){this.next.rope=1.5+Math.random()*5/(.4+t.strain*2+a);const h=300+Math.random()*260;this.tone(this.master,s,"sawtooth",h,h*(1.05+Math.random()*.2),.008+t.strain*.02,.06,.2+Math.random()*.25,1300+Math.random()*900),Math.random()<.5&&this.burst(this.master,s+.1+Math.random()*.3,this.noise,"bandpass",520+Math.random()*300,400,.02+t.strain*.04,.002,.03,8)}if(r(this.loops.harbour,t.harbour*.12*(.7+.3*Math.sin(this.next.swell*5.3)*Math.sin(this.next.swell*2.1))),this.next.creak-=e,this.next.creak<=0){this.next.creak=1.2+Math.random()*4/(.5+t.strain*3);const h=70+Math.random()*120;this.tone(this.master,s,"sawtooth",h,h*(.7+Math.random()*.6),.03+t.strain*.05,.12,.35+Math.random()*.6,500+Math.random()*700),Math.random()<.3&&this.tone(this.master,s+.2,"triangle",640,910,.012,.1,.3,900)}if(this.next.flap-=e,t.luff>.3&&this.next.flap<=0&&(this.next.flap=.12+Math.random()*.3,this.burst(this.master,s,this.brown,"lowpass",900,200,.18*t.luff,.01,.14)),this.next.gull-=e,this.next.gull<=0&&(this.next.gull=2+Math.random()*7,t.coast>.15&&t.night<.5&&t.rain<.4)){const h=1300+Math.random()*500;for(let u=0;u<1+Math.floor(Math.random()*3);u++)this.tone(this.master,s+u*.28,"sawtooth",h*1.25,h*.8,.02*t.coast,.04,.24,h*1.4)}if(this.next.bell-=e,this.next.bell<=0&&(this.next.bell=9+Math.random()*14,t.harbour>.3))for(const[h,u]of[[1,.09],[2.76,.04],[5.4,.015]])this.tone(this.master,s,"sine",520*h,519*h,u*t.harbour,.005,2.6);this.next.chant-=e,this.next.chant<=0&&(this.next.chant=14+Math.random()*18,t.speed>2&&this.shout(.07,520))}}function Cs(i,t,e){const n=Ht[t.cls];let s=e;const r=xe(s-i.weather.windHeading);if(Math.abs(r)>2.15){const c=xe(t.heading-i.weather.windHeading)>=0?1:-1;s=xe(i.weather.windHeading+2.1*c)}const o=n.length*2+Math.max(0,Au(t))*9,a=c=>{for(const l of[.35,.7,1])if(un(t.x+Math.sin(c)*o*l,t.z+Math.cos(c)*o*l)>-n.draft-2)return!0;return!1};if(a(s)){for(const c of[.5,-.5,1,-1,1.6,-1.6,2.4,-2.4])if(!a(s+c)){s+=c;break}}t.controls.helm=st(-xe(s-t.heading)*1.8,-1,1)}function L_(i,t,e,n){return n<90&&e.crew>12?"grape":e.sails>.55&&Math.hypot(e.vx,e.vz)>7&&n<260?"chain":(t.cls==="warship"||t.cls==="galleon")&&i.rng.chance(.25)?"shell":"round"}function I_(i,t,e){if(t===i.player||t.sinking>0)return;if(t.boarding!==null||t.captured){t.controls.sail=0,t.controls.helm=0;return}const n=Ht[t.cls],s=i.player,r=jt(t.x,t.z,s.x,s.z),o=t.ai;if(t.faction==="choir"&&r<620&&(o.hostile=!0),t.faction==="crown"&&i.profile.reputation.crown<-10&&r<620&&(o.hostile=!0),o.think-=e,o.think<=0){o.think=i.rng.range(1.5,3);const c=t.hp<t.maxHp*.3||t.crew<n.crew*.25||t.water>.55;o.hostile&&s.sinking===0?c||t.cls==="merchant"?o.mode="flee":t.crew>s.crew*1.6&&s.hp<s.maxHp*.45&&r<260?o.mode="board":o.mode="engage":o.mode=t.cls==="merchant"?"trade":"patrol",(o.mode==="patrol"||o.mode==="trade")&&jt(t.x,t.z,o.goalX,o.goalZ)<90&&(o.goalX=t.x+i.rng.range(-800,800),o.goalZ=t.z+i.rng.range(-800,800))}const a=Math.atan2(s.x-t.x,s.z-t.z);if(t.controls.sail=2,o.mode==="flee"){const c=xe(a+Math.PI);Cs(i,t,xe(c+xe(i.weather.windHeading-c)*.4)),t.controls.sail=3}else if(o.mode==="board")Cs(i,t,Math.atan2(s.x+s.vx*4-t.x,s.z+s.vz*4-t.z)),t.controls.sail=r>90?3:1;else if(o.mode==="engage"){const l=t.hp/t.maxHp>.6?150:250;if(r>l*2.2){const h=l*.9;Cs(i,t,Math.atan2(s.x+Math.sin(s.heading+o.flank)*h-t.x,s.z+Math.cos(s.heading+o.flank)*h-t.z)),t.controls.sail=3}else{const h=st((r-l)/l,-.7,.9);let u=Math.sign(xe(t.heading-a))||1;const d=u>0?"starboard":"port",p=u>0?"port":"starboard";t.reload[d]>4&&t.reload[p]<=0&&r>110&&(u=-u),Cs(i,t,xe(a+u*(Math.PI/2-h)))}}else Cs(i,t,Math.atan2(o.goalX-t.x,o.goalZ-t.z)),t.controls.sail=o.mode==="trade"?2:1;if(o.hostile&&s.sinking===0&&s.boarding===null){const c=is(t,s.x,s.z);if(c.off<El*.8&&t.reload[c.side]<=0){const l=L_(i,t,s,r);if(r<(l==="grape"?140:l==="chain"?260:340)){const u=r/(ms[l].speed*.85),d=r*(t.cls==="sloop"?.05:.032),p=s.y+(l==="chain"?Ht[s.cls].masts[0].height*.5:Ht[s.cls].free*.5);Lu(i,t,l,s.x+s.vx*u+i.rng.range(-d,d),p,s.z+s.vz*u+i.rng.range(-d,d)),t.reload[c.side]*=1.25}}}}const sl={clear:{windSpeed:9,sea:.75,cloud:.22,fog:.05,rain:0,lightning:0},cloudy:{windSpeed:11,sea:1,cloud:.62,fog:.12,rain:0,lightning:0},fog:{windSpeed:5,sea:.45,cloud:.55,fog:1,rain:0,lightning:0},rain:{windSpeed:12,sea:1.25,cloud:.86,fog:.35,rain:.65,lightning:0},storm:{windSpeed:18,sea:2.3,cloud:.97,fog:.42,rain:.9,lightning:.25},thunder:{windSpeed:21,sea:2.8,cloud:1,fog:.45,rain:1,lightning:1}},U_=1200;function ju(i,t){let e=1,n=1/0;for(const s of He){const r=Math.hypot(i-s.x,t-s.z);r<n&&(n=r,e=s.danger)}return e}function Ku(i){const t=ju(i.player.x,i.player.z),e=["clear","clear","clear","cloudy","cloudy","fog","rain"],n=["clear","cloudy","fog","rain","rain","storm","thunder"];return i.rng.pick(t>=2?n:e)}function N_(i,t){Object.assign(i.weather,sl[t],{id:t}),i.forecast=t,i.waves=bl(i.weather.sea),i.waveSea=i.weather.sea}function Zu(i,t){i.forecastIn-=t,i.forecastIn<=0&&(i.forecast=Ku(i),i.forecastIn=i.rng.range(110,220));const e=i.weather,n=sl[i.forecast],s=st(t/22,0,1);e.windSpeed+=(n.windSpeed-e.windSpeed)*s,e.sea+=(n.sea-e.sea)*s*.6,e.cloud+=(n.cloud-e.cloud)*s,e.fog+=(n.fog-e.fog)*s,e.rain+=(n.rain-e.rain)*s,e.lightning+=(n.lightning-e.lightning)*s,Math.abs(e.sea-sl[e.id].sea)>Math.abs(e.sea-n.sea)&&(e.id=i.forecast);const r=el+Math.sin(i.time/140)*.7+Math.sin(i.time/53)*.2;if(e.windHeading=xe(e.windHeading+xe(r-e.windHeading)*st(t*.2,0,1)),Math.abs(e.sea-i.waveSea)>.008&&(i.waves=bl(e.sea),i.waveSea=e.sea),i.hour=(i.hour+t*24/U_)%24,e.lightning>.1&&(i.strikeIn-=t*e.lightning,i.strikeIn<=0)){i.strikeIn=i.rng.range(3,11);const o=i.rng.range(0,Math.PI*2),a=i.rng.range(200,1400);i.events.push({kind:"thunder",x:i.player.x+Math.cos(o)*a,y:260,z:i.player.z+Math.sin(o)*a,size:a,ship:0})}}const Mn=1/60,Xr="Sovereign’s Grief",z_={player:["Saltcrown"],choir:["Drowned Hymn","Widow’s Tithe","Black Antiphon","Gull’s Debt","Red Vesper","The Low Note"],crown:["Resolute","Steadfast","Vigil","Magistrate","Iron Decree"],ledger:["Fair Margin","Patient Sum","Amber Weight","Good Account","Tally"]};function Il(i,t,e,n,s,r,o){const a=Ht[t],c={id:i.nextId++,cls:t,faction:e,name:o??i.rng.pick(z_[e]),x:n,z:s,heading:r,vx:0,vz:0,yawRate:0,rudder:0,y:0,vy:0,pitch:0,pitchRate:0,roll:0,rollRate:0,yard:0,trimEfficiency:1,sailSet:2,controls:{helm:0,sail:2,anchor:!1,trim:null},hp:a.hull,maxHp:a.hull,sails:1,masts:a.masts.map(()=>1),rudderHp:1,gunsLost:0,crew:a.crew,maxCrew:a.crew,water:0,leaks:0,fires:[],reload:{port:2,starboard:2},recoil:{port:9,starboard:9},sinking:0,sunk:!1,captured:!1,byPlayer:!1,boarding:null,aground:!1,ai:{mode:"patrol",hostile:!1,goalX:n,goalZ:s,flank:i.rng.range(-2,2),think:0,fleet:0}};return i.ships.push(c),c}function F_(i,t){const n={rng:new vn(t),time:0,hour:16.4,weather:{id:"clear",windHeading:.7,windSpeed:9,sea:.75,cloud:.3,fog:.05,rain:0,lightning:0},forecast:"clear",forecastIn:150,waves:bl(.75),waveSea:.75,ships:[],player:null,profile:i,balls:[],pending:[],forts:[],loot:[],events:[],boarding:null,digging:null,nextId:1,spawnIn:6,strikeIn:5,over:null};N_(n,"clear");const s=ii[0];n.player=Il(n,i.ship,"player",s.x+60,s.z+20,1.5,"Saltcrown");const r=n.player;r.maxHp=po(i,i.ship),r.hp=Math.max(r.maxHp*.25,r.maxHp*i.hp),r.crew=i.crew,r.controls.sail=0,r.sailSet=0,r.y=Pe(n.waves,r.x,r.z,0);for(const o of bu){const a=Eu(o),c=i.silenced.includes(o.id)?0:o.hp;n.forts.push({id:o.id,...a,guns:o.guns,hp:c,maxHp:o.hp,reload:4})}return n}function O_(i,t,e){for(let n=0;n<12;n++){const s=i.rng.range(0,Math.PI*2),r=i.rng.range(t,e),o=i.player.x+Math.cos(s)*r,a=i.player.z+Math.sin(s)*r;if(Math.hypot(o,a)<ks&&un(o,a)<-20)return{x:o,z:a}}return null}function k_(i){const t=ju(i.player.x,i.player.z),e=O_(i,560,900);if(!e)return;const n=i.rng.next();let s,r;if(n<.3)s="ledger",r=t>=2?["merchant","brigantine"]:["merchant"];else if(n<.42&&t>=1)s="crown",r=t>=3?["frigate","frigate"]:["brigantine"];else{s="choir";const c=[[["sloop"]],[["sloop"],["brigantine"],["sloop","sloop"]],[["brigantine"],["frigate"],["brigantine","sloop"]],[["frigate","sloop"],["galleon"],["frigate","brigantine","brigantine"]]];r=i.rng.pick(c[t])}const o=i.rng.range(0,Math.PI*2),a=i.nextId;r.forEach((c,l)=>{const h=Il(i,c,s,e.x+l*75,e.z+l*40,o);h.ai.fleet=a,h.ai.flank=l===0?1.4:l===1?-1.4:3,h.ai.goalX=e.x+i.rng.range(-600,600),h.ai.goalZ=e.z+i.rng.range(-600,600),h.y=Pe(i.waves,h.x,h.z,i.time)})}function B_(i){const t=i.profile.quest.step,e=i.player,n=o=>jt(e.x,e.z,sn(o).x,sn(o).z)<1100,s=o=>i.ships.some(a=>a.name===o),r=(o,a,c,l,h)=>{const u=eo(sn(c),l,160);if(jt(u.x,u.z,e.x,e.z)<250)return;const d=Il(i,o,a,u.x,u.z,l+Math.PI/2,h);d.ai.goalX=u.x,d.ai.goalZ=u.z};if(t===0&&n("mangrove")&&!s("Little Psalm")){r("sloop","choir","mangrove",-1.2,"Little Psalm");const o=i.ships[i.ships.length-1];o.name==="Little Psalm"&&(o.hp=o.maxHp=260,o.crew=18,o.gunsLost=4)}if(t===5&&n("crownwatch")&&!s(Xr)){r("warship","crown","crownwatch",2.6,Xr),r("frigate","crown","crownwatch",3.3,"Iron Decree");for(const o of i.ships)(o.name===Xr||o.name==="Iron Decree")&&(o.ai.hostile=!0)}}function H_(i,t){const e=i.player;for(const n of i.forts){if(n.hp<=0)continue;n.reload-=t;const s=jt(e.x,e.z,n.x,n.z);if(n.reload>0||s>390||s<30||e.sinking>0)continue;n.reload=i.rng.range(8,11);const r=ms.round,o=s/(r.speed*.85);for(let a=0;a<n.guns;a++){const c=e.x+e.vx*o+i.rng.range(-s,s)*.055,l=e.z+e.vz*o+i.rng.range(-s,s)*.055,h=Math.atan2(c-n.x,l-n.z),u=Math.hypot(c-n.x,l-n.z),d=Math.atan2(2-(n.y+9),u)+9.81*u/(2*(r.speed*.86)**2);i.balls.push({id:i.nextId++,ammo:"round",owner:-1,faction:"crown",x:n.x+(a-n.guns/2)*2.5,y:n.y+9,z:n.z,vx:Math.sin(h)*Math.cos(d)*r.speed,vy:Math.sin(d)*r.speed,vz:Math.cos(h)*Math.cos(d)*r.speed,life:12,damage:22,hitSails:[]}),i.events.push({kind:"fire",x:n.x+(a-n.guns/2)*2.5,y:n.y+9,z:n.z,size:h,ship:0})}}}function V_(i,t){const e=Ht[t.cls].hull*(t.faction==="ledger"?.8:.45);i.loot.push({id:i.nextId++,x:t.x+i.rng.range(-18,18),z:t.z+i.rng.range(-18,18),gold:Math.round(e*i.rng.range(.7,1.3)),timber:i.rng.int(3,14),round:i.rng.int(8,30),life:180})}function Ju(i,t){const e=i.profile;if(e.sunk+=1,e.xp+=Math.round(Ht[t.cls].hull*.35),i_(e,t.faction),t.faction==="choir"){xi(i,"firstBlood");const n=sn("blackreef");jt(t.x,t.z,n.x,n.z)<1400&&xi(i,"blackreef")}t.name===Xr&&(xi(i,"sovereign"),i.over="won"),t.faction!=="ledger"&&i.rng.chance(.4)&&Ul(i)}function Ul(i){if(i.profile.maps.length>=3)return;const t=He.filter(s=>s.kind!=="haven"&&s.kind!=="port"&&s.kind!=="fort"),e=i.rng.pick(t),n=eo(e,i.rng.range(0,Math.PI*2),14);i.profile.maps.push({islandId:e.id,x:n.x,z:n.z,gold:250+e.danger*250+i.rng.int(0,200)}),i.events.push({kind:"message",x:0,y:0,z:0,size:1,ship:0,key:"msg.newMap",params:{place:e.id}})}const Is=(i,t,e)=>{i.events.push({kind:"message",x:0,y:0,z:0,size:1,ship:0,key:t,params:e})};function G_(i){const t=Al(i);return!t||i.boarding||i.player.sinking>0?!1:(i.boarding={target:t.id,ours:i.player.crew,theirs:t.crew,timer:2,order:"charge"},t.boarding=i.player.id,t.byPlayer=!0,i.player.boarding=t.id,i.events.push({kind:"boardStart",x:t.x,y:t.y,z:t.z,size:1,ship:t.id}),!0)}function W_(i,t,e){const n=i.player,s=i.ships.find(u=>u.id===t.target);if(!s||s.sinking>0||n.sinking>0){sa(i,s);return}for(const u of[n,s])u.vx*=.95,u.vz*=.95;if(t.timer-=e,t.timer>0)return;t.timer=1.6;const r=.6+i.profile.morale/150,o={charge:1.45,volley:1.1,hold:.6}[t.order];let a={charge:1.25,volley:.8,hold:.45}[t.order],c=o;t.order==="volley"&&(i.profile.ammo.grape>=2?i.profile.ammo.grape-=2:(c=.7,a=1));const l=Math.min(s.crew,Math.max(1,Math.round(n.crew*.075*c*r*i.rng.range(.6,1.4)))),h=Math.min(n.crew,Math.round(s.crew*.065*a*i.rng.range(.6,1.4)));if(s.crew-=l,Wr(i,n,h),t.ours=n.crew,t.theirs=s.crew,s.crew<=Ht[s.cls].crew*.18){s.captured=!0,s.ai.hostile=!1;const u=Math.round(Ht[s.cls].hull*.8);i.profile.gold+=u,i.profile.timber+=10,i.profile.ammo.round+=25,i.profile.morale=st(i.profile.morale+12,0,100),Is(i,"msg.captured",{name:s.name,gold:u}),Ju(i,s),s.sinking=Mn,sa(i,s)}else n.crew<=3&&(i.over="sunk",sa(i,s))}function sa(i,t){i.boarding=null,i.player.boarding=null,t&&(t.boarding=null),i.events.push({kind:"boardEnd",x:0,y:0,z:0,size:1,ship:t?.id??0})}function Nl(i){return i.profile.maps.findIndex(t=>jt(t.x,t.z,i.player.x,i.player.z)<70)}function X_(i){const t=i.profile.maps[Nl(i)];return!t||i.digging||Math.hypot(i.player.vx,i.player.vz)>3?!1:(i.player.controls.anchor=!0,i.digging={map:t,progress:0},i.events.push({kind:"dig",x:t.x,y:0,z:t.z,size:1,ship:0}),!0)}function Qu(i){const t=i.player;return Math.hypot(t.vx,t.vz)>4.5||t.sinking>0||i.ships.some(e=>e!==t&&e.ai.hostile&&e.sinking===0&&jt(e.x,e.z,t.x,t.z)<420)?null:ii.find(e=>jt(e.x,e.z,t.x,t.z)<Jx)?.islandId??null}function q_(i){const t=i.player;return i.profile.timber<5||t.sinking>0||t.hp>=t.maxHp&&t.leaks===0&&t.sails>=1&&t.rudderHp>=1?!1:(i.profile.timber-=5,t.hp=Math.min(t.maxHp*.75>t.hp?t.maxHp*.75:t.hp,t.hp+t.maxHp*.08),t.leaks=Math.max(0,t.leaks-2),t.sails=Math.min(1,t.sails+.1),t.rudderHp=Math.min(1,t.rudderHp+.25),t.fires=t.fires.slice(1),!0)}function Y_(i){td(i.profile),Dl(i.player)}function td(i){return i.gold=Math.floor(i.gold*.6),i.crew=Math.max(i.crew,Math.ceil(Ht[i.ship].crew*.5)),i.morale=55,i.ammo.round=Math.max(i.ammo.round,80),i.hp=1,i}function $_(i){i.time+=Mn,Zu(i,Mn);for(const t of i.ships)Cu(i,t,0,0,Mn)}function j_(i){const t=Mn;i.time+=t;const e=i.hour;if(Zu(i,t),i.hour<e){i.profile.day+=1;const r=Math.ceil(i.profile.crew/12);i.profile.morale=st(i.profile.morale+(i.profile.rum>=r?6:-14),0,100),i.profile.rum=Math.max(0,i.profile.rum-r)}i.forecastIn<=Mn&&(i.forecast=Ku(i));const n=i.player;i.spawnIn-=t,i.spawnIn<=0&&(i.spawnIn=i.rng.range(24,44),!ii.some(o=>jt(o.x,o.z,n.x,n.z)<420)&&i.ships.length<6&&k_(i),B_(i));for(const r of i.ships){I_(i,r,t),Cx(i,r,t);const o=r.sinking;Ux(i,r,t),o===0&&r.sinking>0&&r!==n&&r.byPlayer&&(V_(i,r),Ju(i,r))}Nx(i),H_(i,t),Dx(i,t),Ix(i,t),i.boarding&&W_(i,i.boarding,t);for(const r of i.forts)if(r.hp<=0&&!i.profile.silenced.includes(r.id)){i.profile.silenced.push(r.id);const o=Math.round(r.maxHp);i.profile.gold+=o,i.profile.xp+=o,Is(i,"msg.fortSilenced",{gold:o}),r.id==="fort-bastion"&&xi(i,"bastion")}i.profile.silenced.includes("fort-bastion")&&xi(i,"bastion");for(const r of i.loot)r.life-=t,jt(r.x,r.z,n.x,n.z)<Ht[n.cls].length*.5+12&&(r.life=0,i.profile.gold+=r.gold,i.profile.timber+=r.timber,i.profile.ammo.round+=r.round,i.events.push({kind:"loot",x:r.x,y:0,z:r.z,size:1,ship:0}),Is(i,"msg.loot",{gold:r.gold,timber:r.timber,shot:r.round}));if(i.loot=i.loot.filter(r=>r.life>0),i.digging){const r=i.digging;Math.hypot(n.vx,n.vz)>4||jt(r.map.x,r.map.z,n.x,n.z)>110?i.digging=null:(r.progress+=t/9,r.progress>=1&&(i.profile.gold+=r.map.gold,i.profile.xp+=r.map.gold/2,i.profile.maps=i.profile.maps.filter(o=>o!==r.map),i.events.push({kind:"loot",x:r.map.x,y:0,z:r.map.z,size:2,ship:0}),Is(i,"msg.treasure",{gold:r.map.gold}),i.digging=null,xi(i,"treasure")))}i.profile.quest.step===2&&i.profile.maps.length===0&&Ul(i);for(const r of He)!i.profile.discovered.includes(r.id)&&jt(n.x,n.z,r.x,r.z)<r.r+380&&(i.profile.discovered.push(r.id),i.profile.xp+=40,Is(i,"msg.discovered",{place:r.id}));jt(n.x,n.z,sn("ambergate").x,sn("ambergate").z)<480&&xi(i,"ledger");const s=Math.hypot(n.x,n.z);s>ks&&(n.x*=ks/s,n.z*=ks/s),i.ships=i.ships.filter(r=>r===n||!r.sunk&&jt(r.x,r.z,n.x,n.z)<1900),i.profile.crew=n.crew,i.profile.hp=n.hp/n.maxHp,n.sinking>6&&!i.over&&(i.over="sunk")}function K_(i,t,e,n,s){return Lu(i,i.player,t,e,n,s)}function Ah(i){const t=i.events;return i.events=[],t}const ed="saltcrown:save:v1",nd="saltcrown:settings:v1";function id(i){try{const t=localStorage.getItem(i);return t?JSON.parse(t):null}catch{return null}}function sd(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}function Z_(){const i=document.createElement("canvas").getContext("webgl2"),t=i?.getExtension("WEBGL_debug_renderer_info"),e=i&&t?String(i.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return i?.getExtension("WEBGL_lose_context")?.loseContext(),/nvidia|geforce|rtx|radeon rx|apple m\d/i.test(e)}function J_(){return{quality:matchMedia("(pointer: coarse)").matches?"low":Z_()?"high":"medium",volume:.8,sensitivity:1,shake:!matchMedia("(prefers-reduced-motion: reduce)").matches,stats:!1}}const _i=(i,t)=>typeof i=="number"&&Number.isFinite(i)?i:t;function Rs(i,t){const e=t&&typeof t=="object"?t:{};return Object.fromEntries(Object.entries(i).map(([n,s])=>[n,typeof s=="number"?_i(e[n],s):s]))}const Ch=(i,t)=>Array.isArray(i)?i.filter(e=>typeof e=="string"):t;function Q_(){const i=J_(),t=id(nd)??{};return{quality:t.quality&&Object.hasOwn($u,t.quality)?t.quality:i.quality,volume:_i(t.volume,i.volume),sensitivity:_i(t.sensitivity,i.sensitivity),shake:typeof t.shake=="boolean"?t.shake:i.shake,stats:typeof t.stats=="boolean"?t.stats:i.stats}}const Rh=i=>sd(nd,i);function ra(){const i=id(ed);if(!i?.profile||typeof i.profile!="object")return null;const t=Fu(),e=i.profile,n=a=>typeof a=="string"&&Object.hasOwn(Ht,a),s=Array.isArray(e.owned)?e.owned.filter(n):t.owned,r=n(e.ship)?e.ship:t.ship,o=a=>!!a&&typeof a.islandId=="string"&&He.some(c=>c.id===a.islandId)&&[a.x,a.z,a.gold].every(Number.isFinite);return{x:_i(i.x,60),z:_i(i.z,0),heading:_i(i.heading,1.5),hour:_i(i.hour,16),profile:{...Rs(t,e),ship:r,owned:s.includes(r)?s:[...s,r],upgrades:Rs(t.upgrades,e.upgrades),ammo:Rs(t.ammo,e.ammo),reputation:Rs(t.reputation,e.reputation),quest:Rs(t.quest,e.quest),maps:Array.isArray(e.maps)?e.maps.filter(o):t.maps,discovered:Ch(e.discovered,t.discovered),silenced:Ch(e.silenced,t.silenced)}}}const Ur=i=>sd(ed,i);function j(i,t="",...e){const n=document.createElement(i);t&&(n.className=t);for(const s of e)s&&n.append(s);return n}function ae(i,t,e="btn",n=!1){const s=j("button",e,i);return s.type="button",s.disabled=n,s.addEventListener("click",t),s}function de(i,t){i.textContent!==t&&(i.textContent=t)}const oa=i=>((180-i*180/Math.PI)%360+360)%360;class t1{root=j("div","hud");compass=j("canvas","compass");windText=j("div","wind-text");objective=j("div","panel objective");objTitle=j("strong");objBrief=j("p");objDist=j("small");purse=j("div","panel purse");meters;alarms=j("div","alarms");shipName=j("strong");ammoButtons=new Map;guns;speed=j("div","speed");sailText=j("div");trimText=j("div","dim");helm=j("i");prompt=j("div","prompt");toasts=j("div","toasts");reticle=j("div","reticle");rangeText=j("span");labels=j("div","labels");labelPool=[];stats=j("div","stats");constructor(t){this.compass.width=720,this.compass.height=80,this.compass.setAttribute("role","img"),this.objective.append(j("em"),this.objTitle,this.objBrief,this.objDist),this.meters=["hud.hull","hud.sails","hud.rudder","hud.crew","hud.morale","hud.water"].map(a=>{const c=j("i"),l=j("b"),h=j("span");return{key:a,fill:c,value:l,label:h,row:j("div","meter",h,j("div","bar",c),l)}});const e=j("div","panel condition",this.shipName,...this.meters.map(a=>a.row),this.alarms),n=j("div","ammo-row");ei.forEach((a,c)=>{const l=j("b"),h=j("span"),u=ae("",()=>t(a),"ammo");u.append(j("kbd","",String(c+1)),h,l),this.ammoButtons.set(a,{el:u,count:l,name:h}),n.append(u)});const s=()=>{const a=j("i"),c=j("span");return{fill:a,text:c,box:j("div","battery",j("div","bar",a),c)}};this.guns={port:s(),starboard:s()};const r=j("div","gunnery",j("div","batteries",this.guns.port.box,this.guns.starboard.box),n),o=j("div","panel sailing",this.speed,this.sailText,this.trimText,j("div","helm",this.helm));this.reticle.append(this.rangeText),this.root.append(j("div","top",this.compass,this.windText),this.objective,this.purse,e,r,o,this.labels,this.reticle,this.prompt,this.toasts,this.stats)}toast(t,e=""){const n=j("div",`toast ${e}`,t);for(this.toasts.append(n);this.toasts.children.length>4;)this.toasts.firstChild?.remove();setTimeout(()=>n.remove(),4600)}drawCompass(t){const e=this.compass.getContext("2d"),n=720;e.clearRect(0,0,n,80);const s=oa(t.player.heading),r=4,o=l=>{const h=(l-s+540)%360-180;return Math.abs(h)>88?null:n/2+h*r};e.textAlign="center",e.strokeStyle="rgba(233,218,178,.55)",e.fillStyle="#e9dab2";for(let l=0;l<360;l+=15){const h=o(l);h!==null&&(e.beginPath(),e.moveTo(h,34),e.lineTo(h,l%45===0?48:41),e.stroke(),l%45===0&&(e.font=`${l%90===0?24:17}px Rye, Georgia, serif`,e.fillText(["N","NE","E","SE","S","SW","W","NW"][l/45],h,72)))}const a=(l,h,u)=>{const p=o(oa(l))??((oa(l)-s+540)%360-180<0?12:n-12);e.fillStyle=h,e.font="26px Georgia, serif",e.fillText(u,p,26)},c=no[t.profile.quest.step];if(c?.islandId){const l=sn(c.islandId);a(Math.atan2(l.x-t.player.x,l.z-t.player.z),"#f0b449","◆")}for(const l of t.profile.maps)a(Math.atan2(l.x-t.player.x,l.z-t.player.z),"#e2604c","✕");a(t.weather.windHeading,"#9fd4e8","➤"),e.fillStyle="#fff3d0",e.fillRect(n/2-1.5,30,3,22)}update(t,e,n){const s=t.player,r=Ht[s.cls];this.drawCompass(t),this.compass.setAttribute("aria-label",V("a11y.compass"));const o=Math.round(t.weather.windSpeed*1.94);de(this.windText,`${V("hud.wind")} ${V("hud.knots",{speed:ke(o)})} · ${V(`weather.${t.weather.id}`)}`);const a=no[t.profile.quest.step],c=a?.id??"done";de(this.objective.firstElementChild,V("quest.heading")),de(this.objTitle,V(`quest.${c}.title`)),de(this.objBrief,V(`quest.${c}.brief`));let l="";if(a?.islandId){const y=sn(a.islandId);l=`${V(`isle.${y.id}`)} · ${V("hud.range",{range:ke(Math.round(jt(s.x,s.z,y.x,y.z)/10)*10)})}`}a&&a.goal>1&&(l+=` · ${V("quest.count",{count:t.profile.quest.count,goal:a.goal})}`),de(this.objDist,l);const h=Math.floor(t.hour),u=Math.floor(t.hour%1*6)*10;de(this.purse,`${V("hud.gold")} ${ke(t.profile.gold)} · ${V("hud.day",{day:t.profile.day})} · ${String(h).padStart(2,"0")}:${String(u).padStart(2,"0")}`),de(this.shipName,`${V(`ship.${s.cls}`)} · ${s.name}`);const d=[s.hp/s.maxHp,s.sails*(s.masts.reduce((y,D)=>y+(D>0?1:0),0)/s.masts.length),s.rudderHp,s.crew/r.crew,t.profile.morale/100,s.water];this.meters.forEach((y,D)=>{const C=st(d[D],0,1);de(y.label,V(y.key)),y.fill.style.transform=`scaleX(${C.toFixed(3)})`,de(y.value,D===3?ke(s.crew):`${Math.round(C*100)}%`),y.row.classList.toggle("bad",D===5?C>.3:C<.3),D===5&&(y.row.hidden=C<.01)});const p=[s.fires.length?V("hud.fire"):"",s.leaks>0?V("hud.leak"):"",s.aground?V("hud.aground"):""].filter(Boolean).join(" · ");de(this.alarms,p);for(const[y,D]of this.ammoButtons)de(D.name,V(`ammo.${y}`)),de(D.count,ke(t.profile.ammo[y])),D.el.classList.toggle("on",y===e.ammo),D.el.setAttribute("aria-pressed",String(y===e.ammo)),D.el.title=V(`ammoNote.${y}`);for(const y of["port","starboard"]){const D=this.guns[y],C=s.reload[y];D.fill.style.transform=`scaleX(${(1-st(C/Ru(t,s),0,1)).toFixed(3)})`,de(D.text,`${V(`hud.${y}`)} ×${Tl(s)}${C<=0?` · ${V("hud.ready")}`:""}`),D.box.classList.toggle("aimed",!!e.aim&&e.aim.bears&&e.aim.side===y),D.box.classList.toggle("ready",C<=0)}const g=Math.hypot(s.vx,s.vz)*1.94;de(this.speed,V("hud.knots",{speed:ke(Math.round(g*10)/10)}));const _=["hud.furled","hud.reefed","hud.battle","hud.full"][s.controls.sail];de(this.sailText,s.controls.anchor?V("hud.anchored"):V(_)),de(this.trimText,`${s.controls.trim===null?V("hud.autoTrim"):V("hud.handTrim")} · ${V("hud.trim",{percent:Math.round(s.trimEfficiency*100)})}`),this.helm.style.insetInlineStart="auto",this.helm.style.left=`${50+s.rudder*46}%`;let m="";const f=Qu(t),v=Al(t);t.digging?m=V("prompt.digging",{percent:Math.round(t.digging.progress*100)}):v&&!t.boarding?m=V("prompt.board",{name:v.name}):f?m=V("prompt.dock",{place:V(`isle.${f}`)}):Nl(t)>=0?m=V("prompt.dig"):t.loot.some(y=>jt(y.x,y.z,s.x,s.z)<180)?m=V("prompt.loot"):e.aim&&!e.aim.bears?m=V("hud.noBear"):!e.locked&&!e.touch&&(m=V("hud.lockHint")),e.touch&&(m=m.replace(/^[FB] — /,"")),de(this.prompt,m);const x=e.aim?n.project(e.aim.x,e.aim.y,e.aim.z):null;this.reticle.hidden=!x,x&&e.aim&&(this.reticle.style.transform=`translate(${x.x}px, ${x.y}px)`,this.reticle.classList.toggle("bears",e.aim.bears),this.reticle.classList.toggle("ready",e.aim.bears&&s.reload[e.aim.side]<=0),de(this.rangeText,V("hud.range",{range:ke(Math.round(e.aim.range))}))),this.drawLabels(t,n),de(this.stats,e.fps)}drawLabels(t,e){const n=t.player,s=[];for(const o of t.ships){const a=jt(n.x,n.z,o.x,o.z);o===n||o.sinking>0||a>900||s.push({x:o.x,y:o.y+Ht[o.cls].masts[0].height+9,z:o.z,name:`${o.name} · ${V(`faction.${o.faction}`)} · ${V("hud.range",{range:ke(Math.round(a/10)*10)})}`,frac:o.hp/o.maxHp,hostile:o.ai.hostile})}for(const o of t.forts)o.hp>0&&jt(n.x,n.z,o.x,o.z)<900&&s.push({x:o.x,y:o.y+28,z:o.z,name:V(`isle.${o.id.slice(5)}`),frac:o.hp/o.maxHp,hostile:!0});let r=0;for(const o of s){const a=e.project(o.x,o.y,o.z);if(!a)continue;let c=this.labelPool[r];if(!c){const l=j("span"),h=j("i");c={el:j("div","label",l,j("div","bar",h)),name:l,bar:h},this.labelPool.push(c),this.labels.append(c.el)}c.el.hidden=!1,c.el.style.transform=`translate(${a.x}px, ${a.y}px) translate(-50%, -100%)`,c.el.classList.toggle("hostile",o.hostile),de(c.name,o.name),c.bar.style.transform=`scaleX(${st(o.frac,0,1)})`,r++}for(let o=r;o<this.labelPool.length;o++)this.labelPool[o].el.hidden=!0}}function e1(i,t){i.width=i.height=900;const n=i.getContext("2d"),s=(900/2-30)/(ks*.82),r=l=>900/2+l*s,o=l=>900/2+l*s;n.fillStyle="#cdb98c",n.fillRect(0,0,900,900);for(let l=0;l<2600;l++)n.fillStyle=`rgba(90,62,30,${l%9/130})`,n.fillRect(l*373%900,l*719%900,2+l%4,2);n.strokeStyle="rgba(80,55,28,.22)";for(let l=0;l<=900;l+=90)n.beginPath(),n.moveTo(l,0),n.lineTo(l,900),n.moveTo(0,l),n.lineTo(900,l),n.stroke();n.textAlign="center";for(const l of He){const h=t.profile.discovered.includes(l.id);n.beginPath();for(let u=0;u<=40;u++){const d=u/40*Math.PI*2;let p=l.r*1.5;for(;p>0&&Ue(l,l.x+Math.cos(d)*p,l.z+Math.sin(d)*p)<0;)p-=12;n.lineTo(r(l.x+Math.cos(d)*p),o(l.z+Math.sin(d)*p))}n.fillStyle=h?"#8d7a4a":"rgba(141,122,74,.35)",n.fill(),n.strokeStyle="#4a3418",n.lineWidth=2,n.stroke(),n.fillStyle="#2e1f0d",n.font="17px Rye, Georgia, serif",n.fillText(h?V(`isle.${l.id}`):"?",r(l.x),o(l.z)-l.r*s-8)}n.fillStyle="#6e1c18",n.font="22px Georgia, serif";for(const l of ii)n.fillText("⚓︎",r(l.x),o(l.z)+7);const a=no[t.profile.quest.step];if(a?.islandId){const l=sn(a.islandId);n.strokeStyle="#a0231b",n.setLineDash([10,8]),n.lineWidth=3,n.beginPath(),n.arc(r(l.x),o(l.z),l.r*s*1.7+6,0,7),n.stroke(),n.setLineDash([]),n.fillStyle="#a0231b",n.font="17px Rye, Georgia, serif",n.fillText(V("chart.objective"),r(l.x),o(l.z)+l.r*s*1.7+26)}n.fillStyle="#a0231b",n.font="bold 30px Georgia, serif";for(const l of t.profile.maps)n.fillText("✕",r(l.x),o(l.z)+10);const c=(l,h,u,d,p)=>{n.save(),n.translate(r(l),o(h)),n.rotate(Math.atan2(Math.cos(u),Math.sin(u))),n.fillStyle=d,n.beginPath(),n.moveTo(p,0),n.lineTo(-p*.7,p*.6),n.lineTo(-p*.7,-p*.6),n.fill(),n.restore()};for(const l of t.ships)l!==t.player&&l.sinking===0&&jt(l.x,l.z,t.player.x,t.player.z)<1500&&c(l.x,l.z,l.heading,l.ai.hostile?"#8a1c14":"#3d4a5c",9);c(t.player.x,t.player.z,t.player.heading,"#10261f",16),n.fillStyle="#10261f",n.font="17px Rye, Georgia, serif",n.fillText(V("chart.you"),r(t.player.x),o(t.player.z)+34),n.save(),n.translate(820,820),n.strokeStyle=n.fillStyle="#2e1f0d",n.beginPath(),n.arc(0,0,40,0,7),n.stroke(),n.rotate(Math.atan2(Math.cos(t.weather.windHeading),Math.sin(t.weather.windHeading))),n.font="44px Georgia, serif",n.textBaseline="middle",n.fillText("➤",0,0),n.restore()}const Nr=180;class n1{root=j("div","menus");screen=null;tab="supplies";back="title";confirmNew=!1;disposeSwitcher=null;host;constructor(t){this.host=t}open(t){(t==="settings"||t==="help")&&this.screen!=="settings"&&this.screen!=="help"&&(this.back=this.screen),t!=="title"&&(this.confirmNew=!1);const e=t!==this.screen;this.screen=t,this.render(e)}escape(){this.screen==="settings"||this.screen==="help"?this.goBack():(this.screen==="pause"||this.screen==="port"||this.screen==="log"||this.screen==="chart")&&this.host.resume()}goBack(){this.back?this.open(this.back):this.host.resume()}render(t=!1){this.disposeSwitcher?.(),this.disposeSwitcher=null;const e=this.root.querySelector(".scroll")?.scrollTop??0;if(this.root.replaceChildren(),document.body.dataset.screen=this.screen??"play",!this.screen)return;const n=this[this.screen]();n.setAttribute("role","dialog"),this.root.append(n);const s=this.root.querySelector(".scroll");s&&(s.scrollTop=e),t&&n.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}act(t,e="click"){return()=>{t()!==!1&&this.host.sound(e),this.render()}}title(){const t=()=>{if(this.host.hasSave()&&!this.confirmNew){this.confirmNew=!0,this.render();return}this.confirmNew=!1,this.host.newVoyage()},e=j("div","language");return this.disposeSwitcher=ic(e,{variant:"compact",align:"start"}),j("section","title-screen",j("h1","","SALTCROWN"),j("p","tagline",V("title.tagline")),j("p","lore",V("title.lore")),j("nav","",this.host.hasSave()&&ae(V("title.continue"),()=>this.host.continueVoyage(),"btn primary"),ae(V("title.newGame"),t,this.host.hasSave()?"btn":"btn primary"),ae(V("title.settings"),()=>this.open("settings")),ae(V("title.help"),()=>this.open("help"))),this.confirmNew&&j("p","warn",V("title.confirmNew")),e)}pause(){return j("section","panel dialog narrow",j("h2","",V("menu.paused")),ae(V("menu.resume"),()=>this.host.resume(),"btn primary"),ae(V("title.settings"),()=>this.open("settings")),ae(V("title.help"),()=>this.open("help")),ae(V("menu.quit"),()=>this.host.toTitle()))}settings(){const t=this.host.settings,e=j("div","choices",...["low","medium","high","ultra"].map(o=>ae(V(`settings.${o}`),()=>this.host.quality(o),`btn small${t.quality===o?" on":""}`))),n=(o,a,c,l,h)=>{const u=j("input");return u.type="range",u.min=String(c),u.max=String(l),u.step="0.05",u.value=String(a),u.addEventListener("input",()=>{h(Number(u.value)),this.host.apply()}),j("label","row",j("span","",o),u)},s=(o,a,c)=>{const l=j("input");return l.type="checkbox",l.checked=a,l.addEventListener("change",()=>{c(l.checked),this.host.apply()}),j("label","row",j("span","",o),l)},r=j("div","language");return this.disposeSwitcher=ic(r,{variant:"compact",align:"start"}),j("section","panel dialog narrow scroll",j("h2","",V("title.settings")),j("div","row",j("span","",V("settings.quality"))),e,j("p","dim",V("settings.qualityNote")),n(V("settings.volume"),t.volume,0,1,o=>t.volume=o),n(V("settings.sensitivity"),t.sensitivity,.3,2.5,o=>t.sensitivity=o),s(V("settings.shake"),t.shake,o=>t.shake=o),s(V("settings.stats"),t.stats,o=>t.stats=o),j("div","row",j("span","",V("settings.language")),r),ae(V("menu.back"),()=>this.goBack(),"btn primary"))}help(){const t=n=>V(`help.keys.${n}`),e=[[["A","D"],"helm"],[["W","S"],"sail"],[["Q","E","T"],"trim"],[["X"],"anchor"],[[t("mouse")],"look"],[[t("space"),t("leftClick")],"fire"],[[t("rightClick")],"spyglass"],[["1","2","3","4"],"ammo"],[["C"],"camera"],[["F"],"interact"],[["B"],"board"],[["R"],"repair"],[["M"],"chart"],[["Tab"],"log"],[["Esc","P"],"pause"]];return j("section","panel dialog scroll",j("h2","",V("title.help")),j("dl","",...e.flatMap(([n,s])=>[j("dt","",...n.map(r=>j("kbd","",r))),j("dd","",V(`help.${s}`))])),j("p","dim",V("help.tip")),ae(V("menu.back"),()=>this.goBack(),"btn primary"))}port(){const t=this.host.game(),e=t.profile,n=j("div","tabs",...["supplies","shipyard","vessels","tavern"].map(a=>ae(V(`port.${a}`),()=>{this.tab=a,this.render()},`btn small${this.tab===a?" on":""}`))),s=(a,c,l,h)=>j("article","card",j("div","",j("strong","",a),j("p","dim",c),j("small","",l)),h),r=(a,c,l,h)=>{const u=Iu[a];return s(c,l,V("port.stock",{count:ke(h)}),ae(V("port.buy",{count:u.lot,price:u.each*u.lot}),this.act(()=>t_(t,a),"coin"),"btn small",e.gold<u.each))};let o;if(this.tab==="supplies")o=[j("p","dim",V("port.hold",{used:Ou(e),room:Ht[e.ship].cargo})),...ei.map(a=>r(a,V(`ammo.${a}`),V(`ammoNote.${a}`),e.ammo[a])),r("timber",V("port.timber"),V("help.repair"),e.timber),r("rum",V("port.rum"),V("hud.morale"),e.rum)];else if(this.tab==="shipyard"){const a=ku(t);o=[ae(a>0?V("port.repair",{price:a}):V("port.sound"),this.act(()=>e_(t),"coin"),"btn primary",a<=0||e.gold<a),...Zx.map(c=>{const l=e.upgrades[c];return s(V(`upgrade.${c}`),V(`upgradeNote.${c}`),V("port.upgradeLevel",{level:l}),l>=Uu?j("em","",V("port.maxed")):ae(V("port.upgradeBuy",{price:il(l)}),this.act(()=>n_(t,c),"coin"),"btn small",e.gold<il(l)))})]}else if(this.tab==="vessels")o=Sx.map(a=>{const c=Ht[a],l=Bu(e,a),h=V("port.shipStats",{hull:po(e,a),guns:c.guns,crew:c.crew,speed:Math.round(c.speed*1.94)}),u=e.ship===a?j("em","",V("port.current")):l==="owned"?ae(V("port.command"),this.act(()=>yh(t,a)),"btn small"):l==="rank"?j("em","",V("port.needRank",{rank:zu[a]})):ae(V("port.buyShip",{price:ke(c.price)}),this.act(()=>yh(t,a),"coin"),"btn small",l!=="ok");return s(V(`ship.${a}`),h,"",u)});else{const a=["rumourWind","rumourRake","rumourFort","rumourStorm"][e.day%4];o=[r("crew",V("port.hire"),`${V("hud.crew")} ${e.crew} / ${Ht[e.ship].crew}`,e.crew),s(V("port.mapOffer"),e.maps.length>=3?V("port.noMaps"):V("prompt.dig").replace(/^F — /,""),"",ae(V("port.buyMap",{price:Nr}),this.act(()=>e.maps.length>=3||e.gold<Nr?!1:(e.gold-=Nr,Ul(t),!0),"coin"),"btn small",e.maps.length>=3||e.gold<Nr)),j("blockquote","",j("small","",V("port.rumours")),j("p","",V(`port.${a}`)))]}return j("section","panel dialog wide",j("header","",j("h2","",V("port.welcome",{place:V(`isle.${this.host.portName()}`)})),j("span","gold",`${V("hud.gold")} ${ke(e.gold)}`)),n,j("div","scroll cards",...o),ae(V("port.sail"),()=>this.host.resume(),"btn primary"))}log(){const e=this.host.game().profile,n=Nu(e.xp);return j("section","panel dialog scroll",j("h2","",V("log.title")),j("p","",`${V("log.renown",{rank:n})} · ${V("log.nextRenown",{xp:ke(Math.ceil(Qx(n+1)-e.xp))})}`),j("p","",V("log.sunk",{count:e.sunk})),j("h3","",V("log.standing")),j("ul","",...["crown","ledger","choir"].map(s=>j("li","",`${V(`faction.${s}`)}: ${ke(Math.round(e.reputation[s]))}`))),j("h3","",V("log.shot")),j("ul","",...ei.map(s=>j("li","",`${V(`ammo.${s}`)}: ${ke(e.ammo[s])}`)),j("li","",`${V("hud.timber")}: ${e.timber}`),j("li","",`${V("port.rum")}: ${e.rum}`)),j("h3","",V("log.charts")),e.maps.length?j("ul","",...e.maps.map(s=>j("li","",V("log.chartAt",{place:V(`isle.${s.islandId}`)})))):j("p","dim",V("log.noCharts")),ae(V("menu.close"),()=>this.host.resume(),"btn primary"))}chart(){const t=j("canvas","chart");return e1(t,this.host.game()),j("section","panel dialog chart-panel",j("h2","",V("chart.title")),t,ae(V("menu.close"),()=>this.host.resume(),"btn primary"))}sunk(){return j("section","panel dialog narrow",j("h2","",V("over.sunkTitle")),j("p","",V("over.sunkBody")),ae(V("over.rise"),()=>this.host.rise(),"btn primary"),ae(V("menu.quit"),()=>this.host.toTitle()))}won(){return j("section","panel dialog narrow",j("h2","",V("over.wonTitle")),j("p","",V("over.wonBody")),ae(V("over.keepSailing"),()=>this.host.resume(),"btn primary"),ae(V("menu.quit"),()=>this.host.toTitle()))}}async function i1(){await Dd();const i=document.getElementById("scene"),t=document.getElementById("ui"),e=document.getElementById("loading"),n=Q_(),s=new D_;s.setVolume(n.volume);const r=new Ld(i),o=()=>i.setAttribute("aria-label",V("a11y.view"));o(),Us(o);let a;try{a=new P_(i,n.quality)}catch(B){console.error(B),e.textContent=V("title.failed");return}const c={mode:"chase",yaw:1.5,pitch:.2,zoom:1,spyglass:!1,shake:n.shake,orbit:!0};let l,h="round",u="gallows",d=!1,p=null,g=matchMedia("(pointer: coarse)").matches,_=0,m=!1;const f=new t1(B=>h=B),v=()=>({profile:l.profile,x:l.player.x,z:l.player.z,heading:l.player.heading,hour:l.hour}),x=()=>{d&&(l.player.sinking===0&&l.over!=="sunk"?Ur(v()):Ur(y()))},y=()=>({profile:td(structuredClone(l.profile)),...D()}),D=()=>({x:ii[0].x+60,z:ii[0].z+20,heading:1.5,hour:8}),C=B=>{l=F_(B?.profile??Fu(),Math.random()*2**31|0),B&&un(B.x,B.z)<-Ht[B.profile.ship].draft&&(l.player.x=B.x,l.player.z=B.z,l.player.heading=B.heading,l.player.y=Pe(l.waves,B.x,B.z,0)),B&&(l.hour=B.hour),c.yaw=l.player.heading+.5,c.pitch=.2,m=!1,a.reset(l)},b=new n1({game:()=>l,settings:n,hasSave:()=>ra()!==null,portName:()=>u,newVoyage:()=>{C(null),Ur(v()),M(),b.open("help")},continueVoyage:()=>{C(ra()),M()},resume:()=>S(),toTitle:()=>{x(),d=!1,c.orbit=!0,b.open("title")},apply:()=>{c.shake=n.shake,s.setVolume(n.volume),Rh(n)},quality:B=>{B!==n.quality&&(n.quality=B,Rh(n),x(),location.reload())},rise:()=>{Y_(l);const B=l.profile;C({profile:B,...D()}),M(),Ur(v())},sound:B=>s[B]()}),T=()=>d&&b.screen===null,S=()=>{b.open(null),r.active=!0,i.focus()},M=()=>{d=!0,c.orbit=!1,s.unlock(),S()},R=B=>{r.active=!1,r.release(),b.open(B),s.quiet(),r.unlock(),x()};r.onUnlock=()=>{T()&&!l.boarding&&R("pause")},window.addEventListener("pointerdown",B=>{s.unlock();const P=B.pointerType==="touch";P!==g&&(P||B.pointerType==="mouse")&&(g=P,document.body.classList.toggle("touch",g))}),document.body.classList.toggle("touch",g),window.addEventListener("resize",()=>a.resize()),document.addEventListener("visibilitychange",()=>{s.suspend(document.hidden),document.hidden&&T()&&R("pause")}),window.addEventListener("pagehide",x),i.addEventListener("webglcontextlost",B=>{B.preventDefault(),x(),location.reload()}),Us(()=>b.render());const I=j("section","panel boarding"),U=j("h2"),H=j("span"),K=j("span"),q=["charge","volley","hold"].map(B=>{const P=j("strong"),mt=j("small"),at=ae("",()=>{l.boarding&&(l.boarding.order=B)},"btn");return at.append(P,mt),{id:B,el:at,name:P,note:mt}});I.append(U,j("div","tally",H,K),j("div","orders",...q.map(B=>B.el))),I.hidden=!0;const et=(B,P,mt,at="")=>{const lt=ae("",()=>{},`pad ${at}`);lt.dataset.label=B,lt.addEventListener("pointerdown",ot=>{ot.preventDefault(),mt?r.hold(P,!0):r.press(P)});for(const ot of["pointerup","pointercancel","pointerleave"])lt.addEventListener(ot,()=>mt&&r.hold(P,!1));return lt},$=[et("left","KeyA",!0),et("right","KeyD",!0),et("more","KeyW",!1),et("less","KeyS",!1),et("fire","Fire",!1,"big"),et("shot","NextAmmo",!1),et("act","Act",!1),et("camera","KeyC",!1),et("menu","KeyP",!1)],O=j("div","touch-controls",j("div","pads-left",...$.slice(0,4)),j("div","pads-right",...$.slice(4)));t.append(f.root,I,O,b.root);const Y=()=>{for(const B of $)de(B,V(`touch.${B.dataset.label}`))};Y(),Us(Y);const ct=()=>{const B=Qu(l);B?(u=B,l.player.controls.sail=0,l.player.controls.anchor=!0,l.ships=l.ships.filter(P=>P===l.player||!P.ai.hostile),b.tab="supplies",R("port")):Nl(l)>=0&&X_(l)},vt=B=>{const P=l.player,mt=P.controls;switch(B){case"KeyW":case"ArrowUp":mt.anchor=!1,mt.sail=Math.min(3,mt.sail+1);break;case"KeyS":case"ArrowDown":mt.sail=Math.max(0,mt.sail-1);break;case"KeyX":mt.anchor=!mt.anchor;break;case"KeyT":mt.trim=null;break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":h=ei[Number(B.slice(5))-1];break;case"NextAmmo":h=ei[(ei.indexOf(h)+1)%ei.length];break;case"KeyC":{const at=["chase","deck","cinematic"];c.mode=at[(at.indexOf(c.mode)+1)%at.length],c.yaw=P.heading+(c.mode==="deck"?0:.3),c.pitch=c.mode==="deck"?.08:.2;break}case"Space":case"Fire":{let at=p;if(g||c.mode==="cinematic"){const lt=A=>is(P,A.x,A.z).off<.6&&jt(A.x,A.z,P.x,P.z)<420,ot=A=>jt(A.x,A.z,P.x,P.z),Tt=[...l.ships.filter(A=>A!==P&&A.sinking===0&&lt(A)).map(A=>({x:A.x,y:A.y+2,z:A.z,threat:A.ai.hostile})),...l.forts.filter(A=>A.hp>0&&lt(A)).map(A=>({x:A.x,y:A.y+5,z:A.z,threat:!0}))];Tt.sort((A,w)=>Number(w.threat)-Number(A.threat)||ot(A)-ot(w));const ut=Tt[0];ut&&(at={x:ut.x,y:ut.y,z:ut.z,range:0,side:is(P,ut.x,ut.z).side,bears:!0})}if(!at)break;l.profile.ammo[h]<=0?f.toast(V("hud.noShot",{ammo:V(`ammo.${h}`)}),"bad"):K_(l,h,at.x,at.y,at.z);break}case"KeyF":ct();break;case"KeyB":G_(l)?r.unlock():f.toast(V("msg.noBoard"));break;case"Act":Al(l)?vt("KeyB"):ct();break;case"KeyR":f.toast(V(q_(l)?"msg.repaired":"msg.noRepair"));break;case"KeyM":R("chart");break;case"Tab":case"KeyI":R("log");break;case"KeyP":R("pause");break}},St=B=>{a.event(B,l);const P=B.ship===l.player.id;switch(B.kind){case"fire":s.cannon(B.x,B.z);break;case"splash":(B.size>.5||Math.random()<.15)&&s.splash(B.x,B.z);break;case"hitHull":case"hitMast":case"hitGun":case"hitRudder":case"hitLand":(B.size>.5||Math.random()<.2)&&s.impact(B.x,B.z,st(B.size,.4,1.4));break;case"collide":case"aground":s.impact(B.x,B.z,1.4);break;case"hitSail":Math.random()<.5&&s.rip(B.x,B.z);break;case"mastFall":{s.mastFall(B.x,B.z);const mt=l.ships.find(at=>at.id===B.ship)?.name??"";f.toast(P?V("msg.ourMast"):V("msg.mastFell",{name:mt}),P?"bad":"good");break}case"explode":case"fortDown":s.explosion(B.x,B.z);break;case"thunder":s.thunder(B.x,B.z);break;case"ignite":P&&(f.toast(V("msg.ourFire"),"bad"),s.shout(.2,850));break;case"sink":{s.sinking(B.x,B.z);const mt=l.ships.find(at=>at.id===B.ship)?.name??"";P||(f.toast(V("msg.enemySunk",{name:mt}),"good"),s.shout(.22,620));break}case"loot":case"dig":s.coin();break;case"boardStart":s.shout(.35,750);break;case"message":{const mt={...B.params};typeof mt.place=="string"&&(mt.place=V(`isle.${mt.place}`)),f.toast(V(B.key,mt),"good");break}}},G=B=>{const P=l.player.controls,mt=(r.down("KeyD","ArrowRight")?1:0)-(r.down("KeyA","ArrowLeft")?1:0);P.helm=mt;const at=(r.down("KeyE")?1:0)-(r.down("KeyQ")?1:0);at&&(P.trim=st((P.trim??Tu(xe(l.weather.windHeading-l.player.heading)))+at*B*.7,-1.05,1.05))},Q=()=>{const B=.0026*n.sensitivity*(r.spy?.3:1);c.yaw=xe(c.yaw-r.dx*B),c.pitch=st(c.pitch+r.dy*B,c.mode==="deck"?-.7:-.06,c.mode==="deck"?.7:1.15),c.zoom=st(c.zoom+r.wheel*.1,.5,2.6),c.spyglass=r.spy,r.dx=r.dy=r.wheel=0},ht=B=>{const P=l.player,mt=a.camera,at=mt.getWorldDirection(mt.userData.dir??(mt.userData.dir=mt.position.clone())),lt=Math.hypot(at.x,at.z)||1;s.setListener({x:mt.position.x,y:mt.position.y,z:mt.position.z,fx:at.x/lt,fz:at.z/lt});let ot=0;for(const k of He)ot=Math.max(ot,st(1-(jt(P.x,P.z,k.x,k.z)-k.r)/300,0,1));let Tt=0;for(const k of ii)Tt=Math.max(Tt,st(1-(jt(P.x,P.z,k.x,k.z)-60)/250,0,1));const ut=Math.abs(xe(l.weather.windHeading-P.heading));let A=0,w=0;for(const k of l.ships){if(!k.fires.length)continue;let tt=0;for(const At of k.fires)tt+=At.heat;const it=k.x-mt.position.x,J=k.z-mt.position.z,Dt=Math.hypot(it,J),yt=st(tt*.6,0,1)/(1+Dt/45);yt>A&&(A=yt,w=(-it*at.z+J*at.x)/lt/(Dt+20))}s.update({wind:l.weather.windSpeed,sea:l.weather.sea,speed:Math.hypot(P.vx,P.vz),rain:l.weather.rain,strain:st(Math.abs(P.rollRate)*5+Math.abs(P.pitchRate)*6,0,1),luff:P.sailSet>.5?st((ut-2.1)*2+(1-P.trimEfficiency),0,1):0,harbour:Tt,coast:ot,night:l.hour<6||l.hour>19?1:0,muffled:mt.position.y<Pe(l.waves,mt.position.x,mt.position.z,l.time),fire:A,firePan:w,plunge:st(-P.pitchRate*4+(l.weather.sea-1)*.15,0,1)},B)};C(ra()),l.hour=17.3,b.open("title");let rt=performance.now(),pt=0,Ct=0,Ft=0,Ot="";const Bt=B=>{requestAnimationFrame(Bt);const P=Math.min(100,B-rt);rt=B;const mt=P/1e3;if(Ct++,Ft+=mt,Ft>=.5){const Tt=a.gl.info.render;Ot=n.stats?`${Math.round(Ct/Ft)} fps · ${Tt.calls} draws · ${Math.round(Tt.triangles/1e3)}k tris`:"",Ct=0,Ft=0}const at=r.drain();if(T()&&at.includes("Escape"))R("pause");else if(at.includes("Escape")||at.includes("KeyP")&&!T()&&d)b.escape();else if(T())for(const Tt of at)vt(Tt);else d&&(at.includes("KeyM")&&b.screen==="chart"||at.includes("Tab")&&b.screen==="log")&&S();if(T()){for(G(mt),Q(),pt+=mt;pt>=Mn;){j_(l);for(const Tt of Ah(l))St(Tt);pt-=Mn}_+=mt,_>15&&(_=0,x()),l.over==="sunk"?R("sunk"):l.over==="won"&&!m&&(m=!0,R("won"),l.over=null)}else if(r.dx=r.dy=r.wheel=0,b.screen==="title"){for(pt+=mt;pt>=Mn;pt-=Mn)$_(l);Ah(l)}else pt=0;const lt=l.boarding;if(I.hidden=!lt||!T(),lt){de(U,V("board.title",{name:l.ships.find(Tt=>Tt.id===lt.target)?.name??""})),de(H,V("board.ours",{count:lt.ours})),de(K,V("board.theirs",{count:lt.theirs}));for(const Tt of q)de(Tt.name,V(`board.${Tt.id}`)),de(Tt.note,V(`board.${Tt.id}Note`)),Tt.el.classList.toggle("on",lt.order===Tt.id)}const ot=T()||b.screen==="title";p=a.render(l,c,T()&&c.mode!=="cinematic"&&!g?h:null,ot?mt:0),d&&f.update(l,{ammo:h,aim:p,locked:r.locked,touch:g,fps:Ot},a),T()&&(a.adapt(P),ht(mt))};requestAnimationFrame(B=>{rt=B,Bt(B),e.remove()})}i1();
