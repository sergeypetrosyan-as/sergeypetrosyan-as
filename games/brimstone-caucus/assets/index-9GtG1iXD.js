(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const ad="modulepreload",ld=function(i,t){return new URL(i,t).href},Lh={},Se=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){const r=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=Promise.allSettled(e.map(c=>{if(c=ld(c,n),c in Lh)return;Lh[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let g=r.length-1;g>=0;g--){const v=r[g];if(v.href===c&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":ad,h||(d.as="script"),d.crossOrigin="",d.href=c,l&&d.setAttribute("nonce",l),document.head.appendChild(d),h)return new Promise((g,v)=>{d.addEventListener("load",g),d.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},ys=Object.freeze([{code:"hy",native:"Հայերեն",english:"Armenian",dir:"ltr",primary:!0},{code:"ru",native:"Русский",english:"Russian",dir:"ltr",primary:!0},{code:"en",native:"English",english:"English",dir:"ltr",primary:!0},{code:"es",native:"Español",english:"Spanish",dir:"ltr"},{code:"fr",native:"Français",english:"French",dir:"ltr"},{code:"de",native:"Deutsch",english:"German",dir:"ltr"},{code:"pt",native:"Português",english:"Portuguese",dir:"ltr"},{code:"it",native:"Italiano",english:"Italian",dir:"ltr"},{code:"tr",native:"Türkçe",english:"Turkish",dir:"ltr"},{code:"zh-CN",native:"简体中文",english:"Chinese (Simplified)",dir:"ltr"},{code:"ja",native:"日本語",english:"Japanese",dir:"ltr"},{code:"ko",native:"한국어",english:"Korean",dir:"ltr"},{code:"ar",native:"العربية",english:"Arabic",dir:"rtl"},{code:"hi",native:"हिन्दी",english:"Hindi",dir:"ltr"},{code:"uk",native:"Українська",english:"Ukrainian",dir:"ltr"}]),Vi="en",Ih=Object.freeze(ys.map(i=>i.code)),Fu="mw:lang";function Ao(i){if(!i)return null;const t=String(i).trim(),e=Ih.find(s=>s.toLowerCase()===t.toLowerCase());if(e)return e;const n=t.toLowerCase().split(/[-_]/)[0];return n==="zh"?/tw|hk|mo|hant/i.test(t)?null:"zh-CN":Ih.find(s=>s.toLowerCase()===n)??null}function cd(i){return ys.find(t=>t.code===i)??ys.find(t=>t.code===Vi)}const hd=new Set(["zero","one","two","few","many","other"]),Kc=new Map,ba=new Map,jl=new Set,Kl=new Set;let bi=Vi,Ou="common",Dh=null;const Ma=(i,t)=>`${i}|${t}`,ud=i=>Ao(i.split("/").pop().replace(/\.json$/,""));function Zl(i,t){const e=new Map;for(const[n,s]of Object.entries(t)){const o=ud(n);o&&e.set(o,s)}Kc.set(i,e)}async function Uh(i,t){if(ba.has(Ma(i,t)))return;const e=Kc.get(i)?.get(t);if(!e)return;const n=await e();ba.set(Ma(i,t),n.default??n)}const zu=i=>Promise.all([...Kc.keys()].flatMap(t=>[Uh(t,Vi),Uh(t,i)]));function fd(){try{const t=Ao(new URLSearchParams(location.search).get("lang"));if(t)return t}catch{}try{const t=Ao(localStorage.getItem(Fu));if(t)return t}catch{}const i=typeof navigator<"u"?[...navigator.languages??[],navigator.language]:[];for(const t of i){const e=Ao(t);if(e)return e}return Vi}function Bu(i){if(typeof document>"u")return;const t=document.documentElement;t.lang=i,t.dir=cd(i).dir,t.dataset.lang=i}function dd(i={}){for(const[e,n]of Object.entries(i.namespaces??{}))Zl(e,n);i.defaultNamespace&&(Ou=i.defaultNamespace);const t=Ao(i.lang)??fd();return Dh=zu(t).then(()=>{bi=t,Bu(t)}),Dh}const Ka=()=>bi;async function Vu(i){const t=Ao(i);if(t){await zu(t),bi=t;try{localStorage.setItem(Fu,t)}catch{}Bu(t);for(const e of[...jl])try{e(t)}catch(n){console.error(n)}}}function Zc(i){return jl.add(i),()=>jl.delete(i)}function Nh(i,t){if(!i)return;if(t in i)return i[t];let e=i;for(const n of t.split("."))if(e&&typeof e=="object"&&n in e)e=e[n];else return;return e}const pd=i=>!!i&&typeof i=="object"&&"other"in i&&Object.keys(i).every(t=>hd.has(t)),kh=new Map;function md(i,t){let e=kh.get(i);return e||(e=new Intl.PluralRules(i),kh.set(i,e)),e.select(t)}function Fh(i,t){return t?i.replace(/\{(\w+)\}/g,(e,n)=>{if(!(n in t))return e;const s=t[n];return typeof s=="number"?nn(s,Math.abs(s)>=1e4?{}:{useGrouping:!1}):String(s)}):i}function Oh(i,t,e){if(typeof t=="string")return Fh(t,e);if(pd(t)){const n=Number(e?.count??0),s=t[md(i,n)]??t.other;return Fh(s,e)}}function zh(i,t){const e=`${t}:${i}`;Kl.has(e)||(Kl.add(e),t===Vi&&console.warn(`[i18n] missing key "${i}"`))}function ci(i,t){const e=i.indexOf(":"),n=e>0?i.slice(0,e):Ou,s=e>0?i.slice(e+1):i,o=Oh(bi,Nh(ba.get(Ma(n,bi)),s),t);if(o!==void 0)return o;bi!==Vi&&zh(`${n}:${s}`,bi);const r=Oh(Vi,Nh(ba.get(Ma(n,Vi)),s),t);return r!==void 0?r:(zh(`${n}:${s}`,Vi),s)}function gd(i){return(t,e)=>ci(t.includes(":")?t:`${i}:${t}`,e)}const Bh=new Map;function nn(i,t={}){const e=`${bi}|${JSON.stringify(t)}`;let n=Bh.get(e);return n||(n=new Intl.NumberFormat(bi,t),Bh.set(e,n)),n.format(i)}typeof window<"u"&&(window.__i18n={get lang(){return bi},missing:Kl,locales:ys,setLang:Vu,t:ci});const Jl=new WeakMap,Ql=new Set;let pa=null;const Jc=new Map;function Qc(i){let t=Jl.get(i);return t||(t={},Jl.set(i,t),Ql.add(new WeakRef(i))),t}function Oa(i,t){if(t.text&&(i.textContent=ci(t.text.key,t.text.params)),t.html&&i instanceof Element&&(i.innerHTML=ci(t.html.key,t.html.params)),t.attrs&&i instanceof Element)for(const[e,n]of t.attrs)i.setAttribute(e,ci(n.key,n.params))}function Hu(i,t,e){const n=Qc(i);return n.text={key:t,params:e},n.html=void 0,Oa(i,n),i}function vd(i,t,e){const n=Qc(i);return n.html={key:t,params:e},n.text=void 0,Oa(i,n),i}function Gu(i,t,e,n){const s=Qc(i);return(s.attrs??=new Map).set(t,{key:e,params:n}),Oa(i,s),i}function xd(i,t){pa={key:i,params:t},document.title=ci(i,t)}function _d(i,t,e){Jc.set(i,{key:t,params:e}),Wu(i)}function Wu(i){const t=Jc.get(i);if(!t)return;const e=document.querySelector(`meta[name="${i}"], meta[property="${i}"]`);e&&(e.content=ci(t.key,t.params))}function yd(i){const t=i.getAttribute("data-i18n-params");if(t)try{return JSON.parse(t)}catch{return}}function bd(i=document){const t=i instanceof Element?[i,...i.querySelectorAll("*")]:[...i.querySelectorAll("*")];for(const e of t){const n=e.getAttribute("data-i18n"),s=e.getAttribute("data-i18n-html"),o=e.getAttribute("data-i18n-attr");if(!n&&!s&&!o)continue;const r=yd(e);if(n&&Hu(e,n,r),s&&vd(e,s,r),o)for(const a of o.split(";")){const l=a.indexOf(":");l>0&&Gu(e,a.slice(0,l).trim(),a.slice(l+1).trim(),r)}}}function Md(){for(const i of[...Ql]){const t=i.deref(),e=t&&Jl.get(t);if(!t||!e){Ql.delete(i);continue}Oa(t,e)}pa&&(document.title=ci(pa.key,pa.params));for(const i of Jc.keys())Wu(i)}typeof window<"u"&&Zc(Md);const io=(i,t,e,n=-90)=>{const s=[];for(let o=0;o<10;o++){const r=(n+o*36)*Math.PI/180,a=o%2?e*.4:e;s.push(`${(i+a*Math.cos(r)).toFixed(2)},${(t+a*Math.sin(r)).toFixed(2)}`)}return`<polygon points="${s.join(" ")}"/>`},wr=(i,t,e)=>`<rect width="30" height="20" fill="${i}"/><rect y="6.67" width="30" height="6.67" fill="${t}"/><rect y="13.33" width="30" height="6.67" fill="${e}"/>`,Vh=(i,t,e)=>`<rect width="30" height="20" fill="${t}"/><rect width="10" height="20" fill="${i}"/><rect x="20" width="10" height="20" fill="${e}"/>`,tc={hy:wr("#D90012","#0033A0","#F2A800"),ru:wr("#FFFFFF","#0039A6","#D52B1E"),en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>',es:'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',fr:Vh("#002395","#FFFFFF","#ED2939"),de:wr("#000000","#DD0000","#FFCE00"),pt:'<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>',it:Vh("#009246","#FFFFFF","#CE2B37"),tr:`<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${io(17.6,10,2.4,180)}</g>`,"zh-CN":`<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${io(5,5,3)}${io(10,2,1,-60)}${io(12,4,1,-80)}${io(12,7,1,-100)}${io(10,9,1,-120)}</g>`,ja:'<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',ko:'<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>',ar:'<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>',hi:`${wr("#FF9933","#FFFFFF","#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,uk:'<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>'};function Hh(i,{width:t=21,height:e=14,title:n=""}={}){const s=tc[i]??tc.en,o=n?`<title>${n}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${t}" height="${e}" role="img" aria-hidden="${n?"false":"true"}">${o}<clipPath id="f-${i}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${i})">${s}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`}Object.freeze(Object.keys(tc));const Sd=`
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
`,wd='<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',Ed='<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let Gh=!1,Td=0;function Ad(){if(Gh||typeof document>"u")return;Gh=!0;const i=document.createElement("style");i.id="lsw-style",i.textContent=Sd,document.head.append(i)}function Rd(i,t={}){Ad();const e=`lsw-${++Td}`,n=document.createElement("div");n.className=`lsw${t.className?` ${t.className}`:""}`,n.dataset.variant=t.variant??"pill",n.dataset.placement=t.placement??"down",n.dataset.align=t.align??"end",n.setAttribute("translate","no");const s=document.createElement("button");s.type="button",s.className="lsw-btn",s.setAttribute("aria-haspopup","listbox"),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",`${e}-list`);const o=document.createElement("ul");o.className="lsw-list",o.id=`${e}-list`,o.setAttribute("role","listbox"),o.tabIndex=-1;const r=ys.map((_,y)=>{const R=document.createElement("li");return R.className="lsw-opt",R.id=`${e}-${_.code}`,R.setAttribute("role","option"),R.setAttribute("lang",_.code),R.setAttribute("dir",_.dir),R.dataset.code=_.code,R.innerHTML=`${Hh(_.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${Ed}`,R.querySelector(".lsw-native").textContent=_.native,R.querySelector(".lsw-english").textContent=_.english,R.addEventListener("click",()=>g(_.code)),R.addEventListener("pointermove",()=>u(y,!1)),R}),a=ys.filter(_=>_.primary).length;r.forEach((_,y)=>{if(o.append(_),y===a-1){const R=document.createElement("li");R.className="lsw-sep",R.setAttribute("role","presentation"),o.append(R)}}),n.append(s,o),i.append(n);let l=!1,c=0;function h(){const _=Ka(),y=ys.find(C=>C.code===_),R=t.variant==="compact"?`<span class="lsw-code">${_.split("-")[0]}</span>`:`<span class="lsw-name" lang="${_}"></span>`;s.innerHTML=`${Hh(_)}${R}${wd}`,s.querySelector(".lsw-name")?.append(y.native),s.setAttribute("aria-label",`${ci("common:language.label")}: ${y.native}`),s.title=ci("common:language.change"),o.setAttribute("aria-label",ci("common:language.label"));for(const C of r)C.setAttribute("aria-selected",String(C.dataset.code===_))}function u(_,y=!0){c=(_+r.length)%r.length,r.forEach((R,C)=>C===c?R.setAttribute("data-focus",""):R.removeAttribute("data-focus")),o.setAttribute("aria-activedescendant",r[c].id),y&&r[c].scrollIntoView({block:"nearest"})}function f(_,y=!0){l!==_&&(l=_,s.setAttribute("aria-expanded",String(l)),l?(n.setAttribute("data-open",""),u(Math.max(0,r.findIndex(R=>R.dataset.code===Ka()))),o.focus({preventScroll:!0}),document.addEventListener("pointerdown",d,!0)):(n.removeAttribute("data-open"),document.removeEventListener("pointerdown",d,!0),y&&s.focus({preventScroll:!0})))}function d(_){n.contains(_.target)||f(!1,!1)}function g(_){f(!1),_!==Ka()&&Vu(_)}const v=_=>_.stopPropagation();n.addEventListener("keyup",v),s.addEventListener("click",()=>f(!l)),s.addEventListener("keydown",_=>{_.stopPropagation(),(_.key==="ArrowDown"||_.key==="ArrowUp")&&(_.preventDefault(),f(!0))});let m="",p=0;o.addEventListener("keydown",_=>{switch(_.stopPropagation(),_.key){case"ArrowDown":_.preventDefault(),u(c+1);break;case"ArrowUp":_.preventDefault(),u(c-1);break;case"Home":_.preventDefault(),u(0);break;case"End":_.preventDefault(),u(r.length-1);break;case"Enter":case" ":_.preventDefault(),g(r[c].dataset.code);break;case"Escape":_.preventDefault(),f(!1);break;case"Tab":f(!1,!1);break;default:if(_.key.length===1&&!_.ctrlKey&&!_.metaKey&&!_.altKey){const y=performance.now();m=y-p>700?_.key.toLowerCase():m+_.key.toLowerCase(),p=y;const R=ys.findIndex(C=>C.native.toLowerCase().startsWith(m)||C.english.toLowerCase().startsWith(m)||C.code.toLowerCase().startsWith(m));R>=0&&u(R)}}}),h();const M=Zc(h);return()=>{M(),document.removeEventListener("pointerdown",d,!0),n.remove()}}const Cd=`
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
`;if(typeof document<"u"&&!document.getElementById("i18n-typography")){const i=document.createElement("style");i.id="i18n-typography",i.textContent=Cd,document.head.prepend(i)}const Pd=Object.assign({"../locales/common/ar.json":()=>Se(()=>import("./ar-zUXRTJsN.js"),[],import.meta.url),"../locales/common/de.json":()=>Se(()=>import("./de-BeP7f2kb.js"),[],import.meta.url),"../locales/common/en.json":()=>Se(()=>import("./en-BOwkj4Z-.js"),[],import.meta.url),"../locales/common/es.json":()=>Se(()=>import("./es-xAeaPNVF.js"),[],import.meta.url),"../locales/common/fr.json":()=>Se(()=>import("./fr-BA7svgP9.js"),[],import.meta.url),"../locales/common/hi.json":()=>Se(()=>import("./hi-CF1glos2.js"),[],import.meta.url),"../locales/common/hy.json":()=>Se(()=>import("./hy-Sk03C4kV.js"),[],import.meta.url),"../locales/common/it.json":()=>Se(()=>import("./it-BEHj9Pnh.js"),[],import.meta.url),"../locales/common/ja.json":()=>Se(()=>import("./ja-DZo6TSuj.js"),[],import.meta.url),"../locales/common/ko.json":()=>Se(()=>import("./ko-B4g5RuwU.js"),[],import.meta.url),"../locales/common/pt.json":()=>Se(()=>import("./pt-RqQvNGyl.js"),[],import.meta.url),"../locales/common/ru.json":()=>Se(()=>import("./ru-B5TwxW41.js"),[],import.meta.url),"../locales/common/tr.json":()=>Se(()=>import("./tr-CpcU-Yt3.js"),[],import.meta.url),"../locales/common/uk.json":()=>Se(()=>import("./uk-Cbae7HG-.js"),[],import.meta.url),"../locales/common/zh-CN.json":()=>Se(()=>import("./zh-CN-CSItBRcm.js"),[],import.meta.url)});async function Ld(i){Zl("common",Pd);for(const[e,n]of Object.entries(i.extra??{}))Zl(e,n);await dd({namespaces:{[i.ns]:i.files},defaultNamespace:i.ns}),bd(document);const t=document.getElementById("arcade-back");t&&(Hu(t,"common:nav.arcadeShort"),Gu(t,"aria-label","common:nav.backToArcade"))}function Xu(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Ye=i=>440*Math.pow(2,(i-69)/12);function Id(i,t=2){const e=i.createBuffer(1,Math.floor(i.sampleRate*t),i.sampleRate),n=e.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;return e}function Dd(i,t=2.8){const e=Math.floor(i.sampleRate*t),n=i.createBuffer(2,e,i.sampleRate),s=Math.floor(i.sampleRate*.012);for(let o=0;o<2;o++){const r=n.getChannelData(o);let a=0;for(let l=s;l<e;l++){const c=(l-s)/(e-s),h=(Math.random()*2-1)*Math.pow(1-c,3.4),u=.55-.45*c;a+=u*(h-a),r[l]=a}}return n}function Ud(i,t,e,n){const s=i.sampleRate,o=Math.max(2,Math.round(s/t)),r=Math.min(3,Math.max(1.2,220/t)),a=Math.floor(s*r),l=i.createBuffer(1,a,s),c=l.getChannelData(0),h=new Float32Array(o);let u=0;const f=Math.min(1,(.25+.75*e)*(.35+t/300));let d=.001;for(let m=0;m<o;m++)u+=f*(n()*2-1-u),h[m]=u,d=Math.max(d,Math.abs(u));for(let m=0;m<o;m++)h[m]/=d;const g=Math.exp(-6.9/(t*(1.4+2.2*e)));let v=0;for(let m=0;m<a;m++){const p=h[v],M=h[(v+1)%o];c[m]=p,h[v]=(p+M)*.5*g,v=(v+1)%o}return{buf:l,rate:t/(s/o)}}const Wh=new Map;function Nd(i){let t=Wh.get(i);if(!t){t=new Float32Array(257);const e=Math.tanh(i);for(let n=0;n<257;n++)t[n]=Math.tanh((n-128)/128*i)/e;Wh.set(i,t)}return t}function ec(i,t,e,n,s){i.setValueAtTime(1e-4,t),i.linearRampToValueAtTime(Math.max(2e-4,e),t+n),i.exponentialRampToValueAtTime(1e-4,t+n+s)}function Bn(i,t,e,n,s,o){const r=Math.max(n,s);i.setValueAtTime(0,t),i.linearRampToValueAtTime(e,t+n),i.setValueAtTime(e,t+r),i.linearRampToValueAtTime(0,t+r+o)}const nc=[.5,1,1.19,1.5,2,2.51,2.66,3.01,4.1];class qu{constructor(t,e,n=1,s=0,o=null){if(this.g=t,this.bend=o,this.ctx=t.ctx,this.out=this.ctx.createGain(),this.out.gain.value=n,this.nodes.push(this.out),s!==0&&typeof this.ctx.createStereoPanner=="function"){const r=this.ctx.createStereoPanner();r.pan.value=Math.max(-1,Math.min(1,s)),this.out.connect(r),r.connect(e),this.nodes.push(r)}else this.out.connect(e)}ctx;out;nodes=[];bent=[];last=null;lastEnd=0;link(t,e){if(Array.isArray(e))for(const n of e)t.connect(n);else t.connect(e??this.out);return this.nodes.push(t),t}sched(t,e,n){t.stop(e),e>this.lastEnd&&(this.lastEnd=e,this.last=t),this.bend&&n&&(this.bend.connect(n),this.bent.push(n))}osc(t,e,n,s,o){const r=this.ctx.createOscillator();return typeof t=="string"?r.type=t:r.setPeriodicWave(t),r.frequency.value=e,this.link(r,o),r.start(n),this.sched(r,s,r.detune),r}noise(t,e,n,s=1){const o=this.ctx.createBufferSource();return o.buffer=this.g.noise,o.loop=!0,o.playbackRate.value=s,this.link(o,n),o.start(t,Math.random()*(this.g.noise.duration-.05)),this.sched(o,e,void 0),o}sample(t,e,n,s,o){const r=this.ctx.createBufferSource();return r.buffer=t,r.playbackRate.value=s,this.link(r,o),r.start(e),this.sched(r,n,r.detune),r}gain(t,e){const n=this.ctx.createGain();return n.gain.value=t,this.link(n,e)}filter(t,e,n,s){const o=this.ctx.createBiquadFilter();return o.type=t,o.frequency.value=Math.min(e,this.ctx.sampleRate*.45),o.Q.value=n,this.link(o,s)}shaper(t,e){const n=this.ctx.createWaveShaper();return n.curve=Nd(t),this.link(n,e)}lfo(t,e,n,s,o){const r=this.ctx.createGain();return r.gain.value=e,r.connect(n),this.nodes.push(r),this.osc("sine",t,s,o,r),r}tone(t,e,n,s,o,r,a=.002,l){const c=this.gain(0,l);ec(c.gain,s,r,a,o);const h=this.osc(t,e,s,s+a+o+.03,c);return n!==e&&(h.frequency.setValueAtTime(e,s),h.frequency.exponentialRampToValueAtTime(Math.max(1,n),s+a+o)),h}burst(t,e,n,s,o,r,a,l=.002,c){const h=this.gain(0,c);ec(h.gain,o,a,l,r);const u=this.filter(t,e,s,h);return n!==e&&(u.frequency.setValueAtTime(u.frequency.value,o),u.frequency.exponentialRampToValueAtTime(Math.min(Math.max(20,n),this.ctx.sampleRate*.45),o+l+r)),this.noise(o,o+l+r+.03,u),u}bell(t,e,n,s,o,r){const a=this.ctx.sampleRate*.45;e.forEach((l,c)=>{const h=t*l;h<a&&this.tone("sine",h,h,n,s/(1+c*.45),o/(1+c*.55),.003,r)})}send(t){const e=this.ctx.createGain();e.gain.value=t,this.out.connect(e),e.connect(this.g.reverb),this.nodes.push(e)}done(t){const e=()=>{for(const n of this.nodes)n.disconnect();if(this.bend)for(const n of this.bent)try{this.bend.disconnect(n)}catch{}this.nodes.length=0,this.bent.length=0,t?.()};this.last?this.last.onended=e:e()}}const kd=[[680,6,1],[1090,7,.55],[2650,8,.22]];class Fd{constructor(t,e,n){this.g=t,this.dest=e,this.bend=n;const s=new Float32Array([0,0,0,0,0,0,0,0,0]),o=new Float32Array([0,1,.55,.3,.22,0,.1,0,.06]);this.organWave=t.ctx.createPeriodicWave(s,o)}organWave;patch(t=0){return new qu(this.g,this.dest,1,t,this.bend)}pluck(t,e,n,s=.6,o=!1,r=0,a=2.2){const{buf:l,rate:c}=this.g.pluckBuf(e,s),h=this.patch(r),u=o?.12:Math.min(a,l.duration/c),f=h.gain(0);f.gain.setValueAtTime(n,t),f.gain.setTargetAtTime(0,t+u*.55,u*.14);const d=h.filter("peaking",220,.8,o?h.filter("lowpass",1300,.7,f):f);d.gain.value=4,h.sample(l,t,t+u+.05,c,d),h.done()}drone(t,e,n,s){const o=this.patch(),r=o.gain(0);Bn(r.gain,t,s,n*.25,n*.8,n*.35);const a=t+n*1.15+.1,l=o.filter("lowpass",240,1.2,r);o.lfo(.13,90,l.frequency,t,a);const c=Ye(e);o.osc("sawtooth",c,t,a,l).detune.value=-9,o.osc("sawtooth",c*1.5,t,a,o.gain(.35,l)).detune.value=6,o.osc("sawtooth",c*2,t,a,o.gain(.5,l)).detune.value=11,o.osc("sine",c,t,a,o.gain(1.4,r)),o.done()}pad(t,e,n,s,o,r=0){const a=this.patch(),l=o==="organ"?.07:Math.min(.7,n*.3),c=o==="organ"?.25:Math.min(1.2,n*.4),h=t+Math.max(l,n)+c+.05,u=a.gain(0);Bn(u.gain,t,s,l,n,c);let f=u;if(r>0){const g=a.gain(.6,u);a.lfo(r,.4,g.gain,t,h),f=g}const d=Math.max(1,e.length);if(o==="organ"){const g=a.gain(.9/d,a.filter("lowpass",2600,.5,f));for(const v of e)a.osc(this.organWave,Ye(v),t,h,g)}else if(o==="strings"){const g=a.gain(.7/d,a.filter("lowpass",2300,.6,f));for(const v of e)a.osc("sawtooth",Ye(v),t,h,g).detune.value=-8,a.osc("sawtooth",Ye(v),t,h,g).detune.value=9}else{const g=kd.map(([p,M,_])=>a.filter("bandpass",p,M,a.gain(_*5,f))),v=a.gain(1/d,g);let m=null;for(const p of e)for(const M of[-11,10]){const _=a.osc("sawtooth",Ye(p),t,h,v);_.detune.value=M,m?m.connect(_.detune):m=a.lfo(4.8,9,_.detune,t,h)}}a.done()}marcato(t,e,n,s){const o=this.patch(-.15),r=o.gain(0);Bn(r.gain,t,s,.018,n*.6,n*.4);const a=o.filter("lowpass",1500,1,r),l=t+n+.08;o.osc("sawtooth",Ye(e),t,l,a).detune.value=-6,o.osc("sawtooth",Ye(e),t,l,a).detune.value=7,o.done()}bass(t,e,n,s){const o=this.patch(),r=o.gain(0);Bn(r.gain,t,s,.008,n*.5,n*.5);const a=o.filter("lowpass",900,2,r);a.frequency.setValueAtTime(900,t),a.frequency.exponentialRampToValueAtTime(220,t+n);const l=t+n+.05,c=Ye(e);o.osc("sawtooth",c,t,l,o.gain(.6,a)),o.osc("triangle",c,t,l,a),o.done()}piano(t,e,n,s=.4){const o=this.patch(.2),r=o.gain(0);ec(r.gain,t,n,.004,s);const a=o.filter("lowpass",4200,.7,r);a.frequency.setValueAtTime(4200,t),a.frequency.exponentialRampToValueAtTime(700,t+s);const l=t+s+.05,c=Ye(e);o.osc("triangle",c,t,l,a),o.osc("sawtooth",c,t,l,o.gain(.35,a)).detune.value=14,o.osc("square",c,t,l,o.gain(.18,a)).detune.value=-17,o.done()}whistle(t,e,n,s,o){const r=this.patch(-.1),a=r.gain(0);Bn(a.gain,t,s,.06,n*.75,n*.25);const l=t+n+.06,c=Ye(e),h=r.osc("sine",c,t,l,a);o!==void 0&&(h.frequency.setValueAtTime(Ye(o),t),h.frequency.exponentialRampToValueAtTime(c,t+.07)),r.lfo(5.6,14,h.detune,t+.12,l),r.noise(t,l,r.filter("bandpass",c,25,r.gain(.9,a))),r.done()}brass(t,e,n,s){const o=this.patch(.15),r=o.gain(0);Bn(r.gain,t,s,.03,n*.7,n*.3);const a=o.filter("lowpass",300,1.5,r);a.frequency.setValueAtTime(300,t),a.frequency.exponentialRampToValueAtTime(1900,t+.05),a.frequency.exponentialRampToValueAtTime(750,t+Math.max(.12,n));const l=t+n+.06,c=o.gain(.8/Math.max(1,e.length),a);for(const h of e)o.osc("sawtooth",Ye(h),t,l,c).detune.value=-7,o.osc("sawtooth",Ye(h),t,l,c).detune.value=6;o.done()}kick(t,e,n=52){const s=this.patch();s.tone("sine",n*3.2,n,t,.26,e),s.burst("lowpass",1800,300,.7,t,.025,e*.5),s.done()}tom(t,e,n,s=0){const o=this.patch(s);o.tone("sine",e*1.7,e,t,.24,n),o.burst("lowpass",e*5,e*2,.8,t,.05,n*.5),o.done()}taiko(t,e){const n=this.patch();n.tone("sine",135,46,t,.55,e),n.burst("lowpass",520,140,.8,t,.16,e*.8),n.burst("bandpass",2300,2300,2,t,.02,e*.35),n.done()}brush(t,e,n){const s=this.patch(.25);s.burst("bandpass",4200,2600,.9,t,n,e,.012),s.done()}clap(t,e){const n=this.patch(-.2);for(let s=0;s<3;s++)n.burst("bandpass",1350,1100,1.6,t+s*.011,s===2?.12:.02,e);n.done()}stomp(t,e){const n=this.patch();n.tone("sine",95,44,t,.14,e),n.burst("lowpass",380,160,.7,t,.08,e*.8),n.done()}chug(t,e,n){const s=this.patch();s.burst("bandpass",n,n*.6,1.3,t,.075,e,.008),s.burst("lowpass",220,110,.7,t,.06,e*.9,.006),s.done()}clack(t,e){const n=this.patch(.3);n.burst("bandpass",2700,2300,6,t,.035,e*2),n.tone("square",310,170,t,.03,e*.4),n.done()}blip(t,e,n,s){const o=this.patch(-.35),r=o.gain(0);Bn(r.gain,t,s,.003,n,.012),o.osc("square",e,t,t+n+.03,o.filter("bandpass",e,6,r)),o.done()}bell(t,e,n,s){const o=this.patch();o.bell(e,nc,t,s,n),o.burst("bandpass",e*3,e*2,1.5,t,.02,n*.5),o.done()}wind(t,e,n,s){const o=this.patch(),r=o.gain(0);Bn(r.gain,t,n,e*.4,e*.5,e*.5);const a=o.filter("bandpass",s,3.5,r);a.frequency.setValueAtTime(s,t),a.frequency.linearRampToValueAtTime(s*1.7,t+e*.5),a.frequency.linearRampToValueAtTime(s*.9,t+e),o.noise(t,t+e+.05,a),o.done()}trainWhistle(t,e,n){const s=this.patch(.3),o=s.gain(0);Bn(o.gain,t,n,.09,e*.8,e*.3);const r=s.filter("bandpass",1250,1.1,o),a=t+e*1.1+.08;for(const l of[311,370,466]){const c=s.osc("sawtooth",l*.97,t,a,s.gain(.5,r));c.frequency.setValueAtTime(l*.97,t),c.frequency.linearRampToValueAtTime(l,t+.15)}s.noise(t,a,s.filter("highpass",3e3,.5,s.gain(.12,o))),s.done()}}const we=[38,0,3,7],wi=[43,0,3,7],Ei=[34,0,4,7],Hn=[33,0,4,7],Er=[33,0,4,7,10],Sa=[41,0,4,7],Xh=[36,0,4,7],dr=[39,0,4,7],qh=[40,0,3,6];function Ti(i,t){return i.slice(1).map(e=>{let n=i[0]+e;for(;n<t;)n+=12;for(;n>=t+12;)n-=12;return n})}function wa(i,t,e,n){const s=i[t];if(s)for(const o of s)o[0]===e&&n(o[1],o[2]??1)}const Od={0:[[0,38],[2,45],[3,50],[4,51],[6,50]],1:[[0,45],[2,46],[4,45]],4:[[0,38],[1,41],[2,45],[4,49],[6,50]],5:[[0,51],[2,50],[4,46],[6,45]],8:[[0,31],[2,46],[3,50],[4,55],[6,53]],9:[[0,51],[2,50],[4,49]],12:[[0,33],[1,37],[2,40],[4,45],[6,46]],13:[[0,45],[2,41],[4,38]]};function zd(){return{bpm:60,beat:2,steps:8,bars:16,seed:6221057,play(i,t,e,n,s,o){e===0&&t%2===0&&i.drone(n,26,s*16,.2),e===0&&i.wind(n,s*11,.05+o()*.05,280+o()*520),wa(Od,t,e,r=>{i.pluck(n,r,.5,.45,!1,-.15,3),o()<.22&&i.pluck(n+s*.5,r+12,.14,.7,!1,.3,1.5)}),t%4===3&&e===4&&(i.bell(n,Ye(t===15?63:62),.07,5),t===15&&i.bell(n+s,Ye(57),.05,4)),t===15&&e===6&&i.pluck(n,26,.5,.35,!1,0,3)}}}const Bd=[we,we,Ei,Hn,we,we,wi,Hn],Vd=[1,0,.5,.6,0,.7,0,.5,1,0,.5,0,.7,0,.6,.5];function Hd(){return{bpm:96,beat:4,steps:16,bars:8,seed:6221058,play(i,t,e,n,s,o){const r=Bd[t],a=Vd[e];if(a>0){const l=e===5||e===12?r[3]:e===3?r[2]:0;i.pluck(n,r[0]+12+l,.42*a*(.85+o()*.3),.5,!0,-.2)}e===14&&o()<.35&&i.pluck(n,r[0]+24+r[3],.2,.7,!1,.3,.8),(e===0||e===8)&&i.kick(n,.55,48),(e===3||e===11)&&i.kick(n,.36,44),e===0&&t%2===0&&i.pad(n,Ti(r,57),s*32,.07,"strings",7.5),e===0&&t%2===1&&i.pad(n,Ti(r,57),s*16,.045,"strings",7.5)}}}const Yh=[we,we,wi,we,Ei,Er,we,Er,wi,we,dr,Er,we,Ei,Er,we],Za=[62,65,67,68,69,72,74,77];function Gd(){let i=3;return{bpm:108,beat:3,steps:12,bars:16,seed:6221059,play(t,e,n,s,o,r){const a=Yh[e],l=Yh[(e+1)%16][0],c=e>=12&&e<15;if(n%3===0){const f=[0,a[2],a[3],l===a[0]?a[2]:l-a[0]+(r()<.5?-1:1)];t.bass(s,a[0]+f[n/3],o*2.6,.3)}else n===11&&r()<.35&&t.bass(s,a[0]+12,o*.9,.2);const h=(f,d)=>{for(const g of Ti(a,57))t.piano(s,g,f,d)};c?n===0&&h(.2,.6):n===3||n===9?h(.15,.3):(n===5||n===11)&&r()<.5&&h(.09,.18),(e>=8&&e<12||c||e%4===3)&&n%3!==1&&r()<.6&&(i=Math.max(0,Math.min(Za.length-1,i+Math.floor(r()*5)-2)),t.piano(s,Za[i],.16,.32),r()<.3&&t.piano(s,Za[i]+12,.08,.25)),n%3===0?t.brush(s,.1,o*1.6):n%3===2&&t.brush(s,.07,o*.6),(!c||n===0)&&((n===0||n===6)&&t.stomp(s,.5),(n===3||n===9)&&t.clap(s,.2)),e===15&&n>=6&&t.tom(s,170-(n-6)*14,.25+r()*.2,(n-8)*.1)}}}const Wd=[we,we,Sa,Xh,we,we,Ei,Hn,wi,wi,we,we,Ei,Xh,Hn,Hn],Xd={0:[[0,62],[2,65],[4,69],[8,70],[10,69],[14,65]],1:[[0,67],[4,65],[8,62],[14,60]],2:[[0,65],[2,69],[4,72],[8,74],[10,72],[14,69]],3:[[0,67],[4,64],[8,60],[12,64]],4:[[0,62],[2,65],[4,69],[8,70],[10,69],[14,65]],5:[[0,67],[4,69],[8,62]],6:[[0,65],[4,70],[8,74],[12,70]],7:[[0,73],[6,69],[8,76],[12,73]]},qd={8:[[0,79,8],[8,77,4],[12,74,4]],9:[[0,74,6],[6,70,10]],10:[[0,69,4],[4,74,4],[8,77,8]],11:[[0,76,4],[4,74,12]],12:[[0,77,8],[8,74,4],[12,70,4]],13:[[0,76,8],[8,72,8]],14:[[0,73,14]],15:[[0,69,8]]};function Yd(){let i;return{bpm:132,beat:4,steps:16,bars:16,seed:6221060,play(t,e,n,s,o,r){const a=Wd[e];(e===7||e===15)&&n>=8?r()<.85&&t.tom(s,190-(n-8)*13,.3+r()*.25,(n-12)*.12):n%4===0?t.tom(s,82,.5,-.2):n%4>=2&&t.tom(s,112,n%4===3?.34:.26,.2),n%8===0&&t.kick(s,.5),n===0||n===8?t.pluck(s,a[0],.5,.75,!1,0,1.2):n===6?t.pluck(s,a[0]+a[3],.35,.75,!1,0,.6):n===14&&r()<.6&&t.pluck(s,a[0]+12,.3,.75,!1,0,.5),e<8?wa(Xd,e,n,c=>{t.pluck(s,c,.42,.95,!1,.2,1.6),r()<.18&&t.pluck(s+o,c+(r()<.5?12:7),.16,.95,!1,.35,.6)}):((n===0||n===8||n===11&&r()<.5)&&Ti(a,57).forEach((c,h)=>t.pluck(s+h*.014,c,.2,.85,!1,.25,1.2)),wa(qd,e,n,(c,h)=>{t.whistle(s,c,o*h,.13,i),i=c})),n===0&&e>=4&&t.pad(s,Ti(a,55),o*16,.085,"choir"),n===0&&(e===0||e===8)&&t.bell(s,Ye(62),.13,4.5),n===0&&e>=14&&t.bell(s,Ye(57),.11,4)}}}const Ja=[we,we,Ei,Ei,wi,wi,Hn,Hn,Sa,Sa,qh,qh,we,we,Hn,Hn,dr,dr,we,we,wi,Hn,we,we];function $d(){return{bpm:104,beat:2,steps:6,bars:24,seed:6221061,play(i,t,e,n,s,o){const r=Ja[t],a=Math.floor(t/8);if(e===0&&(t%2===0||Ja[t-1]!==r)){const l=t%2===0&&Ja[t+1]===r,c=s*(l?12:6);i.pad(n,[a===0?26:r[0]-12,r[0],...Ti(r,50)],c,.16,"organ"),a>0&&i.pad(n,Ti(r,60),c,.07,"choir")}if(e===0?i.taiko(n,.8):t%2===1&&e>=4?i.taiko(n,e===4?.32:.45):a===2&&e===2?i.taiko(n,.3):e===3&&o()<.18&&i.taiko(n,.22),t>=2){const l=[0,r[3],12,r[3],r[2],r[3]];i.marcato(n,r[0]+l[e],s*.85,e===0?.15:.1)}e===0&&t%(a===2?2:4)===0&&(i.bell(n,Ye(74),.1,5),i.bell(n+s*.5,Ye(74+(o()<.5?1:6)),.07,4))}}}const jd=[we,we,we,Sa,we,we,Ei,Hn,wi,wi,Ei,Ei,dr,dr,Hn,Hn],Kd=[[0,6,12],[0,3,10],[0,4,6,12,14]];function Zd(){let i=0;return{bpm:126,beat:4,steps:16,bars:16,seed:6221062,play(t,e,n,s,o,r){const a=jd[e],l=[1,.35,.6,.35][n%4];t.chug(s,.3*l*(.85+r()*.3),n%4===0?520:900+r()*300),n%8>=6&&t.clack(s,.09),e>=4&&n%8===0&&t.kick(s,.5),n%2===0&&t.bass(s,a[0]+(n%8===6&&r()<.25?12:0),o*1.6,.22);const c=Kd[e>=8?2:e%2];if(e===14?n===0&&t.brass(s,Ti(a,45),o*12,.17):c.includes(n)&&t.brass(s,Ti(a,45),o*1.5,n===0?.17:.13),n===0&&e%2===0){const h=Ti(a,69);e>=8&&h.push(75),t.pad(s,h,o*32,.05,"strings",9)}n===0&&(i=e%4>=2?Math.floor(r()*65536)&46811:0),i>>n&1&&t.blip(s,1760,o*(i>>(n+5)%16&1?.75:.35),.05),e===15&&n===8&&t.trainWhistle(s,o*8,.1),e===7&&n===12&&t.trainWhistle(s,o*3,.07)}}}const Jd={0:[[0,62,2],[2,62,1],[3,62,1],[4,69,4]],1:[[0,70,2],[2,69,1],[3,67,1],[4,69,4]],2:[[0,74,3],[3,72,1],[4,70,2],[6,73,2]],3:[[0,74,8]]},Qd={0:[[0,50,53,57]],1:[[0,46,50,53],[4,45,49,52]],2:[[0,43,46,50],[6,45,49,55]],3:[[0,38,45,50,54]]},tp=[[50,57,62,65],[46,55,58,63]];function ep(){return{bpm:90,beat:2,steps:8,bars:8,loopFrom:4,seed:6221063,play(i,t,e,n,s,o){if(t<4){wa(Jd,t,e,(a,l)=>i.brass(n,[a,a-12],s*l*.92,.2));for(const a of Qd[t])a[0]===e&&i.brass(n,a.slice(1),s*(t===3?8:3.6),.15);(e===0||e===4&&t<3||t===2&&e>=6)&&i.taiko(n,t===3?1:e===0?.7:.4),t===3&&e===0&&i.bell(n,Ye(62),.14,5),t===3&&e===4&&i.bell(n,Ye(63),.07,5);return}const r=tp[t<6?0:1];e===0&&t%2===0&&(i.pad(n,r,s*16,.09,"strings"),i.pad(n,r.map(a=>a+12),s*16,.05,"choir"),i.drone(n,t<6?26:22,s*14,.12)),e%2===0&&o()<.8&&i.pluck(n,r[Math.floor(o()*r.length)]+12,.16,.6,!1,o()-.5,2),t===4&&e===0&&i.taiko(n,.45),t===6&&e===4&&i.bell(n,Ye(75),.05,5)}}}const np={menu:zd,select:Hd,victory:ep,saloon:Gd,mesa:Yd,chapel:$d,depot:Zd},ip=50,sp=.2,Qa=1.2;class op{constructor(t,e,n){this.g=t,this.dest=e,this.bend=n}cur=null;name="none";timer=null;scale=1;play(t){if(t===this.name)return;this.name=t;const e=this.g.ctx,n=e.currentTime,s=this.cur;if(this.cur=null,s){const a=s.gain;a.gain.cancelScheduledValues(n),a.gain.setValueAtTime(a.gain.value,n),a.gain.linearRampToValueAtTime(0,n+Qa),window.setTimeout(()=>a.disconnect(),(Qa+.3)*1e3)}if(t==="none"){this.timer!==null&&window.clearInterval(this.timer),this.timer=null;return}const o=np[t](),r=e.createGain();r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(1,n+(s?Qa:.4)),r.connect(this.dest),this.cur={def:o,gain:r,band:new Fd(this.g,r,this.bend),rng:Xu(o.seed),bar:0,step:0,next:n+.06},this.timer===null&&(this.timer=window.setInterval(()=>this.tick(),ip)),this.tick()}setScale(t){this.scale=Math.max(.15,Math.min(2,t))}tick(){const t=this.cur;if(!t)return;const e=this.g.ctx.currentTime;for(t.next<e-.05&&(t.next=e+.02);t.next<e+sp;){const n=60/t.def.bpm/t.def.beat/this.scale;t.def.play(t.band,t.bar,t.step,t.next,n,t.rng),t.next+=n,++t.step>=t.def.steps&&(t.step=0,++t.bar>=t.def.bars&&(t.bar=t.def.loopFrom??0))}}}const rp=24,Tr=[760,1180,2600],$h=[600,1e3,2500],jh=[560,1750,2500],Kh=[420,800,2400],Zh=[850,1400,2700],ap=[7,9,10],Yu=[1,.5,.22];function so(i,t,e,n,s,o,r,a={}){const l=t+e+.05,c=i.gain(0,a.dest);Bn(c.gain,t,r*4,a.attack??.015,e*.55,e*.45);const h=s.map((d,g)=>{const v=i.filter("bandpass",d,ap[g],i.gain(Yu[g],c));return v.frequency.setValueAtTime(d,t),v.frequency.linearRampToValueAtTime(o[g],t+e),v}),u=i.filter("lowpass",3600,.5,h),f=i.osc("sawtooth",n[0],t,l,u);f.frequency.setValueAtTime(n[0],t),n.length>2&&f.frequency.linearRampToValueAtTime(n[1],t+e*.3),f.frequency.linearRampToValueAtTime(n[n.length-1],t+e),i.osc("square",n[0]/2,t,l,i.gain(.15,u)).frequency.linearRampToValueAtTime(n[n.length-1]/2,t+e),a.vib&&i.lfo(6.2,a.vib,f.detune,t,l),a.breath&&i.noise(t,l,i.gain(a.breath,h))}function ti(i,t,e,n,s,o,r,a,l,c,h){const u=Math.max(4,Math.ceil(n*c)),f=new Float32Array(u);for(let v=0;v<u;v++)f[v]=(t()<l?.3+.7*t():.03)*Math.pow(1-v/u,1.5)*s;f[u-1]=0;const d=i.gain(0,h);d.gain.setValueCurveAtTime(f,e,n);const g=i.filter(o,r,a,d);return i.noise(e,e+n+.02,g),g}function tl(i,t,e,n,s){const o=i.gain(0);o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(n,t+e),o.gain.linearRampToValueAtTime(0,t+e+.03),i.noise(t,t+e+.05,i.filter("highpass",s,.7,o))}function Jh(i,t,e,n,s,o,r){let a=e;for(const l of n)i.tone("sine",l,l,a,o,r,.001),i.tone("sine",l*1.51,l*1.51,a,o*.6,r*.5,.001),a+=s*(.6+.8*t())}const lp={uiMove(i,t,e){i.tone("sine",1150*e,720*e,t,.035,.22,.001),i.burst("bandpass",2600,2e3,3,t,.015,.18,.001)},uiSelect(i,t,e,n){i.tone("sine",820*e,520*e,t,.05,.3,.001),i.burst("bandpass",1900,1500,3,t,.02,.22,.001),Jh(i,n,t+.03,[3300*e,4350*e,5600*e,4900*e],.028,.14,.045)},uiBack(i,t,e){i.tone("triangle",620*e,300*e,t,.07,.25,.001),i.burst("lowpass",1200,500,1,t,.03,.15,.001)},uiLock(i,t,e){i.tone("sine",150*e,58*e,t,.2,.75),i.burst("lowpass",900,250,.8,t,.06,.5),i.tone("sine",480*e,330*e,t,.05,.3,.001),i.bell(1750*e,[1,1.47,2.3],t,.22,.06),i.send(.25)},whooshLight(i,t,e){i.burst("bandpass",900*e,3400*e,1.3,t,.11,.4,.06)},whooshHeavy(i,t,e){i.burst("bandpass",280*e,1500*e,1,t,.2,.6,.12),i.burst("lowpass",180*e,420*e,.7,t,.2,.45,.1)},step(i,t,e){i.burst("lowpass",750*e,300,.8,t,.05,.3),i.tone("sine",95*e,60,t,.05,.3),i.tone("sine",5200*e,5200*e,t+.012,.04,.025,.001)},dash(i,t,e){i.burst("bandpass",1500*e,380*e,1.1,t,.2,.45,.02),i.burst("highpass",3800,2400,.7,t,.09,.15,.01)},land(i,t,e){i.tone("sine",115*e,40,t,.22,.9),i.burst("lowpass",420,140,.8,t,.16,.7),i.burst("bandpass",2400,1500,.8,t,.28,.12,.03)},launch(i,t,e){i.tone("sine",110*e,50,t,.12,.7),i.tone("sine",160*e,640*e,t,.26,.25,.03),i.burst("bandpass",500*e,3200*e,1.2,t,.26,.4,.05)},grab(i,t,e){i.burst("bandpass",620*e,420*e,1.4,t,.09,.6,.004),i.tone("sine",185*e,120*e,t,.08,.45),i.burst("highpass",2800,2200,.7,t+.025,.05,.18,.004)},throw(i,t,e){i.burst("bandpass",380*e,2300*e,1.1,t,.14,.55,.16),i.tone("sine",125*e,62*e,t+.04,.14,.5),i.burst("highpass",3e3,5e3,.7,t+.1,.12,.12,.05)},hitLight(i,t,e){i.burst("bandpass",1900*e,1300*e,.9,t,.065,.7,.001),i.tone("sine",230*e,88*e,t,.09,.7,.001)},hitHeavy(i,t,e){const n=i.shaper(6,i.gain(.5));i.burst("bandpass",950*e,500*e,.8,t,.15,.9,.001),i.tone("sine",170*e,42*e,t,.24,1,.001),i.burst("highpass",3200,2600,.7,t,.022,.8,.001,n),i.tone("square",95*e,40*e,t,.07,.5,.001,n),i.send(.15)},hitBlock(i,t,e){i.tone("sine",135*e,70*e,t,.1,.55),i.burst("lowpass",520,260,.9,t,.06,.55),i.bell(1480*e,[1,1.46,2.27],t,.2,.09)},parry(i,t,e){i.bell(1240*e,[1,1.48,2.09,2.77,3.6,4.9],t,.7,.22),i.burst("highpass",5e3,7e3,.7,t,.03,.4,.001),tl(i,t+.02,.26,.2,4500),i.send(.4)},ko(i,t,e,n){i.tone("sine",95*e,24,t,1.5,1,.004),i.burst("lowpass",420,60,.8,t,.9,1,.004),i.burst("highpass",2500,2e3,.7,t,.05,.5,.001);const s=i.filter("lowpass",1400,1,i.gain(.9));i.tone("sawtooth",440*e,55*e,t,1.7,.22,.02,s),ti(i,n,t+.1,1.6,.5,"lowpass",180,.7,1,10),i.send(.9)},explosion(i,t,e,n){const s=i.shaper(4,i.gain(.7));i.tone("sine",105*e,24,t,1.2,1,.003),i.burst("lowpass",1300*e,90,.7,t,1,1,.004,s),ti(i,n,t+.03,1.1,.5,"highpass",2600,.7,.16,220),ti(i,n,t+.25,1.1,.4,"bandpass",1300,1.2,.1,90),i.send(.6)},thunder(i,t,e,n){const s=i.shaper(8,i.gain(.35));i.tone("sawtooth",2400*e,160*e,t,.13,.7,.001,s),ti(i,n,t,.22,.7,"highpass",3500,.7,.3,260),ti(i,n,t+.14,2.6,1.1,"lowpass",260*e,.8,1,9),ti(i,n,t+.14,1.4,.3,"bandpass",700*e,.8,.5,30),i.tone("sine",62,34,t+.14,1.6,.6,.05),i.send(.7)},roundBell(i,t,e){i.bell(880*e,[.5,1,1.19,1.56,2,2.51,3.01,4.17],t,1.7,.3),i.burst("bandpass",3200,2400,1.5,t,.02,.35,.001),i.send(.4)},fightGong(i,t,e,n){const s=98*e,o=i.gain(0);o.gain.setValueAtTime(.5,t),o.gain.linearRampToValueAtTime(1,t+.25),[1,1.32,1.58,2.01,2.39,2.74,3.3,3.86,4.55,5.4,6.3].forEach((r,a)=>{const l=s*r,c=3.8/(1+a*.22),h=.3/(1+a*.3);i.tone("sine",l,l,t,c,h,.012+a*.006,o),i.tone("sine",l+.6+n()*1.6,l+.6,t,c,h,.012+a*.006,o)}),i.burst("lowpass",2800,380,.7,t,2,.3,.02),i.tone("sine",s/2,s/2,t,2.5,.5,.01),i.send(.55)},meterFull(i,t,e){[587,880,1175].forEach((n,s)=>{i.tone("sine",n*e,n*e,t+s*.07,.42,.2,.004),i.tone("triangle",n*2*e,n*2*e,t+s*.07,.25,.07,.004)}),i.burst("highpass",6e3,8e3,.7,t+.14,.3,.06,.05),i.send(.35)},ultimateStart(i,t,e){const n=i.filter("lowpass",300,3,i.gain(.35));n.frequency.setValueAtTime(300,t),n.frequency.exponentialRampToValueAtTime(5e3,t+.7);const s=i.gain(0,n);Bn(s.gain,t,1,.6,.68,.05);const o=i.osc("sawtooth",80*e,t,t+.8,s);o.frequency.setValueAtTime(80*e,t),o.frequency.exponentialRampToValueAtTime(640*e,t+.7),tl(i,t,.7,.3,3e3);const r=t+.7;for(const a of[146.8,220,293.7,349.2])so(i,r,.95,[a*e,a*e],Tr,Tr,.16,{attack:.02,vib:10});i.tone("sine",110,36,r,.7,.9),i.burst("lowpass",600,150,.8,r,.3,.6),i.send(.6)},finisherStart(i,t,e){i.tone("sine",130*e,26,t,1.25,1,.01),i.burst("lowpass",300,60,.8,t,.5,.6,.01),tl(i,t,1.15,.45,5e3),i.tone("sine",1760*e,1700*e,t,1.1,.03,.4),i.send(.6)},finisherHit(i,t,e,n){const s=i.shaper(6,i.gain(.5));i.tone("sine",150*e,28,t,.95,1,.001),i.burst("lowpass",700,90,.8,t,.55,1,.001),i.burst("highpass",2800,2200,.7,t,.04,.9,.001,s),i.tone("square",90*e,36,t,.12,.6,.001,s),i.bell(196*e,nc,t+.02,3.2,.22),ti(i,n,t+.2,2.6,.9,"lowpass",240,.8,1,9),i.send(.85)},slowmoIn(i,t,e){i.burst("bandpass",3200*e,180*e,1.5,t,.55,.45,.05),i.tone("sine",900*e,80*e,t,.6,.25,.02),i.send(.3)},slowmoOut(i,t,e){i.burst("bandpass",180*e,3600*e,1.5,t,.12,.45,.34),i.tone("sine",80*e,950*e,t,.1,.22,.34)},stinger(i,t,e){const n=i.filter("lowpass",1500,1);n.frequency.setValueAtTime(1500,t),n.frequency.exponentialRampToValueAtTime(260,t+1);for(const s of[73.4,110,146.8,155.6])i.tone("sawtooth",s*e,s*e,t,1,.2,.02,n).detune.value=-8,i.tone("sawtooth",s*e,s*e,t,1,.2,.02,n).detune.value=9;i.tone("sine",120,44,t,.5,.9),i.burst("lowpass",500,150,.8,t,.15,.6),i.bell(622*e,nc,t,1.6,.07),i.send(.55)},saber(i,t,e){i.burst("bandpass",3e3*e,9e3*e,7,t,.25,.9,.06),[1,1.41,2.2,3.1].forEach((n,s)=>{const o=2300*e*n;i.tone("sine",o*.94,o,t+.03,.5/(1+s*.3),.1/(1+s*.4),.02)}),i.send(.3)},coin(i,t,e,n){Jh(i,n,t,[4200*e,5650*e,4700*e,6800*e,5200*e].map(s=>s*(.97+n()*.06)),.045,.16,.11),i.send(.2)},shout(i,t,e){const n=i.filter("bandpass",1500,1.1,i.shaper(8,i.gain(.5)));so(i,t,.42,[175*e,205*e,150*e],jh,Zh,.5,{attack:.01,breath:.15,dest:n}),i.send(.25)},paper(i,t,e,n){ti(i,n,t,.32,.5,"highpass",3200*e,.7,.35,160),i.burst("bandpass",1500*e,5200*e,2,t+.1,.1,.35,.1)},caw(i,t,e){for(let n=0;n<2;n++){const s=t+n*.3,o=n===0?.2:.26,r=i.gain(0);Bn(r.gain,s,.9,.02,o*.7,o*.3),i.lfo(68,.45,r.gain,s,s+o+.05);const a=i.filter("bandpass",1400*e,4,r);a.frequency.setValueAtTime(1400*e,s),a.frequency.linearRampToValueAtTime(2300*e,s+o*.35),a.frequency.linearRampToValueAtTime(1100*e,s+o);const l=i.shaper(6,a),c=i.osc("sawtooth",540*e,s,s+o+.05,l);c.frequency.setValueAtTime(540*e,s),c.frequency.linearRampToValueAtTime(380*e,s+o),i.noise(s,s+o+.05,i.gain(.35,l))}i.send(.3)},strings(i,t,e,n){[55,61,64].forEach((s,o)=>{const{buf:r,rate:a}=i.g.pluckBuf(s,1),l=t+o*(.05+n()*.04),c=i.gain(0,i.filter("highpass",350,.7));c.gain.setValueAtTime(.5,l),c.gain.setTargetAtTime(0,l+.5,.18);const h=i.sample(r,l,l+1.3,a*e*1.03,c);h.playbackRate.setValueAtTime(a*e*1.03,l),h.playbackRate.exponentialRampToValueAtTime(a*e,l+.25)}),i.send(.55)},stamp(i,t,e){i.tone("sine",105*e,44,t,.24,1,.001),i.burst("lowpass",320,120,.8,t,.12,.8,.001),i.tone("sine",430*e,300*e,t,.05,.5,.001),i.burst("bandpass",900*e,700*e,5,t,.04,.8,.001),i.send(.2)},fuse(i,t,e,n){ti(i,n,t,.9,.4,"highpass",4500*e,.7,.55,240),ti(i,n,t,.9,.3,"bandpass",7e3*e,5,.2,120).frequency.linearRampToValueAtTime(5200*e,t+.9)},bell(i,t,e){i.bell(220*e,[.5,1,1.2,1.5,2,2.67,3,4],t,4.2,.32),i.burst("bandpass",1200,800,1.2,t,.03,.35,.001),i.send(.6)},crowd(i,t,e,n){const o=i.gain(0);Bn(o.gain,t,1,.5,1.1,.8);const r=[[640,3],[1150,3.5],[2500,4]].map(([l,c],h)=>i.filter("bandpass",l*e,c,i.gain(Yu[h]*1.6,o))),a=i.gain(.22,r);for(let l=0;l<12;l++){const c=(105+n()*170)*e,h=i.osc("sawtooth",c,t,t+1.9+.05,a);h.frequency.setValueAtTime(c,t),h.frequency.linearRampToValueAtTime(c*(.85+n()*.5),t+1.9*(.3+n()*.3)),h.frequency.linearRampToValueAtTime(c*(.8+n()*.4),t+1.9)}ti(i,n,t,1.9,.35,"bandpass",1300*e,.7,.7,14,o),i.send(.35)},voiceGrunt(i,t,e){so(i,t,.16,[135*e,92*e],$h,Kh,.55,{attack:.008,breath:.2})},voiceHurt(i,t,e){so(i,t,.3,[185*e,235*e,140*e],Zh,jh,.55,{attack:.01,breath:.15,vib:12})},voiceLaugh(i,t,e,n){for(let s=0;s<5;s++){const o=t+s*.15*(.95+n()*.1),r=(175-s*11)*e;i.burst("highpass",2500,2e3,.7,o,.03,.05,.01),so(i,o+.02,.1,[r*1.08,r*.9],Tr,$h,.5-s*.05,{attack:.012,breath:.2})}},voiceDeath(i,t,e){so(i,t,1.15,[205*e,180*e,68*e],Tr,Kh,.5,{attack:.03,breath:.3,vib:28}),i.burst("bandpass",1200,500,1,t+.7,.5,.08,.2),i.send(.4)}};class cp{constructor(t,e){this.g=t,this.dest=e}active=0;play(t,e={}){if(this.active>=rp)return;const n=Math.random,s=(e.pitch??1)*(.96+n()*.08),o=Math.max(0,e.gain??1)*(.85+n()*.15),r=new qu(this.g,this.dest,o,e.pan??0);this.active++;try{lp[t](r,this.g.ctx.currentTime+.004,s,n)}finally{r.done(()=>{this.active--})}}}const cr=2e4,Ar=i=>Number.isFinite(i)?Math.max(0,Math.min(1,i)):0;function Rr(i,t){const e=i;if(typeof e.cancelAndHoldAtTime=="function")e.cancelAndHoldAtTime(t);else{const n=i.value;i.cancelScheduledValues(t),i.setValueAtTime(n,t)}}function hp(i){const t=window,e=t.AudioContext??t.webkitAudioContext;if(!e)return null;const n=new e,s=n.createDynamicsCompressor();s.threshold.value=-9,s.knee.value=10,s.ratio.value=8,s.attack.value=.004,s.release.value=.22,s.connect(n.destination);const o=n.createGain();o.gain.value=i.master,o.connect(s);const r=n.createConvolver();r.buffer=Dd(n);const a=n.createGain();a.gain.value=.9,r.connect(a),a.connect(o);const l=n.createGain();l.gain.value=i.music*.8,l.connect(o);const c=n.createGain();c.gain.value=.34,l.connect(c),c.connect(r);const h=n.createGain();h.connect(l);const u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=cr,u.Q.value=.5,u.connect(h);const f=n.createBiquadFilter();f.type="lowpass",f.frequency.value=cr,f.Q.value=.5,f.connect(u);const d=n.createGain();d.gain.value=i.sfx,d.connect(o);const g=n.createGain();g.gain.value=.14,d.connect(g),g.connect(r);const v=n.createGain();v.gain.value=i.sfx,v.connect(r);let m=null;typeof n.createConstantSource=="function"&&(m=n.createConstantSource(),m.offset.value=0,m.start());const p=new Map,M=Xu(11868759),_={ctx:n,noise:Id(n),reverb:v,pluckBuf(y,R){const C=y*16+Math.round(R*10);let U=p.get(C);return U||(U=Ud(n,440*Math.pow(2,(y-69)/12),R,M),p.set(C,U)),U}};return{ctx:n,master:o,musicVol:l,sfxVol:d,sfxWet:v,duckGain:h,duckLp:f,slowLp:u,bend:m,music:new op(_,f,m),sfx:new cp(_,d)}}function up(){let i=null,t=!1;const e={master:.9,music:.7,sfx:.9};let n="none",s=1;const o=r=>{const a=r.ctx.currentTime,l=Math.max(.15,Math.min(2,s));r.music.setScale(l),Rr(r.slowLp.frequency,a),r.slowLp.frequency.setTargetAtTime(l>=1?cr:450+9e3*l*l,a,.09),r.bend&&(Rr(r.bend.offset,a),r.bend.offset.setTargetAtTime(600*Math.log2(l),a,.12))};return{unlock(){if(!t){if(!i){try{i=hp(e)}catch{i=null}if(!i){t=!0;return}o(i),i.music.play(n)}i.ctx.state!=="running"&&i.ctx.resume().catch(()=>{})}},setVolumes(r){if(e.master=Ar(r.master),e.music=Ar(r.music),e.sfx=Ar(r.sfx),!i)return;const a=i.ctx.currentTime;i.master.gain.setTargetAtTime(e.master,a,.03),i.musicVol.gain.setTargetAtTime(e.music*.8,a,.03),i.sfxVol.gain.setTargetAtTime(e.sfx,a,.03),i.sfxWet.gain.setTargetAtTime(e.sfx,a,.03)},music(r){n=r,i?.music.play(r)},duck(r,a){if(!i)return;const l=Ar(r),c=Math.max(.05,a),h=i.ctx.currentTime;Rr(i.duckGain.gain,h),i.duckGain.gain.setTargetAtTime(1-l,h,.03),i.duckGain.gain.setTargetAtTime(1,h+c,.25),Rr(i.duckLp.frequency,h),i.duckLp.frequency.setTargetAtTime(cr*Math.pow(.03,l),h,.04),i.duckLp.frequency.setTargetAtTime(cr,h+c,.3)},timeScale(r){s=Number.isFinite(r)&&r>0?r:1,i&&o(i)},sfx(r,a){!i||i.ctx.state!=="running"||i.sfx.play(r,a)}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const th="170",fp=0,Qh=1,dp=2,$u=1,ju=2,Bi=3,Ss=0,wn=1,We=2,Ai=0,Wi=1,Zn=2,t0=3,e0=4,pp=5,Os=100,mp=101,gp=102,vp=103,xp=104,_p=200,yp=201,bp=202,Mp=203,ic=204,sc=205,Sp=206,wp=207,Ep=208,Tp=209,Ap=210,Rp=211,Cp=212,Pp=213,Lp=214,oc=0,rc=1,ac=2,Po=3,lc=4,cc=5,hc=6,uc=7,Ku=0,Ip=1,Dp=2,bs=0,Zu=1,Ju=2,Qu=3,eh=4,Up=5,tf=6,ef=7,nf=300,Lo=301,Io=302,fc=303,dc=304,za=306,Ea=1e3,Ln=1001,pc=1002,En=1003,Np=1004,Cr=1005,Mi=1006,el=1007,Vs=1008,Pi=1009,sf=1010,of=1011,pr=1012,nh=1013,Ys=1014,Si=1015,Ri=1016,ih=1017,sh=1018,Do=1020,rf=35902,af=1021,lf=1022,ai=1023,cf=1024,hf=1025,Ro=1026,Uo=1027,oh=1028,rh=1029,uf=1030,ah=1031,lh=1033,ma=33776,ga=33777,va=33778,xa=33779,mc=35840,gc=35841,vc=35842,xc=35843,_c=36196,yc=37492,bc=37496,Mc=37808,Sc=37809,wc=37810,Ec=37811,Tc=37812,Ac=37813,Rc=37814,Cc=37815,Pc=37816,Lc=37817,Ic=37818,Dc=37819,Uc=37820,Nc=37821,_a=36492,kc=36494,Fc=36495,ff=36283,Oc=36284,zc=36285,Bc=36286,kp=3200,df=3201,pf=0,Fp=1,xs="",yn="srgb",Bo="srgb-linear",Ba="linear",Te="srgb",oo=7680,n0=519,Op=512,zp=513,Bp=514,mf=515,Vp=516,Hp=517,Gp=518,Wp=519,i0=35044,s0=35048,o0="300 es",Hi=2e3,Ta=2001;class Vo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nl=Math.PI/180,Aa=180/Math.PI;function Ho(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function hn(i,t,e){return Math.max(t,Math.min(e,i))}function Xp(i,t){return(i%t+t)%t}function il(i,t,e){return(1-e)*i+e*t}function $o(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,n,s,o,r,a,l,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],_=s[4],y=s[7],R=s[2],C=s[5],U=s[8];return o[0]=r*v+a*M+l*R,o[3]=r*m+a*_+l*C,o[6]=r*p+a*y+l*U,o[1]=c*v+h*M+u*R,o[4]=c*m+h*_+u*C,o[7]=c*p+h*y+u*U,o[2]=f*v+d*M+g*R,o[5]=f*m+d*_+g*C,o[8]=f*p+d*y+g*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,f=a*l-h*o,d=c*o-r*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*r)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sl.makeScale(t,e)),this}rotate(t){return this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sl=new re;function gf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qp(){const i=Ra("canvas");return i.style.display="block",i}const r0={};function rr(i){i in r0||(r0[i]=!0,console.warn(i))}function Yp(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function $p(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const pe={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Te&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Te&&(i.r=Co(i.r),i.g=Co(i.g),i.b=Co(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xs?Ba:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const a0=[.64,.33,.3,.6,.15,.06],l0=[.2126,.7152,.0722],c0=[.3127,.329],h0=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),u0=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[Bo]:{primaries:a0,whitePoint:c0,transfer:Ba,toXYZ:h0,fromXYZ:u0,luminanceCoefficients:l0,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:a0,whitePoint:c0,transfer:Te,toXYZ:h0,fromXYZ:u0,luminanceCoefficients:l0,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}});let ro;class Kp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ro===void 0&&(ro=Ra("canvas")),ro.width=t.width,ro.height=t.height;const n=ro.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ro}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ra("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Xi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zp=0;class vf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Ho(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ol(s[r].image)):o.push(ol(s[r]))}else o=ol(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jp=0;class fn extends Vo{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,n=Ln,s=Ln,o=Mi,r=Vs,a=ai,l=Pi,c=fn.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Ho(),this.name="",this.source=new vf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ea:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ea:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=nf;fn.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,n=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(d+1)/2,R=(p+1)/2,C=(h+f)/4,U=(u+v)/4,k=(g+m)/4;return _>y&&_>R?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=C/n,o=U/n):y>R?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=C/s,o=k/s):R<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(R),n=U/o,s=k/o),this.set(n,s,o,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qp extends Vo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new vf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends Qp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class xf extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class tm extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=o[r+0],d=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-a;const p=l*f+c*d+h*g+u*v,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const R=Math.sqrt(_),C=Math.atan2(R,p*M);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}const y=a*M;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=o[r],f=o[r+1],d=o[r+2],g=o[r+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(o/2),f=l(n/2),d=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(o-c)*d,this._z=(r-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(o-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-s)/d,this._x=(o+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(f0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(f0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rl=new A,f0=new ji;class Zs{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ei):ei.fromBufferAttribute(o,r),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jo),Lr.subVectors(this.max,jo),ao.subVectors(t.a,jo),lo.subVectors(t.b,jo),co.subVectors(t.c,jo),Ji.subVectors(lo,ao),Qi.subVectors(co,lo),Ts.subVectors(ao,co);let e=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-Ts.z,Ts.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,Ts.z,0,-Ts.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-Ts.y,Ts.x,0];return!al(e,ao,lo,co,Lr)||(e=[1,0,0,0,1,0,0,0,1],!al(e,ao,lo,co,Lr))?!1:(Ir.crossVectors(Ji,Qi),e=[Ir.x,Ir.y,Ir.z],al(e,ao,lo,co,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Di=[new A,new A,new A,new A,new A,new A,new A,new A],ei=new A,Pr=new Zs,ao=new A,lo=new A,co=new A,Ji=new A,Qi=new A,Ts=new A,jo=new A,Lr=new A,Ir=new A,As=new A;function al(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){As.fromArray(i,o);const a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const em=new Zs,Ko=new A,ll=new A;class Js{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):em.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ko.subVectors(t,this.center);const e=Ko.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ko,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ko.copy(t.center).add(ll)),this.expandByPoint(Ko.copy(t.center).sub(ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ui=new A,cl=new A,Dr=new A,ts=new A,hl=new A,Ur=new A,ul=new A;class ch{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cl.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(cl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Dr),a=ts.dot(this.direction),l=-ts.dot(Dr),c=ts.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*l-a,f=r*a-l,g=o*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+c}else f=o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f=-o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-r*o+a)),f=u>0?-o:Math.min(Math.max(-o,-l),o),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-o,-l),o),d=f*(f+2*l)+c):(u=Math.max(0,-(r*o+a)),f=u>0?o:Math.min(Math.max(-o,-l),o),d=-u*u+f*(f+2*l)+c);else f=r>0?-o:o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cl).addScaledVector(Dr,f),d}intersectSphere(t,e){Ui.subVectors(t.center,this.origin);const n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,o){hl.subVectors(e,t),Ur.subVectors(n,t),ul.crossVectors(hl,Ur);let r=this.direction.dot(ul),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ts.subVectors(this.origin,t);const l=a*this.direction.dot(Ur.crossVectors(ts,Ur));if(l<0)return null;const c=a*this.direction.dot(hl.cross(ts));if(c<0||l+c>r)return null;const h=-a*ts.dot(ul);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,o,r,a,l,c,h,u,f,d,g,v,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,u,f,d,g,v,m)}set(t,e,n,s,o,r,a,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ho.setFromMatrixColumn(t,0).length(),o=1/ho.setFromMatrixColumn(t,1).length(),r=1/ho.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=r*h,d=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-r*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*h,e[9]=v-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*l,d=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nm,t,im)}lookAt(t,e,n){const s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),es.crossVectors(n,Nn),es.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),es.crossVectors(n,Nn)),es.normalize(),Nr.crossVectors(Nn,es),s[0]=es.x,s[4]=Nr.x,s[8]=Nn.x,s[1]=es.y,s[5]=Nr.y,s[9]=Nn.y,s[2]=es.z,s[6]=Nr.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],_=n[7],y=n[11],R=n[15],C=s[0],U=s[4],k=s[8],w=s[12],S=s[1],I=s[5],Y=s[9],q=s[13],nt=s[2],at=s[6],tt=s[10],ft=s[14],J=s[3],Et=s[7],Pt=s[11],yt=s[15];return o[0]=r*C+a*S+l*nt+c*J,o[4]=r*U+a*I+l*at+c*Et,o[8]=r*k+a*Y+l*tt+c*Pt,o[12]=r*w+a*q+l*ft+c*yt,o[1]=h*C+u*S+f*nt+d*J,o[5]=h*U+u*I+f*at+d*Et,o[9]=h*k+u*Y+f*tt+d*Pt,o[13]=h*w+u*q+f*ft+d*yt,o[2]=g*C+v*S+m*nt+p*J,o[6]=g*U+v*I+m*at+p*Et,o[10]=g*k+v*Y+m*tt+p*Pt,o[14]=g*w+v*q+m*ft+p*yt,o[3]=M*C+_*S+y*nt+R*J,o[7]=M*U+_*I+y*at+R*Et,o[11]=M*k+_*Y+y*tt+R*Pt,o[15]=M*w+_*q+y*ft+R*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*l*u-s*c*u-o*a*f+n*c*f+s*a*d-n*l*d)+v*(+e*l*d-e*c*f+o*r*f-s*r*d+s*c*h-o*l*h)+m*(+e*c*u-e*a*d-o*r*u+n*r*d+o*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*r*u-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+r*m*d+h*l*p-r*f*p,y=h*v*c-g*u*c+g*a*d-r*v*d-h*a*p+r*u*p,R=g*u*l-h*v*l-g*a*f+r*v*f+h*a*m-r*u*m,C=e*M+n*_+s*y+o*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/C;return t[0]=M*U,t[1]=(v*f*o-u*m*o-v*s*d+n*m*d+u*s*p-n*f*p)*U,t[2]=(a*m*o-v*l*o+v*s*c-n*m*c-a*s*p+n*l*p)*U,t[3]=(u*l*o-a*f*o-u*s*c+n*f*c+a*s*d-n*l*d)*U,t[4]=_*U,t[5]=(h*m*o-g*f*o+g*s*d-e*m*d-h*s*p+e*f*p)*U,t[6]=(g*l*o-r*m*o-g*s*c+e*m*c+r*s*p-e*l*p)*U,t[7]=(r*f*o-h*l*o+h*s*c-e*f*c-r*s*d+e*l*d)*U,t[8]=y*U,t[9]=(g*u*o-h*v*o-g*n*d+e*v*d+h*n*p-e*u*p)*U,t[10]=(r*v*o-g*a*o+g*n*c-e*v*c-r*n*p+e*a*p)*U,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*d-e*a*d)*U,t[12]=R*U,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*U,t[14]=(g*a*s-r*v*s-g*n*l+e*v*l+r*n*m-e*a*m)*U,t[15]=(r*u*s-h*a*s+h*n*l-e*u*l-r*n*f+e*a*f)*U,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,f=o*c,d=o*h,g=o*u,v=r*h,m=r*u,p=a*u,M=l*c,_=l*h,y=l*u,R=n.x,C=n.y,U=n.z;return s[0]=(1-(v+p))*R,s[1]=(d+y)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(f+p))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+_)*U,s[9]=(m-M)*U,s[10]=(1-(f+v))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=ho.set(s[0],s[1],s[2]).length();const r=ho.set(s[4],s[5],s[6]).length(),a=ho.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);const c=1/o,h=1/r,u=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Hi){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===Hi)d=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Ta)d=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Hi){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(r-o),f=(e+t)*c,d=(n+s)*h;let g,v;if(a===Hi)g=(r+o)*u,v=-2*u;else if(a===Ta)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ho=new A,ni=new ce,nm=new A(0,0,0),im=new A(1,1,1),es=new A,Nr=new A,Nn=new A,d0=new ce,p0=new ji;class Wn{constructor(t=0,e=0,n=0,s=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(hn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-hn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return d0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(d0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return p0.setFromEuler(this),this.setFromQuaternion(p0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class _f{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let sm=0;const m0=new A,uo=new ji,Ni=new ce,kr=new A,Zo=new A,om=new A,rm=new ji,g0=new A(1,0,0),v0=new A(0,1,0),x0=new A(0,0,1),_0={type:"added"},am={type:"removed"},fo={type:"childadded",child:null},fl={type:"childremoved",child:null};class Ve extends Vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new A,e=new Wn,n=new ji,s=new A(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new re}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _f,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return uo.setFromAxisAngle(t,e),this.quaternion.multiply(uo),this}rotateOnWorldAxis(t,e){return uo.setFromAxisAngle(t,e),this.quaternion.premultiply(uo),this}rotateX(t){return this.rotateOnAxis(g0,t)}rotateY(t){return this.rotateOnAxis(v0,t)}rotateZ(t){return this.rotateOnAxis(x0,t)}translateOnAxis(t,e){return m0.copy(t).applyQuaternion(this.quaternion),this.position.add(m0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(g0,t)}translateY(t){return this.translateOnAxis(v0,t)}translateZ(t){return this.translateOnAxis(x0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Zo,kr,this.up):Ni.lookAt(kr,Zo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),uo.setFromRotationMatrix(Ni),this.quaternion.premultiply(uo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_0),fo.child=t,this.dispatchEvent(fo),fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(am),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_0),fo.child=t,this.dispatchEvent(fo),fo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ve.DEFAULT_UP=new A(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ii=new A,ki=new A,dl=new A,Fi=new A,po=new A,mo=new A,y0=new A,pl=new A,ml=new A,gl=new A,vl=new Re,xl=new Re,_l=new Re;class ri{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){ii.subVectors(s,e),ki.subVectors(n,e),dl.subVectors(t,e);const r=ii.dot(ii),a=ii.dot(ki),l=ii.dot(dl),c=ki.dot(ki),h=ki.dot(dl),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(r*h-a*l)*f;return o.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Fi.x),l.addScaledVector(r,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return vl.setScalar(0),xl.setScalar(0),_l.setScalar(0),vl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(vl,o.x),r.addScaledVector(xl,o.y),r.addScaledVector(_l,o.z),r}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),ki.subVectors(t,e),ii.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ii.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ri.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ri.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;po.subVectors(s,n),mo.subVectors(o,n),pl.subVectors(t,n);const l=po.dot(pl),c=mo.dot(pl);if(l<=0&&c<=0)return e.copy(n);ml.subVectors(t,s);const h=po.dot(ml),u=mo.dot(ml);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(po,r);gl.subVectors(t,o);const d=po.dot(gl),g=mo.dot(gl);if(g>=0&&d<=g)return e.copy(o);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(mo,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return y0.subVectors(o,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(y0,a);const p=1/(m+v+f);return r=v*p,a=f*p,e.copy(n).addScaledVector(po,r).addScaledVector(mo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function yl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Xp(t,1),e=hn(e,0,1),n=hn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=yl(r,o,t+1/3),this.g=yl(r,o,t),this.b=yl(r,o,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=yn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){const n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Co(t.r),this.g=Co(t.g),this.b=Co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return pe.fromWorkingColorSpace(pn.copy(this),t),Math.round(hn(pn.r*255,0,255))*65536+Math.round(hn(pn.g*255,0,255))*256+Math.round(hn(pn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,o=pn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=yn){pe.fromWorkingColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Fr);const n=il(ns.h,Fr.h,e),s=il(ns.s,Fr.s,e),o=il(ns.l,Fr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Dt;Dt.NAMES=yf;let lm=0;class Qs extends Vo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ho(),this.name="",this.blending=Wi,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Ss&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==n0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ye extends Qs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new A,Or=new ut;class Xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=i0,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$o(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$o(e,this.array)),e}setX(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$o(e,this.array)),e}setY(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$o(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$o(e,this.array)),e}setW(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array),o=Rn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==i0&&(t.usage=this.usage),t}}class bf extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Mf extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cm=0;const qn=new ce,bl=new Ve,go=new A,kn=new Zs,Jo=new Zs,an=new A;class Ee extends Vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gf(t)?Mf:bf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new re().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];kn.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(kn.min,Jo.min),kn.expandByPoint(an),an.addVectors(kn.max,Jo.max),kn.expandByPoint(an)):(kn.expandByPoint(Jo.min),kn.expandByPoint(Jo.max))}kn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)an.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(an));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(go.fromBufferAttribute(t,c),an.add(go)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let k=0;k<n.count;k++)a[k]=new A,l[k]=new A;const c=new A,h=new A,u=new A,f=new ut,d=new ut,g=new ut,v=new A,m=new A;function p(k,w,S){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),f.fromBufferAttribute(o,k),d.fromBufferAttribute(o,w),g.fromBufferAttribute(o,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[k].add(v),a[w].add(v),a[S].add(v),l[k].add(m),l[w].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let k=0,w=M.length;k<w;++k){const S=M[k],I=S.start,Y=S.count;for(let q=I,nt=I+Y;q<nt;q+=3)p(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const _=new A,y=new A,R=new A,C=new A;function U(k){R.fromBufferAttribute(s,k),C.copy(R);const w=a[k];_.copy(w),_.sub(R.multiplyScalar(R.dot(w))).normalize(),y.crossVectors(C,w);const I=y.dot(l[k])<0?-1:1;r.setXYZW(k,_.x,_.y,_.z,I)}for(let k=0,w=M.length;k<w;++k){const S=M[k],I=S.start,Y=S.count;for(let q=I,nt=I+Y;q<nt;q+=3)U(t.getX(q+0)),U(t.getX(q+1)),U(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new A,o=new A,r=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const b0=new ce,Rs=new ch,zr=new Js,M0=new A,Br=new A,Vr=new A,Hr=new A,Ml=new A,Gr=new A,S0=new A,Wr=new A;class Ut extends Ve{constructor(t=new Ee,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Gr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(Ml.fromBufferAttribute(u,t),r?Gr.addScaledVector(Ml,h):Gr.addScaledVector(Ml.sub(e),h))}e.add(Gr)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(o),Rs.copy(t.ray).recast(t.near),!(zr.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(zr,M0)===null||Rs.origin.distanceToSquared(M0)>(t.far-t.near)**2))&&(b0.copy(o).invert(),Rs.copy(t.ray).applyMatrix4(b0),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,R=_;y<R;y+=3){const C=a.getX(y),U=a.getX(y+1),k=a.getX(y+2);s=Xr(this,p,t,n,c,h,u,C,U,k),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=Xr(this,r,t,n,c,h,u,M,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,R=_;y<R;y+=3){const C=y,U=y+1,k=y+2;s=Xr(this,p,t,n,c,h,u,C,U,k),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,_=m+1,y=m+2;s=Xr(this,r,t,n,c,h,u,M,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function hm(i,t,e,n,s,o,r,a){let l;if(t.side===wn?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===Ss,a),l===null)return null;Wr.copy(a),Wr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wr);return c<e.near||c>e.far?null:{distance:c,point:Wr.clone(),object:i}}function Xr(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,Br),i.getVertexPosition(l,Vr),i.getVertexPosition(c,Hr);const h=hm(i,t,e,n,Br,Vr,Hr,S0);if(h){const u=new A;ri.getBarycoord(S0,Br,Vr,Hr,u),s&&(h.uv=ri.getInterpolatedAttribute(s,a,l,c,u,new ut)),o&&(h.uv1=ri.getInterpolatedAttribute(o,a,l,c,u,new ut)),r&&(h.normal=ri.getInterpolatedAttribute(r,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new A,materialIndex:0};ri.getNormal(Br,Vr,Hr,f.normal),h.face=f,h.barycoord=u}return h}class de extends Ee{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(v,m,p,M,_,y,R,C,U,k,w){const S=y/U,I=R/k,Y=y/2,q=R/2,nt=C/2,at=U+1,tt=k+1;let ft=0,J=0;const Et=new A;for(let Pt=0;Pt<tt;Pt++){const yt=Pt*I-q;for(let zt=0;zt<at;zt++){const Zt=zt*S-Y;Et[v]=Zt*M,Et[m]=yt*_,Et[p]=nt,c.push(Et.x,Et.y,Et.z),Et[v]=0,Et[m]=0,Et[p]=C>0?1:-1,h.push(Et.x,Et.y,Et.z),u.push(zt/U),u.push(1-Pt/k),ft+=1}}for(let Pt=0;Pt<k;Pt++)for(let yt=0;yt<U;yt++){const zt=f+yt+at*Pt,Zt=f+yt+at*(Pt+1),rt=f+(yt+1)+at*(Pt+1),_t=f+(yt+1)+at*Pt;l.push(zt,Zt,_t),l.push(Zt,rt,_t),J+=6}a.addGroup(d,J,w),d+=J,f+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function No(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function _n(i){const t={};for(let e=0;e<i.length;e++){const n=No(i[e]);for(const s in n)t[s]=n[s]}return t}function um(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const ko={clone:No,merge:_n};var fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends Qs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=No(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wf extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const is=new A,w0=new ut,E0=new ut;class bn extends wf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,w0,E0),e.subVectors(E0,w0)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(nl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const vo=-90,xo=1;class pm extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(vo,xo,t,e);s.layers=this.layers,this.add(s);const o=new bn(vo,xo,t,e);o.layers=this.layers,this.add(o);const r=new bn(vo,xo,t,e);r.layers=this.layers,this.add(r);const a=new bn(vo,xo,t,e);a.layers=this.layers,this.add(a);const l=new bn(vo,xo,t,e);l.layers=this.layers,this.add(l);const c=new bn(vo,xo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ef extends fn{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Lo,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class mm extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ef(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new de(5,5,5),o=new sn({name:"CubemapFromEquirect",uniforms:No(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Ai});o.uniforms.tEquirect.value=e;const r=new Ut(s,o),a=e.minFilter;return e.minFilter===Vs&&(e.minFilter=Mi),new pm(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Sl=new A,gm=new A,vm=new re;class ks{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Sl.subVectors(n,e).cross(gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vm.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cs=new Js,qr=new A;class hh{constructor(t=new ks,e=new ks,n=new ks,s=new ks,o=new ks,r=new ks){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],M=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-o,f-c,m-d,y-p).normalize(),n[1].setComponents(l+o,f+c,m+d,y+p).normalize(),n[2].setComponents(l+r,f+h,m+g,y+M).normalize(),n[3].setComponents(l-r,f-h,m-g,y-M).normalize(),n[4].setComponents(l-a,f-u,m-v,y-_).normalize(),e===Hi)n[5].setComponents(l+a,f+u,m+v,y+_).normalize();else if(e===Ta)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Tf(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function xm(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class Ae extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*f-r;for(let _=0;_<c;_++){const y=_*u-o;g.push(y,-M,0),v.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const _=M+c*p,y=M+c*(p+1),R=M+1+c*(p+1),C=M+1+c*p;d.push(_,y,C),d.push(y,R,C)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.width,t.height,t.widthSegments,t.heightSegments)}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,Tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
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
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,Gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r1=`#ifdef USE_GRADIENTMAP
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
}`,a1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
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
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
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
#endif`,v1=`struct PhysicalMaterial {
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
}`,x1=`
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
#endif`,_1=`#if defined( RE_IndirectDiffuse )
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,C1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V1=`#ifdef USE_NORMALMAP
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
#endif`,H1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_g=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,Xg=`#define TOON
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
}`,qg=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:_m,alphahash_pars_fragment:ym,alphamap_fragment:bm,alphamap_pars_fragment:Mm,alphatest_fragment:Sm,alphatest_pars_fragment:wm,aomap_fragment:Em,aomap_pars_fragment:Tm,batching_pars_vertex:Am,batching_vertex:Rm,begin_vertex:Cm,beginnormal_vertex:Pm,bsdfs:Lm,iridescence_fragment:Im,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:zm,color_pars_vertex:Bm,color_vertex:Vm,common:Hm,cube_uv_reflection_fragment:Gm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Xm,displacementmap_vertex:qm,emissivemap_fragment:Ym,emissivemap_pars_fragment:$m,colorspace_fragment:jm,colorspace_pars_fragment:Km,envmap_fragment:Zm,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Qm,envmap_pars_vertex:t1,envmap_physical_pars_fragment:u1,envmap_vertex:e1,fog_vertex:n1,fog_pars_vertex:i1,fog_fragment:s1,fog_pars_fragment:o1,gradientmap_pars_fragment:r1,lightmap_pars_fragment:a1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:c1,lights_pars_begin:h1,lights_toon_fragment:f1,lights_toon_pars_fragment:d1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:v1,lights_fragment_begin:x1,lights_fragment_maps:_1,lights_fragment_end:y1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:S1,logdepthbuf_vertex:w1,map_fragment:E1,map_pars_fragment:T1,map_particle_fragment:A1,map_particle_pars_fragment:R1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:P1,morphinstance_vertex:L1,morphcolor_vertex:I1,morphnormal_vertex:D1,morphtarget_pars_vertex:U1,morphtarget_vertex:N1,normal_fragment_begin:k1,normal_fragment_maps:F1,normal_pars_fragment:O1,normal_pars_vertex:z1,normal_vertex:B1,normalmap_pars_fragment:V1,clearcoat_normal_fragment_begin:H1,clearcoat_normal_fragment_maps:G1,clearcoat_pars_fragment:W1,iridescence_pars_fragment:X1,opaque_fragment:q1,packing:Y1,premultiplied_alpha_fragment:$1,project_vertex:j1,dithering_fragment:K1,dithering_pars_fragment:Z1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:Q1,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:og,skinning_vertex:rg,skinnormal_vertex:ag,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:fg,transmission_pars_fragment:dg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:vg,background_vert:xg,background_frag:_g,backgroundCube_vert:yg,backgroundCube_frag:bg,cube_vert:Mg,cube_frag:Sg,depth_vert:wg,depth_frag:Eg,distanceRGBA_vert:Tg,distanceRGBA_frag:Ag,equirect_vert:Rg,equirect_frag:Cg,linedashed_vert:Pg,linedashed_frag:Lg,meshbasic_vert:Ig,meshbasic_frag:Dg,meshlambert_vert:Ug,meshlambert_frag:Ng,meshmatcap_vert:kg,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:zg,meshphong_vert:Bg,meshphong_frag:Vg,meshphysical_vert:Hg,meshphysical_frag:Gg,meshtoon_vert:Wg,meshtoon_frag:Xg,points_vert:qg,points_frag:Yg,shadow_vert:$g,shadow_frag:jg,sprite_vert:Kg,sprite_frag:Zg},It={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},yi={basic:{uniforms:_n([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:_n([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:_n([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:_n([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:_n([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Dt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:_n([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:_n([It.points,It.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:_n([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:_n([It.common,It.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:_n([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:_n([It.sprite,It.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:_n([It.common,It.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:_n([It.lights,It.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};yi.physical={uniforms:_n([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const Yr={r:0,b:0,g:0},Ps=new Wn,Jg=new ce;function Qg(i,t,e,n,s,o,r){const a=new Dt(0);let l=o===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const y=g(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),_=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===za)?(h===void 0&&(h=new Ut(new de(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:No(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ps.copy(_.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(Ps)),h.material.toneMapped=pe.getTransfer(y.colorSpace)!==Te,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ut(new Ae(2,2),new sn({name:"BackgroundMaterial",uniforms:No(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=pe.getTransfer(y.colorSpace)!==Te,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Yr,Sf(i)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m}}function tv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(S,I,Y,q,nt){let at=!1;const tt=u(q,Y,I);o!==tt&&(o=tt,c(o.object)),at=d(S,q,Y,nt),at&&g(S,q,Y,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(at||r)&&(r=!1,y(S,I,Y,q),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,Y){const q=Y.wireframe===!0;let nt=n[S.id];nt===void 0&&(nt={},n[S.id]=nt);let at=nt[I.id];at===void 0&&(at={},nt[I.id]=at);let tt=at[q];return tt===void 0&&(tt=f(l()),at[q]=tt),tt}function f(S){const I=[],Y=[],q=[];for(let nt=0;nt<e;nt++)I[nt]=0,Y[nt]=0,q[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Y,attributeDivisors:q,object:S,attributes:{},index:null}}function d(S,I,Y,q){const nt=o.attributes,at=I.attributes;let tt=0;const ft=Y.getAttributes();for(const J in ft)if(ft[J].location>=0){const Pt=nt[J];let yt=at[J];if(yt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor)),Pt===void 0||Pt.attribute!==yt||yt&&Pt.data!==yt.data)return!0;tt++}return o.attributesNum!==tt||o.index!==q}function g(S,I,Y,q){const nt={},at=I.attributes;let tt=0;const ft=Y.getAttributes();for(const J in ft)if(ft[J].location>=0){let Pt=at[J];Pt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(Pt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(Pt=S.instanceColor));const yt={};yt.attribute=Pt,Pt&&Pt.data&&(yt.data=Pt.data),nt[J]=yt,tt++}o.attributes=nt,o.attributesNum=tt,o.index=q}function v(){const S=o.newAttributes;for(let I=0,Y=S.length;I<Y;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){const Y=o.newAttributes,q=o.enabledAttributes,nt=o.attributeDivisors;Y[S]=1,q[S]===0&&(i.enableVertexAttribArray(S),q[S]=1),nt[S]!==I&&(i.vertexAttribDivisor(S,I),nt[S]=I)}function M(){const S=o.newAttributes,I=o.enabledAttributes;for(let Y=0,q=I.length;Y<q;Y++)I[Y]!==S[Y]&&(i.disableVertexAttribArray(Y),I[Y]=0)}function _(S,I,Y,q,nt,at,tt){tt===!0?i.vertexAttribIPointer(S,I,Y,nt,at):i.vertexAttribPointer(S,I,Y,q,nt,at)}function y(S,I,Y,q){v();const nt=q.attributes,at=Y.getAttributes(),tt=I.defaultAttributeValues;for(const ft in at){const J=at[ft];if(J.location>=0){let Et=nt[ft];if(Et===void 0&&(ft==="instanceMatrix"&&S.instanceMatrix&&(Et=S.instanceMatrix),ft==="instanceColor"&&S.instanceColor&&(Et=S.instanceColor)),Et!==void 0){const Pt=Et.normalized,yt=Et.itemSize,zt=t.get(Et);if(zt===void 0)continue;const Zt=zt.buffer,rt=zt.type,_t=zt.bytesPerElement,Rt=rt===i.INT||rt===i.UNSIGNED_INT||Et.gpuType===nh;if(Et.isInterleavedBufferAttribute){const St=Et.data,Vt=St.stride,jt=Et.offset;if(St.isInstancedInterleavedBuffer){for(let Wt=0;Wt<J.locationSize;Wt++)p(J.location+Wt,St.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Wt=0;Wt<J.locationSize;Wt++)m(J.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Wt=0;Wt<J.locationSize;Wt++)_(J.location+Wt,yt/J.locationSize,rt,Pt,Vt*_t,(jt+yt/J.locationSize*Wt)*_t,Rt)}else{if(Et.isInstancedBufferAttribute){for(let St=0;St<J.locationSize;St++)p(J.location+St,Et.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let St=0;St<J.locationSize;St++)m(J.location+St);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let St=0;St<J.locationSize;St++)_(J.location+St,yt/J.locationSize,rt,Pt,yt*_t,yt/J.locationSize*St*_t,Rt)}}else if(tt!==void 0){const Pt=tt[ft];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(J.location,Pt);break;case 3:i.vertexAttrib3fv(J.location,Pt);break;case 4:i.vertexAttrib4fv(J.location,Pt);break;default:i.vertexAttrib1fv(J.location,Pt)}}}}M()}function R(){k();for(const S in n){const I=n[S];for(const Y in I){const q=I[Y];for(const nt in q)h(q[nt].object),delete q[nt];delete I[Y]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;const I=n[S.id];for(const Y in I){const q=I[Y];for(const nt in q)h(q[nt].object),delete q[nt];delete I[Y]}delete n[S.id]}function U(S){for(const I in n){const Y=n[I];if(Y[S.id]===void 0)continue;const q=Y[S.id];for(const nt in q)h(q[nt].object),delete q[nt];delete Y[S.id]}}function k(){w(),r=!0,o!==s&&(o=s,c(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function ev(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nv(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(U){return!(U!==ai&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){const k=U===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Pi&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Si&&!k)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:R,maxSamples:C}}function iv(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new ks,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{const M=o?0:n,_=M*4;let y=p.clippingState||null;l.value=y,y=h(g,f,_,d);for(let R=0;R!==_;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==v;++_,y+=4)r.copy(u[_]).applyMatrix4(M,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function sv(i){let t=new WeakMap;function e(r,a){return a===fc?r.mapping=Lo:a===dc&&(r.mapping=Io),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===fc||a===dc)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new mm(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class uh extends wf{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const wo=4,T0=[.125,.215,.35,.446,.526,.582],zs=20,wl=new uh,A0=new Dt;let El=null,Tl=0,Al=0,Rl=!1;const Fs=(1+Math.sqrt(5))/2,_o=1/Fs,R0=[new A(-Fs,_o,0),new A(Fs,_o,0),new A(-_o,0,Fs),new A(_o,0,Fs),new A(0,Fs,-_o),new A(0,Fs,_o),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class C0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(El,Tl,Al),this._renderer.xr.enabled=Rl,t.scissorTest=!1,$r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Lo||t.mapping===Io?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Ri,format:ai,colorSpace:Bo,depthBuffer:!1},s=P0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P0(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ov(o)),this._blurMaterial=rv(o,t,e)}return s}_compileMaterial(t){const e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,wl)}_sceneToCubeUV(t,e,n,s){const a=new bn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(A0),h.toneMapping=bs,h.autoClear=!1;const d=new ye({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new Ut(new de,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(A0),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const _=this._cubeSize;$r(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Lo||t.mapping===Io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=L0());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Ut(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;$r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,wl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=R0[(s-o-1)%R0.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ut(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*zs-1),v=o/g,m=isFinite(o)?1+Math.floor(h*v):zs;m>zs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zs}`);const p=[];let M=0;for(let U=0;U<zs;++U){const k=U/v,w=Math.exp(-k*k/2);p.push(w),U===0?M+=w:U<m&&(M+=2*w)}for(let U=0;U<p.length;U++)p[U]=p[U]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;const y=this._sizeLods[s],R=3*y*(s>_-wo?s-_+wo:0),C=4*(this._cubeSize-y);$r(e,R,C,3*y,2*y),l.setRenderTarget(e),l.render(u,wl)}}function ov(i){const t=[],e=[],n=[];let s=i;const o=i-wo+1+T0.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-wo?l=T0[r-i+wo-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let C=0;C<d;C++){const U=C%3*2/3-1,k=C>2?0:-1,w=[U,k,0,U+2/3,k,0,U+2/3,k+1,0,U,k,0,U+2/3,k+1,0,U,k+1,0];M.set(w,v*g*C),_.set(f,m*g*C);const S=[C,C,C,C,C,C];y.set(S,p*g*C)}const R=new Ee;R.setAttribute("position",new Xe(M,v)),R.setAttribute("uv",new Xe(_,m)),R.setAttribute("faceIndex",new Xe(y,p)),t.push(R),s>wo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function P0(i,t,e){const n=new Gn(i,t,e);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rv(i,t,e){const n=new Float32Array(zs),s=new A(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function L0(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function I0(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function fh(){return`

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
	`}function av(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===fc||l===dc,h=l===Lo||l===Io;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new C0(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new C0(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function lv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cv(i,t,e,n){const s={},o=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",r),delete s[f.id];const d=o.get(f);d&&(t.remove(d),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let _=0,y=M.length;_<y;_+=3){const R=M[_+0],C=M[_+1],U=M[_+2];f.push(R,C,C,U,U,R)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,y=M.length/3-1;_<y;_+=3){const R=_+0,C=_+1,U=_+2;f.push(R,C,C,U,U,R)}}else return;const m=new(gf(f)?Mf:bf)(f,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function h(u){const f=o.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hv(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,o,f*r),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,o,f*r,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/r,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,o,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function uv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fv(i,t,e){const n=new WeakMap,s=new Re;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const C=new Float32Array(y*R*4*u),U=new xf(C,y,R,u);U.type=Si,U.needsUpdate=!0;const k=_*4;for(let S=0;S<u;S++){const I=m[S],Y=p[S],q=M[S],nt=y*R*4*S;for(let at=0;at<I.count;at++){const tt=at*k;d===!0&&(s.fromBufferAttribute(I,at),C[nt+tt+0]=s.x,C[nt+tt+1]=s.y,C[nt+tt+2]=s.z,C[nt+tt+3]=0),g===!0&&(s.fromBufferAttribute(Y,at),C[nt+tt+4]=s.x,C[nt+tt+5]=s.y,C[nt+tt+6]=s.z,C[nt+tt+7]=0),v===!0&&(s.fromBufferAttribute(q,at),C[nt+tt+8]=s.x,C[nt+tt+9]=s.y,C[nt+tt+10]=s.z,C[nt+tt+11]=q.itemSize===4?s.w:1)}}f={count:u,texture:U,size:new ut(y,R)},n.set(a,f),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function dv(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class Af extends fn{constructor(t,e,n,s,o,r,a,l,c,h=Ro){if(h!==Ro&&h!==Uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ro&&(n=Ys),n===void 0&&h===Uo&&(n=Do),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Rf=new fn,D0=new Af(1,1),Cf=new xf,Pf=new tm,Lf=new Ef,U0=[],N0=[],k0=new Float32Array(16),F0=new Float32Array(9),O0=new Float32Array(4);function Go(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=U0[s];if(o===void 0&&(o=new Float32Array(s),U0[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Va(i,t){let e=N0[t];e===void 0&&(e=new Int32Array(t),N0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function xv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(on(e,n))return;O0.set(n),i.uniformMatrix2fv(this.addr,!1,O0),rn(e,n)}}function _v(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(on(e,n))return;F0.set(n),i.uniformMatrix3fv(this.addr,!1,F0),rn(e,n)}}function yv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(on(e,n))return;k0.set(n),i.uniformMatrix4fv(this.addr,!1,k0),rn(e,n)}}function bv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function Sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Ev(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function Av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Cv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(D0.compareFunction=mf,o=D0):o=Rf,e.setTexture2D(t||o,s)}function Pv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pf,s)}function Lv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Lf,s)}function Iv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cf,s)}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return vv;case 35674:return xv;case 35675:return _v;case 35676:return yv;case 5124:case 35670:return bv;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Uv(i,t){i.uniform1fv(this.addr,t)}function Nv(i,t){const e=Go(t,this.size,2);i.uniform2fv(this.addr,e)}function kv(i,t){const e=Go(t,this.size,3);i.uniform3fv(this.addr,e)}function Fv(i,t){const e=Go(t,this.size,4);i.uniform4fv(this.addr,e)}function Ov(i,t){const e=Go(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zv(i,t){const e=Go(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bv(i,t){const e=Go(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vv(i,t){i.uniform1iv(this.addr,t)}function Hv(i,t){i.uniform2iv(this.addr,t)}function Gv(i,t){i.uniform3iv(this.addr,t)}function Wv(i,t){i.uniform4iv(this.addr,t)}function Xv(i,t){i.uniform1uiv(this.addr,t)}function qv(i,t){i.uniform2uiv(this.addr,t)}function Yv(i,t){i.uniform3uiv(this.addr,t)}function $v(i,t){i.uniform4uiv(this.addr,t)}function jv(i,t,e){const n=this.cache,s=t.length,o=Va(e,s);on(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Rf,o[r])}function Kv(i,t,e){const n=this.cache,s=t.length,o=Va(e,s);on(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Pf,o[r])}function Zv(i,t,e){const n=this.cache,s=t.length,o=Va(e,s);on(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Lf,o[r])}function Jv(i,t,e){const n=this.cache,s=t.length,o=Va(e,s);on(n,o)||(i.uniform1iv(this.addr,o),rn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Cf,o[r])}function Qv(i){switch(i){case 5126:return Uv;case 35664:return Nv;case 35665:return kv;case 35666:return Fv;case 35674:return Ov;case 35675:return zv;case 35676:return Bv;case 5124:case 35670:return Vv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Jv}}class t2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dv(e.type)}}class e2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qv(e.type)}}class n2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Cl=/(\w+)(\])?(\[|\.)?/g;function z0(i,t){i.seq.push(t),i.map[t.id]=t}function i2(i,t,e){const n=i.name,s=n.length;for(Cl.lastIndex=0;;){const o=Cl.exec(n),r=Cl.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){z0(e,c===void 0?new t2(a,i,t):new e2(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new n2(a),z0(e,u)),e=u}}}class ya{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);i2(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function B0(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const s2=37297;let o2=0;function r2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const V0=new re;function a2(i){pe._getMatrix(V0,pe.workingColorSpace,i);const t=`mat3( ${V0.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Ba:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function H0(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+r2(i.getShaderSource(t),r)}else return s}function l2(i,t){const e=a2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c2(i,t){let e;switch(t){case Zu:e="Linear";break;case Ju:e="Reinhard";break;case Qu:e="Cineon";break;case eh:e="ACESFilmic";break;case tf:e="AgX";break;case ef:e="Neutral";break;case Up:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jr=new A;function h2(){pe.getLuminanceCoefficients(jr);const i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function f2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ar(i){return i!==""}function G0(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function W0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(i){return i.replace(p2,g2)}const m2=new Map;function g2(i,t){let e=ae[t];if(e===void 0){const n=m2.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vc(e)}const v2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function X0(i){return i.replace(v2,x2)}function x2(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function q0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function y2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Lo:case Io:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function b2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Io:t="ENVMAP_MODE_REFRACTION";break}return t}function M2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ku:t="ENVMAP_BLENDING_MULTIPLY";break;case Ip:t="ENVMAP_BLENDING_MIX";break;case Dp:t="ENVMAP_BLENDING_ADD";break}return t}function S2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function w2(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=_2(e),c=y2(e),h=b2(e),u=M2(e),f=S2(e),d=u2(e),g=f2(o),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(m=[q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bs?"#define TONE_MAPPING":"",e.toneMapping!==bs?ae.tonemapping_pars_fragment:"",e.toneMapping!==bs?c2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,l2("linearToOutputTexel",e.outputColorSpace),h2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),r=Vc(r),r=G0(r,e),r=W0(r,e),a=Vc(a),a=G0(a,e),a=W0(a,e),r=X0(r),a=X0(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===o0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===o0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+m+r,y=M+p+a,R=B0(s,s.VERTEX_SHADER,_),C=B0(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function U(I){if(i.debug.checkShaderErrors){const Y=s.getProgramInfoLog(v).trim(),q=s.getShaderInfoLog(R).trim(),nt=s.getShaderInfoLog(C).trim();let at=!0,tt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,C);else{const ft=H0(s,R,"vertex"),J=H0(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+ft+`
`+J)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(q===""||nt==="")&&(tt=!1);tt&&(I.diagnostics={runnable:at,programLog:Y,vertexShader:{log:q,prefix:m},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(R),s.deleteShader(C),k=new ya(s,v),w=d2(s,v)}let k;this.getUniforms=function(){return k===void 0&&U(this),k};let w;this.getAttributes=function(){return w===void 0&&U(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,s2)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}let E2=0;class T2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new A2(t),e.set(t,n)),n}}class A2{constructor(t){this.id=E2++,this.code=t,this.usedTimes=0}}function R2(i,t,e,n,s,o,r){const a=new _f,l=new T2,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,I,Y,q){const nt=Y.fog,at=q.geometry,tt=w.isMeshStandardMaterial?Y.environment:null,ft=(w.isMeshStandardMaterial?e:t).get(w.envMap||tt),J=ft&&ft.mapping===za?ft.image.height:null,Et=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const Pt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,yt=Pt!==void 0?Pt.length:0;let zt=0;at.morphAttributes.position!==void 0&&(zt=1),at.morphAttributes.normal!==void 0&&(zt=2),at.morphAttributes.color!==void 0&&(zt=3);let Zt,rt,_t,Rt;if(Et){const P=yi[Et];Zt=P.vertexShader,rt=P.fragmentShader}else Zt=w.vertexShader,rt=w.fragmentShader,l.update(w),_t=l.getVertexShaderID(w),Rt=l.getFragmentShaderID(w);const St=i.getRenderTarget(),Vt=i.state.buffers.depth.getReversed(),jt=q.isInstancedMesh===!0,Wt=q.isBatchedMesh===!0,ie=!!w.map,ht=!!w.matcap,xt=!!ft,N=!!w.aoMap,Ft=!!w.lightMap,dt=!!w.bumpMap,Ct=!!w.normalMap,bt=!!w.displacementMap,Ht=!!w.emissiveMap,Lt=!!w.metalnessMap,b=!!w.roughnessMap,x=w.anisotropy>0,O=w.clearcoat>0,V=w.dispersion>0,$=w.iridescence>0,G=w.sheen>0,E=w.transmission>0,F=x&&!!w.anisotropyMap,H=O&&!!w.clearcoatMap,ot=O&&!!w.clearcoatNormalMap,z=O&&!!w.clearcoatRoughnessMap,lt=$&&!!w.iridescenceMap,vt=$&&!!w.iridescenceThicknessMap,pt=G&&!!w.sheenColorMap,mt=G&&!!w.sheenRoughnessMap,Gt=!!w.specularMap,D=!!w.specularColorMap,Q=!!w.specularIntensityMap,L=E&&!!w.transmissionMap,et=E&&!!w.thicknessMap,B=!!w.gradientMap,Z=!!w.alphaMap,Mt=w.alphaTest>0,wt=!!w.alphaHash,Nt=!!w.extensions;let te=bs;w.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(te=i.toneMapping);const he={shaderID:Et,shaderType:w.type,shaderName:w.name,vertexShader:Zt,fragmentShader:rt,defines:w.defines,customVertexShaderID:_t,customFragmentShaderID:Rt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&q._colorsTexture!==null,instancing:jt,instancingColor:jt&&q.instanceColor!==null,instancingMorph:jt&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Bo,alphaToCoverage:!!w.alphaToCoverage,map:ie,matcap:ht,envMap:xt,envMapMode:xt&&ft.mapping,envMapCubeUVHeight:J,aoMap:N,lightMap:Ft,bumpMap:dt,normalMap:Ct,displacementMap:f&&bt,emissiveMap:Ht,normalMapObjectSpace:Ct&&w.normalMapType===Fp,normalMapTangentSpace:Ct&&w.normalMapType===pf,metalnessMap:Lt,roughnessMap:b,anisotropy:x,anisotropyMap:F,clearcoat:O,clearcoatMap:H,clearcoatNormalMap:ot,clearcoatRoughnessMap:z,dispersion:V,iridescence:$,iridescenceMap:lt,iridescenceThicknessMap:vt,sheen:G,sheenColorMap:pt,sheenRoughnessMap:mt,specularMap:Gt,specularColorMap:D,specularIntensityMap:Q,transmission:E,transmissionMap:L,thicknessMap:et,gradientMap:B,opaque:w.transparent===!1&&w.blending===Wi&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:Mt,alphaHash:wt,combine:w.combine,mapUv:ie&&v(w.map.channel),aoMapUv:N&&v(w.aoMap.channel),lightMapUv:Ft&&v(w.lightMap.channel),bumpMapUv:dt&&v(w.bumpMap.channel),normalMapUv:Ct&&v(w.normalMap.channel),displacementMapUv:bt&&v(w.displacementMap.channel),emissiveMapUv:Ht&&v(w.emissiveMap.channel),metalnessMapUv:Lt&&v(w.metalnessMap.channel),roughnessMapUv:b&&v(w.roughnessMap.channel),anisotropyMapUv:F&&v(w.anisotropyMap.channel),clearcoatMapUv:H&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:mt&&v(w.sheenRoughnessMap.channel),specularMapUv:Gt&&v(w.specularMap.channel),specularColorMapUv:D&&v(w.specularColorMap.channel),specularIntensityMapUv:Q&&v(w.specularIntensityMap.channel),transmissionMapUv:L&&v(w.transmissionMap.channel),thicknessMapUv:et&&v(w.thicknessMap.channel),alphaMapUv:Z&&v(w.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Ct||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!at.attributes.uv&&(ie||Z),fog:!!nt,useFog:w.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Vt,skinning:q.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:zt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:ie&&w.map.isVideoTexture===!0&&pe.getTransfer(w.map.colorSpace)===Te,decodeVideoTextureEmissive:Ht&&w.emissiveMap.isVideoTexture===!0&&pe.getTransfer(w.emissiveMap.colorSpace)===Te,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===We,flipSided:w.side===wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Nt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&w.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(M(S,w),_(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function M(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const S=g[w.type];let I;if(S){const Y=yi[S];I=ko.clone(Y.uniforms)}else I=w.uniforms;return I}function R(w,S){let I;for(let Y=0,q=h.length;Y<q;Y++){const nt=h[Y];if(nt.cacheKey===S){I=nt,++I.usedTimes;break}}return I===void 0&&(I=new w2(i,S,w,o),h.push(I)),I}function C(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function U(w){l.remove(w)}function k(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:C,releaseShaderCache:U,programs:h,dispose:k}}function C2(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function P2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $0(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||P2),n.length>1&&n.sort(f||Y0),s.length>1&&s.sort(f||Y0)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function L2(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new $0,i.set(n,[r])):s>=o.length?(r=new $0,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function I2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Dt};break;case"SpotLight":e={position:new A,direction:new A,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function D2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let U2=0;function N2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k2(i){const t=new I2,e=D2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,o=new ce,r=new ce;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,_=0,y=0,R=0,C=0,U=0;c.sort(N2);for(let w=0,S=c.length;w<S;w++){const I=c[w],Y=I.color,q=I.intensity,nt=I.distance,at=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=Y.r*q,u+=Y.g*q,f+=Y.b*q;else if(I.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(I.sh.coefficients[tt],q);U++}else if(I.isDirectionalLight){const tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ft=I.shadow,J=e.get(I);J.shadowIntensity=ft.intensity,J.shadowBias=ft.bias,J.shadowNormalBias=ft.normalBias,J.shadowRadius=ft.radius,J.shadowMapSize=ft.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=at,n.directionalShadowMatrix[d]=I.shadow.matrix,M++}n.directional[d]=tt,d++}else if(I.isSpotLight){const tt=t.get(I);tt.position.setFromMatrixPosition(I.matrixWorld),tt.color.copy(Y).multiplyScalar(q),tt.distance=nt,tt.coneCos=Math.cos(I.angle),tt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),tt.decay=I.decay,n.spot[v]=tt;const ft=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,ft.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=ft.matrix,I.castShadow){const J=e.get(I);J.shadowIntensity=ft.intensity,J.shadowBias=ft.bias,J.shadowNormalBias=ft.normalBias,J.shadowRadius=ft.radius,J.shadowMapSize=ft.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=at,y++}v++}else if(I.isRectAreaLight){const tt=t.get(I);tt.color.copy(Y).multiplyScalar(q),tt.halfWidth.set(I.width*.5,0,0),tt.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=tt,m++}else if(I.isPointLight){const tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),tt.distance=I.distance,tt.decay=I.decay,I.castShadow){const ft=I.shadow,J=e.get(I);J.shadowIntensity=ft.intensity,J.shadowBias=ft.bias,J.shadowNormalBias=ft.normalBias,J.shadowRadius=ft.radius,J.shadowMapSize=ft.mapSize,J.shadowCameraNear=ft.camera.near,J.shadowCameraFar=ft.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=at,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=tt,g++}else if(I.isHemisphereLight){const tt=t.get(I);tt.skyColor.copy(I.color).multiplyScalar(q),tt.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[p]=tt,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const k=n.hash;(k.directionalLength!==d||k.pointLength!==g||k.spotLength!==v||k.rectAreaLength!==m||k.hemiLength!==p||k.numDirectionalShadows!==M||k.numPointShadows!==_||k.numSpotShadows!==y||k.numSpotMaps!==R||k.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=U,k.directionalLength=d,k.pointLength=g,k.spotLength=v,k.rectAreaLength=m,k.hemiLength=p,k.numDirectionalShadows=M,k.numPointShadows=_,k.numSpotShadows=y,k.numSpotMaps=R,k.numLightProbes=U,n.version=U2++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const _=c[p];if(_.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(_.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function j0(i){const t=new k2(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function F2(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new j0(i),t.set(s,[a])):o>=r.length?(a=new j0(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class If extends Qs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class O2 extends Qs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const z2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B2=`uniform sampler2D shadow_pass;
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
}`;function V2(i,t,e){let n=new hh;const s=new ut,o=new ut,r=new Re,a=new If({depthPacking:df}),l=new O2,c={},h=e.maxTextureSize,u={[Ss]:wn,[wn]:Ss,[We]:We},f=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:z2,fragmentShader:B2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ee;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ut(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let p=this.type;this.render=function(C,U,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Ai),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const q=p!==Bi&&this.type===Bi,nt=p===Bi&&this.type!==Bi;for(let at=0,tt=C.length;at<tt;at++){const ft=C[at],J=ft.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const Et=J.getFrameExtents();if(s.multiply(Et),o.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/Et.x),s.x=o.x*Et.x,J.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/Et.y),s.y=o.y*Et.y,J.mapSize.y=o.y)),J.map===null||q===!0||nt===!0){const yt=this.type!==Bi?{minFilter:En,magFilter:En}:{};J.map!==null&&J.map.dispose(),J.map=new Gn(s.x,s.y,yt),J.map.texture.name=ft.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();const Pt=J.getViewportCount();for(let yt=0;yt<Pt;yt++){const zt=J.getViewport(yt);r.set(o.x*zt.x,o.y*zt.y,o.x*zt.z,o.y*zt.w),Y.viewport(r),J.updateMatrices(ft,yt),n=J.getFrustum(),y(U,k,J.camera,ft,this.type)}J.isPointLightShadow!==!0&&this.type===Bi&&M(J,k),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,I)};function M(C,U){const k=t.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Gn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(U,null,k,f,v,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(U,null,k,d,v,null)}function _(C,U,k,w){let S=null;const I=k.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)S=I;else if(S=k.isPointLight===!0?l:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const Y=S.uuid,q=U.uuid;let nt=c[Y];nt===void 0&&(nt={},c[Y]=nt);let at=nt[q];at===void 0&&(at=S.clone(),nt[q]=at,U.addEventListener("dispose",R)),S=at}if(S.visible=U.visible,S.wireframe=U.wireframe,w===Bi?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:u[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,k.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const Y=i.properties.get(S);Y.light=k}return S}function y(C,U,k,w,S){if(C.visible===!1)return;if(C.layers.test(U.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Bi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,C.matrixWorld);const q=t.update(C),nt=C.material;if(Array.isArray(nt)){const at=q.groups;for(let tt=0,ft=at.length;tt<ft;tt++){const J=at[tt],Et=nt[J.materialIndex];if(Et&&Et.visible){const Pt=_(C,Et,w,S);C.onBeforeShadow(i,C,U,k,q,Pt,J),i.renderBufferDirect(k,null,q,Pt,C,J),C.onAfterShadow(i,C,U,k,q,Pt,J)}}}else if(nt.visible){const at=_(C,nt,w,S);C.onBeforeShadow(i,C,U,k,q,at,null),i.renderBufferDirect(k,null,q,at,C,null),C.onAfterShadow(i,C,U,k,q,at,null)}}const Y=C.children;for(let q=0,nt=Y.length;q<nt;q++)y(Y[q],U,k,w,S)}function R(C){C.target.removeEventListener("dispose",R);for(const k in c){const w=c[k],S=C.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const H2={[oc]:rc,[ac]:hc,[lc]:uc,[Po]:cc,[rc]:oc,[hc]:ac,[uc]:lc,[cc]:Po};function G2(i,t){function e(){let L=!1;const et=new Re;let B=null;const Z=new Re(0,0,0,0);return{setMask:function(Mt){B!==Mt&&!L&&(i.colorMask(Mt,Mt,Mt,Mt),B=Mt)},setLocked:function(Mt){L=Mt},setClear:function(Mt,wt,Nt,te,he){he===!0&&(Mt*=te,wt*=te,Nt*=te),et.set(Mt,wt,Nt,te),Z.equals(et)===!1&&(i.clearColor(Mt,wt,Nt,te),Z.copy(et))},reset:function(){L=!1,B=null,Z.set(-1,0,0,0)}}}function n(){let L=!1,et=!1,B=null,Z=null,Mt=null;return{setReversed:function(wt){if(et!==wt){const Nt=t.get("EXT_clip_control");et?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const te=Mt;Mt=null,this.setClear(te)}et=wt},getReversed:function(){return et},setTest:function(wt){wt?St(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(wt){B!==wt&&!L&&(i.depthMask(wt),B=wt)},setFunc:function(wt){if(et&&(wt=H2[wt]),Z!==wt){switch(wt){case oc:i.depthFunc(i.NEVER);break;case rc:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case Po:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=wt}},setLocked:function(wt){L=wt},setClear:function(wt){Mt!==wt&&(et&&(wt=1-wt),i.clearDepth(wt),Mt=wt)},reset:function(){L=!1,B=null,Z=null,Mt=null,et=!1}}}function s(){let L=!1,et=null,B=null,Z=null,Mt=null,wt=null,Nt=null,te=null,he=null;return{setTest:function(P){L||(P?St(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(P){et!==P&&!L&&(i.stencilMask(P),et=P)},setFunc:function(P,K,Tt){(B!==P||Z!==K||Mt!==Tt)&&(i.stencilFunc(P,K,Tt),B=P,Z=K,Mt=Tt)},setOp:function(P,K,Tt){(wt!==P||Nt!==K||te!==Tt)&&(i.stencilOp(P,K,Tt),wt=P,Nt=K,te=Tt)},setLocked:function(P){L=P},setClear:function(P){he!==P&&(i.clearStencil(P),he=P)},reset:function(){L=!1,et=null,B=null,Z=null,Mt=null,wt=null,Nt=null,te=null,he=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,_=null,y=null,R=null,C=null,U=new Dt(0,0,0),k=0,w=!1,S=null,I=null,Y=null,q=null,nt=null;const at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,ft=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(J)[1]),tt=ft>=1):J.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),tt=ft>=2);let Et=null,Pt={};const yt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Zt=new Re().fromArray(yt),rt=new Re().fromArray(zt);function _t(L,et,B,Z){const Mt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(L,wt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<B;Nt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(et+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return wt}const Rt={};Rt[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),St(i.DEPTH_TEST),r.setFunc(Po),dt(!1),Ct(Qh),St(i.CULL_FACE),N(Ai);function St(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Vt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function jt(L,et){return u[L]!==et?(i.bindFramebuffer(L,et),u[L]=et,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=et),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Wt(L,et){let B=d,Z=!1;if(L){B=f.get(et),B===void 0&&(B=[],f.set(et,B));const Mt=L.textures;if(B.length!==Mt.length||B[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Nt=Mt.length;wt<Nt;wt++)B[wt]=i.COLOR_ATTACHMENT0+wt;B.length=Mt.length,Z=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,Z=!0);Z&&i.drawBuffers(B)}function ie(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const ht={[Os]:i.FUNC_ADD,[mp]:i.FUNC_SUBTRACT,[gp]:i.FUNC_REVERSE_SUBTRACT};ht[vp]=i.MIN,ht[xp]=i.MAX;const xt={[_p]:i.ZERO,[yp]:i.ONE,[bp]:i.SRC_COLOR,[ic]:i.SRC_ALPHA,[Ap]:i.SRC_ALPHA_SATURATE,[Ep]:i.DST_COLOR,[Sp]:i.DST_ALPHA,[Mp]:i.ONE_MINUS_SRC_COLOR,[sc]:i.ONE_MINUS_SRC_ALPHA,[Tp]:i.ONE_MINUS_DST_COLOR,[wp]:i.ONE_MINUS_DST_ALPHA,[Rp]:i.CONSTANT_COLOR,[Cp]:i.ONE_MINUS_CONSTANT_COLOR,[Pp]:i.CONSTANT_ALPHA,[Lp]:i.ONE_MINUS_CONSTANT_ALPHA};function N(L,et,B,Z,Mt,wt,Nt,te,he,P){if(L===Ai){v===!0&&(Vt(i.BLEND),v=!1);return}if(v===!1&&(St(i.BLEND),v=!0),L!==pp){if(L!==m||P!==w){if((p!==Os||y!==Os)&&(i.blendEquation(i.FUNC_ADD),p=Os,y=Os),P)switch(L){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFunc(i.ONE,i.ONE);break;case t0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case e0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case t0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case e0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,_=null,R=null,C=null,U.set(0,0,0),k=0,m=L,w=P}return}Mt=Mt||et,wt=wt||B,Nt=Nt||Z,(et!==p||Mt!==y)&&(i.blendEquationSeparate(ht[et],ht[Mt]),p=et,y=Mt),(B!==M||Z!==_||wt!==R||Nt!==C)&&(i.blendFuncSeparate(xt[B],xt[Z],xt[wt],xt[Nt]),M=B,_=Z,R=wt,C=Nt),(te.equals(U)===!1||he!==k)&&(i.blendColor(te.r,te.g,te.b,he),U.copy(te),k=he),m=L,w=!1}function Ft(L,et){L.side===We?Vt(i.CULL_FACE):St(i.CULL_FACE);let B=L.side===wn;et&&(B=!B),dt(B),L.blending===Wi&&L.transparent===!1?N(Ai):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),o.setMask(L.colorWrite);const Z=L.stencilWrite;a.setTest(Z),Z&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ht(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function Ct(L){L!==fp?(St(i.CULL_FACE),L!==I&&(L===Qh?i.cullFace(i.BACK):L===dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),I=L}function bt(L){L!==Y&&(tt&&i.lineWidth(L),Y=L)}function Ht(L,et,B){L?(St(i.POLYGON_OFFSET_FILL),(q!==et||nt!==B)&&(i.polygonOffset(et,B),q=et,nt=B)):Vt(i.POLYGON_OFFSET_FILL)}function Lt(L){L?St(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function b(L){L===void 0&&(L=i.TEXTURE0+at-1),Et!==L&&(i.activeTexture(L),Et=L)}function x(L,et,B){B===void 0&&(Et===null?B=i.TEXTURE0+at-1:B=Et);let Z=Pt[B];Z===void 0&&(Z={type:void 0,texture:void 0},Pt[B]=Z),(Z.type!==L||Z.texture!==et)&&(Et!==B&&(i.activeTexture(B),Et=B),i.bindTexture(L,et||Rt[L]),Z.type=L,Z.texture=et)}function O(){const L=Pt[Et];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function E(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function F(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function vt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(L){Zt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Zt.copy(L))}function mt(L){rt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),rt.copy(L))}function Gt(L,et){let B=c.get(et);B===void 0&&(B=new WeakMap,c.set(et,B));let Z=B.get(L);Z===void 0&&(Z=i.getUniformBlockIndex(et,L.name),B.set(L,Z))}function D(L,et){const Z=c.get(et).get(L);l.get(et)!==Z&&(i.uniformBlockBinding(et,Z,L.__bindingPointIndex),l.set(et,Z))}function Q(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Et=null,Pt={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,_=null,y=null,R=null,C=null,U=new Dt(0,0,0),k=0,w=!1,S=null,I=null,Y=null,q=null,nt=null,Zt.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:St,disable:Vt,bindFramebuffer:jt,drawBuffers:Wt,useProgram:ie,setBlending:N,setMaterial:Ft,setFlipSided:dt,setCullFace:Ct,setLineWidth:bt,setPolygonOffset:Ht,setScissorTest:Lt,activeTexture:b,bindTexture:x,unbindTexture:O,compressedTexImage2D:V,compressedTexImage3D:$,texImage2D:lt,texImage3D:vt,updateUBOMapping:Gt,uniformBlockBinding:D,texStorage2D:ot,texStorage3D:z,texSubImage2D:G,texSubImage3D:E,compressedTexSubImage2D:F,compressedTexSubImage3D:H,scissor:pt,viewport:mt,reset:Q}}function K0(i,t,e,n){const s=W2(n);switch(e){case af:return i*t;case cf:return i*t;case hf:return i*t*2;case oh:return i*t/s.components*s.byteLength;case rh:return i*t/s.components*s.byteLength;case uf:return i*t*2/s.components*s.byteLength;case ah:return i*t*2/s.components*s.byteLength;case lf:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case lh:return i*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:case xc:return Math.max(i,16)*Math.max(t,8)/4;case mc:case vc:return Math.max(i,8)*Math.max(t,8)/2;case _c:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case kc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ff:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W2(i){switch(i){case Pi:case sf:return{byteLength:1,components:1};case pr:case of:case Ri:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case Ys:case nh:case Si:return{byteLength:4,components:1};case rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function X2(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return d?new OffscreenCanvas(b,x):Ra("canvas")}function v(b,x,O){let V=1;const $=Lt(b);if(($.width>O||$.height>O)&&(V=O/Math.max($.width,$.height)),V<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const G=Math.floor(V*$.width),E=Math.floor(V*$.height);u===void 0&&(u=g(G,E));const F=x?g(G,E):u;return F.width=G,F.height=E,F.getContext("2d").drawImage(b,0,0,G,E),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+G+"x"+E+")."),F}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){i.generateMipmap(b)}function M(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(b,x,O,V,$=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let G=x;if(x===i.RED&&(O===i.FLOAT&&(G=i.R32F),O===i.HALF_FLOAT&&(G=i.R16F),O===i.UNSIGNED_BYTE&&(G=i.R8)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(G=i.R8UI),O===i.UNSIGNED_SHORT&&(G=i.R16UI),O===i.UNSIGNED_INT&&(G=i.R32UI),O===i.BYTE&&(G=i.R8I),O===i.SHORT&&(G=i.R16I),O===i.INT&&(G=i.R32I)),x===i.RG&&(O===i.FLOAT&&(G=i.RG32F),O===i.HALF_FLOAT&&(G=i.RG16F),O===i.UNSIGNED_BYTE&&(G=i.RG8)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(G=i.RG8UI),O===i.UNSIGNED_SHORT&&(G=i.RG16UI),O===i.UNSIGNED_INT&&(G=i.RG32UI),O===i.BYTE&&(G=i.RG8I),O===i.SHORT&&(G=i.RG16I),O===i.INT&&(G=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(G=i.RGB8UI),O===i.UNSIGNED_SHORT&&(G=i.RGB16UI),O===i.UNSIGNED_INT&&(G=i.RGB32UI),O===i.BYTE&&(G=i.RGB8I),O===i.SHORT&&(G=i.RGB16I),O===i.INT&&(G=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),O===i.UNSIGNED_INT&&(G=i.RGBA32UI),O===i.BYTE&&(G=i.RGBA8I),O===i.SHORT&&(G=i.RGBA16I),O===i.INT&&(G=i.RGBA32I)),x===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),x===i.RGBA){const E=$?Ba:pe.getTransfer(V);O===i.FLOAT&&(G=i.RGBA32F),O===i.HALF_FLOAT&&(G=i.RGBA16F),O===i.UNSIGNED_BYTE&&(G=E===Te?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function y(b,x){let O;return b?x===null||x===Ys||x===Do?O=i.DEPTH24_STENCIL8:x===Si?O=i.DEPTH32F_STENCIL8:x===pr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ys||x===Do?O=i.DEPTH_COMPONENT24:x===Si?O=i.DEPTH_COMPONENT32F:x===pr&&(O=i.DEPTH_COMPONENT16),O}function R(b,x){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==En&&b.minFilter!==Mi?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function C(b){const x=b.target;x.removeEventListener("dispose",C),k(x),x.isVideoTexture&&h.delete(x)}function U(b){const x=b.target;x.removeEventListener("dispose",U),S(x)}function k(b){const x=n.get(b);if(x.__webglInit===void 0)return;const O=b.source,V=f.get(O);if(V){const $=V[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(b),Object.keys(V).length===0&&f.delete(O)}n.remove(b)}function w(b){const x=n.get(b);i.deleteTexture(x.__webglTexture);const O=b.source,V=f.get(O);delete V[x.__cacheKey],r.memory.textures--}function S(b){const x=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(x.__webglFramebuffer[V]))for(let $=0;$<x.__webglFramebuffer[V].length;$++)i.deleteFramebuffer(x.__webglFramebuffer[V][$]);else i.deleteFramebuffer(x.__webglFramebuffer[V]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[V])}else{if(Array.isArray(x.__webglFramebuffer))for(let V=0;V<x.__webglFramebuffer.length;V++)i.deleteFramebuffer(x.__webglFramebuffer[V]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let V=0;V<x.__webglColorRenderbuffer.length;V++)x.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[V]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const O=b.textures;for(let V=0,$=O.length;V<$;V++){const G=n.get(O[V]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),r.memory.textures--),n.remove(O[V])}n.remove(b)}let I=0;function Y(){I=0}function q(){const b=I;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),I+=1,b}function nt(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function at(b,x){const O=n.get(b);if(b.isVideoTexture&&bt(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){const V=b.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt(O,b,x);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function tt(b,x){const O=n.get(b);if(b.version>0&&O.__version!==b.version){rt(O,b,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function ft(b,x){const O=n.get(b);if(b.version>0&&O.__version!==b.version){rt(O,b,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function J(b,x){const O=n.get(b);if(b.version>0&&O.__version!==b.version){_t(O,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}const Et={[Ea]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},Pt={[En]:i.NEAREST,[Np]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[el]:i.LINEAR_MIPMAP_NEAREST,[Vs]:i.LINEAR_MIPMAP_LINEAR},yt={[Op]:i.NEVER,[Wp]:i.ALWAYS,[zp]:i.LESS,[mf]:i.LEQUAL,[Bp]:i.EQUAL,[Gp]:i.GEQUAL,[Vp]:i.GREATER,[Hp]:i.NOTEQUAL};function zt(b,x){if(x.type===Si&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Mi||x.magFilter===el||x.magFilter===Cr||x.magFilter===Vs||x.minFilter===Mi||x.minFilter===el||x.minFilter===Cr||x.minFilter===Vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,Et[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Et[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Et[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Pt[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Pt[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===En||x.minFilter!==Cr&&x.minFilter!==Vs||x.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Zt(b,x){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",C));const V=x.source;let $=f.get(V);$===void 0&&($={},f.set(V,$));const G=nt(x);if(G!==b.__cacheKey){$[G]===void 0&&($[G]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),$[G].usedTimes++;const E=$[b.__cacheKey];E!==void 0&&($[b.__cacheKey].usedTimes--,E.usedTimes===0&&w(x)),b.__cacheKey=G,b.__webglTexture=$[G].texture}return O}function rt(b,x,O){let V=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(V=i.TEXTURE_3D);const $=Zt(b,x),G=x.source;e.bindTexture(V,b.__webglTexture,i.TEXTURE0+O);const E=n.get(G);if(G.version!==E.__version||$===!0){e.activeTexture(i.TEXTURE0+O);const F=pe.getPrimaries(pe.workingColorSpace),H=x.colorSpace===xs?null:pe.getPrimaries(x.colorSpace),ot=x.colorSpace===xs||F===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let z=v(x.image,!1,s.maxTextureSize);z=Ht(x,z);const lt=o.convert(x.format,x.colorSpace),vt=o.convert(x.type);let pt=_(x.internalFormat,lt,vt,x.colorSpace,x.isVideoTexture);zt(V,x);let mt;const Gt=x.mipmaps,D=x.isVideoTexture!==!0,Q=E.__version===void 0||$===!0,L=G.dataReady,et=R(x,z);if(x.isDepthTexture)pt=y(x.format===Uo,x.type),Q&&(D?e.texStorage2D(i.TEXTURE_2D,1,pt,z.width,z.height):e.texImage2D(i.TEXTURE_2D,0,pt,z.width,z.height,0,lt,vt,null));else if(x.isDataTexture)if(Gt.length>0){D&&Q&&e.texStorage2D(i.TEXTURE_2D,et,pt,Gt[0].width,Gt[0].height);for(let B=0,Z=Gt.length;B<Z;B++)mt=Gt[B],D?L&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,mt.width,mt.height,lt,vt,mt.data):e.texImage2D(i.TEXTURE_2D,B,pt,mt.width,mt.height,0,lt,vt,mt.data);x.generateMipmaps=!1}else D?(Q&&e.texStorage2D(i.TEXTURE_2D,et,pt,z.width,z.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,lt,vt,z.data)):e.texImage2D(i.TEXTURE_2D,0,pt,z.width,z.height,0,lt,vt,z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&Q&&e.texStorage3D(i.TEXTURE_2D_ARRAY,et,pt,Gt[0].width,Gt[0].height,z.depth);for(let B=0,Z=Gt.length;B<Z;B++)if(mt=Gt[B],x.format!==ai)if(lt!==null)if(D){if(L)if(x.layerUpdates.size>0){const Mt=K0(mt.width,mt.height,x.format,x.type);for(const wt of x.layerUpdates){const Nt=mt.data.subarray(wt*Mt/mt.data.BYTES_PER_ELEMENT,(wt+1)*Mt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,wt,mt.width,mt.height,1,lt,Nt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,mt.width,mt.height,z.depth,lt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,pt,mt.width,mt.height,z.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,mt.width,mt.height,z.depth,lt,vt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,B,pt,mt.width,mt.height,z.depth,0,lt,vt,mt.data)}else{D&&Q&&e.texStorage2D(i.TEXTURE_2D,et,pt,Gt[0].width,Gt[0].height);for(let B=0,Z=Gt.length;B<Z;B++)mt=Gt[B],x.format!==ai?lt!==null?D?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,mt.width,mt.height,lt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,B,pt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?L&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,mt.width,mt.height,lt,vt,mt.data):e.texImage2D(i.TEXTURE_2D,B,pt,mt.width,mt.height,0,lt,vt,mt.data)}else if(x.isDataArrayTexture)if(D){if(Q&&e.texStorage3D(i.TEXTURE_2D_ARRAY,et,pt,z.width,z.height,z.depth),L)if(x.layerUpdates.size>0){const B=K0(z.width,z.height,x.format,x.type);for(const Z of x.layerUpdates){const Mt=z.data.subarray(Z*B/z.data.BYTES_PER_ELEMENT,(Z+1)*B/z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,z.width,z.height,1,lt,vt,Mt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,lt,vt,z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,z.width,z.height,z.depth,0,lt,vt,z.data);else if(x.isData3DTexture)D?(Q&&e.texStorage3D(i.TEXTURE_3D,et,pt,z.width,z.height,z.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,lt,vt,z.data)):e.texImage3D(i.TEXTURE_3D,0,pt,z.width,z.height,z.depth,0,lt,vt,z.data);else if(x.isFramebufferTexture){if(Q)if(D)e.texStorage2D(i.TEXTURE_2D,et,pt,z.width,z.height);else{let B=z.width,Z=z.height;for(let Mt=0;Mt<et;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,pt,B,Z,0,lt,vt,null),B>>=1,Z>>=1}}else if(Gt.length>0){if(D&&Q){const B=Lt(Gt[0]);e.texStorage2D(i.TEXTURE_2D,et,pt,B.width,B.height)}for(let B=0,Z=Gt.length;B<Z;B++)mt=Gt[B],D?L&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,lt,vt,mt):e.texImage2D(i.TEXTURE_2D,B,pt,lt,vt,mt);x.generateMipmaps=!1}else if(D){if(Q){const B=Lt(z);e.texStorage2D(i.TEXTURE_2D,et,pt,B.width,B.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,vt,z)}else e.texImage2D(i.TEXTURE_2D,0,pt,lt,vt,z);m(x)&&p(V),E.__version=G.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function _t(b,x,O){if(x.image.length!==6)return;const V=Zt(b,x),$=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);const G=n.get($);if($.version!==G.__version||V===!0){e.activeTexture(i.TEXTURE0+O);const E=pe.getPrimaries(pe.workingColorSpace),F=x.colorSpace===xs?null:pe.getPrimaries(x.colorSpace),H=x.colorSpace===xs||E===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);const ot=x.isCompressedTexture||x.image[0].isCompressedTexture,z=x.image[0]&&x.image[0].isDataTexture,lt=[];for(let Z=0;Z<6;Z++)!ot&&!z?lt[Z]=v(x.image[Z],!0,s.maxCubemapSize):lt[Z]=z?x.image[Z].image:x.image[Z],lt[Z]=Ht(x,lt[Z]);const vt=lt[0],pt=o.convert(x.format,x.colorSpace),mt=o.convert(x.type),Gt=_(x.internalFormat,pt,mt,x.colorSpace),D=x.isVideoTexture!==!0,Q=G.__version===void 0||V===!0,L=$.dataReady;let et=R(x,vt);zt(i.TEXTURE_CUBE_MAP,x);let B;if(ot){D&&Q&&e.texStorage2D(i.TEXTURE_CUBE_MAP,et,Gt,vt.width,vt.height);for(let Z=0;Z<6;Z++){B=lt[Z].mipmaps;for(let Mt=0;Mt<B.length;Mt++){const wt=B[Mt];x.format!==ai?pt!==null?D?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,0,0,wt.width,wt.height,pt,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,Gt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,0,0,wt.width,wt.height,pt,mt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt,Gt,wt.width,wt.height,0,pt,mt,wt.data)}}}else{if(B=x.mipmaps,D&&Q){B.length>0&&et++;const Z=Lt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,et,Gt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(z){D?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,lt[Z].width,lt[Z].height,pt,mt,lt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,lt[Z].width,lt[Z].height,0,pt,mt,lt[Z].data);for(let Mt=0;Mt<B.length;Mt++){const Nt=B[Mt].image[Z].image;D?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,0,0,Nt.width,Nt.height,pt,mt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,Gt,Nt.width,Nt.height,0,pt,mt,Nt.data)}}else{D?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pt,mt,lt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,pt,mt,lt[Z]);for(let Mt=0;Mt<B.length;Mt++){const wt=B[Mt];D?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,0,0,pt,mt,wt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Mt+1,Gt,pt,mt,wt.image[Z])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),G.__version=$.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Rt(b,x,O,V,$,G){const E=o.convert(O.format,O.colorSpace),F=o.convert(O.type),H=_(O.internalFormat,E,F,O.colorSpace),ot=n.get(x),z=n.get(O);if(z.__renderTarget=x,!ot.__hasExternalTextures){const lt=Math.max(1,x.width>>G),vt=Math.max(1,x.height>>G);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,G,H,lt,vt,x.depth,0,E,F,null):e.texImage2D($,G,H,lt,vt,0,E,F,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),Ct(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,$,z.__webglTexture,0,dt(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,$,z.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(b,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){const V=x.depthTexture,$=V&&V.isDepthTexture?V.type:null,G=y(x.stencilBuffer,$),E=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=dt(x);Ct(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F,G,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,F,G,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,G,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,E,i.RENDERBUFFER,b)}else{const V=x.textures;for(let $=0;$<V.length;$++){const G=V[$],E=o.convert(G.format,G.colorSpace),F=o.convert(G.type),H=_(G.internalFormat,E,F,G.colorSpace),ot=dt(x);O&&Ct(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,H,x.width,x.height):Ct(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,H,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,H,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(x.depthTexture);V.__renderTarget=x,(!V.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),at(x.depthTexture,0);const $=V.__webglTexture,G=dt(x);if(x.depthTexture.format===Ro)Ct(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,$,0);else if(x.depthTexture.format===Uo)Ct(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function jt(b){const x=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const V=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),V){const $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,V.removeEventListener("dispose",$)};V.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=V}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Vt(x.__webglFramebuffer,b)}else if(O){x.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[V]),x.__webglDepthbuffer[V]===void 0)x.__webglDepthbuffer[V]=i.createRenderbuffer(),St(x.__webglDepthbuffer[V],b,!1);else{const $=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=x.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,G)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),St(x.__webglDepthbuffer,b,!1);else{const V=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,$)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(b,x,O){const V=n.get(b);x!==void 0&&Rt(V.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&jt(b)}function ie(b){const x=b.texture,O=n.get(b),V=n.get(x);b.addEventListener("dispose",U);const $=b.textures,G=b.isWebGLCubeRenderTarget===!0,E=$.length>1;if(E||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=x.version,r.memory.textures++),G){O.__webglFramebuffer=[];for(let F=0;F<6;F++)if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[F]=[];for(let H=0;H<x.mipmaps.length;H++)O.__webglFramebuffer[F][H]=i.createFramebuffer()}else O.__webglFramebuffer[F]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let F=0;F<x.mipmaps.length;F++)O.__webglFramebuffer[F]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(E)for(let F=0,H=$.length;F<H;F++){const ot=n.get($[F]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),r.memory.textures++)}if(b.samples>0&&Ct(b)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let F=0;F<$.length;F++){const H=$[F];O.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[F]);const ot=o.convert(H.format,H.colorSpace),z=o.convert(H.type),lt=_(H.internalFormat,ot,z,H.colorSpace,b.isXRRenderTarget===!0),vt=dt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,lt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,O.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),St(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),zt(i.TEXTURE_CUBE_MAP,x);for(let F=0;F<6;F++)if(x.mipmaps&&x.mipmaps.length>0)for(let H=0;H<x.mipmaps.length;H++)Rt(O.__webglFramebuffer[F][H],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,H);else Rt(O.__webglFramebuffer[F],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);m(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(E){for(let F=0,H=$.length;F<H;F++){const ot=$[F],z=n.get(ot);e.bindTexture(i.TEXTURE_2D,z.__webglTexture),zt(i.TEXTURE_2D,ot),Rt(O.__webglFramebuffer,b,ot,i.COLOR_ATTACHMENT0+F,i.TEXTURE_2D,0),m(ot)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let F=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(F=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,V.__webglTexture),zt(F,x),x.mipmaps&&x.mipmaps.length>0)for(let H=0;H<x.mipmaps.length;H++)Rt(O.__webglFramebuffer[H],b,x,i.COLOR_ATTACHMENT0,F,H);else Rt(O.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,F,0);m(x)&&p(F),e.unbindTexture()}b.depthBuffer&&jt(b)}function ht(b){const x=b.textures;for(let O=0,V=x.length;O<V;O++){const $=x[O];if(m($)){const G=M(b),E=n.get($).__webglTexture;e.bindTexture(G,E),p(G),e.unbindTexture()}}}const xt=[],N=[];function Ft(b){if(b.samples>0){if(Ct(b)===!1){const x=b.textures,O=b.width,V=b.height;let $=i.COLOR_BUFFER_BIT;const G=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,E=n.get(b),F=x.length>1;if(F)for(let H=0;H<x.length;H++)e.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,E.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let H=0;H<x.length;H++){if(b.resolveDepthBuffer&&(b.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,E.__webglColorRenderbuffer[H]);const ot=n.get(x[H]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,O,V,0,0,O,V,$,i.NEAREST),l===!0&&(xt.length=0,N.length=0,xt.push(i.COLOR_ATTACHMENT0+H),b.depthBuffer&&b.resolveDepthBuffer===!1&&(xt.push(G),N.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let H=0;H<x.length;H++){e.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,E.__webglColorRenderbuffer[H]);const ot=n.get(x[H]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,E.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function dt(b){return Math.min(s.maxSamples,b.samples)}function Ct(b){const x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function bt(b){const x=r.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function Ht(b,x){const O=b.colorSpace,V=b.format,$=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Bo&&O!==xs&&(pe.getTransfer(O)===Te?(V!==ai||$!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}function Lt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=Y,this.setTexture2D=at,this.setTexture2DArray=tt,this.setTexture3D=ft,this.setTextureCube=J,this.rebindTextures=Wt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Ct}function q2(i,t){function e(n,s=xs){let o;const r=pe.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sf)return i.BYTE;if(n===of)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===nh)return i.INT;if(n===Ys)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===af)return i.ALPHA;if(n===lf)return i.RGB;if(n===ai)return i.RGBA;if(n===cf)return i.LUMINANCE;if(n===hf)return i.LUMINANCE_ALPHA;if(n===Ro)return i.DEPTH_COMPONENT;if(n===Uo)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===uf)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===ma||n===ga||n===va||n===xa)if(r===Te)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ma)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ma)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===vc||n===xc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===mc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===yc||n===bc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===_c||n===yc)return r===Te?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===bc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic||n===Dc||n===Uc||n===Nc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Mc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===kc||n===Fc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===_a)return r===Te?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ff||n===Oc||n===zc||n===Bc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===_a)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Do?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Y2 extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class _e extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $2={type:"move"};class Pl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const j2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K2=`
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

}`;class Z2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new fn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new sn({vertexShader:j2,fragmentShader:K2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J2 extends Vo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new Z2,m=e.getContextAttributes();let p=null,M=null;const _=[],y=[],R=new ut;let C=null;const U=new bn;U.viewport=new Re;const k=new bn;k.viewport=new Re;const w=[U,k],S=new Y2;let I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let _t=_[rt];return _t===void 0&&(_t=new Pl,_[rt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(rt){let _t=_[rt];return _t===void 0&&(_t=new Pl,_[rt]=_t),_t.getGripSpace()},this.getHand=function(rt){let _t=_[rt];return _t===void 0&&(_t=new Pl,_[rt]=_t),_t.getHandSpace()};function q(rt){const _t=y.indexOf(rt.inputSource);if(_t===-1)return;const Rt=_[_t];Rt!==void 0&&(Rt.update(rt.inputSource,rt.frame,c||r),Rt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function nt(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",at);for(let rt=0;rt<_.length;rt++){const _t=y[rt];_t!==null&&(y[rt]=null,_[rt].disconnect(_t))}I=null,Y=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){o=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",at),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Gn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let _t=null,Rt=null,St=null;m.depth&&(St=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=m.stencil?Uo:Ro,Rt=m.stencil?Do:Ys);const Vt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:o};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Gn(f.textureWidth,f.textureHeight,{format:ai,type:Pi,depthTexture:new Af(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function at(rt){for(let _t=0;_t<rt.removed.length;_t++){const Rt=rt.removed[_t],St=y.indexOf(Rt);St>=0&&(y[St]=null,_[St].disconnect(Rt))}for(let _t=0;_t<rt.added.length;_t++){const Rt=rt.added[_t];let St=y.indexOf(Rt);if(St===-1){for(let jt=0;jt<_.length;jt++)if(jt>=y.length){y.push(Rt),St=jt;break}else if(y[jt]===null){y[jt]=Rt,St=jt;break}if(St===-1)break}const Vt=_[St];Vt&&Vt.connect(Rt)}}const tt=new A,ft=new A;function J(rt,_t,Rt){tt.setFromMatrixPosition(_t.matrixWorld),ft.setFromMatrixPosition(Rt.matrixWorld);const St=tt.distanceTo(ft),Vt=_t.projectionMatrix.elements,jt=Rt.projectionMatrix.elements,Wt=Vt[14]/(Vt[10]-1),ie=Vt[14]/(Vt[10]+1),ht=(Vt[9]+1)/Vt[5],xt=(Vt[9]-1)/Vt[5],N=(Vt[8]-1)/Vt[0],Ft=(jt[8]+1)/jt[0],dt=Wt*N,Ct=Wt*Ft,bt=St/(-N+Ft),Ht=bt*-N;if(_t.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Ht),rt.translateZ(bt),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Vt[10]===-1)rt.projectionMatrix.copy(_t.projectionMatrix),rt.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{const Lt=Wt+bt,b=ie+bt,x=dt-Ht,O=Ct+(St-Ht),V=ht*ie/b*Lt,$=xt*ie/b*Lt;rt.projectionMatrix.makePerspective(x,O,V,$,Lt,b),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function Et(rt,_t){_t===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(_t.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let _t=rt.near,Rt=rt.far;v.texture!==null&&(v.depthNear>0&&(_t=v.depthNear),v.depthFar>0&&(Rt=v.depthFar)),S.near=k.near=U.near=_t,S.far=k.far=U.far=Rt,(I!==S.near||Y!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,Y=S.far),U.layers.mask=rt.layers.mask|2,k.layers.mask=rt.layers.mask|4,S.layers.mask=U.layers.mask|k.layers.mask;const St=rt.parent,Vt=S.cameras;Et(S,St);for(let jt=0;jt<Vt.length;jt++)Et(Vt[jt],St);Vt.length===2?J(S,U,k):S.projectionMatrix.copy(U.projectionMatrix),Pt(rt,S,St)};function Pt(rt,_t,Rt){Rt===null?rt.matrix.copy(_t.matrixWorld):(rt.matrix.copy(Rt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(_t.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(_t.projectionMatrix),rt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Aa*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let yt=null;function zt(rt,_t){if(h=_t.getViewerPose(c||r),g=_t,h!==null){const Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let St=!1;Rt.length!==S.cameras.length&&(S.cameras.length=0,St=!0);for(let jt=0;jt<Rt.length;jt++){const Wt=Rt[jt];let ie=null;if(d!==null)ie=d.getViewport(Wt);else{const xt=u.getViewSubImage(f,Wt);ie=xt.viewport,jt===0&&(t.setRenderTargetTextures(M,xt.colorTexture,f.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(M))}let ht=w[jt];ht===void 0&&(ht=new bn,ht.layers.enable(jt),ht.viewport=new Re,w[jt]=ht),ht.matrix.fromArray(Wt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Wt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ie.x,ie.y,ie.width,ie.height),jt===0&&(S.matrix.copy(ht.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),St===!0&&S.cameras.push(ht)}const Vt=s.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")){const jt=u.getDepthInformation(Rt[0]);jt&&jt.isValid&&jt.texture&&v.init(t,jt,s.renderState)}}for(let Rt=0;Rt<_.length;Rt++){const St=y[Rt],Vt=_[Rt];St!==null&&Vt!==void 0&&Vt.update(St,_t,c||r)}yt&&yt(rt,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),g=null}const Zt=new Tf;Zt.setAnimationLoop(zt),this.setAnimationLoop=function(rt){yt=rt},this.dispose=function(){}}}const Ls=new Wn,Q2=new ce;function tx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),_=M.envMap,y=M.envMapRotation;_&&(m.envMap.value=_,Ls.copy(y),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),m.envMapRotation.value.setFromMatrix4(Q2.makeRotationFromEuler(Ls)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ex(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const y=_.program;n.uniformBlockBinding(M,y)}function c(M,_){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",m));const R=_.program;n.updateUBOMapping(M,R);const C=t.render.frame;o[M.id]!==C&&(f(M),o[M.id]=C)}function h(M){const _=u();M.__bindingPointIndex=_;const y=i.createBuffer(),R=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const _=s[M.id],y=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,U=y.length;C<U;C++){const k=Array.isArray(y[C])?y[C]:[y[C]];for(let w=0,S=k.length;w<S;w++){const I=k[w];if(d(I,C,w,R)===!0){const Y=I.__offset,q=Array.isArray(I.value)?I.value:[I.value];let nt=0;for(let at=0;at<q.length;at++){const tt=q[at],ft=v(tt);typeof tt=="number"||typeof tt=="boolean"?(I.__data[0]=tt,i.bufferSubData(i.UNIFORM_BUFFER,Y+nt,I.__data)):tt.isMatrix3?(I.__data[0]=tt.elements[0],I.__data[1]=tt.elements[1],I.__data[2]=tt.elements[2],I.__data[3]=0,I.__data[4]=tt.elements[3],I.__data[5]=tt.elements[4],I.__data[6]=tt.elements[5],I.__data[7]=0,I.__data[8]=tt.elements[6],I.__data[9]=tt.elements[7],I.__data[10]=tt.elements[8],I.__data[11]=0):(tt.toArray(I.__data,nt),nt+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,_,y,R){const C=M.value,U=_+"_"+y;if(R[U]===void 0)return typeof C=="number"||typeof C=="boolean"?R[U]=C:R[U]=C.clone(),!0;{const k=R[U];if(typeof C=="number"||typeof C=="boolean"){if(k!==C)return R[U]=C,!0}else if(k.equals(C)===!1)return k.copy(C),!0}return!1}function g(M){const _=M.uniforms;let y=0;const R=16;for(let U=0,k=_.length;U<k;U++){const w=Array.isArray(_[U])?_[U]:[_[U]];for(let S=0,I=w.length;S<I;S++){const Y=w[S],q=Array.isArray(Y.value)?Y.value:[Y.value];for(let nt=0,at=q.length;nt<at;nt++){const tt=q[nt],ft=v(tt),J=y%R,Et=J%ft.boundary,Pt=J+Et;y+=Et,Pt!==0&&R-Pt<ft.storage&&(y+=R-Pt),Y.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=y,y+=ft.storage}}}const C=y%R;return C>0&&(y+=R-C),M.__size=y,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}class nx{constructor(t={}){const{canvas:e=qp(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=bs,this.toneMappingExposure=1;const y=this;let R=!1,C=0,U=0,k=null,w=-1,S=null;const I=new Re,Y=new Re;let q=null;const nt=new Dt(0);let at=0,tt=e.width,ft=e.height,J=1,Et=null,Pt=null;const yt=new Re(0,0,tt,ft),zt=new Re(0,0,tt,ft);let Zt=!1;const rt=new hh;let _t=!1,Rt=!1;const St=new ce,Vt=new ce,jt=new A,Wt=new Re,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function xt(){return k===null?J:1}let N=n;function Ft(T,W){return e.getContext(T,W)}try{const T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${th}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),N===null){const W="webgl2";if(N=Ft(W,T),N===null)throw Ft(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let dt,Ct,bt,Ht,Lt,b,x,O,V,$,G,E,F,H,ot,z,lt,vt,pt,mt,Gt,D,Q,L;function et(){dt=new lv(N),dt.init(),D=new q2(N,dt),Ct=new nv(N,dt,t,D),bt=new G2(N,dt),Ct.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),Ht=new uv(N),Lt=new C2,b=new X2(N,dt,bt,Lt,Ct,D,Ht),x=new sv(y),O=new av(y),V=new xm(N),Q=new tv(N,V),$=new cv(N,V,Ht,Q),G=new dv(N,$,V,Ht),pt=new fv(N,Ct,b),z=new iv(Lt),E=new R2(y,x,O,dt,Ct,Q,z),F=new tx(y,Lt),H=new L2,ot=new F2(dt),vt=new Qg(y,x,O,bt,G,d,l),lt=new V2(y,G,Ct),L=new ex(N,Ht,Ct,bt),mt=new ev(N,dt,Ht),Gt=new hv(N,dt,Ht),Ht.programs=E.programs,y.capabilities=Ct,y.extensions=dt,y.properties=Lt,y.renderLists=H,y.shadowMap=lt,y.state=bt,y.info=Ht}et();const B=new J2(y,N);this.xr=B,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=dt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=dt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(tt,ft,!1))},this.getSize=function(T){return T.set(tt,ft)},this.setSize=function(T,W,it=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=T,ft=W,e.width=Math.floor(T*J),e.height=Math.floor(W*J),it===!0&&(e.style.width=T+"px",e.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(tt*J,ft*J).floor()},this.setDrawingBufferSize=function(T,W,it){tt=T,ft=W,J=it,e.width=Math.floor(T*it),e.height=Math.floor(W*it),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(yt)},this.setViewport=function(T,W,it,st){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,W,it,st),bt.viewport(I.copy(yt).multiplyScalar(J).round())},this.getScissor=function(T){return T.copy(zt)},this.setScissor=function(T,W,it,st){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,W,it,st),bt.scissor(Y.copy(zt).multiplyScalar(J).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(T){bt.setScissorTest(Zt=T)},this.setOpaqueSort=function(T){Et=T},this.setTransparentSort=function(T){Pt=T},this.getClearColor=function(T){return T.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor.apply(vt,arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha.apply(vt,arguments)},this.clear=function(T=!0,W=!0,it=!0){let st=0;if(T){let X=!1;if(k!==null){const At=k.texture.format;X=At===lh||At===ah||At===rh}if(X){const At=k.texture.type,kt=At===Pi||At===Ys||At===pr||At===Do||At===ih||At===sh,Xt=vt.getClearColor(),qt=vt.getClearAlpha(),se=Xt.r,oe=Xt.g,Yt=Xt.b;kt?(g[0]=se,g[1]=oe,g[2]=Yt,g[3]=qt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=se,v[1]=oe,v[2]=Yt,v[3]=qt,N.clearBufferiv(N.COLOR,0,v))}else st|=N.COLOR_BUFFER_BIT}W&&(st|=N.DEPTH_BUFFER_BIT),it&&(st|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),H.dispose(),ot.dispose(),Lt.dispose(),x.dispose(),O.dispose(),G.dispose(),Q.dispose(),L.dispose(),E.dispose(),B.dispose(),B.removeEventListener("sessionstart",Bt),B.removeEventListener("sessionend",Jt),ee.stop()};function Z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=Ht.autoReset,W=lt.enabled,it=lt.autoUpdate,st=lt.needsUpdate,X=lt.type;et(),Ht.autoReset=T,lt.enabled=W,lt.autoUpdate=it,lt.needsUpdate=st,lt.type=X}function wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Nt(T){const W=T.target;W.removeEventListener("dispose",Nt),te(W)}function te(T){he(T),Lt.remove(T)}function he(T){const W=Lt.get(T).programs;W!==void 0&&(W.forEach(function(it){E.releaseProgram(it)}),T.isShaderMaterial&&E.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,it,st,X,At){W===null&&(W=ie);const kt=X.isMesh&&X.matrixWorld.determinant()<0,Xt=sd(T,W,it,st,X);bt.setMaterial(st,kt);let qt=it.index,se=1;if(st.wireframe===!0){if(qt=$.getWireframeAttribute(it),qt===void 0)return;se=2}const oe=it.drawRange,Yt=it.attributes.position;let ge=oe.start*se,Ne=(oe.start+oe.count)*se;At!==null&&(ge=Math.max(ge,At.start*se),Ne=Math.min(Ne,(At.start+At.count)*se)),qt!==null?(ge=Math.max(ge,0),Ne=Math.min(Ne,qt.count)):Yt!=null&&(ge=Math.max(ge,0),Ne=Math.min(Ne,Yt.count));const Oe=Ne-ge;if(Oe<0||Oe===1/0)return;Q.setup(X,st,Xt,it,qt);let An,be=mt;if(qt!==null&&(An=V.get(qt),be=Gt,be.setIndex(An)),X.isMesh)st.wireframe===!0?(bt.setLineWidth(st.wireframeLinewidth*xt()),be.setMode(N.LINES)):be.setMode(N.TRIANGLES);else if(X.isLine){let Kt=st.linewidth;Kt===void 0&&(Kt=1),bt.setLineWidth(Kt*xt()),X.isLineSegments?be.setMode(N.LINES):X.isLineLoop?be.setMode(N.LINE_LOOP):be.setMode(N.LINE_STRIP)}else X.isPoints?be.setMode(N.POINTS):X.isSprite&&be.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)be.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))be.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Kt=X._multiDrawStarts,Ii=X._multiDrawCounts,Me=X._multiDrawCount,Qn=qt?V.get(qt).bytesPerElement:1,no=Lt.get(st).currentProgram.getUniforms();for(let Un=0;Un<Me;Un++)no.setValue(N,"_gl_DrawID",Un),be.render(Kt[Un]/Qn,Ii[Un])}else if(X.isInstancedMesh)be.renderInstances(ge,Oe,X.count);else if(it.isInstancedBufferGeometry){const Kt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ii=Math.min(it.instanceCount,Kt);be.renderInstances(ge,Oe,Ii)}else be.render(ge,Oe)};function P(T,W,it){T.transparent===!0&&T.side===We&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,Jn(T,W,it),T.side=Ss,T.needsUpdate=!0,Jn(T,W,it),T.side=We):Jn(T,W,it)}this.compile=function(T,W,it=null){it===null&&(it=T),p=ot.get(it),p.init(W),_.push(p),it.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),T!==it&&T.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const st=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const At=X.material;if(At)if(Array.isArray(At))for(let kt=0;kt<At.length;kt++){const Xt=At[kt];P(Xt,it,X),st.add(Xt)}else P(At,it,X),st.add(At)}),_.pop(),p=null,st},this.compileAsync=function(T,W,it=null){const st=this.compile(T,W,it);return new Promise(X=>{function At(){if(st.forEach(function(kt){Lt.get(kt).currentProgram.isReady()&&st.delete(kt)}),st.size===0){X(T);return}setTimeout(At,10)}dt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let K=null;function Tt(T){K&&K(T)}function Bt(){ee.stop()}function Jt(){ee.start()}const ee=new Tf;ee.setAnimationLoop(Tt),typeof self<"u"&&ee.setContext(self),this.setAnimationLoop=function(T){K=T,B.setAnimationLoop(T),T===null?ee.stop():ee.start()},B.addEventListener("sessionstart",Bt),B.addEventListener("sessionend",Jt),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(W),W=B.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,W,k),p=ot.get(T,_.length),p.init(W),_.push(p),Vt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),rt.setFromProjectionMatrix(Vt),Rt=this.localClippingEnabled,_t=z.init(this.clippingPlanes,Rt),m=H.get(T,M.length),m.init(),M.push(m),B.enabled===!0&&B.isPresenting===!0){const At=y.xr.getDepthSensingMesh();At!==null&&Ce(At,W,-1/0,y.sortObjects)}Ce(T,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Et,Pt),ht=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,ht&&vt.addToRenderList(m,T),this.info.render.frame++,_t===!0&&z.beginShadows();const it=p.state.shadowsArray;lt.render(it,T,W),_t===!0&&z.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){const At=W.cameras;if(X.length>0)for(let kt=0,Xt=At.length;kt<Xt;kt++){const qt=At[kt];Ke(st,X,T,qt)}ht&&vt.render(T);for(let kt=0,Xt=At.length;kt<Xt;kt++){const qt=At[kt];je(m,T,qt,qt.viewport)}}else X.length>0&&Ke(st,X,T,W),ht&&vt.render(T),je(m,T,W);k!==null&&(b.updateMultisampleRenderTarget(k),b.updateRenderTargetMipmap(k)),T.isScene===!0&&T.onAfterRender(y,T,W),Q.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],_t===!0&&z.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ce(T,W,it,st){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||rt.intersectsSprite(T)){st&&Wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Vt);const kt=G.update(T),Xt=T.material;Xt.visible&&m.push(T,kt,Xt,it,Wt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||rt.intersectsObject(T))){const kt=G.update(T),Xt=T.material;if(st&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Wt.copy(T.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Wt.copy(kt.boundingSphere.center)),Wt.applyMatrix4(T.matrixWorld).applyMatrix4(Vt)),Array.isArray(Xt)){const qt=kt.groups;for(let se=0,oe=qt.length;se<oe;se++){const Yt=qt[se],ge=Xt[Yt.materialIndex];ge&&ge.visible&&m.push(T,kt,ge,it,Wt.z,Yt)}}else Xt.visible&&m.push(T,kt,Xt,it,Wt.z,null)}}const At=T.children;for(let kt=0,Xt=At.length;kt<Xt;kt++)Ce(At[kt],W,it,st)}function je(T,W,it,st){const X=T.opaque,At=T.transmissive,kt=T.transparent;p.setupLightsView(it),_t===!0&&z.setGlobalState(y.clippingPlanes,it),st&&bt.viewport(I.copy(st)),X.length>0&&Dn(X,W,it),At.length>0&&Dn(At,W,it),kt.length>0&&Dn(kt,W,it),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Ke(T,W,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new Gn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Ri:Pi,minFilter:Vs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const At=p.state.transmissionRenderTarget[st.id],kt=st.viewport||I;At.setSize(kt.z,kt.w);const Xt=y.getRenderTarget();y.setRenderTarget(At),y.getClearColor(nt),at=y.getClearAlpha(),at<1&&y.setClearColor(16777215,.5),y.clear(),ht&&vt.render(it);const qt=y.toneMapping;y.toneMapping=bs;const se=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),_t===!0&&z.setGlobalState(y.clippingPlanes,st),Dn(T,it,st),b.updateMultisampleRenderTarget(At),b.updateRenderTargetMipmap(At),dt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Yt=0,ge=W.length;Yt<ge;Yt++){const Ne=W[Yt],Oe=Ne.object,An=Ne.geometry,be=Ne.material,Kt=Ne.group;if(be.side===We&&Oe.layers.test(st.layers)){const Ii=be.side;be.side=wn,be.needsUpdate=!0,eo(Oe,it,st,An,be,Kt),be.side=Ii,be.needsUpdate=!0,oe=!0}}oe===!0&&(b.updateMultisampleRenderTarget(At),b.updateRenderTargetMipmap(At))}y.setRenderTarget(Xt),y.setClearColor(nt,at),se!==void 0&&(st.viewport=se),y.toneMapping=qt}function Dn(T,W,it){const st=W.isScene===!0?W.overrideMaterial:null;for(let X=0,At=T.length;X<At;X++){const kt=T[X],Xt=kt.object,qt=kt.geometry,se=st===null?kt.material:st,oe=kt.group;Xt.layers.test(it.layers)&&eo(Xt,W,it,qt,se,oe)}}function eo(T,W,it,st,X,At){T.onBeforeRender(y,W,it,st,X,At),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(y,W,it,st,T,At),X.transparent===!0&&X.side===We&&X.forceSinglePass===!1?(X.side=wn,X.needsUpdate=!0,y.renderBufferDirect(it,W,st,X,T,At),X.side=Ss,X.needsUpdate=!0,y.renderBufferDirect(it,W,st,X,T,At),X.side=We):y.renderBufferDirect(it,W,st,X,T,At),T.onAfterRender(y,W,it,st,X,At)}function Jn(T,W,it){W.isScene!==!0&&(W=ie);const st=Lt.get(T),X=p.state.lights,At=p.state.shadowsArray,kt=X.state.version,Xt=E.getParameters(T,X.state,At,W,it),qt=E.getProgramCacheKey(Xt);let se=st.programs;st.environment=T.isMeshStandardMaterial?W.environment:null,st.fog=W.fog,st.envMap=(T.isMeshStandardMaterial?O:x).get(T.envMap||st.environment),st.envMapRotation=st.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,se===void 0&&(T.addEventListener("dispose",Nt),se=new Map,st.programs=se);let oe=se.get(qt);if(oe!==void 0){if(st.currentProgram===oe&&st.lightsStateVersion===kt)return Ch(T,Xt),oe}else Xt.uniforms=E.getUniforms(T),T.onBeforeCompile(Xt,y),oe=E.acquireProgram(Xt,qt),se.set(qt,oe),st.uniforms=Xt.uniforms;const Yt=st.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Yt.clippingPlanes=z.uniform),Ch(T,Xt),st.needsLights=rd(T),st.lightsStateVersion=kt,st.needsLights&&(Yt.ambientLightColor.value=X.state.ambient,Yt.lightProbe.value=X.state.probe,Yt.directionalLights.value=X.state.directional,Yt.directionalLightShadows.value=X.state.directionalShadow,Yt.spotLights.value=X.state.spot,Yt.spotLightShadows.value=X.state.spotShadow,Yt.rectAreaLights.value=X.state.rectArea,Yt.ltc_1.value=X.state.rectAreaLTC1,Yt.ltc_2.value=X.state.rectAreaLTC2,Yt.pointLights.value=X.state.point,Yt.pointLightShadows.value=X.state.pointShadow,Yt.hemisphereLights.value=X.state.hemi,Yt.directionalShadowMap.value=X.state.directionalShadowMap,Yt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Yt.spotShadowMap.value=X.state.spotShadowMap,Yt.spotLightMatrix.value=X.state.spotLightMatrix,Yt.spotLightMap.value=X.state.spotLightMap,Yt.pointShadowMap.value=X.state.pointShadowMap,Yt.pointShadowMatrix.value=X.state.pointShadowMatrix),st.currentProgram=oe,st.uniformsList=null,oe}function Rh(T){if(T.uniformsList===null){const W=T.currentProgram.getUniforms();T.uniformsList=ya.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Ch(T,W){const it=Lt.get(T);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.batchingColor=W.batchingColor,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.instancingMorph=W.instancingMorph,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function sd(T,W,it,st,X){W.isScene!==!0&&(W=ie),b.resetTextureUnits();const At=W.fog,kt=st.isMeshStandardMaterial?W.environment:null,Xt=k===null?y.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Bo,qt=(st.isMeshStandardMaterial?O:x).get(st.envMap||kt),se=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,oe=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Yt=!!it.morphAttributes.position,ge=!!it.morphAttributes.normal,Ne=!!it.morphAttributes.color;let Oe=bs;st.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Oe=y.toneMapping);const An=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,be=An!==void 0?An.length:0,Kt=Lt.get(st),Ii=p.state.lights;if(_t===!0&&(Rt===!0||T!==S)){const Xn=T===S&&st.id===w;z.setState(st,T,Xn)}let Me=!1;st.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Ii.state.version||Kt.outputColorSpace!==Xt||X.isBatchedMesh&&Kt.batching===!1||!X.isBatchedMesh&&Kt.batching===!0||X.isBatchedMesh&&Kt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Kt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Kt.instancing===!1||!X.isInstancedMesh&&Kt.instancing===!0||X.isSkinnedMesh&&Kt.skinning===!1||!X.isSkinnedMesh&&Kt.skinning===!0||X.isInstancedMesh&&Kt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Kt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Kt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Kt.instancingMorph===!1&&X.morphTexture!==null||Kt.envMap!==qt||st.fog===!0&&Kt.fog!==At||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==z.numPlanes||Kt.numIntersection!==z.numIntersection)||Kt.vertexAlphas!==se||Kt.vertexTangents!==oe||Kt.morphTargets!==Yt||Kt.morphNormals!==ge||Kt.morphColors!==Ne||Kt.toneMapping!==Oe||Kt.morphTargetsCount!==be)&&(Me=!0):(Me=!0,Kt.__version=st.version);let Qn=Kt.currentProgram;Me===!0&&(Qn=Jn(st,W,X));let no=!1,Un=!1,qo=!1;const ze=Qn.getUniforms(),ui=Kt.uniforms;if(bt.useProgram(Qn.program)&&(no=!0,Un=!0,qo=!0),st.id!==w&&(w=st.id,Un=!0),no||S!==T){bt.buffers.depth.getReversed()?(St.copy(T.projectionMatrix),$p(St),jp(St),ze.setValue(N,"projectionMatrix",St)):ze.setValue(N,"projectionMatrix",T.projectionMatrix),ze.setValue(N,"viewMatrix",T.matrixWorldInverse);const Ki=ze.map.cameraPosition;Ki!==void 0&&Ki.setValue(N,jt.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&ze.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ze.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Un=!0,qo=!0)}if(X.isSkinnedMesh){ze.setOptional(N,X,"bindMatrix"),ze.setOptional(N,X,"bindMatrixInverse");const Xn=X.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),ze.setValue(N,"boneTexture",Xn.boneTexture,b))}X.isBatchedMesh&&(ze.setOptional(N,X,"batchingTexture"),ze.setValue(N,"batchingTexture",X._matricesTexture,b),ze.setOptional(N,X,"batchingIdTexture"),ze.setValue(N,"batchingIdTexture",X._indirectTexture,b),ze.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&ze.setValue(N,"batchingColorTexture",X._colorsTexture,b));const Yo=it.morphAttributes;if((Yo.position!==void 0||Yo.normal!==void 0||Yo.color!==void 0)&&pt.update(X,it,Qn),(Un||Kt.receiveShadow!==X.receiveShadow)&&(Kt.receiveShadow=X.receiveShadow,ze.setValue(N,"receiveShadow",X.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(ui.envMap.value=qt,ui.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&W.environment!==null&&(ui.envMapIntensity.value=W.environmentIntensity),Un&&(ze.setValue(N,"toneMappingExposure",y.toneMappingExposure),Kt.needsLights&&od(ui,qo),At&&st.fog===!0&&F.refreshFogUniforms(ui,At),F.refreshMaterialUniforms(ui,st,J,ft,p.state.transmissionRenderTarget[T.id]),ya.upload(N,Rh(Kt),ui,b)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(ya.upload(N,Rh(Kt),ui,b),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ze.setValue(N,"center",X.center),ze.setValue(N,"modelViewMatrix",X.modelViewMatrix),ze.setValue(N,"normalMatrix",X.normalMatrix),ze.setValue(N,"modelMatrix",X.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Xn=st.uniformsGroups;for(let Ki=0,Zi=Xn.length;Ki<Zi;Ki++){const Ph=Xn[Ki];L.update(Ph,Qn),L.bind(Ph,Qn)}}return Qn}function od(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function rd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,W,it){Lt.get(T.texture).__webglTexture=W,Lt.get(T.depthTexture).__webglTexture=it;const st=Lt.get(T);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=it===void 0,st.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,W){const it=Lt.get(T);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,it=0){k=T,C=W,U=it;let st=!0,X=null,At=!1,kt=!1;if(T){const qt=Lt.get(T);if(qt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(N.FRAMEBUFFER,null),st=!1;else if(qt.__webglFramebuffer===void 0)b.setupRenderTarget(T);else if(qt.__hasExternalTextures)b.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Yt=T.depthTexture;if(qt.__boundDepthTexture!==Yt){if(Yt!==null&&Lt.has(Yt)&&(T.width!==Yt.image.width||T.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(T)}}const se=T.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(kt=!0);const oe=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(oe[W])?X=oe[W][it]:X=oe[W],At=!0):T.samples>0&&b.useMultisampledRTT(T)===!1?X=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(oe)?X=oe[it]:X=oe,I.copy(T.viewport),Y.copy(T.scissor),q=T.scissorTest}else I.copy(yt).multiplyScalar(J).floor(),Y.copy(zt).multiplyScalar(J).floor(),q=Zt;if(bt.bindFramebuffer(N.FRAMEBUFFER,X)&&st&&bt.drawBuffers(T,X),bt.viewport(I),bt.scissor(Y),bt.setScissorTest(q),At){const qt=Lt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,qt.__webglTexture,it)}else if(kt){const qt=Lt.get(T.texture),se=W||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,it||0,se)}w=-1},this.readRenderTargetPixels=function(T,W,it,st,X,At,kt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(Xt=Xt[kt]),Xt){bt.bindFramebuffer(N.FRAMEBUFFER,Xt);try{const qt=T.texture,se=qt.format,oe=qt.type;if(!Ct.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-st&&it>=0&&it<=T.height-X&&N.readPixels(W,it,st,X,D.convert(se),D.convert(oe),At)}finally{const qt=k!==null?Lt.get(k).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(T,W,it,st,X,At,kt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&kt!==void 0&&(Xt=Xt[kt]),Xt){const qt=T.texture,se=qt.format,oe=qt.type;if(!Ct.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=T.width-st&&it>=0&&it<=T.height-X){bt.bindFramebuffer(N.FRAMEBUFFER,Xt);const Yt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.bufferData(N.PIXEL_PACK_BUFFER,At.byteLength,N.STREAM_READ),N.readPixels(W,it,st,X,D.convert(se),D.convert(oe),0);const ge=k!==null?Lt.get(k).__webglFramebuffer:null;bt.bindFramebuffer(N.FRAMEBUFFER,ge);const Ne=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Yp(N,Ne,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Yt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,At),N.deleteBuffer(Yt),N.deleteSync(Ne),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,W=null,it=0){T.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1]);const st=Math.pow(2,-it),X=Math.floor(T.image.width*st),At=Math.floor(T.image.height*st),kt=W!==null?W.x:0,Xt=W!==null?W.y:0;b.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,it,0,0,kt,Xt,X,At),bt.unbindTexture()},this.copyTextureToTexture=function(T,W,it=null,st=null,X=0){T.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,T=arguments[1],W=arguments[2],X=arguments[3]||0,it=null);let At,kt,Xt,qt,se,oe,Yt,ge,Ne;const Oe=T.isCompressedTexture?T.mipmaps[X]:T.image;it!==null?(At=it.max.x-it.min.x,kt=it.max.y-it.min.y,Xt=it.isBox3?it.max.z-it.min.z:1,qt=it.min.x,se=it.min.y,oe=it.isBox3?it.min.z:0):(At=Oe.width,kt=Oe.height,Xt=Oe.depth||1,qt=0,se=0,oe=0),st!==null?(Yt=st.x,ge=st.y,Ne=st.z):(Yt=0,ge=0,Ne=0);const An=D.convert(W.format),be=D.convert(W.type);let Kt;W.isData3DTexture?(b.setTexture3D(W,0),Kt=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(b.setTexture2DArray(W,0),Kt=N.TEXTURE_2D_ARRAY):(b.setTexture2D(W,0),Kt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);const Ii=N.getParameter(N.UNPACK_ROW_LENGTH),Me=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Qn=N.getParameter(N.UNPACK_SKIP_PIXELS),no=N.getParameter(N.UNPACK_SKIP_ROWS),Un=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Oe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Oe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qt),N.pixelStorei(N.UNPACK_SKIP_ROWS,se),N.pixelStorei(N.UNPACK_SKIP_IMAGES,oe);const qo=T.isDataArrayTexture||T.isData3DTexture,ze=W.isDataArrayTexture||W.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const ui=Lt.get(T),Yo=Lt.get(W),Xn=Lt.get(ui.__renderTarget),Ki=Lt.get(Yo.__renderTarget);bt.bindFramebuffer(N.READ_FRAMEBUFFER,Xn.__webglFramebuffer),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ki.__webglFramebuffer);for(let Zi=0;Zi<Xt;Zi++)qo&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,X,oe+Zi),T.isDepthTexture?(ze&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(W).__webglTexture,X,Ne+Zi),N.blitFramebuffer(qt,se,At,kt,Yt,ge,At,kt,N.DEPTH_BUFFER_BIT,N.NEAREST)):ze?N.copyTexSubImage3D(Kt,X,Yt,ge,Ne+Zi,qt,se,At,kt):N.copyTexSubImage2D(Kt,X,Yt,ge,Ne+Zi,qt,se,At,kt);bt.bindFramebuffer(N.READ_FRAMEBUFFER,null),bt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ze?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Kt,X,Yt,ge,Ne,At,kt,Xt,An,be,Oe.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(Kt,X,Yt,ge,Ne,At,kt,Xt,An,Oe.data):N.texSubImage3D(Kt,X,Yt,ge,Ne,At,kt,Xt,An,be,Oe):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,X,Yt,ge,At,kt,An,be,Oe.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,X,Yt,ge,Oe.width,Oe.height,An,Oe.data):N.texSubImage2D(N.TEXTURE_2D,X,Yt,ge,At,kt,An,be,Oe);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ii),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qn),N.pixelStorei(N.UNPACK_SKIP_ROWS,no),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Un),X===0&&W.generateMipmaps&&N.generateMipmap(Kt),bt.unbindTexture()},this.copyTextureToTexture3D=function(T,W,it=null,st=null,X=0){return T.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,st=arguments[1]||null,T=arguments[2],W=arguments[3],X=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,W,it,st,X)},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&b.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?b.setTextureCube(T,0):T.isData3DTexture?b.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?b.setTexture2DArray(T,0):b.setTexture2D(T,0),bt.unbindTexture()},this.resetState=function(){C=0,U=0,k=null,bt.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}class Wo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new Wo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Df extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ix extends fn{constructor(t=null,e=1,n=1,s,o,r,a,l,c=En,h=En,u,f){super(null,r,a,l,c,h,s,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hc extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const yo=new ce,Z0=new ce,Kr=[],J0=new Zs,sx=new ce,Qo=new Ut,tr=new Js;class Ha extends Ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yo),J0.copy(t.boundingBox).applyMatrix4(yo),this.boundingBox.union(J0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Js),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yo),tr.copy(t.boundingSphere).applyMatrix4(yo),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,yo),Z0.multiplyMatrices(n,yo),Qo.matrixWorld=Z0,Qo.raycast(t,Kr);for(let r=0,a=Kr.length;r<a;r++){const l=Kr[r];l.instanceId=o,l.object=this,e.push(l)}Kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ix(new Float32Array(s*this.count),s,this.count,oh,Si));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Uf extends Qs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ca=new A,Pa=new A,Q0=new ce,er=new ch,Zr=new Js,Ll=new A,tu=new A;class dh extends Ve{constructor(t=new Ee,e=new Uf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Ca.fromBufferAttribute(e,s-1),Pa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ca.distanceTo(Pa);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=o,t.ray.intersectsSphere(Zr)===!1)return;Q0.copy(s).invert(),er.copy(t.ray).applyMatrix4(Q0);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),M=h.getX(v+1),_=Jr(this,t,er,l,p,M);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=Jr(this,t,er,l,v,m);p&&e.push(p)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let v=d,m=g-1;v<m;v+=c){const p=Jr(this,t,er,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Jr(this,t,er,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Jr(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(Ca.fromBufferAttribute(r,s),Pa.fromBufferAttribute(r,o),e.distanceSqToSegment(Ca,Pa,Ll,tu)>n)return;Ll.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ll);if(!(l<t.near||l>t.far))return{distance:l,point:tu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Nf extends Qs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const eu=new ce,Gc=new ch,Qr=new Js,ta=new A;class Ga extends Ve{constructor(t=new Ee,e=new Nf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=o,t.ray.intersectsSphere(Qr)===!1)return;eu.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(eu);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);ta.fromBufferAttribute(u,m),nu(ta,m,l,s,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let g=f,v=d;g<v;g++)ta.fromBufferAttribute(u,g),nu(ta,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function nu(i,t,e,n,s,o,r){const a=Gc.distanceSqToPoint(i);if(a<e){const l=new A;Gc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ox extends fn{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Li{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],f=n[s+1]-h,d=(r-h)/f;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new ut:new A);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,s=[],o=[],r=[],a=new A,l=new ce;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new A)}o[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(hn(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,g))}r[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(hn(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ph extends Li{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class rx extends ph{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function mh(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let f=(r-o)/c-(a-o)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+u)+(l-a)/u;f*=h,d*=h,s(r,a,f,d)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const ea=new A,Il=new mh,Dl=new mh,Ul=new mh;class ax extends Li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(ea.subVectors(s[0],s[1]).add(s[0]),c=ea);const u=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(ea.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Il.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Dl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Ul.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Dl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ul.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Il.calc(l),Dl.calc(l),Ul.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function iu(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function lx(i,t){const e=1-i;return e*e*t}function cx(i,t){return 2*(1-i)*i*t}function hx(i,t){return i*i*t}function hr(i,t,e,n){return lx(i,t)+cx(i,e)+hx(i,n)}function ux(i,t){const e=1-i;return e*e*e*t}function fx(i,t){const e=1-i;return 3*e*e*i*t}function dx(i,t){return 3*(1-i)*i*i*t}function px(i,t){return i*i*i*t}function ur(i,t,e,n,s){return ux(i,t)+fx(i,e)+dx(i,n)+px(i,s)}class kf extends Li{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ur(t,s.x,o.x,r.x,a.x),ur(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mx extends Li{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ur(t,s.x,o.x,r.x,a.x),ur(t,s.y,o.y,r.y,a.y),ur(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ff extends Li{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gx extends Li{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Of extends Li{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(hr(t,s.x,o.x,r.x),hr(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vx extends Li{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(hr(t,s.x,o.x,r.x),hr(t,s.y,o.y,r.y),hr(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zf extends Li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(iu(a,l.x,c.x,h.x,u.x),iu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var Wc=Object.freeze({__proto__:null,ArcCurve:rx,CatmullRomCurve3:ax,CubicBezierCurve:kf,CubicBezierCurve3:mx,EllipseCurve:ph,LineCurve:Ff,LineCurve3:gx,QuadraticBezierCurve:Of,QuadraticBezierCurve3:vx,SplineCurve:zf});class xx extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Wc[s.type]().fromJSON(s))}return this}}class Xc extends xx{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ff(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Of(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new kf(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new zf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const c=new ph(t,e,n,s,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class In extends Ee{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=hn(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new A,f=new ut,d=new A,g=new A,v=new A;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=e;M++){const _=n+M*h*s,y=Math.sin(_),R=Math.cos(_);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*y,u.y=t[C].y,u.z=t[C].x*R,r.push(u.x,u.y,u.z),f.x=M/e,f.y=C/(t.length-1),a.push(f.x,f.y);const U=l[3*C+0]*y,k=l[3*C+1],w=l[3*C+0]*R;c.push(U,k,w)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const y=_+M*t.length,R=y,C=y+t.length,U=y+t.length+1,k=y+1;o.push(R,C,k),o.push(U,k,C)}this.setIndex(o),this.setAttribute("position",new ne(r,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.points,t.segments,t.phiStart,t.phiLength)}}class qi extends In{constructor(t=1,e=1,n=4,s=8){const o=new Xc;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new qi(t.radius,t.length,t.capSegments,t.radialSegments)}}class ws extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new A,h=new ut;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qt extends Ee{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;M(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function M(){const y=new A,R=new A;let C=0;const U=(e-t)/n;for(let k=0;k<=o;k++){const w=[],S=k/o,I=S*(e-t)+t;for(let Y=0;Y<=s;Y++){const q=Y/s,nt=q*l+a,at=Math.sin(nt),tt=Math.cos(nt);R.x=I*at,R.y=-S*n+m,R.z=I*tt,u.push(R.x,R.y,R.z),y.set(at,U,tt).normalize(),f.push(y.x,y.y,y.z),d.push(q,1-S),w.push(g++)}v.push(w)}for(let k=0;k<s;k++)for(let w=0;w<o;w++){const S=v[w][k],I=v[w+1][k],Y=v[w+1][k+1],q=v[w][k+1];(t>0||w!==0)&&(h.push(S,I,q),C+=3),(e>0||w!==o-1)&&(h.push(I,Y,q),C+=3)}c.addGroup(p,C,0),p+=C}function _(y){const R=g,C=new ut,U=new A;let k=0;const w=y===!0?t:e,S=y===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const I=g;for(let Y=0;Y<=s;Y++){const nt=Y/s*l+a,at=Math.cos(nt),tt=Math.sin(nt);U.x=w*tt,U.y=m*S,U.z=w*at,u.push(U.x,U.y,U.z),f.push(0,S,0),C.x=at*.5+.5,C.y=tt*.5*S+.5,d.push(C.x,C.y),g++}for(let Y=0;Y<s;Y++){const q=R+Y,nt=I+Y;y===!0?h.push(nt,nt+1,q):h.push(nt+1,nt,q),k+=3}c.addGroup(p,k,y===!0?1:2),p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ze extends Qt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ze(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gh extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(o.slice(),3)),this.setAttribute("uv",new ne(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const _=new A,y=new A,R=new A;for(let C=0;C<e.length;C+=3)d(e[C+0],_),d(e[C+1],y),d(e[C+2],R),l(_,y,R,M)}function l(M,_,y,R){const C=R+1,U=[];for(let k=0;k<=C;k++){U[k]=[];const w=M.clone().lerp(y,k/C),S=_.clone().lerp(y,k/C),I=C-k;for(let Y=0;Y<=I;Y++)Y===0&&k===C?U[k][Y]=w:U[k][Y]=w.clone().lerp(S,Y/I)}for(let k=0;k<C;k++)for(let w=0;w<2*(C-k)-1;w++){const S=Math.floor(w/2);w%2===0?(f(U[k][S+1]),f(U[k+1][S]),f(U[k][S])):(f(U[k][S+1]),f(U[k+1][S+1]),f(U[k+1][S]))}}function c(M){const _=new A;for(let y=0;y<o.length;y+=3)_.x=o[y+0],_.y=o[y+1],_.z=o[y+2],_.normalize().multiplyScalar(M),o[y+0]=_.x,o[y+1]=_.y,o[y+2]=_.z}function h(){const M=new A;for(let _=0;_<o.length;_+=3){M.x=o[_+0],M.y=o[_+1],M.z=o[_+2];const y=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;r.push(y,1-R)}g(),u()}function u(){for(let M=0;M<r.length;M+=6){const _=r[M+0],y=r[M+2],R=r[M+4],C=Math.max(_,y,R),U=Math.min(_,y,R);C>.9&&U<.1&&(_<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),R<.2&&(r[M+4]+=1))}}function f(M){o.push(M.x,M.y,M.z)}function d(M,_){const y=M*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){const M=new A,_=new A,y=new A,R=new A,C=new ut,U=new ut,k=new ut;for(let w=0,S=0;w<o.length;w+=9,S+=6){M.set(o[w+0],o[w+1],o[w+2]),_.set(o[w+3],o[w+4],o[w+5]),y.set(o[w+6],o[w+7],o[w+8]),C.set(r[S+0],r[S+1]),U.set(r[S+2],r[S+3]),k.set(r[S+4],r[S+5]),R.copy(M).add(_).add(y).divideScalar(3);const I=m(R);v(C,S+0,M,I),v(U,S+2,_,I),v(k,S+4,y,I)}}function v(M,_,y,R){R<0&&M.x===1&&(r[_]=M.x-1),y.x===0&&y.z===0&&(r[_]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gh(t.vertices,t.indices,t.radius,t.details)}}class La extends gh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new La(t.radius,t.detail)}}class $s extends Xc{constructor(t){super(t),this.uuid=Ho(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Xc().fromJSON(s))}return this}}const _x={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Bf(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,f,d;if(n&&(o=wx(i,t,o,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return mr(o,r,e,a,l,d,0),r}};function Bf(i,t,e,n,s){let o,r;if(s===Nx(i,t,e,n)>0)for(o=t;o<e;o+=n)r=su(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=su(o,i[o],i[o+1],r);return r&&Wa(r,r.next)&&(vr(r),r=r.next),r}function js(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wa(e,e.next)||qe(e.prev,e,e.next)===0)){if(vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mr(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Cx(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?bx(i,n,s,o):yx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),vr(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=Mx(js(i),t,e),mr(i,t,e,n,s,o,2)):r===2&&Sx(i,t,e,n,s,o):mr(js(i),t,e,n,s,o,1);break}}}function yx(i){const t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,f=s>o?s>r?s:r:o>r?o:r,d=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Eo(s,a,o,l,r,c,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bx(i,t,e,n){const s=i.prev,o=i,r=i.next;if(qe(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,u=o.y,f=r.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=qc(d,g,t,e,n),M=qc(v,m,t,e,n);let _=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=M;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Eo(a,h,l,u,c,f,_.x,_.y)&&qe(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Eo(a,h,l,u,c,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&Eo(a,h,l,u,c,f,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Eo(a,h,l,u,c,f,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mx(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Wa(s,o)&&Vf(s,n,n.next,o)&&gr(s,o)&&gr(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),vr(n),vr(n.next),n=i=o),n=n.next}while(n!==i);return js(n)}function Sx(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ix(r,a)){let l=Hf(r,a);r=js(r,r.next),l=js(l,l.next),mr(r,t,e,n,s,o,0),mr(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function wx(i,t,e,n){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,c=Bf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Lx(c));for(s.sort(Ex),o=0;o<s.length;o++)e=Tx(s[o],e);return e}function Ex(i,t){return i.x-t.x}function Tx(i,t){const e=Ax(i,t);if(!e)return t;const n=Hf(e,i);return js(n,n.next),js(e,e.next)}function Ax(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Eo(r<c?o:n,r,l,c,r<c?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),gr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Rx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Rx(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function Cx(i,t,e,n){let s=i;do s.z===0&&(s.z=qc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Px(s)}function Px(i){let t,e,n,s,o,r,a,l,c=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,c*=2}while(r>1);return i}function qc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Eo(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Ix(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Dx(i,t)&&(gr(i,t)&&gr(t,i)&&Ux(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||Wa(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wa(i,t){return i.x===t.x&&i.y===t.y}function Vf(i,t,e,n){const s=ia(qe(i,t,e)),o=ia(qe(i,t,n)),r=ia(qe(e,n,i)),a=ia(qe(e,n,t));return!!(s!==o&&r!==a||s===0&&na(i,e,t)||o===0&&na(i,n,t)||r===0&&na(e,i,n)||a===0&&na(e,t,n))}function na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ia(i){return i>0?1:i<0?-1:0}function Dx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Vf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gr(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Ux(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hf(i,t){const e=new Yc(i.i,i.x,i.y),n=new Yc(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function su(i,t,e,n){const s=new Yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Nx(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Ms{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ms.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];ou(t),ru(n,t);let r=t.length;e.forEach(ou);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,ru(n,e[l]);const a=_x.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function ou(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ru(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Yi extends Ee{constructor(t=new $s([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:kx;let _,y=!1,R,C,U,k;p&&(_=p.getSpacedPoints(h),y=!0,f=!1,R=p.computeFrenetFrames(h,!1),C=new A,U=new A,k=new A),f||(m=0,d=0,g=0,v=0);const w=a.extractPoints(c);let S=w.shape;const I=w.holes;if(!Ms.isClockWise(S)){S=S.reverse();for(let ht=0,xt=I.length;ht<xt;ht++){const N=I[ht];Ms.isClockWise(N)&&(I[ht]=N.reverse())}}const q=Ms.triangulateShape(S,I),nt=S;for(let ht=0,xt=I.length;ht<xt;ht++){const N=I[ht];S=S.concat(N)}function at(ht,xt,N){return xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(xt,N)}const tt=S.length,ft=q.length;function J(ht,xt,N){let Ft,dt,Ct;const bt=ht.x-xt.x,Ht=ht.y-xt.y,Lt=N.x-ht.x,b=N.y-ht.y,x=bt*bt+Ht*Ht,O=bt*b-Ht*Lt;if(Math.abs(O)>Number.EPSILON){const V=Math.sqrt(x),$=Math.sqrt(Lt*Lt+b*b),G=xt.x-Ht/V,E=xt.y+bt/V,F=N.x-b/$,H=N.y+Lt/$,ot=((F-G)*b-(H-E)*Lt)/(bt*b-Ht*Lt);Ft=G+bt*ot-ht.x,dt=E+Ht*ot-ht.y;const z=Ft*Ft+dt*dt;if(z<=2)return new ut(Ft,dt);Ct=Math.sqrt(z/2)}else{let V=!1;bt>Number.EPSILON?Lt>Number.EPSILON&&(V=!0):bt<-Number.EPSILON?Lt<-Number.EPSILON&&(V=!0):Math.sign(Ht)===Math.sign(b)&&(V=!0),V?(Ft=-Ht,dt=bt,Ct=Math.sqrt(x)):(Ft=bt,dt=Ht,Ct=Math.sqrt(x/2))}return new ut(Ft/Ct,dt/Ct)}const Et=[];for(let ht=0,xt=nt.length,N=xt-1,Ft=ht+1;ht<xt;ht++,N++,Ft++)N===xt&&(N=0),Ft===xt&&(Ft=0),Et[ht]=J(nt[ht],nt[N],nt[Ft]);const Pt=[];let yt,zt=Et.concat();for(let ht=0,xt=I.length;ht<xt;ht++){const N=I[ht];yt=[];for(let Ft=0,dt=N.length,Ct=dt-1,bt=Ft+1;Ft<dt;Ft++,Ct++,bt++)Ct===dt&&(Ct=0),bt===dt&&(bt=0),yt[Ft]=J(N[Ft],N[Ct],N[bt]);Pt.push(yt),zt=zt.concat(yt)}for(let ht=0;ht<m;ht++){const xt=ht/m,N=d*Math.cos(xt*Math.PI/2),Ft=g*Math.sin(xt*Math.PI/2)+v;for(let dt=0,Ct=nt.length;dt<Ct;dt++){const bt=at(nt[dt],Et[dt],Ft);St(bt.x,bt.y,-N)}for(let dt=0,Ct=I.length;dt<Ct;dt++){const bt=I[dt];yt=Pt[dt];for(let Ht=0,Lt=bt.length;Ht<Lt;Ht++){const b=at(bt[Ht],yt[Ht],Ft);St(b.x,b.y,-N)}}}const Zt=g+v;for(let ht=0;ht<tt;ht++){const xt=f?at(S[ht],zt[ht],Zt):S[ht];y?(U.copy(R.normals[0]).multiplyScalar(xt.x),C.copy(R.binormals[0]).multiplyScalar(xt.y),k.copy(_[0]).add(U).add(C),St(k.x,k.y,k.z)):St(xt.x,xt.y,0)}for(let ht=1;ht<=h;ht++)for(let xt=0;xt<tt;xt++){const N=f?at(S[xt],zt[xt],Zt):S[xt];y?(U.copy(R.normals[ht]).multiplyScalar(N.x),C.copy(R.binormals[ht]).multiplyScalar(N.y),k.copy(_[ht]).add(U).add(C),St(k.x,k.y,k.z)):St(N.x,N.y,u/h*ht)}for(let ht=m-1;ht>=0;ht--){const xt=ht/m,N=d*Math.cos(xt*Math.PI/2),Ft=g*Math.sin(xt*Math.PI/2)+v;for(let dt=0,Ct=nt.length;dt<Ct;dt++){const bt=at(nt[dt],Et[dt],Ft);St(bt.x,bt.y,u+N)}for(let dt=0,Ct=I.length;dt<Ct;dt++){const bt=I[dt];yt=Pt[dt];for(let Ht=0,Lt=bt.length;Ht<Lt;Ht++){const b=at(bt[Ht],yt[Ht],Ft);y?St(b.x,b.y+_[h-1].y,_[h-1].x+N):St(b.x,b.y,u+N)}}}rt(),_t();function rt(){const ht=s.length/3;if(f){let xt=0,N=tt*xt;for(let Ft=0;Ft<ft;Ft++){const dt=q[Ft];Vt(dt[2]+N,dt[1]+N,dt[0]+N)}xt=h+m*2,N=tt*xt;for(let Ft=0;Ft<ft;Ft++){const dt=q[Ft];Vt(dt[0]+N,dt[1]+N,dt[2]+N)}}else{for(let xt=0;xt<ft;xt++){const N=q[xt];Vt(N[2],N[1],N[0])}for(let xt=0;xt<ft;xt++){const N=q[xt];Vt(N[0]+tt*h,N[1]+tt*h,N[2]+tt*h)}}n.addGroup(ht,s.length/3-ht,0)}function _t(){const ht=s.length/3;let xt=0;Rt(nt,xt),xt+=nt.length;for(let N=0,Ft=I.length;N<Ft;N++){const dt=I[N];Rt(dt,xt),xt+=dt.length}n.addGroup(ht,s.length/3-ht,1)}function Rt(ht,xt){let N=ht.length;for(;--N>=0;){const Ft=N;let dt=N-1;dt<0&&(dt=ht.length-1);for(let Ct=0,bt=h+m*2;Ct<bt;Ct++){const Ht=tt*Ct,Lt=tt*(Ct+1),b=xt+Ft+Ht,x=xt+dt+Ht,O=xt+dt+Lt,V=xt+Ft+Lt;jt(b,x,O,V)}}}function St(ht,xt,N){l.push(ht),l.push(xt),l.push(N)}function Vt(ht,xt,N){Wt(ht),Wt(xt),Wt(N);const Ft=s.length/3,dt=M.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);ie(dt[0]),ie(dt[1]),ie(dt[2])}function jt(ht,xt,N,Ft){Wt(ht),Wt(xt),Wt(Ft),Wt(xt),Wt(N),Wt(Ft);const dt=s.length/3,Ct=M.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);ie(Ct[0]),ie(Ct[1]),ie(Ct[3]),ie(Ct[1]),ie(Ct[2]),ie(Ct[3])}function Wt(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function ie(ht){o.push(ht.x),o.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fx(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wc[s.type]().fromJSON(s)),new Yi(n,t.options)}}const kx={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(o,r),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new ut(r,1-l),new ut(c,1-u),new ut(f,1-g),new ut(v,1-p)]:[new ut(a,1-l),new ut(h,1-u),new ut(d,1-g),new ut(m,1-p)]}};function Fx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vh extends Ee{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new A,g=new ut;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=o+m/n*r;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const M=p+m,_=M,y=M+n+1,R=M+n+2,C=M+1;a.push(_,y,C),a.push(y,R,C)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class xh extends Ee{constructor(t=new $s([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(r,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;Ms.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];Ms.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=Ms.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){const M=d[m];s.push(M.x,M.y,0),o.push(0,0,1),r.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){const M=v[m],_=M[0]+u,y=M[1]+u,R=M[2]+u;n.push(_,y,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Ox(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new xh(n,t.curveSegments)}}function Ox(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Be extends Ee{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new A,f=new A,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],_=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){const C=R/e;u.x=-t*Math.cos(s+C*o)*Math.sin(r+_*a),u.y=t*Math.cos(r+_*a),u.z=t*Math.sin(s+C*o)*Math.sin(r+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(C+y,1-_),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const _=h[p][M+1],y=h[p][M],R=h[p+1][M],C=h[p+1][M+1];(p!==0||r>0)&&d.push(_,y,C),(p!==n-1||l<Math.PI)&&d.push(y,R,C)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fe extends Ee{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new A,u=new A,f=new A;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*o,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;r.push(v,m,M),r.push(m,p,M)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class zx extends sn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class $t extends Qs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pf,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class au extends $t{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return hn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class yr extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class br extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Nl=new ce,lu=new A,cu=new A;class _h{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hh,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(lu),cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cu),e.updateMatrixWorld(),Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Bx extends _h{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Aa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ia extends yr{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Bx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const hu=new ce,nr=new A,kl=new A;class Vx extends _h{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(nr),kl.copy(n.position),kl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(kl),n.updateMatrixWorld(),s.makeTranslation(-nr.x,-nr.y,-nr.z),hu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu)}}class $i extends yr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Hx extends _h{constructor(){super(new uh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ks extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Hx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=uu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=uu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function uu(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);function Gf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,l=new Ee;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in o){const u=fu(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<r[h].length;++v)d.push(r[h][v][f]);const g=fu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function fu(i){let t,e,n,s=-1,o=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Xe(r,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else r.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ot=Math.PI*2,Wx=7,li=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Ue=(i,t)=>new Dt(i).multiplyScalar(t);function Fe(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}class Xa{items=new Set;add(t){return this.items.add(t),t}disposeAll(t){t.traverse(e=>{const n=e;n.geometry&&this.items.add(n.geometry);const s=n.material?Array.isArray(n.material)?n.material:[n.material]:[];for(const o of s){this.items.add(o);for(const a of Object.values(o))a instanceof fn&&this.items.add(a);const r=o.uniforms;if(r)for(const a of Object.values(r))a.value instanceof fn&&this.items.add(a.value)}e instanceof yr&&e.dispose()});for(const e of this.items)e.dispose();this.items.clear()}}function De(i,t,e,n,s=!0){const o=document.createElement("canvas");o.width=t,o.height=e;const r=o.getContext("2d");n(r,t,e);const a=new ox(o);return a.wrapS=a.wrapT=Ea,a.anisotropy=4,s&&(a.colorSpace=yn),i.add(a)}const $c=new Map;function Xx(){$c.clear()}function Hs(i,t,e,n){const s=`${i}:${t}:${e}:${n}`,o=$c.get(s);if(o)return o;const r=new Float32Array(i*i),a=Fe(t*7919+13);let l=1,c=0;for(let h=0;h<n;h++){const u=Math.min(i,e<<h),f=new Float32Array(u*u);for(let g=0;g<f.length;g++)f[g]=a();const d=u/i;for(let g=0;g<i;g++){const v=g*d,m=v|0,p=v-m,M=p*p*(3-2*p),_=m%u*u,y=(m+1)%u*u;for(let R=0;R<i;R++){const C=R*d,U=C|0,k=C-U,w=k*k*(3-2*k),S=U%u,I=(U+1)%u,Y=f[_+S]+(f[_+I]-f[_+S])*w,q=f[y+S]+(f[y+I]-f[y+S])*w;r[g*i+R]+=l*(Y+(q-Y)*M)}}c+=l,l*=.5}for(let h=0;h<r.length;h++)r[h]=Math.min(1,Math.max(0,(r[h]/c-.5)*1.9+.5));return $c.set(s,r),r}function du(i,t,e){const n=Fe(e),s=new Float32Array(t*t),o=new Float32Array(t*t);for(let a=0;a<s.length;a++)s[a]=.12+n()*.76,o[a]=.12+n()*.76;const r=new Float32Array(i*i);for(let a=0;a<i;a++){const l=a/i*t,c=l|0;for(let h=0;h<i;h++){const u=h/i*t,f=u|0;let d=9,g=9;for(let v=-1;v<=1;v++)for(let m=-1;m<=1;m++){const p=(f+m+t)%t,M=(c+v+t)%t,_=f+m+s[M*t+p]-u,y=c+v+o[M*t+p]-l,R=Math.sqrt(_*_+y*y);R<d?(g=d,d=R):R<g&&(g=R)}r[a*i+h]=g-d}}return r}function Ci(i,t,e,n,s,o,r,a=1,l=1,c){const h=Hs(t,e,n,s),u=i.createImageData(t,t),f=u.data;for(let d=0;d<t;d++){const g=d*l%t*t;for(let v=0;v<t;v++){const m=h[g+v*a%t],p=c?c[d*t+v]:1,M=(d*t+v)*4;f[M]=(o[0]+(r[0]-o[0])*m)*p,f[M+1]=(o[1]+(r[1]-o[1])*m)*p,f[M+2]=(o[2]+(r[2]-o[2])*m)*p,f[M+3]=255}}i.putImageData(u,0,0)}function Gs(i,t){const e=t.size??512;return De(i,e,e,n=>{Ci(n,e,t.seed,4,5,t.a,t.b,1,8);const s=Fe(t.seed+99),o=e/t.planks,r=e/256;for(let a=0;a<t.planks;a++){const l=a*o;n.fillStyle=s()<.5?`rgba(0,0,0,${s()*.28})`:`rgba(255,235,200,${s()*.1})`,n.fillRect(0,l,e,o),n.fillStyle="rgba(0,0,0,0.82)",n.fillRect(0,l,e,1.6*r),n.fillStyle="rgba(255,240,215,0.09)",n.fillRect(0,l+1.6*r,e,r);const c=1+(s()*2|0);for(let h=0;h<c;h++){const u=s()*e;n.fillStyle="rgba(0,0,0,0.75)",n.fillRect(u,l,1.4*r,o),n.fillStyle="rgba(8,6,5,0.9)";for(const f of[-5,5])for(const d of[.25,.75])n.beginPath(),n.arc(u+f*r,l+o*d,1.1*r,0,Ot),n.fill()}n.strokeStyle="rgba(0,0,0,0.18)",n.lineWidth=r*.7;for(let h=0;h<3;h++){const u=s()*e,f=l+s()*o;n.beginPath(),n.moveTo(u,f),n.lineTo(u+(20+s()*60)*r,f+(s()-.5)*3*r),n.stroke()}}})}function pu(i,t){const e=t.size??512;return De(i,e,e,n=>{Ci(n,e,t.seed,8,5,t.a,t.b);const s=Fe(t.seed+5),o=e/t.cols,r=e/t.rows,a=e/256;for(let l=0;l<t.rows;l++){const c=l%2?o/2:0;for(let h=-1;h<t.cols;h++){const u=h*o+c,f=l*r;if(n.fillStyle=s()<.5?`rgba(0,0,0,${s()*.3})`:`rgba(255,255,255,${s()*.08})`,n.fillRect(u,f,o,r),n.strokeStyle=t.mortar??"rgba(0,0,0,0.85)",n.lineWidth=2*a,n.strokeRect(u,f,o,r),n.strokeStyle="rgba(255,255,255,0.06)",n.lineWidth=a,n.strokeRect(u+2*a,f+2*a,o-4*a,r-4*a),s()<.3){n.strokeStyle="rgba(0,0,0,0.6)",n.lineWidth=a*.8,n.beginPath();let d=u+s()*o,g=f;n.moveTo(d,g);for(let v=0;v<5;v++)d+=(s()-.5)*o*.3,g+=r/5,n.lineTo(d,g);n.stroke()}}}})}function yh(i,t=0,e=128){return De(i,e,e,n=>{const s=n.createRadialGradient(e/2,e/2,t*e*.5,e/2,e/2,e/2);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.35,"rgba(255,255,255,0.38)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,e,e)})}function bh(i){return De(i,64,256,(t,e,n)=>{const s=t.createImageData(e,n);for(let o=0;o<n;o++)for(let r=0;r<e;r++){const a=r/(e-1),l=o/(n-1),c=Math.sin(a*Math.PI)**1.5,h=(1-l)**1.6*li(0,.06,l),u=(o*e+r)*4;s.data[u]=s.data[u+1]=s.data[u+2]=255*c*h,s.data[u+3]=255}t.putImageData(s,0,0)})}function Mn(i,t,e,n,s,o,r,a="bold"){let l=o;i.textAlign="center",i.textBaseline="middle";for(let c=0;c<12&&(i.font=`${a} ${l}px ${r}`,!(i.measureText(t).width<=s));c++)l*=.9;i.fillText(t,e,n)}const vn='"Rye", "Zilla Slab", Georgia, "Times New Roman", serif',qx=new ce,Yx=new ji,Fl=new Wn,$x=new A,Ol=new A,sa=new Dt,Wf=new A(0,1,0),Xf=new ut;function mu(i,t,e){return typeof t=="number"?Fl.set(0,t,0):Fl.set(t[0],t[1],t[2]),typeof e=="number"?Ol.set(e,e,e):Ol.set(e[0],e[1],e[2]),new ce().compose($x.set(i[0],i[1],i[2]),Yx.setFromEuler(Fl),Ol)}const gu=i=>Array.isArray(i)?new A(i[0],i[1],i[2]):i.clone();class le{constructor(t=.5){this.uvScale=t}parts=[];stack=[new ce];at(t,e,n,s=1,...o){const r=mu(t,e,s),a=[this,...o];for(const l of a)l.stack.push(l.stack[l.stack.length-1].clone().multiply(r));n();for(const l of a)l.stack.pop();return this}add(t,e={}){let n=t;t.index&&(n=t.toNonIndexed(),t.dispose());const s=e.m??mu(e.p??[0,0,0],e.r??0,e.s??1);n.applyMatrix4(qx.multiplyMatrices(this.stack[this.stack.length-1],s)),(e.flat||!n.attributes.normal)&&n.computeVertexNormals();const o=n.attributes.position,r=o.count;if(e.uv!=="keep"||!n.attributes.uv){const l=new Float32Array(r*2),c=o.array,h=this.uvScale;for(let u=0;u+2<r;u+=3){const f=u*3,d=c[f+3]-c[f],g=c[f+4]-c[f+1],v=c[f+5]-c[f+2],m=c[f+6]-c[f],p=c[f+7]-c[f+1],M=c[f+8]-c[f+2],_=Math.abs(g*M-v*p),y=Math.abs(v*m-d*M),R=Math.abs(d*p-g*m);for(let C=0;C<3;C++){const U=f+C*3,k=c[U],w=c[U+1],S=c[U+2];let I,Y;_>=y&&_>=R?(I=S,Y=w):y>=R?(I=k,Y=S):(I=k,Y=w),l[(u+C)*2]=I*h,l[(u+C)*2+1]=Y*h}}n.setAttribute("uv",new Xe(l,2))}sa.set(e.c??16777215);const a=new Float32Array(r*3);for(let l=0;l<r;l++)a[l*3]=sa.r,a[l*3+1]=sa.g,a[l*3+2]=sa.b;n.setAttribute("color",new Xe(a,3));for(const l of Object.keys(n.attributes))l!=="position"&&l!=="normal"&&l!=="uv"&&l!=="color"&&n.deleteAttribute(l);return n.morphAttributes={},this.parts.push(n),this}box(t,e,n,s,o,r,a,l=0){return this.add(new de(t,e,n),{p:[s,o+e/2,r],r:l,c:a})}cyl(t,e,n,s,o,r,a,l=10){return this.add(new Qt(t,e,n,l),{p:[s,o+n/2,r],c:a})}limb(t,e,n,s,o,r=6){const a=gu(t),l=gu(e).sub(a),c=l.length()||1e-4,h=a.addScaledVector(l,.5),u=new ji().setFromUnitVectors(Wf,l.normalize()),f=new ce().compose(h,u,new A(1,1,1));return this.add(new Qt(s,n,c,r),{m:f,c:o})}get count(){return this.parts.length}build(t,e=!1,n=!0){const s=Gf(this.parts,!1);if(!s)throw new Error("arena kit: merge failed");for(const r of this.parts)r.dispose();this.parts=[];const o=new Ut(s,t);return o.castShadow=e,o.receiveShadow=n,o}}function Bs(i,t,e=1){let n=i;i.index&&(n=i.toNonIndexed(),i.dispose());const s=n.attributes.position,o=(r,a,l,c)=>{const h=Math.sin(r*127.1+a*311.7+l*74.7+c*19.19+e*3.3)*43758.5453;return h-Math.floor(h)-.5};for(let r=0;r<s.count;r++){const a=Math.round(s.getX(r)*500)/500,l=Math.round(s.getY(r)*500)/500,c=Math.round(s.getZ(r)*500)/500;s.setXYZ(r,a+o(a,l,c,1)*t,l+o(a,l,c,2)*t,c+o(a,l,c,3)*t)}return n.computeVertexNormals(),n}function ir(i,t,e){const n=new $s;return n.moveTo(-i/2,0),n.lineTo(i/2,0),n.lineTo(i/2,t),n.quadraticCurveTo(i/2,t+e*.62,0,t+e),n.quadraticCurveTo(-i/2,t+e*.62,-i/2,t),n.lineTo(-i/2,0),n}function fr(i,t,e,n){const s=t.clone().sub(i).normalize(),o=Math.abs(s.y)>.95?new A(1,0,0):Wf,r=new A().crossVectors(s,o).normalize(),a=new A().crossVectors(s,r).normalize(),l=[],c=[],h=[];for(const f of[r,a]){const d=i.clone().addScaledVector(f,-e/2),g=i.clone().addScaledVector(f,e/2),v=t.clone().addScaledVector(f,n/2),m=t.clone().addScaledVector(f,-n/2);for(const[p,M,_]of[[d,0,1],[g,1,1],[v,1,0],[d,0,1],[v,1,0],[m,0,0]])l.push(p.x,p.y,p.z),c.push(M,_),h.push(0,1,0)}const u=new Ee;return u.setAttribute("position",new ne(l,3)),u.setAttribute("normal",new ne(h,3)),u.setAttribute("uv",new ne(c,2)),u}function qf(i){const t=[],e=[],n=[];for(const o of i){const r=o.y??.02,a=[[-1,-1,0,0],[-1,1,0,1],[1,1,1,1],[-1,-1,0,0],[1,1,1,1],[1,-1,1,0]];for(const[l,c,h,u]of a)t.push(o.x+l*o.r,r,o.z+c*o.r),e.push(h,u),n.push(0,1,0)}const s=new Ee;return s.setAttribute("position",new ne(t,3)),s.setAttribute("normal",new ne(n,3)),s.setAttribute("uv",new ne(e,2)),s}function Da(i){const t=Gf(i,!1);if(!t)throw new Error("arena kit: merge failed");for(const e of i)e.dispose();return t}function Yf(i,t,e,n,s,o=120){const r=Fe(n),a=[];let l=r(),c=0;for(let d=0;d<o;d++)c--<=0&&(l=r(),c=s?2+(r()*6|0):0),a.push(t+e*(s?l*l:l)+(s?r()*e*.04:0));if(!s)for(let d=0;d<2;d++)for(let g=0;g<o;g++)a[g]=(a[g]+a[(g+1)%o]+a[(g+o-1)%o])/3+(d?r()*e*.08:0);const h=[],u=[];for(let d=0;d<=o;d++){const g=d/o*Ot,v=Math.cos(g)*i,m=Math.sin(g)*i;h.push(v,-6,m,v,a[d%o],m),d<o&&u.push(d*2,d*2+1,d*2+2,d*2+1,d*2+3,d*2+2)}const f=new Ee;return f.setAttribute("position",new ne(h,3)),f.setIndex(u),f}function $f(i,t,e){const n=De(i,1024,512,e);n.wrapT=Ln;const s=new Ut(new Be(t,40,20),new ye({map:n,side:wn,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s.frustumCulled=!1,s}function oi(i,t,e=1){return new ye({map:i,color:t,opacity:e,transparent:!0,blending:Zn,depthWrite:!1,side:We,fog:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})}const jx=`
uniform float uTime, uSize, uSway, uGrow, uViewH, uPlume, uTwinkle, uTwSpeed;
uniform vec3 uCentre, uBox, uVel;
attribute vec4 aSeed;
varying float vAlpha;
void main() {
  vec3 p = position * uBox + uVel * uTime * (0.6 + 0.8 * aSeed.x);
  p.x += sin(uTime * (0.3 + aSeed.y) + aSeed.z * 6.283) * uSway;
  p.z += cos(uTime * (0.25 + aSeed.x * 0.7) + aSeed.w * 6.283) * uSway;
  p.y += sin(uTime * (0.2 + aSeed.w * 0.5) + aSeed.y * 6.283) * uSway * 0.4;
  vec3 lo = uCentre - 0.5 * uBox;
  vec3 q = mod(p - lo, uBox);
  vec3 h = q / uBox;
  float a = smoothstep(0.0, 0.1, h.x) * (1.0 - smoothstep(0.9, 1.0, h.x)) * smoothstep(0.0, 0.1, h.z) * (1.0 - smoothstep(0.9, 1.0, h.z));
  a *= mix(smoothstep(0.0, 0.06, h.y) * (1.0 - smoothstep(0.94, 1.0, h.y)), smoothstep(0.0, 0.12, h.y) * (1.0 - smoothstep(0.45, 1.0, h.y)), uPlume);
  vec4 mv = viewMatrix * vec4(lo + q, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = uSize * (0.5 + aSeed.z) * (1.0 + uGrow * h.y);
  gl_PointSize = size * projectionMatrix[1][1] * uViewH * 0.5 / max(0.1, -mv.z);
  a *= smoothstep(0.4, 1.6, -mv.z);
  a *= 1.0 - uTwinkle * (0.5 + 0.5 * sin(uTime * uTwSpeed * (0.6 + aSeed.y) + aSeed.x * 40.0));
  vAlpha = a;
}`,jf=`
uniform vec3 uColor;
uniform float uOpacity, uStreak;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a;
  if (uStreak > 0.0) {
    a = (1.0 - smoothstep(0.0, 1.0, abs(c.x) * 2.0 * uStreak)) * (1.0 - smoothstep(0.25, 0.5, abs(c.y)));
  } else {
    a = 1.0 - smoothstep(0.0, 1.0, length(c) * 2.0);
    a *= a;
  }
  gl_FragColor = vec4(uColor, a * vAlpha * uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class Gi{constructor(t){this.o=t;const e=Fe(t.seed),n=new Float32Array(t.count*3),s=new Float32Array(t.count*4);for(let a=0;a<n.length;a++)n[a]=e();for(let a=0;a<s.length;a++)s[a]=e();const o=new Ee;o.setAttribute("position",new Xe(n,3)),o.setAttribute("aSeed",new Xe(s,4)),this.anchored=!!t.anchor,t.anchor?this.centre.set(t.anchor[0],t.anchor[1],t.anchor[2]):this.centre.set(0,t.centreY,0);const r=new sn({uniforms:{uTime:{value:0},uSize:{value:t.size},uSway:{value:t.sway??0},uGrow:{value:t.grow??0},uViewH:{value:900},uPlume:{value:t.plume?1:0},uTwinkle:{value:t.twinkle??0},uTwSpeed:{value:t.twinkleSpeed??3},uCentre:{value:this.centre},uBox:{value:new A(t.box[0],t.box[1],t.box[2])},uVel:{value:new A(t.vel[0],t.vel[1],t.vel[2])},uColor:{value:Ue(t.color,t.intensity??1)},uOpacity:{value:t.opacity},uStreak:{value:t.streak??0}},vertexShader:jx,fragmentShader:jf,transparent:!0,depthWrite:!1,blending:t.additive?Zn:Wi});this.points=new Ga(o,r),this.points.frustumCulled=!1,this.points.renderOrder=5,this.points.onBeforeRender=a=>{r.uniforms.uViewH.value=a.getDrawingBufferSize(Xf).y}}points;centre=new A;anchored;set opacity(t){this.points.material.uniforms.uOpacity.value=t}update(t,e){this.points.material.uniforms.uTime.value=t,this.anchored||this.centre.set(e.x,this.o.centreY,e.z)}}const Kx=`
uniform float uSize, uGrow, uViewH;
attribute float aLife;
varying float vAlpha;
void main() {
  vec4 mv = viewMatrix * vec4(position, 1.0);
  gl_Position = aLife > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = uSize * (1.0 + (1.0 - aLife) * uGrow) * projectionMatrix[1][1] * uViewH * 0.5 / max(0.1, -mv.z);
  vAlpha = smoothstep(0.0, 0.12, 1.0 - aLife) * aLife;
}`;class Fo{constructor(t){this.o=t,this.rng=Fe(t.seed),this.pos=new Float32Array(t.max*3),this.vel=new Float32Array(t.max*3),this.life=new Float32Array(t.max);const e=new Ee;e.setAttribute("position",new Xe(this.pos,3).setUsage(s0)),e.setAttribute("aLife",new Xe(this.life,1).setUsage(s0));const n=new sn({uniforms:{uSize:{value:t.size},uGrow:{value:t.grow??1.5},uViewH:{value:900},uColor:{value:Ue(t.color,t.intensity??1)},uOpacity:{value:t.opacity??.6},uStreak:{value:0}},vertexShader:Kx,fragmentShader:jf,transparent:!0,depthWrite:!1,blending:t.additive?Zn:Wi});this.points=new Ga(e,n),this.points.frustumCulled=!1,this.points.renderOrder=6,this.points.onBeforeRender=s=>{n.uniforms.uViewH.value=s.getDrawingBufferSize(Xf).y}}points;pos;vel;life;head=0;active=!1;rng;emit(t,e,n,s){const o=this.rng;for(let r=0;r<e;r++){const a=this.head;this.head=(this.head+1)%this.o.max;const l=o()*Ot,c=n*(.25+.75*o());this.vel[a*3]=Math.cos(l)*c,this.vel[a*3+1]=s*(.3+o()),this.vel[a*3+2]=Math.sin(l)*c,this.pos[a*3]=t.x+(o()-.5)*.3,this.pos[a*3+1]=Math.max(.05,t.y+(o()-.5)*.3),this.pos[a*3+2]=t.z+(o()-.5)*.3,this.life[a]=.7+.3*o()}this.active=!0}update(t){if(!this.active)return;const e=this.o.gravity??2,n=Math.max(0,1-(this.o.drag??1.5)*t),s=t/(this.o.life??1.2);let o=!1;for(let r=0;r<this.o.max;r++){if(this.life[r]<=0)continue;this.life[r]-=s,o=!0;const a=r*3;this.vel[a]*=n,this.vel[a+1]=this.vel[a+1]*n-e*t,this.vel[a+2]*=n,this.pos[a]+=this.vel[a]*t,this.pos[a+1]=Math.max(.03,this.pos[a+1]+this.vel[a+1]*t),this.pos[a+2]+=this.vel[a+2]*t}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aLife.needsUpdate=!0,this.active=o}}const Zx=`
uniform float uTime, uGust;
attribute float aPhase;
varying float vH;
varying float vFl;
void main() {
  vec3 p = position;
  float h = p.y;
  float fl = sin(uTime * 11.0 + aPhase * 40.0) * 0.5 + sin(uTime * 17.3 + aPhase * 71.0) * 0.5;
  p.y *= 1.0 + 0.2 * fl;
  p.x += h * h * (0.14 * sin(uTime * 6.0 + aPhase * 20.0) + uGust * sin(uTime * 23.0 + aPhase * 9.0));
  p.z += h * h * (0.12 * cos(uTime * 5.3 + aPhase * 31.0) + uGust * cos(uTime * 19.0 + aPhase * 5.0));
  vH = h;
  vFl = fl;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
}`,Jx=`
uniform vec3 uCore, uOuter;
uniform float uIntensity;
varying float vH;
varying float vFl;
void main() {
  vec3 col = mix(uCore, uOuter, smoothstep(0.15, 0.95, vH)) * uIntensity * (0.86 + 0.14 * vFl);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class Qx{mesh;gust=0;constructor(t,e,n,s,o){const r=[[0,0],[.3,.12],[.36,.32],[.26,.6],[.1,.88],[0,1]].map(([f,d])=>new ut(f,d)),a=new In(r,6),l=Fe(o),c=new Float32Array(t.length);for(let f=0;f<c.length;f++)c[f]=l();a.setAttribute("aPhase",new Hc(c,1));const h=new sn({uniforms:{uTime:{value:0},uGust:{value:0},uCore:{value:new Dt(e)},uOuter:{value:new Dt(n)},uIntensity:{value:s}},vertexShader:Zx,fragmentShader:Jx});this.mesh=new Ha(a,h,t.length);const u=new ce;t.forEach((f,d)=>{u.makeScale(f.s,f.s*(1.1+l()*.5),f.s).setPosition(f.x,f.y,f.z),this.mesh.setMatrixAt(d,u)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.frustumCulled=!1}update(t,e){this.gust*=Math.exp(-3*t);const n=this.mesh.material.uniforms;n.uTime.value=e,n.uGust.value=this.gust}}const zl=new A;class qa{constructor(t,e=1.6,n=.5,s=.015,o=0,r=1){this.pivot=t,this.freq=e,this.damp=n,this.idle=s,this.phase=o,this.gain=r}ax=0;az=0;vx=0;vz=0;update(t,e){const n=this.freq*this.freq;this.vx+=(-n*this.ax-this.damp*this.vx)*t,this.vz+=(-n*this.az-this.damp*this.vz)*t,this.ax=Math.max(-.6,Math.min(.6,this.ax+this.vx*t)),this.az=Math.max(-.6,Math.min(.6,this.az+this.vz*t)),this.pivot.rotation.set(this.ax+this.idle*Math.sin(e*.7+this.phase),0,this.az+this.idle*Math.cos(e*.55+this.phase*1.7))}kick(t,e){this.pivot.getWorldPosition(zl);const n=zl.x-t.x,s=zl.z-t.z,o=n*n+s*s,r=Math.sqrt(o)||1,a=e*this.gain*1.4/(1+o/70);this.vz+=n/r*a,this.vx-=s/r*a}}function Ya(i,t,e,n){const s=new Ks(t,e);s.castShadow=!0,s.shadow.mapSize.set(2048,2048);const o=s.shadow.camera;return o.left=o.bottom=-9,o.right=o.top=9,o.near=.5,o.far=n.length()+26,o.updateProjectionMatrix(),s.shadow.bias=-5e-4,s.shadow.normalBias=.035,s.position.copy(n),i.add(s,s.target),s}function $a(i){return{id:i.id,group:i.group,radius:Wx,background:i.background,fog:i.fog,keyLight:i.keyLight,look:i.look,update(t,e,n){i.keyLight.position.copy(n).add(i.keyOffset),i.update(Math.min(Math.max(t,0),.05),e,n)},impact(t,e){i.impact(t,Math.min(1,Math.max(0,e)))},dispose(){i.tracker.disposeAll(i.group),i.group.clear()}}}const Qe=19,Pe=16,Fn=9.6,Cn=4.2,Le=9398869,ln=13214339,vu=16771535,Ie=4864048,Yn=14725722,oa=3945777,ra=15855079;function t_(i,t,e,n){const s=Fe(400+n);i.save(),i.translate(t,e),i.scale(1,512/660),i.fillStyle=["#d9c9a0","#cfbb8e","#dccfae","#c9b384"][n],i.fillRect(0,0,512,660);for(let h=0;h<900;h++)i.fillStyle=`rgba(60,36,14,${s()*.12})`,i.fillRect(s()*512,s()*660,1+s()*3,1+s()*3);i.strokeStyle="#1a120c",i.lineWidth=8,i.strokeRect(16,16,480,628),i.lineWidth=2,i.strokeRect(28,28,456,604);const o="#1a120c",r="#9e1018",a=["WANTED","VOTE EARLY","CAUCUS TONIGHT","REWARD"],l=["THE INCUMBENT","VOTE ETERNAL","NO SURVIVORS · NO RECOUNTS","FOR ONE HONEST BALLOT"],c=["DEAD OR RE-ELECTED","POLLS NEVER CLOSE","BALLOTS TAKEN IN BLOOD OR COIN","NONE HAS YET BEEN FOUND"];i.fillStyle=n===1?r:o,Mn(i,a[n],256,92,430,104,vn),i.fillStyle=o,i.fillRect(60,150,392,4),i.save(),i.translate(256,330),i.fillStyle=n===2?r:o,i.beginPath(),i.moveTo(-130,150),i.quadraticCurveTo(-120,60,-40,46),i.lineTo(40,46),i.quadraticCurveTo(120,60,130,150),i.closePath(),i.fill(),i.beginPath(),i.ellipse(0,-10,52,62,0,0,Ot),i.fill(),i.beginPath(),i.ellipse(0,-58,128,20,0,0,Ot),i.fill(),i.fillRect(-58,-128,116,72),i.fillStyle=["#d9c9a0","#cfbb8e","#dccfae","#c9b384"][n],i.fillRect(-58,-74,116,6),Mn(i,n===3?"$":"?",0,0,60,64,vn),i.restore(),i.fillStyle=o,i.fillRect(60,500,392,4),Mn(i,l[n],256,546,420,50,vn),i.fillStyle=r,Mn(i,c[n],256,606,420,30,vn);for(let h=0;h<5;h++){const u=i.createRadialGradient(s()*512,s()*660,2,s()*512,s()*660,90);u.addColorStop(0,"rgba(70,40,10,0.22)"),u.addColorStop(1,"rgba(70,40,10,0)"),i.fillStyle=u,i.fillRect(0,0,512,660)}i.restore()}function e_(){const i=new _e;i.name="arena:saloon";const t=new Xa,e=Fe(5902341),n=(E,F)=>E+(F-E)*e(),s=Gs(t,{seed:11,a:[58,34,22],b:[150,98,60],planks:8,size:1024}),o=Gs(t,{seed:12,a:[96,62,40],b:[188,136,92],planks:4,size:512}),r=De(t,512,512,(E,F)=>{Ci(E,F,21,6,5,[52,12,18],[112,28,36]);for(let ot=0;ot<8;ot++)E.fillStyle=ot%2?"rgba(0,0,0,0.14)":"rgba(255,190,120,0.035)",E.fillRect(ot*64,0,64,F);E.strokeStyle="rgba(226,170,96,0.2)",E.fillStyle="rgba(226,170,96,0.13)",E.lineWidth=2;for(let ot=0;ot<4;ot++)for(let z=0;z<4;z++){const lt=z*128+(ot%2?64:0)+32,vt=ot*128+64;for(const pt of[0,-512,512])E.beginPath(),E.moveTo(lt+pt,vt-44),E.quadraticCurveTo(lt+pt+30,vt,lt+pt,vt+44),E.quadraticCurveTo(lt+pt-30,vt,lt+pt,vt-44),E.stroke(),E.beginPath(),E.arc(lt+pt,vt,9,0,Ot),E.fill(),E.beginPath(),E.arc(lt+pt,vt-58,4,0,Ot),E.fill()}const H=Fe(77);for(let ot=0;ot<10;ot++){const z=H()*F,lt=E.createLinearGradient(0,0,0,F);lt.addColorStop(0,"rgba(0,0,0,0.3)"),lt.addColorStop(.5+H()*.4,"rgba(0,0,0,0)"),E.fillStyle=lt,E.fillRect(z,0,6+H()*22,F)}}),a=De(t,1024,1024,E=>{for(let F=0;F<4;F++)t_(E,F%2*512,(F/2|0)*512,F)});a.wrapS=a.wrapT=Ln;const l=De(t,1024,512,(E,F,H)=>{const ot=E.createLinearGradient(0,0,0,H);ot.addColorStop(0,"#4c5a5e"),ot.addColorStop(1,"#1c2226"),E.fillStyle=ot,E.fillRect(0,0,F,H);for(const[pt,mt,Gt,D]of[[.25,.3,200,.5],[.72,.26,170,.42],[.5,.18,260,.3]]){const Q=E.createRadialGradient(pt*F,mt*H,4,pt*F,mt*H,Gt);Q.addColorStop(0,`rgba(255,186,96,${D})`),Q.addColorStop(1,"rgba(255,150,60,0)"),E.fillStyle=Q,E.fillRect(0,0,F,H)}const z=Fe(31);for(let pt=0;pt<260;pt++){const mt=z()<.5,Gt=mt?z()<.5?z()*90:F-z()*90:z()*F,D=mt?z()*H:z()<.5?z()*60:H-z()*60;E.fillStyle=`rgba(8,8,6,${.2+z()*.5})`,E.beginPath(),E.arc(Gt,D,1+z()*7,0,Ot),E.fill()}const lt=F*.61,vt=H*.44;for(let pt=0;pt<13;pt++){let mt=pt/13*Ot+z()*.3,Gt=lt,D=vt;const Q=120+z()*420;E.beginPath(),E.moveTo(Gt,D);for(let L=0;L<Q;L+=26)mt+=(z()-.5)*.35,Gt+=Math.cos(mt)*26,D+=Math.sin(mt)*26,E.lineTo(Gt,D);E.strokeStyle="rgba(0,0,0,0.75)",E.lineWidth=3,E.stroke(),E.strokeStyle="rgba(236,244,255,0.8)",E.lineWidth=1.1,E.stroke()}for(const pt of[34,78,150])E.strokeStyle="rgba(230,240,255,0.5)",E.lineWidth=1,E.beginPath(),E.arc(lt,vt,pt,z()*3,z()*3+3.6),E.stroke();E.fillStyle="#050505",E.beginPath(),E.arc(lt,vt,9,0,Ot),E.fill()}),c=De(t,128,256,(E,F,H)=>{const ot=E.createLinearGradient(0,0,0,H);ot.addColorStop(0,"#9fb6dc"),ot.addColorStop(1,"#4a5f8c"),E.fillStyle=ot,E.fillRect(0,0,F,H);const z=Fe(9);for(let lt=0;lt<60;lt++)E.fillStyle=`rgba(10,14,24,${z()*.35})`,E.fillRect(z()*F,z()*H,4+z()*26,4+z()*40);E.fillStyle="#120c0a";for(let lt=0;lt<=2;lt++)E.fillRect(lt*(F/2)-4,0,8,H);for(let lt=0;lt<=4;lt++)E.fillRect(0,lt*(H/4)-4,F,8)}),h=De(t,1024,128,(E,F,H)=>{Ci(E,128,5,4,4,[30,16,10],[58,32,20]),E.drawImage(E.canvas,0,0,128,128,0,0,F,H),E.strokeStyle="#d9a440",E.lineWidth=5,E.strokeRect(10,10,F-20,H-20),E.fillStyle="#e8b64c",E.shadowColor="#000",E.shadowOffsetY=4,E.shadowBlur=2,Mn(E,"✦ THE LAST BALLOT ✦",F/2,H/2+4,F-80,84,vn)}),u=De(t,512,512,(E,F)=>{E.clearRect(0,0,F,F);const H=Fe(5),ot=7/9*(F/2);for(let z=0;z<2600;z++){const lt=H()*Ot,vt=ot+(H()+H()+H()-1.5)*9;E.fillStyle=`rgba(226,200,150,${.1+H()*.3})`,E.fillRect(F/2+Math.cos(lt)*vt,F/2+Math.sin(lt)*vt,1.5+H()*2,1.5+H()*2)}for(let z=0;z<9;z++){const lt=H()*Ot,vt=H()*ot*.9,pt=F/2+Math.cos(lt)*vt,mt=F/2+Math.sin(lt)*vt,Gt=E.createRadialGradient(pt,mt,1,pt,mt,14+H()*34);Gt.addColorStop(0,"rgba(70,6,12,0.55)"),Gt.addColorStop(1,"rgba(70,6,12,0)"),E.fillStyle=Gt,E.fillRect(0,0,F,F)}}),f=bh(t),d=new $t({map:s,bumpMap:s,bumpScale:1.6,roughness:.6,vertexColors:!0}),g=new $t({map:o,bumpMap:o,bumpScale:1.1,roughness:.68,vertexColors:!0}),v=new $t({map:r,bumpMap:r,bumpScale:.4,roughness:.92,vertexColors:!0}),m=new $t({roughness:.38,metalness:.45,vertexColors:!0}),p=new le(.25);p.box(2*Qe+1,.3,2*Pe+1,0,-.3,0),i.add(p.build(d));const M=new le(.4);M.box(2*Qe+1,Fn,.5,0,0,-Pe-.25).box(2*Qe+1,Fn,.5,0,0,Pe+.25),M.box(.5,Fn,2*Pe,-Qe-.25,0,0).box(.5,Fn,2*Pe,Qe+.25,0,0),i.add(M.build(v));const _=new le(.5);_.box(2*Qe+1,.3,2*Pe+1,0,Fn,0,Ie);for(let E=-14;E<=14;E+=4)_.box(2*Qe,.36,.3,0,Fn-.36,E,Le);for(const E of[-6.5,6.5])_.box(.42,.5,2*Pe,E,Fn-.86,0,Ie);for(const E of[-1,1]){_.box(2*Qe,1.3,.1,0,0,E*(Pe-.05),Le).box(2*Qe,.1,.18,0,1.3,E*(Pe-.09),ln),_.box(.1,1.3,2*Pe,E*(Qe-.05),0,0,Le).box(.18,.1,2*Pe,E*(Qe-.09),1.3,0,ln),_.box(2*Qe,.3,.22,0,Fn-.3,E*(Pe-.11),Ie).box(.22,.3,2*Pe,E*(Qe-.11),Fn-.3,0,Ie);for(let F=-4;F<=4;F++)E<0&&Math.abs(F)>=2&&_.box(.42,Fn,.22,F*4.75,0,-Pe+.11,Le),E>0&&F!==0&&_.box(.42,Fn,.22,F*4.75,0,Pe-.11,Le),_.box(.22,Fn,.42,E*(Qe-.11),0,F*4,Le)}const y=[-12,-6,0,6,12];for(const E of y)_.box(1.9,.16,.2,E,6,-Pe+.1,Ie).box(1.9,.16,.2,E,8.5,-Pe+.1,Ie),_.box(.16,2.66,.2,E-.87,6,-Pe+.1,Ie).box(.16,2.66,.2,E+.87,6,-Pe+.1,Ie);_.box(2.8,3.1,.12,0,0,Pe-.06,328708).box(.3,3.3,.3,-1.5,0,Pe-.15,Ie).box(.3,3.3,.3,1.5,0,Pe-.15,Ie),_.box(3.4,.3,.34,0,3.1,Pe-.17,Ie),i.add(_.build(g));const R=new le(.7),C=new le(1),U=new le(1);R.box(16,1.05,.8,0,0,-13.45,Le).box(16.5,.09,1.1,0,1.05,-13.4,vu).box(16.3,.14,.92,0,0,-13.42,Ie);for(let E=0;E<16;E++)R.box(.76,.6,.05,-7.5+E,.28,-13.03,ln);for(const E of[-1,1])R.box(.5,1.08,.96,E*8.2,0,-13.45,Ie);C.limb([-8,.2,-12.88],[8,.2,-12.88],.032,.032,Yn,8);for(let E=-7.5;E<=7.5;E+=2.5)C.limb([E,.2,-12.88],[E,.26,-13.05],.02,.02,Yn,5);for(let E=0;E<9;E++){const F=-7.2+E*1.8+n(-.15,.15),H=E===6;R.at([F,H?.19:0,-12.32+(H?.1:0)],H?[Math.PI/2,n(0,3),0]:n(0,3),()=>{R.cyl(.19,.17,.06,0,.72,0,ln,12);for(let ot=0;ot<3;ot++){const z=ot/3*Ot;R.limb([Math.cos(z)*.22,0,Math.sin(z)*.22],[Math.cos(z)*.1,.72,Math.sin(z)*.1],.022,.018,Le,5)}R.add(new fe(.17,.012,4,12),{p:[0,.28,0],r:[Math.PI/2,0,0],c:Le})})}R.box(17,1.1,.7,0,0,-15.6,Le).box(17.3,.08,.8,0,1.1,-15.58,vu);for(let E=0;E<11;E++)R.box(1.3,.72,.04,-7.5+E*1.5,.2,-15.24,ln);for(const E of[-1,1]){for(let F=0;F<4;F++)R.box(3.2,.06,.42,E*6.6,1.8+F*.66,-15.74,ln);R.box(.16,3.5,.46,E*4.95,1.18,-15.74,Ie).box(.16,3.5,.46,E*8.3,1.18,-15.74,Ie),R.box(3.3,3.5,.06,E*6.6,1.18,-15.93,Ie)}R.box(17.4,.28,.6,0,4.68,-15.68,Ie).box(17.8,.12,.76,0,4.96,-15.62,Le),R.box(5.4,.72,.28,0,5.08,-15.78,Le).box(2.2,.3,.28,0,5.8,-15.78,Ie);for(const E of[-1,1])R.limb([E*2.7,5.8,-15.66],[E*1.1,6.1,-15.66],.07,.05,Ie,6);const k=new Ut(new Ae(9.5,3.2),new $t({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.45,roughness:.22,metalness:.25}));k.position.set(0,2.98,-15.7),i.add(k),C.box(9.9,.16,.12,0,1.3,-15.68,Yn).box(9.9,.16,.12,0,4.5,-15.68,Yn);for(const E of[-1,1])C.box(.16,3.36,.12,E*4.83,1.3,-15.68,Yn).add(new Be(.14,8,6),{p:[E*4.83,4.66,-15.66],c:Yn});const w=new Ut(new Ae(5.2,.62),new $t({map:h,roughness:.6,emissive:16777215,emissiveMap:h,emissiveIntensity:.25}));w.position.set(0,5.44,-15.63),i.add(w);const S=(E,F,H,ot)=>{R.at([E,ot?.22:0,F],ot?[Math.PI/2,H,.2]:H,()=>{R.box(.42,.05,.42,0,.44,0,ln);for(const z of[-1,1])R.limb([z*.18,0,.18],[z*.17,.44,.17],.022,.02,Le,5),R.limb([z*.19,0,-.2],[z*.17,.98,-.2],.022,.02,Le,5);R.box(.4,.09,.03,0,.84,-.2,ln).box(.4,.06,.03,0,.64,-.2,ln)})},I=(E,F,H)=>{R.at([E,0,F],n(0,Ot),()=>{R.cyl(.62,.62,.06,0,.72,0,ln,18).cyl(.57,.57,.05,0,.68,0,Ie,18),R.cyl(.07,.1,.62,0,.06,0,Le,8).cyl(.3,.34,.06,0,0,0,Ie,12);for(let z=0;z<6;z++)R.box(.06,.008,.09,n(-.35,.35),.78,n(-.35,.35),ra,n(0,3));C.cyl(.02,.045,.26,n(-.3,.3),.78,n(-.3,.3),3103274,7);for(let z=0;z<2;z++)C.cyl(.03,.025,.07,n(-.4,.4),.78,n(-.4,.4),12108992,7)},1,C);const ot=2+H%3;for(let z=0;z<ot;z++){const lt=z/ot*Ot+n(-.4,.4),vt=n(.85,1.05);S(E+Math.cos(lt)*vt,F+Math.sin(lt)*vt,Math.atan2(-Math.cos(lt),-Math.sin(lt))+n(-.3,.3)+Math.PI,e()<.28)}};[[-14.6,-4.2],[-15.2,4.6],[-12.6,10.6],[14.8,-3.2],[15.2,5.4],[11.8,11.2],[-5.2,14.2],[5.6,14.3]].forEach(([E,F],H)=>I(E,F,H)),R.at([17.9,0,-8.2],-Math.PI/2,()=>{R.box(1.7,1.36,.62,0,0,0,Ie).box(1.76,.06,.7,0,1.36,0,Le),R.box(1.6,.08,.36,0,.72,.46,Le).box(1.5,.03,.24,0,.8,.5,ra);for(let E=0;E<20;E++)R.box(.03,.035,.14,-.7+E*.074+(E%7===2||E%7===6?.037:0),.815,.46,657416);for(const E of[-1,1])R.box(.1,.72,.1,E*.74,0,.56,Ie);R.box(.5,.34,.02,.1,.98,.33,ra,0).box(1.3,.46,.03,0,.9,.32,Le),R.cyl(.2,.2,.06,.1,.5,1.2,ln,12).cyl(.04,.12,.5,.1,0,1.2,Le,8);for(const E of[-1,1])C.cyl(.05,.03,.12,E*.62,1.42,0,Yn,7),R.cyl(.018,.02,.16,E*.62,1.54,0,ra,6),U.add(new Be(.035,6,5),{p:[E*.62,1.74,0],s:[1,1.8,1]})},1,C,U);for(const E of[-1,1])R.box(3,.22,26.5,E*17.5,Cn-.22,2.75,Le).box(.12,.4,26.5,E*16,Cn-.4,2.75,Ie);R.box(32,.22,3,0,Cn-.22,14.5,Le).box(32,.4,.12,0,Cn-.4,13,Ie);const Y=(E,F,H,ot)=>{R.limb([E,Cn+1.02,F],[H,Cn+1.02,ot],.055,.055,ln,6).limb([E,Cn+.12,F],[H,Cn+.12,ot],.04,.04,Le,5);const z=Math.hypot(H-E,ot-F),lt=Math.round(z/.42);for(let vt=0;vt<=lt;vt++){const pt=vt/lt,mt=vt%8===0;R.cyl(mt?.07:.03,mt?.07:.04,mt?1.14:.9,E+(H-E)*pt,Cn+(mt?0:.12),F+(ot-F)*pt,mt?Ie:ln,5)}};Y(-16,-10.5,-16,13),Y(16,-10.5,16,13),Y(-16,13,16,13);const q=(E,F)=>{R.box(.28,Cn-.4,.28,E,0,F,Le).box(.4,.3,.4,E,0,F,Ie).box(.42,.14,.42,E,Cn-.54,F,Ie);const H=Math.abs(E)>15.9?Math.sign(E):0,ot=H?0:1;R.limb([E,Cn-1.5,F],[E+H*1,Cn-.4,F+ot*1],.06,.05,Le,5)};for(const E of[-10.3,-4.5,1.3,7.1])q(-16,E),q(16,E);for(const E of[-16,-8,0,8,16])q(E,13);for(let E=0;E<14;E++)R.box(1.6,.3*(E+1),.36,-17.9,0,-15.5+E*.36,E%2?Le:ln);R.limb([-17.05,1.1,-15.5],[-17.05,Cn+1.02,-10.6],.05,.05,ln,6);for(let E=0;E<14;E+=2)R.cyl(.03,.03,.9,-17.05,.3*(E+1),-15.5+E*.36,Le,5);for(const E of[-1,1])R.at([E*1.3,.75,Pe-.3],E*.5,()=>{R.box(1.1,.1,.05,-E*.55,0,0,ln).box(1.1,.1,.05,-E*.55,1.05,0,ln);for(let F=0;F<6;F++)R.box(.15,.96,.03,-E*(.1+F*.18),.1,0,Le)});const nt=(E,F,H)=>{const ot=[[.3,0],[.37,.25],[.4,.5],[.37,.75],[.3,1]].map(([z,lt])=>new ut(z,lt));R.at([E,H?.4:0,F],H?[Math.PI/2,0,n(0,3)]:n(0,3),()=>{R.add(new In(ot,12),{c:ln}),R.cyl(.29,.29,.02,0,.96,0,Le,12);for(const z of[.14,.5,.86])C.add(new fe(z===.5?.405:.35,.014,4,14),{p:[0,z,0],r:[Math.PI/2,0,0],c:oa})},1,C)};[[-11.6,-14.9,0],[-12.5,-14.6,0],[-12,-14,1],[11.6,-14.8,0],[12.6,-15,0],[17.8,14.8,0],[17,15.2,0],[-17.9,14.9,0],[-17.4,13.9,1]].forEach(([E,F,H])=>nt(E,F,!!H));for(const E of[-1,1])for(const F of[-12,-4,4,12])C.limb([E*(Qe-.2),2.8,F],[E*(Qe-.55),2.95,F],.02,.02,Yn,5).cyl(.07,.04,.08,E*(Qe-.55),2.95,F,Yn,7),U.cyl(.04,.055,.2,E*(Qe-.55),3.03,F,void 0,7);i.add(R.build(g,!0,!0),C.build(m,!0,!1));const at=new ye({color:Ue(16757850,2.4)});i.add(U.build(at));const tt=[],ft=[];for(const E of y){const F=new Ae(1.6,2.4);F.translate(E,7.3,-Pe+.06),tt.push(F),ft.push(fr(new A(E,7.3,-Pe+.2),new A(E*.93,3.5,-11.7),1.5,2.7))}i.add(new Ut(Da(tt),new ye({map:c,color:Ue(16777215,1.25)})));const J=oi(f,Ue(10467558,1),.2);i.add(new Ut(Da(ft),J));const Et=new le(1),Pt=(E,F,H,ot)=>{const z=e()*4|0,lt=new Ae(1.05,1.36),vt=lt.attributes.uv;for(let pt=0;pt<vt.count;pt++)vt.setXY(pt,(z%2+vt.getX(pt))/2,(1-(z/2|0)+vt.getY(pt)-1)/2+.5);Et.add(lt,{p:[E,F+n(-.15,.15),H],r:[0,ot,n(-.07,.07)],uv:"keep",c:e()<.5?16777215:14207152})};for(const E of[-6.5,-1.6,2.4,9.2])Pt(-Qe+.13,2.5,E,Math.PI/2);for(const E of[-2.2,2.3,6.4,9.6])Pt(Qe-.13,2.5,E,-Math.PI/2);for(const E of[-11.2,-16.5,10.9,16.4])Pt(E,2.6,-Pe+.13,0);for(const E of[-3.4,-6.6,3.5,7,11.5,-11.4])Pt(E,2.5,Pe-.13,Math.PI);i.add(Et.build(new $t({map:a,roughness:.95,vertexColors:!0}),!1,!0));const yt=new Ut(new Ae(18,18),new $t({map:u,transparent:!0,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));yt.rotation.x=-Math.PI/2,yt.position.y=.006,yt.receiveShadow=!0,i.add(yt);const zt=[[0,0],[.045,0],[.048,.02],[.048,.16],[.02,.22],[.018,.3],[.023,.31],[0,.31]].map(([E,F])=>new ut(E,F)),Zt=[];for(let E=0;E<54;E++)Zt.push({x:n(-8.2,8.2),y:1.18,z:n(-15.5,-15.32)});for(const E of[-1,1])for(let F=0;F<4;F++)for(let H=0;H<11;H++)e()<.86&&Zt.push({x:E*6.6+n(-1.45,1.45),y:1.86+F*.66,z:n(-15.82,-15.66)});for(let E=0;E<12;E++)Zt.push({x:n(-7.6,7.6),y:1.14,z:n(-13.7,-13.15)});const rt=new Ha(new In(zt,8),new $t({roughness:.16,metalness:.1,emissive:3808264,emissiveIntensity:.7}),Zt.length),_t=[10114072,3107376,6951964,11846836,4862484,13208106],Rt=Zt.map(()=>[n(.8,1.15),n(.8,1.35),e()*Ot]),St=new ce,Vt=new ji,jt=new Wn,Wt=new A,ie=new A,ht=new Dt,xt=(E,F)=>{for(let H=0;H<Zt.length;H++){const ot=Zt[H],z=F*.22*Math.sin(E*41+H*1.7);jt.set(z,Rt[H][2],z*.6),St.compose(ie.set(ot.x,ot.y+Math.abs(z)*.05,ot.z),Vt.setFromEuler(jt),Wt.set(Rt[H][0],Rt[H][1],Rt[H][0])),rt.setMatrixAt(H,St)}rt.instanceMatrix.needsUpdate=!0};xt(0,0),Zt.forEach((E,F)=>rt.setColorAt(F,ht.set(_t[e()*_t.length|0]))),i.add(rt);const N=new $t({roughness:.5,metalness:.35,vertexColors:!0}),Ft=Ue(16756814,2.8),dt=[],Ct=(E,F,H,ot,z)=>{const lt=new _e;lt.position.set(E,Fn-.3,F);const vt=new le(1),pt=new le(1),mt=ot>1.4?10:7;vt.limb([0,0,0],[0,-H+1.2,0],.03,.03,oa,5),vt.add(new fe(ot,.075,6,30),{p:[0,-H,0],r:[Math.PI/2,0,0],c:5913126}),vt.add(new fe(ot*.42,.04,5,18),{p:[0,-H,0],r:[Math.PI/2,0,0],c:oa}),vt.cyl(.13,.13,.34,0,-H-.17,0,5913126,8).add(new Ze(.1,.3,8),{p:[0,-H-.32,0],r:[Math.PI,0,0],c:Yn});for(let L=0;L<mt;L++){const et=L/mt*Ot,B=Math.cos(et)*ot,Z=Math.sin(et)*ot;vt.limb([0,-H,0],[B,-H,Z],.035,.03,5913126,5),(L%2===0||mt===7)&&vt.limb([0,-H+1.2,0],[B,-H+.05,Z],.014,.014,oa,4),vt.cyl(.05,.075,.09,B,-H+.07,Z,Yn,7).cyl(.02,.05,.05,B,-H+.36,Z,Yn,6),pt.cyl(.04,.062,.2,B,-H+.16,Z,void 0,7)}const Gt=new ye({color:Ft.clone()}),D=vt.build(N,!0,!1);lt.add(D,pt.build(Gt,!1,!1));let Q=null;z>0&&(Q=new $i(16751176,z,30,2),Q.position.set(0,-H-.5,0),lt.add(Q)),i.add(lt),dt.push({pend:new qa(lt,1.5,.45,.012,e()*6,.5),glow:Gt,light:Q,base:z,phase:e()*20})};Ct(0,0,2.9,1.75,58),Ct(-8.6,-6.4,3.4,1.2,40),Ct(8.6,-6.4,3.4,1.2,40),Ct(-8.6,7,3.5,1.2,0),Ct(8.6,7,3.5,1.2,0);const bt=new A(5,12.5,6.5),Ht=Ya(i,16757354,2.1,bt);i.add(new br(6036004,1181191,.75));const Lt=new Ia(9414880,520,40,.62,.8,2);Lt.position.set(0,8.4,-15),Lt.target.position.set(0,1,0),i.add(Lt,Lt.target);const b=new $i(14876694,26,13,2);b.position.set(0,3.1,-13.9),i.add(b);const x=new Gi({count:700,seed:3,box:[26,8,26],vel:[.05,-.035,.03],size:.06,color:16767392,opacity:.5,additive:!0,sway:.5,twinkle:.6,twinkleSpeed:1.2,centreY:4.1}),O=new Fo({max:96,seed:8,color:15124640,size:.5,opacity:.22,gravity:.6,drag:2.2,life:1.3,grow:2.5});i.add(x.points,O.points);let V=0,$=!0,G=0;return $a({id:"saloon",group:i,tracker:t,background:new Dt(656389),fog:new Wo(1837580,.013),keyLight:Ht,keyOffset:bt,look:{exposure:1.05,bloomStrength:.7,bloomThreshold:.82,bloomRadius:.6,tint:new Dt(1.05,.96,.9),vignette:.5},update(E,F,H){G*=Math.exp(-5*E);for(const ot of dt){ot.pend.update(E,F);const z=.86+.09*Math.sin(F*9.3+ot.phase)+.05*Math.sin(F*23.7+ot.phase*3)-G*.35*Math.sin(F*60+ot.phase);ot.glow.color.copy(Ft).multiplyScalar(z),ot.light&&(ot.light.intensity=ot.base*z)}at.color.copy(Ft).multiplyScalar(.8+.06*Math.sin(F*7.1)),J.opacity=.19+.035*Math.sin(F*.4),b.intensity=26+4*Math.sin(F*1.3),x.update(F,H),O.update(E),V>.004?(V*=Math.exp(-3.5*E),xt(F,V),$=!1):$||(xt(F,0),$=!0)},impact(E,F){for(const H of dt)H.pend.kick(E,F);V=Math.min(1,V+F*.9),G=Math.min(1,G+F),O.emit(E.clone().setY(.1),8+F*22|0,1.2+F*2,.8)}})}const n_=15855079,xu=1837068;function ss(i,t){const e=Math.hypot(i,t);return li(12.5,36,e)*(1.4*Math.sin(i*.06+1.3)*Math.cos(t*.05-.7)+.55*Math.sin(i*.17+t*.12)+.2*Math.sin(t*.33-i*.09)+1.2*li(40,120,e))}function i_(){const i=new _e;i.name="arena:mesa";const t=new Xa,e=Fe(725005),n=(b,x)=>b+(x-b)*e(),s=De(t,1024,1024,(b,x)=>{const O=du(x,7,41),V=du(x,19,43),$=new Float32Array(x*x);for(let G=0;G<$.length;G++)$[G]=(.18+.82*li(0,.055,O[G]))*(.62+.38*li(0,.07,V[G]));Ci(b,x,40,5,5,[92,50,34],[176,112,74],1,1,$)}),o=De(t,256,256,(b,x)=>{Ci(b,x,51,6,5,[84,60,54],[176,140,124],1,3)}),r=Gs(t,{seed:52,a:[58,44,38],b:[128,104,90],planks:6,size:256}),a=De(t,64,64,(b,x)=>{const O=b.createLinearGradient(0,0,x,0);O.addColorStop(0,"#1c3220"),O.addColorStop(.5,"#4f7a4a"),O.addColorStop(1,"#1c3220"),b.fillStyle=O,b.fillRect(0,0,x,x);const V=Fe(3);for(let $=0;$<40;$++)b.fillStyle=`rgba(230,226,200,${.25+V()*.4})`,b.fillRect(x/2-1+(V()-.5)*6,V()*x,2,2)});a.repeat.set(11,3);const l=De(t,512,256,b=>{b.fillStyle="#000",b.fillRect(0,0,512,256),b.lineCap="round";for(let x=0;x<8;x++){const O=x%4*128,V=(x/4|0)*128;for(const[$,G,E]of[[9,12,"rgba(120,255,225,0.35)"],[3.2,4,"#eafff8"]]){const F=Fe(700+x),H=()=>[O+40+(F()*3|0)*24,V+14+(F()*5|0)*25];b.strokeStyle=E,b.lineWidth=$,b.shadowColor="#6fffe0",b.shadowBlur=G,b.beginPath();let ot=H();b.moveTo(ot[0],ot[1]);for(let z=0;z<5;z++)ot=H(),b.lineTo(ot[0],ot[1]);b.stroke(),b.beginPath(),ot=H(),b.arc(ot[0],ot[1],7,0,Ot),b.stroke()}}});l.wrapS=l.wrapT=Ln;const c=De(t,512,512,(b,x)=>{const O=Hs(x,90,4,5),V=Hs(x,91,12,4),$=b.createImageData(x,x);for(let G=0;G<x;G++)for(let E=0;E<x;E++){const F=Math.hypot(E-x/2,G-x/2)/(x/2-2),H=(G*x+E)*4,ot=li(.42,.7,O[H/4]*.75+V[H/4]*.25),z=1-.55*F**3;$.data[H]=(255-70*ot)*z,$.data[H+1]=(104-84*ot)*z,$.data[H+2]=(58-40*ot)*z,$.data[H+3]=255*li(1,.975,F)}b.putImageData($,0,0)}),h=yh(t),u=$f(t,170,(b,x,O)=>{const V=b.createLinearGradient(0,0,0,O);V.addColorStop(0,"#04050d"),V.addColorStop(.3,"#0b0a1d"),V.addColorStop(.44,"#24091a"),V.addColorStop(.5,"#3a0b14"),V.addColorStop(.52,"#1c080c"),V.addColorStop(1,"#1c080c"),b.fillStyle=V,b.fillRect(0,0,x,O);for(const G of[0,-x,x]){const E=b.createRadialGradient(x*.75+G,O*.44,10,x*.75+G,O*.44,300);E.addColorStop(0,"rgba(227,0,22,0.6)"),E.addColorStop(.4,"rgba(160,10,24,0.28)"),E.addColorStop(1,"rgba(120,0,20,0)"),b.fillStyle=E,b.fillRect(0,0,x,O*.51)}const $=Fe(12);for(let G=0;G<46;G++){const E=O*(.3+$()*.19);b.fillStyle=$()<.5?`rgba(4,3,8,${.2+$()*.3})`:`rgba(140,20,30,${$()*.16})`,b.beginPath(),b.ellipse($()*x,E,40+$()*150,2+$()*7,0,0,Ot),b.fill()}});i.add(u);const f=[],d=[];for(let b=0;b<800;b++){const x=e()*Ot,O=Math.asin(.07+e()*.93);f.push(Math.cos(x)*Math.cos(O)*164,Math.sin(O)*164,Math.sin(x)*Math.cos(O)*164);const V=.25+e()**3*1.4;d.push(V,V*n(.8,1),V*n(.75,1.1))}const g=new Ee;g.setAttribute("position",new ne(f,3)),g.setAttribute("color",new ne(d,3));const v=new Ga(g,new Nf({size:1.8,sizeAttenuation:!1,vertexColors:!0,fog:!1,depthWrite:!1,transparent:!0}));v.frustumCulled=!1,i.add(v);const m=new A(-14,30,-147),p=new Ut(new ws(30,56),new ye({map:c,color:Ue(16777215,1.45),transparent:!0,fog:!1}));p.position.copy(m),p.lookAt(0,4,0);const M=oi(h,Ue(14876694,1),.55),_=new Ut(new Ae(190,190),M);_.position.copy(m).multiplyScalar(1.03),_.lookAt(0,4,0),_.renderOrder=-6,p.renderOrder=-5,i.add(_,p);const y=new Ut(Yf(140,2,17,21,!0),new ye({color:787463,side:We}));i.add(y);const R=new Ae(300,300,120,120);R.rotateX(-Math.PI/2);const C=R.attributes.position,U=R.attributes.uv;for(let b=0;b<C.count;b++){const x=C.getX(b),O=C.getZ(b);C.setY(b,ss(x,O)),U.setXY(b,x*.15,O*.15)}R.computeVertexNormals();const k=new Ut(R,new $t({map:s,bumpMap:s,bumpScale:2.2,roughness:.93}));k.receiveShadow=!0,i.add(k);const w=new $t({map:o,bumpMap:o,bumpScale:1.5,roughness:.95,vertexColors:!0}),S=new le(.06);for(let b=0;b<17;b++){const x=b/17*Ot+n(-.12,.12),O=n(58,112),V=Math.abs(Math.atan2(Math.sin(x+Math.PI/2),Math.cos(x+Math.PI/2)))<.42,$=n(7,19),G=V?n(5,9):n(11,30),F=!V&&e()<.3?$*.35:$,H=[[F*1.5,0],[F*1.12,G*.22],[F*.84,G*.3],[F*.78,G*.9],[F*.68,G],[0,G]].map(([z,lt])=>new ut(z,lt)),ot=Bs(new In(H,9),F*.13,b);S.add(ot,{p:[Math.cos(x)*O,ss(Math.cos(x)*O,Math.sin(x)*O)-1,Math.sin(x)*O],r:n(0,3),s:[1,1,n(.6,1.3)],c:e()<.5?9067088:7227976})}i.add(S.build(w,!1,!1));const I=new le(.45),Y=new le(1),q=9;for(let b=0;b<q;b++){const x=b/q*Ot+n(-.07,.07)+.25,O=13.7+n(0,.5),V=n(2.7,4.4),$=n(.52,.72),G=Math.cos(x)*O,E=Math.sin(x)*O,F=Math.atan2(-Math.cos(x),-Math.sin(x)),H=Bs(new Qt($*.7,$,V,6,3),.16,20+b);I.add(H,{p:[G,V/2-.2,E],r:[n(-.06,.06),F,n(-.08,.08)],s:[1,1,.58],c:11836052});const ot=new Ae(.62,1.24),z=ot.attributes.uv,lt=b%8;for(let pt=0;pt<z.count;pt++)z.setXY(pt,(lt%4+z.getX(pt))/4,(1-(lt/4|0)+z.getY(pt))/2);const vt=$*.58+.07;Y.add(ot,{p:[G-Math.cos(x)*vt,V*.52,E-Math.sin(x)*vt],r:F,uv:"keep"});for(let pt=0;pt<3;pt++){const mt=n(.15,.4);I.add(Bs(new La(mt),mt*.3,b*7+pt),{p:[G+n(-1.1,1.1),mt*.3,E+n(-1.1,1.1)],r:[n(0,3),n(0,3),0],c:10520704})}}I.add(Bs(new Qt(.45,.62,3.6,6,3),.16,99),{p:[15.6,.3,9.4],r:[Math.PI/2-.08,.7,0],s:[1,1,.58],c:11047048});for(let b=0;b<70;b++){const x=e()*Ot,O=8.3+e()**1.6*40,V=O<12.2?n(.06,.2):n(.15,1.3)*(e()<.12?2:1),$=Math.cos(x)*O,G=Math.sin(x)*O;I.add(Bs(new La(V),V*.32,b),{p:[$,ss($,G)+V*.25,G],r:[n(0,3),n(0,3),0],s:[1,n(.5,.9),1],c:e()<.5?10783360:9202786})}i.add(I.build(w,!0,!0));const nt=Ue(5832664,1.1),at=oi(l,nt.clone(),1);i.add(Y.build(at,!1,!1));const tt=new le(1);for(let b=0;b<17;b++){const x=e()*Ot,O=b<3?n(14.6,17):n(18,58),V=Math.cos(x)*O,$=Math.sin(x)*O,G=n(.8,1.3),E=n(3,5.4)*G,F=n(.26,.36)*G;tt.at([V,ss(V,$)-.15,$],e()*Ot,()=>{tt.add(new qi(F,E,4,11),{p:[0,E/2,0],uv:"keep",r:[0,0,n(-.04,.04)]});const H=e()*3.4|0;for(let ot=0;ot<H;ot++){const z=ot%2?1:-1,lt=E*n(.32,.6),vt=n(.7,1.1)*G,pt=n(.9,2.2)*G,mt=F*.7;tt.add(new qi(mt,vt,3,8),{p:[z*vt/2,lt,0],r:[0,0,Math.PI/2],uv:"keep"}),tt.add(new qi(mt,pt,3,8),{p:[z*vt,lt+pt/2,0],uv:"keep"})}})}i.add(tt.build(new $t({map:a,bumpMap:a,bumpScale:2,roughness:.8}),!0,!0));const ft=new $t({map:r,bumpMap:r,bumpScale:1.5,roughness:.95,vertexColors:!0}),J=new le(1.2),Et=9074800,Pt=(b,x,O,V,$)=>{const G=b.clone().addScaledVector(x,O);if(J.limb(b,G,V,V*.7,Et,$<2?7:5),$>=4)return;const E=$===0?3:2;for(let F=0;F<E;F++){const H=x.clone().add(new A(n(-.85,.85),n(-.1,.5),n(-.85,.85))).normalize();Pt(G,H,O*n(.62,.8),V*.68,$+1)}},yt=new A(-8.6,-.2,-14.2);Pt(yt,new A(.1,1,.04).normalize(),2.9,.36,0);for(let b=0;b<5;b++){const x=b/5*Ot+n(0,.6);J.limb(yt.clone().setY(.5),[yt.x+Math.cos(x)*1.1,-.1,yt.z+Math.sin(x)*1.1],.2,.07,Et,5)}const zt=new A(-5.3,4.5,-13.2);J.limb([yt.x+.2,2.5,yt.z],[-7,4.1,-13.7],.2,.14,Et,6).limb([-7,4.1,-13.7],zt,.14,.07,Et,6),J.limb(zt,[-4.5,4.9,-12.7],.07,.02,Et,5);for(const[b,x,O]of[[17.5,-6.5,.12],[18.6,-5.2,-.2],[19.4,-7.4,.06],[-16.5,8.2,.15],[-17.8,9.6,-.1]])J.at([b,ss(b,x)-.2,x],[.08,n(0,3),O],()=>{J.box(.42,1.25,.06,0,0,0,10128e3).add(new Qt(.21,.21,.06,10,1,!1,0,Math.PI),{p:[0,1.25,0],r:[0,Math.PI/2,Math.PI/2],c:10128e3})});J.at([14.9,.62,10.6],[.5,.9,.15],()=>{J.add(new fe(.62,.05,5,20),{c:8022624}).add(new Qt(.1,.1,.16,8),{r:[Math.PI/2,0,0],c:8022624});for(let b=0;b<9;b++)b!==3&&J.limb([0,0,0],[Math.cos(b/9*Ot)*.6,Math.sin(b/9*Ot)*.6,0],.028,.022,9075312,4)});for(let b=0;b<34;b++){const x=e()*Ot,O=8.6+e()*34,V=Math.cos(x)*O,$=Math.sin(x)*O,G=O<12?.36:n(.5,1.1),E=ss(V,$);for(let F=0;F<7;F++){const H=e()*Ot,ot=n(.3,.9),z=[V+Math.cos(H)*ot*G*.5,E+G*.55,$+Math.sin(H)*ot*G*.5];J.limb([V,E-.05,$],z,.014,.009,10126440,3),J.limb(z,[z[0]+Math.cos(H+.8)*G*.4,E+G*n(.8,1.1),z[2]+Math.sin(H+.8)*G*.4],.009,.004,10126440,3)}}i.add(J.build(ft,!0,!0));const Zt=new _e;Zt.position.copy(zt).add(new A(0,-.05,0));const rt=new le(1);rt.limb([0,0,0],[0,-1.5,0],.022,.022,12099704,5).cyl(.045,.045,.3,0,-1.6,0,11047016,6),rt.add(new fe(.2,.022,5,14),{p:[0,-1.82,0],s:[.8,1.15,1],c:12099704}),Zt.add(rt.build(ft,!0,!1)),i.add(Zt);const _t=new qa(Zt,2.1,.25,.07,1.3,1.6),Rt=new le(1),St=(b,x,O,V)=>{Rt.at([b,ss(b,x)+.07*V,x],[n(-.2,.1),O,n(-.25,.25)],()=>{Rt.add(new Be(.12,8,6),{s:[1,.78,1.15],c:n_}),Rt.add(new Qt(.05,.1,.34,6),{p:[0,-.02,.26],r:[Math.PI/2-.12,0,0],s:[1,1,.7],c:14998735});for(const $ of[-1,1])Rt.add(new fe(.2,.024,5,9,Math.PI*.62),{p:[$*.14,.05,-.02],r:[0,$>0?0:Math.PI,$*.5],c:14208440}),Rt.add(new Be(.034,6,5),{p:[$*.07,.03,.1],c:656902})},V)};[[8.9,3.2,.6,1],[-9.6,-2.4,2.2,1.1],[3.4,-10.2,4,.9],[-4.2,9.9,1.2,1],[13.2,-4.6,5,1.4],[-14.8,3.1,.3,1.2],[6.5,15.2,2.7,1.3]].forEach(([b,x,O,V])=>St(b,x,O,V)),Rt.at([-9.4,0,5.6],.7,()=>{for(let b=0;b<6;b++)Rt.add(new fe(.3-Math.abs(b-2.5)*.03,.017,4,10,Math.PI),{p:[b*.16,-.02,0],r:[0,Math.PI/2,0],c:15130578});Rt.limb([-.1,.03,0],[1,.03,.02],.03,.02,15130578,5)});for(let b=0;b<12;b++){const x=e()*Ot,O=n(8.4,15),V=Math.cos(x)*O,$=Math.sin(x)*O,G=e()*Ot;Rt.limb([V,.03,$],[V+Math.cos(G)*.4,.04,$+Math.sin(G)*.4],.022,.018,15130578,5)}i.add(Rt.build(new $t({roughness:.75,vertexColors:!0}),!0,!0));const Vt=new le(1);for(let b=0;b<16;b++)Vt.add(new fe(n(.3,.42),.007,3,14),{r:[n(0,3),n(0,3),n(0,3)],c:11045472});const jt=Vt.build(ft).geometry,Wt=[{z:15.6,speed:2.3,off:0,s:1},{z:-18.5,speed:1.7,off:31,s:1.3},{z:22,speed:2.9,off:55,s:.8}].map(b=>{const x=new Ut(jt,ft);return x.scale.setScalar(b.s),i.add(x),{...b,mesh:x}}),ie=new A(-3.5,8.5,-12),ht=Ya(i,16729652,2.7,ie);i.add(new br(2241642,1705990,1));const xt=new Ks(4876543,.85);xt.position.set(5,6,11),i.add(xt);const N=[-1,1].map(b=>{const x=new $i(5832664,55,26,2);return x.position.set(b*12.4,1.7,b*1.5),i.add(x),x}),Ft=new Gi({count:620,seed:4,box:[30,5,30],vel:[1.7,.04,.55],size:.075,color:12884612,opacity:.3,sway:.5,centreY:2.4}),dt=new Gi({count:260,seed:5,box:[26,7,26],vel:[.55,.6,.18],size:.065,color:16734750,intensity:3,opacity:.9,additive:!0,sway:.6,twinkle:.75,twinkleSpeed:4,centreY:3.4}),Ct=new Fo({max:120,seed:9,color:12618346,size:.55,opacity:.3,gravity:.8,drag:2,life:1.4,grow:2.6}),bt=new Fo({max:60,seed:10,color:5832664,intensity:3,size:.07,opacity:1,additive:!0,gravity:-.6,drag:1,life:1.1,grow:0});i.add(Ft.points,dt.points,Ct.points,bt.points);let Ht=0;const Lt=b=>{for(const x of Wt){const O=(b*x.speed+x.off)%90-45,V=Math.abs(Math.sin(b*2.2+x.off))*.35;x.mesh.position.set(O,ss(O,x.z)+.38*x.s+V,x.z+Math.sin(b*.3+x.off)*1.2),x.mesh.rotation.set(b*.7,b*.3,-(b*x.speed)/(.4*x.s))}};return Lt(0),$a({id:"mesa",group:i,tracker:t,background:new Dt(xu),fog:new Wo(xu,.009),keyLight:ht,keyOffset:ie,look:{exposure:1.1,bloomStrength:.85,bloomThreshold:.8,bloomRadius:.75,tint:new Dt(1.06,.94,.96),vignette:.55},update(b,x,O){Ht*=Math.exp(-2.6*b);const V=.55+.25*Math.sin(x*.9)+.1*Math.sin(x*2.3+1)+Ht*.6;at.color.copy(nt).multiplyScalar(V);for(const $ of N)$.intensity=55*V;M.opacity=.5+.06*Math.sin(x*.35),_t.update(b,x),Lt(x),Ft.update(x,O),dt.update(x,O),Ct.update(b),bt.update(b)},impact(b,x){Ht=Math.min(1,Ht+x),_t.kick(b,x),Ct.emit(b.clone().setY(.1),10+x*26|0,1.4+x*2.4,.9),bt.emit(b.clone().setY(.15),4+x*12|0,1.5,1.6)}})}const tn=14.6,fi=-25,Pn=21,en=9,os=14.6,Is=[-21.75,-14.25,-6.75,.75,8.25,15.75],_u=[-18,-10.5,-3,4.5,12],On=14210252,bo=11052192,di=7630958,pi=8020048,Bl=11571320,aa=4207662,sr=13674576,mi=3420206,yu=15855079,bu=7476509,s_=[["#6a2cff","#a060ff","#3a1890","#38e890"],["#1fae6a","#58ffb0","#0e6a48","#b070ff"],["#8a1626","#e33a4a","#5a2ad0","#e0a040"],["#4a2ad8","#38d8a0","#7a3cff","#d8c060"]];function o_(i,t,e){const n=Fe(900+e),s=s_[e];i.save(),i.translate(t,0),i.beginPath(),i.rect(0,0,256,512),i.clip(),i.fillStyle="#060506",i.fillRect(0,0,256,512);const o=32,r=46;for(let c=-1;c<13;c++)for(let h=-1;h<9;h++){const u=h*o+(c%2?o/2:0)+o/2,f=c*(r/2)+r/2;i.fillStyle=s[n()*3|0],i.globalAlpha=.45+n()*.55,i.beginPath(),i.moveTo(u,f-r/2+2),i.lineTo(u+o/2-2,f),i.lineTo(u,f+r/2-2),i.lineTo(u-o/2+2,f),i.closePath(),i.fill()}i.globalAlpha=1;const a=210;if(i.fillStyle="#060506",i.beginPath(),i.arc(128,a,86,0,Ot),i.fill(),i.fillStyle=s[3],i.beginPath(),i.arc(128,a,78,0,Ot),i.fill(),i.fillStyle="#060506",i.strokeStyle="#060506",i.lineWidth=7,e===0)i.beginPath(),i.ellipse(128,a,58,30,0,0,Ot),i.stroke(),i.beginPath(),i.arc(128,a,16,0,Ot),i.fill();else if(e===1)i.beginPath(),i.moveTo(84,a-54),i.lineTo(172,a-54),i.lineTo(84,a+54),i.lineTo(172,a+54),i.closePath(),i.stroke();else if(e===2){i.beginPath();for(let c=0;c<7;c++){const h=c*3/7*Ot-Math.PI/2;i.lineTo(128+Math.cos(h)*62,a+Math.sin(h)*62)}i.closePath(),i.stroke()}else{i.beginPath(),i.arc(128,a-8,40,0,Ot),i.fill(),i.fillRect(106,a+20,44,30),i.fillStyle=s[3];for(const c of[-1,1])i.beginPath(),i.arc(128+c*16,a-8,10,0,Ot),i.fill()}const l=i.createLinearGradient(0,0,0,512);l.addColorStop(0,"rgba(255,255,255,0.16)"),l.addColorStop(.45,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,0.62)"),i.fillStyle=l,i.fillRect(0,0,256,512);for(let c=0;c<26;c++)i.fillStyle=`rgba(0,0,0,${.3+n()*.5})`,i.fillRect(n()*256,n()*512,10+n()*24,14+n()*30);i.restore()}function r_(){const i=new _e;i.name="arena:chapel";const t=new Xa,e=Fe(12888545),n=(D,Q)=>D+(Q-D)*e(),s=pu(t,{seed:61,a:[50,56,54],b:[132,138,128],rows:4,cols:4,size:1024}),o=pu(t,{seed:62,a:[62,60,66],b:[136,132,140],rows:8,cols:4}),r=Gs(t,{seed:63,a:[84,62,46],b:[168,132,100],planks:4}),a=De(t,1024,512,D=>{for(let Q=0;Q<4;Q++)o_(D,Q*256,Q)});a.wrapS=a.wrapT=Ln;const l=De(t,512,512,(D,Q)=>{const L=Fe(71);D.fillStyle="#060506",D.fillRect(0,0,Q,Q);const et=["#7a3cff","#38e890","#8a1626","#b070ff","#1fae6a","#e0a040"];for(const[B,Z,Mt]of[[236,150,16],[140,84,8]])for(let wt=0;wt<Mt;wt++){const Nt=wt/Mt*Ot+.03,te=(wt+1)/Mt*Ot-.03;D.fillStyle=et[(wt+(Mt===8?3:0))%et.length],D.globalAlpha=.6+L()*.4,D.beginPath(),D.arc(256,256,B,Nt,te),D.arc(256,256,Z,te,Nt,!0),D.closePath(),D.fill()}D.globalAlpha=1,D.fillStyle="#d8ffe8",D.beginPath(),D.arc(256,256,72,0,Ot),D.fill(),D.strokeStyle="#060506",D.fillStyle="#060506",D.lineWidth=9,D.beginPath(),D.ellipse(256,256,52,26,0,0,Ot),D.stroke(),D.beginPath(),D.arc(256,256,13,0,Ot),D.fill()}),c=De(t,1024,1024,(D,Q)=>{const L=Fe(72),et=Q/2;D.fillStyle="#000",D.fillRect(0,0,Q,Q),D.lineCap="round",D.lineJoin="round";for(const[B,Z,Mt]of[[16,26,"rgba(255,255,255,0.22)"],[4.5,8,"#ffffff"]]){const wt=Fe(73);D.strokeStyle=Mt,D.fillStyle=Mt,D.shadowColor="#ffffff",D.shadowBlur=Z,D.lineWidth=B;for(const Nt of[484,426,250,96])D.beginPath(),D.arc(et,et,Nt,0,Ot),D.stroke();D.beginPath();for(let Nt=0;Nt<=7;Nt++){const te=Nt*3/7*Ot-Math.PI/2;D.lineTo(et+Math.cos(te)*426,et+Math.sin(te)*426)}D.stroke(),D.beginPath();for(let Nt=0;Nt<=3;Nt++){const te=Nt/3*Ot+Math.PI/2;D.lineTo(et+Math.cos(te)*250,et+Math.sin(te)*250)}D.stroke(),D.beginPath(),D.ellipse(et,et,66,32,0,0,Ot),D.stroke(),D.beginPath(),D.arc(et,et,14,0,Ot),D.fill();for(let Nt=0;Nt<7;Nt++){const te=Nt/7*Ot-Math.PI/2;D.beginPath(),D.arc(et+Math.cos(te)*338,et+Math.sin(te)*338,22,0,Ot),D.stroke()}D.lineWidth=B*.7;for(let Nt=0;Nt<30;Nt++){const te=Nt/30*Ot;D.save(),D.translate(et+Math.cos(te)*455,et+Math.sin(te)*455),D.rotate(te+Math.PI/2),D.beginPath();let he=((wt()*3|0)-1)*9,P=-18;D.moveTo(he,P);for(let K=0;K<3;K++)he=((wt()*3|0)-1)*9,P+=12,D.lineTo(he,P);D.stroke(),D.restore()}}D.shadowBlur=0;for(let B=0;B<160;B++)D.fillStyle=`rgba(0,0,0,${.3+L()*.6})`,D.beginPath(),D.arc(L()*Q,L()*Q,3+L()*14,0,Ot),D.fill()});c.wrapS=c.wrapT=Ln;const h=De(t,256,256,(D,Q)=>{const L=Hs(Q,74,3,5),et=D.createImageData(Q,Q);for(let B=0;B<L.length;B++){const Z=255*li(.38,.85,L[B]);et.data[B*4]=et.data[B*4+1]=et.data[B*4+2]=Z,et.data[B*4+3]=255}D.putImageData(et,0,0)}),u=De(t,256,512,(D,Q,L)=>{Ci(D,256,75,6,5,[64,10,16],[128,26,36],6,1),D.drawImage(D.canvas,0,0,256,256,0,256,256,256),D.strokeStyle="#d0a850",D.fillStyle="#d0a850",D.lineWidth=5,D.strokeRect(14,14,Q-28,L-60),D.beginPath(),D.arc(128,150,70,0,Ot),D.stroke(),D.beginPath();for(let B=0;B<=7;B++){const Z=B*3/7*Ot-Math.PI/2;D.lineTo(128+Math.cos(Z)*66,150+Math.sin(Z)*66)}D.stroke(),D.beginPath(),D.ellipse(128,150,22,11,0,0,Ot),D.fill(),Mn(D,"THE CHARTER",128,280,200,34,vn),Mn(D,"ENDURES",128,326,200,40,vn),Mn(D,"SIGNED · SEALED",128,388,190,20,vn),Mn(D,"UNBURIED",128,416,190,20,vn),D.globalCompositeOperation="destination-out";const et=Fe(76);for(let B=0;B<Q;){const Z=14+et()*30;D.beginPath(),D.moveTo(B,L),D.lineTo(B+Z/2,L-20-et()*60),D.lineTo(B+Z,L),D.fill(),B+=Z}D.globalCompositeOperation="source-over"});u.wrapS=u.wrapT=Ln;const f=yh(t),d=bh(t),g=new $t({map:s,bumpMap:s,bumpScale:2,roughness:.72,vertexColors:!0}),v=new $t({map:o,bumpMap:o,bumpScale:1.6,roughness:.93,vertexColors:!0}),m=new $t({map:r,bumpMap:r,bumpScale:1.1,roughness:.8,vertexColors:!0}),p=new $t({roughness:.4,metalness:.45,vertexColors:!0}),M=new le(.25);M.box(2*tn+2,.3,Pn-fi+2,0,-.3,(fi+Pn)/2),i.add(M.build(g));const _=new le(.25),y=Pn-fi,R=(fi+Pn)/2;for(const D of[-1,1])_.box(.8,en,y+1.6,D*(tn+.4),0,R,bo);for(const D of[fi-.4,Pn+.4]){_.box(2*tn+1.6,en,.8,0,0,D,bo);const Q=new $s;Q.moveTo(-tn-.8,0),Q.lineTo(tn+.8,0),Q.lineTo(0,os-en+.4),Q.closePath(),_.add(new Yi(Q,{depth:.8,bevelEnabled:!1}),{p:[0,en,D-.4],c:bo})}for(const D of[-1,1]){for(const Q of Is){const L=D*(tn-.45);_.cyl(.4,.46,en-1.3,L,.7,Q,On,10).box(1.1,.7,1.1,L,0,Q,di).box(.92,.16,.92,L,.7,Q,On),_.box(1,.24,1,L,en-.84,Q,On).box(1.24,.6,1.24,L,en-.6,Q,di)}for(const Q of _u){const L=ir(2.9,3.7,1.9);L.holes.push(ir(2.2,3.55,1.6)),_.at([D*tn,2.2,Q],-D*Math.PI/2,()=>{_.add(new Yi(L,{depth:.34,bevelEnabled:!1,curveSegments:8}),{p:[0,-.18,0],c:On}),_.box(.12,4.6,.16,0,0,.1,di).box(2.3,.12,.16,0,3.4,.1,di).box(3.3,.24,.5,0,-.4,.1,di)})}}_.box(13,.22,12,0,0,-19,di).box(11,.22,10.6,0,.22,-19.7,bo).box(9,.22,9.2,0,.44,-20.4,On),_.box(3.6,1.05,1.3,0,.66,-20,bo).box(4,.12,1.6,0,1.71,-20,On).box(3.8,.14,1.46,0,.66,-20,di);for(const D of[-1,1])_.box(.3,.9,1.34,D*1.5,.8,-20,di);const C=[[.44,0],[.38,.5],[.3,1.2],[.36,1.48],[.2,1.62],[.09,1.67],[0,1.67]].map(([D,Q])=>new ut(D,Q));for(const D of[-1,1])_.box(1.1,1.2,1.1,D*10.4,0,-22.6,di).box(1.3,.14,1.3,D*10.4,1.2,-22.6,On),_.add(new In(C,10),{p:[D*10.4,1.34,-22.6],s:[1,1.25,.8],c:On}),_.limb([D*10.4-D*.3,2.9,-22.5],[D*10.4-D*.75,3.5,-22.1],.09,.06,On,6);for(const[D,Q,L]of[[-12.4,-1.6,6],[12.8,-9.2,7],[11.9,17.6,6],[-12.2,19.4,8],[-9.5,-15.6,4],[12.6,5.6,4]])for(let et=0;et<L;et++){const B=n(.2,.6);_.add(Bs(new de(B*1.4,B,B*1.1,2,2,2),B*.22,et+D),{p:[D+n(-1,1),B*.4,Q+n(-1.1,1.1)],r:[n(-.3,.3),n(0,3),n(-.3,.3)],c:e()<.5?bo:di})}_.add(new Qt(.42,.42,1.7,10),{p:[-11.6,.42,16.6],r:[Math.PI/2,0,.5],c:On});const U=ir(4.4,3.6,2);U.holes.push(ir(3.3,3.5,1.5)),_.add(new Yi(U,{depth:.4,bevelEnabled:!1,curveSegments:8}),{p:[0,0,Pn],r:Math.PI,c:On}),_.add(new fe(2.56,.22,6,32),{p:[0,9.7,fi+.08],c:On}),_.add(new fe(1.36,.16,6,24),{p:[0,10.2,Pn-.08],c:On}),i.add(_.build(v,!1,!0));const k=new le(.5),w=Math.atan2(os-en,tn+.8),S=Math.hypot(os-en,tn+.8);for(const D of[-1,1]){k.add(new de(S+.6,.25,y+1.6),{p:[D*(tn+.8)/2,(en+os)/2+.25,R],r:[0,0,-D*w],c:aa});for(const Q of[.25,.5,.75])k.box(.26,.3,y,D*(tn+.8)*(1-Q),en+(os-en)*Q-.25,R,pi)}k.box(.34,.4,y,0,os-.55,R,pi);for(const D of Is){k.box(2*tn,.4,.4,0,en-.2,D,pi).box(.32,os-en-.6,.32,0,en+.2,D,pi);for(const Q of[-1,1])k.limb([Q*(tn-.2),en+.1,D],[0,os-.5,D],.2,.2,Bl,4),k.limb([Q*6.5,en+.2,D],[0,en+3.2,D],.13,.13,pi,4),k.limb([Q*(tn-.6),6.6,D],[Q*10.6,en-.2,D],.14,.14,pi,4)}i.add(k.build(m,!1,!1));const I=new le(.8),Y=new le(1),q=(D,Q,L,et,B)=>{I.at([D,Q,L],B,()=>{I.box(et,.06,.5,0,.45,0,Bl).box(et,.8,.06,0,.3,-.27,pi).box(et,.1,.1,0,1.1,-.27,Bl).box(et,.28,.04,0,0,.2,pi);for(const Z of[-1,1])I.box(.07,1.16,.64,Z*et/2,0,-.03,aa),I.add(new Ze(.09,.26,4),{p:[Z*et/2,1.29,-.27],c:aa})})};[13,14.7,16.4,18.1].forEach((D,Q)=>{for(const L of[-1,1]){const et=(Q*2+(L>0?1:0))%8;et===1||et===6?q(L*5.6+n(-.4,.4),.33,D+.3,6.4,[-Math.PI/2+.06,n(-.25,.25),0]):et===3?q(L*6.2,0,D,6.4,n(.25,.45)):et===4?q(L*5.9,.5,D,6.4,[.5,n(-.2,.2),.14]):q(L*5.6,0,D,6.4,n(-.04,.04))}}),q(-10.9,.34,-13.6,3.6,[1.45,.8,.1]),q(10.6,.5,-13.4,3.6,[.3,-.9,.7]),q(-13.1,0,4.4,3,Math.PI/2),q(13.1,0,-3.2,3,-Math.PI/2+.12),I.box(1.62,4.3,.12,.85,0,Pn-.12,pi),I.at([-1.65,0,Pn-.12],.62,()=>{I.box(1.62,4.3,.12,.81,0,0,pi);for(const D of[.9,2.2,3.5])Y.box(1.4,.09,.03,.75,D,-.08,mi)},1,Y);for(const D of[.9,2.2,3.5])Y.box(1.4,.09,.03,.9,D,Pn-.2,mi);I.box(.74,.5,.46,0,1.83,-20.36,aa).box(.3,.012,.05,0,2.33,-20.36,328708);for(const D of[-1,1])Y.box(.05,.52,.48,D*.26,1.83,-20.36,sr);I.add(new de(.34,.03,.44),{p:[-.17,1.87,-19.62],r:[0,0,.14],c:yu}).add(new de(.34,.03,.44),{p:[.17,1.87,-19.62],r:[0,0,-.14],c:yu}),I.box(1.5,.02,1.64,0,1.83,-20,bu).box(1.5,1,.02,0,.84,-19.18,bu).box(1.5,.06,.03,0,.84,-19.17,sr);const at=[],tt=[];for(let D=0;D<40;D++){const Q=n(.55,1.9)*(D%2?1:-1);at.push({x:Q,y:1.83,z:n(-20.68,-19.34),h:n(.1,.46)})}for(const[D,Q,L,et]of[[-13.25,.22,6.2,15],[-14.65,.44,5.2,13],[-16.05,.66,4.2,10]])for(const B of[-1,1])for(let Z=0;Z<et;Z++)at.push({x:B*n(1.3,L),y:Q,z:D+n(-.14,.1),h:n(.08,.36)});for(let D=0;D<34;D++){const Q=e()*Ot,L=n(2.3,3.6);at.push({x:Math.cos(Q)*L*1.1,y:.66,z:-20+Math.sin(Q)*L*.7,h:n(.1,.5)})}tt.push({x:0,z:-17.4,r:6.5,y:.7},{x:0,z:-13.6,r:5,y:.25});for(const D of[-1,1]){const Q=D*3,L=-18.5;Y.cyl(.03,.05,1.7,Q,.66,L,mi,6).cyl(.2,.26,.06,Q,.66,L,mi,8);for(let et=0;et<7;et++){const B=et/7*Ot,Z=Q+Math.cos(B)*.36,Mt=L+Math.sin(B)*.36,wt=2.36+et%2*.16;Y.limb([Q,2.2,L],[Z,wt,Mt],.014,.012,mi,4).cyl(.045,.02,.03,Z,wt,Mt,sr,6),at.push({x:Z,y:wt+.03,z:Mt,h:n(.14,.26)})}}for(const D of[-1,1])for(const Q of Is){const L=D*(tn-1.5);for(let et=0;et<7;et++)at.push({x:L+n(-.35,.4),y:0,z:Q+n(-.7,.7),h:n(.1,.5)});tt.push({x:L,z:Q,r:1.9})}for(let D=0;D<7;D++){const Q=D/7*Ot-Math.PI/2,L=Math.cos(Q)*8.5,et=Math.sin(Q)*8.5;for(let B=0;B<8;B++)at.push({x:L+n(-.4,.4),y:0,z:et+n(-.4,.4),h:n(.07,.3)});tt.push({x:L,z:et,r:1.5})}for(const[D,Q]of[[-12.6,-9.4],[12.6,7.4],[-12.4,10.6],[12.5,-17.5]]){Y.cyl(.025,.04,1.5,D,0,Q,mi,6).cyl(.26,.26,.03,D,1.5,Q,mi,10);for(let L=0;L<3;L++)Y.limb([D,.5,Q],[D+Math.cos(L*2.1)*.3,0,Q+Math.sin(L*2.1)*.3],.02,.02,mi,4);for(let L=0;L<6;L++)at.push({x:D+n(-.2,.2),y:1.53,z:Q+n(-.2,.2),h:n(.1,.3)});tt.push({x:D,z:Q,r:1.6})}i.add(I.build(m,!0,!0),Y.build(p,!0,!1));const ft=new Qt(.026,.034,1,6);ft.translate(0,.5,0);const J=new Ha(ft,new $t({roughness:.55,emissive:6961684,emissiveIntensity:.55}),at.length),Et=new ce,Pt=new Dt;at.forEach((D,Q)=>{const L=n(.8,1.5);J.setMatrixAt(Q,Et.makeScale(L,D.h,L).setPosition(D.x,D.y,D.z)),J.setColorAt(Q,Pt.set(e()<.14?9050658:e()<.5?15855079:14864284))}),i.add(J);const yt=new Qx(at.map(D=>({x:D.x,y:D.y+D.h+.004,z:D.z,s:n(.08,.12)})),16773816,16747042,3.2,81);i.add(yt.mesh);const zt=oi(f,Ue(16747056,1),.2),Zt=new Ut(qf(tt),zt);Zt.renderOrder=1,i.add(Zt);const rt=new le(1),_t=[],Rt=[];_u.forEach((D,Q)=>{for(const L of[-1,1]){const et=(Q+(L>0?2:0))%4,B=new xh(ir(2.3,3.55,1.62),8),Z=B.attributes.position,Mt=B.attributes.uv;for(let he=0;he<Z.count;he++)Mt.setXY(he,(et+Z.getX(he)/2.3+.5)/4,Z.getY(he)/5.17);rt.add(B,{p:[L*(tn-.05),2.2,D],r:-L*Math.PI/2,uv:"keep"});const wt=Math.min(8.2,(tn-.3-Math.sqrt(Math.max(0,11.9*11.9-D*D)))/.78),Nt=new A(L*(tn-.3),5.3,D),te=new A(L*(tn-.3-wt*.78),5.3-wt*.61,D+.4);(et%2?Rt:_t).push(fr(Nt,te,2,3.2))}});const St=new ye({map:a,color:Ue(16777215,1.7)});i.add(rt.build(St,!1,!1));const Vt=new ye({map:l,color:Ue(16777215,1.6)}),jt=new Ut(new ws(2.5,40),Vt);jt.position.set(0,9.7,fi+.06);const Wt=new Ut(new ws(1.32,32),Vt);Wt.position.set(0,10.2,Pn-.06),Wt.rotation.y=Math.PI,i.add(jt,Wt);const ie=oi(d,Ue(10117887,1),.22),ht=oi(d,Ue(5828768,1),.18);i.add(new Ut(Da(_t),ie),new Ut(Da(Rt),ht));const xt=new Ut(fr(new A(0,9.7,fi+.4),new A(0,1.6,-17),4.4,5.6),ie),N=new Ut(new Ae(3.3,4.4),new ye({color:Ue(10469631,1.5),fog:!1}));N.position.set(0,2.2,Pn-.02),N.rotation.y=Math.PI;const Ft=new Ut(fr(new A(-.9,2.1,Pn-.3),new A(-2.6,.2,14.2),1,2.6),oi(d,Ue(10469631,1),.2));i.add(xt,N,Ft);const dt=new $t({map:u,roughness:.95,side:We,alphaTest:.5}),Ct=new le(1);Ct.add(new Ae(2.7,5.4),{p:[0,4.3,fi+.12],uv:"keep"});for(const D of[-1,1])Ct.add(new Ae(1.9,3.8),{p:[D*5.4,5.6,fi+.12],r:[0,0,D*.03],uv:"keep"});for(const D of[-1,1])Ct.add(new Ae(1.6,3.2),{p:[D*6.2,6.6,Pn-.12],r:[0,Math.PI,D*.05],uv:"keep"});i.add(Ct.build(dt,!1,!0));const bt=Ue(5832604,1.15),Ht=oi(c,bt.clone(),1),Lt=new Ut(new Ae(13.4,13.4),Ht);Lt.rotation.x=-Math.PI/2,Lt.position.y=.02,i.add(Lt);const b=[{y:.12,c:3108684,sx:.011,sz:.004},{y:.27,c:4864640,sx:-.007,sz:.009},{y:.42,c:2906698,sx:.004,sz:-.012}].map((D,Q)=>{const L=t.add(h.clone());L.needsUpdate=!0,L.repeat.set(2+Q*.5,3+Q*.7);const et=oi(L,Ue(D.c,1),.55),B=new Ut(new Ae(2*tn,y),et);return B.rotation.x=-Math.PI/2,B.position.set(0,D.y,R),B.renderOrder=2,i.add(B),{...D,tex:L}}),x=new $t({roughness:.35,metalness:.5,vertexColors:!0}),O=[],V=[[0,-.28],[.12,-.24],[.2,-.1],[.21,0],[.15,.1],[.06,.2],[.03,.3],[0,.32]].map(([D,Q])=>new ut(D,Q)),$=(D,Q,L,et,B)=>{const Z=new _e;Z.position.set(D,en-.2,Q);const Mt=new le(1),wt=new le(1);Mt.limb([0,0,0],[0,-L+.75,0],.012,.012,mi,4);for(let P=0;P<3;P++)Mt.limb([0,-L+.75,0],[Math.cos(P*2.1)*.2,-L+.02,Math.sin(P*2.1)*.2],.008,.008,mi,4);Mt.add(new In(V,12),{p:[0,-L,0],c:sr}),Mt.add(new fe(.215,.018,5,16),{p:[0,-L+.03,0],r:[Math.PI/2,0,0],c:sr}),wt.cyl(.218,.214,.05,0,-L-.06,0,void 0,12).add(new Be(.06,8,6),{p:[0,-L+.36,0]});const Nt=Ue(et,2.6),te=new ye({color:Nt.clone()});Z.add(Mt.build(x,!0,!1),wt.build(te,!1,!1));let he=null;B>0&&(he=new $i(et,B,22,2),he.position.set(0,-L-.2,0),Z.add(he)),i.add(Z),O.push({pend:new qa(Z,1.55,.35,.03,e()*6,.7),mat:te,base:Nt,light:he,phase:e()*9})};$(-5.2,Is[2],3.3,5832604,36),$(5.2,Is[2],3.2,10510591,0),$(-5.2,Is[4],3.2,10510591,36),$(5.2,Is[4],3.35,5832604,0);const G=new A(4,13,7),E=Ya(i,11851976,1.55,G);i.add(new br(4469354,725516,.8));const F=new $i(16748608,300,46,2);F.position.set(0,3.2,-17.2);const H=new Ks(5832604,.32);H.position.set(0,-10,0);const ot=new Ia(10510591,420,40,.7,.85,2);ot.position.set(-13.6,6.2,-3),ot.target.position.set(0,1,0);const z=new Ia(5832608,260,40,.7,.85,2);z.position.set(13.6,6.2,4.5),z.target.position.set(0,1,0),i.add(F,H,ot,ot.target,z,z.target);const lt=new Gi({count:620,seed:6,box:[26,9,26],vel:[.08,-.24,.05],size:.055,color:13948620,opacity:.5,sway:.4,centreY:4.5}),vt=new Gi({count:170,seed:7,box:[13,4.2,13],vel:[0,.34,0],size:.05,color:8257448,intensity:2.6,opacity:.9,additive:!0,sway:.25,twinkle:.6,plume:!0,centreY:2.1,anchor:[0,2.1,0]}),pt=new Fo({max:110,seed:11,color:8257448,intensity:2.6,size:.08,opacity:1,additive:!0,gravity:-.5,drag:1.2,life:1.3,grow:0}),mt=new Fo({max:60,seed:12,color:12107956,size:.5,opacity:.2,gravity:.4,drag:2.2,life:1.3,grow:2.4});i.add(lt.points,vt.points,pt.points,mt.points);let Gt=0;return $a({id:"chapel",group:i,tracker:t,background:new Dt(395274),fog:new Wo(791570,.017),keyLight:E,keyOffset:G,look:{exposure:1.12,bloomStrength:.9,bloomThreshold:.8,bloomRadius:.7,tint:new Dt(.95,1.03,1),vignette:.6},update(D,Q,L){Gt*=Math.exp(-2.8*D);const et=.6+.16*Math.sin(Q*1.1)+.06*Math.sin(Q*3.7)+Gt*.4;Ht.color.copy(bt).multiplyScalar(et),H.intensity=.32*et*1.3,yt.gust=Math.max(yt.gust,Gt*.5),yt.update(D,Q);const B=.9+.06*Math.sin(Q*8.3)+.04*Math.sin(Q*19.1);F.intensity=300*B,zt.opacity=.2*B;for(const Z of O){Z.pend.update(D,Q);const Mt=.8+.2*Math.sin(Q*1.7+Z.phase)+Gt;Z.mat.color.copy(Z.base).multiplyScalar(Mt),Z.light&&(Z.light.intensity=36*Mt)}for(const Z of b)Z.tex.offset.set(Q*Z.sx,Q*Z.sz);ie.opacity=.2+.04*Math.sin(Q*.5),ht.opacity=.17+.04*Math.sin(Q*.43+2),St.color.setScalar(1.6+.12*Math.sin(Q*.6)),lt.update(Q,L),vt.update(Q,L),pt.update(D),mt.update(D)},impact(D,Q){Gt=Math.min(1,Gt+Q);for(const L of O)L.pend.kick(D,Q);pt.emit(D.clone().setY(.1),8+Q*26|0,1.8+Q*2,1.8),mt.emit(D.clone().setY(.1),5+Q*12|0,1.2+Q*1.5,.6)}})}const cn=-12.6,me=16,gi=36,$n=-15.55,Ds=-21.6,mn=-.95,rs=-1.1,Vl=725016,la=[0,0,Math.PI/2],as=[Math.PI/2,0,0],gn=10132134,ve=7105656,jn=14212332,vi=14199888,He=8021076,Oi=12098176,a_=15855079,Mu=7476509,Hl=16761962;function l_(){const i=new _e;i.name="arena:depot";const t=new Xa,e=Fe(866567),n=(P,K)=>P+(K-P)*e(),s=Gs(t,{seed:81,a:[34,38,46],b:[112,114,120],planks:8,size:1024}),o=De(t,512,512,(P,K)=>{const Tt=Hs(K,82,4,5),Bt=Hs(K,83,24,3),Jt=P.createImageData(K,K);for(let ee=0;ee<Tt.length;ee++){const Ce=li(.52,.64,Tt[ee]),je=255*((.5+.2*Bt[ee])*(1-Ce)+.05*Ce);Jt.data[ee*4]=Jt.data[ee*4+1]=Jt.data[ee*4+2]=je,Jt.data[ee*4+3]=255}P.putImageData(Jt,0,0)},!1);o.repeat.set(.36,.36);const r=De(t,256,256,(P,K)=>{Ci(P,K,84,8,5,[24,24,28],[78,78,86],1,2);const Tt=Fe(85);for(let Bt=0;Bt<90;Bt++)P.fillStyle=`rgba(150,150,165,${.25+Tt()*.3})`,P.beginPath(),P.arc((Bt%10+.5)*25.6,((Bt/10|0)+.5)*28.4,1.6,0,Ot),P.fill()}),a=De(t,512,512,(P,K)=>{Ci(P,K,86,48,3,[22,22,24],[92,88,84])}),l=Gs(t,{seed:87,a:[44,58,60],b:[112,132,128],planks:8}),c=Gs(t,{seed:88,a:[70,52,40],b:[150,116,86],planks:4}),h=De(t,128,192,(P,K,Tt)=>{const Bt=P.createLinearGradient(0,0,0,Tt);Bt.addColorStop(0,"#ffe0a0"),Bt.addColorStop(1,"#d8843a"),P.fillStyle=Bt,P.fillRect(0,0,K,Tt),P.fillStyle="rgba(90,30,14,0.55)";for(const Jt of[0,1])P.beginPath(),P.moveTo(Jt*K,0),P.lineTo(Jt?K-46:46,0),P.quadraticCurveTo(Jt?K-30:30,Tt*.5,Jt*K,Tt*.78),P.closePath(),P.fill();P.fillStyle="#0a0808",P.fillRect(K/2-3,0,6,Tt),P.fillRect(0,Tt*.45,K,6),P.strokeStyle="#0a0808",P.lineWidth=8,P.strokeRect(0,0,K,Tt)}),u=De(t,1024,160,(P,K,Tt)=>{Ci(P,128,89,4,4,[16,18,20],[38,42,44],1,4),P.drawImage(P.canvas,0,0,128,128,0,0,K,Tt),P.strokeStyle="#f1ede7",P.lineWidth=5,P.strokeRect(9,9,K-18,Tt-18),P.fillStyle="#f1ede7",Mn(P,"PERDITION",K/2,66,560,92,vn),P.fillStyle="#e30016",Mn(P,"ALL DEPARTURES FINAL",K/2,128,520,30,vn),P.fillStyle="#f1ede7",Mn(P,"EST. NEVER",128,80,190,30,vn),Mn(P,"ELEV. 0 FT",K-128,80,190,30,vn)}),f=De(t,256,256,(P,K)=>{P.fillStyle="#0c0e0e",P.fillRect(0,0,K,K),P.strokeStyle="#8a7a5a",P.lineWidth=8,P.strokeRect(4,4,K-8,K-8),P.fillStyle="#e8e4d8",Mn(P,"DEPARTURES",K/2,34,210,30,vn),[["ASH FORK","NEVER"],["LAST BALLOT","LATE"],["SALVATION","CANCELLED"],["PERDITION","NOW"],["RECOUNT","PENDING"]].forEach(([Bt,Jt],ee)=>{const Ce=78+ee*36;P.fillStyle="rgba(232,228,216,0.85)",P.font=`bold 19px ${vn}`,P.textAlign="left",P.fillText(Bt,20,Ce),P.textAlign="right",P.fillStyle=ee===3?"#e30016":"rgba(232,228,216,0.85)",P.fillText(Jt,K-20,Ce),P.fillStyle="rgba(232,228,216,0.25)",P.fillRect(20,Ce+12,K-40,1.5)})}),d=De(t,256,256,(P,K)=>{P.fillStyle="#0a0a0a",P.fillRect(0,0,K,K);const Tt=P.createRadialGradient(128,128,10,128,128,120);Tt.addColorStop(0,"#fff6dc"),Tt.addColorStop(1,"#d8c89a"),P.fillStyle=Tt,P.beginPath(),P.arc(128,128,118,0,Ot),P.fill(),P.strokeStyle="#141210",P.lineWidth=7,P.stroke();for(let Bt=0;Bt<60;Bt++){const Jt=Bt/60*Ot,ee=Bt%5===0?92:104;P.lineWidth=Bt%5===0?6:2,P.beginPath(),P.moveTo(128+Math.cos(Jt)*ee,128+Math.sin(Jt)*ee),P.lineTo(128+Math.cos(Jt)*110,128+Math.sin(Jt)*110),P.stroke()}P.fillStyle="#141210",Mn(P,"XIII",128,48,60,26,vn)});for(const P of[u,f,d,h])P.wrapS=P.wrapT=Ln;const g=yh(t),v=bh(t),m=new $t({map:s,bumpMap:s,bumpScale:1.8,roughness:1,roughnessMap:o,vertexColors:!0}),p=new $t({map:r,bumpMap:r,bumpScale:.6,roughness:.36,metalness:.35,vertexColors:!0}),M=new $t({map:a,bumpMap:a,bumpScale:2.5,roughness:.8,vertexColors:!0}),_=new $t({map:l,bumpMap:l,bumpScale:1.6,roughness:.6,vertexColors:!0}),y=new $t({map:c,bumpMap:c,bumpScale:1.2,roughness:.55,vertexColors:!0}),R=new $t({roughness:.5,metalness:.2,vertexColors:!0}),C=$f(t,150,(P,K,Tt)=>{const Bt=Hs(512,90,3,6),Jt=P.createImageData(K,Tt);for(let ee=0;ee<Tt;ee++){const Ce=ee/(Tt/2);for(let je=0;je<K;je++){const Ke=(ee*K+je)*4;if(Ce>=1)Jt.data[Ke]=11,Jt.data[Ke+1]=16,Jt.data[Ke+2]=24;else{const Dn=Bt[ee*2%512*512+je%512],eo=li(.35,.8,Dn)*(.35+.65*Ce),Jn=li(.8,1,Ce);Jt.data[Ke]=(8+34*eo)*(1-Jn)+11*Jn,Jt.data[Ke+1]=(11+44*eo)*(1-Jn)+16*Jn,Jt.data[Ke+2]=(18+64*eo)*(1-Jn)+24*Jn}Jt.data[Ke+3]=255}}P.putImageData(Jt,0,0)});i.add(C),i.add(new Ut(Yf(118,3,15,31,!1),new ye({color:263690,side:We})));const U=new le(.3);U.box(260,.5,260,0,rs-.5,0,11579568);for(const P of[$n,Ds])U.add(new de(170,.16,3.2),{p:[0,rs+.05,P],c:14210256});i.add(U.build(M,!1,!0));const k=new le(.25);k.box(2*gi,1.15,me-cn,0,-1.15,(cn+me)/2),i.add(k.build(m,!1,!0));const w=new le(.5),S=new le(1),I=new le(.7),Y=new le(1),q=new le(1),nt=new le(1),at=new le(1),tt=new le(1);Y.box(2*gi,.012,.3,0,0,cn+.22,12104868),I.box(2*gi,.3,.2,0,-.3,cn-.1,He);for(let P=-gi+1;P<gi;P+=3)I.box(.3,1.1,.3,P,rs,cn-.16,He);for(const P of[$n,Ds]){for(const K of[-1,1])w.box(170,.15,.09,0,mn-.15,P+K*.975,jn).box(170,.03,.2,0,mn-.17,P+K*.975,ve);for(let K=-84;K<=84;K+=.95)I.box(.26,.13,2.7,K+n(-.05,.05),rs+.06,P,e()<.5?He:5917248,n(-.03,.03))}const ft=(P,K)=>{P.at([-7,mn,$n],0,K,1.25)},J=(P,K,Tt,Bt=18)=>new Qt(P,K,Tt,Bt);ft(w,()=>{w.box(11.2,.32,1.6,.6,.95,0,ve),w.add(J(1.05,1.05,7,24),{p:[1.4,2.5,0],r:la,c:gn}),w.add(J(1.1,1.1,.72,24),{p:[5.2,2.5,0],r:la,c:ve}),w.add(J(.84,.94,.16,20),{p:[5.63,2.5,0],r:la,c:gn}),w.limb([5.73,2.5,-.6],[5.73,2.5,.6],.035,.035,jn,5).limb([5.73,1.9,0],[5.73,3.1,0],.035,.035,jn,5),w.box(1.7,1.2,1.7,-1.6,1.3,0,ve),w.cyl(.3,.36,.9,4.9,3.45,0,ve,14).cyl(.66,.3,.8,4.9,4.3,0,gn,14).cyl(.5,.66,.24,4.9,5.1,0,ve,14),w.add(new fe(.5,.05,5,16),{p:[4.9,5.34,0],r:as,c:gn}),w.cyl(.4,.44,.34,.9,3.45,0,ve,12).add(new Be(.4,12,6,0,Ot,0,Math.PI/2),{p:[.9,3.79,0],c:ve}),w.box(.6,.64,.6,5.33,3.6,0,ve).box(.7,.07,.7,5.33,4.24,0,gn).box(.3,.3,.9,5.3,3.3,0,ve),w.box(2.5,2.5,2.4,-3.5,1.27,0,gn).box(3.1,.14,2.9,-3.5,3.77,0,ve).box(2.6,.12,2,-3.5,3.91,0,ve);for(const P of[-1,1]){w.box(1.1,.07,.05,-3.7,2.42,P*1.22,jn).box(1.1,.07,.05,-3.7,3.3,P*1.22,jn).box(.06,.9,.05,-3.7,2.45,P*1.22,jn);for(const K of[-1.7,.2,2.1]){w.add(J(.86,.86,.14,22),{p:[K,.86,P*.82],r:as,c:11550792}),w.add(new fe(.84,.06,5,22),{p:[K,.86,P*.9],c:jn}),w.add(J(.2,.2,.26,10),{p:[K,.86,P*.9],r:as,c:ve});for(let Tt=0;Tt<6;Tt++)w.limb([K,.86,P*.91],[K+Math.cos(Tt*1.047)*.8,.86+Math.sin(Tt*1.047)*.8,P*.91],.05,.035,11550792,4)}for(const K of[3.7,4.7])w.add(J(.42,.42,.12,14),{p:[K,.42,P*.82],r:as,c:11550792}).add(new fe(.41,.04,4,14),{p:[K,.42,P*.89],c:jn});w.box(4.3,.11,.06,.2,.52,P*1.02,jn).limb([2.1,.86,P*1.08],[3.9,.98,P*1.08],.045,.045,jn,5),w.add(J(.35,.35,1.15,12),{p:[4.2,.98,P*1.04],r:la,c:gn}),w.box(7.4,.07,.38,1.3,1.52,P*1.2,ve);for(const K of[-9.2,-8.2,-7,-6])w.add(J(.45,.45,.12,14),{p:[K,.45,P*.82],r:as,c:11550792}).add(new fe(.44,.04,4,14),{p:[K,.45,P*.89],c:jn})}w.box(.22,.42,2.1,5.95,.72,0,ve);for(let P=-4;P<=4;P++)w.limb([6,.95,P*.24],[7,.1,P*.1],.036,.03,gn,4);w.limb([6,.95,-.98],[7,.1,-.42],.05,.05,gn,4).limb([6,.95,.98],[7,.1,.42],.05,.05,gn,4).limb([7,.1,-.44],[7,.1,.44],.05,.05,gn,4),w.box(4.4,1.7,2.3,-7.6,1.05,0,gn).box(4.56,.12,2.42,-7.6,2.75,0,ve).box(4.5,.3,1.5,-7.6,.75,0,ve).box(.9,.12,.22,-5.1,1,0,jn),w.add(Bs(new Be(1,9,6),.3,4),{p:[-7.6,2.72,0],s:[1.95,.5,.98],c:4868690})}),ft(S,()=>{for(const P of[-1.6,-.2,1.2,2.6,4])S.add(new fe(1.062,.034,5,28),{p:[P,2.5,0],r:[0,Math.PI/2,0],c:vi});S.cyl(.42,.46,.34,2.7,3.45,0,vi,12).add(new Be(.42,12,6,0,Ot,0,Math.PI/2),{p:[2.7,3.79,0],s:[1,1.15,1],c:vi}),S.cyl(.07,.2,.3,3.85,3.72,0,vi,10).limb([3.85,3.5,-.26],[3.85,4.06,-.26],.02,.02,vi,4).limb([3.85,3.5,.26],[3.85,4.06,.26],.02,.02,vi,4).limb([3.85,4.06,-.26],[3.85,4.06,.26],.02,.02,vi,4),S.cyl(.04,.05,.4,2,3.5,.3,vi,6);for(const P of[-1,1])S.limb([-2.1,3,P*1.03],[4.8,3,P*1.03],.022,.022,vi,5)}),ft(q,()=>{for(const P of[-1,1])q.add(new Ae(1,.8),{p:[-3.7,2.9,P*1.215],r:P>0?0:Math.PI}),q.add(new Ae(1.5,.5),{p:[-1.6,1,P*.86],r:P>0?0:Math.PI});q.add(new Ae(.9,.9),{p:[-4.76,2.2,0],r:-Math.PI/2})}),ft(nt,()=>{nt.add(new ws(.25,18),{p:[5.64,3.92,0],r:Math.PI/2})});const Et=new A(-7+5.7*1.25,mn+3.92*1.25,$n),Pt=[-7+4.9*1.25,mn+5.4*1.25,$n];for(const P of[-27,-39.6]){w.box(11.6,2.7,2.9,P,mn+1,$n,8033416).box(12,.2,3.2,P,mn+3.7,$n,ve).box(9.6,.36,1.5,P,mn+3.9,$n,ve).box(11.2,.4,2.2,P,mn+.6,$n,ve);for(const K of[-4,-3,3,4])for(const Tt of[-1,1])w.add(J(.5,.5,.14,14),{p:[P+K,mn+.5,$n+Tt*1],r:as,c:ve});for(let K=0;K<8;K++){const Tt=e()<.6?n(.35,.8):.04;at.add(new Ae(.8,.95),{p:[P-4.55+K*1.3,mn+2.6,$n+1.46],uv:"keep",c:new Dt(Tt,Tt*.9,Tt*.7)})}}for(const[P,K]of[[9.5,10512984],[21,9079418],[32.5,10512984],[-14,9079418]]){w.box(10.4,3,2.8,P,mn+.9,Ds,K).box(10.8,.18,3.1,P,mn+3.9,Ds,ve).box(2.3,2.6,.1,P+.6,mn+1.1,Ds+1.44,ve);for(const Tt of[-3.8,-2.8,2.8,3.8])w.add(J(.48,.48,.14,12),{p:[P+Tt,mn+.48,Ds+1],r:as,c:ve});for(let Tt=0;Tt<9;Tt++)w.box(.06,3,.05,P-4.8+Tt*1.2,mn+.9,Ds+1.42,ve)}const yt=new le(.5),zt=15264996,Zt=5923944;yt.box(2*gi+4,7.2,.5,0,0,me+.25,13686996),yt.box(2*gi+4,.26,.62,0,4.5,me+.2,zt).box(2*gi+4.4,.34,.8,0,7.2,me+.2,zt).box(2*gi+4,.5,.58,0,0,me+.22,Zt),yt.add(new de(2*gi+5,.26,7.4),{p:[0,8.75,me+3.3],r:[-.4,0,0],c:Zt}),yt.box(7.4,2.7,.5,0,7.2,me+.1,13686996);const rt=new $s;rt.moveTo(-4.1,0),rt.lineTo(4.1,0),rt.lineTo(0,2),rt.closePath(),yt.add(new Yi(rt,{depth:.7,bevelEnabled:!1}),{p:[0,9.9,me-.2],c:Zt}),yt.box(8,.22,.8,0,9.75,me+.05,zt);for(const P of[-22,15])yt.box(1.1,2.6,1.1,P,9.2,me+4.6,9071200).box(1.3,.2,1.3,P,11.8,me+4.6,Zt);[-27.5,-21.5,-15.5,-9.5,-4.6,4.6,9.5,15.5,21.5,27.5].forEach((P,K)=>{const Tt=K===2||K===8?.05:n(.55,1);at.add(new Ae(1.5,2.1),{p:[P,2.3,me-.03],r:Math.PI,uv:"keep",c:new Dt(Tt,Tt,Tt)}),yt.box(1.86,.16,.16,P,1.1,me-.04,zt).box(1.86,.2,.2,P,3.36,me-.04,zt).box(.16,2.26,.14,P-.84,1.2,me-.04,zt).box(.16,2.26,.14,P+.84,1.2,me-.04,zt)});for(const P of[-27.5,-20.5,-13.5,-6.5,6.5,13.5,20.5,27.5]){const K=P===13.5?.5:P===-20.5?.25:.03;at.add(new Ae(1.1,1.4),{p:[P,5.9,me-.03],r:Math.PI,uv:"keep",c:new Dt(K,K*.95,K*.85)}),yt.box(1.4,.14,.14,P,5.08,me-.04,zt).box(1.4,.16,.16,P,6.6,me-.04,zt)}I.box(2.3,3,.12,0,0,me-.06,He).box(.06,3,.14,0,0,me-.08,3812904);for(const P of[-1,1])for(const K of[.3,1.6])I.box(.84,1.1,.03,P*.57,K,me-.14,Oi);yt.box(2.7,.2,.2,0,3,me-.04,zt).box(.2,3.9,.16,-1.25,0,me-.04,zt).box(.2,3.9,.16,1.25,0,me-.04,zt),at.add(new Ae(2.3,.6),{p:[0,3.5,me-.03],r:Math.PI,uv:"keep",c:new Dt(.8,.8,.8)}),yt.add(new de(64,.12,4.3),{p:[0,4.14,14],r:[-.1,0,0],c:Zt}),yt.box(64,.34,.07,0,3.6,11.9,zt);for(let P=-31.9;P<32;P+=.55)yt.add(new Ze(.22,.26,4),{p:[P,3.48,11.9],r:[Math.PI,Math.PI/4,0],s:[1,1,.16],c:zt});for(let P=-30;P<=30;P+=6){I.box(.2,3.94,.2,P,0,12.3,Oi).box(.34,.5,.34,P,0,12.3,He).box(.3,.1,.3,P,3.2,12.3,He);for(const K of[-1,1])I.limb([P,3.2,12.3],[P+K*.8,3.9,12.3],.045,.04,He,4);I.limb([P,3.3,12.3],[P,4.1,13.3],.045,.04,He,4).box(.12,.16,3.8,P,4,12.3+1.9,He)}i.add(yt.build(_,!1,!0));const Rt=new Ut(new Ae(6.6,1.03),new $t({map:u,roughness:.5,emissive:16777215,emissiveMap:u,emissiveIntensity:.3,side:We}));Rt.position.set(0,2.94,11.86),Rt.rotation.y=Math.PI;for(const P of[-1,1])S.limb([P*3,3.44,11.86],[P*3,3.62,11.88],.014,.014,ve,4);const St=new Ut(new Ae(1.7,1.7),new $t({map:f,roughness:.7,emissive:16777215,emissiveMap:f,emissiveIntensity:.35}));St.position.set(2.6,2.3,me-.05),St.rotation.y=Math.PI;const Vt=new ye({map:d,color:Ue(16777215,1.25)}),jt=new Ut(new Ae(1.9,1.9),Vt);jt.position.set(0,8.5,me-.2),jt.rotation.y=Math.PI;const Wt=new ye({color:657416}),ie=new de(.07,.48,.02).translate(0,.2,0),ht=new de(.045,.74,.02).translate(0,.32,0),xt=new Ut(ie,Wt),N=new Ut(ht,Wt);xt.position.set(0,0,.012),N.position.set(0,0,.02),xt.rotation.z=-.9975*Ot,jt.add(xt,N),i.add(Rt,St,jt);const Ft=new $t({roughness:.45,metalness:.4,vertexColors:!0}),dt=Ue(Hl,2.7),Ct=new ye({color:dt.clone()}),bt=[],Ht=[],Lt=(P,K,Tt,Bt,Jt)=>{const ee=new _e;ee.position.set(P,K,Tt);const Ce=new le(1),je=new le(1);Ce.limb([0,0,0],[0,-Bt,0],.012,.012,4868688,4),Ce.add(new Ze(.17,.14,6),{p:[0,-Bt-.05,0],c:4868688}).cyl(.13,.15,.05,0,-Bt-.44,0,4868688,6);for(let Dn=0;Dn<4;Dn++)Ce.limb([Math.cos(Dn*1.571+.78)*.12,-Bt-.12,Math.sin(Dn*1.571+.78)*.12],[Math.cos(Dn*1.571+.78)*.13,-Bt-.4,Math.sin(Dn*1.571+.78)*.13],.01,.01,4868688,3);je.cyl(.07,.09,.26,0,-Bt-.39,0,void 0,6),ee.add(Ce.build(Ft,!0,!1),je.build(Ct,!1,!1));let Ke=null;Jt>0&&(Ke=new $i(Hl,Jt,24,2),Ke.position.set(0,-Bt-.3,0),ee.add(Ke)),i.add(ee),bt.push({pend:new qa(ee,2.6,.4,.05,e()*6,1.2),light:Ke,base:Jt,phase:e()*20}),Ht.push({x:P,z:Tt,r:3.4})};for(const P of[-18,-6,6,18])Lt(P,3.62,12.1,.3,Math.abs(P)<7?46:0);for(const P of[-30,30])Lt(P,3.62,12.1,.3,0);for(const[P,K]of[[-9.6,0],[9.6,110],[-25,0],[25,0]])w.cyl(.06,.1,3.7,P,0,cn+.6,gn,8).cyl(.16,.2,.5,P,0,cn+.6,ve,8).cyl(.09,.09,.1,P,2.2,cn+.6,ve,8),w.limb([P,3.7,cn+.6],[P,4.05,cn+.9],.035,.03,gn,5).limb([P,4.05,cn+.9],[P,3.95,cn+1.25],.03,.022,gn,5),Lt(P,3.95,cn+1.25,.25,K);const b=oi(g,Ue(Hl,1),.2),x=new Ut(qf(Ht),b);x.renderOrder=1,i.add(x);const O=(P,K,Tt,Bt,Jt)=>{I.at([P,K,Tt],Jt,()=>{I.box(Bt,Bt,Bt,0,0,0,Oi);for(const ee of[-1,1])for(const Ce of[-1,1])I.box(.07*Bt,Bt*1.02,.07*Bt,ee*Bt*.47,0,Ce*Bt*.47,He);for(const ee of[-1,1])I.box(Bt*1.02,.07*Bt,Bt*1.02,0,ee>0?Bt*.93:0,0,He)})};[[14.6,0,-6.8,1.1,.2],[15.9,0,-6.2,.9,-.3],[14.9,1.1,-6.7,.8,.6],[15.2,0,-4.9,.7,.1],[17.2,0,-7.6,1.2,.05],[17.1,1.2,-7.5,.7,.5],[-20.5,0,9.5,1,.3],[-21.6,0,8.6,.8,-.2],[22,0,9,1.1,.4],[-14.2,0,-9.6,.8,.25]].forEach(([P,K,Tt,Bt,Jt])=>O(P,K,Tt,Bt,Jt));const V=(P,K,Tt,Bt,Jt,ee,Ce,je)=>{Y.at([P,K,Tt],Ce,()=>{Y.box(Bt,Jt,ee,0,0,0,je).box(Bt*1.02,Jt*.08,ee*1.02,0,Jt*.62,0,2761760);for(const Ke of[-1,1])Y.box(.05,Jt*1.02,ee*1.03,Ke*Bt*.3,0,0,9071168).box(.05,.05,.03,Ke*Bt*.3,Jt*.5,ee*.52,vi)})};V(-13.6,0,8.6,1.1,.6,.6,.3,Mu),V(-13.4,.6,8.5,.8,.4,.5,.1,6969914),V(-14.9,0,9.4,.9,.7,.55,-.5,3033664),V(-12.9,0,9.9,.7,.45,.45,1.1,5914672),V(13.2,0,10.2,1,.55,.6,-.2,3816010),V(9.4,0,5.4,.8,.26,.5,.8,6969914);const $=[[.3,0],[.37,.25],[.4,.5],[.37,.75],[.3,1]].map(([P,K])=>new ut(P,K));for(const[P,K]of[[13.4,8.4],[14.3,8.9],[13.9,9.7],[-17.6,-8.4],[-18.5,-8]]){I.add(new In($,12),{p:[P,0,K],r:n(0,3),c:Oi});for(const Tt of[.14,.5,.86])S.add(new fe(Tt===.5?.405:.35,.014,4,14),{p:[P,Tt,K],r:as,c:ve})}I.at([-15.6,0,-4.8],.35,()=>{I.box(2.4,.09,1.2,0,.56,0,Oi).box(.08,.9,1.2,-1.16,.6,0,He),I.limb([1.2,.56,0],[2.3,.9,0],.03,.03,He,5).limb([2.3,.9,-.3],[2.3,.9,.3],.025,.025,He,5);for(const P of[-.8,.8])for(const K of[-1,1]){I.add(new fe(.28,.03,4,14),{p:[P,.3,K*.66],c:He});for(let Tt=0;Tt<4;Tt++)I.limb([P-Math.cos(Tt*.785)*.27,.3-Math.sin(Tt*.785)*.27,K*.66],[P+Math.cos(Tt*.785)*.27,.3+Math.sin(Tt*.785)*.27,K*.66],.014,.014,He,3)}}),V(-15.9,.65,-4.9,.9,.5,.6,.45,5914672),V(-15,.65,-4.5,.6,.36,.4,.1,Mu);const G=new $s;G.moveTo(-.22,0),G.lineTo(.22,0),G.lineTo(.36,.55),G.lineTo(.2,2),G.lineTo(-.2,2),G.lineTo(-.36,.55),G.closePath(),I.at([-17.2,0,10.4],.5,()=>{I.add(new Yi(G,{depth:.4,bevelEnabled:!1}),{p:[0,.62,-1],r:[Math.PI/2,0,0],c:Oi}),I.add(new Yi(G,{depth:.04,bevelEnabled:!1}),{p:[.12,.68,-1],r:[Math.PI/2,.14,0],c:13676688});for(const P of[-.6,.6])I.box(.9,.06,.1,0,.18,P,He).limb([-.4,0,P],[-.3,.2,P],.03,.03,He,4).limb([.4,0,P],[.3,.2,P],.03,.03,He,4)});for(const P of[-7.1,7.1,-18.5,18.5]){I.box(2.2,.06,.5,P,.46,me-.5,Oi).box(2.2,.5,.05,P,.6,me-.26,Oi);for(const K of[-1,1])w.box(.06,.46,.5,P+K*.95,0,me-.5,ve).box(.06,.7,.06,P+K*.95,.46,me-.27,ve)}for(let P=0;P<46;P++){const K=e()*Ot,Tt=n(7.6,14),Bt=Math.cos(K)*Tt,Jt=Math.sin(K)*Tt;Jt<cn+.5||Jt>11.5||Y.box(.16,.012,.24,Bt,P*2e-4,Jt,e()<.85?a_:13156256,n(0,3))}I.at([45,rs,5],.3,()=>{for(let P=0;P<4;P++){const K=P*1.571+.78;I.limb([Math.cos(K)*3.1,0,Math.sin(K)*3.1],[Math.cos(K)*2.5,7,Math.sin(K)*2.5],.16,.14,He,5),I.limb([Math.cos(K)*3,1,Math.sin(K)*3],[Math.cos(K+1.571)*2.6,6,Math.sin(K+1.571)*2.6],.07,.07,He,4)}I.cyl(3.1,3.1,.2,0,7,0,He,16).cyl(2.9,3,4.2,0,7.2,0,Oi,18).add(new Ze(3.3,1.5,18),{p:[0,12.15,0],c:He}),I.limb([-2.6,8,0],[-5.4,6.4,0],.16,.12,He,6)});for(const[P,K]of[[-27,16719888],[29,3211120]])w.cyl(.07,.1,6.4,P,rs,cn-1,gn,6).add(new de(1.5,.26,.05),{p:[P+.6,5,cn-1],r:[0,0,K===16719888?0:-.7],c:12599352}),w.box(.3,.36,.3,P,4.2,cn-1,ve),tt.add(new Be(.11,8,6),{p:[P,4.4+rs+1.1,cn-.82],c:K});let E=null;for(let P=-84;P<=84;P+=14){const K=-27+Math.sin(P*.05)*.8;I.limb([P,rs,K],[P+n(-.2,.2),8,K],.13,.09,5917248,5).box(.12,.12,2.4,P,7.3,K,5917248).box(.1,.1,1.6,P,6.6,K,5917248);const Tt=[-1.1,0,1.1].map(Bt=>new A(P,7.45,K+Bt));E&&Tt.forEach((Bt,Jt)=>I.limb(E[Jt],Bt,.012,.012,1710622,3)),E=Tt}i.add(w.build(p,!0,!0),S.build(R,!0,!1),I.build(y,!0,!0),Y.build(R,!0,!0));const F=Ue(16734740,3),H=new ye({color:F.clone(),side:We});i.add(q.build(H,!1,!1));const ot=new ye({color:Ue(16773320,4)});i.add(nt.build(ot,!1,!1)),i.add(at.build(new ye({map:h,vertexColors:!0,color:Ue(16777215,1.7)}),!1,!1)),i.add(tt.build(new ye({vertexColors:!0,color:Ue(16777215,2.6)}),!1,!1));const z=oi(v,Ue(16773320,1),.2);i.add(new Ut(fr(Et,new A(17,2.2,$n+.5),.5,5.5),z));const lt=new A(5,12,7),vt=Ya(i,9480412,1.7,lt);i.add(new br(2899296,657414,.75));const pt=new $i(12374271,0,0,0);pt.position.set(-40,70,-90);const mt=new $i(16734746,150,26,2);mt.position.set(-10.4,1.3,-13.3);const Gt=new Ia(16773320,900,46,.5,.7,2);Gt.position.copy(Et),Gt.target.position.set(11,0,-9.5),i.add(pt,mt,Gt,Gt.target);const D=new Gi({count:1400,seed:13,box:[24,11,24],vel:[-1.4,-17,-.7],size:.6,color:11058392,opacity:.34,additive:!0,streak:16,centreY:5.5}),Q=new Gi({count:260,seed:14,box:[22,.04,22],vel:[0,0,0],size:.09,color:12110048,opacity:.4,additive:!0,twinkle:1,twinkleSpeed:14,centreY:.05}),L=new Gi({count:70,seed:15,box:[2.4,7.5,2.4],vel:[.25,1.5,.1],size:1.7,grow:2.4,plume:!0,color:9411508,opacity:.15,sway:.3,centreY:0,anchor:[Pt[0]+.7,Pt[1]+3.4,Pt[2]]}),et=new Gi({count:34,seed:16,box:[3.4,1.7,3],vel:[.2,.45,.8],size:1,grow:1.6,plume:!0,color:10135228,opacity:.11,sway:.2,centreY:0,anchor:[-1.6,.55,-13.3]}),B=new Fo({max:110,seed:17,color:12110056,intensity:1.6,size:.07,opacity:.9,additive:!0,gravity:7,drag:.6,life:.7,grow:0});i.add(D.points,Q.points,L.points,et.points,B.points);const Z=new Wo(Vl,.02),Mt=new Dt(Vl),wt=new Dt(4872828);let Nt=4,te=-10,he=0;return $a({id:"depot",group:i,tracker:t,background:new Dt(Vl),fog:Z,keyLight:vt,keyOffset:lt,look:{exposure:1.15,bloomStrength:.8,bloomThreshold:.82,bloomRadius:.65,tint:new Dt(.94,.99,1.06),vignette:.55},update(P,K,Tt){K>Nt&&(te=K,Nt=K+7+e()*10);const Bt=K-te,Jt=Bt<0||Bt>.9?0:Bt<.07?1:Bt<.15?.15:Bt<.24?.8:Math.max(0,1-(Bt-.24)/.6)*.45;pt.intensity=4.5*Jt,C.material.color.setScalar(1+7*Jt),Z.color.copy(Mt).lerp(wt,Jt*.5),he*=Math.exp(-4*P);const ee=.85+.1*Math.sin(K*7.7)+.05*Math.sin(K*21.3);H.color.copy(F).multiplyScalar(ee),mt.intensity=150*ee;let Ce=0;for(const je of bt){je.pend.update(P,K);const Ke=.9+.07*Math.sin(K*11.3+je.phase)-he*.4*(.5+.5*Math.sin(K*50+je.phase));je.light&&(je.light.intensity=je.base*Ke),Ce+=Ke}Ce/=bt.length,Ct.color.copy(dt).multiplyScalar(Ce),b.opacity=.2*Ce,z.opacity=.18+.03*Math.sin(K*3.1),N.rotation.z=-.9666666666666667*Ot-Math.floor(K)%2*.03,D.update(K,Tt),Q.update(K,Tt),L.update(K,Tt),et.update(K,Tt),B.update(P)},impact(P,K){for(const Tt of bt)Tt.pend.kick(P,K);he=Math.min(1,he+K),B.emit(P.clone().setY(.08),10+K*30|0,1.6+K*2.5,2.6)}})}const c_=["saloon","mesa","chapel","depot"],h_={saloon:e_,mesa:i_,chapel:r_,depot:l_};function Kf(i){const t=h_[i]();return Xx(),t}const hi=(i,t,e,n,s,o,r={})=>({anim:i,startup:t,active:e,recovery:n,damage:s,range:o,arc:.55,hitstun:18,blockstun:11,push:.9,hand:"handR",...r}),ls=(i,t,e={})=>hi(i,7,3,11,34,1.35,{hand:t,cancel:["L2","H","SP1","GRAB"],sfx:"whooshLight",...e}),cs=(i,t,e={})=>hi(i,8,3,13,40,1.45,{hand:t,cancel:["L3","H","BH","SP1"],hitstun:20,sfx:"whooshLight",lunge:.25,...e}),hs=(i,t,e={})=>hi(i,11,4,20,62,1.55,{hand:t,cancel:["SP1","SP2","ULT"],hitstun:24,push:1.8,sfx:"whooshHeavy",lunge:.35,heavy:!0,...e}),us=(i,t,e={})=>hi(i,17,4,24,108,1.6,{hand:t,hitstun:28,blockstun:18,push:2.4,heavy:!0,cancel:["SP2","ULT"],sfx:"whooshHeavy",lunge:.3,...e}),fs=(i,t,e={})=>hi(i,21,5,27,122,1.7,{hand:t,hitstun:30,blockstun:20,push:2,heavy:!0,knockdown:!0,lunge:1.7,sfx:"whooshHeavy",...e}),ds=(i,t,e={})=>hi(i,14,4,28,78,1.45,{hand:t,hitstun:30,blockstun:16,push:.4,heavy:!0,launch:7.6,sfx:"whooshHeavy",lunge:.2,...e}),zi=(i={})=>hi("grab",8,3,26,125,1.15,{hand:"handL",grab:!0,unblockable:!0,arc:.45,sfx:"whooshLight",lunge:.35,...i}),zn=(i,t,e,n,s={})=>hi(i,e,3,n,0,0,{effect:t,melee:!1,hand:"tip",...s}),ps=(i,t,e={})=>hi(i,26,4,40,0,0,{effect:t,melee:!1,cost:100,hand:"tip",armor:!0,...e}),xr={vane:{id:"vane",stance:"blade",hp:1080,speed:2.7,power:1.08,voice:.72,color:15188842,stats:{power:5,speed:2,reach:4,guile:2},ai:{aggression:.6,zoning:.35,grabs:.2},look:{scale:1.05,shoulders:.238,chest:1.1,belly:.35,limb:1.08,age:.45,nose:.8,jaw:1.12,brow:1,skin:13214083,hairColor:9211020,eye:5925496,hair:"slick",beard:"chops",hat:"bicorne",coat:"greatcoat",weapon:"saber",extras:["epaulettes","sash","medals","gloves","collar"],colors:{coat:1713216,shirt:2305618,trousers:13617336,boots:854794,trim:14264890,accent:11538462,hat:922148}},moves:{L1:ls("jab","handL"),L2:cs("slash","tip",{range:1.75,damage:44}),L3:hs("backslash","tip",{range:1.8}),H:us("overhead","tip",{range:1.85,damage:118,startup:19}),FH:fs("thrust","tip",{range:2}),BH:ds("uppercut","tip",{range:1.6}),SP1:zn("slam","wave",20,26,{sfx:"saber"}),SP2:hi("charge",14,10,24,130,1.3,{hand:"chest",lunge:3.4,armor:!0,heavy:!0,knockdown:!0,cost:25,hitstun:30,blockstun:22,push:2.6,sfx:"dash"}),GRAB:zi(),ULT:ps("castUp","ultVane")}},crowe:{id:"crowe",stance:"boxer",hp:1120,speed:2.6,power:1.12,voice:.82,color:16764746,stats:{power:5,speed:2,reach:2,guile:3},ai:{aggression:.8,zoning:.2,grabs:.5},look:{scale:.98,shoulders:.245,chest:1.18,belly:.9,limb:1.18,age:.2,nose:1.2,jaw:1.2,brow:.6,skin:14264456,hairColor:1840144,eye:3811866,hair:"slick",beard:"handlebar",hat:"bowler",coat:"vest",weapon:"knuckles",extras:["chain","cigar"],colors:{coat:9071134,shirt:15261647,trousers:3877408,boots:1708042,trim:15777856,accent:7476509,hat:1511694}},moves:{L1:ls("jab","handL",{damage:38}),L2:cs("cross","tip",{damage:46}),L3:hs("hook","handL",{damage:70}),H:us("overhead","tip",{damage:124}),FH:fs("charge","chest",{lunge:2,range:1.3}),BH:ds("uppercut","tip",{damage:88}),SP1:zn("cast","coins",15,22,{sfx:"coin"}),SP2:zi({startup:12,lunge:2.6,damage:170,cost:25,sfx:"dash"}),GRAB:zi({damage:135}),ULT:ps("castUp","ultCrowe")}},rook:{id:"rook",stance:"caster",hp:960,speed:2.9,power:.98,voice:1.22,color:16773568,stats:{power:3,speed:3,reach:4,guile:3},ai:{aggression:.5,zoning:.55,grabs:.2},look:{scale:.96,shoulders:.198,chest:.94,belly:.1,limb:.9,age:.35,nose:.5,jaw:.9,brow:.3,skin:12159596,hairColor:13157564,eye:8018474,hair:"bun",beard:"none",hat:"preacher",coat:"robe",weapon:"megaphone",extras:["stole","collar"],colors:{coat:4864614,shirt:5917296,trousers:2761267,boots:657416,trim:13214794,accent:15855079,hat:1183766}},moves:{L1:ls("jab","handL"),L2:cs("slash","tip",{range:1.6}),L3:hs("kick","footR"),H:us("overhead","tip",{range:1.75}),FH:fs("thrust","tip",{range:1.85,lunge:1.5}),BH:ds("uppercut","tip"),SP1:zn("cast","cone",16,24,{sfx:"shout"}),SP2:zn("castUp","pillar",15,30,{cost:25,sfx:"bell"}),GRAB:zi(),ULT:ps("cast","ultRook")}},thorne:{id:"thorne",stance:"blade",hp:940,speed:3.2,power:.94,voice:.95,color:13213951,stats:{power:2,speed:4,reach:5,guile:5},ai:{aggression:.45,zoning:.4,grabs:.25},look:{scale:1.03,shoulders:.2,chest:.9,belly:.05,limb:.86,age:.4,nose:1.1,jaw:.86,brow:.5,skin:14861486,hairColor:2760740,eye:4872762,hair:"slick",beard:"goatee",hat:"tophat",coat:"tailcoat",weapon:"rapier",extras:["monocle","cravat","gloves"],colors:{coat:3807280,shirt:15130838,trousers:1840160,boots:789004,trim:14205562,accent:15855079,hat:1380118}},moves:{L1:ls("thrust","tip",{range:1.9,startup:8,damage:30}),L2:cs("slash","tip",{range:1.85,damage:36}),L3:hs("thrust","tip",{range:2.05,damage:58}),H:us("backslash","tip",{range:1.95,damage:98}),FH:fs("thrust","tip",{range:2.25,lunge:2.1,damage:112}),BH:ds("kick","footR",{damage:70}),SP1:zn("snap","ribbon",17,24,{sfx:"paper"}),SP2:zn("snap","teleport",10,16,{cost:25,sfx:"dash"}),GRAB:zi(),ULT:ps("thrust","ultThorne",{active:48})}},ash:{id:"ash",stance:"blade",hp:950,speed:3.3,power:.97,voice:.6,color:16726088,stats:{power:3,speed:5,reach:2,guile:5},ai:{aggression:.65,zoning:.4,grabs:.3},look:{scale:1.04,shoulders:.212,chest:.96,belly:0,limb:.92,age:.7,nose:.9,jaw:.9,brow:.9,skin:9075312,hairColor:789002,eye:16719920,eyeGlow:16715808,hair:"long",beard:"none",hat:"stetson",coat:"duster",weapon:"knife",extras:["raven","collar","gloves","shadowface"],colors:{coat:5524808,shirt:5906470,trousers:3814449,boots:525830,trim:9080726,accent:4196364,hat:723208}},moves:{L1:ls("slash","tip",{startup:6,damage:30,range:1.3}),L2:cs("backslash","tip",{startup:7,damage:36,range:1.35}),L3:hs("sidekick","footR",{damage:58}),H:us("thrust","tip",{startup:15,damage:100,range:1.55}),FH:fs("slash","tip",{lunge:2.3,range:1.5,damage:110}),BH:ds("uppercut","tip",{damage:72}),SP1:zn("cast","raven",16,22,{sfx:"caw"}),SP2:zn("snap","teleport",9,14,{cost:25,sfx:"dash"}),GRAB:zi(),ULT:ps("castUp","ultAsh")}},vega:{id:"vega",stance:"blade",hp:990,speed:3.25,power:1.02,voice:1.12,color:16742954,stats:{power:4,speed:4,reach:3,guile:3},ai:{aggression:.85,zoning:.3,grabs:.25},look:{scale:.95,shoulders:.2,chest:.95,belly:.05,limb:.94,age:.1,nose:.6,jaw:.92,brow:.5,skin:11040336,hairColor:1182730,eye:3810320,hair:"braid",beard:"none",hat:"bandana",coat:"poncho",weapon:"machete",extras:["bandolier"],colors:{coat:9049120,shirt:14208440,trousers:2891800,boots:3810324,trim:13148224,accent:14876694,hat:14876694}},moves:{L1:ls("slash","tip",{range:1.5}),L2:cs("backslash","tip",{range:1.55}),L3:hs("kick","footR",{damage:64}),H:us("overhead","tip",{range:1.7,damage:112}),FH:fs("sidekick","footR",{lunge:2}),BH:ds("uppercut","tip"),SP1:zn("overhead","dynamite",18,24,{sfx:"fuse"}),SP2:hi("slash",12,14,22,140,1.5,{hand:"tip",lunge:3.6,heavy:!0,knockdown:!0,cost:25,hitstun:30,blockstun:20,push:2.2,sfx:"dash"}),GRAB:zi(),ULT:ps("overhead","ultVega")}},coil:{id:"coil",stance:"boxer",hp:930,speed:2.85,power:1,voice:1.05,color:7332095,stats:{power:4,speed:3,reach:5,guile:4},ai:{aggression:.35,zoning:.8,grabs:.15},look:{scale:.97,shoulders:.205,chest:.95,belly:.25,limb:.9,age:.55,nose:1,jaw:.88,brow:.7,skin:14203040,hairColor:15263456,eye:3836592,hair:"wild",beard:"mustache",hat:"goggles",coat:"duster",weapon:"gauntlet",extras:["coilpack","gloves"],colors:{coat:12103836,shirt:4861984,trousers:2761760,boots:2102286,trim:12156986,accent:4861984,hat:2102286}},moves:{L1:ls("jab","handL"),L2:cs("cross","tip",{damage:44}),L3:hs("kick","footR"),H:us("hook","handL",{damage:100}),FH:fs("cross","tip",{lunge:1.6,damage:115}),BH:ds("uppercut","tip"),SP1:zn("cast","bolt",19,26,{sfx:"thunder"}),SP2:zn("castUp","overclock",14,30,{cost:25,sfx:"thunder"}),GRAB:zi(),ULT:ps("castUp","ultCoil")}},hollis:{id:"hollis",stance:"caster",hp:1040,speed:2.75,power:1.06,voice:.88,color:16726088,stats:{power:4,speed:3,reach:5,guile:5},ai:{aggression:.55,zoning:.6,grabs:.3},look:{scale:1.09,shoulders:.19,chest:.88,belly:0,limb:.8,age:1,nose:1.1,jaw:.8,brow:.8,skin:12103844,hairColor:15131354,eye:14217471,eyeGlow:11065599,hair:"long",beard:"none",hat:"crown",coat:"robe",weapon:"strings",extras:["veil","collar"],colors:{coat:3803664,shirt:1707022,trousers:1312777,boots:656902,trim:10123834,accent:1707022,hat:10123834}},moves:{L1:ls("jab","handL",{range:1.5}),L2:cs("slash","handR",{range:1.6}),L3:hs("backslash","handR",{range:1.7}),H:us("slam","handR",{range:1.7,damage:112}),FH:fs("shove","handR",{lunge:1.5}),BH:ds("castUp","handR",{range:1.5}),SP1:zn("pull","pull",18,22,{sfx:"strings"}),SP2:zn("snap","proxy",14,24,{cost:25,sfx:"strings"}),GRAB:zi(),ULT:ps("castUp","ultHollis")}}},u_=["vega","crowe","rook","coil","thorne","ash","vane","hollis"],Gl=Math.PI*2,Mh=(i,t,e)=>i<t?t:i>e?e:i,Sh=i=>Mh(i,0,1),f_=(i,t,e)=>i+(t-i)*e,_s=i=>{const t=Sh(i);return t*t*(3-2*t)},Mo=i=>1-Math.pow(1-Sh(i),3),or=i=>Math.pow(Sh(i),3),Kn=(i,t,e,n)=>f_(i,t,1-Math.exp(-e*n));function Ua(i,t){let e=(t-i)%Gl;return e>Math.PI&&(e-=Gl),e<-Math.PI&&(e+=Gl),e}const ue=(i=1,t)=>t===void 0?Math.random()*i:i+Math.random()*(t-i);function j(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}const d_=new A;class Zf{constructor(t){this.camera=t}pos=new A(0,1.8,8);look=new A(0,1.1,0);fov=40;yaw=0;shakeAmt=0;punchAmt=0;goalPos=new A(0,1.8,8);goalLook=new A(0,1.1,0);goalFov=40;rate=5;orbit=null;limit=11.2;get yawAngle(){return this.yaw}get position(){return this.pos}fight(t,e,n,s){this.orbit=null;const o=e.x-t.x,r=e.z-t.z,a=Math.hypot(o,r),l=Math.atan2(o,r);let c=l+Math.PI/2;Math.abs(Ua(this.yaw,c))>Math.PI/2&&(c=l-Math.PI/2),this.yaw+=Ua(this.yaw,c)*.045;const h=Math.max(1,1.55/this.camera.aspect),u=Mh((3.5+a*.92)*h,4.3,11),f=1.02+Math.max(n,s)*.4;this.goalLook.set((t.x+e.x)/2,f+.12,(t.z+e.z)/2),this.goalPos.set(this.goalLook.x+Math.sin(this.yaw)*u,f+.5+a*.07,this.goalLook.z+Math.cos(this.yaw)*u),this.goalFov=40,this.rate=6}shot(t,e,n=36,s=!1,o=3){this.orbit=null,this.goalPos.copy(t),this.goalLook.copy(e),this.goalFov=n,this.rate=o,s&&(this.pos.copy(t),this.look.copy(e),this.fov=n)}orbitShot(t,e,n,s,o,r=34,a=!0){this.orbit={center:t.clone(),radius:e,height:n,angle:s,speed:o},this.goalFov=r,this.rate=4,a&&(this.stepOrbit(0),this.pos.copy(this.goalPos),this.look.copy(this.goalLook),this.fov=r)}stepOrbit(t){const e=this.orbit;e.angle+=e.speed*t,this.goalLook.copy(e.center),this.goalPos.set(e.center.x+Math.sin(e.angle)*e.radius,e.center.y+e.height,e.center.z+Math.cos(e.angle)*e.radius)}shake(t){this.shakeAmt=Math.max(this.shakeAmt,t)}punch(t){this.punchAmt=Math.max(this.punchAmt,t)}distanceTo(t){return this.pos.distanceTo(t)}update(t){this.orbit&&this.stepOrbit(t),this.pos.x=Kn(this.pos.x,this.goalPos.x,this.rate,t),this.pos.y=Kn(this.pos.y,this.goalPos.y,this.rate,t),this.pos.z=Kn(this.pos.z,this.goalPos.z,this.rate,t),this.look.x=Kn(this.look.x,this.goalLook.x,this.rate*1.3,t),this.look.y=Kn(this.look.y,this.goalLook.y,this.rate*1.3,t),this.look.z=Kn(this.look.z,this.goalLook.z,this.rate*1.3,t),this.fov=Kn(this.fov,this.goalFov,this.rate,t);const e=Math.hypot(this.pos.x,this.pos.z);e>this.limit&&(this.pos.x*=this.limit/e,this.pos.z*=this.limit/e),this.pos.y<.25&&(this.pos.y=.25),this.shakeAmt=Math.max(0,this.shakeAmt-t*2.6),this.punchAmt=Math.max(0,this.punchAmt-t*5);const n=this.shakeAmt*this.shakeAmt*.35;this.camera.position.set(this.pos.x+ue(-n,n),this.pos.y+ue(-n,n),this.pos.z+ue(-n,n)),this.camera.lookAt(d_.copy(this.look).add(new A(ue(-n,n)*.5,ue(-n,n)*.5,0)));const s=this.fov-this.punchAmt*5;Math.abs(this.camera.fov-s)>.01&&(this.camera.fov=s,this.camera.updateProjectionMatrix())}}const p_=`
  attribute float aSize; attribute vec4 aColor; varying vec4 vColor;
  void main(){ vColor = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (300.0 / max(0.1, -mv.z)); gl_Position = projectionMatrix * mv; }`,m_=`
  varying vec4 vColor;
  void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c);
    float a = smoothstep(0.5, 0.0, d); a *= a;
    gl_FragColor = vec4(vColor.rgb, vColor.a * a); }`;class Su{constructor(t,e){this.cap=t,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.base=new Float32Array(t*2);const n=new Ee;n.setAttribute("position",new Xe(this.pos,3)),n.setAttribute("aColor",new Xe(this.col,4)),n.setAttribute("aSize",new Xe(this.size,1));const s=new sn({vertexShader:p_,fragmentShader:m_,transparent:!0,depthWrite:!1,blending:e?Zn:Wi});this.points=new Ga(n,s),this.points.frustumCulled=!1,this.points.renderOrder=10}points;pos;col;size;vel;life;max;grav;drag;base;cursor=0;spawn(t,e,n,s,o,r,a,l,c,h,u,f,d,g){const v=this.cursor;this.cursor=(v+1)%this.cap,this.pos.set([t,e,n],v*3),this.vel.set([s,o,r],v*3),this.col.set([a,l,c,g],v*4),this.size[v]=h,this.life[v]=u,this.max[v]=u,this.grav[v]=f,this.drag[v]=d,this.base[v*2]=h,this.base[v*2+1]=g}update(t){const{pos:e,vel:n,life:s,max:o,cap:r}=this;for(let l=0;l<r;l++){if(s[l]<=0)continue;s[l]-=t;const c=l*3;if(s[l]<=0){this.size[l]=0,this.col[l*4+3]=0;continue}const h=Math.exp(-this.drag[l]*t);n[c]=n[c]*h,n[c+1]=n[c+1]*h-this.grav[l]*t,n[c+2]=n[c+2]*h,e[c]=e[c]+n[c]*t,e[c+1]=e[c+1]+n[c+1]*t,e[c+2]=e[c+2]+n[c+2]*t,e[c+1]<.02&&this.grav[l]>0&&(e[c+1]=.02,n[c+1]=-n[c+1]*.3,n[c]=n[c]*.6,n[c+2]=n[c+2]*.6);const u=s[l]/o[l];this.col[l*4+3]=this.base[l*2+1]*Math.min(1,u*2.2),this.size[l]=this.base[l*2]*(.55+.45*u)}const a=this.points.geometry;a.attributes.position.needsUpdate=!0,a.attributes.aColor.needsUpdate=!0,a.attributes.aSize.needsUpdate=!0}}const Us=new Dt,ca=new Dt,So=new A;class g_{group=new _e;add=new Su(5e3,!0);alpha=new Su(2500,!1);rings=[];flashes=[];beams=[];ringGeo=new vh(.82,1,48);constructor(){this.group.add(this.add.points,this.alpha.points);for(let t=0;t<4;t++){const e=new $i(16777215,0,9,2);this.group.add(e),this.flashes.push({light:e,life:0,max:1,power:0})}}burst(t,e={}){const n=e.count??12,s=e.speed??3,o=e.size??.12,r=e.life??.6,a=e.additive===!1?this.alpha:this.add;Us.setHex(e.color??16762496),ca.setHex(e.color2??e.color??16762496);const l=e.radius??.05,c=e.focus??0;for(let h=0;h<n;h++){So.set(ue(-1,1),ue(-1,1),ue(-1,1)).normalize(),e.dir&&So.lerp(e.dir,c).normalize();const u=s*ue(.35,1),f=Math.random();a.spawn(t.x+ue(-l,l),t.y+ue(-l,l),t.z+ue(-l,l),So.x*u,So.y*u,So.z*u,Us.r+(ca.r-Us.r)*f,Us.g+(ca.g-Us.g)*f,Us.b+(ca.b-Us.b)*f,o*ue(.6,1.3),r*ue(.6,1.2),e.gravity??0,e.drag??1.5,e.additive===!1?.55:1)}}hit(t,e,n=16767392,s){this.burst(t,{count:10+e*26,color:16777215,color2:n,speed:5+e*7,size:.1+e*.08,life:.3+e*.25,dir:s,focus:.55,gravity:9,drag:2.4}),this.burst(t,{count:3+e*4,color:n,speed:.6,size:.7+e*.9,life:.16}),this.burst(t,{count:4+e*8,color:9074792,speed:1.6,size:.5,life:.8,additive:!1,drag:2.2,gravity:-.4}),this.light(t,n,6+e*22,.16),e>.55&&this.ring(t,n,1.2+e*1.6,.3,!0)}dust(t,e=1){this.burst(t,{count:8*e,color:10127992,color2:6049864,speed:1.6*e,size:.6,life:.9,additive:!1,drag:2.5,gravity:-.3,radius:.2,dir:new A(0,1,0),focus:.3})}ring(t,e,n,s=.4,o=!1){let r=this.rings.find(a=>a.life<=0);if(!r){if(this.rings.length>=12)return;const a=new Ut(this.ringGeo,new ye({transparent:!0,blending:Zn,depthWrite:!1,side:We}));a.renderOrder=9,this.group.add(a),r={mesh:a,life:0,max:1,radius:1},this.rings.push(r)}r.life=r.max=s,r.radius=n,r.mesh.position.copy(t),r.mesh.userData.billboard=o,o||(r.mesh.rotation.set(-Math.PI/2,0,0),r.mesh.position.y=Math.max(.04,t.y)),r.mesh.material.color.setHex(e).multiplyScalar(2),r.mesh.visible=!0}light(t,e,n,s=.2){const o=this.flashes.reduce((r,a)=>r.life<a.life?r:a);o.light.position.copy(t),o.light.color.setHex(e),o.life=o.max=s,o.power=n}beam(t,e,n=10475775,s=.18,o=.35){let r=this.beams.find(l=>l.life<=0);if(!r){if(this.beams.length>=10)return;const l=new Ee;l.setAttribute("position",new Xe(new Float32Array(14*3),3));const c=new dh(l,new Uf({transparent:!0,blending:Zn,depthWrite:!1}));c.frustumCulled=!1,this.group.add(c),r={line:c,life:0,max:1},this.beams.push(r)}const a=r.line.geometry.attributes.position;for(let l=0;l<14;l++){const c=l/13,h=l===0||l===13?0:o;a.setXYZ(l,t.x+(e.x-t.x)*c+ue(-h,h),t.y+(e.y-t.y)*c+ue(-h,h),t.z+(e.z-t.z)*c+ue(-h,h)),l%3===0&&this.burst(So.set(a.getX(l),a.getY(l),a.getZ(l)),{count:2,color:n,speed:1.5,size:.16,life:.25})}a.needsUpdate=!0,r.line.material.color.setHex(n).multiplyScalar(3),r.life=r.max=s,r.line.visible=!0}update(t,e){this.add.update(t),this.alpha.update(t);for(const n of this.rings){if(n.life<=0)continue;n.life-=t;const s=1-Math.max(0,n.life)/n.max;n.mesh.scale.setScalar(.15+n.radius*(1-Math.pow(1-s,3))),n.mesh.material.opacity=(1-s)*.9,n.mesh.userData.billboard&&n.mesh.quaternion.copy(e.quaternion),n.life<=0&&(n.mesh.visible=!1)}for(const n of this.flashes)n.life=Math.max(0,n.life-t),n.light.intensity=n.power*(n.life/n.max);for(const n of this.beams)n.life<=0||(n.life-=t,n.line.material.opacity=Math.max(0,n.life/n.max),n.life<=0&&(n.line.visible=!1))}}const v_={0:{react:24,block:.18,dodge:.04,think:34,combo:.25,punish:.2,idle:.45},1:{react:16,block:.42,dodge:.1,think:24,combo:.5,punish:.45,idle:.25},2:{react:11,block:.66,dodge:.18,think:16,combo:.75,punish:.7,idle:.1},3:{react:8,block:.8,dodge:.24,think:11,combo:.92,punish:.9,idle:.04}};class x_{t;wait=20;moveX=0;moveZ=0;moveFor=0;guard=0;queue=[];queueDir=0;seen=-1;chained=!1;constructor(t){this.t=v_[t]}think(t,e,n){const s={x:0,z:0,block:!1,press:[]};if(!n)return s;const o=this.t,r=t.def.ai,a=e.pos.x-t.pos.x,l=e.pos.z-t.pos.z,c=Math.hypot(a,l)||.01,h=a/c,u=l/c,f=(m,p=0)=>{s.x=h*m-u*p,s.z=u*m+h*p};if(t.state==="attack"){if(t.connected&&!this.chained&&t.move?.cancel&&(this.chained=!0,Math.random()<o.combo)){const m=t.move.cancel,p=m.includes("L2")||m.includes("L3")?Math.random()<.7?"light":"heavy":m.includes("ULT")&&t.meter>=100?"ult":(m.includes("SP2")&&t.meter>=25&&Math.random()<.5,"special");s.press.push(p),p==="special"&&m.includes("SP2")&&t.meter>=25&&f(1),p==="heavy"&&m.includes("BH")&&Math.random()<.4&&f(-1)}return s}if(this.chained=!1,!t.actionable)return s;if(e.state==="dazed")return c>1.5?f(1):s.press.push(t.meter>=0?"ult":"heavy"),s;if(e.state==="attack"&&e.move){const m=e.move,p=m.melee===!1?9:m.range+(m.lunge??0)+.7;if(e.frame===Math.min(o.react,m.startup)&&this.seen!==e.stats.attempts&&c<p){this.seen=e.stats.attempts;const M=Math.random();m.grab||m.unblockable?M<o.block&&(s.press.push("dodge"),f(-1)):M<o.dodge?(s.press.push("dodge"),f(0,Math.random()<.5?1:-1)):M<o.dodge+o.block&&(this.guard=m.startup-e.frame+m.active+6)}}if(this.guard>0)return this.guard--,s.block=!0,this.guard===0&&Math.random()<o.punish&&c<1.9&&(this.queue=["light","light","heavy"]),s;if(this.queue.length)return this.queueDir&&f(this.queueDir),s.press.push(this.queue.shift()),this.queueDir=0,this.wait=8,s;if(this.moveFor>0&&(this.moveFor--,s.x=this.moveX,s.z=this.moveZ),--this.wait>0||(this.wait=o.think+Math.floor(Math.random()*o.think),Math.random()<o.idle))return s;const d=(m,p,M)=>{this.moveX=h*m-u*p,this.moveZ=u*m+h*p,this.moveFor=M},g=Math.random(),v=e.state==="down"||e.state==="rise";if(t.meter>=100&&c<7&&!v&&g<.35+r.aggression*.3)return this.queue=["ult"],s;if(v)return d(c>2.4?1:-.6,.5,18),s;if(c>3.4)g<r.zoning?this.queue=["special"]:g<r.zoning+.12&&t.meter>=25?(this.queue=["special"],this.queueDir=1):g<.92?d(1,Math.random()<.3?Math.random()<.5?.7:-.7:0,30):(s.press.push("dodge"),f(1));else if(c>1.85)g<.3*r.aggression+.1?(this.queue=["heavy"],this.queueDir=1):g<.5&&t.meter>=25?(this.queue=["special"],this.queueDir=1):g<.5+r.zoning*.3?this.queue=["special"]:g<.9?d(r.aggression>Math.random()?1:-.7,Math.random()<.5?.8:-.8,22):(s.press.push("dodge"),f(0,1));else{const m=e.state==="block"||e.state==="blockstun",p=r.grabs*(m?1.6:.5);g<p*.5?this.queue=["grab"]:g<.45+r.aggression*.25?this.queue=Math.random()<o.combo?["light","light"]:["light"]:g<.72?(this.queue=["heavy"],this.queueDir=Math.random()<.35?-1:0):g<.84?this.guard=24:d(-1,Math.random()<.5?.6:-.6,20)}return s}}const Ws=["hips","spine","chest","neck","head","shL","elL","haL","shR","elR","haR","hpL","knL","ftL","hpR","knR","ftR"],Xs=Ws.length*3+6,Vn=Ws.length*3,To=Vn+3,wh=new Map(Ws.map((i,t)=>[i,t*3]));wh.set("pos",Vn);wh.set("tilt",To);function ms(i,t){const e=new Float32Array(Xs);t&&e.set(t);for(const[n,s]of Object.entries(i)){const o=wh.get(n);e[o]=s[0],e[o+1]=s[1],e[o+2]=s[2]}return e}function gs(i,t,e,n){for(let s=0;s<Xs;s++)i[s]=t[s]+(e[s]-t[s])*n;return i}const Wl={hips:[0,-.5,0],pos:[0,-.07,0],spine:[.08,.12,0],chest:[.06,.14,0],neck:[0,.12,0],head:[-.04,.14,0],hpL:[-.42,.45,.1],knL:[.5,0,0],ftL:[-.1,0,0],hpR:[.22,.3,.14],knR:[.55,0,0],ftR:[-.5,0,0],shL:[-.75,0,.2],elL:[-1.75,0,0],shR:[-.35,0,.25],elR:[-2.1,0,0]},__={boxer:Wl,blade:{...Wl,shR:[-.55,0,.3],elR:[-1.25,0,0],haR:[.7,0,0],shL:[-.5,0,.3],elL:[-1.5,0,0],pos:[0,-.09,0]},caster:{...Wl,hips:[0,-.3,0],pos:[0,-.03,0],head:[-.06,.02,0],chest:[0,.1,0],spine:[.02,.06,0],hpL:[-.25,.3,.08],knL:[.28,0,0],hpR:[.14,.25,.1],knR:[.3,0,0],ftR:[-.3,0,0],shL:[-.55,0,.35],elL:[-1.2,0,0],shR:[-.7,0,.3],elR:[-1.1,0,0],haR:[.5,0,0]}},y_={jab:{w:{shL:[-.6,0,.25],elL:[-2,0,0],chest:[.06,.2,0]},s:{shL:[-1.5,0,.05],elL:[-.08,0,0],chest:[.1,-.2,0],pos:[0,-.09,.07]}},cross:{w:{shR:[-.2,0,.35],elR:[-2.2,0,0],chest:[.05,-.1,0]},s:{shR:[-1.5,0,0],elR:[-.05,0,0],chest:[.12,.6,0],spine:[.1,.3,0],hips:[0,-.2,0],head:[-.04,-.3,0],pos:[0,-.1,.12],knR:[.3,0,0],shL:[-.3,0,.2],elL:[-2.1,0,0]}},hook:{w:{shL:[-.9,0,.9],elL:[-1.6,0,0],chest:[.05,.45,0]},s:{shL:[-1.45,0,-.35],elL:[-1.5,0,0],chest:[.1,-.5,0],hips:[0,-.8,0],head:[-.04,.5,0]}},uppercut:{w:{pos:[0,-.24,0],shR:[.3,0,.15],elR:[-1.2,0,0],chest:[.3,-.2,0],knL:[.9,0,0],hpL:[-.7,.45,.1]},s:{pos:[0,.05,.1],shR:[-2.55,0,.1],elR:[-.7,0,0],haR:[.9,0,0],chest:[-.15,.5,0],head:[-.25,-.2,0],hpR:[.35,.3,.14],knR:[.2,0,0],knL:[.2,0,0]}},overhead:{w:{shR:[-2.9,0,.2],elR:[-.9,0,0],haR:[.3,0,0],chest:[-.15,.2,0],pos:[0,-.02,0]},s:{shR:[-.95,0,-.1],elR:[-.3,0,0],haR:[1,0,0],chest:[.42,.4,0],spine:[.2,.1,0],pos:[0,-.16,.12],head:[-.2,-.1,0]}},slash:{w:{shR:[-1.3,0,1.1],elR:[-.6,0,0],haR:[1.2,0,0],chest:[.05,-.55,0]},s:{shR:[-1.4,0,-.7],elR:[-.3,0,0],haR:[1.3,0,0],chest:[.12,.8,0],hips:[0,-.1,0],head:[-.04,-.4,0],pos:[0,-.1,.08]}},backslash:{w:{shR:[-1.5,0,-.9],elR:[-1.2,0,0],haR:[1.2,0,0],chest:[.1,.8,0]},s:{shR:[-1.35,0,1],elR:[-.15,0,0],haR:[1.3,0,0],chest:[.05,-.5,0],hips:[0,-.8,0],head:[-.04,.6,0]}},thrust:{w:{shR:[-.1,0,.3],elR:[-1.9,0,0],haR:[1.5,0,0],chest:[.05,-.3,0],pos:[0,-.1,-.06]},s:{shR:[-1.5,0,0],elR:[-.02,0,0],haR:[1.5,0,0],chest:[.2,.65,0],hips:[0,-.15,0],head:[-.1,-.35,0],pos:[0,-.2,.22],hpL:[-.95,.45,.1],knL:[1,0,0],hpR:[.55,.3,.14],knR:[.15,0,0],shL:[.5,0,.5],elL:[-.3,0,0]}},kick:{w:{hpR:[-1.2,0,.05],knR:[1.6,0,0],chest:[-.1,.14,0]},s:{hpR:[-1.55,0,0],knR:[.05,0,0],ftR:[.25,0,0],chest:[-.3,.2,0],spine:[-.15,.12,0],shL:[-.3,0,.5],shR:[.2,0,.5],pos:[0,0,.05]}},sidekick:{w:{hips:[0,-.95,0],hpR:[-.5,0,.8],knR:[1.5,0,0],head:[-.04,.5,0]},s:{hips:[0,1.3,0],hpR:[-.25,0,1.4],knR:[.08,0,0],chest:[0,-.5,.4],spine:[0,.12,.25],head:[0,-.75,-.3],hpL:[-.1,-.4,.1],knL:[.25,0,0],shL:[-.5,0,.6],shR:[-.2,0,.9]}},charge:{w:{pos:[0,-.16,-.1],chest:[.3,-.1,0]},s:{pos:[0,-.13,.22],chest:[.55,-.6,0],spine:[.3,-.2,0],shL:[.2,0,.1],elL:[-2.2,0,0],head:[0,.75,0],hpL:[-.8,.45,.1],knL:[.9,0,0]}},slam:{w:{shL:[-2.8,0,.3],elL:[-.5,0,0],shR:[-2.8,0,.3],elR:[-.5,0,0],chest:[-.25,.3,0],pos:[0,.03,0],haR:[.2,0,0]},s:{shL:[-.7,0,.1],elL:[-.2,0,0],shR:[-.7,0,.1],elR:[-.2,0,0],haR:[.9,0,0],chest:[.75,.5,0],spine:[.4,0,0],pos:[0,-.36,.1],hpL:[-1,.45,.1],knL:[1.3,0,0],hpR:[.3,.3,.14],knR:[1.1,0,0],head:[-.4,0,0]}},cast:{w:{shR:[-.4,0,.5],elR:[-2.2,0,0],chest:[0,-.3,0]},s:{shR:[-1.55,0,.05],elR:[-.1,0,0],haR:[.4,0,0],chest:[.1,.55,0],head:[-.04,-.3,0],shL:[.3,0,.4],elL:[-.4,0,0],pos:[0,-.08,.06]}},castUp:{w:{shL:[-.3,0,.3],elL:[-1.4,0,0],shR:[-.3,0,.3],elR:[-1.4,0,0],chest:[.3,.3,0],pos:[0,-.15,0]},s:{shL:[-2.9,0,.5],elL:[-.3,0,0],shR:[-2.9,0,.5],elR:[-.3,0,0],chest:[-.2,.4,0],head:[-.35,0,0],pos:[0,.02,0]}},grab:{w:{shL:[-.9,0,.6],elL:[-1,0,0],shR:[-.9,0,.6],elR:[-1,0,0]},s:{shL:[-1.45,0,-.05],elL:[-.5,0,0],shR:[-1.45,0,-.05],elR:[-.5,0,0],chest:[.25,.4,0],pos:[0,-.1,.15]}},shove:{w:{shL:[-1.2,0,.2],elL:[-2,0,0],shR:[-1.2,0,.2],elR:[-2,0,0],chest:[-.1,.4,0],pos:[0,-.1,-.05]},s:{shL:[-1.5,0,.05],elL:[-.05,0,0],shR:[-1.5,0,.05],elR:[-.05,0,0],chest:[.3,.4,0],pos:[0,-.12,.2]}},snap:{w:{shR:[-1,0,.3],elR:[-1.9,0,0],chest:[0,.3,0],hips:[0,-.2,0]},s:{shR:[-1.5,0,.35],elR:[-1,0,0],chest:[-.05,.3,0],hips:[0,-.2,0],head:[.1,-.2,0]}},pull:{w:{shL:[-1.5,0,.3],elL:[-.2,0,0],shR:[-1.5,0,.3],elR:[-.2,0,0],chest:[.2,.4,0]},s:{shL:[-.7,0,.5],elL:[-2.1,0,0],shR:[-.7,0,.5],elR:[-2.1,0,0],chest:[-.2,.4,0],pos:[0,-.1,-.1]}}},Ge={hpL:[0,.15,.05],hpR:[0,.15,.05],shL:[.05,0,.1],elL:[-.15,0,0],shR:[.05,0,.1],elR:[-.15,0,0]},b_={block:{shL:[-1.25,0,-.25],elL:[-2.15,0,0],shR:[-1.2,0,-.25],elR:[-2.2,0,0],haR:[.2,0,0],chest:[.18,.3,0],pos:[0,-.13,-.03],head:[.12,.14,0]},hitHigh:{chest:[-.4,.3,0],spine:[-.2,.12,0],head:[-.5,.3,.2],shL:[-.2,0,.6],elL:[-.8,0,0],shR:[.1,0,.6],elR:[-.9,0,0],pos:[0,-.05,-.1]},hitMid:{chest:[.6,.2,0],spine:[.45,.12,0],head:[.3,.1,0],shL:[-.5,0,.2],elL:[-1.6,0,0],shR:[-.4,0,.2],elR:[-1.7,0,0],pos:[0,-.17,-.12],knL:[.8,0,0],knR:[.8,0,0]},stunned:{chest:[-.2,.5,0],shL:[.3,0,.9],elL:[-.4,0,0],shR:[.2,0,1],elR:[-.5,0,0],head:[-.3,0,.2],pos:[0,-.05,-.05]},dazed:{hips:[0,-.2,0],chest:[.25,.3,.1],spine:[.15,0,0],head:[.45,.1,.25],shL:[.05,0,.12],elL:[-.2,0,0],shR:[.05,0,.12],elR:[-.2,0,0],pos:[0,-.12,0],knL:[.6,0,0],knR:[.6,0,0],hpL:[-.3,.3,.12],hpR:[-.1,.3,.12],ftR:[-.2,0,0]},grabbed:{chest:[-.2,.3,0],head:[-.3,.1,.1],shL:[-.4,0,.9],elL:[-1.2,0,0],shR:[-.4,0,.9],elR:[-1.2,0,0],pos:[0,0,0],knL:[.3,0,0],knR:[.3,0,0]},dashF:{chest:[.4,.14,0],pos:[0,-.18,.1],hpL:[-.9,.45,.1],knL:[.9,0,0],hpR:[.6,.3,.14],knR:[.4,0,0]},dashB:{chest:[-.15,.14,0],pos:[0,-.16,-.1],hpL:[-.7,.45,.1],knL:[.3,0,0],hpR:[.4,.3,.14],knR:[1,0,0]},dashS:{chest:[.15,.14,.2],pos:[0,-.22,0],hpL:[-.4,.45,.4],knL:[.9,0,0],hpR:[.2,.3,.4],knR:[.9,0,0]}},M_={air:{tilt:[-1.15,0,0],chest:[-.3,0,0],head:[-.4,0,0],shL:[-.6,0,1.2],elL:[-.6,0,0],shR:[-.9,0,1],elR:[-.6,0,0],hpL:[-.8,0,.2],knL:[.9,0,0],hpR:[-.3,0,.25],knR:[.5,0,0]},down:{tilt:[-1.52,0,0],head:[.1,.3,0],shL:[.1,0,1.2],elL:[-.5,0,0],shR:[.2,0,.8],elR:[-.9,0,0],hpL:[-.6,0,.2],knL:[1,0,0],hpR:[-.05,0,.2],knR:[.15,0,0]},rise:{tilt:[-.2,0,0],pos:[0,-.45,0],chest:[.5,0,0],head:[-.2,0,0],shL:[-.4,0,.3],elL:[-.8,0,0],shR:[-.6,0,.3],elR:[-.6,0,0],hpL:[-1.4,.2,.15],knL:[1.7,0,0],hpR:[-.3,.2,.15],knR:[1.8,0,0]},kneel:{pos:[0,-.5,0],chest:[.3,0,0],spine:[.2,0,0],head:[.5,0,0],shL:[.05,0,.15],elL:[-.3,0,0],shR:[.05,0,.15],elR:[-.3,0,0],hpL:[-1.4,0,.1],knL:[1.5,0,0],hpR:[.1,0,.1],knR:[1.6,0,0],ftR:[.6,0,0]},stand:Ge,tpose:{...Ge,shL:[0,0,1.3],shR:[0,0,1.3],head:[-.3,0,0]},rigid:{...Ge,shL:[0,0,.02],shR:[0,0,.02],elL:[0,0,0],elR:[0,0,0],head:[-.2,0,0]},salute:{...Ge,shR:[-1.5,0,.9],elR:[-2.2,0,0],head:[-.1,0,0]},dance:{...Ge,shL:[-.4,0,1.4],elL:[-1.4,0,0],shR:[-2.4,0,.6],elR:[-1,0,0],hpL:[-1,0,.3],knL:[1.4,0,0],head:[.2,0,.5],chest:[0,0,.2]},dance2:{...Ge,shR:[-.4,0,1.4],elR:[-1.4,0,0],shL:[-2.4,0,.6],elL:[-1,0,0],hpR:[-1,0,.3],knR:[1.4,0,0],head:[.2,0,-.5],chest:[0,0,-.2]},limp:{pos:[0,-.1,0],chest:[.5,0,0],head:[.7,0,.2],shL:[-.3,0,.05],elL:[-.1,0,0],shR:[-.3,0,.05],elR:[-.1,0,0],hpL:[-.2,0,.05],knL:[.5,0,0],hpR:[-.1,0,.05],knR:[.4,0,0],ftL:[.7,0,0],ftR:[.7,0,0]},walkaway:{...Ge,hpL:[-.4,0,.05],knL:[.3,0,0],hpR:[.35,0,.05],knR:[.5,0,0],shL:[.3,0,.1],shR:[-.3,0,.1],chest:[.05,0,0]},walkaway2:{...Ge,hpR:[-.4,0,.05],knR:[.3,0,0],hpL:[.35,0,.05],knL:[.5,0,0],shR:[.3,0,.1],shL:[-.3,0,.1],chest:[.05,0,0]}},S_={vane:{intro:{...Ge,head:[-.22,0,0],chest:[-.1,0,0],shL:[.5,0,.1],elL:[-1.5,0,0],shR:[-.2,0,.25],elR:[-.3,0,0],haR:[1.5,0,0]},victory:{...Ge,shR:[-2.95,0,.25],elR:[-.15,0,0],haR:[.2,0,0],shL:[.5,0,.15],elL:[-1.6,0,0],chest:[-.15,0,0],head:[-.25,0,0]},quirk:{head:[-.25,.5,0],shL:[.4,0,.1],elL:[-1.5,0,0]}},crowe:{intro:{...Ge,shL:[-.3,0,.5],elL:[-1.9,0,0],shR:[-.6,0,.3],elR:[-2,0,0],chest:[-.12,0,0],head:[-.1,0,.1]},victory:{...Ge,shL:[-.4,0,1.3],elL:[-.6,0,0],shR:[-.4,0,1.3],elR:[-.6,0,0],chest:[-.28,0,0],head:[-.35,0,0],hpL:[0,.3,.2],hpR:[0,.3,.2]},quirk:{shR:[-.9,0,.1],elR:[-2.3,0,0],head:[0,.3,.15]}},rook:{intro:{...Ge,shL:[-2.7,0,.5],elL:[-.3,0,0],shR:[-2.7,0,.5],elR:[-.3,0,0],head:[-.4,0,0],chest:[-.15,0,0]},victory:{...Ge,shR:[-2.3,0,.3],elR:[-1.3,0,0],haR:[.6,0,0],shL:[-.7,0,-.35],elL:[-2,0,0],head:[-.3,0,0],chest:[-.12,0,0]},quirk:{shL:[-.9,0,-.3],elL:[-1.9,0,0],head:[.2,.14,0]}},thorne:{intro:{...Ge,chest:[.55,0,0],spine:[.3,0,0],head:[-.3,0,0],shR:[-.3,0,1.2],elR:[-.2,0,0],shL:[-.8,0,-.5],elL:[-1.6,0,0],hpR:[.35,.3,.05],knR:[.3,0,0]},victory:{...Ge,shR:[-.5,0,.5],elR:[-.6,0,0],haR:[-.6,0,0],shL:[-1.7,0,-.1],elL:[-2.3,0,0],head:[-.15,0,-.15],hips:[0,.3,0],hpL:[0,.3,.12]},quirk:{shL:[-1.7,0,-.1],elL:[-2.3,0,0],head:[-.1,.14,-.12]}},ash:{intro:{...Ge,head:[.45,0,0],shL:[-.9,0,-.5],elL:[-1.9,0,0],shR:[-.9,0,-.5],elR:[-1.9,0,0],haR:[.9,0,0]},victory:{...Ge,head:[.3,.6,0],hips:[0,.9,0],shL:[.1,0,.1],shR:[-.4,0,.6],elR:[-.4,0,0],haR:[1.2,0,0]},quirk:{head:[.2,-.5,0],chest:[.06,-.1,0]}},vega:{intro:{...Ge,shR:[-1.5,0,.1],elR:[-.1,0,0],haR:[1.5,0,0],shL:[-.2,0,.6],elL:[-1.8,0,0],hips:[0,-.4,0],head:[-.1,.4,0]},victory:{...Ge,shR:[-3,0,.2],elR:[-.05,0,0],haR:[1.5,0,0],shL:[-.2,0,.7],elL:[-1.9,0,0],head:[-.3,0,0],chest:[-.15,0,0],hpL:[0,.3,.2],hpR:[0,.3,.2]},quirk:{shR:[-1,0,.6],elR:[-1.5,0,0],haR:[1.2,0,0],head:[-.04,.3,.1]}},coil:{intro:{...Ge,shL:[-1.9,0,-.2],elL:[-2.3,0,0],shR:[-1.2,0,.3],elR:[-1.2,0,0],head:[.1,0,.15],chest:[.15,0,0]},victory:{...Ge,shR:[-2.6,0,.5],elR:[-.5,0,0],shL:[-1.9,0,-.2],elL:[-2.3,0,0],head:[-.25,0,.1],chest:[-.1,0,0]},quirk:{shL:[-1.9,0,-.2],elL:[-2.3,0,0],head:[.05,.14,.1]}},hollis:{intro:{...Ge,shL:[-1.2,0,.9],elL:[-.9,0,0],shR:[-1.2,0,.9],elR:[-.9,0,0],head:[.2,0,.2],chest:[.1,0,0]},victory:{...Ge,shL:[-1.3,0,.3],elL:[-.9,0,0],shR:[-1.6,0,.3],elR:[-.7,0,0],haR:[.6,0,0],head:[.15,0,-.3],chest:[.1,0,0]},quirk:{head:[.1,.14,.35],shR:[-1,0,.3],elR:[-1,0,0]}}};function w_(i,t){const e=ms(__[t]),n={};for(const[a,l]of Object.entries(y_))n[a]={w:ms(l.w,e),s:ms(l.s,e)};const s={};for(const[a,l]of Object.entries(b_))s[a]=ms(l,e);const o={};for(const[a,l]of Object.entries(M_))o[a]=ms(l);const r=S_[i];return{stance:e,strikes:n,react:s,full:o,intro:ms(r.intro),victory:ms(r.victory),quirk:ms(r.quirk,e)}}const gt=(i,t,e,n=0,s=0,o=0,r=1,a=1,l=1)=>{const c=new Ut(t,e);return c.position.set(n,s,o),c.scale.set(r,a,l),i.add(c),c},$e=(i,t=16,e=12)=>new Be(i,t,e);function E_(i,t,e){const n=t.age;gt(i,$e(.104,22,16),e.skin,0,.128,.004,.9,1.12,1),gt(i,$e(.085,18,12),e.skin,0,.062,.02,.86*t.jaw,.8-n*.08,.92),gt(i,$e(.03),e.skin,0,.012,.072,1.2*t.jaw,.8,.9);for(const l of[1,-1])gt(i,$e(.03),e.skin,l*.058,.092,.06,1,1-n*.4,.7-n*.25),gt(i,$e(.024,10,8),e.skin,l*.096,.115,-.004,.4,1.2,.8);const s=gt(i,new qi(.011,.04,4,8),e.skin,0,.118,.1);s.rotation.x=-.32,s.scale.set(1,1,1+t.nose*.5),gt(i,$e(.017+t.nose*.006,10,8),e.skin,0,.094,.108+t.nose*.008,1.1,.8,1),gt(i,new qi(.014+t.brow*.006,.085,4,8),e.skin,0,.152,.086).rotation.z=Math.PI/2;const o=[],r=[];for(const l of[1,-1]){gt(i,$e(.021,10,8),e.dark,l*.037,.134,.077,1.15,.8,.6);const c=new _e;c.position.set(l*.037,.134,.083),gt(c,$e(.0135,12,10),e.eyeWhite),gt(c,$e(.0078,10,8),e.iris,0,0,.0085,1,1,.6),gt(c,$e(.004,8,6),e.dark,0,0,.0125,1,1,.5),i.add(c),o.push(c);const h=new _e;h.position.set(l*.038,.158+t.brow*.002,.098),gt(h,new de(.044,.008+t.brow*.006,.014),e.hair).rotation.y=l*.25,i.add(h),r.push(h)}const a=gt(i,new de(.046,.005,.012),e.dark,0,.052,.094);if(gt(i,new qi(.006,.03,3,6),e.skin,0,.044,.095,1,1,.8).rotation.z=Math.PI/2,n>.5)for(const l of[1,-1])gt(i,new de(.004,.03,.004),e.dark,l*.05,.075,.082).rotation.z=l*.3;if(T_(i,t,e),A_(i,t,e),R_(i,t,e),t.extras.includes("monocle")){const l=gt(i,new fe(.02,.0028,6,20),e.trim,-.037,.134,.099);l.userData.keep=!0,gt(i,new ws(.019,16),new $t({color:12574975,roughness:.05,metalness:.6,transparent:!0,opacity:.35}),-.037,.134,.099),gt(i,new Qt(.0012,.0012,.14,4),e.trim,-.06,.07,.09).rotation.z=.25}if(t.extras.includes("cigar")&&(gt(i,new Qt(.007,.008,.07,8),new $t({color:4860952,roughness:.9}),.022,.05,.128).rotation.set(Math.PI/2-.2,0,-.3),gt(i,$e(.008,8,6),new $t({color:16734746,emissive:16730640,emissiveIntensity:4}),.032,.057,.162)),t.extras.includes("shadowface")&&gt(i,$e(.1,16,12),new ye({color:328452,transparent:!0,opacity:.82,depthWrite:!1}),0,.105,.03,.9,.95,.95),t.extras.includes("veil")){const l=new $t({color:1708566,roughness:.9,transparent:!0,opacity:.55,side:We,depthWrite:!1});gt(i,new Qt(.11,.15,.3,18,1,!0,Math.PI*.45,Math.PI*1.1),l,0,.1,-.01)}return{brows:r,mouth:a,eyes:o}}function T_(i,t,e){if(t.hair==="bald")return;const n=new Be(.108,20,12,0,Math.PI*2,0,Math.PI*.56),s=gt(i,n,e.hair,0,.134,-.008,.93,1.13,1.04);s.rotation.x=-.34;for(const o of[1,-1])gt(i,$e(.03,8,6),e.hair,o*.088,.13,.012,.5,1.5,1);if(t.hair==="long")gt(i,lr(.2,.085,.06),e.hair,0,.11,-.06,1.1,1,.5);else if(t.hair==="bun")gt(i,$e(.045),e.hair,0,.21,-.07);else if(t.hair==="braid")for(let o=0;o<6;o++)gt(i,$e(.024-o*.002,8,6),e.hair,.02,.07-o*.045,-.1-Math.sin(o*.5)*.015);else if(t.hair==="wild"){for(let o=0;o<11;o++){const r=o/11*Math.PI*2,a=.085;gt(i,new Ze(.024,.11,6),e.hair,Math.sin(r)*a,.2+Math.cos(o*2.1)*.012,Math.cos(r)*a*.9-.02).rotation.set(Math.cos(r)*.85,0,-Math.sin(r)*.85)}gt(i,new Ze(.03,.12,6),e.hair,0,.26,-.01)}}function A_(i,t,e){const n=t.beard;if(n!=="none"){if(n==="mustache"||n==="handlebar"||n==="full"||n==="long"||n==="goatee")for(const s of[1,-1]){const o=gt(i,new qi(.008,n==="handlebar"?.045:.026,3,6),e.hair,s*.02,.066,.104);if(o.rotation.z=Math.PI/2+s*(n==="handlebar"?-.15:.35),n==="handlebar"){const r=gt(i,new Ze(.007,.035,6),e.hair,s*.052,.078,.098);r.rotation.z=-s*.5}}if((n==="full"||n==="long")&&(gt(i,new Be(.088,16,10,0,Math.PI*2,Math.PI*.45,Math.PI*.55),e.hair,0,.066,.022,.9*t.jaw,.86,.98),n==="long"&&(gt(i,new Ze(.05,.24,10),e.hair,0,-.07,.07,1,1,.6).rotation.x=Math.PI+.12)),n==="goatee"&&(gt(i,new Ze(.02,.07,8),e.hair,0,-.012,.082).rotation.x=Math.PI+.25),n==="chops")for(const s of[1,-1])gt(i,$e(.04,10,8),e.hair,s*.078,.07,.03,.35,1.15,.85)}}function R_(i,t,e){const n=t.hat;if(n==="none")return;const s=new _e;s.position.set(0,.19,-.005),s.rotation.x=-.12,i.add(s);const o=(a,l)=>gt(s,qs([[.09,.012],[a*.6,.002],[a,l],[a,l-.008],[a*.6,-.008],[.09,0]],1,1,28),e.hat),r=(a,l)=>gt(s,new Qt(a,a,.022,24),e.accent,0,l,0);if(n==="stetson")o(.25,.03).scale.set(1,1,1.08),gt(s,qs([[.105,0],[.1,.07],[.085,.13],[.05,.135],[0,.118]],1,1.1,22),e.hat),r(.106,.014).scale.z=1.1;else if(n==="preacher")o(.23,-.004),gt(s,new Qt(.098,.104,.085,24),e.hat,0,.042,0),r(.106,.014);else if(n==="bowler")o(.15,.012),gt(s,new Be(.106,20,12,0,Math.PI*2,0,Math.PI/2),e.hat,0,0,0,1,1.05,1.06),r(.108,.012);else if(n==="tophat")o(.16,.014),gt(s,new Qt(.108,.098,.2,24),e.hat,0,.1,0),r(.103,.02);else if(n==="bicorne"){const a=gt(s,new Be(.2,24,12,0,Math.PI*2,0,Math.PI/2),e.hat,0,-.01,0,1.05,.85,.42);a.rotation.y=Math.PI/2,gt(s,new fe(.2,.006,6,28,Math.PI),e.trim,0,-.01,0,.42,.85,1.05).rotation.y=Math.PI/2,gt(s,new Qt(.03,.03,.008,12),e.accent,.088,.07,0).rotation.z=Math.PI/2,gt(s,new Ze(.014,.16,6),e.accent,0,.2,0)}else if(n==="goggles"){s.position.set(0,.165,.01),s.rotation.x=0,gt(s,new fe(.1,.009,6,24),e.boots).rotation.x=Math.PI/2;const a=new $t({color:6742271,emissive:2803967,emissiveIntensity:2.2,roughness:.1});for(const l of[1,-1]){const c=gt(s,new Qt(.026,.03,.03,14),e.trim,l*.04,0,.093);c.rotation.x=Math.PI/2,gt(s,new ws(.022,14),a,l*.04,0,.109)}}else if(n==="crown"){s.position.set(0,.2,0),s.rotation.x=0,gt(s,new fe(.094,.01,6,24),e.trim).rotation.x=Math.PI/2;for(let a=0;a<9;a++){const l=a/9*Math.PI*2;gt(s,new Ze(.011,.1+a%3*.05,5),e.trim,Math.sin(l)*.094,.06+a%3*.02,Math.cos(l)*.094).rotation.set(Math.cos(l)*.35,0,-Math.sin(l)*.35)}}else if(n==="bandana"){s.position.set(0,.17,0),s.rotation.x=-.1,gt(s,new Qt(.101,.103,.04,22,1,!0),e.accent),e.accent.side=We;for(const a of[.5,.9])gt(s,new de(.03,.11,.006),e.accent,.03-a*.04,-.05,-.106).rotation.set(.4,0,a-.6)}}function C_(i,t,e){const n=t.shoulders,s=.118*t.chest,o=[],r=i.chest,a=i.hips,l=i.spine,c=d=>{const g=[[.84,-.06],[.97,.08],[1.06,.2],[1.03,.275],[.72,.335],[.36,.355]],v=new In(g.map(([M,_])=>new ut(M,_)),22,d,Math.PI*2-d*2);v.scale(n*1.05,1,s*1.16),gt(r,v,e.coat);const m=.9+t.belly*.44,p=new In([[.86,-.06],[m,.06],[m,.15],[.9,.25]].map(([M,_])=>new ut(M,_)),22,d,Math.PI*2-d*2);p.scale(n*.9,1,s*(1.08+t.belly*.5)),gt(l,p,e.coat).position.z=t.belly*.03;for(const M of[1,-1])gt(r,new de(.05,.2,.012),e.accent,M*.055,.2,s*1.14).rotation.set(-.12,-M*.5,M*.22)},h=(d,g,v,m,p,M)=>{const _=(v-g)/m;for(let y=0;y<m;y++){const R=g+y*_,C=R+_/2,U=new Qt(p,M,d,3,3,!0,R-.02,_+.04);U.translate(0,-d/2,0),U.scale(1,1,.78);const k=new _e,w=Math.sin(C)*p,S=Math.cos(C)*p*.78;k.position.set(w,.07,S);const I=new Ut(U,e.coat);I.position.set(-w,0,-S),k.add(I),a.add(k),o.push({pivot:k,angle:C,axis:new A(Math.cos(C),0,-Math.sin(C)).normalize()})}},u=n*.92;switch(t.coat){case"greatcoat":c(.3),h(.62,.38,Math.PI*2-.38,9,u,u*1.5);break;case"duster":c(.42),h(.74,.5,Math.PI*2-.5,9,u,u*1.45);break;case"robe":c(.12),h(.84,.1,Math.PI*2-.1,11,u,u*1.7);break;case"tailcoat":c(.55),h(.56,Math.PI-.85,Math.PI+.85,4,u,u*1.15);break;case"vest":c(.5);break;case"poncho":{const d=qs([[.34,.36],[.9,.3],[1.5,.08],[1.62,-.12],[1.6,-.14]],n,s*1.9,24);gt(r,d,e.coat);break}}gt(a,new Qt(1,1,.045,20),e.boots,0,.085,0,n*.87,1,s*1.08),gt(a,new de(.05,.04,.012),e.trim,0,.085,s*1.08);const f=t.extras;if(f.includes("epaulettes"))for(const d of[1,-1]){gt(r,new Qt(.06,.07,.022,14),e.trim,d*(n+.005),.325,0,1.2,1,.9);for(let g=0;g<6;g++)gt(r,new Qt(.005,.005,.05,4),e.trim,d*(n+.05*Math.cos(g-2.5)+.03),.295,.055*Math.sin(g-2.5))}if(f.includes("sash")&&gt(r,new fe(.2,.016,6,28),e.accent,0,.14,0,n*5.1,s*6.6,1.6).rotation.set(Math.PI/2-.1,.75,0),f.includes("medals"))for(let d=0;d<5;d++)gt(r,new Qt(.013,.013,.005,10),e.trim,.05+d%3*.032,.21-Math.floor(d/3)*.04,s*1.2).rotation.x=Math.PI/2;if(f.includes("chain")){const d=gt(l,new fe(.07,.006,5,20,Math.PI),e.trim,.02,.17,s*(1.2+t.belly*.55));d.rotation.z=Math.PI,d.scale.set(1,.55,1),gt(l,new Qt(.022,.022,.008,12),e.trim,-.055,.13,s*(1.22+t.belly*.55)).rotation.x=Math.PI/2}if(f.includes("stole"))for(const d of[1,-1])gt(r,new de(.06,.6,.012),e.accent,d*.075,.02,s*1.22).rotation.x=-.06,gt(r,new de(.03,.03,.014),e.trim,d*.075,-.2,s*1.25);if(f.includes("cravat")&&(gt(r,$e(.04,10,8),e.accent,0,.3,s*.95,1.2,.9,.6),gt(r,new Ze(.035,.11,8),e.accent,0,.23,s*1.08,1,1,.4).rotation.x=Math.PI,gt(r,$e(.009,8,6),e.trim,0,.285,s*1.2)),f.includes("collar")&&gt(i.neck,new Qt(.066,.075,.08,16,1,!0),e.coat,0,.01,-.004),f.includes("bandolier")){gt(r,new fe(.2,.014,5,28),e.boots,0,.13,0,n*5.1,s*6.6,1.5).rotation.set(Math.PI/2-.08,-.75,0);for(let g=0;g<7;g++)gt(r,new Qt(.007,.007,.03,6),e.trim,.1-g*.033,.25-g*.04,s*1.2).rotation.z=.7}if(f.includes("raven")){const d=new _e;d.position.set(-n-.01,.39,-.01),gt(d,$e(.05,10,8),e.dark,0,0,0,.8,.9,1.5),gt(d,$e(.03,10,8),e.dark,0,.045,.05),gt(d,new Ze(.01,.045,5),e.boots,0,.042,.09).rotation.x=Math.PI/2,gt(d,new Ze(.03,.12,4),e.dark,0,-.01,-.1,1,1,.3).rotation.x=-Math.PI/2+.3;for(const g of[1,-1])gt(d,$e(.005,6,4),new $t({color:16719920,emissive:16715808,emissiveIntensity:5}),g*.016,.052,.072);r.add(d)}if(f.includes("coilpack")){const d=new _e;d.position.set(0,.16,-s*1.25),gt(d,new de(.2,.26,.09),e.boots);const g=new $t({color:8382207,emissive:3721471,emissiveIntensity:4});for(const v of[1,-1]){gt(d,new Qt(.014,.014,.3,8),e.trim,v*.06,.24,0);for(let m=0;m<5;m++)gt(d,new fe(.024,.005,5,12),e.trim,v*.06,.16+m*.045,0).rotation.x=Math.PI/2;gt(d,$e(.03,10,8),g,v*.06,.41,0)}r.add(d)}return o}function P_(i,t){const e=new _e;e.position.set(0,-.035,.01);const n=new Ve,s=new $t({color:13620956,roughness:.22,metalness:1}),o=(a,l,c)=>{const h=new $s;h.moveTo(0,-l/2),h.quadraticCurveTo(a*.5,-l/2-c,a,c*.6),h.quadraticCurveTo(a*.5,l/2-c*.5,0,l/2);const u=new Yi(h,{depth:.006,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:1});u.rotateY(-Math.PI/2),u.translate(.003,0,.06),gt(e,u,s),n.position.set(0,c*.6,a+.06)},r=(a=.12)=>{const l=gt(e,new Qt(.014,.016,a,8),t.boots,0,0,0);return l.rotation.x=Math.PI/2,l};switch(i){case"saber":r(),o(.86,.045,.07),gt(e,new fe(.05,.007,5,14,Math.PI),t.trim,0,-.035,.03).rotation.y=Math.PI/2,gt(e,new Qt(.03,.03,.008,12),t.trim,0,0,.065).rotation.x=Math.PI/2;break;case"rapier":r(),gt(e,new Qt(.003,.008,.95,6),s,0,0,.54).rotation.x=Math.PI/2,gt(e,new Be(.045,12,8,0,Math.PI*2,0,Math.PI/2),t.trim,0,0,.06).rotation.x=-Math.PI/2,gt(e,new Ze(.012,.06,6),t.trim,0,0,1.03).rotation.x=Math.PI/2,n.position.set(0,0,1.05);break;case"machete":r(.13),o(.6,.085,-.02);break;case"knife":r(.1),o(.3,.04,.01),gt(e,new de(.012,.07,.012),t.trim,0,0,.056);break;case"megaphone":{r(.1);const a=gt(e,qs([[.02,0],[.03,.1],[.06,.25],[.12,.36],[.125,.37]],1,1,18),t.trim,0,.05,-.03);a.rotation.x=Math.PI/2,a.material.side=We,gt(e,new fe(.123,.008,5,22),t.accent,0,.05,.34),n.position.set(0,.05,.36);break}case"knuckles":for(let a=0;a<4;a++)gt(e,new fe(.012,.006,5,10),t.trim,-.03+a*.02,-.015,.03).rotation.y=Math.PI/2;gt(e,new de(.085,.016,.02),t.trim,0,-.015,.045),n.position.set(0,-.02,.06);break;case"gauntlet":{e.position.set(0,-.13,0),gt(e,new Qt(.058,.05,.2,14),t.trim);const a=new $t({color:8382207,emissive:3721471,emissiveIntensity:4});for(let l=0;l<4;l++)gt(e,new fe(.062,.006,5,16),t.boots,0,-.07+l*.045,0).rotation.x=Math.PI/2;for(let l=0;l<3;l++){const c=l/3*Math.PI*2;gt(e,new Ze(.008,.12,5),t.trim,Math.sin(c)*.05,-.2,Math.cos(c)*.05).rotation.x=Math.PI}gt(e,new Be(.022,10,8),a,0,-.24,0),n.position.set(0,-.26,0);break}case"strings":{const a=new $t({color:3810326,roughness:.7});gt(e,new de(.26,.016,.026),a,0,-.01,.05),gt(e,new de(.026,.016,.2),a,0,-.01,.05);const l=new ye({color:16726088});for(const[c,h]of[[.12,.05],[-.12,.05],[0,.14],[0,-.04]])gt(e,new Qt(.0016,.0016,.32,3),l,c,-.17,h);n.position.set(0,-.3,.1);break}}return e.add(n),{object:e,tip:n}}function lr(i,t,e,n=0){const s=[],o=(r,a)=>{s.push(new ut(Math.max(1e-4,r),a))};return o(0,-i-e*.7),o(e*.72,-i-e*.42),o(e,-i),o(e+(t-e)*.3+n*.4,-i*.72),o(e+(t-e)*.7+n,-i*.32),o(t,0),o(t*.72,t*.42),o(0,t*.7),new In(s,14)}function qs(i,t,e,n=20){const s=new In(i.map(([o,r])=>new ut(Math.max(1e-4,o),r)),n);return s.scale(t,1,e),s}const ha=new A,wu={handL:.045,handR:.045,footL:.035,footR:.035,head:.12,chest:.15,hips:.13};class L_{constructor(t){this.look=t,this.scale=t.scale;const e=t.colors,n=(s,o,r=0)=>new $t({color:s,roughness:o,metalness:r});this.mats={skin:new au({color:t.skin,roughness:.52,sheen:.6,sheenRoughness:.5,sheenColor:new Dt(16747114),emissive:new Dt(t.skin).multiplyScalar(.06)}),hair:n(t.hairColor,.62),coat:new au({color:e.coat,roughness:.82,sheen:.5,sheenRoughness:.8,sheenColor:new Dt(e.coat).lerp(new Dt(16777215),.35),side:We}),shirt:n(e.shirt,.8),trousers:n(e.trousers,.85),boots:n(e.boots,.42,.1),trim:n(e.trim,.3,.9),accent:n(e.accent,.6),hat:n(e.hat,.75),dark:n(657158,.6),eyeWhite:n(15327958,.18),iris:new $t({color:t.eye,roughness:.15,emissive:new Dt(t.eyeGlow??0),emissiveIntensity:t.eyeGlow?3:0})},this.root.add(this.body),this.build(),this.root.scale.setScalar(t.scale),this.root.traverse(s=>{if(s.isMesh){const o=s;o.castShadow=!0,o.receiveShadow=!1,this.meshes.push(o)}})}root=new _e;body=new _e;joints={};anchors={};mats;scale;lift=0;grounded=!0;cur=new Float32Array(Xs);target=new Float32Array(Xs);rate=18;panels=[];lastPos=new A;vel=new A;brows=[];mouth;eyes=[];face="neutral";faceK={brow:0,mouth:1,lid:1};blink=2;meshes=[];tint=0;tintColor=new Dt;weapon=null;joint(t,e,n,s,o){const r=new _e;return r.position.set(n,s,o),e.add(r),this.joints[t]=r,r}mesh(t,e,n,s=0,o=0,r=0){const a=new Ut(t,e);return a.position.set(s,o,r),n.add(a),a}build(){const t=this.look,e=this.mats,n=t.limb,o=t.coat!=="none"&&t.coat!=="vest"&&t.coat!=="poncho"?e.coat:e.shirt,r=t.shoulders,a=.118*t.chest,l=this.joint("hips",this.body,0,.96,0),c=this.joint("spine",l,0,.1,0),h=this.joint("chest",c,0,.2,0),u=this.joint("neck",h,0,.32,0),f=this.joint("head",u,0,.07,0);this.mesh(qs([[0,-.16],[.6,-.14],[.98,-.05],[1,.03],[.86,.1],[0,.12]],r*.86,a*1.02),e.trousers,l);const d=.86+t.belly*.42;this.mesh(qs([[0,-.06],[.8,-.05],[d,.06],[d*.98,.14],[.88,.24],[0,.26]],r*.84,a*(.95+t.belly*.5)),e.shirt,c).position.z=t.belly*.03,this.mesh(qs([[0,-.04],[.78,-.02],[.92,.08],[1.02,.2],[.98,.27],[.7,.325],[.3,.35],[0,.352]],r,a*1.08),e.shirt,h),this.mesh(new Qt(.048*n,.056*n,.12,12),e.skin,u,0,0,0);for(const p of["L","R"]){const M=p==="L"?1:-1,_=this.joint(`sh${p}`,h,M*r,.27,0);this.mesh(new Be(.068*n,14,10),o,_),this.mesh(lr(.29,.06*n,.047*n,.008),o,_);const y=this.joint(`el${p}`,_,0,-.29,0);this.mesh(lr(.25,.046*n,.036*n,.006),o,y);const R=this.joint(`ha${p}`,y,0,-.27,0),C=t.extras.includes("gloves")?e.boots:e.skin,U=this.mesh(new Be(.046*n,12,10),C,R,0,-.03,.005);U.scale.set(.82,1.15,1),this.anchors[`hand${p}`]=U}for(const p of["L","R"]){const M=p==="L"?1:-1,_=this.joint(`hp${p}`,l,M*.092,-.05,0);this.mesh(lr(.43,.082*n,.058*n,.012),e.trousers,_);const y=this.joint(`kn${p}`,_,0,-.44,0);this.mesh(lr(.4,.058*n,.042*n,.014),e.boots,y).position.z=-.004;const R=this.joint(`ft${p}`,y,0,-.44,0);this.mesh(new Be(.058,12,10),e.boots,R,0,-.035,.055).scale.set(.86,.72,2.05),this.mesh(new de(.075,.03,.06),e.dark,R,0,-.068,-.025);const U=new Ve;U.position.set(0,-.045,.03),R.add(U),this.anchors[`foot${p}`]=U}this.anchors.head=new Ve,this.anchors.head.position.set(0,.13,0),f.add(this.anchors.head),this.anchors.chest=new Ve,this.anchors.chest.position.set(0,.15,0),h.add(this.anchors.chest),this.anchors.hips=l;const g=E_(f,t,e);this.brows=g.brows,this.mouth=g.mouth,this.eyes=g.eyes;const v=C_(this.joints,t,e);for(const p of v)this.panels.push({...p,a:0,v:0});const m=P_(t.weapon,e);this.weapon=m.object,(t.weapon==="gauntlet"?this.joints.elR:this.joints.haR).add(m.object),this.anchors.tip=m.tip}setWeaponVisible(t){this.weapon&&(this.weapon.visible=t)}setTarget(t,e=18){this.target.set(t),this.rate=e}snap(t){this.target.set(t),this.cur.set(t)}setFace(t){this.face=t}flash(t,e=1){this.tintColor.setHex(t),this.tint=e}point(t,e){return this.anchors[t].getWorldPosition(e)}override(t){for(const e of this.meshes)t?(e.userData.orig??=e.material,e.material=t):e.userData.orig&&(e.material=e.userData.orig,delete e.userData.orig)}clip(t){for(const e of Object.values(this.mats))e.clippingPlanes=t?[t]:null,e.needsUpdate=!0}update(t){const e=this.cur,n=this.target,s=1-Math.exp(-this.rate*t);for(let r=0;r<Xs;r++)e[r]=e[r]+(n[r]-e[r])*s;for(let r=0;r<Ws.length;r++){const a=Ws[r],l=this.joints[a],c=r*3,h=a.endsWith("R")&&a.length===3?-1:1;l.rotation.set(e[c],e[c+1]*h,e[c+2]*h)}if(this.joints.hips.position.set(e[Vn],.96+e[Vn+1],e[Vn+2]),this.body.rotation.set(e[To],0,e[To+2]),this.body.position.y=0,this.root.updateMatrixWorld(!0),this.grounded){let r=1/0;for(const a of Object.keys(wu)){const l=this.anchors[a].getWorldPosition(ha).y-wu[a]*this.scale;l<r&&(r=l)}this.body.position.y=(this.root.position.y-r)/this.scale+this.lift/this.scale+e[To+1]}else this.body.position.y=this.lift/this.scale+e[To+1];if(this.updateCloth(t),this.updateFace(t),this.tint>0){this.tint=Math.max(0,this.tint-t*5);for(const r of[this.mats.skin,this.mats.coat,this.mats.shirt,this.mats.trousers])r.emissive.copy(this.tintColor).multiplyScalar(this.tint*.38);this.tint===0&&this.mats.skin.emissive.setHex(this.look.skin).multiplyScalar(.06)}this.root.updateMatrixWorld(!0)}updateCloth(t){if(!this.panels.length||t<=0)return;const e=this.cur;this.root.getWorldPosition(ha),this.vel.subVectors(ha,this.lastPos).divideScalar(t),this.lastPos.copy(ha),this.vel.lengthSq()>900&&this.vel.set(0,0,0);const n=this.root.rotation.y+e[1],s=this.vel.x*Math.cos(n)-this.vel.z*Math.sin(n),o=this.vel.x*Math.sin(n)+this.vel.z*Math.cos(n),r=u=>Ws.indexOf(u)*3,a=e[r("hpL")],l=e[r("hpR")],c=e[r("hpL")+2],h=e[r("hpR")+2];for(const u of this.panels){const f=Math.cos(u.angle),d=Math.sin(u.angle),g=Math.min(1,Math.max(0,.5+d)),v=Math.min(1,Math.max(0,.5-d));let m=Math.max(0,f)*(g*Math.max(0,-a)+v*Math.max(0,-l))+Math.max(0,-f)*(g*Math.max(0,a)+v*Math.max(0,l));m+=Math.max(0,d)*Math.max(0,c)+Math.max(0,-d)*Math.max(0,h);const p=-(d*s+f*o)*.09,M=Math.min(1.5,.06+m*.95+Math.max(-.1,p)+Math.abs(this.vel.y)*.05);u.v+=((M-u.a)*90-u.v*11)*t,u.a+=u.v*t,u.pivot.quaternion.setFromAxisAngle(u.axis,-u.a)}}updateFace(t){const e=this.face,n=this.faceK,s=e==="angry"||e==="shout"?-.38:e==="hurt"||e==="ko"?.4:e==="smug"?.12:-.08,o=e==="shout"?5:e==="hurt"?3.4:e==="ko"?2.2:e==="smug"?.8:1;this.blink-=t,this.blink<-.12&&(this.blink=1.5+Math.random()*3.5);const r=e==="ko"?.12:e==="hurt"?.45:this.blink<0?.1:e==="angry"?.75:1;n.brow=Kn(n.brow,s,14,t),n.mouth=Kn(n.mouth,o,16,t),n.lid=Kn(n.lid,r,30,t),this.brows[0].rotation.z=n.brow,this.brows[1].rotation.z=-n.brow,this.mouth.scale.y=n.mouth;for(const a of this.eyes)a.scale.y=n.lid}dispose(){this.root.traverse(t=>{t.isMesh&&t.geometry.dispose()});for(const t of Object.values(this.mats))t.dispose()}}const Es=i=>Ws.indexOf(i)*3,Eu=Es("hpL"),Tu=Es("hpR"),Au=Es("knL"),Ru=Es("knR"),xi=Es("chest"),Xl=Es("shL"),ql=Es("shR"),ua=Es("head"),I_=24,_r=.4,si=new A;class Na{constructor(t,e){this.def=t,this.index=e,this.rig=new L_(t.look),this.anims=w_(t.id,t.stance),this.hp=t.hp,this.rig.snap(this.anims.stance)}rig;anims;pos=new A;facing=0;height=0;vy=0;kvx=0;kvz=0;hp;meter=0;state="idle";frame=0;dur=0;slot=null;move=null;connected=!1;blockAge=99;invuln=0;comboTaken=0;juggle=0;combo=0;comboTimer=0;hitHigh=!1;dazePending=!1;grabVictim=null;stats={damage:0,hits:0,attempts:0,maxCombo:0,parries:0,blocks:0,specials:0};infiniteMeter=!1;buffer=null;dashCd=0;dashX=0;dashZ=0;dashKind="dashF";walkPhase=0;walkAmt=0;spawned=!1;quirkAt=4;quirkK=0;out=new Float32Array(Xs);scratch=new Float32Array(Xs);sway=Math.random()*10;get maxHp(){return this.def.hp}get actionable(){return this.state==="idle"||this.state==="walk"||this.state==="block"}get grounded(){return this.height<=0&&this.state!=="air"}get attacking(){return this.state==="attack"&&!!this.move&&this.frame<this.move.startup+this.move.active}get armored(){return this.attacking&&!!this.move?.armor}get untouchable(){return this.invuln>0||this.state==="down"||this.state==="rise"||this.state==="ko"||this.state==="script"||this.state==="intro"||this.state==="victory"||this.state==="grabbed"}dir(t){return t.set(Math.sin(this.facing),0,Math.cos(this.facing))}reset(t,e,n){this.pos.set(t,0,e),this.facing=n,this.height=0,this.vy=0,this.kvx=this.kvz=0,this.hp=this.def.hp,this.set("idle"),this.comboTaken=this.juggle=this.combo=0,this.invuln=0,this.dazePending=!1,this.grabVictim=null,this.buffer=null,this.move=null,this.slot=null,this.rig.grounded=!0,this.rig.lift=0,this.rig.root.visible=!0,this.rig.setFace("neutral"),this.rig.override(null),this.rig.clip(null),this.rig.setWeaponVisible(!0),this.syncRig(),this.rig.snap(this.anims.stance)}set(t,e=0){this.state=t,this.frame=0,this.dur=e,t!=="attack"&&(this.move=null,this.slot=null)}gainMeter(t){const e=this.meter;return this.meter=Mh(this.meter+t,0,100),e<100&&this.meter>=100}startMove(t,e,n){const s=n??this.def.moves[t],o=s.cost??0;if(o>0&&!this.infiniteMeter){if(this.meter<o)return!1;this.meter-=o}return this.set("attack"),this.slot=t,this.move=s,this.connected=!1,this.spawned=!1,this.stats.attempts++,(t==="SP1"||t==="SP2"||t==="ULT")&&this.stats.specials++,t==="ULT"?e.superFlash(this):s.heavy&&Math.random()<.6&&e.audio.sfx("voiceGrunt",{pitch:this.def.voice,pan:e.pan(this.pos.x),gain:.7}),!0}resolve(t,e){switch(t){case"light":return this.state==="attack"&&this.slot==="L1"?"L2":this.state==="attack"&&this.slot==="L2"?"L3":"L1";case"heavy":return e>.5?"FH":e<-.5?"BH":"H";case"special":return e>.5&&(this.meter>=25||this.infiniteMeter)?"SP2":"SP1";case"grab":return"GRAB";case"ult":return this.meter>=100||this.infiniteMeter?"ULT":null;case"dodge":return null}}step(t,e){const n=e.other(this);this.frame++,this.invuln>0&&this.invuln--,this.dashCd>0&&this.dashCd--,this.comboTimer>0&&--this.comboTimer===0&&(this.combo=0);for(const f of t.press)this.buffer={action:f,ttl:10};this.buffer&&--this.buffer.ttl<0&&(this.buffer=null);const s=n.pos.x-this.pos.x,o=n.pos.z-this.pos.z,r=Math.hypot(s,o)||.001,a=Math.atan2(s,o),l=Math.hypot(t.x,t.z),c=l>.3?(t.x*s+t.z*o)/(l*r):0;switch(this.state){case"idle":case"walk":case"block":{if(this.facing+=Ua(this.facing,a)*.3,this.comboTaken&&(this.comboTaken=0,this.juggle=0),this.buffer){const f=this.buffer.action;if(f==="dodge"){if(this.dashCd<=0){this.buffer=null,this.startDash(t,l,s/r,o/r,e);break}}else{const d=this.resolve(f,c);if(this.buffer=null,d&&this.startMove(d,e))break}}if(t.block){this.state!=="block"?(this.set("block"),this.blockAge=0):this.blockAge++;break}if(this.state==="block"&&this.set("idle"),l>.3){const f=c>.3?1:c<-.3?.7:.85,d=this.def.speed*f/60;this.pos.x+=t.x/l*d,this.pos.z+=t.z/l*d,this.walkPhase+=(c<-.3?-1:1)*.19*(this.def.speed/2.9),this.state!=="walk"&&(this.state="walk"),Math.abs(Math.sin(this.walkPhase))>.985&&this.frame%3===0&&e.audio.sfx("step",{pan:e.pan(this.pos.x),gain:.35})}else this.state==="walk"&&(this.state="idle");break}case"dash":{const f=1-this.frame/this.dur;this.pos.x+=this.dashX*f*.2,this.pos.z+=this.dashZ*f*.2,this.frame>=this.dur&&(this.set("idle"),this.dashCd=22);break}case"attack":this.stepAttack(e,n,a,c,r);break;case"blockstun":case"hitstun":case"stunned":this.frame>=this.dur&&(this.set(t.block?"block":"idle"),this.blockAge=99);break;case"air":{this.height+=this.vy/60,this.vy-=I_/60,this.height<=0&&this.vy<0&&(this.height=0,this.vy=0,this.kvx*=.3,this.kvz*=.3,e.vfx.dust(this.pos,1.6),e.audio.sfx("land",{pan:e.pan(this.pos.x)}),e.cam.shake(.35),this.hp<=0?this.set("ko"):this.set("down",38));break}case"down":this.frame>=this.dur&&this.set("rise",22);break;case"rise":this.frame>=this.dur&&(this.set("idle"),this.invuln=6);break;case"grabbing":{const f=this.grabVictim;f&&f.state==="grabbed"&&(this.dir(si),f.pos.set(this.pos.x+si.x*.8,0,this.pos.z+si.z*.8),f.facing=this.facing+Math.PI,this.frame===22&&(f.set("hitstun",1),e.hit(this,f,{damage:this.dur,hitstun:30,blockstun:0,push:5,launch:5.2,knockdown:!0,heavy:!0,unblockable:!0,sfx:"throw"}),this.grabVictim=null)),this.frame>=46&&this.set("idle");break}case"grabbed":this.frame>70&&this.set("idle");break}if(this.kvx||this.kvz){this.pos.x+=this.kvx/60,this.pos.z+=this.kvz/60;const f=this.state==="air"?.992:.86;this.kvx*=f,this.kvz*=f,Math.abs(this.kvx)+Math.abs(this.kvz)<.05&&(this.kvx=this.kvz=0)}const h=Math.hypot(this.pos.x,this.pos.z),u=e.arena.radius;h>u&&(this.pos.x*=u/h,this.pos.z*=u/h)}startDash(t,e,n,s,o){let r=-n,a=-s;e>.3&&(r=t.x/e,a=t.z/e);const l=r*n+a*s;this.dashKind=l>.5?"dashF":l<-.5?"dashB":"dashS",this.dashX=r,this.dashZ=a,this.set("dash",17),this.invuln=11,o.audio.sfx("dash",{pan:o.pan(this.pos.x),gain:.6}),o.vfx.dust(this.pos,.7)}stepAttack(t,e,n,s,o){const r=this.move,a=this.frame,l=r.startup+r.active;if(a<r.startup&&(this.facing+=Ua(this.facing,n)*.14),r.lunge&&a>r.startup*.4&&a<=l){const c=r.lunge/(l-r.startup*.4);(o>.95||r.effect==="teleport")&&(this.dir(si),this.pos.x+=si.x*c,this.pos.z+=si.z*c)}if(a===r.startup&&(t.audio.sfx(r.sfx??"whooshLight",{pan:t.pan(this.pos.x)}),r.effect&&!this.spawned&&(this.spawned=!0,t.spawn(Jf(r.effect,t,this)))),r.melee!==!1&&a>=r.startup&&a<l&&!this.connected){this.dir(si);const c=e.pos.x-this.pos.x,h=e.pos.z-this.pos.z,u=c*si.x+h*si.z,f=Math.abs(c*si.z-h*si.x),d=r.range+_r*.5;if(u>-.2&&u<=d&&f<=r.arc+_r*.6&&e.height<2.3){const g=t.hit(this,e,r);if(g!=="miss"&&(this.connected=!0),g==="hit"&&r.grab){this.set("grabbing",r.damage*this.def.power),this.grabVictim=e;return}}}if(this.connected&&this.buffer&&a>=r.startup+1&&a<=l+9&&r.cancel){const c=this.resolve(this.buffer.action,s);if(c&&r.cancel.includes(c)&&(this.buffer=null,this.startMove(c,t)))return}a>=l+r.recovery&&this.set("idle")}takeHit(t,e,n,s,o){if(this.kvx=e,this.kvz=n,this.hitHigh=o,this.comboTaken++,this.grabVictim=null,s>0||this.state==="air"||this.height>0){const r=Math.max(.35,1-this.juggle*.17);this.vy=(s>0?s:4.6)*r,this.juggle++,this.height=Math.max(this.height,.02),this.set("air")}else this.set("hitstun",t)}center(t){return t.set(this.pos.x,1.05*this.rig.scale+this.height,this.pos.z)}syncRig(){this.rig.root.position.set(this.pos.x,0,this.pos.z),this.rig.root.rotation.y=this.facing,this.rig.lift=this.height}animate(t,e){const n=this.anims,s=this.out;let o=16;if(this.state!=="script"){switch(this.syncRig(),this.state){case"idle":case"walk":{s.set(n.stance);const r=Math.sin(e*2.1+this.sway);if(s[xi]=s[xi]+r*.025,s[Vn+1]=s[Vn+1]+r*.008,s[Xl]=s[Xl]+r*.03,s[ql]=s[ql]-r*.02,this.walkAmt+=((this.state==="walk"?1:0)-this.walkAmt)*Math.min(1,t*10),this.walkAmt>.01){const a=Math.sin(this.walkPhase),l=Math.cos(this.walkPhase),c=this.walkAmt;s[Eu]=s[Eu]+a*.34*c,s[Tu]=s[Tu]-a*.34*c,s[Au]=s[Au]+Math.max(0,l)*.42*c,s[Ru]=s[Ru]+Math.max(0,-l)*.42*c,s[Vn+1]=s[Vn+1]+Math.abs(l)*.02*c}this.state==="idle"?(this.quirkAt-=t,this.quirkAt<-1.6&&(this.quirkAt=4+Math.random()*4)):this.quirkAt=Math.max(this.quirkAt,2.5),this.quirkK+=((this.quirkAt<0?1:0)-this.quirkK)*Math.min(1,t*4),this.quirkK>.01&&gs(s,s,n.quirk,this.quirkK),this.rig.setFace("angry");break}case"dash":s.set(n.react[this.dashKind]),o=26;break;case"attack":o=this.attackPose(s);break;case"block":s.set(n.react.block),o=30,this.rig.setFace("angry");break;case"blockstun":s.set(n.react.block),s[Vn+2]=s[Vn+2]-.08,s[xi]=s[xi]-.12,o=30;break;case"hitstun":{const r=this.frame/Math.max(1,this.dur);gs(s,this.hitHigh?n.react.hitHigh:n.react.hitMid,n.stance,_s((r-.6)/.4)),o=r<.3?40:14,this.rig.setFace("hurt");break}case"stunned":s.set(n.react.stunned),s[ua+2]=s[ua+2]+Math.sin(e*14)*.08,o=22,this.rig.setFace("hurt");break;case"grabbed":s.set(n.react.grabbed),o=24,this.rig.setFace("hurt");break;case"grabbing":s.set(this.frame<20?n.strikes.grab.s:this.frame<30?n.strikes.shove.s:n.stance),o=26,this.rig.setFace("shout");break;case"air":s.set(n.full.air),s[To]=-1.15+Math.min(.5,this.vy*.04),o=14,this.rig.setFace("hurt");break;case"down":s.set(n.full.down),o=20,this.rig.setFace("hurt");break;case"ko":s.set(n.full.down),s[Xl+2]=1.4,s[ql+2]=1.3,o=12,this.rig.setFace("ko");break;case"rise":{const r=this.frame/this.dur;r<.5?gs(s,n.full.down,n.full.rise,_s(r*2)):gs(s,n.full.rise,n.stance,_s(r*2-1)),o=16,this.rig.setFace("angry");break}case"dazed":{s.set(n.react.dazed);const r=Math.sin(e*2.3+this.sway);s[xi+2]=s[xi+2]+r*.16,s[Vn]=r*.07,s[ua+2]=s[ua+2]+Math.sin(e*3.1)*.15,o=8,this.rig.setFace("ko");break}case"intro":s.set(n.intro),s[xi]=s[xi]+Math.sin(e*2)*.02,o=6,this.rig.setFace("smug");break;case"victory":s.set(n.victory),s[xi]=s[xi]+Math.sin(e*2.4)*.03,s[Vn+1]=Math.sin(e*2.4)*.008,o=7,this.rig.setFace("smug");break}this.rig.setTarget(s,o)}this.rig.update(t)}attackPose(t){const e=this.move,n=this.anims,s=n.strikes[e.anim],o=this.frame,r=e.startup+e.active;if(this.rig.setFace(e.heavy||e.effect?"shout":"angry"),o<e.startup){const a=o/e.startup;if(a<.55)return gs(t,n.stance,s.w,_s(a/.55)),20;const l=(a-.55)/.45;return gs(t,s.w,s.s,l*l),34}return o<r?e.active>16&&Math.floor((o-e.startup)/4)%2===1?(gs(t,s.s,s.w,.55),40):(t.set(s.s),40):(gs(t,s.s,n.stance,_s((o-r)/e.recovery)),15)}poseTo(t,e=8){this.rig.setTarget(t,e)}scratchPose(){return this.scratch}dispose(){this.rig.root.removeFromParent(),this.rig.dispose()}}let Jf=()=>{throw new Error("effects not registered")};function D_(i){Jf=i}const Eh=new A(0,1,0),xe=new A,un=new A,Mr=new A,Th=(i,t=2.5)=>{const e=new ye({color:i});return e.color.multiplyScalar(t),e},Tn=(i,t={})=>({damage:i,hitstun:22,blockstun:14,push:1.6,projectile:!0,...t});class Sn{constructor(t,e,n){this.total=t,this.fn=e,this.end=n}f=0;update(t){return this.fn(t,this.f),++this.f>=this.total?(this.end?.(t),!1):!0}dispose(){}}class Sr{constructor(t,e,n,s,o,r){this.owner=e,this.mesh=n,this.pos=s,this.vel=o,this.o=r,n.position.copy(s),t.stage.add(n)}f=0;update(t){const e=this.o,n=t.other(this.owner);if(this.f++,e.homing){n.center(xe).sub(this.pos).normalize();const r=this.vel.length();this.vel.normalize().lerp(xe,e.homing).normalize().multiplyScalar(r)}e.gravity&&(this.vel.y-=e.gravity/60),this.pos.addScaledVector(this.vel,1/60),this.mesh.position.copy(this.pos),e.spin?(this.mesh.rotation.x+=e.spin.x,this.mesh.rotation.y+=e.spin.y,this.mesh.rotation.z+=e.spin.z):this.vel.lengthSq()>.01&&this.mesh.lookAt(xe.copy(this.pos).add(this.vel)),e.trail?.(t,this.pos,this.f);let s=this.f>=e.life,o=!1;return e.inert||(n.center(xe),Math.hypot(xe.x-this.pos.x,xe.z-this.pos.z)<e.radius+_r&&Math.abs(xe.y-this.pos.y)<1.25&&t.hit(this.owner,n,e.spec,this.pos)!=="miss"&&(s=!0,o=!0)),e.gravity&&this.pos.y<=.05&&(this.pos.y=.05,s=!0),Math.hypot(this.pos.x,this.pos.z)>t.arena.radius+4&&(s=!0),s&&e.end?.(t,this.pos,o),!s}dispose(){this.mesh.removeFromParent(),this.mesh.traverse(t=>{const e=t;e.isMesh&&(e.geometry.dispose(),e.material.dispose())})}}function Xo(i,t,e,n,s,o=3){const r=i.other(t);return Math.hypot(r.pos.x-e.x,r.pos.z-e.z)>n+_r||r.height>o?!1:i.hit(t,r,s,r.center(Mr))!=="miss"}const Oo=(i,t,e=.5,n=1.25)=>i.dir(t).multiplyScalar(e).add(i.pos).setY(n*i.rig.scale);function Cu(i,t,e=0,n=72,s=!1){const o=new _e,r=new Ut(new fe(s?.9:.6,.09,6,16,Math.PI),Th(16762976,2.2));r.rotation.set(0,Math.PI/2,0),o.add(r);for(let c=0;c<5;c++){const h=new Ut(new Ze(.12,.5+ue(.4),4),new $t({color:3812386,roughness:1}));h.position.set(ue(-.5,.5),.2,ue(-.3,.1)),h.rotation.z=ue(-.4,.4),o.add(h)}const a=t.dir(new A).applyAxisAngle(Eh,e),l=t.pos.clone().addScaledVector(a,.9).setY(.05);return i.cam.shake(.4),i.vfx.ring(l,16762976,2,.4),new Sr(i,t,o,l,a.multiplyScalar(10),{spec:Tn(n,{hitstun:24,push:2.4,color:16762976,heavy:s,knockdown:s}),radius:s?.9:.6,life:54,trail:(c,h,u)=>{u%2===0&&c.vfx.dust(h,.5),c.vfx.burst(h,{count:2,color:16756800,speed:2,size:.14,life:.4,gravity:-2})}})}function Qf(i,t,e,n,s,o=28){const r=new Ut(new Qt(.11,.11,.025,12),new $t({color:16765514,metalness:1,roughness:.2,emissive:16752656,emissiveIntensity:1.6})),a=t.dir(new A).applyAxisAngle(Eh,e),l=n??Oo(t,new A,.7,1.3);return new Sr(i,t,r,l,s??a.multiplyScalar(15),{spec:Tn(o,{hitstun:16,push:.8,color:16765514,sfx:"coin"}),radius:.22,life:50,gravity:s?14:0,spin:new A(.5,.2,.3),trail:(c,h,u)=>{u%2===0&&c.vfx.burst(h,{count:1,color:16769152,speed:.4,size:.1,life:.3})},end:(c,h)=>c.vfx.burst(h,{count:8,color:16765514,speed:3,size:.09,life:.5,gravity:9})})}function Pu(i,t,e,n,s=1){const o=t.dir(new A);return new Sn(s*12,(r,a)=>{if(a%12!==0)return;r.audio.sfx("shout",{pan:r.pan(t.pos.x),pitch:t.def.voice}),r.cam.shake(.45);for(let f=1;f<=5;f++)Oo(t,xe,.5+f*e*.17,1.35),r.vfx.ring(xe,16773568,.35+f*.28*(e/3.2),.28+f*.05,!0);Oo(t,xe,.6,1.4),r.vfx.burst(xe,{count:40,color:16774872,color2:16762992,speed:13,size:.12,life:.4,dir:o,focus:.8,drag:2});const l=r.other(t),c=l.pos.x-t.pos.x,h=l.pos.z-t.pos.z,u=Math.hypot(c,h);u<e&&(c*o.x+h*o.z)/Math.max(.01,u)>.72&&r.hit(t,l,Tn(n,{push:5,hitstun:26,heavy:!0,color:16773568}),l.center(un))})}function U_(i,t){const e=i.other(t).pos.clone(),n=new Ut(new Qt(1,1,14,20,1,!0),new ye({color:16773568,transparent:!0,opacity:0,blending:Zn,depthWrite:!1,side:We}));return n.position.copy(e).setY(7),i.stage.add(n),new Sn(52,(s,o)=>{if(o<22){o%5===0&&s.vfx.ring(e,16773568,1.3,.25),s.vfx.burst(xe.copy(e).setY(.1),{count:2,color:16773568,speed:1,size:.12,life:.6,gravity:-6,radius:1});return}o===22&&(s.audio.sfx("bell",{pan:s.pan(e.x)}),s.cam.shake(.6),s.vfx.light(xe.copy(e).setY(1.5),16773568,40,.5),Xo(s,t,e,1.15,Tn(96,{launch:8.2,heavy:!0,color:16773568,projectile:!1}),6));const r=(o-22)/30;n.material.opacity=(1-r)*.7,n.scale.set(1.15-r*.6,1,1.15-r*.6),s.vfx.burst(xe.copy(e).setY(ue(0,4)),{count:3,color:16774872,speed:2,size:.16,life:.5,gravity:-8,radius:.8})},()=>{n.removeFromParent(),n.geometry.dispose(),n.material.dispose()})}function N_(i,t){const e=new Ut(new Ae(.22,1.3,1,8),new $t({color:15855079,side:We,roughness:.9,emissive:6965898,emissiveIntensity:.5}));e.geometry.rotateX(Math.PI/2);const n=t.dir(new A);return new Sr(i,t,e,Oo(t,new A,.8,1.25),n.multiplyScalar(17),{spec:Tn(46,{hitstun:46,push:.2,color:13213951,sfx:"paper"}),radius:.3,life:40,trail:(s,o,r)=>{e.rotation.z=Math.sin(r*.6)*.5,r%2===0&&s.vfx.burst(o,{count:1,color:15855079,speed:.6,size:.2,life:.5,additive:!1})},end:(s,o,r)=>{if(r)for(let a=0;a<3;a++)s.vfx.ring(xe.copy(o).setY(.5+a*.5),13213951,.7,.5)}})}const k_={anim:"thrust",startup:9,active:4,recovery:22,damage:92,range:1.7,arc:.6,hitstun:28,blockstun:16,push:2,hand:"tip",heavy:!0,sfx:"whooshHeavy",cancel:["ULT"]};function F_(i,t){const e=n=>{i.vfx.burst(xe.copy(n).setY(1.1),{count:30,color:1708566,color2:4864594,speed:2.5,size:.7,life:.6,additive:!1,radius:.4}),i.vfx.burst(xe,{count:16,color:t.def.color,speed:4,size:.12,life:.4})};return e(t.pos),t.rig.root.visible=!1,t.invuln=14,new Sn(9,(n,s)=>{if(s!==8)return;const o=n.other(t);o.dir(un),t.pos.set(o.pos.x-un.x*1.25,0,o.pos.z-un.z*1.25);const r=Math.hypot(t.pos.x,t.pos.z),a=n.arena.radius;r>a&&(t.pos.x*=a/r,t.pos.z*=a/r),t.facing=Math.atan2(o.pos.x-t.pos.x,o.pos.z-t.pos.z),t.rig.root.visible=!0,e(t.pos),n.audio.sfx("dash",{pan:n.pan(t.pos.x)}),t.startMove("SP2",n,k_)})}function O_(){const i=new _e,t=new $t({color:525834,roughness:.5}),e=new Ut(new Be(.13,8,6),t);e.scale.set(.7,.7,1.7),i.add(e);for(const s of[1,-1]){const o=new Ut(new Ze(.16,.55,3),t);o.scale.z=.15,o.rotation.z=s*1.57,o.position.x=s*.3,o.name="wing",i.add(o)}const n=new Ut(new Be(.03,6,4),Th(16715808,4));return n.position.set(0,.05,.2),i.add(n),i}function Lu(i,t,e,n=60){const s=O_(),o=e??Oo(t,new A,.6,1.6),r=i.other(t).center(new A).sub(o).normalize().multiplyScalar(10.5);return e||(r.y+=2.5),new Sr(i,t,s,o,r,{spec:Tn(n,{hitstun:24,color:16726088,sfx:"caw"}),radius:.3,life:110,homing:.07,trail:(a,l,c)=>{s.children.forEach(h=>{h.name==="wing"&&(h.rotation.y=Math.sin(c*.8)*.7*Math.sign(h.position.x))}),c%3===0&&a.vfx.burst(l,{count:1,color:657416,speed:.5,size:.22,life:.6,additive:!1,gravity:2})},end:(a,l)=>a.vfx.burst(l,{count:16,color:657416,speed:3,size:.25,life:.8,additive:!1,gravity:3})})}function Iu(i,t,e=0,n=.72,s=105){const o=new _e,r=new $t({color:11539488,roughness:.7});for(const g of[-.05,0,.05]){const v=new Ut(new Qt(.035,.035,.3,8),r);v.position.x=g,o.add(v)}const a=i.other(t),l=Oo(t,new A,.5,1.7),h=a.pos.clone().add(t.dir(xe).multiplyScalar(e)).clone().sub(l);h.y=0;const u=Math.min(8,Math.max(1.5,h.length()));h.normalize();const f=20,d=h.multiplyScalar(u/n);return d.y=f*n/2-l.y/n,new Sr(i,t,o,l,d,{spec:Tn(0),radius:.2,life:120,gravity:f,inert:!0,spin:new A(.3,0,.2),trail:(g,v)=>g.vfx.burst(v,{count:2,color:16769152,color2:16736288,speed:1.5,size:.1,life:.3,gravity:4}),end:(g,v)=>{g.audio.sfx("explosion",{pan:g.pan(v.x)}),g.cam.shake(.9),g.renderer.flash(16752704,.25),un.copy(v).setY(.5),g.vfx.burst(un,{count:70,color:16771488,color2:16730640,speed:11,size:.3,life:.7,drag:3,gravity:-2}),g.vfx.burst(un,{count:30,color:2761248,speed:4,size:1.1,life:1.4,additive:!1,drag:2,gravity:-1.5}),g.vfx.ring(v,16744496,3.2,.45),g.vfx.light(un,16744496,60,.4),g.arena.impact(v,1),Xo(g,t,v,1.9,Tn(s,{launch:6.6,heavy:!0,push:3,color:16744496}))}})}function z_(i,t,e,n,s=0){xe.copy(e).setY(11),un.copy(e).setY(0);for(let o=0;o<3;o++)i.vfx.beam(xe,un,11068671,.22,.5);i.vfx.ring(e,8378623,2,.35),i.vfx.light(Mr.copy(e).setY(1),10476799,70,.3),i.audio.sfx("thunder",{pan:i.pan(e.x)}),i.cam.shake(.7),i.renderer.flash(12577023,.18),i.arena.impact(e,.8),Xo(i,t,e,1.3,Tn(n,{heavy:!0,color:10476799,launch:s||void 0,hitstun:26}),8)}function B_(i,t){return new Sn(1,e=>{const n=t.dir(new A),s=e.other(t),o=t.rig.point("tip",new A),r=s.pos.x-t.pos.x,a=s.pos.z-t.pos.z,l=r*n.x+a*n.z,c=Math.abs(r*n.z-a*n.x),h=l>0&&l<9.5&&c<.75&&s.height<2.2,u=h?s.center(new A):o.clone().addScaledVector(n,9.5);for(let f=0;f<3;f++)e.vfx.beam(o,u,11068671,.2,.22);e.vfx.light(o,10476799,30,.2),e.cam.shake(.3),h&&e.hit(t,s,Tn(82,{hitstun:28,push:2.2,heavy:!0,color:10476799}),u)})}function V_(i,t){return new Sn(1,e=>{t.center(xe);const n=xe.clone();for(let s=0;s<9;s++){const o=s/9*Math.PI*2;e.vfx.beam(n,un.set(n.x+Math.sin(o)*2.5,ue(.2,2.4),n.z+Math.cos(o)*2.5),11068671,.3,.3)}e.vfx.ring(t.pos,8378623,2.8,.4),e.vfx.light(n,10476799,60,.35),e.cam.shake(.6),Xo(e,t,t.pos,2.4,Tn(92,{launch:7.4,heavy:!0,color:10476799,projectile:!1}))})}function ka(i,t=16726088){const e=new Ee;e.setAttribute("position",new Xe(new Float32Array(6),3));const n=new dh(e,Th(t,3));return n.frustumCulled=!1,i.stage.add(n),n}const Fa=(i,t,e)=>{const n=i.geometry.attributes.position;n.setXYZ(0,t.x,t.y,t.z),n.setXYZ(1,e.x,e.y,e.z),n.needsUpdate=!0},Ah=i=>{i.removeFromParent(),i.geometry.dispose(),i.material.dispose()};function H_(i,t){const e=[ka(i),ka(i)];let n=!1;return new Sn(26,(s,o)=>{const r=s.other(t),a=t.dir(xe),l=t.rig.point("handR",new A),c=t.rig.point("handL",new A);if(o===0){const u=r.pos.x-t.pos.x,f=r.pos.z-t.pos.z,d=u*a.x+f*a.z,g=Math.abs(u*a.z-f*a.x);d>0&&d<7.5&&g<.8&&r.height<1.5&&(n=s.hit(t,r,Tn(32,{hitstun:40,push:0,color:16726088,sfx:"strings"}),r.center(un))==="hit")}const h=n?r.center(un):un.copy(l).addScaledVector(a,Math.min(7.5,o*1.4));if(Fa(e[0],l,h),Fa(e[1],c,Mr.copy(h).setY(h.y+.3)),n&&o<16&&r.state==="hitstun"){const u=t.pos.x+a.x*1.35,f=t.pos.z+a.z*1.35;r.pos.x+=(u-r.pos.x)*.25,r.pos.z+=(f-r.pos.z)*.25,r.kvx=r.kvz=0}},()=>e.forEach(Ah))}function G_(i,t){const e=i.other(t).pos.clone(),n=new $t({color:2758672,roughness:.8}),s=[1,-1].map(a=>{const l=new Ut(new de(.25,1.5,1.1),n);return l.castShadow=!0,l.userData.s=a,i.stage.add(l),l}),o=s.map(()=>ka(i)),r=t.dir(new A).applyAxisAngle(Eh,Math.PI/2);return new Sn(50,(a,l)=>{const c=l<24?2.4:l<28?2.4-(l-24)/4*2.25:.15+(l-28)/22*1.2,h=l<24?-.8+l/24*1.7:.9-Math.max(0,l-34)*.12;s.forEach((u,f)=>{u.position.copy(e).addScaledVector(r,u.userData.s*c).setY(h),u.lookAt(xe.copy(e).setY(h)),Fa(o[f],u.position,un.copy(u.position).setY(12))}),l<24&&l%6===0&&a.vfx.ring(e,16726088,1.4,.25),l===28&&(a.audio.sfx("stamp",{pan:a.pan(e.x)}),a.cam.shake(.7),a.vfx.hit(xe.copy(e).setY(1.1),1,16726088),Xo(a,t,e,1.25,Tn(104,{knockdown:!0,launch:4,heavy:!0,color:16726088,projectile:!1})))},()=>{s.forEach(a=>{a.removeFromParent(),a.geometry.dispose()}),n.dispose(),o.forEach(Ah)})}function W_(i,t){return new Sn(66,(e,n)=>{const s=e.other(t);if(n%2===0){const o=new A(s.pos.x+ue(-1.4,1.4),9+ue(2),s.pos.z+ue(-1.4,1.4));e.spawn(Qf(e,t,0,o,new A(ue(-1,1),-16,ue(-1,1)),0))}n%10===9&&(e.audio.sfx("coin",{pan:e.pan(s.pos.x)}),Xo(e,t,s.pos.clone(),1.6,Tn(n>60?90:42,{heavy:n>60,launch:n>60?6:void 0,hitstun:20,color:16765514,push:.2}),5))})}function X_(i,t){const e=i.other(t),n=Math.hypot(e.pos.x-t.pos.x,e.pos.z-t.pos.z);return n>1.7&&n<8&&(t.dir(xe),t.pos.addScaledVector(xe,n-1.5),i.vfx.dust(t.pos,1)),new Sn(46,(s,o)=>{if(o%5!==0)return;const r=s.other(t),a=t.dir(xe),l=r.pos.x-t.pos.x,c=r.pos.z-t.pos.z,h=l*a.x+c*a.z;if(s.audio.sfx("saber",{pan:s.pan(t.pos.x),gain:.6,pitch:1.3}),t.rig.point("tip",un),s.vfx.burst(un,{count:5,color:13213951,speed:3,size:.1,life:.25}),h>0&&h<2.5&&Math.abs(l*a.z-c*a.x)<.9){const u=o>=45;s.hit(t,r,Tn(u?80:30,{hitstun:20,push:u?5:.15,heavy:u,knockdown:u,color:13213951,projectile:!1,unblockable:!1}),r.center(Mr))}})}function q_(i,t){const e=i.other(t),n=[0,1,2,3].map(()=>ka(i)),o=Math.hypot(e.pos.x-t.pos.x,e.pos.z-t.pos.z)<9&&!e.untouchable&&e.state!=="air";o&&(e.set("grabbed"),e.kvx=e.kvz=0,i.audio.sfx("strings",{pan:i.pan(e.pos.x)}));const r=(a,l,c)=>{e.height=0,e.set("hitstun",1),a.hit(t,e,{damage:l,hitstun:20,blockstun:0,push:0,unblockable:!0,heavy:!0,launch:c?5:void 0,color:16726088,sfx:"stamp"},e.center(Mr)),a.vfx.ring(e.pos,16726088,2.6,.4),a.vfx.dust(e.pos,3),a.cam.shake(1),a.arena.impact(e.pos,1),!c&&e.hp>0&&(e.set("grabbed"),e.kvx=e.kvz=0)};return new Sn(o?92:20,(a,l)=>{const c=["handL","handR","footL","footR"];if(n.forEach((h,u)=>{e.rig.point(c[u],xe),Fa(h,xe,un.set(xe.x,13,xe.z)),h.visible=o}),!!o){if(e.state==="grabbed"){e.frame=0;const h=l<38?l/38:l<44?1-(l-38)/6:l<78?(l-44)/34:1-(l-78)/6;e.height=Math.max(0,h)*3}l===44&&r(a,130,!1),l===84&&r(a,160,!0)}},()=>{n.forEach(Ah),e.state==="grabbed"&&(e.height=0,e.set("idle"))})}function Y_(i,t,e){switch(i){case"wave":return Cu(t,e);case"coins":return new Sn(1,n=>{for(const s of[-.13,0,.13])n.spawn(Qf(n,e,s))});case"cone":return Pu(t,e,3.3,76);case"pillar":return U_(t,e);case"ribbon":return N_(t,e);case"teleport":return F_(t,e);case"raven":return Lu(t,e);case"dynamite":return Iu(t,e);case"bolt":return B_(t,e);case"overclock":return V_(t,e);case"pull":return H_(t,e);case"proxy":return G_(t,e);case"ultVane":return new Sn(31,(n,s)=>{if(s%10===0){n.audio.sfx("saber",{pan:n.pan(e.pos.x)});for(const o of s===10?[-.3,.3]:[-.55,0,.55])n.spawn(Cu(n,e,o,95,!0))}});case"ultCrowe":return W_(t,e);case"ultRook":return Pu(t,e,8.5,92,3);case"ultThorne":return X_(t,e);case"ultAsh":return new Sn(49,(n,s)=>{if(s%7===0){const o=n.other(e),r=ue(Math.PI*2);n.audio.sfx("caw",{pan:n.pan(o.pos.x),gain:.7}),n.spawn(Lu(n,e,new A(o.pos.x+Math.sin(r)*5,5+ue(2),o.pos.z+Math.cos(r)*5),46))}});case"ultVega":return new Sn(31,(n,s)=>{s%10===0&&n.spawn(Iu(n,e,(s/10-1.5)*1.1,.6+s*.012,88))});case"ultCoil":return new Sn(51,(n,s)=>{s%10===0&&z_(n,e,n.other(e).pos.clone(),s===50?90:62,s===50?7:0)});case"ultHollis":return q_(t,e)}}D_(Y_);class $_{constructor(t,e,n,s,o){this.w=t,this.a=e,this.b=n,this.length=s,this.onTitle=o,this.fwd.set(e.pos.x-n.pos.x,0,e.pos.z-n.pos.z),this.fwd.lengthSq()<.01&&this.fwd.set(0,0,1),this.fwd.normalize(),this.side.set(this.fwd.z,0,-this.fwd.x);const r=Math.hypot(n.pos.x,n.pos.z),a=t.arena.radius-3;r>a&&(n.pos.x*=a/r,n.pos.z*=a/r),e.pos.copy(n.pos).addScaledVector(this.fwd,2.1),e.facing=Math.atan2(-this.fwd.x,-this.fwd.z),n.facing=Math.atan2(this.fwd.x,this.fwd.z);for(const l of[e,n])l.set("script"),l.height=0,l.kvx=l.kvz=0,l.rig.root.visible=!0;n.poseTo(n.anims.react.dazed,6),n.rig.setFace("ko"),e.rig.setFace("smug"),t.renderer.barsTarget=1,t.renderer.dof=!0,t.audio.sfx("finisherStart"),t.audio.duck(.6,2.5),t.renderer.flash(0,.9)}t=0;cues=[];tracks=[];props=[];fwd=new A;side=new A;P(t,e,n){return new A().copy(this.b.pos).addScaledVector(this.fwd,t).addScaledVector(this.side,e).setY(n)}cue(t,e){this.cues.push({at:t,fn:e,done:!1})}track(t,e,n){this.tracks.push({from:t,to:e,fn:n})}add(t){return this.w.stage.add(t),this.props.push(t),t}cut(t,e,n,s=34,o){this.cue(t,()=>{this.w.cam.shot(e,n,s,!0),o&&this.w.cam.shot(e.clone().add(o),n,s,!1,.5)})}orbit(t,e,n,s,o=.25,r=34){this.cue(t,()=>this.w.cam.orbitShot(e,n,s,Math.atan2(this.side.x+this.fwd.x*.6,this.side.z+this.fwd.z*.6),o,r))}pose(t,e,n,s=8){this.cue(t,()=>e.poseTo(n,s))}title(t){this.cue(t,()=>{this.onTitle(),this.w.audio.sfx("finisherHit"),this.w.cam.shake(.5),this.a.rig.setFace("smug")})}update(t){const e=this.t;this.t+=t;for(const n of this.cues)!n.done&&this.t>=n.at&&(n.done=!0,n.fn());for(const n of this.tracks)this.t>=n.from&&e<=n.to&&n.fn(Math.min(1,Math.max(0,(this.t-n.from)/(n.to-n.from))),this.t);return this.a.syncRig(),this.b.syncRig(),this.w.renderer.focusDistance=this.w.cam.distanceTo(this.b.center(new A)),this.t<this.length}dispose(){for(const t of this.props)t.removeFromParent(),t.traverse(e=>{const n=e;if(n.isMesh||e.isLine){n.geometry.dispose();const s=n.material;(Array.isArray(s)?s:[s]).forEach(o=>o.dispose())}});this.w.renderer.desatTarget=0}}const fa=(i,t=.35)=>new $t({color:i,metalness:1,roughness:t}),jc=(i,t=3)=>{const e=new ye({color:i});return e.color.multiplyScalar(t),e},vs=(i,t=1.72)=>new A(i.pos.x,t*i.rig.scale+i.height,i.pos.z);function j_(i,t=16726088){const e=new Ee;e.setAttribute("position",new Xe(new Float32Array(6),3));const n=new dh(e,jc(t));return n.frustumCulled=!1,i.add(n)}const K_=(i,t,e)=>{const n=i.geometry.attributes.position;n.setXYZ(0,t.x,t.y,t.z),n.setXYZ(1,e.x,e.y,e.z),n.needsUpdate=!0},ke=new A,da=new A,Z_={vane:i=>{const{a:t,b:e,w:n}=i;i.cut(0,i.P(.75,.6,1.62),vs(t,1.66),32,i.fwd.clone().multiplyScalar(.2)),i.pose(0,t,t.anims.victory,5),i.cut(1.3,i.P(-1.6,1.1,.5),i.P(1.2,0,1.2),40),i.pose(1.3,t,t.anims.strikes.slam.w,10),i.pose(1.7,t,t.anims.strikes.slam.s,30),i.cue(1.85,()=>{n.audio.sfx("saber"),n.audio.sfx("stamp"),n.cam.shake(.9),n.vfx.ring(t.pos,16762976,5,.7),n.vfx.dust(t.pos,3)}),i.pose(1.9,e,e.anims.full.kneel,7);const s=fa(10119726),o=i.add(new Ut(new Qt(.75,.9,1,8),new $t({color:4866104,roughness:.9})));o.position.copy(e.pos).setY(-.5),o.castShadow=!0,i.track(1.9,2.8,()=>{n.vfx.burst(ke.copy(e.pos).setY(ue(0,1.6)),{count:3,color:16762976,speed:1.5,size:.12,life:.6,gravity:-3,radius:.5})}),i.cue(2.8,()=>{e.rig.override(s),e.poseTo(e.anims.full.salute,9),n.renderer.flash(16767120,.5),n.audio.sfx("bell")}),i.track(2.8,3.9,r=>{const a=Mo(r);o.position.y=-.5+a,e.height=a,r<1&&n.cam.shake(.15)}),i.cut(2.8,i.P(-.6,2.6,.4),i.P(0,0,1.7),36,new A(0,.5,0)),i.pose(3.9,t,t.anims.intro,5),i.orbit(4.1,i.P(.6,0,1.6),4.6,.3,.22,36),i.title(4.6)},crowe:i=>{const{a:t,b:e,w:n}=i;i.cut(0,i.P(.6,.7,1.5),vs(t,1.45),36),i.pose(0,t,t.anims.strikes.uppercut.s,12);const s=fa(16765514,.2);s.emissive.setHex(16752656),s.emissiveIntensity=1.5;const o=i.add(new Ut(new Qt(.07,.07,.015,14),s));i.cue(.15,()=>n.audio.sfx("coin")),i.track(.15,2.9,u=>{t.rig.point("handR",ke),o.position.set(ke.x,ke.y+Math.sin(Math.min(1,u*1.05)*Math.PI)*2.6,ke.z),o.rotation.x+=.6});const r=i.add(new _e),a=new $t({color:2303530,metalness:.8,roughness:.45}),l=new Ut(new de(1.7,2,1.5),a);l.castShadow=!0,r.add(l);const c=new Ut(new de(1.4,1.7,.08),fa(3422270,.4));c.position.z=.78,r.add(c);const h=new Ut(new Qt(.2,.2,.1,18),s);h.rotation.x=Math.PI/2,h.position.set(0,.1,.86),r.add(h),r.position.copy(e.pos).setY(22),r.rotation.y=Math.atan2(i.fwd.x,i.fwd.z),i.cut(1.3,i.P(1.3,-.9,.35),i.P(0,0,2.4),44),i.pose(1.3,e,e.anims.react.hitHigh,5),i.track(1.5,2,u=>{r.position.y=22-or(u)*21}),i.cue(2,()=>{e.rig.root.visible=!1,n.audio.sfx("explosion"),n.audio.sfx("stamp"),n.cam.shake(1.4),n.renderer.flash(16771488,.5),n.arena.impact(e.pos,1),n.vfx.dust(e.pos,6),n.vfx.ring(e.pos,16765514,5,.6),n.vfx.burst(ke.copy(e.pos).setY(.6),{count:160,color:16769152,color2:16752656,speed:9,size:.14,life:1.6,gravity:12,drag:.6,dir:new A(0,1,0),focus:.5})}),i.cut(2.05,i.P(3.6,2.2,1.1),i.P(.4,0,1),36),i.pose(2.7,t,t.anims.strikes.cross.s,14),i.cue(2.95,()=>{o.visible=!1,n.audio.sfx("coin"),n.audio.sfx("voiceLaugh",{pitch:t.def.voice}),t.poseTo(t.anims.victory,6)}),i.orbit(3.3,i.P(1.6,0,1.4),4.2,.2,.2,36),i.title(3.9)},rook:i=>{const{a:t,b:e,w:n}=i;i.cut(0,i.P(.7,-.6,1.5),vs(t,1.55),34),i.pose(0,t,t.anims.strikes.castUp.s,6),i.cue(.3,()=>{n.audio.sfx("shout",{pitch:t.def.voice}),n.audio.sfx("crowd")});const s=new ye({color:12576984,transparent:!0,opacity:.2,blending:Zn,depthWrite:!1}),o=new Qt(.03,.06,1,6);o.translate(0,.5,0);const r=i.add(new Ha(o,s,42)),a=Array.from({length:42},()=>({r:ue(.25,1.5),a:ue(Math.PI*2),h:ue(1.1,1.7),ph:ue(6)})),l=new ce,c=new ji,h=new Wn,u=new A;i.track(0,7,(d,g)=>{const v=_s((g-1)/1.2)*(1-_s((g-4.2)/.8));a.forEach((m,p)=>{h.set(Math.sin(g*3+m.ph)*.18,0,Math.cos(g*2.6+m.ph)*.18),c.setFromEuler(h),u.set(1,Math.max(.001,v*(m.h+e.height*.75)),1),l.compose(ke.set(e.pos.x+Math.sin(m.a)*m.r,0,e.pos.z+Math.cos(m.a)*m.r),c,u),r.setMatrixAt(p,l)}),r.instanceMatrix.needsUpdate=!0}),i.cut(1,i.P(1.6,2.8,.5),i.P(0,0,1.3),40,new A(0,.8,0)),i.pose(1.5,e,e.anims.full.tpose,5),i.cue(2,()=>{e.poseTo(e.anims.full.down,4),n.audio.sfx("crowd")}),i.track(2,3,d=>{e.height=_s(d)*1.3});const f=i.add(new Ut(new Qt(1.3,1.3,30,24,1,!0),new ye({color:16773568,transparent:!0,opacity:0,blending:Zn,depthWrite:!1,side:We})));f.position.copy(e.pos).setY(15),i.cue(3,()=>{n.audio.sfx("bell"),n.renderer.flash(16773568,.4)}),i.track(3,4.4,d=>{f.material.opacity=Math.sin(d*Math.PI)*.22,e.height=1.3+or(d)*14,n.vfx.burst(ke.copy(e.pos).setY(ue(0,6)),{count:3,color:16774872,speed:1.5,size:.16,life:.7,gravity:-7,radius:1})}),i.cut(3,i.P(-2.4,1.6,.4),i.P(0,0,4),46),i.cue(4.4,()=>{e.rig.root.visible=!1}),i.pose(4.3,t,t.anims.victory,5),i.orbit(4.5,vs(t,1.4),3.4,.2,.25,32),i.title(5)},thorne:i=>{const{a:t,b:e,w:n}=i;i.cut(0,i.P(.75,.55,1.62),vs(t,1.64),32),i.pose(0,t,t.anims.quirk,6),i.pose(.6,t,t.anims.strikes.snap.s,20);const s=new $t({color:15855079,roughness:.9,side:We}),o=[0,1,2,3,4].map(d=>{const g=i.add(new Ut(new Qt(.42,.42,.36,20,1,!0),s));return g.position.copy(e.pos).setY(.2+d*.37),g.scale.setScalar(.001),g.castShadow=!0,g});i.cut(.9,i.P(.4,3,1.2),i.P(0,0,1),38,i.side.clone().multiplyScalar(-.6)),i.pose(.9,e,e.anims.full.rigid,8),o.forEach((d,g)=>{i.cue(.95+g*.26,()=>{n.audio.sfx("paper",{pitch:.9+g*.08}),n.vfx.burst(d.position,{count:10,color:15855079,speed:2,size:.2,life:.5,additive:!1})}),i.track(.95+g*.26,1.25+g*.26,v=>{d.scale.setScalar(Math.max(.001,Mo(v))),d.rotation.y=v*6})});const r=new $t({color:11538462,roughness:.35}),a=i.add(new _e),l=new Ut(new Qt(1.15,1.25,.5,28),r);l.castShadow=!0,a.add(l);const c=new Ut(new Qt(.22,.3,2.4,14),new $t({color:2758672,roughness:.6}));c.position.y=1.4,a.add(c),a.position.copy(e.pos).setY(16),i.cut(2.4,i.P(1.9,-1.2,.3),i.P(0,0,2.2),46),i.track(2.5,2.9,d=>{a.position.y=16-or(d)*15.7});const h=i.add(new _e);h.visible=!1,h.position.copy(e.pos).setY(.03),h.rotation.y=.4;const u=new Ut(new de(1.5,.04,1),s);u.receiveShadow=!0,h.add(u);const f=new Ut(new Qt(.2,.22,.05,18),r);f.position.y=.04,h.add(f),i.cue(2.9,()=>{e.rig.root.visible=!1,o.forEach(d=>{d.visible=!1}),h.visible=!0,n.audio.sfx("stamp"),n.audio.sfx("explosion",{gain:.5}),n.cam.shake(1.3),n.arena.impact(e.pos,1),n.vfx.dust(e.pos,5),n.vfx.ring(e.pos,13213951,4,.5),n.vfx.burst(ke.copy(e.pos).setY(.4),{count:60,color:15855079,speed:6,size:.22,life:1.4,additive:!1,gravity:3,drag:1.5})}),i.track(3.2,3.9,d=>{a.position.y=.3+or(d)*18}),i.pose(3.6,t,t.anims.intro,5),i.cut(3.9,i.P(-.9,.5,.28),i.P(2.1,0,1.2),34,i.side.clone().multiplyScalar(.5)),i.title(4.6)},ash:i=>{const{a:t,b:e,w:n}=i;i.cut(0,i.P(.85,.4,1.66),vs(t,1.68),30,i.fwd.clone().multiplyScalar(.15)),i.pose(0,t,t.anims.intro,6),i.cue(.4,()=>{n.audio.sfx("caw"),n.renderer.desatTarget=1});const s=new ye({color:0});i.cut(1,i.P(.3,3.1,1.1),i.P(0,0,1),36);const o=[0,1,2,3,4,5].map(r=>{const a=i.add(new Ut(new de(1.15,.2,.75),s));return a.position.copy(e.pos).setY(1.78-r*.31),a.rotation.y=Math.atan2(i.fwd.x,i.fwd.z),a.visible=!1,i.cue(1.1+r*.3,()=>{a.visible=!0,n.audio.sfx("stamp",{pitch:1.5+r*.1,gain:.7}),n.cam.shake(.25)}),i.track(1.1+r*.3,1.22+r*.3,l=>{a.scale.x=Math.max(.01,Mo(l))}),a});i.pose(2.9,t,t.anims.strikes.snap.w,12),i.pose(3.1,t,t.anims.strikes.snap.s,30),i.cue(3.15,()=>{o.forEach(r=>{r.visible=!1}),e.rig.root.visible=!1,n.audio.sfx("caw"),n.audio.sfx("whooshHeavy"),n.renderer.flash(0,.8),n.vfx.burst(ke.copy(e.pos).setY(1),{count:90,color:328709,speed:5,size:.3,life:1.8,additive:!1,gravity:2.5,drag:1.4,radius:.5})}),i.cue(3.5,()=>{n.renderer.desatTarget=0,t.facing+=.5,t.poseTo(t.anims.victory,5)}),i.cut(3.5,i.P(-.4,-1.4,.9),i.P(2.1,0,1.5),34,i.side.clone().multiplyScalar(.5)),i.title(4.3)},vega:i=>{const{a:t,b:e,w:n}=i;i.cue(0,()=>{t.pos.copy(e.pos).addScaledVector(i.fwd,1.25)}),i.cut(0,i.P(.7,2.4,1.4),i.P(.5,0,1.25),34),i.pose(0,t,t.anims.strikes.jab.w,14),i.pose(.35,t,t.anims.strikes.jab.s,30);const s=new _e,o=new $t({color:11539488,roughness:.7});for(const r of[-.06,0,.06]){const a=new Ut(new Qt(.04,.04,.34,8),o);a.position.set(r,0,.17),s.add(a)}s.visible=!1,e.rig.anchors.chest.add(s),i.cue(.45,()=>{s.visible=!0,n.audio.sfx("hitLight"),n.audio.sfx("fuse"),e.poseTo(e.anims.react.hitHigh,20)}),i.cue(1,()=>{t.facing+=Math.PI,n.audio.sfx("fuse"),e.poseTo(e.anims.react.dazed,5)}),i.cut(1,i.P(5.6,.5,1.25),i.P(1.5,0,1.4),30,i.fwd.clone().multiplyScalar(1.6)),i.track(1,3.1,(r,a)=>{t.pos.copy(e.pos).addScaledVector(i.fwd,1.25+r*2.6),t.poseTo(Math.floor(a*3.2)%2?t.anims.full.walkaway:t.anims.full.walkaway2,9),e.rig.point("chest",ke),n.vfx.burst(ke.addScaledVector(i.fwd,.25),{count:3,color:16769152,color2:16736288,speed:2,size:.09,life:.35,gravity:5})}),i.cue(2,()=>n.audio.sfx("fuse")),i.cue(3.1,()=>{s.removeFromParent(),n.audio.sfx("explosion"),n.cam.shake(1.5),n.renderer.flash(16760928,.75),n.arena.impact(e.pos,1),ke.copy(e.pos).setY(1),n.vfx.burst(ke,{count:200,color:16771488,color2:16730640,speed:14,size:.4,life:1,drag:2.5,gravity:-2}),n.vfx.burst(ke,{count:60,color:2761248,speed:5,size:1.4,life:2.2,additive:!1,drag:1.6,gravity:-1.5}),n.vfx.ring(e.pos,16744496,7,.7),n.vfx.light(ke,16744496,120,.8),e.rig.grounded=!1,e.poseTo(e.anims.full.air,20),t.poseTo(t.anims.victory,7)}),i.track(3.1,4.4,r=>{e.height=Mo(r)*34,e.facing+=.3,e.pos.addScaledVector(i.fwd,-.06)}),i.cue(4.4,()=>{e.rig.root.visible=!1,n.audio.sfx("coin",{pitch:1.6}),n.vfx.light(ke.copy(e.pos).setY(30),16777215,400,.5)}),i.title(4.5)},coil:i=>{const{a:t,b:e,w:n}=i;i.cut(0,i.P(.7,-.55,1.52),vs(t,1.55),34),i.pose(0,t,t.anims.quirk,6),i.pose(.7,t,t.anims.strikes.castUp.s,12);const s=fa(12156986,.3),o=jc(9428223,4),r=[0,1,2,3].map(c=>{const h=i.add(new _e),u=c/4*Math.PI*2+.6,f=new Ut(new Qt(.1,.16,2.6,10),s);f.position.y=1.3,f.castShadow=!0,h.add(f);for(let g=0;g<6;g++){const v=new Ut(new fe(.2,.03,6,16),s);v.rotation.x=Math.PI/2,v.position.y=1.1+g*.22,h.add(v)}const d=new Ut(new Be(.24,14,10),o);return d.position.y=2.75,h.add(d),h.position.set(e.pos.x+Math.sin(u)*1.9,-3.2,e.pos.z+Math.cos(u)*1.9),h});i.cut(1,i.P(2.4,3,.6),i.P(0,0,1.4),40,new A(0,.6,0)),i.cue(1,()=>{n.audio.sfx("ultimateStart"),n.cam.shake(.4)}),i.track(1,1.7,c=>{r.forEach(h=>{h.position.y=-3.2+Mo(c)*3.2}),n.cam.shake(.12)});const a=jc(10476799,2.5);let l=0;i.track(1.8,3.4,(c,h)=>{if(l++,l%3===0){const u=r[l%4];ke.copy(u.position).setY(2.75),n.vfx.beam(ke,e.center(da),11068671,.14,.25)}l%5===0&&(e.rig.override(l%10===0?a:null),e.rig.snap(l%10===0?e.anims.full.dance:e.anims.full.tpose),n.renderer.flash(12577023,.12)),l%14===0&&n.audio.sfx("thunder",{gain:.7,pitch:1+(h-1.8)*.2}),n.cam.shake(.25)}),i.cue(3.4,()=>{ke.copy(e.pos).setY(14);for(let c=0;c<4;c++)n.vfx.beam(ke,e.center(da),16777215,.4,.6);n.audio.sfx("thunder"),n.audio.sfx("explosion",{gain:.6}),n.renderer.flash(16777215,.9),n.cam.shake(1.3),n.arena.impact(e.pos,1),e.rig.override(s),e.rig.snap(e.anims.full.rigid),n.vfx.ring(e.pos,8378623,5,.6),n.vfx.burst(e.center(da),{count:120,color:12577023,color2:16762976,speed:9,size:.12,life:1.2,gravity:10})}),i.track(3.6,4.4,c=>{r.forEach(h=>{h.position.y=-or(c)*3.4})}),i.pose(4,e,e.anims.full.salute,30),i.cue(4,()=>n.audio.sfx("stamp",{pitch:1.8,gain:.6})),i.pose(3.9,t,t.anims.victory,6),i.orbit(3.9,i.P(.8,0,1.4),4.4,.25,.25,36),i.title(4.7)},hollis:i=>{const{a:t,b:e,w:n}=i;i.cut(0,i.P(.6,.6,1.75),vs(t,1.8),34),i.pose(0,t,t.anims.intro,5),i.cue(.3,()=>n.audio.sfx("strings"));const s=["handL","handR","footL","footR","head"],o=s.map(()=>j_(i));let r=!1;i.track(0,9,()=>{o.forEach((l,c)=>{l.visible=r,r&&(e.rig.point(s[c],ke),K_(l,ke,da.set(ke.x*.9+e.pos.x*.1,16,ke.z*.9+e.pos.z*.1)))})}),i.cut(1,i.P(3.4,-1.4,.9),i.P(0,0,1.5),40,i.side.clone().multiplyScalar(1.2)),i.cue(1,()=>{r=!0,e.rig.grounded=!1,e.poseTo(e.anims.full.tpose,12),n.audio.sfx("strings")}),i.track(1,1.4,l=>{e.height=Mo(l)*.45});for(let l=0;l<6;l++)i.cue(1.45+l*.36,()=>{e.poseTo(l%2?e.anims.full.dance2:e.anims.full.dance,16),e.height=.45+l%2*.12,n.audio.sfx("strings",{pitch:1+l%3*.15,gain:.6}),t.poseTo(l%2?t.anims.strikes.pull.w:t.anims.intro,10)});i.cue(3.65,()=>{e.poseTo(e.anims.full.limp,6),e.height=.3}),i.pose(4.1,t,t.anims.strikes.pull.s,26);const a=new $t({color:6964264,roughness:.75});i.cue(4.2,()=>{r=!1,e.rig.grounded=!0,e.height=0,e.rig.override(a),e.poseTo(e.anims.full.down,14),n.audio.sfx("strings",{pitch:.6}),n.audio.sfx("stamp"),n.cam.shake(.8),n.vfx.dust(e.pos,3),n.vfx.burst(e.center(ke),{count:40,color:16726088,speed:5,size:.1,life:.8,gravity:6})}),i.pose(4.7,t,t.anims.victory,5),i.cut(4.7,i.P(-.5,1.9,1),i.P(1.6,0,1.3),38,i.side.clone().multiplyScalar(-.5)),i.title(5.2)}},J_={vane:7.4,crowe:6.6,rook:7.6,thorne:7.2,ash:7,vega:7.2,coil:7.4,hollis:7.8};function Q_(i,t,e,n){const s=new $_(i,t,e,J_[t.def.id],n);return Z_[t.def.id](s),s}const Du={x:0,z:0,block:!1,press:[]},xn=new A,Ns=new A,ty=new A;class ey{constructor(t,e,n,s,o){this.cfg=t,this.renderer=e,this.audio=n,this.pads=s,this.events=o,this.arena=Kf(t.arena),this.cam=new Zf(e.camera),this.fighters=[new Na(xr[t.p1],0),new Na(xr[t.p2],1)],this.ai=[null,t.p2Human?null:new x_(t.aiLevel)],this.clock=t.timer;const r=e.scene;r.add(this.arena.group,this.stage,this.vfx.group);for(const a of this.fighters)r.add(a.rig.root);r.background=this.arena.background,r.fog=this.arena.fog,e.applyLook(this.arena.look),e.gl.localClippingEnabled=!0,n.music(t.arena),this.place(),t.mode==="training"?(this.phase="fight",this.fighters.forEach(a=>{a.infiniteMeter=!0}),this.cam.fight(this.fighters[0].pos,this.fighters[1].pos,0,0)):this.enter("intro")}fighters;vfx=new g_;arena;cam;stage=new _e;tick=0;phase="intro";phaseTick=0;round=1;wins=[0,0];clock;paused=!1;dummy="stand";finishBy=-1;entities=[];acc=0;stop=0;freeze=0;freezeOn=null;timeScale=1;slowLeft=0;ai;comboDmg=[0,0];cine=null;seconds=0;perfect=!1;usedFinisher=!1;roundWinner=0;regen=0;time=0;introStep=-1;other(t){return this.fighters[t.index===0?1:0]}pan(t){return xn.set(t,1,0).project(this.renderer.camera),Math.max(-.8,Math.min(.8,xn.x))}spawn(t){this.entities.push(t)}hitstop(t){this.stop=Math.max(this.stop,t)}slowmo(t,e){this.timeScale=t,this.slowLeft=e,this.audio.sfx("slowmoIn"),this.audio.timeScale(Math.max(.5,t))}superFlash(t){this.freeze=46,this.freezeOn=t,this.events.ultimate(t.index),this.audio.sfx("ultimateStart"),this.audio.duck(.5,1.2),this.renderer.flash(t.def.color,.35),this.renderer.barsTarget=1,t.dir(xn);const e=Ns.set(xn.z,0,-xn.x),n=t.center(ty).add(new A(0,.55*t.rig.scale,0));this.cam.shot(n.clone().addScaledVector(xn,1.9).addScaledVector(e,.7).setY(n.y-.1),n,30,!0),this.cam.shot(n.clone().addScaledVector(xn,1.5).addScaledVector(e,.5).setY(n.y-.05),n,30,!1,2)}place(){this.fighters[0].reset(-1.7,0,Math.PI/2),this.fighters[1].reset(1.7,0,-Math.PI/2);for(const t of this.entities)t.dispose();this.entities.length=0,this.cine?.dispose(),this.cine=null,this.finishBy=-1,this.clock=this.cfg.timer,this.comboDmg=[0,0]}enter(t){this.phase=t,this.phaseTick=0;const[e,n]=this.fighters,s=this.renderer;switch(t){case"intro":e.set("intro"),n.set("intro"),s.barsTarget=1,s.dof=!0,this.introStep=-1;break;case"ready":e.set("idle"),n.set("idle"),s.barsTarget=0,s.dof=!1,this.events.introCard(null),this.events.announce("announce.round",{n:this.round},1.1),this.audio.sfx("roundBell");break;case"fight":this.events.announce("announce.fight",void 0,.8),this.audio.sfx("fightGong");break;case"finishWindow":this.events.announce("announce.finish",void 0,1.6),this.audio.sfx("stinger"),this.audio.duck(.5,3);break;case"victory":{const o=this.fighters[this.roundWinner];o.set("victory"),s.barsTarget=1,s.dof=!0,this.cam.orbitShot(o.center(xn).clone().add(new A(0,.25,0)),3.3,.15,o.facing+.5,.3,32),this.events.announce("announce.wins",{name:o.def.id},3.2),this.audio.music("victory"),this.audio.sfx("voiceLaugh",{pitch:o.def.voice});break}}}skip(){this.phase==="intro"&&this.enter("ready")}intentFor(t){const e=this.fighters[t],n=this.ai[t],s=this.phase==="fight"||this.phase==="finishWindow";if(n){if(this.cfg.mode==="training"){if(this.dummy==="stand")return Du;if(this.dummy==="block")return{x:0,z:0,block:!0,press:[]}}return n.think(e,this.other(e),s)}if(!s)return Du;const o=this.pads(t),r=this.cam.yawAngle,a=Math.cos(r),l=-Math.sin(r),c=-Math.sin(r),h=-Math.cos(r);return{x:a*o.x+c*o.y,z:l*o.x+h*o.y,block:o.block,press:o.press}}hit(t,e,n,s){if(e.untouchable||this.phase!=="fight"&&this.phase!=="finishWindow")return"miss";let o=e.pos.x-t.pos.x,r=e.pos.z-t.pos.z;const a=Math.hypot(o,r)||1;o/=a,r/=a;const l=s?xn.copy(s):e.center(xn).addScaledVector(Ns.set(o,0,r),-.3);s||(l.y+=e.hitHigh?-.15:.3);const c=this.pan(e.pos.x),h=n.color??t.def.color;if(n.grab)return!e.grounded||e.state==="hitstun"||e.state==="dazed"||e.state==="air"?"miss":(e.set("grabbed"),e.kvx=e.kvz=0,this.audio.sfx("grab",{pan:c}),this.hitstop(4),"hit");e.dir(Ns);const u=Ns.x*-o+Ns.z*-r>.1;if((e.state==="block"||e.state==="blockstun")&&u&&!n.unblockable){if(e.state==="block"&&e.blockAge<=7)return e.stats.parries++,e.gainMeter(14),e.rig.flash(16777215,.8),this.audio.sfx("parry",{pan:c}),this.vfx.ring(l,16777215,1.6,.3,!0),this.vfx.hit(l,.5,16777215),this.events.callout(e.index,"parry"),this.hitstop(9),this.cam.punch(.6),n.projectile||(t.set("stunned",44),t.kvx=-o*3,t.kvz=-r*3),e.set("idle"),"parry";const _=Math.min(e.hp-1,n.damage*.1);return(this.cfg.mode!=="training"||_>0)&&(e.hp-=Math.max(0,_)),e.set("blockstun",n.blockstun),e.blockAge=99,e.kvx=o*n.push*3.4,e.kvz=r*n.push*3.4,n.projectile||(t.kvx-=o*n.push*1.2,t.kvz-=r*n.push*1.2),e.stats.blocks++,e.gainMeter(3),t.gainMeter(2),this.audio.sfx("hitBlock",{pan:c,gain:n.heavy?1:.7}),this.vfx.burst(l,{count:10,color:12570848,speed:4,size:.08,life:.25,gravity:6}),this.hitstop(n.heavy?5:3),this.cam.shake(n.heavy?.3:.12),"block"}const f=e.attacking;e.comboTaken===0&&(this.comboDmg[t.index]=0);const d=Math.max(.3,1-.1*e.comboTaken);let g=n.damage*t.def.power*d*(f?1.2:1);const v=e.armored&&!n.unblockable;v&&(g*=.6);const m=e.state==="dazed";e.hp=Math.max(0,e.hp-g),this.cfg.mode==="training"&&e.hp<=0&&(e.hp=1),t.stats.damage+=g,t.stats.hits++,(t.gainMeter(g*.12)||e.gainMeter(g*.08))&&this.audio.sfx("meterFull"),this.comboDmg[t.index]+=g,this.regen=0;const p=Math.min(1,g/130+(n.heavy?.35:.1));if(this.audio.sfx(n.heavy?"hitHeavy":"hitLight",{pan:c}),n.sfx&&this.audio.sfx(n.sfx,{pan:c,gain:.8}),Math.random()<(n.heavy?.8:.35)&&this.audio.sfx("voiceHurt",{pan:c,pitch:e.def.voice,gain:.7}),this.vfx.hit(l,p,h,Ns.set(o,.3,r).normalize()),e.rig.flash(16777215,n.heavy?1:.6),this.cam.shake(n.heavy?.7:.28),this.cam.punch(n.heavy?.8:.3),this.hitstop((n.heavy?9:5)+(f?3:0)),n.heavy&&this.arena.impact(e.pos,p),f&&this.events.callout(t.index,"counter"),e.hp<=0){const _=this.wins[t.index]+1>=this.cfg.rounds;this.roundWinner=t.index,_&&!m&&e.grounded&&this.phase==="fight"?(e.set("dazed"),e.kvx=o*1.5,e.kvz=r*1.5,this.finishBy=t.index,this.enter("finishWindow")):this.knockOut(e,o,r,Math.max(n.launch??0,5.6),n.push)}else if(v)this.events.callout(e.index,"armor");else{const _=n.launch??(n.knockdown?3.4:0);e.takeHit(n.hitstun,o*n.push*4.6,r*n.push*4.6,_,!e.hitHigh);const y=e.comboTaken;t.stats.maxCombo=Math.max(t.stats.maxCombo,y),y>=2&&this.events.combo(t.index,y,Math.round(this.comboDmg[t.index]))}return"hit"}knockOut(t,e,n,s,o){t.takeHit(60,e*Math.max(1.2,o)*4,n*Math.max(1.2,o)*4,s,!0),this.finishBy=-1,this.audio.sfx("ko"),this.audio.sfx("voiceDeath",{pitch:t.def.voice}),this.slowmo(.22,1.5),this.renderer.flash(16777215,.45),this.cam.shake(1),this.enter("ko"),this.events.announce("announce.ko",void 0,1.8)}step(){this.tick++,this.phaseTick++;const[t,e]=this.fighters;switch(this.phase){case"intro":{const r=Math.floor(this.phaseTick/165);if(r>1){this.enter("ready");break}if(r!==this.introStep){this.introStep=r;const a=this.fighters[r];this.events.introCard(r);const l=a.center(xn).clone().add(new A(0,.3*a.rig.scale,0));this.cam.orbitShot(l,2.9,.1,a.facing+(r?.9:-.9),r?-.28:.28,30),this.audio.sfx("stinger",{gain:.7}),this.audio.sfx("voiceGrunt",{pitch:a.def.voice,gain:.6})}break}case"ready":this.phaseTick>80&&this.enter("fight");break;case"ko":{const r=this.fighters[this.roundWinner===0?1:0];this.phaseTick>130&&(r.state==="ko"||this.phaseTick>260)&&this.endRound();break}case"finishWindow":{const r=this.fighters[this.finishBy===0?1:0];this.phaseTick>290&&r.state==="dazed"&&(r.dir(xn),this.knockOut(r,-xn.x,-xn.z,2.5,.6));break}case"roundEnd":this.phaseTick>150&&(this.round++,this.place(),this.enter("ready"));break;case"victory":this.phaseTick>300&&this.finish();break}const n=this.phase==="fight"||this.phase==="finishWindow",s=this.intentFor(0),o=this.intentFor(1);if(this.phase==="finishWindow"&&this.finishBy>=0){const r=this.fighters[this.finishBy],a=this.other(r),l=this.finishBy===0?s:o;if(a.state==="dazed"&&r.actionable&&l.press.some(c=>c==="ult"||c==="special")&&r.pos.distanceTo(a.pos)<3.2){this.startFinisher(r,a);return}}t.step(s,this),e.step(o,this),this.separate(t,e);for(let r=this.entities.length-1;r>=0;r--)this.entities[r].update(this)||(this.entities[r].dispose(),this.entities.splice(r,1));if(this.phase==="fight"&&(this.seconds+=1/60,this.cfg.timer>0&&(this.clock-=1/60,this.clock<=0&&this.timeUp()),this.cfg.mode==="training"&&++this.regen>110))for(const r of this.fighters)r.comboTaken===0&&(r.hp=Math.min(r.maxHp,r.hp+r.maxHp*.04));!n&&this.phase!=="ko"&&(t.kvx=t.kvz=e.kvx=e.kvz=0)}separate(t,e){if(t.state==="grabbed"||e.state==="grabbed"||t.state==="script"||t.height>.8||e.height>.8)return;const n=e.pos.x-t.pos.x,s=e.pos.z-t.pos.z,o=Math.hypot(n,s),r=_r*2.1;if(o>=r)return;const a=o>.001?n/o:1,l=o>.001?s/o:0,c=(r-o)/2;t.pos.x-=a*c,t.pos.z-=l*c,e.pos.x+=a*c,e.pos.z+=l*c}timeUp(){const[t,e]=this.fighters;this.roundWinner=t.hp/t.maxHp>=e.hp/e.maxHp?0:1,this.events.announce("announce.time",void 0,1.6),this.audio.sfx("roundBell"),this.fighters[this.roundWinner===0?1:0].set("dazed"),this.phase="ko",this.phaseTick=60}endRound(){const t=this.roundWinner,e=this.fighters[t];this.wins[t]++,e.hp>=e.maxHp&&(this.perfect=!0,this.events.announce("announce.perfect",void 0,1.6)),this.wins[t]>=this.cfg.rounds?this.enter("victory"):(e.set("victory"),this.enter("roundEnd"),this.events.announce("announce.roundTo",{name:e.def.id},2))}startFinisher(t,e){this.usedFinisher=!0,this.roundWinner=t.index,this.wins[t.index]++,this.timeScale=1,this.slowLeft=0,this.audio.timeScale(1);for(const n of this.entities)n.dispose();this.entities.length=0,this.phase="finisher",this.phaseTick=0,this.finishBy=-1,this.events.announce("announce.finish",void 0,0),this.cine=Q_(this,t,e,()=>this.events.finisherTitle(t.def.id)),this.audio.sfx("voiceLaugh",{pitch:t.def.voice,gain:.6})}finish(){if(this.phase==="done")return;this.phase="done";const t=this.roundWinner,e=this.fighters[t];this.events.end({winner:t,rounds:[this.wins[0],this.wins[1]],stats:[this.fighters[0].stats,this.fighters[1].stats],seconds:this.seconds,perfect:this.perfect,finisher:this.usedFinisher,hpLeft:e.hp/e.maxHp})}update(t){if(this.paused)return;this.time+=t;const[e,n]=this.fighters;let s=this.timeScale;if(this.slowLeft>0&&(this.slowLeft-=t,this.slowLeft<=0&&(this.timeScale=1,this.audio.sfx("slowmoOut"),this.audio.timeScale(1))),this.phase==="finisher"&&this.cine)this.cine.update(t)||(this.renderer.barsTarget=0,this.finish()),s=1;else if(this.freeze>0)this.freeze-=t*60,s=.04,this.freeze<=0&&(this.renderer.barsTarget=0,this.freezeOn=null);else{this.acc+=t*60*s;let l=0;for(;this.acc>=1&&l++<5;){if(this.acc-=1,this.stop>0){this.stop--;continue}if(this.step(),this.phase==="finisher"||this.phase==="done")break}this.acc>4&&(this.acc=0),this.stop>0&&(s=.02)}const o=t*s;e.animate(o,this.time),n.animate(o,this.time);const r=xn.set((e.pos.x+n.pos.x)/2,1,(e.pos.z+n.pos.z)/2);if(this.arena.update(t*Math.max(.2,s),this.time,r),this.arena.keyLight.target.position.set(r.x,0,r.z),this.vfx.update(t*Math.max(.15,s),this.renderer.camera),this.phase==="intro"||this.phase==="victory"||this.phase==="finisher"||this.freeze>0){if(this.phase!=="finisher"){const l=this.freezeOn??this.fighters[this.phase==="victory"?this.roundWinner:Math.max(0,this.introStep)];this.renderer.focusDistance=this.cam.distanceTo(l.center(Ns)),this.renderer.dof=!0}}else{if(this.phase==="ko"){const l=this.fighters[this.roundWinner===0?1:0];this.cam.fight(e.pos,n.pos,e.height,n.height),this.phaseTick<90&&this.cam.punch(.25+(l.height>0?.2:0))}else this.cam.fight(e.pos,n.pos,e.height,n.height);this.renderer.dof=!1}this.cam.update(t)}dispose(){const t=this.renderer.scene;this.cine?.dispose();for(const e of this.entities)e.dispose();for(const e of this.fighters)e.dispose();t.remove(this.arena.group,this.stage,this.vfx.group),this.arena.dispose(),t.fog=null,this.renderer.barsTarget=0,this.renderer.desatTarget=0,this.renderer.dof=!1,this.audio.timeScale(1)}}const td={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class to{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ny=new uh(-1,1,1,-1,0,1);class iy extends Ee{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const sy=new iy;class ja{constructor(t){this._mesh=new Ut(sy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ny)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ed extends to{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof sn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ko.clone(t.uniforms),this.material=new sn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ja(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Uu extends to{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class oy extends to{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ry{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new Gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ri}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ed(td),this.copyPass.material.blending=Ai,this.clock=new Gx}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uu!==void 0&&(r instanceof Uu?n=!0:r instanceof oy&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ay extends to{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const ly={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class zo extends to{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new Dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Gn(o,r,{type:Ri}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Gn(o,r,{type:Ri});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Gn(o,r,{type:Ri});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=ly;this.highPassUniforms=ko.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ut(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=td;this.copyUniforms=ko.clone(h.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Zn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Dt,this.oldClearAlpha=1,this.basic=new ye,this.fsQuad=new ja(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ut(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=zo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=zo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new sn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new sn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}zo.BlurDirectionX=new ut(1,0);zo.BlurDirectionY=new ut(0,1);const cy={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};class hy extends to{constructor(t,e,n){super(),this.scene=t,this.camera=e;const s=n.focus!==void 0?n.focus:1,o=n.aperture!==void 0?n.aperture:.025,r=n.maxblur!==void 0?n.maxblur:1;this.renderTargetDepth=new Gn(1,1,{minFilter:En,magFilter:En,type:Ri}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new If,this.materialDepth.depthPacking=df,this.materialDepth.blending=Ai;const a=cy,l=ko.clone(a.uniforms);l.tDepth.value=this.renderTargetDepth.texture,l.focus.value=s,l.aspect.value=e.aspect,l.aperture.value=o,l.maxblur.value=r,l.nearClip.value=e.near,l.farClip.value=e.far,this.materialBokeh=new sn({defines:Object.assign({},a.defines),uniforms:l,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.uniforms=l,this.fsQuad=new ja(this.materialBokeh),this._oldClearColor=new Dt}render(t,e,n){this.scene.overrideMaterial=this.materialDepth,t.getClearColor(this._oldClearColor);const s=t.getClearAlpha(),o=t.autoClear;t.autoClear=!1,t.setClearColor(16777215),t.setClearAlpha(1),t.setRenderTarget(this.renderTargetDepth),t.clear(),t.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),t.clear(),this.fsQuad.render(t)),this.scene.overrideMaterial=null,t.setClearColor(this._oldClearColor),t.setClearAlpha(s),t.autoClear=o}setSize(t,e){this.materialBokeh.uniforms.aspect.value=t/e,this.renderTargetDepth.setSize(t,e)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}}const uy={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class fy extends to{constructor(){super();const t=uy;this.uniforms=ko.clone(t.uniforms),this.material=new zx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ja(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ju?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===eh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ef&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const dy={uniforms:{tDiffuse:{value:null},uTint:{value:new Dt(1,1,1)},uVignette:{value:.5},uGrain:{value:.09},uTime:{value:0},uAberration:{value:.0015},uFlash:{value:new Re(1,1,1,0)},uDesat:{value:0},uBars:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec3 uTint; uniform float uVignette, uGrain, uTime, uAberration, uDesat, uBars; uniform vec4 uFlash;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5; float r2 = dot(c, c);
      vec2 off = c * r2 * uAberration * 8.0;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, vec3(l), uDesat);
      col = (col - 0.5) * 1.06 + 0.5;
      col *= uTint;
      col *= mix(1.0, smoothstep(0.85, 0.15, sqrt(r2) * 1.15), uVignette);
      col += (hash(vUv * vec2(1920.0, 1080.0) + fract(uTime) * 91.7) - 0.5) * uGrain * (0.08 + dot(col, vec3(0.333)));
      col = mix(col, uFlash.rgb, uFlash.a);
      float bar = step(abs(c.y), 0.5 - uBars * 0.12);
      gl_FragColor = vec4(max(col, 0.0) * bar, 1.0);
    }`};class py{gl;scene=new Df;camera=new bn(42,16/9,.1,400);fill=new Ks(16770768,1.35);rim=new Ks(12571903,1.5);composer;bloom;bokeh;grade;quality="high";baseTint=new Dt(1,1,1);bars=0;barsTarget=0;desat=0;desatTarget=0;flashA=0;dof=!1;focusDistance=6;constructor(t){this.gl=new nx({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=ju,this.gl.toneMapping=eh,this.gl.outputColorSpace=yn,this.scene.add(this.fill,this.fill.target,this.rim,this.rim.target),this.composer=new ry(this.gl),this.composer.addPass(new ay(this.scene,this.camera)),this.bokeh=new hy(this.scene,this.camera,{focus:6,aperture:18e-5,maxblur:.008}),this.bokeh.enabled=!1,this.composer.addPass(this.bokeh),this.bloom=new zo(new ut(1280,720),.7,.6,.85),this.composer.addPass(this.bloom),this.grade=new ed(dy),this.composer.addPass(this.grade),this.composer.addPass(new fy),this.resize(),window.addEventListener("resize",()=>this.resize())}setQuality(t){this.quality=t,this.gl.shadowMap.enabled=t!=="low",this.bloom.enabled=t!=="low",this.resize()}resize(){const t=window.innerWidth,e=window.innerHeight,n=this.quality==="high"?2:this.quality==="medium"?1.25:1,s=Math.min(window.devicePixelRatio||1,n);this.gl.setPixelRatio(s),this.gl.setSize(t,e,!1),this.composer.setPixelRatio(s),this.composer.setSize(t,e),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}applyLook(t){this.gl.toneMappingExposure=t.exposure,this.bloom.strength=t.bloomStrength,this.bloom.threshold=t.bloomThreshold,this.bloom.radius=t.bloomRadius,this.baseTint.copy(t.tint),this.grade.uniforms.uVignette.value=t.vignette}flash(t,e=.8){this.grade.uniforms.uFlash.value.set((t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e),this.flashA=e}render(t,e){const n=this.grade.uniforms;this.bars=Kn(this.bars,this.barsTarget,6,t),this.desat=Kn(this.desat,this.desatTarget,5,t),this.flashA=Math.max(0,this.flashA-t*2.2),n.uFlash.value.w=this.flashA,n.uBars.value=this.bars,n.uDesat.value=this.desat,n.uTime.value=e,n.uTint.value.copy(this.baseTint),this.camera.getWorldDirection(this.fill.target.position).multiplyScalar(6).add(this.camera.position),this.fill.position.copy(this.camera.position).add(new A(0,1.6,0)),this.rim.target.position.copy(this.fill.target.position),this.rim.position.copy(this.fill.target.position).multiplyScalar(2).sub(this.camera.position).add(new A(0,7,0)),this.bokeh.enabled=this.dof&&this.quality==="high",this.bokeh.enabled&&(this.bokeh.uniforms.focus.value=this.focusDistance),this.composer.render(t)}}const Yl=[{up:["KeyW"],down:["KeyS"],left:["KeyA"],right:["KeyD"],light:["KeyJ"],heavy:["KeyK"],special:["KeyL"],grab:["KeyI"],ult:["KeyU"],dodge:["Space"],block:["ShiftLeft","KeyH"]},{up:["ArrowUp"],down:["ArrowDown"],left:["ArrowLeft"],right:["ArrowRight"],light:["Numpad1","Comma"],heavy:["Numpad2","Period"],special:["Numpad3","Slash"],grab:["Numpad4","KeyM"],ult:["Numpad6","Quote"],dodge:["Numpad0","KeyN"],block:["Numpad5","ShiftRight","ControlRight"]}],Nu={light:[2],heavy:[3],special:[1],dodge:[0],grab:[5],ult:[7],block:[4,6]},ku=["light","heavy","special","grab","dodge","ult"];class my{down=new Set;queue=[[],[]];padPrev=[[],[]];menuPrev={};menuHandlers=new Set;anyHandlers=new Set;touch={x:0,y:0,block:!1};twoPlayers=!1;constructor(){window.addEventListener("keydown",t=>{if(t.repeat){(t.code.startsWith("Arrow")||t.code==="Space")&&t.preventDefault();return}this.down.add(t.code),!(t.target?.tagName==="INPUT")&&(t.code.startsWith("Arrow")||t.code==="Space")&&t.preventDefault();for(const s of[0,1])for(const o of ku)Yl[s][o].includes(t.code)&&this.queue[s].push(o);const n=this.menuKey(t.code);n&&this.emit(n),this.anyHandlers.forEach(s=>s())}),window.addEventListener("keyup",t=>this.down.delete(t.code)),window.addEventListener("blur",()=>this.down.clear()),window.addEventListener("pointerdown",()=>this.anyHandlers.forEach(t=>t()))}menuKey(t){switch(t){case"ArrowUp":case"KeyW":return"up";case"ArrowDown":case"KeyS":return"down";case"ArrowLeft":case"KeyA":return"left";case"ArrowRight":case"KeyD":return"right";case"KeyJ":return"ok";case"Backspace":return"back";case"Escape":case"KeyP":return"pause";default:return null}}emit(t){this.menuHandlers.forEach(e=>e(t))}onMenu(t){return this.menuHandlers.add(t),()=>this.menuHandlers.delete(t)}onAny(t){return this.anyHandlers.add(t),()=>this.anyHandlers.delete(t)}press(t,e){this.queue[t].push(e)}held(t,e){return Yl[t][e].some(n=>this.down.has(n))?!0:t===0&&!this.twoPlayers&&(e==="up"||e==="down"||e==="left"||e==="right")&&Yl[1][e].some(n=>this.down.has(n))}frame(){const t=navigator.getGamepads?navigator.getGamepads():[];let e=0;for(const n of t){if(!n||e>1)continue;const s=e++,o=this.padPrev[s],r=n.buttons.map(a=>a.pressed);for(const a of ku)Nu[a].some(l=>r[l]&&!o[l])&&this.queue[s].push(a);if(r.some((a,l)=>a&&!o[l])&&this.anyHandlers.forEach(a=>a()),this.padPrev[s]=r,s===0){const a=n.axes[0]??0,l=n.axes[1]??0,c={up:!!r[12]||l<-.6,down:!!r[13]||l>.6,left:!!r[14]||a<-.6,right:!!r[15]||a>.6,ok:!!r[0],back:!!r[1],pause:!!r[9]};for(const h of Object.keys(c))c[h]&&!this.menuPrev[h]&&this.emit(h),this.menuPrev[h]=c[h]}}}read=t=>{let e=(this.held(t,"right")?1:0)-(this.held(t,"left")?1:0),n=(this.held(t,"up")?1:0)-(this.held(t,"down")?1:0),s=this.held(t,"block");const r=(navigator.getGamepads?[...navigator.getGamepads()].filter(l=>!!l):[])[t];if(r){const l=r.axes[0]??0,c=r.axes[1]??0;Math.hypot(l,c)>.3&&(e=l,n=-c),r.buttons[14]?.pressed&&(e=-1),r.buttons[15]?.pressed&&(e=1),r.buttons[12]?.pressed&&(n=1),r.buttons[13]?.pressed&&(n=-1),Nu.block.some(h=>r.buttons[h]?.pressed)&&(s=!0)}t===0&&(Math.hypot(this.touch.x,this.touch.y)>.25&&(e=this.touch.x,n=this.touch.y),s||=this.touch.block);const a=this.queue[t];return this.queue[t]=[],{x:e,y:n,block:s,press:a}};clear(){this.queue=[[],[]]}}const nd=["vane","crowe","rook","thorne","ash","vega","coil","hollis"];class gy{constructor(t){this.renderer=t,this.cam=new Zf(t.camera)}arena=null;arenaId=null;fighter=null;fighterId=null;cam;time=0;mode="wide";setArena(t){if(this.arenaId===t)return;this.dropArena(),this.arena=Kf(t),this.arenaId=t;const e=this.renderer.scene;e.add(this.arena.group),e.background=this.arena.background,e.fog=this.arena.fog,this.renderer.applyLook(this.arena.look),this.frame(!0)}setFighter(t,e="intro"){this.fighterId!==t&&(this.fighter?.dispose(),this.fighter=null,this.fighterId=t,t&&(this.fighter=new Na(xr[t],0),this.fighter.reset(0,0,.35),this.renderer.scene.add(this.fighter.rig.root))),this.fighter?.set(e)}setMode(t){this.mode!==t&&(this.mode=t,this.frame(!0))}frame(t){if(this.mode==="wide")this.cam.orbitShot(new A(0,1.5,0),8.6,.6,.4,.05,40,t);else{const e=this.renderer.camera.aspect,n=e>1.1?Math.min(.75,(e-1)*.55):0;this.cam.shot(new A(-n*.4,1.4,4.9),new A(-n,e>1.1?1.05:.7,0),e>1.1?36:46,t,3)}}update(t){if(this.time+=t,!this.arena)return;const e=new A(0,1,0);this.arena.update(t,this.time,e),this.arena.keyLight.target.position.set(0,0,0),this.fighter?.animate(t,this.time),this.mode==="portrait"&&this.frame(!1),this.cam.update(t),this.renderer.dof=!!this.fighter,this.fighter&&(this.renderer.focusDistance=this.cam.distanceTo(this.fighter.center(e)))}dropArena(){this.arena&&(this.renderer.scene.remove(this.arena.group),this.arena.dispose(),this.arena=null,this.arenaId=null)}dispose(){this.fighter?.dispose(),this.fighter=null,this.fighterId=null,this.dropArena(),this.renderer.dof=!1}}function vy(i,t=240,e=300){const n=i.gl,s=new Gn(t,e,{type:Pi,colorSpace:yn}),o=new Df;o.background=new Dt(1180934);const r=new Ks(16767408,3.4);r.position.set(-2,2.5,3);const a=new Ks(14876694,4);a.position.set(2.5,1.5,-2.5),o.add(r,a,new br(9075344,1705480,.9));const l=new bn(24,t/e,.1,20),c=document.createElement("canvas");c.width=t,c.height=e;const h=c.getContext("2d"),u=new Uint8Array(t*e*4),f={},d=n.toneMapping;for(const g of nd){const v=new Na(xr[g],0);v.reset(0,0,.3),v.set("intro"),o.add(v.rig.root);for(let M=0;M<40;M++)v.animate(.05,M*.05);const m=v.rig.point("head",new A);l.position.set(m.x-.35,m.y-.02,m.z+1.9),l.lookAt(m.x,m.y-.07,m.z),n.setRenderTarget(s),n.render(o,l),n.readRenderTargetPixels(s,0,0,t,e,u);const p=h.createImageData(t,e);for(let M=0;M<e;M++)p.data.set(u.subarray((e-1-M)*t*4,(e-M)*t*4),M*t*4);h.putImageData(p,0,0),f[g]=c.toDataURL("image/webp",.9),o.remove(v.rig.root),v.dispose()}return n.setRenderTarget(null),n.toneMapping=d,s.dispose(),f}const id="brimstone-caucus:v1",$l={v:1,settings:{master:.8,music:.6,sfx:.9,quality:"high"},matches:0,wins:0,finishers:0,best:{},cleared:!1,difficulty:1};function xy(){try{const i=JSON.parse(localStorage.getItem(id)??"null");if(i&&i.v===1)return{...$l,...i,settings:{...$l.settings,...i.settings}}}catch{}return structuredClone($l)}const _y={vega:"mesa",crowe:"saloon",rook:"chapel",coil:"depot",thorne:"saloon",ash:"mesa",vane:"depot",hollis:"chapel"};function yy(i,t){const e=i.stats[0],n=e.damage+i.hpLeft*1e3+e.maxCombo*120+e.parries*150+(i.perfect?1500:0)+(i.finisher?1e3:0)+Math.max(0,90-i.seconds)*8;return Math.round(n*(1+t*.25)/10)*10}class by{constructor(t,e){this.audio=e,this.renderer=new py(t),this.renderer.setQuality(this.save.settings.quality),this.showcase=new gy(this.renderer),this.applyVolumes()}renderer;input=new my;save=xy();showcase;portraits={};match=null;arcade=null;hooks;last=performance.now();time=0;lastCfg=null;boot(){this.portraits=vy(this.renderer),this.showcase.setArena("mesa"),requestAnimationFrame(this.loop)}persist(){try{localStorage.setItem(id,JSON.stringify(this.save))}catch{}}applyVolumes(){const t=this.save.settings;this.audio.setVolumes({master:t.master,music:t.music,sfx:t.sfx})}setQuality(t){this.save.settings.quality=t,this.renderer.setQuality(t),this.persist()}unlocked(t){return t!=="hollis"||this.save.cleared}get maxDifficulty(){return this.save.cleared?3:2}startArcade(t,e){const n=u_.filter(s=>s!==t);this.arcade={player:t,order:n,stage:0,score:0,level:e}}arcadeConfig(){const t=this.arcade,e=t.order[t.stage],n=t.stage>=t.order.length-2?2:t.stage>=2?1:0;return{p1:t.player,p2:e,arena:_y[e],mode:"arcade",p2Human:!1,aiLevel:Math.min(3,t.level+n),rounds:2,timer:90}}quickConfig(t,e,n,s){const o=t==="training";return{p1:e,p2:n,arena:s,mode:t,p2Human:t==="versus",aiLevel:this.save.difficulty,rounds:o?99:2,timer:o?0:90}}startMatch(t){this.endMatch(),this.showcase.dispose(),this.lastCfg=t,this.input.twoPlayers=t.p2Human,this.input.clear();let e=null;const n={announce:(...s)=>e?.announce(...s),introCard:s=>e?.introCard(s),callout:(...s)=>e?.callout(...s),combo:(...s)=>e?.combo(...s),ultimate:s=>e?.ultimate(s),finisherTitle:s=>e?.finisherTitle(s),end:s=>{this.record(s,t),e?.end(s),this.hooks.matchEnded(s,t)}};this.match=new ey(t,this.renderer,this.audio,this.input.read,n),e=this.hooks.matchStarted(this.match)}restart(){this.lastCfg&&this.startMatch(this.lastCfg)}record(t,e){if(e.mode==="training")return;const n=this.save;n.matches++,t.winner===0&&n.wins++,t.finisher&&t.winner===0&&n.finishers++,this.persist()}endMatch(){this.match&&(this.match.dispose(),this.match=null,this.input.twoPlayers=!1)}toMenuScene(){this.endMatch(),this.showcase.setArena("mesa"),this.showcase.setFighter(null),this.showcase.setMode("wide"),this.audio.music("menu")}loop=t=>{requestAnimationFrame(this.loop);const e=Math.min(.05,(t-this.last)/1e3);this.last=t,this.time+=e,this.input.frame(),this.match?this.match.update(e):this.showcase.update(e),this.hooks.frame(e),this.renderer.render(e,this.time)}}const ct=gd("brimstone-caucus");function My(){return Ld({ns:"brimstone-caucus",files:Object.assign({"../../../i18n/locales/brimstone-caucus/ar.json":()=>Se(()=>import("./ar-CxpAJeYP.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/de.json":()=>Se(()=>import("./de-CGbIxJ-W.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/en.json":()=>Se(()=>import("./en-CDMgoNe7.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/es.json":()=>Se(()=>import("./es-BXMNcowX.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/fr.json":()=>Se(()=>import("./fr-PvGurrpN.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/hi.json":()=>Se(()=>import("./hi-CqGADTMM.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/hy.json":()=>Se(()=>import("./hy-BRx9ptu8.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/it.json":()=>Se(()=>import("./it-ZCIbA3GV.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/ja.json":()=>Se(()=>import("./ja-BRf2KF2Z.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/ko.json":()=>Se(()=>import("./ko-Bvd4RsNF.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/pt.json":()=>Se(()=>import("./pt-vnsPGL22.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/ru.json":()=>Se(()=>import("./ru-B5NRjYS4.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/tr.json":()=>Se(()=>import("./tr-DpOG-4U1.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/uk.json":()=>Se(()=>import("./uk-DkpQXZva.js"),[],import.meta.url),"../../../i18n/locales/brimstone-caucus/zh-CN.json":()=>Se(()=>import("./zh-CN-Rk8_Y7qT.js"),[],import.meta.url)})})}const Sy="U";class wy{constructor(t,e,n){this.match=t,this.input=e,this.onEnd=n;const s=j("div","hud-top");for(const o of[0,1]){const r=t.fighters[o],a=j("div",`hud-side p${o+1}`),l=j("div","hud-head"),c=o===0?ct("hud.p1"):t.cfg.p2Human?ct("hud.p2"):ct("hud.cpu");l.append(j("span","hud-tag",c),j("span","hud-name",ct(`fighters.${r.def.id}.name`)));const h=j("div","hud-bar"),u=j("div","hud-ghost"),f=j("div","hud-fill");h.append(u,f);const d=j("div","hud-under"),g=j("div","hud-meter"),v=j("div","hud-mfill");g.append(v,j("i"),j("i"),j("i"));const m=j("div","hud-pips");for(let _=0;_<Math.min(3,t.cfg.rounds);_++){const y=j("span","hud-pip");m.append(y),this.pips[o].push(y)}t.cfg.mode==="training"&&(m.style.display="none"),d.append(g,m),a.append(l,h,d),a.style.setProperty("--sig",`#${r.def.color.toString(16).padStart(6,"0")}`),this.bars.push(f),this.ghosts.push(u),this.meters.push(g),o===0?s.append(a,this.clock):s.append(a);const p=j("div",`hud-combo p${o+1}`),M=j("div",`hud-callout p${o+1}`);this.combos.push(p),this.callouts.push(M),this.root.append(p,M)}this.skip.textContent=ct("hud.skip"),this.root.append(s,this.banner,this.card,this.ult,this.fin,this.prompt,this.skip),t.cfg.mode==="training"&&this.root.append(j("div","hud-training",ct("training.hint"))),window.matchMedia("(pointer: coarse)").matches&&this.root.append(this.touch())}root=j("div","hud");bars=[];ghosts=[];meters=[];pips=[[],[]];combos=[];callouts=[];clock=j("div","hud-clock");banner=j("div","hud-banner");card=j("div","hud-card");ult=j("div","hud-ult");fin=j("div","hud-fin");prompt=j("div","hud-prompt");skip=j("div","hud-skip");ghostHp=[1,1];bannerLeft=0;comboLeft=[0,0];calloutLeft=[0,0];ultLeft=0;lastClock="";name(t){return typeof t=="string"&&t.length<8?ct(`fighters.${t}.name`):String(t??"")}announce(t,e,n=1.2){const s=e&&"name"in e?{...e,name:this.name(e.name)}:e;this.banner.textContent=ct(t,s),this.banner.className=`hud-banner show k-${t.split(".")[1]}`,this.banner.offsetWidth,this.banner.classList.add("in"),this.bannerLeft=n}introCard(t){if(this.card.className="hud-card",this.skip.classList.toggle("show",t!==null),t===null)return;const e=this.match.fighters[t].def.id;this.card.replaceChildren(j("div","hud-card-title",ct(`fighters.${e}.title`)),j("div","hud-card-name",ct(`fighters.${e}.name`)),j("div","hud-card-quote",`“${ct(`fighters.${e}.intro`)}”`)),this.card.offsetWidth,this.card.className=`hud-card show p${t+1}`}callout(t,e){const n=this.callouts[t];n.textContent=ct(`hud.${e}`),n.className=`hud-callout p${t+1} show k-${e}`,this.calloutLeft[t]=.9}combo(t,e,n){const s=this.combos[t];s.replaceChildren(j("b","",ct("hud.hits",{count:e})),j("span","",ct("hud.damage",{n:nn(n)}))),s.className=`hud-combo p${t+1}`,s.offsetWidth,s.className=`hud-combo p${t+1} show`,this.comboLeft[t]=1.6}ultimate(t){const e=this.match.fighters[t].def.id;this.ult.replaceChildren(j("span","",ct(`fighters.${e}.name`)),j("b","",ct(`fighters.${e}.ult`))),this.ult.className="hud-ult",this.ult.offsetWidth,this.ult.className=`hud-ult show p${t+1}`,this.ultLeft=1.3}finisherTitle(t){this.fin.replaceChildren(j("span","",ct("select.finisher")),j("b","",ct(`fighters.${t}.finisher`))),this.fin.classList.add("show"),this.root.classList.add("cinema")}end(t){this.root.classList.add("over"),this.onEnd(t)}update(t){const e=this.match;for(const a of[0,1]){const l=e.fighters[a],c=Math.max(0,l.hp/l.maxHp);this.bars[a].style.transform=`scaleX(${c})`,this.ghostHp[a]=Math.max(c,this.ghostHp[a]-t*(l.comboTaken>0?0:.45)),this.ghosts[a].style.transform=`scaleX(${this.ghostHp[a]})`,this.meters[a].firstElementChild.style.transform=`scaleX(${l.meter/100})`,this.meters[a].classList.toggle("full",l.meter>=100),this.bars[a].classList.toggle("low",c<.25),this.pips[a].forEach((h,u)=>h.classList.toggle("on",u<e.wins[a])),(this.comboLeft[a]-=t)<0&&this.combos[a].classList.remove("show"),(this.calloutLeft[a]-=t)<0&&this.callouts[a].classList.remove("show")}const n=e.cfg.timer>0?nn(Math.max(0,Math.ceil(e.clock))):"∞";n!==this.lastClock&&(this.clock.textContent=n,this.lastClock=n,this.clock.classList.toggle("low",e.cfg.timer>0&&e.clock<10)),(this.bannerLeft-=t)<0&&this.banner.classList.remove("show","in"),(this.ultLeft-=t)<0&&this.ult.classList.remove("show");const s=e.finishBy===0||e.finishBy===1&&e.cfg.p2Human,o=e.phase==="finishWindow"&&s;o!==this.prompt.classList.contains("show")&&(this.prompt.classList.toggle("show",o),o&&this.prompt.replaceChildren(j("kbd","",Sy),j("span","",ct("hud.finishPrompt"))));const r=e.phase==="intro"||e.phase==="finisher"||e.phase==="victory";this.root.classList.toggle("cinema",r)}touch(){const t=j("div","touch"),e=j("div","touch-stick"),n=j("div","touch-nub");e.append(n);const s=l=>{const c=e.getBoundingClientRect();let h=(l.clientX-(c.left+c.width/2))/(c.width/2),u=(l.clientY-(c.top+c.height/2))/(c.height/2);const f=Math.hypot(h,u);f>1&&(h/=f,u/=f),this.input.touch.x=h,this.input.touch.y=-u,n.style.transform=`translate(${h*34}px, ${u*34}px)`},o=()=>{this.input.touch.x=this.input.touch.y=0,n.style.transform=""};e.addEventListener("pointerdown",l=>{e.setPointerCapture(l.pointerId),s(l)}),e.addEventListener("pointermove",l=>{e.hasPointerCapture(l.pointerId)&&s(l)}),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o);const r=j("div","touch-pad");for(const l of["light","heavy","special","grab","dodge","ult"]){const c=j("button",`touch-btn a-${l}`,ct(`touch.${l}`));c.addEventListener("pointerdown",h=>{h.preventDefault(),this.input.press(0,l)}),r.append(c)}const a=j("button","touch-btn a-block",ct("touch.block"));a.addEventListener("pointerdown",l=>{l.preventDefault(),this.input.touch.block=!0});for(const l of["pointerup","pointercancel","pointerleave"])a.addEventListener(l,()=>{this.input.touch.block=!1});return r.append(a),t.append(e,r),t}}const _i=i=>ct(`fighters.${i}.name`),Ey=[["W A S D","moves.move"],["J","moves.light"],["K","moves.heavy"],["→ K","moves.fheavy"],["← K","moves.bheavy"],["L","moves.special"],["→ L","moves.fspecial"],["I","moves.grab"],["Shift","moves.block"],["Space","moves.dodge"],["U","moves.ult"],["U / L","moves.finisher"]],Ty=["↑ ← ↓ →","1 · ,","2 · .","→ 2","← 2","3 · /","→ 3","4 · M","5 · Shift","0 · N","6 · '","6 / 3"];class Ay{constructor(t,e){this.game=e,t.append(this.hudHost,this.screen,this.overlay,this.fade),e.hooks=this,e.input.onMenu(n=>this.nav(n)),Zc(()=>{this.game.match||this.current()})}screen=j("div","screen");overlay=j("div","overlay");hudHost=j("div","hud-host");fade=j("div","fade");hud=null;current=()=>{};unsubSwitcher=null;sfx(t){this.game.audio.sfx(t)}show(t,e=""){this.current=()=>this.show(t,e),this.unsubSwitcher?.(),this.unsubSwitcher=null,this.screen.className=`screen show ${e}`,this.screen.replaceChildren(...t()),requestAnimationFrame(()=>(this.screen.querySelector("[data-nav].first")??this.screen.querySelector("[data-nav]:not(:disabled)"))?.focus())}through(t){this.fade.classList.add("on"),window.setTimeout(()=>{t(),window.setTimeout(()=>this.fade.classList.remove("on"),120)},260)}btn(t,e,n="",s){const o=j("button",`btn ${n}`);return o.dataset.nav="",o.append(j("span","btn-label",t)),s&&o.append(j("span","btn-sub",s)),o.addEventListener("click",()=>{this.sfx(n.includes("back")?"uiBack":"uiSelect"),e()}),o.addEventListener("focus",()=>this.sfx("uiMove")),o.addEventListener("pointerenter",()=>{document.activeElement!==o&&o.focus()}),o}back(t){const e=this.btn(ct("select.back"),t,"ghost back");return e.dataset.back="",e}nav(t){const e=this.game.match;if(t==="pause"&&e&&(e.phase==="fight"||e.phase==="ready"||e.phase==="finishWindow"||e.paused)){this.togglePause();return}if(e&&!e.paused&&e.phase!=="done")return;const n=this.overlay.classList.contains("show")?this.overlay:this.screen,s=[...n.querySelectorAll("[data-nav]:not(:disabled)")];if(!s.length)return;const o=document.activeElement;if(t==="back"||t==="pause"){n.querySelector("[data-back]")?.click();return}if(t==="ok"){o&&s.includes(o)&&o.click();return}if(!o||!s.includes(o)){s[0].focus();return}if(o.tagName==="INPUT"&&(t==="left"||t==="right"))return;const r=o.getBoundingClientRect(),a=r.left+r.width/2,l=r.top+r.height/2;let c=null,h=1/0;for(const u of s){if(u===o)continue;const f=u.getBoundingClientRect(),d=f.left+f.width/2-a,g=f.top+f.height/2-l,v=t==="left"?-d:t==="right"?d:t==="up"?-g:g,m=Math.abs(t==="left"||t==="right"?g:d);if(v<4)continue;const p=v+m*2.5;p<h&&(h=p,c=u)}c?.focus()}title(){this.show(()=>{const t=this.logo(),e=j("div","press",ct("title.press")),n=this.game.input.onAny(()=>{n(),this.game.audio.unlock(),this.game.audio.music("menu"),this.sfx("uiLock"),this.menu()});return[t,e,j("p","disclaimer",ct("title.disclaimer"))]},"title")}logo(){const t=j("div","logo");return t.append(j("span","logo-top","BRIMSTONE"),j("span","logo-bottom","CAUCUS"),j("span","logo-tag",ct("title.tagline"))),t}menu(){this.game.showcase.setMode("wide"),this.game.showcase.setFighter(null),this.show(()=>{const t=this.game.save,e=j("nav","menu-list"),n=this.btn(ct("menu.arcade"),()=>this.pick("arcade"),"big first",ct("menu.arcadeSub"));e.append(n,this.btn(ct("menu.vsai"),()=>this.pick("vsai"),"big",ct("menu.vsaiSub")),this.btn(ct("menu.versus"),()=>this.pick("versus"),"big",ct("menu.versusSub")),this.btn(ct("menu.training"),()=>this.pick("training"),"big",ct("menu.trainingSub")),this.btn(ct("menu.how"),()=>this.controls(()=>this.menu())),this.btn(ct("menu.settings"),()=>this.settings(()=>this.menu())));const s=j("div","menu-foot"),o=j("a","hub-link",ct("common:nav.arcadeShort"));return o.href="../../",o.setAttribute("aria-label",ct("common:nav.backToArcade")),s.append(o,j("span","",ct("menu.record",{wins:nn(t.wins),matches:nn(t.matches),finishers:nn(t.finishers)}))),[this.logo(),e,s]},"menu")}pick(t){const e=this.game;e.showcase.setMode("portrait"),e.audio.music("select"),this.fighterGrid("select.p1",n=>{if(t==="arcade"){e.startArcade(n,Math.min(e.save.difficulty,e.maxDifficulty)),this.ladder();return}this.fighterGrid(t==="versus"?"select.p2":"select.opponent",s=>{this.arenaGrid(o=>this.launch(e.quickConfig(t,n,s,o)),()=>this.pick(t),t==="vsai")},()=>this.pick(t))},()=>{e.audio.music("menu"),this.menu()})}fighterGrid(t,e,n){const s=this.game;this.show(()=>{const o=j("aside","info"),r=c=>{const h=s.unlocked(c),u=xr[c];if(s.showcase.setFighter(h?c:null),o.style.setProperty("--sig",`#${u.color.toString(16).padStart(6,"0")}`),!h){o.replaceChildren(j("div","info-title",ct("select.locked")),j("h2","info-name","???"),j("p","info-bio",ct("select.lockedHint")));return}const f=j("div","stats");for(const v of["power","speed","reach","guile"]){const m=j("div","stat"),p=j("div","stat-bar");for(let M=0;M<5;M++)p.append(j("i",M<u.stats[v]?"on":""));m.append(j("span","",ct(`select.${v}`)),p),f.append(m)}const d=j("dl","info-moves"),g=(v,m)=>{d.append(j("dt","",v),j("dd","",m))};g(ct("select.special"),`${ct(`fighters.${c}.sp1`)} · ${ct(`fighters.${c}.sp2`)}`),g(ct("select.ultimate"),ct(`fighters.${c}.ult`)),g(ct("select.finisher"),ct(`fighters.${c}.finisher`)),o.replaceChildren(j("div","info-title",ct(`fighters.${c}.title`)),j("h2","info-name",_i(c)),j("p","info-style",ct(`fighters.${c}.style`)),j("p","info-bio",ct(`fighters.${c}.bio`)),f,d)},a=j("div","grid");nd.forEach((c,h)=>{const u=s.unlocked(c),f=j("button",`tile ${u?"":"locked"} ${h===0?"first":""}`);f.dataset.nav="";const d=j("img");d.src=s.portraits[c],d.alt="",f.append(d,j("span","tile-name",u?_i(c):ct("select.locked"))),f.addEventListener("focus",()=>{this.sfx("uiMove"),r(c)}),f.addEventListener("pointerenter",()=>f.focus()),f.addEventListener("click",()=>{if(!u){this.sfx("uiBack");return}this.sfx("uiLock"),s.showcase.setFighter(c,"victory"),window.setTimeout(()=>e(c),420)}),a.append(f)});const l=j("div","select-left");return l.append(j("h1","screen-title",ct(t)),a,this.back(n)),[l,o]},"select")}arenaGrid(t,e,n){const s=this.game;s.showcase.setFighter(null),s.showcase.setMode("wide"),this.show(()=>{const o=j("div","arena-list");c_.forEach((a,l)=>{const c=this.btn(ct(`arenas.${a}.name`),()=>t(a),`big arena ${l===0?"first":""}`,ct(`arenas.${a}.blurb`));let h=0;c.addEventListener("focus",()=>{window.clearTimeout(h),h=window.setTimeout(()=>s.showcase.setArena(a),140)}),c.addEventListener("blur",()=>window.clearTimeout(h)),o.append(c)});const r=j("div","select-left");return r.append(j("h1","screen-title",ct("select.arena")),o),n&&r.append(this.difficultyRow()),r.append(this.back(e)),[r]},"select arenas")}difficultyRow(){const t=this.game,e=j("div","seg");e.append(j("span","seg-label",ct("select.difficulty")));for(const n of[0,1,2,3]){const s=this.btn(ct(`difficulty.${n}`),()=>{t.save.difficulty=n,t.persist(),t.arcade&&(t.arcade.level=n),e.querySelectorAll(".btn").forEach(o=>o.classList.remove("on")),s.classList.add("on")},`chip ${t.save.difficulty===n?"on":""}`);s.disabled=n>t.maxDifficulty,e.append(s)}return e}ladder(){const t=this.game,e=t.arcade;t.showcase.setMode("portrait"),this.show(()=>{const n=e.order[e.stage];t.showcase.setFighter(n);const s=j("ol","ladder");e.order.forEach((l,c)=>{const h=j("li",c<e.stage?"done":c===e.stage?"now":""),u=j("img");u.src=t.portraits[l],u.alt="",h.append(u,j("span","",c>e.stage&&l==="hollis"&&!t.save.cleared?"???":_i(l))),s.append(h)});const o=j("div","select-left");o.append(j("h1","screen-title",ct("arcade.title")),j("p","ladder-stage",ct("arcade.stage",{n:e.stage+1,total:e.order.length})),s,j("p","ladder-score",`${ct("results.score")}: ${nn(e.score)}`)),e.stage===0&&o.append(this.difficultyRow());const r=this.btn(ct("arcade.begin"),()=>this.launch(t.arcadeConfig()),"big first",ct("arcade.next",{name:_i(n)}));o.append(r,this.back(()=>{t.arcade=null,t.audio.music("menu"),this.menu()}));const a=j("aside","info");return a.append(j("div","info-title",ct(`fighters.${n}.title`)),j("h2","info-name",_i(n)),j("p","info-bio",`“${ct(`fighters.${n}.intro`)}”`),j("p","info-style",ct(`arenas.${t.arcadeConfig().arena}.name`))),[o,a]},"select")}launch(t){const e=this.game;this.sfx("uiLock"),this.show(()=>{const n=j("div","versus");for(const[s,o]of[t.p1,t.p2].entries()){const r=j("div",`versus-side p${s+1}`),a=j("img");a.src=e.portraits[o],a.alt="",r.append(a,j("div","versus-title",ct(`fighters.${o}.title`)),j("div","versus-name",_i(o))),n.append(r),s===0&&n.append(j("div","versus-vs",ct("hud.versus")))}return[n,j("div","versus-arena",ct(`arenas.${t.arena}.name`))]},"vs"),e.audio.sfx("stinger"),window.setTimeout(()=>this.through(()=>{this.screen.className="screen",this.screen.replaceChildren(),e.startMatch(t)}),1500)}matchStarted(t){this.hud=new wy(t,this.game.input,()=>{}),this.hudHost.replaceChildren(this.hud.root);const e=this.game.input.onAny(()=>{t.phase==="intro"&&t.phaseTick>20&&t.skip(),t.phase!=="intro"&&e()});return this.hud}matchEnded(t,e){window.setTimeout(()=>this.results(t,e),t.finisher?300:100)}frame(t){this.game.match&&this.hud&&this.hud.update(t)}closeMatch(t){this.through(()=>{this.overlay.className="overlay",this.hudHost.replaceChildren(),this.hud=null,this.game.toMenuScene(),t()})}results(t,e){const n=this.game,s=e.mode==="arcade"?n.arcade:null,o=t.winner===0,r=t.winner===0?e.p1:e.p2;let a=0;s&&o&&(a=yy(t,e.aiLevel),s.score+=a,s.stage++),this.show(()=>{const l=j("div","panel"),c=e.p2Human?ct("results.winner",{name:_i(r)}):ct(o?"results.win":"results.lose");l.append(j("h1",`panel-title ${o||e.p2Human?"win":"lose"}`,c),j("p","panel-quote",`“${ct(`fighters.${r}.win`)}”`));const h=j("table","stats-table"),u=(M,_,y)=>{const R=j("tr");R.append(j("td","",_),j("th","",M),j("td","",y)),h.append(R)},[f,d]=t.stats,g=(M,_)=>nn(_?M/_:0,{style:"percent",maximumFractionDigits:0}),v=j("tr");v.append(j("td","who",_i(e.p1)),j("th","",`${t.rounds[0]} – ${t.rounds[1]}`),j("td","who",_i(e.p2))),h.append(v),u(ct("results.damage"),nn(Math.round(f.damage)),nn(Math.round(d.damage))),u(ct("results.hits"),nn(f.hits),nn(d.hits)),u(ct("results.accuracy"),g(Math.min(f.hits,f.attempts),f.attempts),g(Math.min(d.hits,d.attempts),d.attempts)),u(ct("results.maxCombo"),nn(f.maxCombo),nn(d.maxCombo)),u(ct("results.parries"),nn(f.parries),nn(d.parries)),l.append(h);const m=j("div","badges");m.append(j("span","",`${ct("results.time")}: ${nn(Math.round(t.seconds))}″`)),t.perfect&&m.append(j("span","gold",ct("results.perfect"))),t.finisher&&m.append(j("span","gold",`${ct("results.finisher")}: ${ct(`fighters.${r}.finisher`)}`)),s&&o&&m.append(j("span","gold",`${ct("results.score")}: +${nn(a)}`)),l.append(m);const p=j("div","panel-actions");return s?o?p.append(this.btn(ct("results.next"),()=>this.closeMatch(()=>s.stage>=s.order.length?this.ending():(n.audio.music("select"),this.ladder())),"big first")):p.append(this.btn(ct("results.retry"),()=>{s.score=Math.max(0,s.score-500),this.through(()=>{this.screen.className="screen",n.startMatch(n.arcadeConfig())})},"big first")):p.append(this.btn(ct("results.rematch"),()=>this.through(()=>{this.screen.className="screen",n.restart()}),"big first"),this.btn(ct("results.select"),()=>this.closeMatch(()=>this.pick(e.mode)))),p.append(this.btn(ct("results.menu"),()=>this.closeMatch(()=>{n.arcade=null,this.menu()}),"ghost")),l.append(p),[l]},"results")}ending(){const t=this.game,e=t.arcade,n=!t.save.cleared,s=Math.max(t.save.best[e.player]??0,e.score);t.save.best[e.player]=s,t.save.cleared=!0,t.persist(),t.showcase.setMode("portrait"),t.showcase.setFighter(e.player,"victory"),t.showcase.setArena("chapel"),t.audio.music("victory");const o=e.score>38e3?4:e.score>3e4?3:e.score>22e3?2:e.score>14e3?1:0;this.show(()=>{const r=j("div","select-left ending");return r.append(j("h1","screen-title",ct("arcade.cleared")),j("h2","info-name",_i(e.player)),j("p","ending-text",ct(`fighters.${e.player}.ending`)),j("p","ladder-score",`${ct("arcade.total")}: ${nn(e.score)} · ${ct("arcade.best",{score:nn(s)})}`),j("p","ending-rank",`${ct("arcade.rank")}: ${ct(`ranks.${o}`)}`)),n&&r.append(j("p","unlock",ct("arcade.unlockHollis")),j("p","unlock",ct("arcade.unlockLandslide"))),r.append(this.btn(ct("results.menu"),()=>{t.arcade=null,t.toMenuScene(),this.menu()},"big first")),[r]},"select")}togglePause(t){const e=this.game.match;if(!e)return;const n=t??!e.paused;if(e.paused=n,this.overlay.className=n?"overlay show":"overlay",!n){this.overlay.replaceChildren();return}this.sfx("uiBack"),this.pauseSheet()}pauseSheet(){const t=this.game,e=t.match,n=j("div","panel sheet");n.append(j("h1","panel-title",ct("pause.title")));const s=this.btn(ct("pause.resume"),()=>this.togglePause(!1),"big");if(s.dataset.back="",n.append(s),e.cfg.mode==="training"){const o=j("div","seg");o.append(j("span","seg-label",ct("training.dummy")));for(const r of["stand","block","cpu"]){const a=this.btn(ct(`training.${r}`),()=>{e.dummy=r,o.querySelectorAll(".btn").forEach(l=>l.classList.remove("on")),a.classList.add("on")},`chip ${e.dummy===r?"on":""}`);o.append(a)}n.append(o)}n.append(this.btn(ct("pause.moves"),()=>{this.overlay.replaceChildren(this.movesSheet(()=>this.pauseSheet())),this.focusOverlay()}),this.btn(ct("menu.settings"),()=>{this.overlay.replaceChildren(this.settingsPanel(()=>this.pauseSheet())),this.focusOverlay()}),this.btn(ct("pause.restart"),()=>{this.togglePause(!1),this.through(()=>t.restart())}),this.btn(ct("pause.quit"),()=>{e.paused=!1,this.closeMatch(()=>{t.arcade=null,this.menu()})},"ghost")),this.overlay.replaceChildren(n),this.focusOverlay()}focusOverlay(){requestAnimationFrame(()=>this.overlay.querySelector("[data-nav]")?.focus())}movesSheet(t){const e=j("div","panel sheet wide"),n=this.game.match?.cfg.p2Human??!0;e.append(j("h1","panel-title",ct("moves.title")));const s=j("table","keys"),o=j("tr");return o.append(j("th","",ct("controls.p1")),j("th","",n?ct("controls.p2"):""),j("th")),s.append(o),Ey.forEach(([r,a],l)=>{const c=j("tr");c.append(this.kbd(r),n?this.kbd(Ty[l]):j("td"),j("td","",ct(a))),s.append(c)}),e.append(s,j("p","hint",`${ct("controls.pad")}: ${ct("controls.padHint")}`),j("p","hint",ct("controls.touchHint")),this.back(t)),e}kbd(t){const e=j("td");return t.split(" ").forEach(n=>e.append(n==="·"||n==="/"?j("span","sep",n):j("kbd","",n))),e}controls(t){this.show(()=>[this.movesSheet(t)],"center")}settings(t){this.show(()=>[this.settingsPanel(t)],"center")}settingsPanel(t){const e=this.game,n=e.save.settings,s=j("div","panel sheet");s.append(j("h1","panel-title",ct("settings.title")));for(const l of["master","music","sfx"]){const c=j("label","slider"),h=j("input");h.type="range",h.min="0",h.max="1",h.step="0.05",h.value=String(n[l]),h.dataset.nav="",h.addEventListener("input",()=>{n[l]=Number(h.value),e.applyVolumes(),e.persist(),l!=="music"&&this.sfx("uiMove")}),c.append(j("span","",ct(`settings.${l}`)),h),s.append(c)}const o=j("div","seg");o.append(j("span","seg-label",ct("settings.quality")));for(const l of["low","medium","high"]){const c=this.btn(ct(`settings.quality_${l}`),()=>{e.setQuality(l),o.querySelectorAll(".btn").forEach(h=>h.classList.remove("on")),c.classList.add("on")},`chip ${n.quality===l?"on":""}`);o.append(c)}const r=j("div","seg");r.append(j("span","seg-label",ct("settings.language")));const a=j("div","lang-host");return r.append(a),this.unsubSwitcher?.(),this.unsubSwitcher=Rd(a),s.append(o,r,this.back(t)),s}}async function Ry(){const i=document.getElementById("loading");try{await My(),xd("meta.title"),_d("description","meta.description");const t=new by(document.getElementById("scene"),up()),e=new Ay(document.getElementById("ui"),t);await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),t.boot(),e.title(),i.remove(),window.brimstone=t}catch(t){console.error(t),i.classList.add("failed");const e=ct("title.failed");i.textContent=e==="title.failed"?"WebGL 2":e}}Ry();
