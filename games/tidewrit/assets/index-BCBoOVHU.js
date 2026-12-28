(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Pf="modulepreload",Lf=function(i,e){return new URL(i,e).href},Pc={},ct=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){const r=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=Promise.allSettled(t.map(c=>{if(c=Lf(c,n),c in Pc)return;Pc[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let g=r.length-1;g>=0;g--){const x=r[g];if(x.href===c&&(!h||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":Pf,h||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((g,x)=>{f.addEventListener("load",g),f.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return e().catch(o)})},Si=Object.freeze([{code:"hy",native:"Հայերեն",english:"Armenian",dir:"ltr",primary:!0},{code:"ru",native:"Русский",english:"Russian",dir:"ltr",primary:!0},{code:"en",native:"English",english:"English",dir:"ltr",primary:!0},{code:"es",native:"Español",english:"Spanish",dir:"ltr"},{code:"fr",native:"Français",english:"French",dir:"ltr"},{code:"de",native:"Deutsch",english:"German",dir:"ltr"},{code:"pt",native:"Português",english:"Portuguese",dir:"ltr"},{code:"it",native:"Italiano",english:"Italian",dir:"ltr"},{code:"tr",native:"Türkçe",english:"Turkish",dir:"ltr"},{code:"zh-CN",native:"简体中文",english:"Chinese (Simplified)",dir:"ltr"},{code:"ja",native:"日本語",english:"Japanese",dir:"ltr"},{code:"ko",native:"한국어",english:"Korean",dir:"ltr"},{code:"ar",native:"العربية",english:"Arabic",dir:"rtl"},{code:"hi",native:"हिन्दी",english:"Hindi",dir:"ltr"},{code:"uk",native:"Українська",english:"Ukrainian",dir:"ltr"}]),Gn="en",Lc=Object.freeze(Si.map(i=>i.code)),Au="mw:lang";function ks(i){if(!i)return null;const e=String(i).trim(),t=Lc.find(s=>s.toLowerCase()===e.toLowerCase());if(t)return t;const n=e.toLowerCase().split(/[-_]/)[0];return n==="zh"?/tw|hk|mo|hant/i.test(e)?null:"zh-CN":Lc.find(s=>s.toLowerCase()===n)??null}function Df(i){return Si.find(e=>e.code===i)??Si.find(e=>e.code===Gn)}const If=new Set(["zero","one","two","few","many","other"]),jl=new Map,po=new Map,Ha=new Set,Ga=new Set;let bn=Gn,Kl="common",Dc=null;const mo=(i,e)=>`${i}|${e}`,Nf=i=>ks(i.split("/").pop().replace(/\.json$/,""));function Va(i,e){const t=new Map;for(const[n,s]of Object.entries(e)){const o=Nf(n);o&&t.set(o,s)}jl.set(i,t)}async function Ic(i,e){if(po.has(mo(i,e)))return;const t=jl.get(i)?.get(e);if(!t)return;const n=await t();po.set(mo(i,e),n.default??n)}const Ru=i=>Promise.all([...jl.keys()].flatMap(e=>[Ic(e,Gn),Ic(e,i)]));function Uf(){try{const e=ks(new URLSearchParams(location.search).get("lang"));if(e)return e}catch{}try{const e=ks(localStorage.getItem(Au));if(e)return e}catch{}const i=typeof navigator<"u"?[...navigator.languages??[],navigator.language]:[];for(const e of i){const t=ks(e);if(t)return t}return Gn}function Cu(i){if(typeof document>"u")return;const e=document.documentElement;e.lang=i,e.dir=Df(i).dir,e.dataset.lang=i}function Ff(i={}){for(const[t,n]of Object.entries(i.namespaces??{}))Va(t,n);i.defaultNamespace&&(Kl=i.defaultNamespace);const e=ks(i.lang)??Uf();return Dc=Ru(e).then(()=>{bn=e,Cu(e)}),Dc}const lo=()=>bn;async function Pu(i){const e=ks(i);if(e){await Ru(e),bn=e;try{localStorage.setItem(Au,e)}catch{}Cu(e);for(const t of[...Ha])try{t(e)}catch(n){console.error(n)}}}function hi(i){return Ha.add(i),()=>Ha.delete(i)}function Wa(i,e){if(!i)return;if(e in i)return i[e];let t=i;for(const n of e.split("."))if(t&&typeof t=="object"&&n in t)t=t[n];else return;return t}const Of=i=>!!i&&typeof i=="object"&&"other"in i&&Object.keys(i).every(e=>If.has(e)),Nc=new Map;function Bf(i,e){let t=Nc.get(i);return t||(t=new Intl.PluralRules(i),Nc.set(i,t)),t.select(e)}function Uc(i,e){return e?i.replace(/\{(\w+)\}/g,(t,n)=>{if(!(n in e))return t;const s=e[n];return typeof s=="number"?ko(s,Math.abs(s)>=1e4?{}:{useGrouping:!1}):String(s)}):i}function Fc(i,e,t){if(typeof e=="string")return Uc(e,t);if(Of(e)){const n=Number(t?.count??0),s=e[Bf(i,n)]??e.other;return Uc(s,t)}}function Oc(i,e){const t=`${e}:${i}`;Ga.has(t)||(Ga.add(t),e===Gn&&console.warn(`[i18n] missing key "${i}"`))}function Nn(i,e){const t=i.indexOf(":"),n=t>0?i.slice(0,t):Kl,s=t>0?i.slice(t+1):i,o=Fc(bn,Wa(po.get(mo(n,bn)),s),e);if(o!==void 0)return o;bn!==Gn&&Oc(`${n}:${s}`,bn);const r=Fc(Gn,Wa(po.get(mo(n,Gn)),s),e);return r!==void 0?r:(Oc(`${n}:${s}`,Gn),s)}function zf(i){return(e,t)=>Nn(e.includes(":")?e:`${i}:${e}`,t)}function Zl(i){const e=i.indexOf(":"),t=e>0?i.slice(0,e):Kl;return Wa(po.get(mo(t,Gn)),e>0?i.slice(e+1):i)!==void 0}const Bc=new Map;function ko(i,e={}){const t=`${bn}|${JSON.stringify(e)}`;let n=Bc.get(t);return n||(n=new Intl.NumberFormat(bn,e),Bc.set(t,n)),n.format(i)}const Hf=(i,e={dateStyle:"medium"})=>new Intl.DateTimeFormat(bn,e).format(i),Gf=(i,e="conjunction")=>new Intl.ListFormat(bn,{style:"long",type:e}).format(i);typeof window<"u"&&(window.__i18n={get lang(){return bn},missing:Ga,locales:Si,setLang:Pu,t:Nn});const qa=new WeakMap,Xa=new Set;let vr=null;const Jl=new Map;function Ql(i){let e=qa.get(i);return e||(e={},qa.set(i,e),Xa.add(new WeakRef(i))),e}function Hr(i,e){if(e.text&&(i.textContent=Nn(e.text.key,e.text.params)),e.html&&i instanceof Element&&(i.innerHTML=Nn(e.html.key,e.html.params)),e.attrs&&i instanceof Element)for(const[t,n]of e.attrs)i.setAttribute(t,Nn(n.key,n.params))}function At(i,e,t){const n=Ql(i);return n.text={key:e,params:t},n.html=void 0,Hr(i,n),i}function Vf(i,e,t){const n=Ql(i);return n.html={key:e,params:t},n.text=void 0,Hr(i,n),i}function Tr(i,e,t,n){const s=Ql(i);return(s.attrs??=new Map).set(e,{key:t,params:n}),Hr(i,s),i}function Wf(i,e){vr={key:i,params:e},document.title=Nn(i,e)}function qf(i,e,t){Jl.set(i,{key:e,params:t}),Lu(i)}function Lu(i){const e=Jl.get(i);if(!e)return;const t=document.querySelector(`meta[name="${i}"], meta[property="${i}"]`);t&&(t.content=Nn(e.key,e.params))}function Xf(i){const e=i.getAttribute("data-i18n-params");if(e)try{return JSON.parse(e)}catch{return}}function $f(i=document){const e=i instanceof Element?[i,...i.querySelectorAll("*")]:[...i.querySelectorAll("*")];for(const t of e){const n=t.getAttribute("data-i18n"),s=t.getAttribute("data-i18n-html"),o=t.getAttribute("data-i18n-attr");if(!n&&!s&&!o)continue;const r=Xf(t);if(n&&At(t,n,r),s&&Vf(t,s,r),o)for(const a of o.split(";")){const l=a.indexOf(":");l>0&&Tr(t,a.slice(0,l).trim(),a.slice(l+1).trim(),r)}}}function Yf(){for(const i of[...Xa]){const e=i.deref(),t=e&&qa.get(e);if(!e||!t){Xa.delete(i);continue}Hr(e,t)}vr&&(document.title=Nn(vr.key,vr.params));for(const i of Jl.keys())Lu(i)}typeof window<"u"&&hi(Yf);const os=(i,e,t,n=-90)=>{const s=[];for(let o=0;o<10;o++){const r=(n+o*36)*Math.PI/180,a=o%2?t*.4:t;s.push(`${(i+a*Math.cos(r)).toFixed(2)},${(e+a*Math.sin(r)).toFixed(2)}`)}return`<polygon points="${s.join(" ")}"/>`},No=(i,e,t)=>`<rect width="30" height="20" fill="${i}"/><rect y="6.67" width="30" height="6.67" fill="${e}"/><rect y="13.33" width="30" height="6.67" fill="${t}"/>`,zc=(i,e,t)=>`<rect width="30" height="20" fill="${e}"/><rect width="10" height="20" fill="${i}"/><rect x="20" width="10" height="20" fill="${t}"/>`,$a={hy:No("#D90012","#0033A0","#F2A800"),ru:No("#FFFFFF","#0039A6","#D52B1E"),en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>',es:'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',fr:zc("#002395","#FFFFFF","#ED2939"),de:No("#000000","#DD0000","#FFCE00"),pt:'<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>',it:zc("#009246","#FFFFFF","#CE2B37"),tr:`<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${os(17.6,10,2.4,180)}</g>`,"zh-CN":`<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${os(5,5,3)}${os(10,2,1,-60)}${os(12,4,1,-80)}${os(12,7,1,-100)}${os(10,9,1,-120)}</g>`,ja:'<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',ko:'<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>',ar:'<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>',hi:`${No("#FF9933","#FFFFFF","#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,uk:'<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>'};function Hc(i,{width:e=21,height:t=14,title:n=""}={}){const s=$a[i]??$a.en,o=n?`<title>${n}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${e}" height="${t}" role="img" aria-hidden="${n?"false":"true"}">${o}<clipPath id="f-${i}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${i})">${s}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`}Object.freeze(Object.keys($a));const jf=`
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
`,Kf='<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',Zf='<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let Gc=!1,Jf=0;function Qf(){if(Gc||typeof document>"u")return;Gc=!0;const i=document.createElement("style");i.id="lsw-style",i.textContent=jf,document.head.append(i)}function ep(i,e={}){Qf();const t=`lsw-${++Jf}`,n=document.createElement("div");n.className=`lsw${e.className?` ${e.className}`:""}`,n.dataset.variant=e.variant??"pill",n.dataset.placement=e.placement??"down",n.dataset.align=e.align??"end",n.setAttribute("translate","no");const s=document.createElement("button");s.type="button",s.className="lsw-btn",s.setAttribute("aria-haspopup","listbox"),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",`${t}-list`);const o=document.createElement("ul");o.className="lsw-list",o.id=`${t}-list`,o.setAttribute("role","listbox"),o.tabIndex=-1;const r=Si.map((S,M)=>{const N=document.createElement("li");return N.className="lsw-opt",N.id=`${t}-${S.code}`,N.setAttribute("role","option"),N.setAttribute("lang",S.code),N.setAttribute("dir",S.dir),N.dataset.code=S.code,N.innerHTML=`${Hc(S.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${Zf}`,N.querySelector(".lsw-native").textContent=S.native,N.querySelector(".lsw-english").textContent=S.english,N.addEventListener("click",()=>g(S.code)),N.addEventListener("pointermove",()=>u(M,!1)),N}),a=Si.filter(S=>S.primary).length;r.forEach((S,M)=>{if(o.append(S),M===a-1){const N=document.createElement("li");N.className="lsw-sep",N.setAttribute("role","presentation"),o.append(N)}}),n.append(s,o),i.append(n);let l=!1,c=0;function h(){const S=lo(),M=Si.find(I=>I.code===S),N=e.variant==="compact"?`<span class="lsw-code">${S.split("-")[0]}</span>`:`<span class="lsw-name" lang="${S}"></span>`;s.innerHTML=`${Hc(S)}${N}${Kf}`,s.querySelector(".lsw-name")?.append(M.native),s.setAttribute("aria-label",`${Nn("common:language.label")}: ${M.native}`),s.title=Nn("common:language.change"),o.setAttribute("aria-label",Nn("common:language.label"));for(const I of r)I.setAttribute("aria-selected",String(I.dataset.code===S))}function u(S,M=!0){c=(S+r.length)%r.length,r.forEach((N,I)=>I===c?N.setAttribute("data-focus",""):N.removeAttribute("data-focus")),o.setAttribute("aria-activedescendant",r[c].id),M&&r[c].scrollIntoView({block:"nearest"})}function d(S,M=!0){l!==S&&(l=S,s.setAttribute("aria-expanded",String(l)),l?(n.setAttribute("data-open",""),u(Math.max(0,r.findIndex(N=>N.dataset.code===lo()))),o.focus({preventScroll:!0}),document.addEventListener("pointerdown",f,!0)):(n.removeAttribute("data-open"),document.removeEventListener("pointerdown",f,!0),M&&s.focus({preventScroll:!0})))}function f(S){n.contains(S.target)||d(!1,!1)}function g(S){d(!1),S!==lo()&&Pu(S)}const x=S=>S.stopPropagation();n.addEventListener("keyup",x),s.addEventListener("click",()=>d(!l)),s.addEventListener("keydown",S=>{S.stopPropagation(),(S.key==="ArrowDown"||S.key==="ArrowUp")&&(S.preventDefault(),d(!0))});let p="",m=0;o.addEventListener("keydown",S=>{switch(S.stopPropagation(),S.key){case"ArrowDown":S.preventDefault(),u(c+1);break;case"ArrowUp":S.preventDefault(),u(c-1);break;case"Home":S.preventDefault(),u(0);break;case"End":S.preventDefault(),u(r.length-1);break;case"Enter":case" ":S.preventDefault(),g(r[c].dataset.code);break;case"Escape":S.preventDefault(),d(!1);break;case"Tab":d(!1,!1);break;default:if(S.key.length===1&&!S.ctrlKey&&!S.metaKey&&!S.altKey){const M=performance.now();p=M-m>700?S.key.toLowerCase():p+S.key.toLowerCase(),m=M;const N=Si.findIndex(I=>I.native.toLowerCase().startsWith(p)||I.english.toLowerCase().startsWith(p)||I.code.toLowerCase().startsWith(p));N>=0&&u(N)}}}),h();const A=hi(h);return()=>{A(),document.removeEventListener("pointerdown",f,!0),n.remove()}}const tp=`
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
`;if(typeof document<"u"&&!document.getElementById("i18n-typography")){const i=document.createElement("style");i.id="i18n-typography",i.textContent=tp,document.head.prepend(i)}function Er(i){const e=typeof document<"u"?getComputedStyle(document.documentElement).getPropertyValue("--i18n-fallback").trim():"";return e?`${i}, ${e}`:i}const np=Object.assign({"../locales/common/ar.json":()=>ct(()=>import("./ar-zUXRTJsN.js"),[],import.meta.url),"../locales/common/de.json":()=>ct(()=>import("./de-BeP7f2kb.js"),[],import.meta.url),"../locales/common/en.json":()=>ct(()=>import("./en-BOwkj4Z-.js"),[],import.meta.url),"../locales/common/es.json":()=>ct(()=>import("./es-xAeaPNVF.js"),[],import.meta.url),"../locales/common/fr.json":()=>ct(()=>import("./fr-BA7svgP9.js"),[],import.meta.url),"../locales/common/hi.json":()=>ct(()=>import("./hi-CF1glos2.js"),[],import.meta.url),"../locales/common/hy.json":()=>ct(()=>import("./hy-Sk03C4kV.js"),[],import.meta.url),"../locales/common/it.json":()=>ct(()=>import("./it-BEHj9Pnh.js"),[],import.meta.url),"../locales/common/ja.json":()=>ct(()=>import("./ja-DZo6TSuj.js"),[],import.meta.url),"../locales/common/ko.json":()=>ct(()=>import("./ko-B4g5RuwU.js"),[],import.meta.url),"../locales/common/pt.json":()=>ct(()=>import("./pt-RqQvNGyl.js"),[],import.meta.url),"../locales/common/ru.json":()=>ct(()=>import("./ru-B5TwxW41.js"),[],import.meta.url),"../locales/common/tr.json":()=>ct(()=>import("./tr-CpcU-Yt3.js"),[],import.meta.url),"../locales/common/uk.json":()=>ct(()=>import("./uk-Cbae7HG-.js"),[],import.meta.url),"../locales/common/zh-CN.json":()=>ct(()=>import("./zh-CN-CSItBRcm.js"),[],import.meta.url)});async function ip(i){Va("common",np);for(const[t,n]of Object.entries(i.extra??{}))Va(t,n);await Ff({namespaces:{[i.ns]:i.files},defaultNamespace:i.ns}),$f(document);const e=document.getElementById("arcade-back");e&&(At(e,"common:nav.arcadeShort"),Tr(e,"aria-label","common:nav.backToArcade"))}function Ye(i,e,t){const n=i.ctx,s=n.createOscillator(),o=n.createGain(),r=[o];s.type=t.type??"sine",s.frequency.setValueAtTime(t.f0,t.t),t.f1&&t.f1!==t.f0&&s.frequency.exponentialRampToValueAtTime(t.f1,t.t+t.dur),t.detune&&(s.detune.value=t.detune);const a=t.attack??.004;o.gain.setValueAtTime(0,t.t),o.gain.linearRampToValueAtTime(t.peak,t.t+a),t.sustain?(o.gain.setValueAtTime(t.peak,t.t+Math.max(a,t.dur*.55)),o.gain.linearRampToValueAtTime(0,t.t+t.dur)):o.gain.exponentialRampToValueAtTime(1e-4,t.t+t.dur);let l=s;if(t.lp){const c=n.createBiquadFilter();c.type="lowpass",c.frequency.value=t.lp,l.connect(c),l=c,r.push(c)}if(l.connect(o).connect(e.input),t.vib){const c=n.createOscillator(),h=n.createGain();c.frequency.value=t.vib[0],h.gain.value=t.vib[1],c.connect(h).connect(s.frequency),c.start(t.t),c.stop(t.t+t.dur+.05),r.push(h,c)}e.add(s,r),s.start(t.t),s.stop(t.t+t.dur+.05)}function dt(i,e,t){const n=i.ctx,s=n.createBufferSource();s.buffer=t.brown?i.brown:i.white;const o=n.createBiquadFilter();o.type=t.filter??"bandpass",o.Q.value=t.q??.8,o.frequency.setValueAtTime(t.f0,t.t),t.f1&&t.f1!==t.f0&&o.frequency.exponentialRampToValueAtTime(t.f1,t.t+t.dur);const r=n.createGain(),a=t.attack??.003;r.gain.setValueAtTime(0,t.t),r.gain.linearRampToValueAtTime(t.peak,t.t+a),r.gain.exponentialRampToValueAtTime(1e-4,t.t+t.dur),s.connect(o).connect(r).connect(e.input),e.add(s,[o,r]),s.loop=!0,s.start(t.t,Math.random()*s.buffer.duration),s.stop(t.t+t.dur+.03)}const yt=(i,e)=>i+Math.random()*(e-i),Bn=i=>Math.pow(2,yt(-i,i)/1200),Vc={sea:0,wind:0,rain:0,night:0,tideRate:0,indoor:0,crowd:0,underwater:!1,tension:0,skim:0};class sp{core;playSfx;target={...Vc};cur={...Vc};under=0;built=!1;seaLow;seaHiss;flood;wind;rain;night;crowdA;crowdB;hull;sailHum;sailOsc;gust=.5;gustTarget=.5;gustTimer=0;murmur=0;gullTimer=8;creakTimer=14;bubbleTimer=0;clock=0;constructor(e,t){this.core=e,this.playSfx=t}setEnv(e){this.target=e}bed(e,t,n,s,o){const r=this.core.ctx,a=this.core.noiseLoop(e),l=r.createBiquadFilter();l.type=t,l.frequency.value=n,l.Q.value=s;const c=r.createGain();if(c.gain.value=0,o){const h=r.createGain();h.gain.value=1-o[1]/2;const u=r.createOscillator(),d=r.createGain();u.frequency.value=o[0],d.gain.value=o[1]/2,u.connect(d).connect(h.gain),u.start(),a.connect(l).connect(h).connect(c)}else a.connect(l).connect(c);return c.connect(this.core.ambBus),{filter:l,gain:c}}build(){const e=this.core.ctx;this.seaLow=this.bed(!0,"lowpass",500,.5,[.085,.7]),this.seaHiss=this.bed(!1,"bandpass",3200,.6,[.13,.8]),this.flood=this.bed(!0,"lowpass",190,.7,[.06,.5]),this.wind=this.bed(!1,"bandpass",500,1.1),this.rain=this.bed(!1,"highpass",2400,.4,[.31,.25]),this.night=this.bed(!0,"bandpass",150,2.2,[.04,.6]),this.crowdA=this.bed(!0,"bandpass",380,1.3),this.crowdB=this.bed(!1,"bandpass",1150,1.6),this.hull=this.bed(!1,"bandpass",1700,.8,[.9,.3]),this.sailOsc=e.createOscillator(),this.sailOsc.type="sawtooth",this.sailOsc.frequency.value=70;const t=e.createBiquadFilter();t.type="lowpass",t.frequency.value=260,this.sailHum=e.createGain(),this.sailHum.gain.value=0,this.sailOsc.connect(t).connect(this.sailHum).connect(this.core.ambBus),this.sailOsc.start(),this.built=!0}update(e){const t=this.core;if(!t.ready)return;this.built||this.build();const n=t.now;this.clock+=e;const s=1-Math.exp(-e/.6),o=this.cur,r=this.target;o.sea+=(r.sea-o.sea)*s,o.wind+=(r.wind-o.wind)*s,o.rain+=(r.rain-o.rain)*s,o.night+=(r.night-o.night)*s,o.tideRate+=(r.tideRate-o.tideRate)*s,o.indoor+=(r.indoor-o.indoor)*s,o.crowd+=(r.crowd-o.crowd)*s,o.tension+=(r.tension-o.tension)*s,o.skim+=(r.skim-o.skim)*s,this.under+=((r.underwater?1:0)-this.under)*(1-Math.exp(-e/.12)),this.gustTimer-=e,this.gustTimer<=0&&(this.gustTimer=yt(1.5,5),this.gustTarget=yt(.25,1)),this.gust+=(this.gustTarget-this.gust)*(1-Math.exp(-e/1.2)),this.murmur=.7+.3*Math.sin(this.clock*1.7)*Math.sin(this.clock*.53+1.3);const a=(g,x)=>{g.setTargetAtTime(x,n,.08)},l=Math.max(0,-o.tideRate),c=Math.max(0,o.tideRate),h=1-o.night,u=1-o.indoor*.55;a(this.seaLow.gain.gain,o.sea*(.2+.22*o.wind+.1*c)*(1-.25*o.night)),a(this.seaLow.filter.frequency,320+700*o.wind+260*o.sea),a(this.seaHiss.gain.gain,o.sea*(.02+.05*o.wind+.085*l)),a(this.seaHiss.filter.frequency,2600+2600*l+800*o.wind),a(this.flood.gain.gain,o.sea*c*(.3+.2*o.wind)),a(this.flood.filter.frequency,150+140*c),a(this.wind.gain.gain,u*(.015+.2*o.wind*o.wind)*(.45+.55*this.gust)),a(this.wind.filter.frequency,280+620*o.wind*this.gust+120*this.gust),a(this.rain.gain.gain,o.rain*(.05+.13*o.rain)*(1-.4*o.indoor)),a(this.rain.filter.frequency,3200-1400*o.rain),a(this.night.gain.gain,o.night*.07*(1-.5*o.wind));const d=o.crowd*this.murmur*(1-.6*this.under);a(this.crowdA.gain.gain,d*.16),a(this.crowdB.gain.gain,d*.035),a(this.crowdA.filter.frequency,330+110*Math.sin(this.clock*2.3)),a(this.crowdB.filter.frequency,1050+320*Math.sin(this.clock*3.1+.7)),a(this.hull.gain.gain,o.skim*o.skim*.14),a(this.hull.filter.frequency,1100+1600*o.skim),a(this.sailHum.gain,o.skim*.05),a(this.sailOsc.frequency,62+52*o.skim+6*this.gust);const f=Math.exp(Math.log(18e3)+(Math.log(1100)-Math.log(18e3))*o.indoor);a(t.ambFilter.frequency,f*(1-this.under)+340*this.under),this.randomEvents(e,o,h)}randomEvents(e,t,n){const s=this.core,o=s.listener;if(this.under>.5){if(this.bubbleTimer-=e,this.bubbleTimer<=0){this.bubbleTimer=yt(.12,.7);const a=s.shot(s.ambBus,{gain:1});if(a){const l=yt(260,720);Ye(s,a,{f0:l,f1:l*yt(1.5,2.2),t:s.now+.01,dur:yt(.05,.12),peak:yt(.05,.14),attack:.008})}}return}const r=(a,l)=>{const c=Math.random()*Math.PI*2,h=yt(a,l);return{x:o.x+Math.cos(c)*h,z:o.z+Math.sin(c)*h}};this.gullTimer-=e,this.gullTimer<=0&&(this.gullTimer=yt(7,22)/Math.max(.25,n*(1-.6*t.rain)),n>.35&&t.sea>.25&&t.indoor<.5&&this.playSfx("gull",r(30,140),yt(.5,1)*t.sea)),this.creakTimer-=e,this.creakTimer<=0&&(this.creakTimer=yt(11,30)/(.6+t.wind),t.sea>.35&&t.indoor<.6&&(Math.random()<.55?this.playSfx("creak",r(12,50),.5+.5*t.wind):this.buoy(r(90,260))))}buoy(e){const t=this.core,n=t.shot(t.ambBus,{at:e,ref:40,maxDistance:1500,rolloff:.8});if(!n)return;const s=Math.random()<.5?1:2;for(let o=0;o<s;o++){const r=t.now+.02+o*yt(.9,1.5);for(const[a,l,c]of[[1,1,2.2],[2.41,.5,1.3],[3.9,.25,.7]])Ye(t,n,{f0:392*a,t:r,dur:c,peak:.07*l,attack:.003})}}}const op=24;class rp{input;pending=0;nodes;core;counted;constructor(e,t,n,s){this.core=e,this.input=t,this.nodes=n,this.counted=s,s&&e.voices++}add(e,t=[]){this.pending++,e.onended=()=>{e.disconnect();for(const n of t)n.disconnect();--this.pending===0&&this.dispose()}}dispose(){for(const e of this.nodes)e.disconnect();this.counted&&(this.core.voices=Math.max(0,this.core.voices-1))}}class ap{ctx=null;master;sfxBus;musicBus;ambBus;ambFilter;white;brown;voices=0;listener={x:0,y:0,z:0,yaw:0};volumes={master:.8,music:.6,sfx:.8};get ready(){return this.ctx!==null}get now(){return this.ctx?this.ctx.currentTime:0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&!this.suspended&&this.ctx.resume();return}let e;try{e=new AudioContext({latencyHint:"interactive"})}catch{return}this.ctx=e;const t=e.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=18,t.ratio.value=3.5,t.attack.value=.008,t.release.value=.28,t.connect(e.destination),this.master=e.createGain(),this.master.connect(t),this.sfxBus=e.createGain(),this.musicBus=e.createGain(),this.ambBus=e.createGain(),this.ambFilter=e.createBiquadFilter(),this.ambFilter.type="lowpass",this.ambFilter.frequency.value=18e3,this.ambFilter.Q.value=.4,this.sfxBus.connect(this.master),this.musicBus.connect(this.master),this.ambBus.connect(this.ambFilter).connect(this.master),this.white=this.makeNoise(2.5,!1),this.brown=this.makeNoise(4,!0),this.applyVolumes(0),e.resume()}suspended=!1;suspend(e){this.suspended=e,this.ctx&&(e&&this.ctx.state==="running"?this.ctx.suspend():!e&&this.ctx.state==="suspended"&&this.ctx.resume())}setVolumes(e,t,n){this.volumes={master:e,music:t,sfx:n},this.applyVolumes(.08)}applyVolumes(e){if(!this.ctx)return;const t=this.ctx.currentTime,n=this.volumes,s=(o,r)=>{e<=0?o.value=r:o.setTargetAtTime(r,t,e)};s(this.master.gain,n.master*n.master),s(this.musicBus.gain,n.music*n.music),s(this.sfxBus.gain,n.sfx*n.sfx),s(this.ambBus.gain,n.sfx*n.sfx*.9)}setListener(e,t,n,s){if(this.listener={x:e,y:t,z:n,yaw:s},!this.ctx)return;const o=this.ctx.listener,r=-Math.sin(s),a=-Math.cos(s);if(o.positionX){const l=this.ctx.currentTime;o.positionX.setTargetAtTime(e,l,.03),o.positionY.setTargetAtTime(t,l,.03),o.positionZ.setTargetAtTime(n,l,.03),o.forwardX.setTargetAtTime(r,l,.03),o.forwardY.value=0,o.forwardZ.setTargetAtTime(a,l,.03),o.upX.value=0,o.upY.value=1,o.upZ.value=0}else o.setPosition(e,t,n),o.setOrientation(r,0,a,0,1,0)}shot(e,t={}){const n=this.ctx;if(!n||n.state!=="running")return null;const s=t.counted??!0;if(s&&this.voices>=op)return null;const o=n.createGain();o.gain.value=t.gain??1;const r=[o];if(t.at){const a=n.createPanner();a.panningModel="equalpower",a.distanceModel="inverse",a.refDistance=t.ref??6,a.maxDistance=t.maxDistance??220,a.rolloffFactor=t.rolloff??1,a.positionX.value=t.at.x,a.positionY.value=this.listener.y,a.positionZ.value=t.at.z,o.connect(a).connect(e),r.push(a)}else o.connect(e);return new rp(this,o,r,s)}noiseLoop(e){const t=this.ctx.createBufferSource();return t.buffer=e?this.brown:this.white,t.loop=!0,t.start(0,Math.random()*t.buffer.duration),t}makeNoise(e,t){const n=this.ctx,s=Math.floor(n.sampleRate*e),o=n.createBuffer(1,s,n.sampleRate),r=o.getChannelData(0);let a=0;for(let c=0;c<s;c++){const h=Math.random()*2-1;t?(a=(a+.02*h)/1.02,r[c]=a*3.5):r[c]=h}const l=Math.min(2048,s>>2);for(let c=0;c<l;c++){const h=c/l;r[s-l+c]=r[s-l+c]*(1-h)+r[c]*h}return o}}const Wc=[0,2,3,5,7,9,10],lp=[0,1,3,5,7,8,10],cp=[0,2,4,5,7,9,10],hp=[0,2,4,5,7,9,11],qc={menu:{scale:Wc,roots:[0,3,5,4],shape:[0,2,4,8],bar:8,level:.9,padLevel:.05,padCutoff:900,density:.16,rest:.1,ostinato:!1,bowed:.2},explore:{scale:Wc,roots:[0,5,3,0,6,3],shape:[0,4,8],bar:10,level:.7,padLevel:.035,padCutoff:700,density:.1,rest:.4,ostinato:!1,bowed:.12},tense:{scale:lp,roots:[0,1,0,6],shape:[0,1,4],bar:6,level:.95,padLevel:.04,padCutoff:620,density:.12,rest:0,ostinato:!0,bowed:.55},reveal:{scale:cp,roots:[3,4,0,4],shape:[0,3,4,8],bar:7,level:1,padLevel:.055,padCutoff:1500,density:.26,rest:0,ostinato:!1,bowed:.3},ending:{scale:hp,roots:[0,3,4,0,5,3,4,0],shape:[0,2,4,7,9],bar:7,level:1,padLevel:.05,padCutoff:1300,density:.3,rest:0,ostinato:!1,bowed:.35}},Yr=73.416,up=.7;class dp{core;out=null;echo=null;mood="none";pending=null;switchAt=0;nextBar=0;barIndex=0;walk=7;tension=0;constructor(e){this.core=e}setTension(e){this.tension=e}setMood(e){e!==(this.pending??this.mood)&&(this.pending=e,this.core.ready&&this.beginSwitch())}beginSwitch(){const e=this.core.now,t=this.mood==="none"?.05:1.6;this.out&&(this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(0,e,t/3)),this.switchAt=e+t}build(){const e=this.core.ctx;this.out=e.createGain(),this.out.gain.value=0,this.out.connect(this.core.musicBus);const t=e.createDelay(1);t.delayTime.value=.43;const n=e.createGain();n.gain.value=.46;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=1900,this.echo=e.createGain(),this.echo.gain.value=.5,this.echo.connect(t),t.connect(s).connect(n).connect(t),s.connect(this.out),this.pending&&this.beginSwitch()}update(){const e=this.core;if(!e.ready||e.ctx.state!=="running")return;this.out||this.build();const t=e.now;if(this.pending!==null&&t>=this.switchAt&&(this.mood=this.pending,this.pending=null,this.barIndex=0,this.nextBar=t+.15,this.mood!=="none"&&(this.out.gain.cancelScheduledValues(t),this.out.gain.setTargetAtTime(qc[this.mood].level,t,.9))),!(this.mood==="none"||this.pending!==null))for(this.nextBar<t-.5&&(this.nextBar=t+.1);this.nextBar<t+up;){const n=qc[this.mood];this.scheduleBar(n,this.nextBar),this.nextBar+=n.bar,this.barIndex++}}freq(e,t,n){const s=(t%7+7)%7,o=n+Math.floor(t/7);return Yr*Math.pow(2,o+e.scale[s]/12)}voice(e){const t=this.core.shot(this.out,{counted:!1});return t&&e&&t.input.connect(this.echo),t}scheduleBar(e,t){const n=this.core,s=e.roots[this.barIndex%e.roots.length],o=e.ostinato?1:this.tension*.5,r=this.voice(!1);if(r&&(Ye(n,r,{f0:Yr,t,dur:e.bar+2.5,peak:.1,attack:2,sustain:!0}),Ye(n,r,{f0:Yr*1.5,t,dur:e.bar+2.5,peak:.03,attack:3,sustain:!0,detune:4})),Math.random()<e.rest)return;const a=this.voice(!0);if(a)for(const u of e.shape){const d=this.freq(e,s+u,1),f=e.bar+3;for(const g of[-6,7])Ye(n,a,{type:"triangle",f0:d,t:t+yt(0,.3),dur:f,peak:e.padLevel,attack:e.bar*.3,lp:e.padCutoff,detune:g,sustain:!0})}const l=16,c=e.bar/l,h=this.voice(!0);if(h)for(let u=0;u<l;u++){if(Math.random()>e.density)continue;this.walk+=[-2,-1,-1,1,1,2,4][Math.floor(Math.random()*7)],this.walk<3&&(this.walk+=4),this.walk>14&&(this.walk-=5),Math.random()<.4&&(this.walk=s+e.shape[Math.floor(Math.random()*e.shape.length)]+7);const d=this.freq(e,this.walk,1),f=t+u*c+yt(-.015,.015);Ye(n,h,{type:"triangle",f0:d,t:f,dur:2.4,peak:.075,attack:.006,lp:2600}),Ye(n,h,{f0:d*2,t:f,dur:.9,peak:.02,attack:.004})}if(Math.random()<e.bowed){const u=this.voice(!0);if(u){const d=o>.6&&Math.random()<.5?s+1:s+e.shape[e.shape.length-1],f=this.freq(e,d,2);Ye(n,u,{type:"sawtooth",f0:f,t:t+e.bar*.25,dur:e.bar*.7,peak:.022,attack:e.bar*.25,lp:1100,vib:[4.6,f*.004],sustain:!0})}}if(o>.35){const u=this.voice(!1);if(u)for(let f=0;f<8;f++){const g=t+f*e.bar/8,x=this.freq(e,f===7?s+1:s,0);Ye(n,u,{type:"triangle",f0:x,t:g,dur:.5,peak:.13*o*(f%2?.6:1),attack:.01,lp:420})}}}}function Xc(i,e,t,n=.09){const s=Bn(120);for(const[o,r,a]of[[2380,1,.28],[3650,.6,.2],[5120,.35,.13]])Ye(i,e,{f0:o*s,t,dur:a,peak:n*r,attack:.001});dt(i,e,{t,dur:.02,peak:n*.5,filter:"highpass",f0:5e3})}function $c(i,e,t,n=.07){dt(i,e,{t,dur:.11,peak:n,f0:2600,f1:4200,q:.9,attack:.03}),dt(i,e,{t:t+.09,dur:.14,peak:n*.7,f0:3800,f1:2200,q:.9,attack:.04})}const fp={ui_open:(i,e,t)=>{Ye(i,e,{f0:520,t,dur:.09,peak:.04}),Ye(i,e,{f0:780,t:t+.055,dur:.14,peak:.04})},ui_close:(i,e,t)=>{Ye(i,e,{f0:700,t,dur:.08,peak:.035}),Ye(i,e,{f0:470,t:t+.05,dur:.13,peak:.035})},ui_click:(i,e,t)=>{Ye(i,e,{f0:940,f1:700,t,dur:.035,peak:.045,attack:.001}),dt(i,e,{t,dur:.012,peak:.03,filter:"highpass",f0:3500})},ui_tab:(i,e,t)=>Ye(i,e,{type:"triangle",f0:330,f1:240,t,dur:.06,peak:.06,attack:.002}),ui_hover:(i,e,t)=>Ye(i,e,{f0:1400,t,dur:.03,peak:.014,attack:.002}),coin:(i,e,t)=>Xc(i,e,t),coins:(i,e,t)=>{for(let n=0;n<5;n++)Xc(i,e,t+n*yt(.045,.075),.07)},paper:(i,e,t)=>$c(i,e,t),stamp:(i,e,t)=>{Ye(i,e,{f0:120,f1:52,t,dur:.16,peak:.3,attack:.002}),dt(i,e,{t,dur:.05,peak:.12,filter:"lowpass",f0:1400})},deny:(i,e,t)=>{Ye(i,e,{type:"triangle",f0:196,t,dur:.13,peak:.1,lp:900}),Ye(i,e,{type:"triangle",f0:147,t:t+.12,dur:.22,peak:.1,lp:800})},rake:(i,e,t)=>{dt(i,e,{t,dur:.32,peak:.16,f0:800,f1:1900,q:1.4,attack:.05}),dt(i,e,{t:t+.05,dur:.26,peak:.07,filter:"highpass",f0:4200,attack:.04})},cut:(i,e,t)=>{dt(i,e,{t,dur:.08,peak:.16,filter:"highpass",f0:2600,attack:.001}),Ye(i,e,{f0:640,f1:210,t,dur:.07,peak:.05}),dt(i,e,{t:t+.07,dur:.16,peak:.05,f0:700,q:.7,attack:.02})},splash:(i,e,t)=>{dt(i,e,{t,dur:.5,peak:.26,filter:"lowpass",f0:2400,f1:320,attack:.008}),dt(i,e,{t:t+.03,dur:.3,peak:.08,filter:"highpass",f0:3800,attack:.02});for(let n=0;n<3;n++){const s=yt(380,900);Ye(i,e,{f0:s,f1:s*1.7,t:t+yt(.1,.45),dur:.06,peak:.035})}},pickup:(i,e,t)=>{Ye(i,e,{type:"triangle",f0:660,t,dur:.14,peak:.07}),Ye(i,e,{type:"triangle",f0:990,t:t+.07,dur:.22,peak:.07})},door:(i,e,t)=>{Ye(i,e,{type:"sawtooth",f0:310*Bn(100),f1:215,t,dur:.28,peak:.035,attack:.05,lp:1200,vib:[23,14],sustain:!0}),Ye(i,e,{f0:140,f1:85,t:t+.3,dur:.14,peak:.22,attack:.002}),dt(i,e,{t:t+.3,dur:.05,peak:.08,filter:"lowpass",f0:900})},lever:(i,e,t)=>{for(let n=0;n<3;n++)dt(i,e,{t:t+n*.07,dur:.025,peak:.1,f0:2400,q:3,attack:.001});Ye(i,e,{f0:190,f1:68,t:t+.24,dur:.3,peak:.3,attack:.002}),dt(i,e,{t:t+.24,dur:.18,peak:.16,f0:420,q:2}),Ye(i,e,{f0:1270,t:t+.24,dur:.5,peak:.03})},page:(i,e,t)=>{$c(i,e,t,.08),Ye(i,e,{f0:1320,t:t+.16,dur:.9,peak:.035,attack:.01}),Ye(i,e,{f0:1980,t:t+.16,dur:.6,peak:.015,attack:.01})},mission:(i,e,t)=>{[587.3,880,1174.7].forEach((n,s)=>{Ye(i,e,{type:"triangle",f0:n,t:t+s*.16,dur:1.4,peak:.07,attack:.012}),Ye(i,e,{f0:n*2,t:t+s*.16,dur:.7,peak:.02,attack:.012})})},gull:(i,e,t)=>{const n=2+Math.floor(Math.random()*3),s=yt(1250,1650);for(let o=0;o<n;o++){const r=t+o*yt(.26,.36),a=s*(1-o*.04);Ye(i,e,{type:"sawtooth",f0:a*1.3,f1:a*.8,t:r,dur:.24,peak:.05,attack:.03,lp:3200,vib:[31,60],sustain:!0})}},creak:(i,e,t)=>{const n=yt(70,110);Ye(i,e,{type:"sawtooth",f0:n*1.25,f1:n,t,dur:.8,peak:.06,attack:.15,lp:650,vib:[yt(9,15),9],sustain:!0}),Ye(i,e,{type:"sawtooth",f0:n*3.02,f1:n*2.7,t:t+.1,dur:.6,peak:.02,attack:.2,lp:1400,sustain:!0})},sail:(i,e,t)=>{dt(i,e,{t,dur:.34,peak:.24,filter:"lowpass",f0:620,f1:180,brown:!0,attack:.02});for(let n=1;n<4;n++)dt(i,e,{t:t+.12*n,dur:.09,peak:.07/n,filter:"lowpass",f0:900,attack:.01})},thunder:(i,e,t)=>{dt(i,e,{t,dur:.25,peak:.3,filter:"lowpass",f0:2600,f1:300,attack:.004}),dt(i,e,{t:t+.05,dur:3.6,peak:.55,filter:"lowpass",f0:170,f1:55,brown:!0,attack:.25}),dt(i,e,{t:t+yt(.8,1.4),dur:2.2,peak:.3,filter:"lowpass",f0:120,f1:50,brown:!0,attack:.4})},breath:(i,e,t)=>{dt(i,e,{t,dur:.5,peak:.12,f0:900,f1:1900,q:1.1,attack:.3}),dt(i,e,{t:t+.5,dur:.6,peak:.07,f0:1300,f1:600,q:1,attack:.08})}},pp={wood:(i,e,t)=>{const n=Bn(180);Ye(i,e,{f0:165*n,f1:96*n,t,dur:.09,peak:.16,attack:.002}),dt(i,e,{t,dur:.045,peak:.07,filter:"lowpass",f0:1100})},mud:(i,e,t)=>{dt(i,e,{t,dur:.14,peak:.13,filter:"lowpass",f0:520*Bn(250),f1:260,attack:.015}),Ye(i,e,{f0:240,f1:430*Bn(200),t:t+.07,dur:.05,peak:.03})},sand:(i,e,t)=>dt(i,e,{t,dur:.11,peak:.07,f0:2100*Bn(300),q:.6,attack:.012}),stone:(i,e,t)=>{dt(i,e,{t,dur:.04,peak:.1,f0:1900*Bn(250),q:1.6,attack:.001}),Ye(i,e,{f0:210*Bn(150),f1:150,t,dur:.05,peak:.06,attack:.001})},grass:(i,e,t)=>{dt(i,e,{t,dur:.1,peak:.05,f0:3600*Bn(300),q:.7,attack:.02}),dt(i,e,{t,dur:.06,peak:.04,filter:"lowpass",f0:500,attack:.008})},water:(i,e,t)=>{dt(i,e,{t,dur:.2,peak:.13,filter:"lowpass",f0:1700*Bn(250),f1:420,attack:.008});const n=yt(420,760);Ye(i,e,{f0:n,f1:n*1.6,t:t+yt(.04,.12),dur:.05,peak:.025})}};class mp{core;constructor(e){this.core=e}play(e,t,n=1){const s=e==="thunder"||e==="gull",o=this.core.shot(this.core.sfxBus,{at:t,gain:n,ref:s?30:6,maxDistance:s?1200:220});o&&fp[e](this.core,o,this.core.now+.005)}footstep(e){const t=this.core.shot(this.core.sfxBus,{gain:yt(.75,1)});t&&pp[e](this.core,t,this.core.now+.003)}bell(e,t,n){const s=this.core,o=s.shot(s.sfxBus,{at:{x:t,z:n},ref:45,maxDistance:3e3,rolloff:.7,counted:!1});if(!o)return;const r=98,a=[[.5,.5,9],[1,1,6.5],[1.19,.7,5],[1.5,.35,3.6],[2,.6,3],[2.66,.28,1.9],[3.01,.2,1.4],[4.17,.12,.9]],l=Math.max(1,Math.min(12,Math.round(e)));for(let c=0;c<l;c++){const h=s.now+.02+c*1.6;for(const[u,d,f]of a)Ye(s,o,{f0:r*u,t:h,dur:f,peak:.16*d,attack:.004,detune:yt(-4,4)});dt(s,o,{t:h,dur:.07,peak:.12,f0:1500,q:.8,attack:.001})}}}class gp{core=new ap;sfxPlayer=new mp(this.core);ambience=new sp(this.core,(e,t,n)=>this.sfx(e,t,n));score=new dp(this.core);unlock(){this.core.unlock()}suspend(e){this.core.suspend(e)}setVolumes(e,t,n){this.core.setVolumes(e,t,n)}setEnv(e){this.ambience.setEnv(e),this.score.setTension(e.tension)}setListener(e,t,n,s){this.core.setListener(e,t,n,s)}sfx(e,t,n=1){this.sfxPlayer.play(e,t,n)}footstep(e){this.sfxPlayer.footstep(e)}bell(e,t,n){this.sfxPlayer.bell(e,t,n)}music(e){this.score.setMood(e)}update(e){this.core.ready&&(this.ambience.update(e),this.score.update())}}function vp(){return new gp}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ec="170",xp=0,Yc=1,yp=2,Du=1,Iu=2,Qn=3,Pi=0,tn=1,vn=2,si=0,As=1,go=2,jc=3,Kc=4,wp=5,Xi=100,_p=101,bp=102,Mp=103,Sp=104,Tp=200,Ep=201,kp=202,Ap=203,Ya=204,ja=205,Rp=206,Cp=207,Pp=208,Lp=209,Dp=210,Ip=211,Np=212,Up=213,Fp=214,Ka=0,Za=1,Ja=2,Is=3,Qa=4,el=5,tl=6,nl=7,Nu=0,Op=1,Bp=2,ki=0,Uu=1,Fu=2,Ou=3,tc=4,zp=5,Bu=6,zu=7,Hu=300,Ns=301,Us=302,il=303,sl=304,Gr=306,kr=1e3,Ti=1001,ol=1002,xn=1003,Hp=1004,Uo=1005,Mn=1006,jr=1007,Yi=1008,li=1009,Gu=1010,Vu=1011,vo=1012,nc=1013,Zi=1014,Dn=1015,oi=1016,ic=1017,sc=1018,Fs=1020,Wu=35902,qu=1021,Xu=1022,In=1023,$u=1024,Yu=1025,Rs=1026,Os=1027,Vr=1028,oc=1029,ju=1030,rc=1031,ac=1033,xr=33776,yr=33777,wr=33778,_r=33779,rl=35840,al=35841,ll=35842,cl=35843,hl=36196,ul=37492,dl=37496,fl=37808,pl=37809,ml=37810,gl=37811,vl=37812,xl=37813,yl=37814,wl=37815,_l=37816,bl=37817,Ml=37818,Sl=37819,Tl=37820,El=37821,br=36492,kl=36494,Al=36495,Ku=36283,Rl=36284,Cl=36285,Pl=36286,Gp=3200,Vp=3201,Zu=0,Wp=1,bi="",ln="srgb",Hs="srgb-linear",Wr="linear",ft="srgb",rs=7680,Zc=519,qp=512,Xp=513,$p=514,Ju=515,Yp=516,jp=517,Kp=518,Zp=519,Jc=35044,Qc="300 es",ni=2e3,Ar=2001;class Gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kr=Math.PI/180,Ll=180/Math.PI;function Ao(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function hn(i,e,t){return Math.max(e,Math.min(t,i))}function Jp(i,e){return(i%e+e)%e}function Zr(i,e,t){return(1-t)*i+t*e}function $s(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,n,s,o,r,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c)}set(e,t,n,s,o,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],A=s[1],S=s[4],M=s[7],N=s[2],I=s[5],_=s[8];return o[0]=r*x+a*A+l*N,o[3]=r*p+a*S+l*I,o[6]=r*m+a*M+l*_,o[1]=c*x+h*A+u*N,o[4]=c*p+h*S+u*I,o[7]=c*m+h*M+u*_,o[2]=d*x+f*A+g*N,o[5]=d*p+f*S+g*I,o[8]=d*m+f*M+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*r)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*o-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jr.makeScale(e,t)),this}rotate(e){return this.premultiply(Jr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Jr=new Xe;function Qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qp(){const i=Rr("canvas");return i.style.display="block",i}const eh={};function oo(i){i in eh||(eh[i]=!0,console.warn(i))}function em(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function tm(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function nm(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const tt={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ft&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ft&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Wr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const th=[.64,.33,.3,.6,.15,.06],nh=[.2126,.7152,.0722],ih=[.3127,.329],sh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[Hs]:{primaries:th,whitePoint:ih,transfer:Wr,toXYZ:sh,fromXYZ:oh,luminanceCoefficients:nh,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:th,whitePoint:ih,transfer:ft,toXYZ:sh,fromXYZ:oh,luminanceCoefficients:nh,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});let as;class im{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{as===void 0&&(as=Rr("canvas")),as.width=e.width,as.height=e.height;const n=as.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=as}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ri(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sm=0;class ed{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Ao(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Qr(s[r].image)):o.push(Qr(s[r]))}else o=Qr(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function Qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?im.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let om=0;class Jt extends Gs{constructor(e=Jt.DEFAULT_IMAGE,t=Jt.DEFAULT_MAPPING,n=Ti,s=Ti,o=Mn,r=Yi,a=In,l=li,c=Jt.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ao(),this.name="",this.source=new ed(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kr:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kr:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Hu;Jt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,s=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(f+1)/2,N=(m+1)/2,I=(h+d)/4,_=(u+x)/4,k=(g+p)/4;return S>M&&S>N?S<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(S),s=I/n,o=_/n):M>N?M<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),n=I/s,o=k/s):N<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),n=_/o,s=k/o),this.set(n,s,o,t),this}let A=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(p-g)/A,this.y=(u-x)/A,this.z=(d-h)/A,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rm extends Gs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Jt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ed(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends rm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class td extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class am extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ci{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*x,A=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const N=Math.sqrt(S),I=Math.atan2(N,m*A);p=Math.sin(p*I)/N,a=Math.sin(a*I)/N}const M=a*A;if(l=l*p+d*M,c=c*p+f*M,h=h*p+g*M,u=u*p+x*M,p===1-a){const N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(o/2),d=l(n/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*n),h=2*(a*t-o*s),u=2*(o*n-r*t);return this.x=t+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ea.copy(this).projectOnVector(e),this.sub(ea)}reflect(e){return this.sub(ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ea=new H,rh=new ci;class es{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,An):An.fromBufferAttribute(o,r),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),Oo.subVectors(this.max,Ys),ls.subVectors(e.a,Ys),cs.subVectors(e.b,Ys),hs.subVectors(e.c,Ys),fi.subVectors(cs,ls),pi.subVectors(hs,cs),Ii.subVectors(ls,hs);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ii.z,Ii.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ii.z,0,-Ii.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ii.y,Ii.x,0];return!ta(t,ls,cs,hs,Oo)||(t=[1,0,0,0,1,0,0,0,1],!ta(t,ls,cs,hs,Oo))?!1:(Bo.crossVectors(fi,pi),t=[Bo.x,Bo.y,Bo.z],ta(t,ls,cs,hs,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $n=[new H,new H,new H,new H,new H,new H,new H,new H],An=new H,Fo=new es,ls=new H,cs=new H,hs=new H,fi=new H,pi=new H,Ii=new H,Ys=new H,Oo=new H,Bo=new H,Ni=new H;function ta(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ni.fromArray(i,o);const a=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const lm=new es,js=new H,na=new H;class ts{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lm.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);const t=js.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(na)),this.expandByPoint(js.copy(e.center).sub(na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new H,ia=new H,zo=new H,mi=new H,sa=new H,Ho=new H,oa=new H;class lc{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ia.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(ia);const o=e.distanceTo(t)*.5,r=-this.direction.dot(zo),a=mi.dot(this.direction),l=-mi.dot(zo),c=mi.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=o*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ia).addScaledVector(zo,d),f}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,s,o){sa.subVectors(t,e),Ho.subVectors(n,e),oa.crossVectors(sa,Ho);let r=this.direction.dot(oa),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;mi.subVectors(this.origin,e);const l=a*this.direction.dot(Ho.crossVectors(mi,Ho));if(l<0)return null;const c=a*this.direction.dot(sa.cross(mi));if(c<0||l+c>r)return null;const h=-a*mi.dot(oa);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nt{constructor(e,t,n,s,o,r,a,l,c,h,u,d,f,g,x,p){nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c,h,u,d,f,g,x,p)}set(e,t,n,s,o,r,a,l,c,h,u,d,f,g,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/us.setFromMatrixColumn(e,0).length(),o=1/us.setFromMatrixColumn(e,1).length(),r=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){const d=r*h,f=r*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-r*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=r*h,t[9]=x-d*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){const d=r*l,f=r*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=r*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cm,e,hm)}lookAt(e,t,n){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),gi.crossVectors(n,dn),gi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),gi.crossVectors(n,dn)),gi.normalize(),Go.crossVectors(dn,gi),s[0]=gi.x,s[4]=Go.x,s[8]=dn.x,s[1]=gi.y,s[5]=Go.y,s[9]=dn.y,s[2]=gi.z,s[6]=Go.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],A=n[3],S=n[7],M=n[11],N=n[15],I=s[0],_=s[4],k=s[8],b=s[12],y=s[1],P=s[5],z=s[9],O=s[13],T=s[2],B=s[6],v=s[10],L=s[14],C=s[3],F=s[7],W=s[11],ie=s[15];return o[0]=r*I+a*y+l*T+c*C,o[4]=r*_+a*P+l*B+c*F,o[8]=r*k+a*z+l*v+c*W,o[12]=r*b+a*O+l*L+c*ie,o[1]=h*I+u*y+d*T+f*C,o[5]=h*_+u*P+d*B+f*F,o[9]=h*k+u*z+d*v+f*W,o[13]=h*b+u*O+d*L+f*ie,o[2]=g*I+x*y+p*T+m*C,o[6]=g*_+x*P+p*B+m*F,o[10]=g*k+x*z+p*v+m*W,o[14]=g*b+x*O+p*L+m*ie,o[3]=A*I+S*y+M*T+N*C,o[7]=A*_+S*P+M*B+N*F,o[11]=A*k+S*z+M*v+N*W,o[15]=A*b+S*O+M*L+N*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+o*l*u-s*c*u-o*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+o*r*d-s*r*f+s*c*h-o*l*h)+p*(+t*c*u-t*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*r*u-n*r*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],A=u*p*c-x*d*c+x*l*f-a*p*f-u*l*m+a*d*m,S=g*d*c-h*p*c-g*l*f+r*p*f+h*l*m-r*d*m,M=h*x*c-g*u*c+g*a*f-r*x*f-h*a*m+r*u*m,N=g*u*l-h*x*l-g*a*d+r*x*d+h*a*p-r*u*p,I=t*A+n*S+s*M+o*N;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const _=1/I;return e[0]=A*_,e[1]=(x*d*o-u*p*o-x*s*f+n*p*f+u*s*m-n*d*m)*_,e[2]=(a*p*o-x*l*o+x*s*c-n*p*c-a*s*m+n*l*m)*_,e[3]=(u*l*o-a*d*o-u*s*c+n*d*c+a*s*f-n*l*f)*_,e[4]=S*_,e[5]=(h*p*o-g*d*o+g*s*f-t*p*f-h*s*m+t*d*m)*_,e[6]=(g*l*o-r*p*o-g*s*c+t*p*c+r*s*m-t*l*m)*_,e[7]=(r*d*o-h*l*o+h*s*c-t*d*c-r*s*f+t*l*f)*_,e[8]=M*_,e[9]=(g*u*o-h*x*o-g*n*f+t*x*f+h*n*m-t*u*m)*_,e[10]=(r*x*o-g*a*o+g*n*c-t*x*c-r*n*m+t*a*m)*_,e[11]=(h*a*o-r*u*o-h*n*c+t*u*c+r*n*f-t*a*f)*_,e[12]=N*_,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*p+t*u*p)*_,e[14]=(g*a*s-r*x*s-g*n*l+t*x*l+r*n*p-t*a*p)*_,e[15]=(r*u*s-h*a*s+h*n*l-t*u*l-r*n*d+t*a*d)*_,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,g=o*u,x=r*h,p=r*u,m=a*u,A=l*c,S=l*h,M=l*u,N=n.x,I=n.y,_=n.z;return s[0]=(1-(x+m))*N,s[1]=(f+M)*N,s[2]=(g-S)*N,s[3]=0,s[4]=(f-M)*I,s[5]=(1-(d+m))*I,s[6]=(p+A)*I,s[7]=0,s[8]=(g+S)*_,s[9]=(p-A)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=us.set(s[0],s[1],s[2]).length();const r=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);const c=1/o,h=1/r,u=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=ni){const l=this.elements,c=2*o/(t-e),h=2*o/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let f,g;if(a===ni)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Ar)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=ni){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(r-o),d=(t+e)*c,f=(n+s)*h;let g,x;if(a===ni)g=(r+o)*u,x=-2*u;else if(a===Ar)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const us=new H,Rn=new nt,cm=new H(0,0,0),hm=new H(1,1,1),gi=new H,Go=new H,dn=new H,ah=new nt,lh=new ci;class Tn{constructor(e=0,t=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(hn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-hn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lh.setFromEuler(this),this.setFromQuaternion(lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class nd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let um=0;const ch=new H,ds=new ci,jn=new nt,Vo=new H,Ks=new H,dm=new H,fm=new ci,hh=new H(1,0,0),uh=new H(0,1,0),dh=new H(0,0,1),fh={type:"added"},pm={type:"removed"},fs={type:"childadded",child:null},ra={type:"childremoved",child:null};class Ft extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new H,t=new Tn,n=new ci,s=new H(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new Xe}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(hh,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(dh,e)}translateOnAxis(e,t){return ch.copy(e).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hh,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Ks,Vo,this.up):jn.lookAt(Vo,Ks,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(jn),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fh),fs.child=e,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pm),ra.child=e,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fh),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ft.DEFAULT_UP=new H(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new H,Kn=new H,aa=new H,Zn=new H,ps=new H,ms=new H,ph=new H,la=new H,ca=new H,ha=new H,ua=new vt,da=new vt,fa=new vt;class Pn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Cn.subVectors(s,t),Kn.subVectors(n,t),aa.subVectors(e,t);const r=Cn.dot(Cn),a=Cn.dot(Kn),l=Cn.dot(aa),c=Kn.dot(Kn),h=Kn.dot(aa),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return o.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,o,r,a,l){return this.getBarycoord(e,t,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Zn.x),l.addScaledVector(r,Zn.y),l.addScaledVector(a,Zn.z),l)}static getInterpolatedAttribute(e,t,n,s,o,r){return ua.setScalar(0),da.setScalar(0),fa.setScalar(0),ua.fromBufferAttribute(e,t),da.fromBufferAttribute(e,n),fa.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ua,o.x),r.addScaledVector(da,o.y),r.addScaledVector(fa,o.z),r}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),Kn.subVectors(e,t),Cn.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Cn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return Pn.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let r,a;ps.subVectors(s,n),ms.subVectors(o,n),la.subVectors(e,n);const l=ps.dot(la),c=ms.dot(la);if(l<=0&&c<=0)return t.copy(n);ca.subVectors(e,s);const h=ps.dot(ca),u=ms.dot(ca);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(ps,r);ha.subVectors(e,o);const f=ps.dot(ha),g=ms.dot(ha);if(g>=0&&f<=g)return t.copy(o);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ms,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return ph.subVectors(o,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(ph,a);const m=1/(p+x+d);return r=x*m,a=d*m,t.copy(n).addScaledVector(ps,r).addScaledVector(ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function pa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Oe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Jp(e,1),t=hn(t,0,1),n=hn(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=pa(r,o,e+1/3),this.g=pa(r,o,e),this.b=pa(r,o,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=ln){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){const n=id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return tt.fromWorkingColorSpace(Yt.copy(this),e),Math.round(hn(Yt.r*255,0,255))*65536+Math.round(hn(Yt.g*255,0,255))*256+Math.round(hn(Yt.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Yt.copy(this),t);const n=Yt.r,s=Yt.g,o=Yt.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=ln){tt.fromWorkingColorSpace(Yt.copy(this),e);const t=Yt.r,n=Yt.g,s=Yt.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Wo);const n=Zr(vi.h,Wo.h,t),s=Zr(vi.s,Wo.s,t),o=Zr(vi.l,Wo.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new Oe;Oe.NAMES=id;let mm=0;class ns extends Gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Ao(),this.name="",this.blending=As,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ya,this.blendDst=ja,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ya&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xo extends ns{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Dt=new H,qo=new ze;class Qt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$s(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$s(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$s(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$s(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$s(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),s=on(s,this.array),o=on(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jc&&(e.usage=this.usage),e}}class sd extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class od extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let gm=0;const wn=new nt,ma=new Ft,gs=new H,fn=new es,Zs=new es,zt=new H;class Mt extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qu(e)?od:sd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Xe().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return ma.lookAt(e),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new je(n,3))}else{for(let n=0,s=t.count;n<s;n++){const o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];fn.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(fn.min,Zs.min),fn.expandByPoint(zt),zt.addVectors(fn.max,Zs.max),fn.expandByPoint(zt)):(fn.expandByPoint(Zs.min),fn.expandByPoint(Zs.max))}fn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)zt.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zt.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(e,c),zt.add(gs)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let k=0;k<n.count;k++)a[k]=new H,l[k]=new H;const c=new H,h=new H,u=new H,d=new ze,f=new ze,g=new ze,x=new H,p=new H;function m(k,b,y){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(o,k),f.fromBufferAttribute(o,b),g.fromBufferAttribute(o,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[k].add(x),a[b].add(x),a[y].add(x),l[k].add(p),l[b].add(p),l[y].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let k=0,b=A.length;k<b;++k){const y=A[k],P=y.start,z=y.count;for(let O=P,T=P+z;O<T;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new H,M=new H,N=new H,I=new H;function _(k){N.fromBufferAttribute(s,k),I.copy(N);const b=a[k];S.copy(b),S.sub(N.multiplyScalar(N.dot(b))).normalize(),M.crossVectors(I,b);const P=M.dot(l[k])<0?-1:1;r.setXYZW(k,S.x,S.y,S.z,P)}for(let k=0,b=A.length;k<b;++k){const y=A[k],P=y.start,z=y.count;for(let O=P,T=P+z;O<T;O+=3)_(e.getX(O+0)),_(e.getX(O+1)),_(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new H,o=new H,r=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mh=new nt,Ui=new lc,Xo=new ts,gh=new H,$o=new H,Yo=new H,jo=new H,ga=new H,Ko=new H,vh=new H,Zo=new H;class ot extends Ft{constructor(e=new Mt,t=new xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){Ko.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(ga.fromBufferAttribute(u,e),r?Ko.addScaledVector(ga,h):Ko.addScaledVector(ga.sub(t),h))}t.add(Ko)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(o),Ui.copy(e.ray).recast(e.near),!(Xo.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Xo,gh)===null||Ui.origin.distanceToSquared(gh)>(e.far-e.near)**2))&&(mh.copy(o).invert(),Ui.copy(e.ray).applyMatrix4(mh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],A=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=A,N=S;M<N;M+=3){const I=a.getX(M),_=a.getX(M+1),k=a.getX(M+2);s=Jo(this,m,e,n,c,h,u,I,_,k),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const A=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);s=Jo(this,r,e,n,c,h,u,A,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],A=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=A,N=S;M<N;M+=3){const I=M,_=M+1,k=M+2;s=Jo(this,m,e,n,c,h,u,I,_,k),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const A=p,S=p+1,M=p+2;s=Jo(this,r,e,n,c,h,u,A,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function vm(i,e,t,n,s,o,r,a){let l;if(e.side===tn?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,e.side===Pi,a),l===null)return null;Zo.copy(a),Zo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Zo);return c<t.near||c>t.far?null:{distance:c,point:Zo.clone(),object:i}}function Jo(i,e,t,n,s,o,r,a,l,c){i.getVertexPosition(a,$o),i.getVertexPosition(l,Yo),i.getVertexPosition(c,jo);const h=vm(i,e,t,n,$o,Yo,jo,vh);if(h){const u=new H;Pn.getBarycoord(vh,$o,Yo,jo,u),s&&(h.uv=Pn.getInterpolatedAttribute(s,a,l,c,u,new ze)),o&&(h.uv1=Pn.getInterpolatedAttribute(o,a,l,c,u,new ze)),r&&(h.normal=Pn.getInterpolatedAttribute(r,a,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new H,materialIndex:0};Pn.getNormal($o,Yo,jo,d.normal),h.face=d,h.barycoord=u}return h}class It extends Mt{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,o,0),g("z","y","x",1,-1,n,t,-e,r,o,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,o,4),g("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function g(x,p,m,A,S,M,N,I,_,k,b){const y=M/_,P=N/k,z=M/2,O=N/2,T=I/2,B=_+1,v=k+1;let L=0,C=0;const F=new H;for(let W=0;W<v;W++){const ie=W*P-O;for(let le=0;le<B;le++){const _e=le*y-z;F[x]=_e*A,F[p]=ie*S,F[m]=T,c.push(F.x,F.y,F.z),F[x]=0,F[p]=0,F[m]=I>0?1:-1,h.push(F.x,F.y,F.z),u.push(le/_),u.push(1-W/k),L+=1}}for(let W=0;W<k;W++)for(let ie=0;ie<_;ie++){const le=d+ie+B*W,_e=d+ie+B*(W+1),Y=d+(ie+1)+B*(W+1),ee=d+(ie+1)+B*W;l.push(le,_e,ee),l.push(_e,Y,ee),C+=6}a.addGroup(f,C,b),f+=C,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Bs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function en(i){const e={};for(let t=0;t<i.length;t++){const n=Bs(i[t]);for(const s in n)e[s]=n[s]}return e}function xm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const yo={clone:Bs,merge:en};var ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends ns{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ad extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new H,xh=new ze,yh=new ze;class gn extends ad{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ll*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,xh,yh),t.subVectors(yh,xh)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const vs=-90,xs=1;class _m extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn(vs,xs,e,t);s.layers=this.layers,this.add(s);const o=new gn(vs,xs,e,t);o.layers=this.layers,this.add(o);const r=new gn(vs,xs,e,t);r.layers=this.layers,this.add(r);const a=new gn(vs,xs,e,t);a.layers=this.layers,this.add(a);const l=new gn(vs,xs,e,t);l.layers=this.layers,this.add(l);const c=new gn(vs,xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,l]=t;for(const c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ld extends Jt{constructor(e,t,n,s,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ns,super(e,t,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bm extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ld(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new It(5,5,5),o=new Wt({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:si});o.uniforms.tEquirect.value=t;const r=new ot(s,o),a=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Mn),new _m(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}}const va=new H,Mm=new H,Sm=new Xe;class Vi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=va.subVectors(n,t).cross(Mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Sm.getNormalMatrix(e),s=this.coplanarPoint(va).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fi=new ts,Qo=new H;class cc{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,o=new Vi,r=new Vi){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni){const n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],A=s[13],S=s[14],M=s[15];if(n[0].setComponents(l-o,d-c,p-f,M-m).normalize(),n[1].setComponents(l+o,d+c,p+f,M+m).normalize(),n[2].setComponents(l+r,d+h,p+g,M+A).normalize(),n[3].setComponents(l-r,d-h,p-g,M-A).normalize(),n[4].setComponents(l-a,d-u,p-x,M-S).normalize(),t===ni)n[5].setComponents(l+a,d+u,p+x,M+S).normalize();else if(t===Ar)n[5].setComponents(a,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Qo.x=s.normal.x>0?e.max.x:e.min.x,Qo.y=s.normal.y>0?e.max.y:e.min.y,Qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cd(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Tm(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class is extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const A=m*d-r;for(let S=0;S<c;S++){const M=S*u-o;g.push(M,-A,0),x.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<a;A++){const S=A+c*m,M=A+c*(m+1),N=A+1+c*(m+1),I=A+1+c*m;f.push(S,M,I),f.push(M,N,I)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.width,e.height,e.widthSegments,e.heightSegments)}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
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
}`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,S0=`struct PhysicalMaterial {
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
}`,T0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Dg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,$g=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Kg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,sv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Em,alphahash_pars_fragment:km,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Im,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Gm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Wm,color_fragment:qm,color_pars_fragment:Xm,color_pars_vertex:$m,color_vertex:Ym,common:jm,cube_uv_reflection_fragment:Km,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:Qm,emissivemap_fragment:e0,emissivemap_pars_fragment:t0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:o0,envmap_pars_fragment:r0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:x0,envmap_vertex:l0,fog_vertex:c0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:d0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:v0,lights_toon_fragment:y0,lights_toon_pars_fragment:w0,lights_phong_fragment:_0,lights_phong_pars_fragment:b0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:T0,lights_fragment_maps:E0,lights_fragment_end:k0,logdepthbuf_fragment:A0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:L0,map_pars_fragment:D0,map_particle_fragment:I0,map_particle_pars_fragment:N0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:F0,morphinstance_vertex:O0,morphcolor_vertex:B0,morphnormal_vertex:z0,morphtarget_pars_vertex:H0,morphtarget_vertex:G0,normal_fragment_begin:V0,normal_fragment_maps:W0,normal_pars_fragment:q0,normal_pars_vertex:X0,normal_vertex:$0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:J0,opaque_fragment:Q0,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:sg,roughnessmap_fragment:og,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:lg,shadowmap_vertex:cg,shadowmask_pars_fragment:hg,skinbase_vertex:ug,skinning_pars_vertex:dg,skinning_vertex:fg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:vg,tonemapping_pars_fragment:xg,transmission_fragment:yg,transmission_pars_fragment:wg,uv_pars_fragment:_g,uv_pars_vertex:bg,uv_vertex:Mg,worldpos_vertex:Sg,background_vert:Tg,background_frag:Eg,backgroundCube_vert:kg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Lg,distanceRGBA_vert:Dg,distanceRGBA_frag:Ig,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:Hg,meshlambert_frag:Gg,meshmatcap_vert:Vg,meshmatcap_frag:Wg,meshnormal_vert:qg,meshnormal_frag:Xg,meshphong_vert:$g,meshphong_frag:Yg,meshphysical_vert:jg,meshphysical_frag:Kg,meshtoon_vert:Zg,meshtoon_frag:Jg,points_vert:Qg,points_frag:ev,shadow_vert:tv,shadow_frag:nv,sprite_vert:iv,sprite_frag:sv},de={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Hn={basic:{uniforms:en([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:en([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Oe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:en([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:en([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:en([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Oe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:en([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:en([de.points,de.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:en([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:en([de.common,de.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:en([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:en([de.sprite,de.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:en([de.common,de.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:en([de.lights,de.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Hn.physical={uniforms:en([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const er={r:0,b:0,g:0},Oi=new Tn,ov=new nt;function rv(i,e,t,n,s,o,r){const a=new Oe(0);let l=o===!0?0:1,c,h,u=null,d=0,f=null;function g(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?t:e).get(S)),S}function x(A){let S=!1;const M=g(A);M===null?m(a,l):M&&M.isColor&&(m(M,1),S=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(A,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===Gr)?(h===void 0&&(h=new ot(new It(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Bs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,I,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Oi.copy(S.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(Oi)),h.material.toneMapped=tt.getTransfer(M.colorSpace)!==ft,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ot(new is(2,2),new Wt({name:"BackgroundMaterial",uniforms:Bs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=tt.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,S){A.getRGB(er,rd(i)),n.buffers.color.setClear(er.r,er.g,er.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(a,l)},render:x,addToRenderList:p}}function av(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(y,P,z,O,T){let B=!1;const v=u(O,z,P);o!==v&&(o=v,c(o.object)),B=f(y,O,z,T),B&&g(y,O,z,T),T!==null&&e.update(T,i.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,M(y,P,z,O),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,z){const O=z.wireframe===!0;let T=n[y.id];T===void 0&&(T={},n[y.id]=T);let B=T[P.id];B===void 0&&(B={},T[P.id]=B);let v=B[O];return v===void 0&&(v=d(l()),B[O]=v),v}function d(y){const P=[],z=[],O=[];for(let T=0;T<t;T++)P[T]=0,z[T]=0,O[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,P,z,O){const T=o.attributes,B=P.attributes;let v=0;const L=z.getAttributes();for(const C in L)if(L[C].location>=0){const W=T[C];let ie=B[C];if(ie===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),W===void 0||W.attribute!==ie||ie&&W.data!==ie.data)return!0;v++}return o.attributesNum!==v||o.index!==O}function g(y,P,z,O){const T={},B=P.attributes;let v=0;const L=z.getAttributes();for(const C in L)if(L[C].location>=0){let W=B[C];W===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(W=y.instanceColor));const ie={};ie.attribute=W,W&&W.data&&(ie.data=W.data),T[C]=ie,v++}o.attributes=T,o.attributesNum=v,o.index=O}function x(){const y=o.newAttributes;for(let P=0,z=y.length;P<z;P++)y[P]=0}function p(y){m(y,0)}function m(y,P){const z=o.newAttributes,O=o.enabledAttributes,T=o.attributeDivisors;z[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),T[y]!==P&&(i.vertexAttribDivisor(y,P),T[y]=P)}function A(){const y=o.newAttributes,P=o.enabledAttributes;for(let z=0,O=P.length;z<O;z++)P[z]!==y[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function S(y,P,z,O,T,B,v){v===!0?i.vertexAttribIPointer(y,P,z,T,B):i.vertexAttribPointer(y,P,z,O,T,B)}function M(y,P,z,O){x();const T=O.attributes,B=z.getAttributes(),v=P.defaultAttributeValues;for(const L in B){const C=B[L];if(C.location>=0){let F=T[L];if(F===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(F=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(F=y.instanceColor)),F!==void 0){const W=F.normalized,ie=F.itemSize,le=e.get(F);if(le===void 0)continue;const _e=le.buffer,Y=le.type,ee=le.bytesPerElement,oe=Y===i.INT||Y===i.UNSIGNED_INT||F.gpuType===nc;if(F.isInterleavedBufferAttribute){const re=F.data,be=re.stride,Re=F.offset;if(re.isInstancedInterleavedBuffer){for(let Ge=0;Ge<C.locationSize;Ge++)m(C.location+Ge,re.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ge=0;Ge<C.locationSize;Ge++)p(C.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Ge=0;Ge<C.locationSize;Ge++)S(C.location+Ge,ie/C.locationSize,Y,W,be*ee,(Re+ie/C.locationSize*Ge)*ee,oe)}else{if(F.isInstancedBufferAttribute){for(let re=0;re<C.locationSize;re++)m(C.location+re,F.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let re=0;re<C.locationSize;re++)p(C.location+re);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let re=0;re<C.locationSize;re++)S(C.location+re,ie/C.locationSize,Y,W,ie*ee,ie/C.locationSize*re*ee,oe)}}else if(v!==void 0){const W=v[L];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(C.location,W);break;case 3:i.vertexAttrib3fv(C.location,W);break;case 4:i.vertexAttrib4fv(C.location,W);break;default:i.vertexAttrib1fv(C.location,W)}}}}A()}function N(){k();for(const y in n){const P=n[y];for(const z in P){const O=P[z];for(const T in O)h(O[T].object),delete O[T];delete P[z]}delete n[y]}}function I(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const z in P){const O=P[z];for(const T in O)h(O[T].object),delete O[T];delete P[z]}delete n[y.id]}function _(y){for(const P in n){const z=n[P];if(z[y.id]===void 0)continue;const O=z[y.id];for(const T in O)h(O[T].object),delete O[T];delete z[y.id]}}function k(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:b,dispose:N,releaseStatesOfGeometry:I,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:A}}function lv(i,e,t){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function cv(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==In&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const k=_===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==li&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Dn&&!k)}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:A,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:N,maxSamples:I}}function hv(i){const e=this;let t=null,n=0,s=!1,o=!1;const r=new Vi,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||o&&!p)o?h(null):c();else{const A=o?0:n,S=A*4;let M=m.clippingState||null;l.value=M,M=h(g,d,S,f);for(let N=0;N!==S;++N)M[N]=t[N];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,M=f;S!==x;++S,M+=4)r.copy(u[S]).applyMatrix4(A,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function uv(i){let e=new WeakMap;function t(r,a){return a===il?r.mapping=Ns:a===sl&&(r.mapping=Us),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===il||a===sl)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new bm(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class hc extends ad{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ts=4,wh=[.125,.215,.35,.446,.526,.582],$i=20,xa=new hc,_h=new Oe;let ya=null,wa=0,_a=0,ba=!1;const Wi=(1+Math.sqrt(5))/2,ys=1/Wi,bh=[new H(-Wi,ys,0),new H(Wi,ys,0),new H(-ys,0,Wi),new H(ys,0,Wi),new H(0,Wi,-ys),new H(0,Wi,ys),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class Mh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ya=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ya,wa,_a),this._renderer.xr.enabled=ba,e.scissorTest=!1,tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ya=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:oi,format:In,colorSpace:Hs,depthBuffer:!1},s=Sh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dv(o)),this._blurMaterial=fv(o,e,t)}return s}_compileMaterial(e){const t=new ot(this._lodPlanes[0],e);this._renderer.compile(t,xa)}_sceneToCubeUV(e,t,n,s){const a=new gn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(_h),h.toneMapping=ki,h.autoClear=!1;const f=new xo({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new ot(new It,f);let x=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(_h),x=!0);for(let m=0;m<6;m++){const A=m%3;A===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):A===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const S=this._cubeSize;tr(s,A*S,m>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ns||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ot(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;tr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,xa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=bh[(s-o-1)%bh.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ot(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*$i-1),x=o/g,p=isFinite(o)?1+Math.floor(h*x):$i;p>$i&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${$i}`);const m=[];let A=0;for(let _=0;_<$i;++_){const k=_/x,b=Math.exp(-k*k/2);m.push(b),_===0?A+=b:_<p&&(A+=2*b)}for(let _=0;_<m.length;_++)m[_]=m[_]/A;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const M=this._sizeLods[s],N=3*M*(s>S-Ts?s-S+Ts:0),I=4*(this._cubeSize-M);tr(t,N,I,3*M,2*M),l.setRenderTarget(t),l.render(u,xa)}}function dv(i){const e=[],t=[],n=[];let s=i;const o=i-Ts+1+wh.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);t.push(a);let l=1/a;r>i-Ts?l=wh[r-i+Ts-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,A=new Float32Array(x*g*f),S=new Float32Array(p*g*f),M=new Float32Array(m*g*f);for(let I=0;I<f;I++){const _=I%3*2/3-1,k=I>2?0:-1,b=[_,k,0,_+2/3,k,0,_+2/3,k+1,0,_,k,0,_+2/3,k+1,0,_,k+1,0];A.set(b,x*g*I),S.set(d,p*g*I);const y=[I,I,I,I,I,I];M.set(y,m*g*I)}const N=new Mt;N.setAttribute("position",new Qt(A,x)),N.setAttribute("uv",new Qt(S,p)),N.setAttribute("faceIndex",new Qt(M,m)),e.push(N),s>Ts&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sh(i,e,t){const n=new Un(i,e,t);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function fv(i,e,t){const n=new Float32Array($i),s=new H(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Th(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Eh(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function uc(){return`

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
	`}function pv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===il||l===sl,h=l===Ns||l===Us;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Mh(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Mh(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function mv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gv(i,e,t,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(e.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const A=f.array;x=f.version;for(let S=0,M=A.length;S<M;S+=3){const N=A[S+0],I=A[S+1],_=A[S+2];d.push(N,I,I,_,_,N)}}else if(g!==void 0){const A=g.array;x=g.version;for(let S=0,M=A.length/3-1;S<M;S+=3){const N=S+0,I=S+1,_=S+2;d.push(N,I,I,_,_,N)}}else return;const p=new(Qu(d)?od:sd)(d,1);p.version=x;const m=o.get(u);m&&e.remove(m),o.set(u,p)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function vv(i,e,t){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,o,d*r),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*r,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,x){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,g);let m=0;for(let A=0;A<g;A++)m+=f[A]*x[A];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yv(i,e,t){const n=new WeakMap,s=new vt;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,N=1;M>e.maxTextureSize&&(N=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const I=new Float32Array(M*N*4*u),_=new td(I,M,N,u);_.type=Dn,_.needsUpdate=!0;const k=S*4;for(let y=0;y<u;y++){const P=p[y],z=m[y],O=A[y],T=M*N*4*y;for(let B=0;B<P.count;B++){const v=B*k;f===!0&&(s.fromBufferAttribute(P,B),I[T+v+0]=s.x,I[T+v+1]=s.y,I[T+v+2]=s.z,I[T+v+3]=0),g===!0&&(s.fromBufferAttribute(z,B),I[T+v+4]=s.x,I[T+v+5]=s.y,I[T+v+6]=s.z,I[T+v+7]=0),x===!0&&(s.fromBufferAttribute(O,B),I[T+v+8]=s.x,I[T+v+9]=s.y,I[T+v+10]=s.z,I[T+v+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new ze(M,N)},n.set(a,d),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function wv(i,e,t,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}class hd extends Jt{constructor(e,t,n,s,o,r,a,l,c,h=Rs){if(h!==Rs&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=Zi),n===void 0&&h===Os&&(n=Fs),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ud=new Jt,kh=new hd(1,1),dd=new td,fd=new am,pd=new ld,Ah=[],Rh=[],Ch=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function Vs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let o=Ah[s];if(o===void 0&&(o=new Float32Array(s),Ah[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qr(i,e){let t=Rh[e];t===void 0&&(t=new Int32Array(e),Rh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _v(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Mv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Sv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Tv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),Bt(t,n)}}function Ev(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),Bt(t,n)}}function kv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),Bt(t,n)}}function Av(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Pv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Lv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Iv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Nv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Uv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(kh.compareFunction=Ju,o=kh):o=ud,t.setTexture2D(e||o,s)}function Fv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fd,s)}function Ov(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pd,s)}function Bv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dd,s)}function zv(i){switch(i){case 5126:return _v;case 35664:return bv;case 35665:return Mv;case 35666:return Sv;case 35674:return Tv;case 35675:return Ev;case 35676:return kv;case 5124:case 35670:return Av;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return Dv;case 36295:return Iv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}function Hv(i,e){i.uniform1fv(this.addr,e)}function Gv(i,e){const t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function Vv(i,e){const t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function Wv(i,e){const t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function qv(i,e){const t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xv(i,e){const t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $v(i,e){const t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yv(i,e){i.uniform1iv(this.addr,e)}function jv(i,e){i.uniform2iv(this.addr,e)}function Kv(i,e){i.uniform3iv(this.addr,e)}function Zv(i,e){i.uniform4iv(this.addr,e)}function Jv(i,e){i.uniform1uiv(this.addr,e)}function Qv(i,e){i.uniform2uiv(this.addr,e)}function ex(i,e){i.uniform3uiv(this.addr,e)}function tx(i,e){i.uniform4uiv(this.addr,e)}function nx(i,e,t){const n=this.cache,s=e.length,o=qr(t,s);Ot(n,o)||(i.uniform1iv(this.addr,o),Bt(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||ud,o[r])}function ix(i,e,t){const n=this.cache,s=e.length,o=qr(t,s);Ot(n,o)||(i.uniform1iv(this.addr,o),Bt(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||fd,o[r])}function sx(i,e,t){const n=this.cache,s=e.length,o=qr(t,s);Ot(n,o)||(i.uniform1iv(this.addr,o),Bt(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||pd,o[r])}function ox(i,e,t){const n=this.cache,s=e.length,o=qr(t,s);Ot(n,o)||(i.uniform1iv(this.addr,o),Bt(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||dd,o[r])}function rx(i){switch(i){case 5126:return Hv;case 35664:return Gv;case 35665:return Vv;case 35666:return Wv;case 35674:return qv;case 35675:return Xv;case 35676:return $v;case 5124:case 35670:return Yv;case 35667:case 35671:return jv;case 35668:case 35672:return Kv;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return Qv;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return ox}}class ax{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zv(t.type)}}class lx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rx(t.type)}}class cx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],n)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function Dh(i,e){i.seq.push(e),i.map[e.id]=e}function hx(i,e,t){const n=i.name,s=n.length;for(Ma.lastIndex=0;;){const o=Ma.exec(n),r=Ma.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Dh(t,c===void 0?new ax(a,i,e):new lx(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new cx(a),Dh(t,u)),t=u}}}class Mr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);hx(o,r,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Ih(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ux=37297;let dx=0;function fx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const Nh=new Xe;function px(i){tt._getMatrix(Nh,tt.workingColorSpace,i);const e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Wr:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+fx(i.getShaderSource(e),r)}else return s}function mx(i,e){const t=px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gx(i,e){let t;switch(e){case Uu:t="Linear";break;case Fu:t="Reinhard";break;case Ou:t="Cineon";break;case tc:t="ACESFilmic";break;case Bu:t="AgX";break;case zu:t="Neutral";break;case zp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nr=new H;function vx(){tt.getLuminanceCoefficients(nr);const i=nr.x.toFixed(4),e=nr.y.toFixed(4),t=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function yx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(e,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function ro(i){return i!==""}function Fh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Oh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(_x,Mx)}const bx=new Map;function Mx(i,e){let t=$e[e];if(t===void 0){const n=bx.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dl(t)}const Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(Sx,Tx)}function Tx(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function zh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ex(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Du?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function kx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Us:e="ENVMAP_TYPE_CUBE";break;case Gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ax(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Us:e="ENVMAP_MODE_REFRACTION";break}return e}function Rx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nu:e="ENVMAP_BLENDING_MULTIPLY";break;case Op:e="ENVMAP_BLENDING_MIX";break;case Bp:e="ENVMAP_BLENDING_ADD";break}return e}function Cx(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Px(i,e,t,n){const s=i.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=Ex(t),c=kx(t),h=Ax(t),u=Rx(t),d=Cx(t),f=xx(t),g=yx(o),x=s.createProgram();let p,m,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(p=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?$e.tonemapping_pars_fragment:"",t.toneMapping!==ki?gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),r=Dl(r),r=Fh(r,t),r=Oh(r,t),a=Dl(a),a=Fh(a,t),a=Oh(a,t),r=Bh(r),a=Bh(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=A+p+r,M=A+m+a,N=Ih(s,s.VERTEX_SHADER,S),I=Ih(s,s.FRAGMENT_SHADER,M);s.attachShader(x,N),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(P){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(N).trim(),T=s.getShaderInfoLog(I).trim();let B=!0,v=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,N,I);else{const L=Uh(s,N,"vertex"),C=Uh(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+L+`
`+C)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||T==="")&&(v=!1);v&&(P.diagnostics={runnable:B,programLog:z,vertexShader:{log:O,prefix:p},fragmentShader:{log:T,prefix:m}})}s.deleteShader(N),s.deleteShader(I),k=new Mr(s,x),b=wx(s,x)}let k;this.getUniforms=function(){return k===void 0&&_(this),k};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,ux)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=I,this}let Lx=0;class Dx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ix(e),t.set(e,n)),n}}class Ix{constructor(e){this.id=Lx++,this.code=e,this.usedTimes=0}}function Nx(i,e,t,n,s,o,r){const a=new nd,l=new Dx,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,y,P,z,O){const T=z.fog,B=O.geometry,v=b.isMeshStandardMaterial?z.environment:null,L=(b.isMeshStandardMaterial?t:e).get(b.envMap||v),C=L&&L.mapping===Gr?L.image.height:null,F=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const W=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=W!==void 0?W.length:0;let le=0;B.morphAttributes.position!==void 0&&(le=1),B.morphAttributes.normal!==void 0&&(le=2),B.morphAttributes.color!==void 0&&(le=3);let _e,Y,ee,oe;if(F){const ut=Hn[F];_e=ut.vertexShader,Y=ut.fragmentShader}else _e=b.vertexShader,Y=b.fragmentShader,l.update(b),ee=l.getVertexShaderID(b),oe=l.getFragmentShaderID(b);const re=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Re=O.isInstancedMesh===!0,Ge=O.isBatchedMesh===!0,st=!!b.map,Ve=!!b.matcap,rt=!!L,q=!!b.aoMap,qt=!!b.lightMap,Ke=!!b.bumpMap,Ze=!!b.normalMap,De=!!b.displacementMap,pt=!!b.emissiveMap,Le=!!b.metalnessMap,U=!!b.roughnessMap,R=b.anisotropy>0,G=b.clearcoat>0,J=b.dispersion>0,te=b.iridescence>0,ne=b.sheen>0,we=b.transmission>0,he=R&&!!b.anisotropyMap,fe=G&&!!b.clearcoatMap,et=G&&!!b.clearcoatNormalMap,ae=G&&!!b.clearcoatRoughnessMap,ye=te&&!!b.iridescenceMap,Ce=te&&!!b.iridescenceThicknessMap,Fe=ne&&!!b.sheenColorMap,ve=ne&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,Be=!!b.specularColorMap,wt=!!b.specularIntensityMap,V=we&&!!b.transmissionMap,pe=we&&!!b.thicknessMap,Q=!!b.gradientMap,se=!!b.alphaMap,xe=b.alphaTest>0,me=!!b.alphaHash,We=!!b.extensions;let Pt=ki;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Pt=i.toneMapping);const Xt={shaderID:F,shaderType:b.type,shaderName:b.name,vertexShader:_e,fragmentShader:Y,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:oe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ge,batchingColor:Ge&&O._colorsTexture!==null,instancing:Re,instancingColor:Re&&O.instanceColor!==null,instancingMorph:Re&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Hs,alphaToCoverage:!!b.alphaToCoverage,map:st,matcap:Ve,envMap:rt,envMapMode:rt&&L.mapping,envMapCubeUVHeight:C,aoMap:q,lightMap:qt,bumpMap:Ke,normalMap:Ze,displacementMap:d&&De,emissiveMap:pt,normalMapObjectSpace:Ze&&b.normalMapType===Wp,normalMapTangentSpace:Ze&&b.normalMapType===Zu,metalnessMap:Le,roughnessMap:U,anisotropy:R,anisotropyMap:he,clearcoat:G,clearcoatMap:fe,clearcoatNormalMap:et,clearcoatRoughnessMap:ae,dispersion:J,iridescence:te,iridescenceMap:ye,iridescenceThicknessMap:Ce,sheen:ne,sheenColorMap:Fe,sheenRoughnessMap:ve,specularMap:Ie,specularColorMap:Be,specularIntensityMap:wt,transmission:we,transmissionMap:V,thicknessMap:pe,gradientMap:Q,opaque:b.transparent===!1&&b.blending===As&&b.alphaToCoverage===!1,alphaMap:se,alphaTest:xe,alphaHash:me,combine:b.combine,mapUv:st&&x(b.map.channel),aoMapUv:q&&x(b.aoMap.channel),lightMapUv:qt&&x(b.lightMap.channel),bumpMapUv:Ke&&x(b.bumpMap.channel),normalMapUv:Ze&&x(b.normalMap.channel),displacementMapUv:De&&x(b.displacementMap.channel),emissiveMapUv:pt&&x(b.emissiveMap.channel),metalnessMapUv:Le&&x(b.metalnessMap.channel),roughnessMapUv:U&&x(b.roughnessMap.channel),anisotropyMapUv:he&&x(b.anisotropyMap.channel),clearcoatMapUv:fe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:et&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(b.sheenRoughnessMap.channel),specularMapUv:Ie&&x(b.specularMap.channel),specularColorMapUv:Be&&x(b.specularColorMap.channel),specularIntensityMapUv:wt&&x(b.specularIntensityMap.channel),transmissionMapUv:V&&x(b.transmissionMap.channel),thicknessMapUv:pe&&x(b.thicknessMap.channel),alphaMapUv:se&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ze||R),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(st||se),fog:!!T,useFog:b.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:be,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:le,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:st&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===ft,decodeVideoTextureEmissive:pt&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===vn,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function m(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(A(y,b),S(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function A(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const y=g[b.type];let P;if(y){const z=Hn[y];P=yo.clone(z.uniforms)}else P=b.uniforms;return P}function N(b,y){let P;for(let z=0,O=h.length;z<O;z++){const T=h[z];if(T.cacheKey===y){P=T,++P.usedTimes;break}}return P===void 0&&(P=new Px(i,y,b,o),h.push(P)),P}function I(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function _(b){l.remove(b)}function k(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:N,releaseProgram:I,releaseShaderCache:_,programs:h,dispose:k}}function Ux(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function Fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gh(){const i=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(u,d,f,g,x,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Fx),n.length>1&&n.sort(d||Hh),s.length>1&&s.sort(d||Hh)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function Ox(){let i=new WeakMap;function e(n,s){const o=i.get(n);let r;return o===void 0?(r=new Gh,i.set(n,[r])):s>=o.length?(r=new Gh,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Oe};break;case"SpotLight":t={position:new H,direction:new H,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function zx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Hx=0;function Gx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vx(i){const e=new Bx,t=zx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,o=new nt,r=new nt;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,A=0,S=0,M=0,N=0,I=0,_=0;c.sort(Gx);for(let b=0,y=c.length;b<y;b++){const P=c[b],z=P.color,O=P.intensity,T=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*O,u+=z.g*O,d+=z.b*O;else if(P.isLightProbe){for(let v=0;v<9;v++)n.probe[v].addScaledVector(P.sh.coefficients[v],O);_++}else if(P.isDirectionalLight){const v=e.get(P);if(v.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const L=P.shadow,C=t.get(P);C.shadowIntensity=L.intensity,C.shadowBias=L.bias,C.shadowNormalBias=L.normalBias,C.shadowRadius=L.radius,C.shadowMapSize=L.mapSize,n.directionalShadow[f]=C,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=P.shadow.matrix,A++}n.directional[f]=v,f++}else if(P.isSpotLight){const v=e.get(P);v.position.setFromMatrixPosition(P.matrixWorld),v.color.copy(z).multiplyScalar(O),v.distance=T,v.coneCos=Math.cos(P.angle),v.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),v.decay=P.decay,n.spot[x]=v;const L=P.shadow;if(P.map&&(n.spotLightMap[N]=P.map,N++,L.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[x]=L.matrix,P.castShadow){const C=t.get(P);C.shadowIntensity=L.intensity,C.shadowBias=L.bias,C.shadowNormalBias=L.normalBias,C.shadowRadius=L.radius,C.shadowMapSize=L.mapSize,n.spotShadow[x]=C,n.spotShadowMap[x]=B,M++}x++}else if(P.isRectAreaLight){const v=e.get(P);v.color.copy(z).multiplyScalar(O),v.halfWidth.set(P.width*.5,0,0),v.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=v,p++}else if(P.isPointLight){const v=e.get(P);if(v.color.copy(P.color).multiplyScalar(P.intensity),v.distance=P.distance,v.decay=P.decay,P.castShadow){const L=P.shadow,C=t.get(P);C.shadowIntensity=L.intensity,C.shadowBias=L.bias,C.shadowNormalBias=L.normalBias,C.shadowRadius=L.radius,C.shadowMapSize=L.mapSize,C.shadowCameraNear=L.camera.near,C.shadowCameraFar=L.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=v,g++}else if(P.isHemisphereLight){const v=e.get(P);v.skyColor.copy(P.color).multiplyScalar(O),v.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[m]=v,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const k=n.hash;(k.directionalLength!==f||k.pointLength!==g||k.spotLength!==x||k.rectAreaLength!==p||k.hemiLength!==m||k.numDirectionalShadows!==A||k.numPointShadows!==S||k.numSpotShadows!==M||k.numSpotMaps!==N||k.numLightProbes!==_)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+N-I,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=_,k.directionalLength=f,k.pointLength=g,k.spotLength=x,k.rectAreaLength=p,k.hemiLength=m,k.numDirectionalShadows=A,k.numPointShadows=S,k.numSpotShadows=M,k.numSpotMaps=N,k.numLightProbes=_,n.version=Hx++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){const S=c[m];if(S.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(S.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),r.identity(),o.copy(S.matrixWorld),o.premultiply(p),r.extractRotation(o),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Vh(i){const e=new Vx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Wx(i){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new Vh(i),e.set(s,[a])):o>=r.length?(a=new Vh(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class qx extends ns{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xx extends ns{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;function jx(i,e,t){let n=new cc;const s=new ze,o=new ze,r=new vt,a=new qx({depthPacking:Vp}),l=new Xx,c={},h=t.maxTextureSize,u={[Pi]:tn,[tn]:Pi,[vn]:vn},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:$x,fragmentShader:Yx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Mt;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ot(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let m=this.type;this.render=function(I,_,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;const b=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(si),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=m!==Qn&&this.type===Qn,T=m===Qn&&this.type!==Qn;for(let B=0,v=I.length;B<v;B++){const L=I[B],C=L.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const F=C.getFrameExtents();if(s.multiply(F),o.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/F.x),s.x=o.x*F.x,C.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/F.y),s.y=o.y*F.y,C.mapSize.y=o.y)),C.map===null||O===!0||T===!0){const ie=this.type!==Qn?{minFilter:xn,magFilter:xn}:{};C.map!==null&&C.map.dispose(),C.map=new Un(s.x,s.y,ie),C.map.texture.name=L.name+".shadowMap",C.camera.updateProjectionMatrix()}i.setRenderTarget(C.map),i.clear();const W=C.getViewportCount();for(let ie=0;ie<W;ie++){const le=C.getViewport(ie);r.set(o.x*le.x,o.y*le.y,o.x*le.z,o.y*le.w),z.viewport(r),C.updateMatrices(L,ie),n=C.getFrustum(),M(_,k,C.camera,L,this.type)}C.isPointLightShadow!==!0&&this.type===Qn&&A(C,k),C.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,y,P)};function A(I,_){const k=e.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Un(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(_,null,k,d,x,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(_,null,k,f,x,null)}function S(I,_,k,b){let y=null;const P=k.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(P!==void 0)y=P;else if(y=k.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){const z=y.uuid,O=_.uuid;let T=c[z];T===void 0&&(T={},c[z]=T);let B=T[O];B===void 0&&(B=y.clone(),T[O]=B,_.addEventListener("dispose",N)),y=B}if(y.visible=_.visible,y.wireframe=_.wireframe,b===Qn?y.side=_.shadowSide!==null?_.shadowSide:_.side:y.side=_.shadowSide!==null?_.shadowSide:u[_.side],y.alphaMap=_.alphaMap,y.alphaTest=_.alphaTest,y.map=_.map,y.clipShadows=_.clipShadows,y.clippingPlanes=_.clippingPlanes,y.clipIntersection=_.clipIntersection,y.displacementMap=_.displacementMap,y.displacementScale=_.displacementScale,y.displacementBias=_.displacementBias,y.wireframeLinewidth=_.wireframeLinewidth,y.linewidth=_.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=i.properties.get(y);z.light=k}return y}function M(I,_,k,b,y){if(I.visible===!1)return;if(I.layers.test(_.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===Qn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,I.matrixWorld);const O=e.update(I),T=I.material;if(Array.isArray(T)){const B=O.groups;for(let v=0,L=B.length;v<L;v++){const C=B[v],F=T[C.materialIndex];if(F&&F.visible){const W=S(I,F,b,y);I.onBeforeShadow(i,I,_,k,O,W,C),i.renderBufferDirect(k,null,O,W,I,C),I.onAfterShadow(i,I,_,k,O,W,C)}}}else if(T.visible){const B=S(I,T,b,y);I.onBeforeShadow(i,I,_,k,O,B,null),i.renderBufferDirect(k,null,O,B,I,null),I.onAfterShadow(i,I,_,k,O,B,null)}}const z=I.children;for(let O=0,T=z.length;O<T;O++)M(z[O],_,k,b,y)}function N(I){I.target.removeEventListener("dispose",N);for(const k in c){const b=c[k],y=I.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const Kx={[Ka]:Za,[Ja]:tl,[Qa]:nl,[Is]:el,[Za]:Ka,[tl]:Ja,[nl]:Qa,[el]:Is};function Zx(i,e){function t(){let V=!1;const pe=new vt;let Q=null;const se=new vt(0,0,0,0);return{setMask:function(xe){Q!==xe&&!V&&(i.colorMask(xe,xe,xe,xe),Q=xe)},setLocked:function(xe){V=xe},setClear:function(xe,me,We,Pt,Xt){Xt===!0&&(xe*=Pt,me*=Pt,We*=Pt),pe.set(xe,me,We,Pt),se.equals(pe)===!1&&(i.clearColor(xe,me,We,Pt),se.copy(pe))},reset:function(){V=!1,Q=null,se.set(-1,0,0,0)}}}function n(){let V=!1,pe=!1,Q=null,se=null,xe=null;return{setReversed:function(me){if(pe!==me){const We=e.get("EXT_clip_control");pe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const Pt=xe;xe=null,this.setClear(Pt)}pe=me},getReversed:function(){return pe},setTest:function(me){me?re(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(me){Q!==me&&!V&&(i.depthMask(me),Q=me)},setFunc:function(me){if(pe&&(me=Kx[me]),se!==me){switch(me){case Ka:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=me}},setLocked:function(me){V=me},setClear:function(me){xe!==me&&(pe&&(me=1-me),i.clearDepth(me),xe=me)},reset:function(){V=!1,Q=null,se=null,xe=null,pe=!1}}}function s(){let V=!1,pe=null,Q=null,se=null,xe=null,me=null,We=null,Pt=null,Xt=null;return{setTest:function(ut){V||(ut?re(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(ut){pe!==ut&&!V&&(i.stencilMask(ut),pe=ut)},setFunc:function(ut,En,qn){(Q!==ut||se!==En||xe!==qn)&&(i.stencilFunc(ut,En,qn),Q=ut,se=En,xe=qn)},setOp:function(ut,En,qn){(me!==ut||We!==En||Pt!==qn)&&(i.stencilOp(ut,En,qn),me=ut,We=En,Pt=qn)},setLocked:function(ut){V=ut},setClear:function(ut){Xt!==ut&&(i.clearStencil(ut),Xt=ut)},reset:function(){V=!1,pe=null,Q=null,se=null,xe=null,me=null,We=null,Pt=null,Xt=null}}}const o=new t,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,A=null,S=null,M=null,N=null,I=null,_=new Oe(0,0,0),k=0,b=!1,y=null,P=null,z=null,O=null,T=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let v=!1,L=0;const C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(C)[1]),v=L>=1):C.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),v=L>=2);let F=null,W={};const ie=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),_e=new vt().fromArray(ie),Y=new vt().fromArray(le);function ee(V,pe,Q,se){const xe=new Uint8Array(4),me=i.createTexture();i.bindTexture(V,me),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<Q;We++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(pe+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return me}const oe={};oe[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),re(i.DEPTH_TEST),r.setFunc(Is),Ke(!1),Ze(Yc),re(i.CULL_FACE),q(si);function re(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function be(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Re(V,pe){return u[V]!==pe?(i.bindFramebuffer(V,pe),u[V]=pe,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ge(V,pe){let Q=f,se=!1;if(V){Q=d.get(pe),Q===void 0&&(Q=[],d.set(pe,Q));const xe=V.textures;if(Q.length!==xe.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let me=0,We=xe.length;me<We;me++)Q[me]=i.COLOR_ATTACHMENT0+me;Q.length=xe.length,se=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,se=!0);se&&i.drawBuffers(Q)}function st(V){return g!==V?(i.useProgram(V),g=V,!0):!1}const Ve={[Xi]:i.FUNC_ADD,[_p]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};Ve[Mp]=i.MIN,Ve[Sp]=i.MAX;const rt={[Tp]:i.ZERO,[Ep]:i.ONE,[kp]:i.SRC_COLOR,[Ya]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Pp]:i.DST_COLOR,[Rp]:i.DST_ALPHA,[Ap]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[Lp]:i.ONE_MINUS_DST_COLOR,[Cp]:i.ONE_MINUS_DST_ALPHA,[Ip]:i.CONSTANT_COLOR,[Np]:i.ONE_MINUS_CONSTANT_COLOR,[Up]:i.CONSTANT_ALPHA,[Fp]:i.ONE_MINUS_CONSTANT_ALPHA};function q(V,pe,Q,se,xe,me,We,Pt,Xt,ut){if(V===si){x===!0&&(be(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),V!==wp){if(V!==p||ut!==b){if((m!==Xi||M!==Xi)&&(i.blendEquation(i.FUNC_ADD),m=Xi,M=Xi),ut)switch(V){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}A=null,S=null,N=null,I=null,_.set(0,0,0),k=0,p=V,b=ut}return}xe=xe||pe,me=me||Q,We=We||se,(pe!==m||xe!==M)&&(i.blendEquationSeparate(Ve[pe],Ve[xe]),m=pe,M=xe),(Q!==A||se!==S||me!==N||We!==I)&&(i.blendFuncSeparate(rt[Q],rt[se],rt[me],rt[We]),A=Q,S=se,N=me,I=We),(Pt.equals(_)===!1||Xt!==k)&&(i.blendColor(Pt.r,Pt.g,Pt.b,Xt),_.copy(Pt),k=Xt),p=V,b=!1}function qt(V,pe){V.side===vn?be(i.CULL_FACE):re(i.CULL_FACE);let Q=V.side===tn;pe&&(Q=!Q),Ke(Q),V.blending===As&&V.transparent===!1?q(si):q(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),o.setMask(V.colorWrite);const se=V.stencilWrite;a.setTest(se),se&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),pt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(V){y!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),y=V)}function Ze(V){V!==xp?(re(i.CULL_FACE),V!==P&&(V===Yc?i.cullFace(i.BACK):V===yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),P=V}function De(V){V!==z&&(v&&i.lineWidth(V),z=V)}function pt(V,pe,Q){V?(re(i.POLYGON_OFFSET_FILL),(O!==pe||T!==Q)&&(i.polygonOffset(pe,Q),O=pe,T=Q)):be(i.POLYGON_OFFSET_FILL)}function Le(V){V?re(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function U(V){V===void 0&&(V=i.TEXTURE0+B-1),F!==V&&(i.activeTexture(V),F=V)}function R(V,pe,Q){Q===void 0&&(F===null?Q=i.TEXTURE0+B-1:Q=F);let se=W[Q];se===void 0&&(se={type:void 0,texture:void 0},W[Q]=se),(se.type!==V||se.texture!==pe)&&(F!==Q&&(i.activeTexture(Q),F=Q),i.bindTexture(V,pe||oe[V]),se.type=V,se.texture=pe)}function G(){const V=W[F];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(V){_e.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),_e.copy(V))}function ve(V){Y.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Y.copy(V))}function Ie(V,pe){let Q=c.get(pe);Q===void 0&&(Q=new WeakMap,c.set(pe,Q));let se=Q.get(V);se===void 0&&(se=i.getUniformBlockIndex(pe,V.name),Q.set(V,se))}function Be(V,pe){const se=c.get(pe).get(V);l.get(pe)!==se&&(i.uniformBlockBinding(pe,se,V.__bindingPointIndex),l.set(pe,se))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,W={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,A=null,S=null,M=null,N=null,I=null,_=new Oe(0,0,0),k=0,b=!1,y=null,P=null,z=null,O=null,T=null,_e.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:re,disable:be,bindFramebuffer:Re,drawBuffers:Ge,useProgram:st,setBlending:q,setMaterial:qt,setFlipSided:Ke,setCullFace:Ze,setLineWidth:De,setPolygonOffset:pt,setScissorTest:Le,activeTexture:U,bindTexture:R,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:te,texImage2D:ye,texImage3D:Ce,updateUBOMapping:Ie,uniformBlockBinding:Be,texStorage2D:et,texStorage3D:ae,texSubImage2D:ne,texSubImage3D:we,compressedTexSubImage2D:he,compressedTexSubImage3D:fe,scissor:Fe,viewport:ve,reset:wt}}function Wh(i,e,t,n){const s=Jx(n);switch(t){case qu:return i*e;case $u:return i*e;case Yu:return i*e*2;case Vr:return i*e/s.components*s.byteLength;case oc:return i*e/s.components*s.byteLength;case ju:return i*e*2/s.components*s.byteLength;case rc:return i*e*2/s.components*s.byteLength;case Xu:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case ac:return i*e*4/s.components*s.byteLength;case xr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case cl:return Math.max(i,16)*Math.max(e,8)/4;case rl:case ll:return Math.max(i,8)*Math.max(e,8)/2;case hl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case br:case kl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ku:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(i){switch(i){case li:case Gu:return{byteLength:1,components:1};case vo:case Vu:case oi:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case Zi:case nc:case Dn:return{byteLength:4,components:1};case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Qx(i,e,t,n,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,R){return f?new OffscreenCanvas(U,R):Rr("canvas")}function x(U,R,G){let J=1;const te=Le(U);if((te.width>G||te.height>G)&&(J=G/Math.max(te.width,te.height)),J<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ne=Math.floor(J*te.width),we=Math.floor(J*te.height);u===void 0&&(u=g(ne,we));const he=R?g(ne,we):u;return he.width=ne,he.height=we,he.getContext("2d").drawImage(U,0,0,ne,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ne+"x"+we+")."),he}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),U;return U}function p(U){return U.generateMipmaps}function m(U){i.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(U,R,G,J,te=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ne=R;if(R===i.RED&&(G===i.FLOAT&&(ne=i.R32F),G===i.HALF_FLOAT&&(ne=i.R16F),G===i.UNSIGNED_BYTE&&(ne=i.R8)),R===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.R8UI),G===i.UNSIGNED_SHORT&&(ne=i.R16UI),G===i.UNSIGNED_INT&&(ne=i.R32UI),G===i.BYTE&&(ne=i.R8I),G===i.SHORT&&(ne=i.R16I),G===i.INT&&(ne=i.R32I)),R===i.RG&&(G===i.FLOAT&&(ne=i.RG32F),G===i.HALF_FLOAT&&(ne=i.RG16F),G===i.UNSIGNED_BYTE&&(ne=i.RG8)),R===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RG8UI),G===i.UNSIGNED_SHORT&&(ne=i.RG16UI),G===i.UNSIGNED_INT&&(ne=i.RG32UI),G===i.BYTE&&(ne=i.RG8I),G===i.SHORT&&(ne=i.RG16I),G===i.INT&&(ne=i.RG32I)),R===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),G===i.UNSIGNED_INT&&(ne=i.RGB32UI),G===i.BYTE&&(ne=i.RGB8I),G===i.SHORT&&(ne=i.RGB16I),G===i.INT&&(ne=i.RGB32I)),R===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),G===i.UNSIGNED_INT&&(ne=i.RGBA32UI),G===i.BYTE&&(ne=i.RGBA8I),G===i.SHORT&&(ne=i.RGBA16I),G===i.INT&&(ne=i.RGBA32I)),R===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),R===i.RGBA){const we=te?Wr:tt.getTransfer(J);G===i.FLOAT&&(ne=i.RGBA32F),G===i.HALF_FLOAT&&(ne=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ne=we===ft?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function M(U,R){let G;return U?R===null||R===Zi||R===Fs?G=i.DEPTH24_STENCIL8:R===Dn?G=i.DEPTH32F_STENCIL8:R===vo&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Zi||R===Fs?G=i.DEPTH_COMPONENT24:R===Dn?G=i.DEPTH_COMPONENT32F:R===vo&&(G=i.DEPTH_COMPONENT16),G}function N(U,R){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==xn&&U.minFilter!==Mn?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function I(U){const R=U.target;R.removeEventListener("dispose",I),k(R),R.isVideoTexture&&h.delete(R)}function _(U){const R=U.target;R.removeEventListener("dispose",_),y(R)}function k(U){const R=n.get(U);if(R.__webglInit===void 0)return;const G=U.source,J=d.get(G);if(J){const te=J[R.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(U),Object.keys(J).length===0&&d.delete(G)}n.remove(U)}function b(U){const R=n.get(U);i.deleteTexture(R.__webglTexture);const G=U.source,J=d.get(G);delete J[R.__cacheKey],r.memory.textures--}function y(U){const R=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(R.__webglFramebuffer[J]))for(let te=0;te<R.__webglFramebuffer[J].length;te++)i.deleteFramebuffer(R.__webglFramebuffer[J][te]);else i.deleteFramebuffer(R.__webglFramebuffer[J]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[J])}else{if(Array.isArray(R.__webglFramebuffer))for(let J=0;J<R.__webglFramebuffer.length;J++)i.deleteFramebuffer(R.__webglFramebuffer[J]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let J=0;J<R.__webglColorRenderbuffer.length;J++)R.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[J]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const G=U.textures;for(let J=0,te=G.length;J<te;J++){const ne=n.get(G[J]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),r.memory.textures--),n.remove(G[J])}n.remove(U)}let P=0;function z(){P=0}function O(){const U=P;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),P+=1,U}function T(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function B(U,R){const G=n.get(U);if(U.isVideoTexture&&De(U),U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){const J=U.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,U,R);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+R)}function v(U,R){const G=n.get(U);if(U.version>0&&G.__version!==U.version){Y(G,U,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+R)}function L(U,R){const G=n.get(U);if(U.version>0&&G.__version!==U.version){Y(G,U,R);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+R)}function C(U,R){const G=n.get(U);if(U.version>0&&G.__version!==U.version){ee(G,U,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+R)}const F={[kr]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[ol]:i.MIRRORED_REPEAT},W={[xn]:i.NEAREST,[Hp]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[jr]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},ie={[qp]:i.NEVER,[Zp]:i.ALWAYS,[Xp]:i.LESS,[Ju]:i.LEQUAL,[$p]:i.EQUAL,[Kp]:i.GEQUAL,[Yp]:i.GREATER,[jp]:i.NOTEQUAL};function le(U,R){if(R.type===Dn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Mn||R.magFilter===jr||R.magFilter===Uo||R.magFilter===Yi||R.minFilter===Mn||R.minFilter===jr||R.minFilter===Uo||R.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,F[R.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,F[R.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,F[R.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,W[R.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,W[R.minFilter]),R.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ie[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xn||R.minFilter!==Uo&&R.minFilter!==Yi||R.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function _e(U,R){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",I));const J=R.source;let te=d.get(J);te===void 0&&(te={},d.set(J,te));const ne=T(R);if(ne!==U.__cacheKey){te[ne]===void 0&&(te[ne]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),te[ne].usedTimes++;const we=te[U.__cacheKey];we!==void 0&&(te[U.__cacheKey].usedTimes--,we.usedTimes===0&&b(R)),U.__cacheKey=ne,U.__webglTexture=te[ne].texture}return G}function Y(U,R,G){let J=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(J=i.TEXTURE_3D);const te=_e(U,R),ne=R.source;t.bindTexture(J,U.__webglTexture,i.TEXTURE0+G);const we=n.get(ne);if(ne.version!==we.__version||te===!0){t.activeTexture(i.TEXTURE0+G);const he=tt.getPrimaries(tt.workingColorSpace),fe=R.colorSpace===bi?null:tt.getPrimaries(R.colorSpace),et=R.colorSpace===bi||he===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ae=x(R.image,!1,s.maxTextureSize);ae=pt(R,ae);const ye=o.convert(R.format,R.colorSpace),Ce=o.convert(R.type);let Fe=S(R.internalFormat,ye,Ce,R.colorSpace,R.isVideoTexture);le(J,R);let ve;const Ie=R.mipmaps,Be=R.isVideoTexture!==!0,wt=we.__version===void 0||te===!0,V=ne.dataReady,pe=N(R,ae);if(R.isDepthTexture)Fe=M(R.format===Os,R.type),wt&&(Be?t.texStorage2D(i.TEXTURE_2D,1,Fe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Fe,ae.width,ae.height,0,ye,Ce,null));else if(R.isDataTexture)if(Ie.length>0){Be&&wt&&t.texStorage2D(i.TEXTURE_2D,pe,Fe,Ie[0].width,Ie[0].height);for(let Q=0,se=Ie.length;Q<se;Q++)ve=Ie[Q],Be?V&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ve.width,ve.height,ye,Ce,ve.data):t.texImage2D(i.TEXTURE_2D,Q,Fe,ve.width,ve.height,0,ye,Ce,ve.data);R.generateMipmaps=!1}else Be?(wt&&t.texStorage2D(i.TEXTURE_2D,pe,Fe,ae.width,ae.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,ye,Ce,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,ae.width,ae.height,0,ye,Ce,ae.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Be&&wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Fe,Ie[0].width,Ie[0].height,ae.depth);for(let Q=0,se=Ie.length;Q<se;Q++)if(ve=Ie[Q],R.format!==In)if(ye!==null)if(Be){if(V)if(R.layerUpdates.size>0){const xe=Wh(ve.width,ve.height,R.format,R.type);for(const me of R.layerUpdates){const We=ve.data.subarray(me*xe/ve.data.BYTES_PER_ELEMENT,(me+1)*xe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,me,ve.width,ve.height,1,ye,We)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ve.width,ve.height,ae.depth,ye,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Fe,ve.width,ve.height,ae.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ve.width,ve.height,ae.depth,ye,Ce,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,Fe,ve.width,ve.height,ae.depth,0,ye,Ce,ve.data)}else{Be&&wt&&t.texStorage2D(i.TEXTURE_2D,pe,Fe,Ie[0].width,Ie[0].height);for(let Q=0,se=Ie.length;Q<se;Q++)ve=Ie[Q],R.format!==In?ye!==null?Be?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,Fe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?V&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ve.width,ve.height,ye,Ce,ve.data):t.texImage2D(i.TEXTURE_2D,Q,Fe,ve.width,ve.height,0,ye,Ce,ve.data)}else if(R.isDataArrayTexture)if(Be){if(wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Fe,ae.width,ae.height,ae.depth),V)if(R.layerUpdates.size>0){const Q=Wh(ae.width,ae.height,R.format,R.type);for(const se of R.layerUpdates){const xe=ae.data.subarray(se*Q/ae.data.BYTES_PER_ELEMENT,(se+1)*Q/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ae.width,ae.height,1,ye,Ce,xe)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ce,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,ae.width,ae.height,ae.depth,0,ye,Ce,ae.data);else if(R.isData3DTexture)Be?(wt&&t.texStorage3D(i.TEXTURE_3D,pe,Fe,ae.width,ae.height,ae.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ce,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,ae.width,ae.height,ae.depth,0,ye,Ce,ae.data);else if(R.isFramebufferTexture){if(wt)if(Be)t.texStorage2D(i.TEXTURE_2D,pe,Fe,ae.width,ae.height);else{let Q=ae.width,se=ae.height;for(let xe=0;xe<pe;xe++)t.texImage2D(i.TEXTURE_2D,xe,Fe,Q,se,0,ye,Ce,null),Q>>=1,se>>=1}}else if(Ie.length>0){if(Be&&wt){const Q=Le(Ie[0]);t.texStorage2D(i.TEXTURE_2D,pe,Fe,Q.width,Q.height)}for(let Q=0,se=Ie.length;Q<se;Q++)ve=Ie[Q],Be?V&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ye,Ce,ve):t.texImage2D(i.TEXTURE_2D,Q,Fe,ye,Ce,ve);R.generateMipmaps=!1}else if(Be){if(wt){const Q=Le(ae);t.texStorage2D(i.TEXTURE_2D,pe,Fe,Q.width,Q.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ce,ae)}else t.texImage2D(i.TEXTURE_2D,0,Fe,ye,Ce,ae);p(R)&&m(J),we.__version=ne.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function ee(U,R,G){if(R.image.length!==6)return;const J=_e(U,R),te=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+G);const ne=n.get(te);if(te.version!==ne.__version||J===!0){t.activeTexture(i.TEXTURE0+G);const we=tt.getPrimaries(tt.workingColorSpace),he=R.colorSpace===bi?null:tt.getPrimaries(R.colorSpace),fe=R.colorSpace===bi||we===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const et=R.isCompressedTexture||R.image[0].isCompressedTexture,ae=R.image[0]&&R.image[0].isDataTexture,ye=[];for(let se=0;se<6;se++)!et&&!ae?ye[se]=x(R.image[se],!0,s.maxCubemapSize):ye[se]=ae?R.image[se].image:R.image[se],ye[se]=pt(R,ye[se]);const Ce=ye[0],Fe=o.convert(R.format,R.colorSpace),ve=o.convert(R.type),Ie=S(R.internalFormat,Fe,ve,R.colorSpace),Be=R.isVideoTexture!==!0,wt=ne.__version===void 0||J===!0,V=te.dataReady;let pe=N(R,Ce);le(i.TEXTURE_CUBE_MAP,R);let Q;if(et){Be&&wt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ie,Ce.width,Ce.height);for(let se=0;se<6;se++){Q=ye[se].mipmaps;for(let xe=0;xe<Q.length;xe++){const me=Q[xe];R.format!==In?Fe!==null?Be?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,0,0,me.width,me.height,Fe,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,0,0,me.width,me.height,Fe,ve,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe,Ie,me.width,me.height,0,Fe,ve,me.data)}}}else{if(Q=R.mipmaps,Be&&wt){Q.length>0&&pe++;const se=Le(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ie,se.width,se.height)}for(let se=0;se<6;se++)if(ae){Be?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ye[se].width,ye[se].height,Fe,ve,ye[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ie,ye[se].width,ye[se].height,0,Fe,ve,ye[se].data);for(let xe=0;xe<Q.length;xe++){const We=Q[xe].image[se].image;Be?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,0,0,We.width,We.height,Fe,ve,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,Ie,We.width,We.height,0,Fe,ve,We.data)}}else{Be?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Fe,ve,ye[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ie,Fe,ve,ye[se]);for(let xe=0;xe<Q.length;xe++){const me=Q[xe];Be?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,0,0,Fe,ve,me.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe+1,Ie,Fe,ve,me.image[se])}}}p(R)&&m(i.TEXTURE_CUBE_MAP),ne.__version=te.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function oe(U,R,G,J,te,ne){const we=o.convert(G.format,G.colorSpace),he=o.convert(G.type),fe=S(G.internalFormat,we,he,G.colorSpace),et=n.get(R),ae=n.get(G);if(ae.__renderTarget=R,!et.__hasExternalTextures){const ye=Math.max(1,R.width>>ne),Ce=Math.max(1,R.height>>ne);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ne,fe,ye,Ce,R.depth,0,we,he,null):t.texImage2D(te,ne,fe,ye,Ce,0,we,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Ze(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,te,ae.__webglTexture,0,Ke(R)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,te,ae.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(U,R,G){if(i.bindRenderbuffer(i.RENDERBUFFER,U),R.depthBuffer){const J=R.depthTexture,te=J&&J.isDepthTexture?J.type:null,ne=M(R.stencilBuffer,te),we=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=Ke(R);Ze(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,ne,R.width,R.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,ne,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ne,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,U)}else{const J=R.textures;for(let te=0;te<J.length;te++){const ne=J[te],we=o.convert(ne.format,ne.colorSpace),he=o.convert(ne.type),fe=S(ne.internalFormat,we,he,ne.colorSpace),et=Ke(R);G&&Ze(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,fe,R.width,R.height):Ze(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,fe,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,fe,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(R.depthTexture);J.__renderTarget=R,(!J.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),B(R.depthTexture,0);const te=J.__webglTexture,ne=Ke(R);if(R.depthTexture.format===Rs)Ze(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(R.depthTexture.format===Os)Ze(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Re(U){const R=n.get(U),G=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const J=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),J){const te=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J.removeEventListener("dispose",te)};J.addEventListener("dispose",te),R.__depthDisposeCallback=te}R.__boundDepthTexture=J}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");be(R.__webglFramebuffer,U)}else if(G){R.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[J]),R.__webglDepthbuffer[J]===void 0)R.__webglDepthbuffer[J]=i.createRenderbuffer(),re(R.__webglDepthbuffer[J],U,!1);else{const te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),re(R.__webglDepthbuffer,U,!1);else{const J=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(U,R,G){const J=n.get(U);R!==void 0&&oe(J.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Re(U)}function st(U){const R=U.texture,G=n.get(U),J=n.get(R);U.addEventListener("dispose",_);const te=U.textures,ne=U.isWebGLCubeRenderTarget===!0,we=te.length>1;if(we||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=R.version,r.memory.textures++),ne){G.__webglFramebuffer=[];for(let he=0;he<6;he++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[he]=[];for(let fe=0;fe<R.mipmaps.length;fe++)G.__webglFramebuffer[he][fe]=i.createFramebuffer()}else G.__webglFramebuffer[he]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let he=0;he<R.mipmaps.length;he++)G.__webglFramebuffer[he]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(we)for(let he=0,fe=te.length;he<fe;he++){const et=n.get(te[he]);et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture(),r.memory.textures++)}if(U.samples>0&&Ze(U)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let he=0;he<te.length;he++){const fe=te[he];G.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[he]);const et=o.convert(fe.format,fe.colorSpace),ae=o.convert(fe.type),ye=S(fe.internalFormat,et,ae,fe.colorSpace,U.isXRRenderTarget===!0),Ce=Ke(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ye,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,G.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),re(G.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),le(i.TEXTURE_CUBE_MAP,R);for(let he=0;he<6;he++)if(R.mipmaps&&R.mipmaps.length>0)for(let fe=0;fe<R.mipmaps.length;fe++)oe(G.__webglFramebuffer[he][fe],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,fe);else oe(G.__webglFramebuffer[he],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);p(R)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let he=0,fe=te.length;he<fe;he++){const et=te[he],ae=n.get(et);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),le(i.TEXTURE_2D,et),oe(G.__webglFramebuffer,U,et,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),p(et)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(he=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,J.__webglTexture),le(he,R),R.mipmaps&&R.mipmaps.length>0)for(let fe=0;fe<R.mipmaps.length;fe++)oe(G.__webglFramebuffer[fe],U,R,i.COLOR_ATTACHMENT0,he,fe);else oe(G.__webglFramebuffer,U,R,i.COLOR_ATTACHMENT0,he,0);p(R)&&m(he),t.unbindTexture()}U.depthBuffer&&Re(U)}function Ve(U){const R=U.textures;for(let G=0,J=R.length;G<J;G++){const te=R[G];if(p(te)){const ne=A(U),we=n.get(te).__webglTexture;t.bindTexture(ne,we),m(ne),t.unbindTexture()}}}const rt=[],q=[];function qt(U){if(U.samples>0){if(Ze(U)===!1){const R=U.textures,G=U.width,J=U.height;let te=i.COLOR_BUFFER_BIT;const ne=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(U),he=R.length>1;if(he)for(let fe=0;fe<R.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let fe=0;fe<R.length;fe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[fe]);const et=n.get(R[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,te,i.NEAREST),l===!0&&(rt.length=0,q.length=0,rt.push(i.COLOR_ATTACHMENT0+fe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(rt.push(ne),q.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let fe=0;fe<R.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,we.__webglColorRenderbuffer[fe]);const et=n.get(R[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const R=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ke(U){return Math.min(s.maxSamples,U.samples)}function Ze(U){const R=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function De(U){const R=r.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function pt(U,R){const G=U.colorSpace,J=U.format,te=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==Hs&&G!==bi&&(tt.getTransfer(G)===ft?(J!==In||te!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function Le(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=B,this.setTexture2DArray=v,this.setTexture3D=L,this.setTextureCube=C,this.rebindTextures=Ge,this.setupRenderTarget=st,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Ze}function ey(i,e){function t(n,s=bi){let o;const r=tt.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.BYTE;if(n===Vu)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Xu)return i.RGB;if(n===In)return i.RGBA;if(n===$u)return i.LUMINANCE;if(n===Yu)return i.LUMINANCE_ALPHA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Os)return i.DEPTH_STENCIL;if(n===Vr)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===ju)return i.RG;if(n===rc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===xr||n===yr||n===wr||n===_r)if(r===ft)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===xr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===xr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ll||n===cl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===rl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===dl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===hl||n===ul)return r===ft?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===dl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===vl||n===xl||n===yl||n===wl||n===_l||n===bl||n===Ml||n===Sl||n===Tl||n===El)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===fl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return r===ft?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===br||n===kl||n===Al)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===br)return r===ft?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ku||n===Rl||n===Cl||n===Pl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===br)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class ty extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class kt extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ny={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`;class oy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Jt,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wt({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ry extends Gs{constructor(e,t){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new oy,p=t.getContextAttributes();let m=null,A=null;const S=[],M=[],N=new ze;let I=null;const _=new gn;_.viewport=new vt;const k=new gn;k.viewport=new vt;const b=[_,k],y=new ty;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Sa,S[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Sa,S[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Sa,S[Y]=ee),ee.getHandSpace()};function O(Y){const ee=M.indexOf(Y.inputSource);if(ee===-1)return;const oe=S[ee];oe!==void 0&&(oe.update(Y.inputSource,Y.frame,c||r),oe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function T(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",B);for(let Y=0;Y<S.length;Y++){const ee=M[Y];ee!==null&&(M[Y]=null,S[Y].disconnect(ee))}P=null,z=null,x.reset(),e.setRenderTarget(m),f=null,d=null,u=null,s=null,A=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",T),s.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){const ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Un(f.framebufferWidth,f.framebufferHeight,{format:In,type:li,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ee=null,oe=null,re=null;p.depth&&(re=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=p.stencil?Os:Rs,oe=p.stencil?Fs:Zi);const be={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:o};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new Un(d.textureWidth,d.textureHeight,{format:In,type:li,depthTexture:new hd(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(Y){for(let ee=0;ee<Y.removed.length;ee++){const oe=Y.removed[ee],re=M.indexOf(oe);re>=0&&(M[re]=null,S[re].disconnect(oe))}for(let ee=0;ee<Y.added.length;ee++){const oe=Y.added[ee];let re=M.indexOf(oe);if(re===-1){for(let Re=0;Re<S.length;Re++)if(Re>=M.length){M.push(oe),re=Re;break}else if(M[Re]===null){M[Re]=oe,re=Re;break}if(re===-1)break}const be=S[re];be&&be.connect(oe)}}const v=new H,L=new H;function C(Y,ee,oe){v.setFromMatrixPosition(ee.matrixWorld),L.setFromMatrixPosition(oe.matrixWorld);const re=v.distanceTo(L),be=ee.projectionMatrix.elements,Re=oe.projectionMatrix.elements,Ge=be[14]/(be[10]-1),st=be[14]/(be[10]+1),Ve=(be[9]+1)/be[5],rt=(be[9]-1)/be[5],q=(be[8]-1)/be[0],qt=(Re[8]+1)/Re[0],Ke=Ge*q,Ze=Ge*qt,De=re/(-q+qt),pt=De*-q;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(pt),Y.translateZ(De),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Le=Ge+De,U=st+De,R=Ke-pt,G=Ze+(re-pt),J=Ve*st/U*Le,te=rt*st/U*Le;Y.projectionMatrix.makePerspective(R,G,J,te,Le,U),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function F(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ee=Y.near,oe=Y.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(oe=x.depthFar)),y.near=k.near=_.near=ee,y.far=k.far=_.far=oe,(P!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,z=y.far),_.layers.mask=Y.layers.mask|2,k.layers.mask=Y.layers.mask|4,y.layers.mask=_.layers.mask|k.layers.mask;const re=Y.parent,be=y.cameras;F(y,re);for(let Re=0;Re<be.length;Re++)F(be[Re],re);be.length===2?C(y,_,k):y.projectionMatrix.copy(_.projectionMatrix),W(Y,y,re)};function W(Y,ee,oe){oe===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(oe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ll*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ie=null;function le(Y,ee){if(h=ee.getViewerPose(c||r),g=ee,h!==null){const oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let re=!1;oe.length!==y.cameras.length&&(y.cameras.length=0,re=!0);for(let Re=0;Re<oe.length;Re++){const Ge=oe[Re];let st=null;if(f!==null)st=f.getViewport(Ge);else{const rt=u.getViewSubImage(d,Ge);st=rt.viewport,Re===0&&(e.setRenderTargetTextures(A,rt.colorTexture,d.ignoreDepthValues?void 0:rt.depthStencilTexture),e.setRenderTarget(A))}let Ve=b[Re];Ve===void 0&&(Ve=new gn,Ve.layers.enable(Re),Ve.viewport=new vt,b[Re]=Ve),Ve.matrix.fromArray(Ge.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Ge.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(st.x,st.y,st.width,st.height),Re===0&&(y.matrix.copy(Ve.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),re===!0&&y.cameras.push(Ve)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")){const Re=u.getDepthInformation(oe[0]);Re&&Re.isValid&&Re.texture&&x.init(e,Re,s.renderState)}}for(let oe=0;oe<S.length;oe++){const re=M[oe],be=S[oe];re!==null&&be!==void 0&&be.update(re,ee,c||r)}ie&&ie(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}const _e=new cd;_e.setAnimationLoop(le),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}}const Bi=new Tn,ay=new nt;function ly(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,rd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,A,S,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,A,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const A=e.get(m),S=A.envMap,M=A.envMapRotation;S&&(p.envMap.value=S,Bi.copy(M),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),p.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(Bi)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,A,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*A,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,A){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const A=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cy(i,e,t,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,S){const M=S.program;n.uniformBlockBinding(A,M)}function c(A,S){let M=s[A.id];M===void 0&&(g(A),M=h(A),s[A.id]=M,A.addEventListener("dispose",p));const N=S.program;n.updateUBOMapping(A,N);const I=e.render.frame;o[A.id]!==I&&(d(A),o[A.id]=I)}function h(A){const S=u();A.__bindingPointIndex=S;const M=i.createBuffer(),N=A.__size,I=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,N,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let A=0;A<a;A++)if(r.indexOf(A)===-1)return r.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const S=s[A.id],M=A.uniforms,N=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let I=0,_=M.length;I<_;I++){const k=Array.isArray(M[I])?M[I]:[M[I]];for(let b=0,y=k.length;b<y;b++){const P=k[b];if(f(P,I,b,N)===!0){const z=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let T=0;for(let B=0;B<O.length;B++){const v=O[B],L=x(v);typeof v=="number"||typeof v=="boolean"?(P.__data[0]=v,i.bufferSubData(i.UNIFORM_BUFFER,z+T,P.__data)):v.isMatrix3?(P.__data[0]=v.elements[0],P.__data[1]=v.elements[1],P.__data[2]=v.elements[2],P.__data[3]=0,P.__data[4]=v.elements[3],P.__data[5]=v.elements[4],P.__data[6]=v.elements[5],P.__data[7]=0,P.__data[8]=v.elements[6],P.__data[9]=v.elements[7],P.__data[10]=v.elements[8],P.__data[11]=0):(v.toArray(P.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,S,M,N){const I=A.value,_=S+"_"+M;if(N[_]===void 0)return typeof I=="number"||typeof I=="boolean"?N[_]=I:N[_]=I.clone(),!0;{const k=N[_];if(typeof I=="number"||typeof I=="boolean"){if(k!==I)return N[_]=I,!0}else if(k.equals(I)===!1)return k.copy(I),!0}return!1}function g(A){const S=A.uniforms;let M=0;const N=16;for(let _=0,k=S.length;_<k;_++){const b=Array.isArray(S[_])?S[_]:[S[_]];for(let y=0,P=b.length;y<P;y++){const z=b[y],O=Array.isArray(z.value)?z.value:[z.value];for(let T=0,B=O.length;T<B;T++){const v=O[T],L=x(v),C=M%N,F=C%L.boundary,W=C+F;M+=F,W!==0&&N-W<L.storage&&(M+=N-W),z.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=L.storage}}}const I=M%N;return I>0&&(M+=N-I),A.__size=M,A.__cache={},this}function x(A){const S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function p(A){const S=A.target;S.removeEventListener("dispose",p);const M=r.indexOf(S.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function m(){for(const A in s)i.deleteBuffer(s[A]);r=[],s={},o={}}return{bind:l,update:c,dispose:m}}class hy{constructor(e={}){const{canvas:t=Qp(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const A=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=ki,this.toneMappingExposure=1;const M=this;let N=!1,I=0,_=0,k=null,b=-1,y=null;const P=new vt,z=new vt;let O=null;const T=new Oe(0);let B=0,v=t.width,L=t.height,C=1,F=null,W=null;const ie=new vt(0,0,v,L),le=new vt(0,0,v,L);let _e=!1;const Y=new cc;let ee=!1,oe=!1;const re=new nt,be=new nt,Re=new H,Ge=new vt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function rt(){return k===null?C:1}let q=n;function qt(D,X){return t.getContext(D,X)}try{const D={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ec}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",me,!1),q===null){const X="webgl2";if(q=qt(X,D),q===null)throw qt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ke,Ze,De,pt,Le,U,R,G,J,te,ne,we,he,fe,et,ae,ye,Ce,Fe,ve,Ie,Be,wt,V;function pe(){Ke=new mv(q),Ke.init(),Be=new ey(q,Ke),Ze=new cv(q,Ke,e,Be),De=new Zx(q,Ke),Ze.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),pt=new xv(q),Le=new Ux,U=new Qx(q,Ke,De,Le,Ze,Be,pt),R=new uv(M),G=new pv(M),J=new Tm(q),wt=new av(q,J),te=new gv(q,J,pt,wt),ne=new wv(q,te,J,pt),Fe=new yv(q,Ze,U),ae=new hv(Le),we=new Nx(M,R,G,Ke,Ze,wt,ae),he=new ly(M,Le),fe=new Ox,et=new Wx(Ke),Ce=new rv(M,R,G,De,ne,f,l),ye=new jx(M,ne,Ze),V=new cy(q,pt,Ze,De),ve=new lv(q,Ke,pt),Ie=new vv(q,Ke,pt),pt.programs=we.programs,M.capabilities=Ze,M.extensions=Ke,M.properties=Le,M.renderLists=fe,M.shadowMap=ye,M.state=De,M.info=pt}pe();const Q=new ry(M,q);this.xr=Q,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const D=Ke.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Ke.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(D){D!==void 0&&(C=D,this.setSize(v,L,!1))},this.getSize=function(D){return D.set(v,L)},this.setSize=function(D,X,j=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}v=D,L=X,t.width=Math.floor(D*C),t.height=Math.floor(X*C),j===!0&&(t.style.width=D+"px",t.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(v*C,L*C).floor()},this.setDrawingBufferSize=function(D,X,j){v=D,L=X,C=j,t.width=Math.floor(D*j),t.height=Math.floor(X*j),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(P)},this.getViewport=function(D){return D.copy(ie)},this.setViewport=function(D,X,j,K){D.isVector4?ie.set(D.x,D.y,D.z,D.w):ie.set(D,X,j,K),De.viewport(P.copy(ie).multiplyScalar(C).round())},this.getScissor=function(D){return D.copy(le)},this.setScissor=function(D,X,j,K){D.isVector4?le.set(D.x,D.y,D.z,D.w):le.set(D,X,j,K),De.scissor(z.copy(le).multiplyScalar(C).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(D){De.setScissorTest(_e=D)},this.setOpaqueSort=function(D){F=D},this.setTransparentSort=function(D){W=D},this.getClearColor=function(D){return D.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(D=!0,X=!0,j=!0){let K=0;if(D){let $=!1;if(k!==null){const ce=k.texture.format;$=ce===ac||ce===rc||ce===oc}if($){const ce=k.texture.type,ge=ce===li||ce===Zi||ce===vo||ce===Fs||ce===ic||ce===sc,Me=Ce.getClearColor(),Se=Ce.getClearAlpha(),He=Me.r,qe=Me.g,Te=Me.b;ge?(g[0]=He,g[1]=qe,g[2]=Te,g[3]=Se,q.clearBufferuiv(q.COLOR,0,g)):(x[0]=He,x[1]=qe,x[2]=Te,x[3]=Se,q.clearBufferiv(q.COLOR,0,x))}else K|=q.COLOR_BUFFER_BIT}X&&(K|=q.DEPTH_BUFFER_BIT),j&&(K|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),fe.dispose(),et.dispose(),Le.dispose(),R.dispose(),G.dispose(),ne.dispose(),wt.dispose(),V.dispose(),we.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Mc),Q.removeEventListener("sessionend",Sc),Di.stop()};function se(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const D=pt.autoReset,X=ye.enabled,j=ye.autoUpdate,K=ye.needsUpdate,$=ye.type;pe(),pt.autoReset=D,ye.enabled=X,ye.autoUpdate=j,ye.needsUpdate=K,ye.type=$}function me(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function We(D){const X=D.target;X.removeEventListener("dispose",We),Pt(X)}function Pt(D){Xt(D),Le.remove(D)}function Xt(D){const X=Le.get(D).programs;X!==void 0&&(X.forEach(function(j){we.releaseProgram(j)}),D.isShaderMaterial&&we.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,j,K,$,ce){X===null&&(X=st);const ge=$.isMesh&&$.matrixWorld.determinant()<0,Me=Af(D,X,j,K,$);De.setMaterial(K,ge);let Se=j.index,He=1;if(K.wireframe===!0){if(Se=te.getWireframeAttribute(j),Se===void 0)return;He=2}const qe=j.drawRange,Te=j.attributes.position;let it=qe.start*He,_t=(qe.start+qe.count)*He;ce!==null&&(it=Math.max(it,ce.start*He),_t=Math.min(_t,(ce.start+ce.count)*He)),Se!==null?(it=Math.max(it,0),_t=Math.min(_t,Se.count)):Te!=null&&(it=Math.max(it,0),_t=Math.min(_t,Te.count));const St=_t-it;if(St<0||St===1/0)return;wt.setup($,K,Me,j,Se);let sn,at=ve;if(Se!==null&&(sn=J.get(Se),at=Ie,at.setIndex(sn)),$.isMesh)K.wireframe===!0?(De.setLineWidth(K.wireframeLinewidth*rt()),at.setMode(q.LINES)):at.setMode(q.TRIANGLES);else if($.isLine){let Ae=K.linewidth;Ae===void 0&&(Ae=1),De.setLineWidth(Ae*rt()),$.isLineSegments?at.setMode(q.LINES):$.isLineLoop?at.setMode(q.LINE_LOOP):at.setMode(q.LINE_STRIP)}else $.isPoints?at.setMode(q.POINTS):$.isSprite&&at.setMode(q.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)at.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))at.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ae=$._multiDrawStarts,Xn=$._multiDrawCounts,lt=$._multiDrawCount,kn=Se?J.get(Se).bytesPerElement:1,ss=Le.get(K).currentProgram.getUniforms();for(let un=0;un<lt;un++)ss.setValue(q,"_gl_DrawID",un),at.render(Ae[un]/kn,Xn[un])}else if($.isInstancedMesh)at.renderInstances(it,St,$.count);else if(j.isInstancedBufferGeometry){const Ae=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Xn=Math.min(j.instanceCount,Ae);at.renderInstances(it,St,Xn)}else at.render(it,St)};function ut(D,X,j){D.transparent===!0&&D.side===vn&&D.forceSinglePass===!1?(D.side=tn,D.needsUpdate=!0,Io(D,X,j),D.side=Pi,D.needsUpdate=!0,Io(D,X,j),D.side=vn):Io(D,X,j)}this.compile=function(D,X,j=null){j===null&&(j=D),m=et.get(j),m.init(X),S.push(m),j.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),D!==j&&D.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();const K=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const ce=$.material;if(ce)if(Array.isArray(ce))for(let ge=0;ge<ce.length;ge++){const Me=ce[ge];ut(Me,j,$),K.add(Me)}else ut(ce,j,$),K.add(ce)}),S.pop(),m=null,K},this.compileAsync=function(D,X,j=null){const K=this.compile(D,X,j);return new Promise($=>{function ce(){if(K.forEach(function(ge){Le.get(ge).currentProgram.isReady()&&K.delete(ge)}),K.size===0){$(D);return}setTimeout(ce,10)}Ke.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let En=null;function qn(D){En&&En(D)}function Mc(){Di.stop()}function Sc(){Di.start()}const Di=new cd;Di.setAnimationLoop(qn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(D){En=D,Q.setAnimationLoop(D),D===null?Di.stop():Di.start()},Q.addEventListener("sessionstart",Mc),Q.addEventListener("sessionend",Sc),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(X),X=Q.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,X,k),m=et.get(D,S.length),m.init(X),S.push(m),be.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Y.setFromProjectionMatrix(be),oe=this.localClippingEnabled,ee=ae.init(this.clippingPlanes,oe),p=fe.get(D,A.length),p.init(),A.push(p),Q.enabled===!0&&Q.isPresenting===!0){const ce=M.xr.getDepthSensingMesh();ce!==null&&$r(ce,X,-1/0,M.sortObjects)}$r(D,X,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(F,W),Ve=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ve&&Ce.addToRenderList(p,D),this.info.render.frame++,ee===!0&&ae.beginShadows();const j=m.state.shadowsArray;ye.render(j,D,X),ee===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=p.opaque,$=p.transmissive;if(m.setupLights(),X.isArrayCamera){const ce=X.cameras;if($.length>0)for(let ge=0,Me=ce.length;ge<Me;ge++){const Se=ce[ge];Ec(K,$,D,Se)}Ve&&Ce.render(D);for(let ge=0,Me=ce.length;ge<Me;ge++){const Se=ce[ge];Tc(p,D,Se,Se.viewport)}}else $.length>0&&Ec(K,$,D,X),Ve&&Ce.render(D),Tc(p,D,X);k!==null&&(U.updateMultisampleRenderTarget(k),U.updateRenderTargetMipmap(k)),D.isScene===!0&&D.onAfterRender(M,D,X),wt.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],ee===!0&&ae.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function $r(D,X,j,K){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)j=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Y.intersectsSprite(D)){K&&Ge.setFromMatrixPosition(D.matrixWorld).applyMatrix4(be);const ge=ne.update(D),Me=D.material;Me.visible&&p.push(D,ge,Me,j,Ge.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Y.intersectsObject(D))){const ge=ne.update(D),Me=D.material;if(K&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ge.copy(D.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ge.copy(ge.boundingSphere.center)),Ge.applyMatrix4(D.matrixWorld).applyMatrix4(be)),Array.isArray(Me)){const Se=ge.groups;for(let He=0,qe=Se.length;He<qe;He++){const Te=Se[He],it=Me[Te.materialIndex];it&&it.visible&&p.push(D,ge,it,j,Ge.z,Te)}}else Me.visible&&p.push(D,ge,Me,j,Ge.z,null)}}const ce=D.children;for(let ge=0,Me=ce.length;ge<Me;ge++)$r(ce[ge],X,j,K)}function Tc(D,X,j,K){const $=D.opaque,ce=D.transmissive,ge=D.transparent;m.setupLightsView(j),ee===!0&&ae.setGlobalState(M.clippingPlanes,j),K&&De.viewport(P.copy(K)),$.length>0&&Do($,X,j),ce.length>0&&Do(ce,X,j),ge.length>0&&Do(ge,X,j),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Ec(D,X,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new Un(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?oi:li,minFilter:Yi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const ce=m.state.transmissionRenderTarget[K.id],ge=K.viewport||P;ce.setSize(ge.z,ge.w);const Me=M.getRenderTarget();M.setRenderTarget(ce),M.getClearColor(T),B=M.getClearAlpha(),B<1&&M.setClearColor(16777215,.5),M.clear(),Ve&&Ce.render(j);const Se=M.toneMapping;M.toneMapping=ki;const He=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),ee===!0&&ae.setGlobalState(M.clippingPlanes,K),Do(D,j,K),U.updateMultisampleRenderTarget(ce),U.updateRenderTargetMipmap(ce),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Te=0,it=X.length;Te<it;Te++){const _t=X[Te],St=_t.object,sn=_t.geometry,at=_t.material,Ae=_t.group;if(at.side===vn&&St.layers.test(K.layers)){const Xn=at.side;at.side=tn,at.needsUpdate=!0,kc(St,j,K,sn,at,Ae),at.side=Xn,at.needsUpdate=!0,qe=!0}}qe===!0&&(U.updateMultisampleRenderTarget(ce),U.updateRenderTargetMipmap(ce))}M.setRenderTarget(Me),M.setClearColor(T,B),He!==void 0&&(K.viewport=He),M.toneMapping=Se}function Do(D,X,j){const K=X.isScene===!0?X.overrideMaterial:null;for(let $=0,ce=D.length;$<ce;$++){const ge=D[$],Me=ge.object,Se=ge.geometry,He=K===null?ge.material:K,qe=ge.group;Me.layers.test(j.layers)&&kc(Me,X,j,Se,He,qe)}}function kc(D,X,j,K,$,ce){D.onBeforeRender(M,X,j,K,$,ce),D.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(M,X,j,K,D,ce),$.transparent===!0&&$.side===vn&&$.forceSinglePass===!1?($.side=tn,$.needsUpdate=!0,M.renderBufferDirect(j,X,K,$,D,ce),$.side=Pi,$.needsUpdate=!0,M.renderBufferDirect(j,X,K,$,D,ce),$.side=vn):M.renderBufferDirect(j,X,K,$,D,ce),D.onAfterRender(M,X,j,K,$,ce)}function Io(D,X,j){X.isScene!==!0&&(X=st);const K=Le.get(D),$=m.state.lights,ce=m.state.shadowsArray,ge=$.state.version,Me=we.getParameters(D,$.state,ce,X,j),Se=we.getProgramCacheKey(Me);let He=K.programs;K.environment=D.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(D.isMeshStandardMaterial?G:R).get(D.envMap||K.environment),K.envMapRotation=K.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,He===void 0&&(D.addEventListener("dispose",We),He=new Map,K.programs=He);let qe=He.get(Se);if(qe!==void 0){if(K.currentProgram===qe&&K.lightsStateVersion===ge)return Rc(D,Me),qe}else Me.uniforms=we.getUniforms(D),D.onBeforeCompile(Me,M),qe=we.acquireProgram(Me,Se),He.set(Se,qe),K.uniforms=Me.uniforms;const Te=K.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Te.clippingPlanes=ae.uniform),Rc(D,Me),K.needsLights=Cf(D),K.lightsStateVersion=ge,K.needsLights&&(Te.ambientLightColor.value=$.state.ambient,Te.lightProbe.value=$.state.probe,Te.directionalLights.value=$.state.directional,Te.directionalLightShadows.value=$.state.directionalShadow,Te.spotLights.value=$.state.spot,Te.spotLightShadows.value=$.state.spotShadow,Te.rectAreaLights.value=$.state.rectArea,Te.ltc_1.value=$.state.rectAreaLTC1,Te.ltc_2.value=$.state.rectAreaLTC2,Te.pointLights.value=$.state.point,Te.pointLightShadows.value=$.state.pointShadow,Te.hemisphereLights.value=$.state.hemi,Te.directionalShadowMap.value=$.state.directionalShadowMap,Te.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Te.spotShadowMap.value=$.state.spotShadowMap,Te.spotLightMatrix.value=$.state.spotLightMatrix,Te.spotLightMap.value=$.state.spotLightMap,Te.pointShadowMap.value=$.state.pointShadowMap,Te.pointShadowMatrix.value=$.state.pointShadowMatrix),K.currentProgram=qe,K.uniformsList=null,qe}function Ac(D){if(D.uniformsList===null){const X=D.currentProgram.getUniforms();D.uniformsList=Mr.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function Rc(D,X){const j=Le.get(D);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Af(D,X,j,K,$){X.isScene!==!0&&(X=st),U.resetTextureUnits();const ce=X.fog,ge=K.isMeshStandardMaterial?X.environment:null,Me=k===null?M.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Hs,Se=(K.isMeshStandardMaterial?G:R).get(K.envMap||ge),He=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qe=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Te=!!j.morphAttributes.position,it=!!j.morphAttributes.normal,_t=!!j.morphAttributes.color;let St=ki;K.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(St=M.toneMapping);const sn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,at=sn!==void 0?sn.length:0,Ae=Le.get(K),Xn=m.state.lights;if(ee===!0&&(oe===!0||D!==y)){const yn=D===y&&K.id===b;ae.setState(K,D,yn)}let lt=!1;K.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Xn.state.version||Ae.outputColorSpace!==Me||$.isBatchedMesh&&Ae.batching===!1||!$.isBatchedMesh&&Ae.batching===!0||$.isBatchedMesh&&Ae.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ae.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ae.instancing===!1||!$.isInstancedMesh&&Ae.instancing===!0||$.isSkinnedMesh&&Ae.skinning===!1||!$.isSkinnedMesh&&Ae.skinning===!0||$.isInstancedMesh&&Ae.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ae.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ae.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ae.instancingMorph===!1&&$.morphTexture!==null||Ae.envMap!==Se||K.fog===!0&&Ae.fog!==ce||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ae.numPlanes||Ae.numIntersection!==ae.numIntersection)||Ae.vertexAlphas!==He||Ae.vertexTangents!==qe||Ae.morphTargets!==Te||Ae.morphNormals!==it||Ae.morphColors!==_t||Ae.toneMapping!==St||Ae.morphTargetsCount!==at)&&(lt=!0):(lt=!0,Ae.__version=K.version);let kn=Ae.currentProgram;lt===!0&&(kn=Io(K,X,$));let ss=!1,un=!1,qs=!1;const Tt=kn.getUniforms(),Fn=Ae.uniforms;if(De.useProgram(kn.program)&&(ss=!0,un=!0,qs=!0),K.id!==b&&(b=K.id,un=!0),ss||y!==D){De.buffers.depth.getReversed()?(re.copy(D.projectionMatrix),tm(re),nm(re),Tt.setValue(q,"projectionMatrix",re)):Tt.setValue(q,"projectionMatrix",D.projectionMatrix),Tt.setValue(q,"viewMatrix",D.matrixWorldInverse);const ui=Tt.map.cameraPosition;ui!==void 0&&ui.setValue(q,Re.setFromMatrixPosition(D.matrixWorld)),Ze.logarithmicDepthBuffer&&Tt.setValue(q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Tt.setValue(q,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,un=!0,qs=!0)}if($.isSkinnedMesh){Tt.setOptional(q,$,"bindMatrix"),Tt.setOptional(q,$,"bindMatrixInverse");const yn=$.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Tt.setValue(q,"boneTexture",yn.boneTexture,U))}$.isBatchedMesh&&(Tt.setOptional(q,$,"batchingTexture"),Tt.setValue(q,"batchingTexture",$._matricesTexture,U),Tt.setOptional(q,$,"batchingIdTexture"),Tt.setValue(q,"batchingIdTexture",$._indirectTexture,U),Tt.setOptional(q,$,"batchingColorTexture"),$._colorsTexture!==null&&Tt.setValue(q,"batchingColorTexture",$._colorsTexture,U));const Xs=j.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0)&&Fe.update($,j,kn),(un||Ae.receiveShadow!==$.receiveShadow)&&(Ae.receiveShadow=$.receiveShadow,Tt.setValue(q,"receiveShadow",$.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Fn.envMap.value=Se,Fn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(Fn.envMapIntensity.value=X.environmentIntensity),un&&(Tt.setValue(q,"toneMappingExposure",M.toneMappingExposure),Ae.needsLights&&Rf(Fn,qs),ce&&K.fog===!0&&he.refreshFogUniforms(Fn,ce),he.refreshMaterialUniforms(Fn,K,C,L,m.state.transmissionRenderTarget[D.id]),Mr.upload(q,Ac(Ae),Fn,U)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Mr.upload(q,Ac(Ae),Fn,U),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Tt.setValue(q,"center",$.center),Tt.setValue(q,"modelViewMatrix",$.modelViewMatrix),Tt.setValue(q,"normalMatrix",$.normalMatrix),Tt.setValue(q,"modelMatrix",$.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const yn=K.uniformsGroups;for(let ui=0,di=yn.length;ui<di;ui++){const Cc=yn[ui];V.update(Cc,kn),V.bind(Cc,kn)}}return kn}function Rf(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function Cf(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(D,X,j){Le.get(D.texture).__webglTexture=X,Le.get(D.depthTexture).__webglTexture=j;const K=Le.get(D);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||Ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,X){const j=Le.get(D);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(D,X=0,j=0){k=D,I=X,_=j;let K=!0,$=null,ce=!1,ge=!1;if(D){const Se=Le.get(D);if(Se.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(q.FRAMEBUFFER,null),K=!1;else if(Se.__webglFramebuffer===void 0)U.setupRenderTarget(D);else if(Se.__hasExternalTextures)U.rebindTextures(D,Le.get(D.texture).__webglTexture,Le.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Te=D.depthTexture;if(Se.__boundDepthTexture!==Te){if(Te!==null&&Le.has(Te)&&(D.width!==Te.image.width||D.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(D)}}const He=D.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ge=!0);const qe=Le.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(qe[X])?$=qe[X][j]:$=qe[X],ce=!0):D.samples>0&&U.useMultisampledRTT(D)===!1?$=Le.get(D).__webglMultisampledFramebuffer:Array.isArray(qe)?$=qe[j]:$=qe,P.copy(D.viewport),z.copy(D.scissor),O=D.scissorTest}else P.copy(ie).multiplyScalar(C).floor(),z.copy(le).multiplyScalar(C).floor(),O=_e;if(De.bindFramebuffer(q.FRAMEBUFFER,$)&&K&&De.drawBuffers(D,$),De.viewport(P),De.scissor(z),De.setScissorTest(O),ce){const Se=Le.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Se.__webglTexture,j)}else if(ge){const Se=Le.get(D.texture),He=X||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Se.__webglTexture,j||0,He)}b=-1},this.readRenderTargetPixels=function(D,X,j,K,$,ce,ge){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Le.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){De.bindFramebuffer(q.FRAMEBUFFER,Me);try{const Se=D.texture,He=Se.format,qe=Se.type;if(!Ze.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-K&&j>=0&&j<=D.height-$&&q.readPixels(X,j,K,$,Be.convert(He),Be.convert(qe),ce)}finally{const Se=k!==null?Le.get(k).__webglFramebuffer:null;De.bindFramebuffer(q.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(D,X,j,K,$,ce,ge){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Le.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){const Se=D.texture,He=Se.format,qe=Se.type;if(!Ze.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=D.width-K&&j>=0&&j<=D.height-$){De.bindFramebuffer(q.FRAMEBUFFER,Me);const Te=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Te),q.bufferData(q.PIXEL_PACK_BUFFER,ce.byteLength,q.STREAM_READ),q.readPixels(X,j,K,$,Be.convert(He),Be.convert(qe),0);const it=k!==null?Le.get(k).__webglFramebuffer:null;De.bindFramebuffer(q.FRAMEBUFFER,it);const _t=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await em(q,_t,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Te),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ce),q.deleteBuffer(Te),q.deleteSync(_t),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,X=null,j=0){D.isTexture!==!0&&(oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,D=arguments[1]);const K=Math.pow(2,-j),$=Math.floor(D.image.width*K),ce=Math.floor(D.image.height*K),ge=X!==null?X.x:0,Me=X!==null?X.y:0;U.setTexture2D(D,0),q.copyTexSubImage2D(q.TEXTURE_2D,j,0,0,ge,Me,$,ce),De.unbindTexture()},this.copyTextureToTexture=function(D,X,j=null,K=null,$=0){D.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,D=arguments[1],X=arguments[2],$=arguments[3]||0,j=null);let ce,ge,Me,Se,He,qe,Te,it,_t;const St=D.isCompressedTexture?D.mipmaps[$]:D.image;j!==null?(ce=j.max.x-j.min.x,ge=j.max.y-j.min.y,Me=j.isBox3?j.max.z-j.min.z:1,Se=j.min.x,He=j.min.y,qe=j.isBox3?j.min.z:0):(ce=St.width,ge=St.height,Me=St.depth||1,Se=0,He=0,qe=0),K!==null?(Te=K.x,it=K.y,_t=K.z):(Te=0,it=0,_t=0);const sn=Be.convert(X.format),at=Be.convert(X.type);let Ae;X.isData3DTexture?(U.setTexture3D(X,0),Ae=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(U.setTexture2DArray(X,0),Ae=q.TEXTURE_2D_ARRAY):(U.setTexture2D(X,0),Ae=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const Xn=q.getParameter(q.UNPACK_ROW_LENGTH),lt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),kn=q.getParameter(q.UNPACK_SKIP_PIXELS),ss=q.getParameter(q.UNPACK_SKIP_ROWS),un=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,St.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,St.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Se),q.pixelStorei(q.UNPACK_SKIP_ROWS,He),q.pixelStorei(q.UNPACK_SKIP_IMAGES,qe);const qs=D.isDataArrayTexture||D.isData3DTexture,Tt=X.isDataArrayTexture||X.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const Fn=Le.get(D),Xs=Le.get(X),yn=Le.get(Fn.__renderTarget),ui=Le.get(Xs.__renderTarget);De.bindFramebuffer(q.READ_FRAMEBUFFER,yn.__webglFramebuffer),De.bindFramebuffer(q.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let di=0;di<Me;di++)qs&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Le.get(D).__webglTexture,$,qe+di),D.isDepthTexture?(Tt&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Le.get(X).__webglTexture,$,_t+di),q.blitFramebuffer(Se,He,ce,ge,Te,it,ce,ge,q.DEPTH_BUFFER_BIT,q.NEAREST)):Tt?q.copyTexSubImage3D(Ae,$,Te,it,_t+di,Se,He,ce,ge):q.copyTexSubImage2D(Ae,$,Te,it,_t+di,Se,He,ce,ge);De.bindFramebuffer(q.READ_FRAMEBUFFER,null),De.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Tt?D.isDataTexture||D.isData3DTexture?q.texSubImage3D(Ae,$,Te,it,_t,ce,ge,Me,sn,at,St.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Ae,$,Te,it,_t,ce,ge,Me,sn,St.data):q.texSubImage3D(Ae,$,Te,it,_t,ce,ge,Me,sn,at,St):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,$,Te,it,ce,ge,sn,at,St.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,$,Te,it,St.width,St.height,sn,St.data):q.texSubImage2D(q.TEXTURE_2D,$,Te,it,ce,ge,sn,at,St);q.pixelStorei(q.UNPACK_ROW_LENGTH,Xn),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,lt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,kn),q.pixelStorei(q.UNPACK_SKIP_ROWS,ss),q.pixelStorei(q.UNPACK_SKIP_IMAGES,un),$===0&&X.generateMipmaps&&q.generateMipmap(Ae),De.unbindTexture()},this.copyTextureToTexture3D=function(D,X,j=null,K=null,$=0){return D.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,K=arguments[1]||null,D=arguments[2],X=arguments[3],$=arguments[4]||0),oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,X,j,K,$)},this.initRenderTarget=function(D){Le.get(D).__webglFramebuffer===void 0&&U.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?U.setTextureCube(D,0):D.isData3DTexture?U.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?U.setTexture2DArray(D,0):U.setTexture2D(D,0),De.unbindTexture()},this.resetState=function(){I=0,_=0,k=null,De.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class dc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class uy extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class md extends Jt{constructor(e=null,t=1,n=1,s,o,r,a,l,c=xn,h=xn,u,d){super(null,r,a,l,c,h,s,o,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ws=new nt,qh=new nt,ir=[],Xh=new es,dy=new nt,Js=new ot,Qs=new ts;class Cr extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),Xh.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(Xh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),Qs.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ws),qh.multiplyMatrices(n,ws),Js.matrixWorld=qh,Js.raycast(e,ir);for(let r=0,a=ir.length;r<a;r++){const l=ir[r];l.instanceId=o,l.object=this,t.push(l)}ir.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new md(new Float32Array(s*this.count),s,this.count,Vr,Dn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class gd extends ns{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pr=new H,Lr=new H,$h=new nt,eo=new lc,sr=new ts,Ta=new H,Yh=new H;class fy extends Ft{constructor(e=new Mt,t=new gd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)Pr.fromBufferAttribute(t,s-1),Lr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pr.distanceTo(Lr);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(s),sr.radius+=o,e.ray.intersectsSphere(sr)===!1)return;$h.copy(s).invert(),eo.copy(e.ray).applyMatrix4($h);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=c){const m=h.getX(x),A=h.getX(x+1),S=or(this,e,eo,l,m,A);S&&t.push(S)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(f),m=or(this,e,eo,l,x,p);m&&t.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=c){const m=or(this,e,eo,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){const x=or(this,e,eo,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function or(i,e,t,n,s,o){const r=i.geometry.attributes.position;if(Pr.fromBufferAttribute(r,s),Lr.fromBufferAttribute(r,o),t.distanceSqToSegment(Pr,Lr,Ta,Yh)>n)return;Ta.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ta);if(!(l<e.near||l>e.far))return{distance:l,point:Yh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const jh=new H,Kh=new H;class py extends fy{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)jh.fromBufferAttribute(t,s),Kh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jh.distanceTo(Kh);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Nl extends ns{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Zh=new nt,Ul=new lc,rr=new ts,ar=new H;class Jh extends Ft{constructor(e=new Mt,t=new Nl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),rr.radius+=o,e.ray.intersectsSphere(rr)===!1)return;Zh.copy(s).invert(),Ul.copy(e.ray).applyMatrix4(Zh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,x=f;g<x;g++){const p=c.getX(g);ar.fromBufferAttribute(u,p),Qh(ar,p,l,s,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,x=f;g<x;g++)ar.fromBufferAttribute(u,g),Qh(ar,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Qh(i,e,t,n,s,o,r){const a=Ul.distanceSqToPoint(i);if(a<t){const l=new H;Ul.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class vd extends Jt{constructor(e,t,n,s,o,r,a,l,c){super(e,t,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cn extends Mt{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const x=[],p=n/2;let m=0;A(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function A(){const M=new H,N=new H;let I=0;const _=(t-e)/n;for(let k=0;k<=o;k++){const b=[],y=k/o,P=y*(t-e)+e;for(let z=0;z<=s;z++){const O=z/s,T=O*l+a,B=Math.sin(T),v=Math.cos(T);N.x=P*B,N.y=-y*n+p,N.z=P*v,u.push(N.x,N.y,N.z),M.set(B,_,v).normalize(),d.push(M.x,M.y,M.z),f.push(O,1-y),b.push(g++)}x.push(b)}for(let k=0;k<s;k++)for(let b=0;b<o;b++){const y=x[b][k],P=x[b+1][k],z=x[b+1][k+1],O=x[b][k+1];(e>0||b!==0)&&(h.push(y,P,O),I+=3),(t>0||b!==o-1)&&(h.push(P,z,O),I+=3)}c.addGroup(m,I,0),m+=I}function S(M){const N=g,I=new ze,_=new H;let k=0;const b=M===!0?e:t,y=M===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*y,0),d.push(0,y,0),f.push(.5,.5),g++;const P=g;for(let z=0;z<=s;z++){const T=z/s*l+a,B=Math.cos(T),v=Math.sin(T);_.x=b*v,_.y=p*y,_.z=b*B,u.push(_.x,_.y,_.z),d.push(0,y,0),I.x=B*.5+.5,I.y=v*.5*y+.5,f.push(I.x,I.y),g++}for(let z=0;z<s;z++){const O=N+z,T=P+z;M===!0?h.push(T,T+1,O):h.push(T+1,T,O),k+=3}c.addGroup(m,k,M===!0?1:2),m+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ro extends cn{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Ro(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Co extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(o.slice(),3)),this.setAttribute("uv",new je(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){const S=new H,M=new H,N=new H;for(let I=0;I<t.length;I+=3)f(t[I+0],S),f(t[I+1],M),f(t[I+2],N),l(S,M,N,A)}function l(A,S,M,N){const I=N+1,_=[];for(let k=0;k<=I;k++){_[k]=[];const b=A.clone().lerp(M,k/I),y=S.clone().lerp(M,k/I),P=I-k;for(let z=0;z<=P;z++)z===0&&k===I?_[k][z]=b:_[k][z]=b.clone().lerp(y,z/P)}for(let k=0;k<I;k++)for(let b=0;b<2*(I-k)-1;b++){const y=Math.floor(b/2);b%2===0?(d(_[k][y+1]),d(_[k+1][y]),d(_[k][y])):(d(_[k][y+1]),d(_[k+1][y+1]),d(_[k+1][y]))}}function c(A){const S=new H;for(let M=0;M<o.length;M+=3)S.x=o[M+0],S.y=o[M+1],S.z=o[M+2],S.normalize().multiplyScalar(A),o[M+0]=S.x,o[M+1]=S.y,o[M+2]=S.z}function h(){const A=new H;for(let S=0;S<o.length;S+=3){A.x=o[S+0],A.y=o[S+1],A.z=o[S+2];const M=p(A)/2/Math.PI+.5,N=m(A)/Math.PI+.5;r.push(M,1-N)}g(),u()}function u(){for(let A=0;A<r.length;A+=6){const S=r[A+0],M=r[A+2],N=r[A+4],I=Math.max(S,M,N),_=Math.min(S,M,N);I>.9&&_<.1&&(S<.2&&(r[A+0]+=1),M<.2&&(r[A+2]+=1),N<.2&&(r[A+4]+=1))}}function d(A){o.push(A.x,A.y,A.z)}function f(A,S){const M=A*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){const A=new H,S=new H,M=new H,N=new H,I=new ze,_=new ze,k=new ze;for(let b=0,y=0;b<o.length;b+=9,y+=6){A.set(o[b+0],o[b+1],o[b+2]),S.set(o[b+3],o[b+4],o[b+5]),M.set(o[b+6],o[b+7],o[b+8]),I.set(r[y+0],r[y+1]),_.set(r[y+2],r[y+3]),k.set(r[y+4],r[y+5]),N.copy(A).add(S).add(M).divideScalar(3);const P=p(N);x(I,y+0,A,P),x(_,y+2,S,P),x(k,y+4,M,P)}}function x(A,S,M,N){N<0&&A.x===1&&(r[S]=A.x-1),M.x===0&&M.z===0&&(r[S]=N/2/Math.PI+.5)}function p(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.vertices,e.indices,e.radius,e.details)}}class fc extends Co{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fc(e.radius,e.detail)}}class Dr extends Co{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Dr(e.radius,e.detail)}}class ii extends Mt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new H,d=new H,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const A=[],S=m/n;let M=0;m===0&&r===0?M=.5/t:m===n&&l===Math.PI&&(M=-.5/t);for(let N=0;N<=t;N++){const I=N/t;u.x=-e*Math.cos(s+I*o)*Math.sin(r+S*a),u.y=e*Math.cos(r+S*a),u.z=e*Math.sin(s+I*o)*Math.sin(r+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(I+M,1-S),A.push(c++)}h.push(A)}for(let m=0;m<n;m++)for(let A=0;A<t;A++){const S=h[m][A+1],M=h[m][A],N=h[m+1][A],I=h[m+1][A+1];(m!==0||r>0)&&f.push(S,M,I),(m!==n-1||l<Math.PI)&&f.push(M,N,I)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pc extends Co{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pc(e.radius,e.detail)}}class wo extends Mt{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new H,u=new H,d=new H;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*o,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,A=(s+1)*f+g;r.push(x,p,A),r.push(p,m,A)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class my extends Wt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Ei extends ns{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mc extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class gy extends mc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ea=new nt,eu=new H,tu=new H;class xd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),Ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const nu=new nt,to=new H,ka=new H;class vy extends xd{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),to.setFromMatrixPosition(e.matrixWorld),n.position.copy(to),ka.copy(n.position),ka.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ka),n.updateMatrixWorld(),s.makeTranslation(-to.x,-to.y,-to.z),nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu)}}class xy extends mc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class yy extends xd{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wy extends mc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new yy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _y{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=iu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=iu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function iu(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ec);const Ps=Math.PI*2,ke=(i,e,t)=>i<e?e:i>t?t:i,Qe=(i,e,t)=>i+(e-i)*t,jt=(i,e,t)=>{const n=ke((t-i)/(e-i),0,1);return n*n*(3-2*n)};class Kt{state;constructor(e){this.state=e>>>0}next(){let e=this.state+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}}function ji(i,e){let t=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function Fl(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,o=e-n,r=s*s*(3-2*s),a=o*o*(3-2*o),l=ji(t,n),c=ji(t+1,n),h=ji(t,n+1),u=ji(t+1,n+1);return Qe(Qe(l,c,r),Qe(h,u,r),a)}function lr(i,e,t=4){let n=0,s=.5,o=0;for(let r=0;r<t;r++)n+=Fl(i,e)*s,o+=s,i=i*2.03+17.1,e=e*2.03-9.7,s*=.5;return n/o}class yd{handlers=new Map;on(e,t){let n=this.handlers.get(e);return n||this.handlers.set(e,n=new Set),n.add(t),()=>n.delete(t)}emit(e,t){this.handlers.get(e)?.forEach(n=>n(t))}}const su=i=>{const e=(i%24+24)%24,t=Math.floor(e),n=Math.floor((e-t)*60);return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`},by=i=>Math.floor(i/24)+1,wd={title:"TIDEWRIT — Ledger of the Long Ebb",description:"TIDEWRIT — Ledger of the Long Ebb. A 3D open-world economic drama on a tidal shelf where the sea is the clock, the map and the money."},_d={metres:"{n} m",metresPerHour:"{n} m/h"},bd={when:"day {day}, {clock}",notSoon:"not soon",spanHours:"{h} h {m}",spanMinutes:"{m} min"},Md={salt:{name:"Brine salt",unit:"sack",blurb:"Raked from the pans at ebb. The Shelf's oldest export.",amount:{one:"{count} sack of brine salt",other:"{count} sacks of brine salt"},units:{one:"{count} sack",other:"{count} sacks"}},kelp:{name:"Greenline kelp",unit:"bale",blurb:"Cut on the low beds. Flour, fuel and glass-ash.",amount:{one:"{count} bale of kelp",other:"{count} bales of kelp"},units:{one:"{count} bale",other:"{count} bales"}},fish:{name:"Drift fish",unit:"crate",blurb:"Netted on the flood. Spoils nobody's appetite.",amount:{one:"{count} crate of drift fish",other:"{count} crates of drift fish"},units:{one:"{count} crate",other:"{count} crates"}},bread:{name:"Kelp loaf",unit:"loaf",blurb:"What the Low Rows actually eat.",amount:{one:"{count} kelp loaf",other:"{count} kelp loaves"},units:{one:"{count} loaf",other:"{count} loaves"}},oil:{name:"Lamp oil",unit:"flask",blurb:"Rendered from the catch. Nights are long on the water.",amount:{one:"{count} flask of lamp oil",other:"{count} flasks of lamp oil"},units:{one:"{count} flask",other:"{count} flasks"}},timber:{name:"Stilt timber",unit:"baulk",blurb:"Nothing grows here. Every post comes by ship.",amount:{one:"{count} baulk of stilt timber",other:"{count} baulks of stilt timber"},units:{one:"{count} baulk",other:"{count} baulks"}},glass:{name:"Brineglass",unit:"pane",blurb:"Salt and kelp-ash, fired green. Ships sail in for it.",amount:{one:"{count} pane of brineglass",other:"{count} panes of brineglass"},units:{one:"{count} pane",other:"{count} panes"}}},Sd={exchange:"Sluicegate Exchange",cellar:"Exchange Cellar",bank:"The Sluice Bank",reevehall:"Tide-Reeve's Hall",glassworks:"Emberwell Glassworks",emberwellKilns:"Emberwell Kilns",bakery:"Tallow & Crumb",chandlery:"Wick & Render",carriers:"Carriers' Yard",town1:"Halloran House",town2:"Kiln Row",town3:"Clerks' Lodging",town4:"Reeve's House",deepdock:"Halloran Dock",tavern:"The Slack Water",row1:"No. 1 Low Rows",row2:"No. 2 Low Rows",row3:"No. 3 Low Rows",row4:"No. 4 Low Rows",row5:"No. 5 Low Rows",row6:"No. 6 Low Rows",row7:"No. 7 Low Rows",row8:"No. 8 Low Rows",emptySuffix:"(empty)",vask:"The Vask House",quay:"Low Rows Quay",quayshed:"Quay Shed",driftquay:"Drift Quay",kelpbeds:"Greenline Sheds",yard:"Rakers' Yard",yardshed:"Yard Salt-Loft",cot1:"Raker Cottage East",cot2:"Raker Cottage West",saltworks:"Combine Pans",mottpans:"Mott Pans",manor:"Mott Manor",light:"The Drycrown Light",hulk:"The Hulk"},Td={combine:{name:"Rakers' Combine",blurb:"A cooperative of salt rakers who own their pans in common."},mott:{name:"Mott Pans",blurb:"The bank's own saltworks, leased pan by pan."},kelpers:{name:"Greenline Cutters",blurb:"They walk out with the ebb and cut until the water takes their knees."},drifters:{name:"Low Rows Drift Fleet",blurb:"Flat boats that sit on the mud until the sea comes to fetch them."},halloran:{name:"Halloran Deepwater",blurb:"A family boat with a keel, which is to say, ambitions."},glass:{name:"Emberwell Glassworks",blurb:"The kilns that turn the Shelf's salt into something the world will pay for."},bakery:{name:"Tallow & Crumb",blurb:"Kelp-flour loaves, out of the oven before the first bell."},chandlery:{name:"Wick & Render",blurb:"Lamp oil, tallow, and the smell that comes with them."},carriers:{name:"Causeway Carriers",blurb:"They buy where it is cheap and arrive where it is dear — tide permitting."},tavern:{name:"The Slack Water",blurb:"Named for the quarter hour when the sea does nothing at all."},bank:{name:"The Sluice Bank",blurb:"Keeper of the Weir, issuer of scrip, landlord of half the Low Rows."},reeve:{name:"The Tide-Reeve's Hall",blurb:"Tithes, tide tables, and the keeping of the sea wall."},undertow:{name:"The Undertow",blurb:"No tithe, no questions, no receipts. Reachable when the sea allows."}},Ed={player:"You",bank:"The Sluice Bank",reeve:"The Tide-Reeve",public:"Small holders"},kd={combineForeman:"Combine foreman",raker:"Raker",panBoiler:"Pan-boiler",panOverseer:"Pan overseer",kelpMaster:"Kelp-master",cutter:"Cutter",fleetSkipper:"Fleet skipper",netter:"Netter",deckhand:"Deckhand",boatOwner:"Boat owner",mate:"Mate",glassmaster:"Glassmaster",blower:"Blower",kilnHand:"Kiln-hand",ashBurner:"Ash-burner",baker:"Baker",ovenHand:"Oven-hand",deliveryBoy:"Delivery boy",chandler:"Chandler",renderer:"Renderer",headCarrier:"Head carrier",carrier:"Carrier",tavernKeeper:"Tavern-keeper",potGirl:"Pot-girl",governor:"Governor of the Bank",ledgerClerk:"Ledger clerk",teller:"Teller",tideReeve:"Tide-Reeve",lightkeeper:"Lightkeeper",broker:"Broker of the Hulk",lookout:"Lookout"},Ad={buyHouse:"to buy the house out from under the landlord",keelBoat:"a keel boat, one day",daughter:"to see the daughter apprenticed at the glassworks",oweNobody:"to owe nobody by the next long moon",stall:"a stall at the Exchange",dryFloor:"a dry floor, mostly",leave:"to leave the Shelf before the knees go",outEarn:"to out-earn the neighbours and have them know it",quietWinter:"a quiet winter",payBoat:"to pay off the boat",brother:"to get the brother out of the bank's books"},Rd={frugal:"frugal",proud:"proud",warm:"warm",sly:"sly",anxious:"anxious"},Cd={honouredOldNote:"honoured an old note",honoured:"honoured a note",dishonoured:"dishonoured a note",delivered:"delivered",letDown:"let them down",lentMoney:"lent money",repaid:"repaid",gift:"a gift",raisedRent:"raised the rent",easedRent:"eased the rent",mendedRoof:"mended the roof",damp:"the damp",raisedWages:"raised wages",cutWages:"cut wages",gaveWork:"gave work",heardWell:"heard well of you",boughtDeed:"bought the deed"},Pd={noDeal:"{place} does not deal in {goodLower}.",satchelFull:"Your satchel is full.",nothingLeft:"Nothing left on the boards.",notEnoughCoin:"Not enough coin.",bought:"Bought {units} for {cost} marks.",notEnoughScrip:"Not enough scrip at today's rate.",paperRefused:"The dealer will not take that much of your paper.",boughtScrip:"Bought {units} for {scrip} scrip (worth {worth}).",boughtPaper:"Bought {units} against a note for {face} marks, due in three days.",noneToSell:"You have none to sell.",dealerBroke:"The dealer is out of coin.",sold:"Sold {units} for {revenue} marks.",harvested:"+{amount}",notLending:"The Bank is not lending while there is a queue at the window.",overLimit:"The Bank will advance you {limit} at most.",tooSmall:"Too small to be worth the ink.",borrowed:{one:"The clerk counts out {amount} in Sluice scrip, due in {count} day.",other:"The clerk counts out {amount} in Sluice scrip, due in {count} days."},noLoan:"No such loan.",repayInScrip:"Loans are repaid in scrip. Buy some at the window first.",loanCleared:"Loan cleared. The clerk strikes your name from the page.",repaid:"Repaid {scrip} scrip.",noScrip:"You hold no scrip.",windowShutToday:'"The window is shut for today." Word of that will travel.',scripToCoin:"{scrip} scrip → {coin} marks.",noCoin:"You have no coin.",coinToScrip:"{coin} marks → {scrip} scrip.",noCoinDeposit:"You have no coin to deposit.",windowShut:"The window is shut.",deposited:"Deposited {amount} marks.",nothingDeposited:"Nothing on deposit.",cannotPayOut:"The Bank cannot pay you out today.",withdrew:"Withdrew {amount} marks.",lienAlreadyCleared:"The lien is already cleared.",lienNeedCoin:"You need {amount} marks in coin. The Bank does not take its own scrip for this.",lienCleared:"The lien is cleared.",noHouse:"No such house.",nobodySelling:"Nobody is selling that many.",needMarks:"You need {amount} marks.",sharesHeld:"You now hold {pct}% of {place}.",notThatMany:"You do not hold that many.",noBuyers:"No buyers on the floor today.",sharesSold:"Sold {pct}% for {amount} marks.",needMajority:"You need a majority to set the wage.",wageLean:"{place} now pays lean wages.",wageFair:"{place} now pays fair wages.",wageGenerous:"{place} now pays generous wages.",stillTrading:"That house is still trading.",reopenCost:"Reopening {place} takes {amount} marks of working capital.",reopened:"You own 70% of {place}.",notForSale:"Not for sale.",neverForSale:"That is not for sale at any price you can name.",deedCost:"The deed costs {amount} marks in coin.",deedSigned:"Deed signed: {place}.",notYourDeed:"That deed is not yours.",lienFirst:"The Bank holds a lien on this house. Clear it first.",bankNotBuying:"The Bank is not buying property today.",plotSold:"Sold {place} to the Bank for {amount} marks.",alreadySound:"Sound as the day it was raised.",waitForWater:"Wait for the water to leave.",repairTimber:"Repairs need {amount} in your satchel.",repairLabour:"Labour will cost {amount} marks.",repaired:"{place} is sound again.",noCoverWet:"The Bank does not insure a house that is already under water.",noCover:"The Bank is writing no cover.",coverWritten:"Flood cover written: {premium} marks a day at present odds.",coverCancelled:"Cover cancelled.",noRentThere:"You cannot set rent there.",rentSet:"Rent at {place} is now {rent} a day.",noStore:"You have no store there.",loftFull:"Nothing to put in, or the loft is full.",stored:"Stored {amount}.",nothingToTake:"Nothing to take, or your satchel is full.",took:"Took {amount}.",noVaskPaper:"They hold no Vask paper.",noteTooDear:"The note is for {amount} marks. You do not have it.",oldNotePaid:"The note is paid. They fold it once and hand it back to you.",noNote:"No such note.",noteRedeemed:"Note redeemed early. That gets noticed.",notThatMuchCoin:"You do not have that much coin.",lent:"Lent {amount} marks to {name}; {owed} due in three days.",noneToGive:"You have none to give.",gifted:"{name} takes the {goodLower}.",jobGone:"That job is gone.",needGoods:"You need {amount}.",delivered:"Delivered. {name} pays {amount} marks.",jobTaken:"Taken: {amount} to {place}.",noBed:"There is nowhere to lie down here.",roomCost:"A room is {amount} marks.",wokeMaking:"You wake at {clock} on day {day}. The sea stands at {level} and is making.",wokeFalling:"You wake at {clock} on day {day}. The sea stands at {level} and is falling.",saveUnreadable:"That save could not be read."},Ld={weatherBreaking:"The weather is breaking. The surge is going out of the water.",stormWarning:"Storm glass is falling. The Reeve warns of a surge of {surge} m on top of the tide.",overSill:"The sea is over the sill at {place}.",coverPays:"Flood cover on {place} pays out {amount} marks.",bankQueue:"There is a queue at the Sluice Bank window. People want coin for their scrip.",queueGone:"The queue at the Bank has gone home. Scrip is passing again.",bankShut:"The Sluice Bank has shut its window. Deposits are cut.",bankShutLoss:"The Sluice Bank has shut its window. Deposits are cut; you lose {amount} marks.",bankReopens:"The Sluice Bank reopens under the Reeve's seal.",shipTrades:"A trade ship clears the Weir: timber landed, {amount} marks of glass and salt taken aboard.",shipTooDear:"A trade ship lands timber but finds Shelf prices too dear and sails half empty.",letGo:"{place} lets {name} go.",hired:"{name} takes a place at {place}.",poached:"{name} leaves {from} for better pay at {place}.",shoal:"A shoal runs into the bay. The Quay is knee-deep in fish.",strike:"The Rakers' Combine downs rakes. No salt from the common pans until tomorrow night.",fair:"Springtide Fair: lamps on every boardwalk, and nobody is counting loaves.",bankrupt:"{place} is bankrupt. The Bank holds what is left.",titheUp:"The Reeve borrows from the Bank and raises the tithe to {pct}%.",titheDown:"The Hall is flush. The tithe eases to {pct}%.",loanPastDue:"A loan of yours is past due. The Bank adds its penalty and makes a note of you.",noteDishonoured:"A note with your name on it was presented and not paid. People will hear.",partPaid:"{name} could only pay {amount} of what they owe you, and asks for two more days.",paidBack:"{name} has paid you back in full.",coverLapses:"Flood cover on {place} lapses: the premium went unpaid.",lienForeclosed:"The lien has fallen due unpaid. The Vask house is the Bank's now, and you are its tenant.",missedDelivery:"You missed the delivery for {name}.",lienPaid:"The lien on the Vask house is paid in full. The deed is yours, clean.",reopens:"{place} reopens under new ownership: yours.",deedHeld:"You hold the deed to {place}.",oldNoteHonoured:"You honoured a dead Vask note held by {name}. People are talking about it.",movedIn:"{names} move into No. 8 Low Rows. There is a lamp in the window for the first time in a year.",drownedSeen:"Word is going round the Quay that a Vask has been seen out on the Drowned Quarter at the bottom of the ebb.",gatesOpen:"The Weir gates are open on the flood. The Low Rows will not drown this spring — and paper secured on drowned houses is suddenly worth very little.",weirHeld:"A Vask holds the Weir. The gates stand on the old order, tolls are payable to the holder, and Vask paper is passing like coin.",gatesSold:'The Bank announces "improvements to the gate regime". Flood cover in the Low Rows is to cost more this spring.'},Dd={pageFound:"Ledger page found: {title}",newChapter:"New chapter: {title}",favourAsked:"A favour asked: {title}",chapterClosed:"Chapter closed: {title}",favourDone:"Favour done: {title}"},Id={deliver:"Deliver {amount}",home:"Home",mudskate:"Your mudskate",weir:"The Weir",lowRows:"The Low Rows",flats:"The Flats",drycrown:"Drycrown",sluicegate:"Sluicegate",sill:"sill {sill}",legend:{sea:"Sea today at {level}",tidal:"Ground the tide takes",mine:"Your deeds",wet:"Flooded now",mark:"The ledger points here",north:"North is up. Dashed roads drown."}},Nd={m1:{title:"A House on Stilts",summary:"Your mother, Tamsin Vask, is dead. She left you a house over the mud in the Low Rows, and the debt that stands against it.",objectives:["Find the Vask house at the east end of the Low Rows boardwalk","Read the notice on the deed post at the foot of its gangway","Speak to the ledger clerk at the Sluice Bank, in town (by day)"]},m2:{title:"First Ebb",summary:"Everything here is earned at low water. The Rakers' Combine lets strangers glean the common pans — if they can cross the Causeway before the sea shuts it.",objectives:["Cross the Causeway and speak to Harrow Tem at the Rakers' Yard","Rake 6 sacks of salt from the pans while they stand bare","Sell salt at any market","Tell Harrow how you got on"]},m3:{title:"A Name Worth Something",summary:"On the Shelf a person can issue notes like a bank can — if anyone will take them. Yours trade at pennies, because your mother's went unpaid. That can be changed, one note at a time.",objectives:["Honour one of your mother's old notes (ask people who knew her)","Buy something at a market with a note of your own (tender: paper)","See a note of yours paid — when it falls due, or early at the Bank","Speak to Odalys Brenn again"]},m4:{title:"What the Low Water Shows",summary:"There is a quarter of the old town the sea took. It stands clear of the water only at the bottom of a spring ebb — a little while, twice a day, for two or three days in seven. Your mother kept her true books there.",objectives:["Wait for a spring ebb (the Almanac shows them) and reach the Drowned Quarter","Find the old Vask counting house and open the strongbox"]},m5:{title:"The Gate Ledger",summary:"A third of the Weir is yours by writ. Whatever the Bank has been doing with the gates, it has been writing it down: banks always do. The gallery runs through the heart of the dam.",objectives:["Enter the Weir gallery by the doorway in the west end of the dam","Read the gate ledger beside the console","Decide whom to tell: Harrow Tem, Reeve Pell Arrow, Sabe Quill — or Governor Mott himself"]},m6:{title:"Whose Tide",summary:"Three levers, six gates, and a writ that says you may. Whatever you do at the console, the whole Shelf will price it in by morning.",objectives:["Go to the gate console in the Weir gallery and choose"]},s1:{title:"Oil for the Light",summary:"Wren Dask keeps the Drycrown Light on three flasks a week when it needs four. He knew your mother.",objectives:["Bring Wren Dask 4 flasks of lamp oil (he keeps the light from dusk to morning)"]},s2:{title:"Maud's Flour",summary:"Kelp is the Low Rows' flour, and the bakery is short of it.",objectives:["Bring Maud Kettering 8 bales of kelp"]},s3:{title:"The Empty House",summary:"No. 8 Low Rows has stood empty since the Bank put the last family out. Tobin Kettering knows two cutters who would rent a dry floor.",objectives:["Buy the deed to No. 8 Low Rows","Repair it (timber and labour) until it is sound"]}},Ud={p1:{title:"Last entry",where:"In the Vask house",text:"Ione — if you are reading this the house is yours and so is what stands against it. Do not be ashamed of the notes. Every one of them was good when I wrote it. Ask yourself who gained when they went bad. — T.V."},p2:{title:"The Reckoning Stones",where:"On the high moor",text:"Nine stones, one for each metre of the highest tide anyone living has seen. I measured them against the Weir scale. The ninth stone is new. Somebody is very sure the sea is going to get higher, and has been sure for six years."},p3:{title:"The high cistern",where:"At the moor cistern",text:"The old gauge here reads the true tide: no gates between this water and the moon. I have logged it every spring for two years. The Low Rows floods a hand higher than this gauge says it should. A hand is the difference between a wet floor and a lost house."},p4:{title:"What Wren remembers",where:"From the lightkeeper",text:'"They can foreclose a house, Wren. They cannot foreclose a tide." She said it the night before she died, and then she said: if my girl ever comes, tell her I kept the real books where the Bank cannot walk.'},p5:{title:"A loaf at any tide",where:"From Maud Kettering",text:`One of Tamsin's notes, kept flat in a recipe book. Not marks: "Good for one loaf at any tide, in any year." Maud says half the Rows ate on these the winter the pans failed. The Bank called it unlicensed issue. Maud calls it the only money that ever meant what it said.`},p6:{title:"The writ",where:"The strongbox in the Drowned Quarter",text:'"Know all by these presents that one third part of the Weir, its gates, its gallery and its tolls, stands to the bearer Vask and the heirs of Vask, as it has since the stone was laid." The Bank does not own the Weir. It keeps it. Those are different words.'},p7:{title:"The gate ledger",where:"The Weir gallery",text:`Six years of springs. On each: GATES SHUT ON THE FLOOD, where the standing order says open. Beside each: a house number in the Low Rows, and "lien called". The hand is small and exact. It is the hand that wrote out your mother's debt for you on your first morning.`}},Fd={open:{title:"Let It Run",text:`You throw all three levers. Under your feet the gates grind up into the stone and the harbour, for the first time in six years, drinks the whole flood.

The Low Rows will still get wet floors. They will not lose them. By morning there is a queue at the Bank window that reaches the Exchange steps: paper secured on drowned houses is not worth much when the houses stop drowning.

Nobody owns the tide tonight. The ledger stays open — the Shelf is yours to live in.`},hold:{title:"Keep the Wheel",text:`You set the gates by the standing order, lock the console, and put the key on a cord round your neck where your mother's was.

A third of the Weir is yours by writ, and the hand on the levers is yours by fact. Ships will pay their tolls to a Vask. Your notes will pass at the Quay like coin, because the sea itself stands behind them.

It is exactly what Aurel Mott would have done. You will have to decide, every spring, whether you are different.`},sell:{title:"Mott's Price",text:`You put the writ on the Governor's desk and he puts fifteen hundred marks beside it, in coin, counted twice.

The gate ledger goes into his fire. The gates stay shut on the flood. You are, as of this morning, one of the richest people on the Shelf, and you know to the hand how high the water will stand in every house in the Low Rows.

Your mother's notes were good when she wrote them. You find you still have one, in your coat.`}},Od={hints:{marks:"{amount} marks",plusMarks:"+{amount} marks",backIn3Days:"{amount} back in 3 days"},common:{payNote:"You hold one of my mother's notes. I want to pay it.",payNoteThanks:`"Tamsin wrote that for a winter's bread. I never thought to see it made good."`,haveYour:"I have your {amount}.",onTheDay:'"On the day, too."',lend:"You look short. I could lend you {amount} marks.",lendThanks:'"I will not forget it. Three days."',work:"How is the work?",news:"What do you hear?",giftBread:"Here — take a loaf.",giftFish:"Here — take a crate.",giftThanks:'"I will remember that."',bye:"Good tide to you.",stepBack:"Step back.",leaveIt:"Leave it.",comeBackLower:"Come back at a lower ebb.",closeIt:"Close it.",notYet:"Not yet.",leaveItThere:"Leave it there."},odalys:{askHouse:"I am Ione Vask. I have come about my mother's house.",intro:`"Tamsin Vask's girl." She does not look up until she has finished the line she is writing. "Your mother died owing this Bank four hundred marks. The house on stilts is what stands behind it. The lien falls due at midnight on the eighth day — in coin. The Governor does not take his own scrip for liens."

She turns the ledger so you can read it. The hand is small and exact.

"Her notes still turn up, you know. Dead paper. People keep them in drawers, the way you keep a tooth."`,howFind:"How am I to find four hundred marks in eight days?",howFindReply:`"The way anyone here finds anything: at low water. Harrow Tem at the Rakers' Yard lets strangers glean the common pans. Cross the Causeway while it is dry — the Almanac will tell you when. And Miss Vask: salt is cheap where it is raked and dear where it is not. The sea decides which is which."`,ifNot:"And if I cannot?",ifNotReply:`"Then the house is the Bank's and you are its tenant, at four marks a day. It is not the worst thing. Half the Low Rows lives that way." A pause. "It is how the other half will, too, sooner or later."`,paperAgain:"People are taking my paper again.",countingHouse:`"I had noticed. I notice everything that passes this window." She caps her pen. "Your mother's notes did not go bad because she was careless, Miss Vask. They went bad in a single week, six springs ago, and afterwards the books that would have shown why could not be found.

She did not keep them here. She kept them in the old Vask counting house — in the quarter the sea took. It stands clear at the bottom of a spring ebb and at no other time. I would look for a strongbox. I would not tell the Governor I had looked."`,why:"Why are you telling me this?",whyReply:'"Because I am a ledger clerk," she says, "and I cannot abide a set of books that does not balance."',ledgerInHand:"The gate ledger is in your hand, Odalys.",confession:`She is quiet for the length of a held breath.

"Yes. I kept the false book because he paid me to, and I hid your mother's true one because I could not bring myself to burn it. And every spring since, when Vask paper went for pennies, I bought it. All of it I could find." She unlocks a drawer. It is full of notes in your mother's hand. "Two hundred marks at face. If the Weir is yours, these are worth more than this Bank. I always meant them for you. I also always meant to be rich. You may decide which of those I get."`,debt:"Then they are a debt I owe you, like any other.",debtReply:'"Spoken like an issuer." She almost smiles. "Pay me when you can. Or do not, and see what the Rows makes of a Vask who defaults twice."',watched:"You watched those houses drown.",watchedReply:'"I counted them," she says. "It is the only thing I know how to do."',whoToTell:"What will you do when I show this to someone?",whoToTellReply:'"Whatever the books require. I would start with the Reeve if you want law, Harrow Tem if you want justice, and Sabe Quill if you want money. I would not start with the Governor unless you have already decided what you are worth."'},harrow:{glean:"The clerk at the Bank said you let strangers glean.",gleanCustom:`"The clerk at the Bank." He spits, neatly, off the edge of the boards. "Aye. Custom of the common pans: a stranger may take ten sacks an ebb from the east corner and no more. We are watching, and we can all count to ten.

Wait for the pans to stand bare — the staves out there are banded by the metre; the pans dry at about the half-mark below the red. Then rake. Hold your hand to it; salt does not jump into a sack. Sell here, or carry it to town if the Causeway has been shut a while: they pay better for what they could not get."`,understood:"Ten sacks an ebb. Understood.",understoodReply:'"Your mother held a share in these pans, once. Before." He goes back to his rake. "Mind the water behind you. It comes back faster than it left."',raked:"I raked. I sold. I have salt in my boots.",rakedReply:`"You rake like a clerk. But you rake." He jerks his chin east. "Tamsin's old mudskate has been rotting under your house six years. I had the lads put a new runner on her this morning. She will plane on water and on wet mud and on nothing else — put her on dry ground and you will be carrying her. She is on the strand below your gangway."`,ledger:"Harrow. Look at this. Six years of springs.",ledgerReply:'He reads it twice, slowly, moving his lips. Then he closes it very gently, like something that might go off. "Twenty-two houses. I carried furniture out of nine of them." He looks at the Weir. "Then we open them. All of them. Let the harbour drink what it was built to drink. The Combine will stand on that dam with you, girl. Go and throw the levers."'},pell:{ledger:"Reeve. The Bank has been setting the gates against the Low Rows.",ledgerReply:`He goes grey. "I signed those foreclosures. Every one came with a tide table attached, and the tide table was — God. It was right. It was right because they made it right." He straightens his coat. "I can seal the Bank's books by noon. But the standing order for the gates is the Weir-holder's to set, not mine. If that writ is good, it is yours. Set them by the order and hold them, and the Hall will back you."`,whatDo:"What does a Tide-Reeve actually do?",whatDoReply:`"Collects the tithe — {tithe} in the hundred this week — keeps the sea wall, pays the dole, and publishes the tide table that everyone's rent, wage and mortgage is written against. If the table is wrong, everything is wrong. So the table is never wrong." He says it like a prayer.`},sabe:{ledger:"What is this worth to the Undertow?",ledgerReply:`Sabe reads the way other people eat. "Oh, this is lovely. This is the Governor's neck in a neat hand." A purse lands on the plank between you. "That is for letting me read it first. Now — a third of the Weir. I know captains who would rather pay their tolls to a Vask than to a bank, and I know which of them carry cargo the Reeve never sees. Hold that console, Ione. Open it and you are a hero for a week. Hold it and you are a house."`,place:"What is this place?",placeReply:`"A ship that stopped. We buy what the tithe makes dear and sell what the Reeve does not need to hear about. No scrip — I do not hold other people's promises — and no paper but our own. You can walk out to us on the shoal at a low ebb, or sail any time. Do not be seen coming straight from the Hall."`},aurel:{ledger:"Governor. I have read the gate ledger. And I hold the Vask third.",ledgerReply:'He does you the courtesy of not pretending. "Then you know what the Low Rows is, Miss Vask. It is collateral. It always was; I merely stopped waiting for the weather." He writes a figure and turns it toward you. "Fifteen hundred marks, coin, for the writ and the book. You could buy the Exchange. Or you may go and play with the levers and find out what this town does to people who make its money worthless. Come to the console when you have decided who you are."',daughter:"I am Tamsin Vask's daughter.",daughterReply:'"I know who you are. Your mother believed a promise was worth what the person was worth. I believe it is worth what stands behind it. One of us died owing four hundred marks." He is not unkind about it. "Pay the lien, Miss Vask, and we need never speak again."'},wren:{knew:"You knew my mother.",knewReply:`"Tamsin? She used to bring me oil when the Hall's allowance ran short. The light eats four flasks a week and they pay me for three." He looks at the lamp room the way you look at a child with a cough. "Bring me four flasks, Ione, and I will tell you what she told me the night before she died. I have been keeping it eleven years. It is heavy."`,oil:"Four flasks of lamp oil, Wren.",oilReply:'He fills the reservoir before he says a word. Then: "She said: they can foreclose a house, Wren, they cannot foreclose a tide. And she said if her girl ever came, to send her where the water keeps its own books — the Reckoning Stones on the moor, and the high cistern past the mills. I never understood it. I think you are about to."'},maud:{short:"You look like someone short of something.",shortReply:`"Kelp. Always kelp. It is {price} a bale at the Exchange and the cutters only work when the beds stand bare. Bring me eight bales and I will pay over the board price — and I have something of your mother's you should see."`,kelp:"Eight bales of kelp for the ovens.",kelpReply:'"Bless your wet feet." She counts coin into your hand, then takes a recipe book down and opens it at a pressed note. "Read that. That is what money looked like before the Bank explained to us what money was."',kelpHint:"{amount} → {pay} marks"},tobin:{no8:"Who lives at No. 8?",no8Reply:'"Nobody. Not since the Bank put the Arlecks out after the spring flood. It is rotting and the Bank will take {price} marks for it today — less after the next flood, if you have the nerve to wait. Mend it and I know two cutters sleeping four to a room who would pay rent for a dry floor."'}},Bd={stones:{title:"The Reckoning Stones",text:`Nine standing stones in a ring, each a little taller than the last, each cut with a year. The custom is one stone for every metre of the highest tide anyone living has seen.

Eight are furred with lichen. The ninth is clean, pale, and six years old.`},cistern:{title:"The high cistern",text:`A brass gauge, older than the Bank, fed by a culvert straight from the open sea: no gates between this water and the moon. Today it reads a range of {range} either side of the mean.

Someone has scratched a column of small figures into the stone beside it, spring after spring. The last entries are in your mother's hand.`},strongbox:{title:"The strongbox",empty:"Empty now, and open to the sea. The barnacles will have the hinges by summer.",underWater:"It is under water. You can feel the lid with your foot. You cannot work the hasp without drowning.",seized:"An iron box, bolted to the flagstones of a roofless room. The hasp is seized with six years of salt. You would need to know there was a reason to break it.",open:`The hasp gives on the third blow.

Inside, wrapped in oilcloth and dry as the day it was folded: a ledger in your mother's hand, every Vask note ever issued and what stood behind it — and under the ledger, a single sheet with a seal the size of your palm.

"One third part of the Weir, its gates, its gallery and its tolls, to the bearer Vask."

Behind you, quite softly, the tide turns.`,take:"Take the writ and the ledger. Go — the water is coming."},gateLedger:{lockedTitle:"A ledger on a desk",locked:"A heavy book, chained to its desk and locked with a brass clasp stamped SLUICE BANK. Whatever it records, it is not for the public.",title:"The gate ledger",known:"You know what it says. You could recite the house numbers.",read:`The writ opens the clasp: a holder may inspect the gates' book.

Six years of spring tides. The standing order — framed on the wall above you — says OPEN ON THE FLOOD, so the harbour takes the surge. The ledger says, in a small exact hand, spring after spring: GATES SHUT ON THE FLOOD.

With the gates shut the bore has nowhere to go but along the shore and into the Low Rows. Beside each entry: a house number, and two words. "Lien called."

You know the hand. It wrote out your mother's debt for you on your first morning.`,take:"Take the ledger."},bell:{title:"The tide bell",text:"Bronze, green at the lip, hung where the whole Shelf can hear it. It is rung at every high and every low water: the one sound here that every wage, rent and loan is written against.",nextHigh:"Next high water at {t1} ({l1}); then low at {t2}.",nextLow:"Next low water at {t1} ({l1}); then high at {t2}."},console:{title:"The gate console",after:"Three brass levers, set as you left them. The gates are {state}.",setOpen:"open to the flood",setHold:"on the standing order, under your key",setSold:"the Bank's again",chained:"Three brass levers, chained through the handles. A plate: BY WRIT OF THE HOLDERS ONLY.",nobodyTold:`The writ would open the chain. Your hand is on it.

But whatever you do here, the whole Shelf will wake up to it — and you have told nobody what you found. Somebody should know why, before the water changes.`,allyHarrow:"Harrow Tem and forty rakers are standing on the dam above you.",allyReeve:"The Reeve's seal is already on the Bank's door.",allySabe:"Sabe Quill's boats are lying off the gates, lamps shuttered.",allyMott:"Governor Mott is waiting at the far end of the gallery with a strongbox and two porters.",ready:`The chain falls away. Three levers; six gates; the sea leaning on the other side of the stone. {who}

The standing order hangs framed on the wall: OPEN ON THE FLOOD. Beneath it, the false book. In your coat, the writ.`,open:"Throw all three. Open every gate and let it run.",openHint:"Lower floods. The Bank's paper burns.",hold:"Set the gates by the order — and keep the key.",holdHint:"You become the Weir-holder.",sell:"Take Mott's fifteen hundred and walk away.",sellHint:"+{amount} marks. The Rows keeps drowning."}},zd={intro:{proud:"{role}. {first} will do. And you are the Vask girl — it is in the jaw.",warm:"You will be Tamsin Vask's daughter. I am {first}. Mind the boards, they are slick after the ebb.",frugal:"{name}. If this is about money, I have none; if it is about work, ask the tide.",sly:"Well. A Vask, walking about in daylight. {first}. I hear things, if you ever need things heard.",anxious:"Oh — you are her. The daughter. I am {first}. Is it true about the lien? No. Not my business."},memory:{honouredOldNote:["I kept that note of your mother's eleven years. You paid it at face. I have told everyone.","Tamsin's paper, paid by Tamsin's girl. I did not expect to live to see it."],honoured:["Your note came due and the coin was there. That is rarer than you would think."],dishonoured:["My note. Your name on it. Unpaid. I have not forgotten and I will not.","I took your paper in good faith. Do not ask me to take it again."],delivered:["That delivery came when it was needed. I remember who brought it."],letDown:["You said you would bring it. You did not bring it."],lentMoney:["I have not forgotten the loan. Nor when it falls due."],repaid:["We are square, you and I. I like being square."],gift:["You did not have to do that. I noticed that you did."],raisedRent:["The rent went up. We noticed whose name is on the deed."],easedRent:["You eased the rent. There is a candle in the window for you, if you want it."],mendedRoof:["The roof is sound and the floor is dry. First time in three winters."],damp:["The floor has been wet since the last spring tide. Landlords are all one landlord."],raisedWages:["The wage went up when you took the house over. People work differently for that."],cutWages:["You cut the wage. I know the sum to the half-mark."],gaveWork:["I had no place anywhere until you opened the doors again."],heardWell:["My people speak well of you. On the Shelf that is most of what there is."],boughtDeed:["You paid a fair price for the deed. I have no complaint."]},greet:{fond1:"Ione. Good. Sit a moment, the sea is not going anywhere it has not been.",fond2:"There she is. A Vask who pays. Say it quietly or everyone will want one.",cold1:"I have nothing for you.",cold2:"Vask. Keep walking.",thin1:"You find me on a thin day. Say what you need.",thin2:"I have eaten better. What is it?",rising1:"Water is making. Say it quick or say it walking.",rising2:"Flood is on its way. What do you need?",falling1:"Ebb is running. Good hour for talking.",falling2:"Low water soon. What can I do for you?"},work:{noPlace:"No place anywhere. The Hall gives {dole} a day and a loaf is {loaf}. Work that sum out.",strike:"Rakes are down. Nobody touches the common pans until the Combine says so.",bareGround:"The ground is bare and we are on it. {units} so far today.",boatsOut:{one:"The water is in and the boats are out. {count} crate landed.",other:"The water is in and the boats are out. {count} crates landed."},waitEbb:"Nothing to do until the water goes",waitFlood:"Nothing to do until the water comes",lowAt:" — low is at {time}",highAt:" — high is at {time}",idle:"{wait}{when}. We are paid by the day and worked by the sea.",idleFor:"We are standing idle for want of {good}. The Causeway has a lot to answer for.",turningOut:"{place} is turning out {units} today.",hauling:"Causeway is dry, so we are hauling. Buy at the Yard, sell in town, back before the water.",causewayUnder:"Causeway is under. Salt stays at the Yard and the town pays for the privilege.",bank:"Scrip stands at {scrip} to the mark and money costs {rate} in the hundred by the week.",reeveKept:"The tithe is {tithe} in the hundred and the Hall holds {chest} marks. The sea wall is kept.",reeveNotKept:"The tithe is {tithe} in the hundred and the Hall holds {chest} marks. The sea wall is not being kept, and I would not sleep low this spring.",living:"It is a living. Most days.",wage:"Wage is {wage} a day; a loaf is {loaf}.",red:"The books have been red all week. Someone will be let go, and we all know how to count.",doingWell:"The house is doing well. Not that it reaches us quickly."},gossip:{bankShut:"The Bank window is shut. My sister had forty marks in there. Had.",bankRun:"There is a queue at the Bank and I intend to be in it. Coin is coin; scrip is a promise from Aurel Mott.",scripFalling:"Nobody takes scrip at par any more. {rate} to the mark at the Exchange this morning, and falling.",paperGood:"They are taking Vask paper at the Quay again. Your mother would have laughed.",paperBad:"I heard a dealer took a note of yours. I hope he likes it; he will have it a long time.",wetHouse:"{place} had the sea in over the sill again. It is always the same houses, and always the Bank's.",storm:"Storm glass is falling. Surge on a spring tide is how people lose floors.",causewayShut:"Causeway is shut. Salt is {town} in town and {yard} at the Yard, for anyone with a boat and a spine.",friendJobless:"{name} has no place since they were let go. Proud, though. Will not take a loaf from me.",friendHungry:"{name} is not eating right. Wage does not stretch the way it did.",friendLikes:"{name} speaks well of you. I am making up my own mind.",friendDislikes:"{name} says you are not to be trusted. I am making up my own mind.",heard:"Have you heard? {news}",deadHouse:"{place} is shut and the Bank holds the keys. Someone with coin could open it again. Not me.",want:"What I want? {goal}. I have {amount} marks toward it."}},Hd={almanac:"Reading the almanac",sounding:"Sounding the flats",raising:"Raising the Low Rows",seaIn:"Letting the sea in",sowing:"Sowing reed and kelp",waking:"Waking the Low Rows",lowWater:"Low water"},Gd={intro1:"On the Shelf the sea leaves twice a day. Everything anyone owns is whatever it leaves behind.",intro2:"The houses stand on stilts. Rent is set by how often the floor gets wet.",intro3:"The Sluice Bank keeps the Weir, issues the scrip, and holds the liens.",intro4:"Your mother died owing four hundred marks. She left you the house, the debt, and her name — which here is a kind of money."},Vd={weir:"The Weir",sluicegate:"Sluicegate",lowRows:"The Low Rows",yard:"The Rakers' Yard",pans:"The Salt Pans",drowned:"The Drowned Quarter",drycrown:"Drycrown",hulk:"The Hulk",flats:"The Flats",moor:"The High Moor",strand:"The Strand"},Wd={highWater:"High water — {level}. The tide has turned.",lowWater:"Low water — {level}. The tide has turned.",flooding:"{place} is flooding.",runStarted:"A run on the Sluice Bank has begun.",runOver:"The run on the Bank is over.",notePaid:"Your note for {amount} marks was presented and paid.",noteUnpaid:"A note of yours was presented — and you could not pay it.",welcome:"Tab opens your ledger. E to use, F to board. Watch the tide gauge.",saveFailed:"Could not write the save: browser storage is full or blocked.",mudskate:"The mudskate is yours: on the strand below the Vask house. F to board.",tideBehind:"The water is making behind you. Get to high ground.",rescued:"The drift fleet fished you out off the Quay. Three hours gone.",rescuedLost:{one:"The drift fleet fished you out off the Quay — without your {count} unit of cargo. Three hours gone.",other:"The drift fleet fished you out off the Quay — without your {count} units of cargo. Three hours gone."},gleaned:"+{amount} ({load}/{cap})"},qd={stepOff:"Step off the mudskate",board:"Board the mudskate",talk:"Talk to {who}",trade:"Trade at {place}",bank:"The Bank window",deed:"Deed post — {place}",notices:"Read the notices",rakeSalt:"Hold to rake salt",cutKelp:"Hold to cut kelp",priseGlass:"Hold to prise out old brineglass",gleanLeft:{one:"{action} · {count} left this ebb",other:"{action} · {count} left this ebb"},custom:"The Combine's custom: no more this ebb",points:{vask:"Your bed",tavern:"Take a room at the Slack Water",weir:"The gate console",gateledger:"The gate ledger",bell:"The tide bell",strongbox:"A strongbox, bolted to the floor",stones:"The Reckoning Stones",cistern:"The high cistern"}},Xd={nothingToShow:"Nothing to show.",unreadable:"This page of the book could not be read.",unreadableLedger:"This page of the ledger could not be read."},$d={groundTitle:"The ground you stand on",sea:"The Sea",ledger:"Ledger",compass:{n:"N",ne:"NE",e:"E",se:"SE",s:"S",sw:"SW",w:"W",nw:"NW"},markTitle:"Where the ledger points",coin:"Coin",scrip:"Scrip",yourName:"Your name",satchel:"Satchel",breath:"Breath",hintBook:" book · ",hintMap:" map · ",hintJournal:" journal · ",hintLedger:" ledger",holdToSkip:" hold to skip",slack:"slack",flooding:"▲ flooding {rate}",ebbing:"▼ ebbing {rate}",hw:"HW",lw:"LW",afloat:"Afloat on the skimmer.",outOfDepth:"Out of your depth.",highGround:"High ground. The sea does not come here.",driesIn:"This ground dries in {span}",floodsIn:"This ground floods in {span}",underForDays:"Under water for days.",dryForDays:"Dry for days.",day:"Day {day}",onTheMark:"{rate} on the mark",glean:{one:"glean {count}",other:"glean {count}"}},Yd={springs:"Springs",neaps:"Neaps",making:"Making",takingOff:"Taking off"},jd={stormSurge:"Storm · surge {surge}",storm:"Storm",rain:"Rain",mist:"Sea mist",blowing:"Blowing",fair:"Fair"},Kd={subtitle:"Ledger of the Long Ebb",tagline:"The sea is the clock, the map and the money.",newGame:"New game",load:"Load",howPlayed:"How it is played",autosave:"Autosave",slot:"Slot {n}",slotInfo:"day {day}, {clock} · worth {worth}",empty:"Empty",overwrite:"Overwrite",saveHere:"Save here",onTheShelf:"On the Shelf",afterWeir:"After the Weir",freeTide:"Free tide"},Zd={title:"Slack water",subtitle:"The world is holding its breath.",save:"Save",quit:"Quit to menu"},Jd={closes:"The ledger closes",goOn:"Go on living on the Shelf"},Qd={qualityAria:"Graphics quality",quality_low:"low",quality_medium:"medium",quality_high:"high",picture:"Picture",quality:"Quality",fov:"Field of view",sound:"Sound",master:"Master",music:"Music",effects:"Effects",handPace:"Hand & pace",sensitivity:"Mouse sensitivity",invertY:"Invert vertical look",timeScale:"Speed of the day",hints:"Show key hints"},ef={mouse:"Mouse",walk:"walk",run:"run",jump:"jump",look:"look",use:"use / talk / rake",board:"board the skimmer",book:"the book",panels:"map · journal · ledger",pause:"pause"},tf={intro:"You are Ione Vask, come home to a stilt house with a lien on it and a name nobody will take at the counter. On the Shelf the sea decides what is land, what is work and what a promise is worth. Read the tide. Keep your word, or learn exactly what it costs not to.",credits:"An original game. World, simulation, sound and interface generated in code — no borrowed assets."},nf={title:"The Book of Ione Vask",stamp:"day {day} · {clock} · sea {sea}",tabs:{ledger:"Ledger",almanac:"Almanac",markets:"Markets",houses:"Houses",people:"People",map:"Map",journal:"Journal",satchel:"Satchel"}},sf={lines:{coin:"Coin",scrip:"Sluice scrip",deposit:"On deposit",goods:"Goods",deeds:"Deeds",shares:"Shares",owedToYou:"Owed to you",bankLoans:"Bank loans (scrip)",notesOut:"Your notes outstanding",lien:"Lien on the Vask house"},total:"Total",netWorth:"Net worth",namePasses:"Your name passes at",dealersTake:"Dealers will take",more:"{amount} more",bankLend:"Bank would lend",standing:"Standing",standingLine:"Bank {bank} · Combine {combine} · Reeve {reeve} · Undertow {undertow}",have:"What you have",owe:"What you owe",netWorthChart:"Net worth, by day",lienBanner:"Lien on the Vask house: {amount} marks in coin, due {due} ({left}). Pay it at the Bank.",left:"{span} left",pastDue:"past due",bankLoans:"Bank loans",loanNo:"No. {n}",none:"None.",notes:"Notes in your name",dishonoured:"dishonoured",redeem:"Redeem",noPaper:"No paper of yours is out.",owedToYou:"Owed to you",nobodyOwes:"Nobody owes you.",shares:"Shares",noShares:"You hold no shares. See Houses.",deeds:"Deeds",flooded:" — flooded",perDay:"{amount}/d",noDeeds:"You hold no deeds.",col:{loan:"Loan",owedScrip:"Owed (scrip)",ratePerWeek:"Rate /wk",due:"Due",heldBy:"Held by",face:"Face",by:"By",lent:"Lent",toComeBack:"To come back",house:"House",youHold:"You hold",worth:"Worth",itsProfit:"Its profit /day",yourCut:"Your cut /day",property:"Property",sill:"Sill",value:"Value",rentPerDay:"Rent /day",condition:"Condition",cover:"Cover"}},of={now:"now",beyond:"beyond",seaNow:"Sea now",longMoon:"Long moon",weather:"Weather",surge:"Surge on the tide",wind:"Wind",gates:"Weir gates",gatesBank:"as the Bank sets them",gatesOpened:"opened",coming:"The coming three days",highLow:"High and low water",col:{when:"When",height:"Height"},highWater:"High water",lowWater:"Low water",causeway:"Causeway to the Yard",underTwoDays:"Under water for the next two days.",overSill:"Over the sill at the next peak ({peak})",sillBy:" · sill {sill} · by {by}",allDry:"Nothing. Every sill stays dry through the next day.",forecastNote:"The forecast assumes the present weather holds. A falling storm-glass adds its surge to every figure here."},rf={costOfLiving:"Cost of living",money:"Money on the Shelf",tithe:"Tithe",chest:"Reeve's chest",outOfWork:"Out of work",causeway:"Causeway",open:"open",underWater:"under water",midPrices:"Mid prices, all four boards",col:{good:"Good",gap:"Gap",youHold:"You hold"},legend:"Green is the cheapest board, red the dearest. The Hulk pays no tithe and asks no questions.",dayByDay:"The Shelf, day by day",scripRate:"Scrip rate",outOfWorkPct:"Out of work %",gini:"Inequality (Gini)",bankRate:"Bank rate % /wk",yourName:"Your name"},af={intro:"Every house on the Shelf keeps books. Half of a day's profit is paid out to its owners; a majority sets the wage.",makes:{carriers:"carriage between boards",tavern:"drink and talk",bank:"credit",reeve:"order, of a kind",undertow:"what the tithe misses"},lean:"lean",generous:"generous",yours:"yours",bankrupt:"bankrupt",makesLabel:"Makes",hands:"Hands",wage:"Wage",profit:"Profit /day",coin:"Coin",owesBank:"Owes the Bank",worksEbb:"Works at ebb",worksFlood:"Works on the flood",reopen:"Reopen it · {amount} marks",buy:"Buy {pct}",sell:"Sell {pct}",policyLean:"Lean",policyFair:"Fair",policyGenerous:"Generous"},lf={nobody:"You have met nobody yet. Walk the boardwalks; people here talk to those who stop.",known:"{met} of {count} people on the Shelf know your face. What one thinks of you leaks, slowly, to friends and kin.",oldNoteTitle:"Still holds one of your mother's dead notes",oldNote:"Vask note {amount}",owesYou:"owes you {amount}",line:"{role} · {house} · {trait} · wants {goal}",outOfWorkLower:"out of work",outOfWork:"Out of work",thinksOfYou:"Thinks of you",opinionOf:"{value} of ±100",gettingBy:"Getting by",dayShort:"d{day}",remembers:"remembers: {what}",noMemory:"Has nothing particular to remember you by."},cf={inHand:"What is in hand",theLedger:"the ledger",aFavour:"a favour",state_done:"done",state_failed:"failed",nothing:"Nothing written here yet.",pages:"Pages of the Vask ledger · {found} of {count}",pagesHint:"Your mother's ledger came to you with pages cut out. They are somewhere on the Shelf — some of them only when the sea allows."},hf={carrying:"Carrying",worth:"Worth at the Exchange",gleanLeft:"Gleaning left this ebb",harvested:"Raked and cut, all told",inSatchel:"In the satchel",col:{count:"Count",exchangePays:"Exchange pays",worth:"Worth",loft:"Loft",holding:"Holding",sill:"Sill",state:"State"},empty:"Empty. The flats are free to anyone who can read a tide table.",lofts:"In your lofts",loftEmpty:"empty",spoiling:"flooded — spoiling",dry:"dry"},uf={short:{exchange:"Exch.",yard:"Yard",quay:"Quay",hulk:"Hulk"},tender:{coin:"Coin",coinNote:"{amount} marks",scrip:"Sluice scrip",paper:"Your own note",paperNote:"{rate} on the mark · up to {limit}",coinShort:"coin",scripShort:"scrip",paperShort:"paper"},market:{tithed:"Tithe {tithe} to the Reeve on every purchase · dealer's turn {turn}",untithed:"No tithe, no receipts · dealer's turn {turn}",payWith:"Pay with",stockTitle:"{stock} on the boards, {usual} is usual",buy:"Buy",max:"Max",sell:"Sell",all:"All",quote:"{n} for {price} {tender}",satchel:"Satchel",dealerCoin:"Dealer's coin",sea:"Sea",cwOpen:"open · shuts in {span}",cwUnder:"under water · {span}",col:{onBoards:"On the boards",trend:"Trend",theyPay:"They pay",theyAsk:"They ask",elsewhere:"Elsewhere"},nothing:"Nothing is traded here today.",note:"Prices move with every sack bought or sold. Green elsewhere means dearer there — carry it. A note in your own name falls due in three days, in coin."},bank:{sub:"Keeper of the Weir, issuer of scrip. Loans are written and repaid in scrip; liens are paid in coin.",failed:"The window is shut. The Bank has failed; deposits are cut and nothing is being paid out.",run:"There is a queue at the window. Holders are turning scrip into coin and the Bank is not lending.",scripPasses:"Scrip passes at",reserves:"Reserves",confidence:"Confidence",lendingRate:"Lending rate",perWeek:"{rate} /wk",yourCoin:"Your coin",yourScrip:"Your scrip",onDeposit:"On deposit",lienTitle:"The lien on the Vask house",owedInCoin:"Owed in coin:",due:"due {when}",payLien:"Pay the lien",days:{one:"{count} day",other:"{count} days"},toRepay:"≈ {amount} scrip to repay",borrow:"Borrow",advance:"The Bank will advance you up to {limit} in scrip at {rate} a week, against your deeds, shares, deposit and standing.",amount:"Amount",takeLoan:"Take the loan",owe:"What you owe the Bank",inMarks:"In marks today",repaySome:"Repay {amount}",repayAll:"Repay all",oweNothing:"You owe the Bank nothing.",window:"At the window",deposit:"Deposit coin",depositTitle:"Earns {rate} a week — while the Bank stands",withdraw:"Withdraw",coinToScrip:"Coin → scrip",coinToScripTitle:"1 mark buys {amount} scrip",scripToCoin:"Scrip → coin",scripToCoinTitle:"1 scrip pays {amount} marks — out of the Bank's reserves",drainNote:"Every scrip you cash drains the Bank's reserves. Enough of that, from enough people, is a run.",dishonouredGrowing:"dishonoured — growing",redeemNow:"Redeem now",nameNote:"Your name passes at {rate} on the mark. Notes honoured — early, especially — raise it. One dishonoured undoes five paid."},plot:{post:"Deed post",bare:"The post is bare. No deed is registered here.",sub:"{kind} · deed held by {owner}",kind:{home:"Dwelling",shop:"Shop",works:"Works",store:"Store-loft"},sill:"Sill stands at",peak:"Peak in 24 h",dry:"Dry, next 3 days",waterLeaves:"Water leaves in",nextFlood:"Next flood",notThisMoon:"not this moon",timesFlooded:"Times flooded",cover:"Flood cover",coverWritten:"written",coverNone:"none",wetBanner:"The sea is over the sill. Every hour of this costs the house.",livesHere:"Who lives here",worksHere:"Who works here",hands:{one:"{count} hand",other:"{count} hands"},notMet:"Someone you have not met",behindRent:", behind on rent",nobody:"Nobody. The boards are swelling.",asking:"Asking",marksInCoin:"marks in coin",buyDeed:"Buy the deed",sound:"Sound",repair:"Repair · {timber} timber + {marks} marks",cancelCover:"Cancel flood cover",writeCover:"Write flood cover · {amount} /day",coverTitle:"Priced each midnight on the coming day's odds. Pays for repairs when the water leaves.",sellBank:"Sell to the Bank · {amount}",rent:"Rent",deed:"The deed",lienNote:"The Bank holds a lien of {amount} on this house, due {due}."},loft:{store1:"Store 1",storeAll:"Store all",take1:"Take 1",takeAll:"Take all",title:"The loft · {used} / {cap}",inLoft:"In the loft",empty:"Empty loft, empty satchel.",note:"Goods in a flooded loft spoil by the hour. Buy when the boards are full, sell when the causeway is shut."},rest:{title:"Rest",bedCost:"{amount} marks for the bed",wake:"You wake",seaThen:"The sea then",slack:"slack",light:"Light",day:"day",dark:"dark",hoursShort:"{h} h",intro:"The world does not wait while you sleep. Tides turn, wages are paid, notes fall due.",hours:"Hours",sleep:"Sleep"},notices:{title:"The Notice Board",sub:"Carrying work, by the tide. And what the Shelf is saying.",for:"for {who}",someone:"someone",handOver:"Hand over",need:"Need {n}",take:"Take the job",work:"Carrying work",col:{wanted:"Wanted",deliverTo:"Deliver to",by:"By",pays:"Pays"},noWork:"No work posted. Come back after midnight.",missed:"A job taken and missed is remembered by the one who posted it.",heard:"Heard on the Shelf",quiet:"Quiet. Give it a day."}},df={firstFigures:"first figures at midnight",day:"day {day}",metresShort:"{n}m",causeway:"causeway",lowRowsSills:"Low Rows sills",whereYouStand:"where you stand"},ff={meta:wd,units:_d,time:bd,goods:Md,places:Sd,firms:Td,owners:Ed,roles:kd,goals:Ad,traits:Rd,memory:Cd,results:Pd,news:Ld,story:Dd,map:Id,missions:Nd,pages:Ud,endings:Fd,dlg:Od,lore:Bd,social:zd,loading:Hd,cine:Gd,districts:Vd,toasts:Wd,prompts:qd,ui:Xd,hud:$d,moon:Yd,weather:jd,menu:Kd,pause:Zd,ending:Jd,settings:Qd,controls:ef,about:tf,book:nf,ledger:sf,almanac:of,markets:rf,houses:af,people:lf,journal:cf,satchel:hf,ctx:uf,charts:df},My=Object.freeze(Object.defineProperty({__proto__:null,about:tf,almanac:of,book:nf,charts:df,cine:Gd,controls:ef,ctx:uf,default:ff,districts:Vd,dlg:Od,ending:Jd,endings:Fd,firms:Td,goals:Ad,goods:Md,houses:af,hud:$d,journal:cf,ledger:sf,loading:Hd,lore:Bd,map:Id,markets:rf,memory:Cd,menu:Kd,meta:wd,missions:Nd,moon:Yd,news:Ld,owners:Ed,pages:Ud,pause:Zd,people:lf,places:Sd,prompts:qd,results:Pd,roles:kd,satchel:hf,settings:Qd,social:zd,story:Dd,time:bd,toasts:Wd,traits:Rd,ui:Xd,units:_d,weather:jd},Symbol.toStringTag,{value:"Module"})),w=zf("tidewrit"),Sy=Object.assign({"../../../i18n/locales/tidewrit/en.json":ff}),Aa=Object.values(Sy)[0]??{},Ol=i=>Aa[i]&&typeof Aa[i]=="object"?Aa[i]:{},ue=(i,e=0)=>ko(i,{minimumFractionDigits:e,maximumFractionDigits:e}),Ty=i=>{if(!Number.isFinite(i))return"—";const e=Math.abs(i),t=e>=100?0:1;return(i<0?"−":"")+ko(e,{minimumFractionDigits:t,maximumFractionDigits:t,useGrouping:e>=1e3})},pf=(i,e=0)=>Number.isFinite(i)?ko(i,{style:"percent",minimumFractionDigits:e,maximumFractionDigits:e}):"—",Ey=i=>(i>=0?"+":"−")+w("units.metres",{n:ue(Math.abs(i),1)}),Ir=i=>w("units.metres",{n:ue(i,1)}),_o=i=>ko(i,{minimumIntegerDigits:2,useGrouping:!1}),Ji=i=>{const e=(i%24+24)%24,t=Math.floor(e);return`${_o(t)}:${_o(Math.floor((e-t)*60))}`},ky=i=>{const e=/^(\d+):(\d+)$/.exec(i);return e?`${_o(Number(e[1]))}:${_o(Number(e[2]))}`:i},Ai=i=>w(`goods.${i}.name`),Ay=i=>w(`goods.${i}.unit`),Bl=i=>w(`goods.${i}.blurb`),Ki=(i,e)=>w(`goods.${i}.amount`,{count:e}),zl=(i,e)=>w(`goods.${i}.units`,{count:e});let _s=null;function Ry(){if(_s)return _s;_s=new Map;for(const[i,e]of Object.entries(Ol("places")))typeof e=="string"&&_s.set(e,`places.${i}`);for(const[i,e]of Object.entries(Ol("firms")))typeof e=="object"&&typeof e.name=="string"&&_s.set(e.name,`firms.${i}.name`);return _s}function Zt(i){const e=/ \(empty\)$/.test(i),t=e?i.replace(/ \(empty\)$/,""):i,n=Ry().get(t),s=n?w(n):t;return e?`${s} ${w("places.emptySuffix")}`:s}const co=i=>Zl(`tidewrit:firms.${i.id}.name`)?w(`firms.${i.id}.name`):i.name,Cy=i=>Zl(`tidewrit:firms.${i.id}.blurb`)?w(`firms.${i.id}.blurb`):i.blurb,Nr=(i,e)=>Zl(`tidewrit:places.${i}`)?w(`places.${i}`):e;function Ls(i,e){return e==="player"||e==="bank"||e==="reeve"||e==="public"?w(`owners.${e}`):Zt(i.ownerName(e))}const ou={"Combine foreman":"combineForeman",Raker:"raker","Pan-boiler":"panBoiler","Pan overseer":"panOverseer","Kelp-master":"kelpMaster",Cutter:"cutter","Fleet skipper":"fleetSkipper",Netter:"netter",Deckhand:"deckhand","Boat owner":"boatOwner",Mate:"mate",Glassmaster:"glassmaster",Blower:"blower","Kiln-hand":"kilnHand","Ash-burner":"ashBurner",Baker:"baker","Oven-hand":"ovenHand","Delivery boy":"deliveryBoy",Chandler:"chandler",Renderer:"renderer","Head carrier":"headCarrier",Carrier:"carrier","Tavern-keeper":"tavernKeeper","Pot-girl":"potGirl","Governor of the Bank":"governor","Ledger clerk":"ledgerClerk",Teller:"teller","Tide-Reeve":"tideReeve",Lightkeeper:"lightkeeper","Broker of the Hulk":"broker",Lookout:"lookout"},Po=i=>ou[i]?w(`roles.${ou[i]}`):i,Py=["buyHouse","keelBoat","daughter","oweNobody","stall","dryFloor","leave","outEarn","quietWinter","payBoat","brother"],mf=(i,e)=>{const t=i.indexOf(e);return t>=0?w(`goals.${Py[t]}`):e},Hl={"honoured old note":"honouredOldNote",honoured:"honoured",dishonoured:"dishonoured",delivered:"delivered","let down":"letDown","lent money":"lentMoney",repaid:"repaid",gift:"gift","raised rent":"raisedRent","eased rent":"easedRent","mended roof":"mendedRoof",damp:"damp","raised wages":"raisedWages","cut wages":"cutWages","gave work":"gaveWork","heard well of you":"heardWell","bought deed":"boughtDeed"},Ly=i=>Hl[i],Dy=i=>Hl[i]?w(`memory.${Hl[i]}`):i;function zn(i){return i.key?w(`results.${i.key}`,Iy(i.params)):i.msg}function Iy(i){const e={};if(!i)return e;const t=i.good;for(const[n,s]of Object.entries(i))n==="good"?(e.good=Ai(s),e.goodLower=e.good.toLocaleLowerCase(lo())):n==="place"?e.place=Zt(String(s)):typeof s=="number"&&n!=="count"?e[n]=Number.isInteger(s)?ue(s):ue(s,1):e[n]=s;return t&&typeof i.qty=="number"&&(e.amount=Ki(t,i.qty),e.units=zl(t,i.qty)),e}let no=null;const Ny=i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function Uy(){if(no)return no;no=[];for(const[i,e]of Object.entries(Ol("news"))){if(typeof e!="string")continue;const t=[],n=e.split(/(\{\w+\})/).map(s=>{const o=/^\{(\w+)\}$/.exec(s);return o?(t.push(o[1]),"(.+?)"):Ny(s)}).join("");no.push({key:`news.${i}`,re:new RegExp(`^${n}$`),vars:t})}return no}function Fy(i,e){return/^-?\d+(\.\d+)?$/.test(e)?ue(Number(e),e.includes(".")?e.split(".")[1].length:0):i==="names"?Gf(e.split(" and ").map(Zt)):Zt(e)}const cr=new Map;function Ur(i){const e=`${lo()}|${i}`,t=cr.get(e);if(t!==void 0)return t;let n=i;for(const s of Uy()){const o=s.re.exec(i);if(!o)continue;const r={};s.vars.forEach((a,l)=>r[a]=Fy(a,o[l+1])),n=w(s.key,r);break}return cr.size>400&&cr.clear(),cr.set(e,n),n}const Oy=i=>Hf(i,{dateStyle:"medium",timeStyle:"short"}),mn=i=>w("time.when",{day:Math.floor(i/24)+1,clock:Ji(i)});function Mi(i){if(!Number.isFinite(i))return w("time.notSoon");const e=Math.max(0,Math.round(i*60)),t=Math.floor(e/60),n=e%60;return t?w("time.spanHours",{h:ue(t),m:_o(n)}):w("time.spanMinutes",{m:ue(n)})}const Ss=i=>typeof i=="function"?i():i,Z=(i,e)=>()=>{if(!e)return w(i);const t={};for(const[n,s]of Object.entries(e))t[n]=typeof s=="function"?s():s;return w(i,t)},Lt=(i,e=0)=>()=>ue(i,e),ao=(...i)=>()=>i.map(Ss).join(" "),Je=(i,e,t,n,s,o,r)=>({id:i,kind:e,x:t,z:n,rot:s,label:o,node:r}),hr=Math.PI/2,io=-Math.PI/2,yi=Math.PI,Fr=[Je("exchange","markethall",170,-115,0,"Sluicegate Exchange","t_ex"),Je("cellar","cellar",207,-128,0,"Exchange Cellar","t_ex"),Je("bank","bank",250,-192,0,"The Sluice Bank","t_ne"),Je("reevehall","hall",110,-197,0,"Tide-Reeve's Hall","t_nw"),Je("glassworks","glassworks",300,-98,io,"Emberwell Glassworks","t_e"),Je("bakery","bakery",118,-76,0,"Tallow & Crumb","t_bak"),Je("chandlery","chandlery",216,-62,0,"Wick & Render","t_s"),Je("carriers","carriers",72,-140,hr,"Carriers' Yard","t_w"),Je("town1","townhouse",312,-160,io,"Halloran House","t_e"),Je("town2","townhouse",256,-112,io,"Kiln Row","t_e"),Je("town3","townhouse",178,-196,0,"Clerks' Lodging","t_n"),Je("town4","townhouse",58,-196,0,"Reeve's House","t_nw"),Je("deepdock","jetty",344,-70,hr,"Halloran Dock","dock"),Je("tavern","tavern",30,-34,0,"The Slack Water","tav"),Je("row1","stilt",-250,-36,0,"No. 1 Low Rows","lr4"),Je("row2","stilt",-250,16,yi,"No. 2 Low Rows","lr4"),Je("row3","stilt",-190,-36,0,"No. 3 Low Rows","lr3"),Je("row4","stilt",-190,16,yi,"No. 4 Low Rows","lr3"),Je("row5","stilt",-130,-36,0,"No. 5 Low Rows","lr2"),Je("row6","stilt",-130,16,yi,"No. 6 Low Rows","lr2"),Je("row7","stilt",-70,-36,0,"No. 7 Low Rows","lr1"),Je("row8","stilt",-70,16,yi,"No. 8 Low Rows","lr1"),Je("vask","stilt",-22,14,yi,"The Vask House","lr_e"),Je("quay","quaymarket",-160,34,yi,"Low Rows Quay","lr_quay"),Je("quayshed","shed",-100,38,yi,"Quay Shed","lr_quay"),Je("driftquay","jetty",-218,44,0,"Drift Quay","lr_quay"),Je("kelpbeds","shed",-42,44,yi,"Greenline Sheds","lr_e"),Je("yard","yardmarket",-468,50,0,"Rakers' Yard","yard"),Je("yardshed","shed",-436,78,io,"Yard Salt-Loft","yard"),Je("cot1","cottage",-512,36,hr,"Raker Cottage East","yard"),Je("cot2","cottage",-500,84,hr,"Raker Cottage West","yard"),Je("saltworks","saltworks",-520,150,0,"Combine Pans","pans"),Je("mottpans","saltworks",-410,160,0,"Mott Pans","pans"),Je("manor","manor",600,-150,io,"Mott Manor","head_n"),Je("light","lighthouse",604,104,0,"The Drycrown Light","head_s"),Je("hulk","hulk",420,330,.5,"The Hulk","hulk")],pn=Object.fromEntries(Fr.map(i=>[i.id,i])),bt={spawn:{x:-8,z:-10},weirWest:{x:350,z:50},weirGallery:{x:433,z:50},drowned:{x:60,z:400},countingHouse:{x:72,z:408},kelpField:{x:-90,z:215},panField:{x:-465,z:195},cistern:{x:-300,z:-470},stones:{x:-60,z:-430},skimmer:{x:-6,z:30}},xt={x0:350,x1:516,z:50,top:10,gallery:5.7},Vn=[[190,-130,150,95,9.5,28],[-128,-10,152,46,.7,16],[-470,60,70,46,3,14],[-465,190,118,62,-.6,22],[60,400,86,66,-3.9,26],[432,-40,74,78,-7,14],[600,-40,62,170,26,34],[420,330,34,34,-1.8,26],[30,-34,20,16,4.6,12],[338,50,9,9,5.8,13]],gf=[[-285,0,-400,50,.6,5],[350,64,416,300,-1.8,5]],mt=(i,e,t)=>({id:i,x:e,z:t}),Gl=[mt("t_ex",170,-98),mt("t_w",88,-128),mt("t_nw",100,-178),mt("t_n",178,-176),mt("t_ne",250,-172),mt("t_e",286,-128),mt("t_se",286,-76),mt("t_s",216,-46),mt("t_bak",124,-60),mt("dock",336,-70),mt("slope",280,-8),mt("weirW",346,50),mt("weirE",520,50),mt("head_s",590,80),mt("head_n",584,-130),mt("tav",36,-22),mt("lr_e",-4,-10),mt("lr1",-70,-10),mt("lr2",-130,-10),mt("lr3",-190,-10),mt("lr4",-250,-10),mt("lr_quay",-160,26),mt("cw1",-285,0),mt("cw2",-400,50),mt("yard",-456,58),mt("pans",-468,132),mt("hulkpath",384,190),mt("hulk",412,312)],ai=Object.fromEntries(Gl.map(i=>[i.id,i])),By=[["t_ex","t_w",99],["t_ex","t_n",99],["t_ex","t_s",99],["t_ex","t_bak",99],["t_ex","t_e",99],["t_w","t_nw",99],["t_w","t_bak",99],["t_nw","t_n",99],["t_n","t_ne",99],["t_ne","t_e",99],["t_e","t_se",99],["t_se","t_s",99],["t_se","dock",99],["t_s","slope",99],["slope","weirW",99],["weirW","weirE",99],["weirE","head_s",99],["head_s","head_n",99],["t_bak","tav",99],["t_s","tav",99],["tav","lr_e",99],["lr_e","lr1",99],["lr1","lr2",99],["lr2","lr3",99],["lr3","lr4",99],["lr2","lr_quay",99],["lr3","lr_quay",99],["lr4","cw1",99],["cw1","cw2",.6],["cw2","yard",99],["yard","pans",-.2],["weirW","hulkpath",-1.8],["hulkpath","hulk",-1.8]],gc=[["t_w","t_ex","t_e"],["t_w","t_nw","t_n","t_ne","t_e","t_se","t_s","t_ex"],["t_ex","t_n"],["t_ex","t_bak","t_w"],["t_se","dock"],["t_s","slope","weirW"],["weirE","head_s","head_n"],["t_bak","tav","lr_e"],["t_s","tav"],["lr4","cw1","cw2","yard","pans"]];function zy(i,e,t){if(i===e)return[i];const n=new Map([[i,0]]),s=new Map,o=new Set([i]);for(;o.size;){let a="",l=1/0;for(const c of o){const h=n.get(c);h<l&&(l=h,a=c)}if(o.delete(a),a===e)break;for(const[c,h,u]of By){const d=c===a?h:h===a?c:null;if(!d||t>u-.25)continue;const f=ai[a],g=ai[d],x=l+Math.hypot(f.x-g.x,f.z-g.z);x<(n.get(d)??1/0)&&(n.set(d,x),s.set(d,a),o.add(d))}}if(!s.has(e))return null;const r=[e];for(;r[0]!==i;)r.unshift(s.get(r[0]));return r}const Hy=[3878953,7221026,9071146,3101776,4674140,5001782,5913930,2898508,8018504],Gy=[14858650,13211764,10842446,8081206,15781298,6044456],Vy=[1840658,4008732,7227946,9407106,11567164,2763312];function Wy(i,e){const t=new Kt(i*7919+13),n=e.toLowerCase();let s=t.pick(["brim","cap","scarf","none"]),o=t.pick(Hy);return/raker|pan|foreman|boiler/.test(n)&&(s="brim"),/netter|skipper|deck|mate|boat/.test(n)&&(s="souwester"),/governor|reeve/.test(n)&&(s="tall",o=/governor/.test(n)?1908518:3096396),/clerk|teller/.test(n)&&(s="cap",o=3422271),/broker|lookout/.test(n)&&(s="scarf"),{coat:o,trim:t.pick([11569724,8241060,11027759,14209728]),skin:t.pick(Gy),hair:t.pick(Vy),legs:t.pick([2762274,3814960,2896184]),headwear:s,height:t.range(.93,1.07),build:t.range(.9,1.14)}}const Ct={torso:new cn(.2,.26,.62,10),skirt:new cn(.27,.4,.62,10,1,!0),head:new ii(.155,14,10),limb:new cn(.062,.052,.62,7),leg:new cn(.085,.07,.78,7),boot:new It(.13,.12,.27),hand:new ii(.058,7,6),brim:new cn(.36,.38,.03,16),crown:new cn(.14,.17,.14,12),tall:new cn(.15,.16,.3,12),sou:new Ro(.3,.2,12),eye:new ii(.018,6,4),brow:new It(.055,.012,.012),mouth:new wo(.035,.007,4,8,Math.PI),collar:new wo(.17,.05,6,12),satchel:new It(.1,.26,.3),hair:new ii(.165,12,8,0,Math.PI*2,0,Math.PI*.55)};Ct.limb.translate(0,-.31,0);Ct.leg.translate(0,-.39,0);class vf{root=new kt;armL=new kt;armR=new kt;legL=new kt;legR=new kt;body=new kt;head=new kt;mouth;brows=[];phase=Math.random()*6;gait=0;constructor(e){const t=(c,h=.9)=>new Ei({color:c,roughness:h}),n=t(e.coat),s=t(e.skin,.7),o=t(1380880),r=(c,h,u,d=0,f=0,g=0)=>{const x=new ot(h,u);return x.position.set(d,f,g),x.castShadow=!0,c.add(x),x};this.body.position.y=.86,r(this.body,Ct.torso,n,0,.36,0),r(this.body,Ct.skirt,n,0,-.2,0),r(this.body,Ct.collar,t(e.trim),0,.66,0).rotation.x=Math.PI/2,e.satchel&&r(this.body,Ct.satchel,t(7031340),.3,.02,.02),this.head.position.y=.84,r(this.head,Ct.head,s),e.headwear!=="scarf"&&r(this.head,Ct.hair,t(e.hair),0,.01,-.012);for(const c of[-1,1])r(this.head,Ct.eye,o,c*.055,.02,.142),this.brows.push(r(this.head,Ct.brow,o,c*.055,.058,.146));this.mouth=r(this.head,Ct.mouth,o,0,-.05,.142);const a=t(e.headwear==="tall"?1381658:e.headwear==="souwester"?11569710:5917240);e.headwear==="brim"?(r(this.head,Ct.brim,a,0,.11,0),r(this.head,Ct.crown,a,0,.19,0)):e.headwear==="tall"?(r(this.head,Ct.brim,a,0,.12,0).scale.set(.62,1,.62),r(this.head,Ct.tall,a,0,.28,0)):e.headwear==="souwester"?r(this.head,Ct.sou,a,0,.17,-.03):e.headwear==="cap"?(r(this.head,Ct.crown,a,0,.14,0),r(this.head,Ct.brow,a,0,.1,.17).scale.set(4,2,8)):e.headwear==="scarf"&&r(this.head,Ct.hair,t(e.trim),0,.012,-.01).scale.setScalar(1.06),this.body.add(this.head);for(const[c,h]of[[this.armL,-1],[this.armR,1]])c.position.set(h*.27,.6,0),r(c,Ct.limb,n),r(c,Ct.hand,s,0,-.64,0),this.body.add(c);const l=t(e.legs);for(const[c,h]of[[this.legL,-1],[this.legR,1]])c.position.set(h*.11,.84,0),r(c,Ct.leg,l),r(c,Ct.boot,o,0,-.8,.05),this.root.add(c);this.root.add(this.body),this.root.scale.set(e.build*e.height,e.height,e.build*e.height)}setMood(e){this.mouth.rotation.z=e>=0?Math.PI:0,this.mouth.scale.y=.35+Math.abs(e)*.9,this.mouth.position.y=e>=0?-.045:-.07,this.brows[0].rotation.z=-e*.35,this.brows[1].rotation.z=e*.35}animate(e,t,n,s=0){this.phase+=e;const o=this.phase,r=n==="walk"&&t>.2;this.gait+=e*(r?2.2+t*1.55:0);const a=this.gait,l=r?Math.min(.85,.3+t*.11)*(1-Math.min(.5,s*.4)):0,c=Math.min(1,e*10),h=(f,g,x=0)=>{f.rotation.x+=(g-f.rotation.x)*c,f.rotation.z+=(x-f.rotation.z)*c};let u=.86,d=0;if(n==="swim")h(this.armL,-2.4+Math.sin(o*3)*.8,-.3),h(this.armR,-2.4+Math.sin(o*3+Math.PI)*.8,.3),h(this.legL,Math.sin(o*4)*.4),h(this.legR,-Math.sin(o*4)*.4),d=.9;else if(n==="ride")h(this.armL,-1,-.25),h(this.armR,-1,.25),h(this.legL,-.5,-.12),h(this.legR,.25,.12),d=.12,u=.8;else if(n==="work"){const f=Math.sin(o*2.3);h(this.armL,-.9+f*.5,-.12),h(this.armR,-1.15+f*.5,.12),h(this.legL,.18),h(this.legR,-.22),d=.34+f*.1}else h(this.armL,Math.sin(a+Math.PI)*l*.9+(r?0:Math.sin(o*.9)*.03),-.06),h(this.armR,Math.sin(a)*l*.9+(r?0:Math.sin(o*.9+1)*.03),.06),h(this.legL,Math.sin(a)*l),h(this.legR,Math.sin(a+Math.PI)*l),u+=r?Math.abs(Math.sin(a))*.035:Math.sin(o*1.4)*.006,d=r?.05+t*.012:0;this.body.position.y+=(u-this.body.position.y)*c,this.body.rotation.x+=(d-this.body.rotation.x)*c,this.head.rotation.x=-this.body.rotation.x*.7+Math.sin(o*.5)*.03,this.head.rotation.y=n==="idle"?Math.sin(o*.33)*.35:0}dispose(){this.root.traverse(e=>{e instanceof ot&&e.material.dispose()})}}const qy=230;function ru(i,e){let t=Gl[0].id,n=1/0;for(const s of Gl){const o=(s.x-i)**2+(s.z-e)**2;o<n&&(n=o,t=s.id)}return t}class Xy{group=new kt;list=[];world;rng=new Kt(8080);constructor(e){this.world=e}bind(e){for(const t of this.list)this.group.remove(t.body.root),t.body.dispose();this.list.length=0;for(const t of e.s.agents){const n=new vf(Wy(t.id+1,t.role));this.group.add(n.root);const s={agent:t,body:n,pos:new H,heading:0,path:[],dest:"",activity:"",inside:!1,speed:0,pace:1.35+t.id*37%10*.045,working:!1,retry:0,faceTimer:0};this.list.push(s)}this.settle(e)}settle(e){for(const t of this.list)t.pos.copy(this.spotFor(t,e)),t.path.length=0,t.dest=t.agent.dest,t.activity=t.agent.activity,t.inside=t.activity==="sleep"||t.activity==="home"}spotFor(e,t){const{agent:n}=e,s=this.world.built,o=n.dest;if((n.activity==="sleep"||n.activity==="home")&&s.doors[o])return s.doors[o];const a=t.firm(n.firm);if(n.activity==="work"&&a){const h=a.tide==="ebb"&&t.tideFactor(a)>.15;if(h&&a.id==="kelpers")return this.fieldSpot(bt.kelpField.x,bt.kelpField.z,60,n.id);if(h&&(a.id==="combine"||a.id==="mott"))return this.fieldSpot(a.id==="combine"?-520:-410,196,44,n.id);if(a.id==="reeve"&&n.role==="Lightkeeper")return s.spots.light?.[0]??s.doors.light}const l=s.spots[o];if(l?.length)return l[(n.id*7+Math.floor(t.s.t/3))%l.length];const c=pn[o];return s.doors[o]??new H(c?.x??0,this.world.field.at(c?.x??0,c?.z??0),c?.z??0)}fieldSpot(e,t,n,s){const o=s*2.4,r=e+Math.cos(o)*n*(.3+s*13%7/10),a=t+Math.sin(o)*n*.5;return new H(r,this.world.field.at(r,a),a)}plan(e,t,n){const s=ru(e.pos.x,e.pos.z),o=ru(t.x,t.z),r=Math.hypot(t.x-e.pos.x,t.z-e.pos.z);if(e.path.length=0,s!==o&&r>30){const a=zy(s,o,n);if(!a)return!1;for(const l of a){const c=ai[l],h=(e.agent.id%5-2)*.55;e.path.push(new H(c.x+h,0,c.z+h*.6))}}return e.path.push(t.clone()),!0}update(e,t,n){const s=t.level(),o=this.world.col;for(const r of this.list){const{agent:a}=r;r.retry-=e;const l=a.dest!==r.dest||a.activity!==r.activity,c=t.firm(a.firm),h=a.activity==="work"&&c?.tide==="ebb";if(l||r.retry<=0&&(r.path.length===0&&h)){const x=this.spotFor(r,t);(l||x.distanceToSquared(r.pos)>9)&&(this.plan(r,x,s)?(r.dest=a.dest,r.activity=a.activity,r.inside=!1):r.path.length=0),r.retry=6+this.rng.next()*6}const u=Math.hypot(r.pos.x-n.x,r.pos.z-n.z),d=u<qy;if(r.path.length){const x=r.path[0],p=x.x-r.pos.x,m=x.z-r.pos.z,A=Math.hypot(p,m),S=Math.max(0,s-r.pos.y),M=S>1?0:r.pace*(1-Math.min(.5,S*.45))*(d?1:1.6);if(A<Math.max(.35,M*e))r.path.shift(),r.path.length||(r.inside=a.activity==="sleep"||a.activity==="home",r.heading+=this.rng.range(-1,1));else{r.pos.x+=p/A*M*e,r.pos.z+=m/A*M*e;let I=Math.atan2(p,m)-r.heading;for(;I>Math.PI;)I-=Math.PI*2;for(;I<-Math.PI;)I+=Math.PI*2;r.heading+=I*Math.min(1,e*7)}r.speed=M,S>1&&r.retry<=0&&(r.retry=5)}else r.speed=0;const f=o.ground(r.pos.x,r.pos.z,r.pos.y+.5);r.pos.y+=(f.y-r.pos.y)*Math.min(1,e*12);const g=r.body.root;if(g.visible=d&&!r.inside,!!g.visible){if(r.working=!r.path.length&&a.activity==="work"&&!!c&&(c.out!==null||c.id==="carriers")&&t.tideFactor(c)>.15,!r.path.length&&u<4.5&&!r.working){let p=Math.atan2(n.x-r.pos.x,n.z-r.pos.z)-r.heading;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;r.heading+=p*Math.min(1,e*4)}g.position.copy(r.pos),g.rotation.y=r.heading,r.body.setMood(a.wellbeing*2-1.1+a.opinion/200),r.body.animate(e,r.speed,r.path.length?"walk":r.working?"work":"idle",Math.max(0,s-r.pos.y))}}}nearest(e,t){let n=null,s=t;for(const o of this.list){if(o.inside||!o.body.root.visible)continue;const r=Math.hypot(o.pos.x-e.x,o.pos.z-e.z);r<s&&Math.abs(o.pos.y-e.y)<2.5&&(s=r,n=o)}return n}crowd(e,t){let n=0;for(const s of this.list)!s.inside&&Math.hypot(s.pos.x-e.x,s.pos.z-e.z)<t&&n++;return n}byAgent(e){return this.list[e]}}const $y=4.3,Yy=7.2,jy=2.1,Ky=19,ur=1.3;class Zy{root=new kt;pos=new H;rot=0;speed=0;sail;roll=0;constructor(e){const t=(r,a,l,c,h)=>{const u=new ot(r,a);return u.position.set(l,c,h),u.castShadow=!0,this.root.add(u),u},n=new It(1,.14,3.6),s=n.attributes.position;for(let r=0;r<s.count;r++){const a=s.getZ(r);a>.9&&(s.setX(r,s.getX(r)*(1-(a-.9)*.48)),s.setY(r,s.getY(r)+(a-.9)*.22))}n.computeVertexNormals(),t(n,e.map.deck,0,.1,0),t(new It(.16,.1,3),e.map.tar,-1.25,.05,-.2),t(new It(1.3,.07,.12),e.map.tar,-.65,.16,.6),t(new It(1.3,.07,.12),e.map.tar,-.65,.16,-.9),t(new cn(.045,.06,3.8,6),e.map.tar,0,2.05,.5),t(new It(.05,.05,2.2),e.map.tar,0,.75,-.55);const o=new Mt;o.setAttribute("position",new je([0,0,0,0,3,0,0,0,-2.1],3)),o.setAttribute("uv",new je([0,0,0,1,1,0],2)),o.computeVertexNormals(),this.sail=t(o,e.map.cloth,0,.8,.5),t(new It(.16,.22,.16),e.map.lamp,0,.42,1.5),t(new It(.5,.3,.6),e.map.sack,0,.3,-1.3)}place(e,t,n,s,o){this.pos.set(e,Math.max(s.field.at(e,t),o)+.2,t),this.rot=n,this.speed=0,this.sync(0,0)}drive(e,t,n,s,o,r){const a=s.field,l=a.at(this.pos.x,this.pos.z),c=o>l+.12,h=c||l<2.3,u=c?15+r*4:h?10.5:1.4,d=h?5.2:2;t>0?this.speed+=d*t*e:t<0&&(this.speed-=7*e);const f=(h?.35:3.2)+(this.speed>u?4:0);this.speed=Math.max(0,this.speed-this.speed*f*e),this.rot-=n*e*(.55+1.1*Math.min(1,this.speed/5));const g=Math.sin(this.rot),x=Math.cos(this.rot),p=this.pos.x+g*this.speed*e,m=this.pos.z+x*this.speed*e,A=Math.max(a.at(p+g*1.6,m+x*1.6),o),S=Math.max(l,o),M={x:p,z:m},N=s.col.resolve(M,S,1.1);return A-S>.9||Math.abs(p)>850||Math.abs(m)>850?this.speed*=.2:(this.pos.x=M.x,this.pos.z=M.z,N&&(this.speed*=.5)),this.sync(e,n),c?"water":"mud"}rest(e,t,n){this.speed=0;const s=t.field.at(this.pos.x,this.pos.z);this.pos.y=Math.max(s,n)+.16,this.root.position.copy(this.pos),this.root.rotation.set(0,this.rot,n>s+.1?Math.sin(performance.now()*.0012)*.04:.12)}sync(e,t){this.roll=Qe(this.roll,t*Math.min(1,this.speed/8)*.32,Math.min(1,e*5)),this.root.position.copy(this.pos),this.root.rotation.set(0,this.rot,this.roll,"YXZ"),this.sail.rotation.y=Qe(this.sail.rotation.y,-t*.5+Math.sin(performance.now()*.002)*.05,Math.min(1,e*3))}ride(e,t,n){const s=e.field.at(this.pos.x,this.pos.z),o=t>s+.12;this.pos.y=Math.max(s,t)+.18+(o?Math.sin(n*6+this.pos.x*.3)*.03*Math.min(1,this.speed/6):0),this.root.position.y=this.pos.y}}class Jy{figure;skimmer;pos=new H;heading=0;vy=0;speed=0;grounded=!0;swimming=!1;mounted=!1;breath=1;depth=0;ground=0;surface="wood";indoor=!1;hasSkimmer=!1;onStep=()=>{};onSplash=()=>{};stepAcc=0;trial={x:0,z:0};constructor(e){this.figure=new vf({coat:8007198,trim:8241060,skin:14265482,hair:2759700,legs:2762274,headwear:"none",height:1,build:1,satchel:!0}),this.skimmer=new Zy(e)}teleport(e,t,n,s){const o=n.col.ground(e,t,s??60);this.pos.set(e,s??o.y,t),this.vy=0,this.swimming=!1,this.figure.root.position.copy(this.pos)}update(e,t,n,s,o,r,a,l){if(this.mounted){const T=this.skimmer.drive(e,t.axis("KeyS","KeyW")||t.axis("ArrowDown","ArrowUp"),t.axis("KeyA","KeyD")||t.axis("ArrowLeft","ArrowRight"),s,o,a);this.skimmer.ride(s,o,l),this.pos.copy(this.skimmer.pos),this.heading=this.skimmer.rot,this.speed=this.skimmer.speed,this.surface=T,this.ground=s.field.at(this.pos.x,this.pos.z),this.depth=0,this.swimming=!1,this.indoor=!1,this.breath=Math.min(1,this.breath+e*.1),this.figure.root.position.set(this.pos.x,this.pos.y+.12,this.pos.z),this.figure.root.rotation.y=this.heading,this.figure.animate(e,this.speed,"ride");return}this.hasSkimmer&&this.skimmer.rest(e,s,o);const c=t.axis("KeyA","KeyD")||t.axis("ArrowLeft","ArrowRight"),h=t.axis("KeyS","KeyW")||t.axis("ArrowDown","ArrowUp"),u=-Math.sin(n),d=-Math.cos(n);let f=u*h+Math.cos(n)*c,g=d*h-Math.sin(n)*c;const x=Math.hypot(f,g),p=x>.01;p&&(f/=x,g/=x);const m=s.col,A=m.ground(this.pos.x,this.pos.z,this.pos.y);this.depth=Math.max(0,o-A.y),this.swimming=this.depth>ur&&this.pos.y<=o-ur+.5;const S=t.held("ShiftLeft")||t.held("ShiftRight");let M=p?this.swimming?jy:(S?Yy:$y)*(1-Math.min(.62,this.depth*.5)):0;A.surface==="mud"&&!this.swimming&&(M*=.9),this.speed=Qe(this.speed,M,Math.min(1,e*(p?9:12)));let N=f*this.speed,I=g*this.speed;this.swimming?(I-=r*1.5,this.breath=Math.max(0,this.breath-e/48)):this.breath=Math.min(1,this.breath+e/14);const _=this.trial;_.x=ke(this.pos.x+N*e,-845,845),_.z=ke(this.pos.z+I*e,-845,845);const k=m.ground(_.x,_.z,this.pos.y),b=k.y-Math.max(this.pos.y,A.y),y=Math.hypot(_.x-this.pos.x,_.z-this.pos.z);!k.onDeck&&y>1e-4&&b/y>1.15&&!this.swimming&&(_.x=this.pos.x,_.z=this.pos.z,this.speed*=.5),m.resolve(_,this.pos.y,.36),this.pos.x=_.x,this.pos.z=_.z;const P=m.ground(this.pos.x,this.pos.z,this.pos.y);this.ground=P.y,this.surface=this.depth>.12?"water":P.surface,this.indoor=P.indoor;const z=o-ur;if(this.swimming||this.depth>ur&&this.pos.y<z+.3?(this.pos.y=Qe(this.pos.y,Math.max(P.y,z),Math.min(1,e*5)),this.vy=0,this.grounded=!1):(this.grounded&&t.pressed("Space")&&this.depth<.6&&(this.vy=5.4,this.grounded=!1),this.vy-=Ky*e,this.pos.y+=this.vy*e,this.pos.y<=P.y?(this.vy<-7&&this.depth>.4&&this.onSplash(),this.pos.y=P.y,this.vy=0,this.grounded=!0):this.pos.y-P.y<.3&&this.vy<=0&&this.grounded?(this.pos.y=P.y,this.vy=0):this.grounded=!1),p){let B=Math.atan2(f,g)-this.heading;for(;B>Math.PI;)B-=Math.PI*2;for(;B<-Math.PI;)B+=Math.PI*2;this.heading+=B*Math.min(1,e*12)}this.grounded&&this.speed>.6&&(this.stepAcc+=this.speed*e,this.stepAcc>(S?1.9:1.35)&&(this.stepAcc=0,this.onStep(this.surface)));const O=this.figure;O.root.position.copy(this.pos),this.swimming&&(O.root.position.y=o-.75),O.root.rotation.y=this.heading,O.animate(e,this.speed,this.swimming?"swim":this.speed>.2?"walk":"idle",this.depth)}}class Qy{yaw=0;pitch=.22;dist=5.5;target=new H;eye=new H;snap(e,t){this.yaw=t,this.target.copy(e),this.target.y+=1.55}update(e,t,n,s,o,r,a,l){this.yaw-=n.x*.0022*s,this.pitch=ke(this.pitch+n.y*.0019*s*(o?-1:1),-.5,1.25);const c=r.indoor?3.2:r.mounted?8.5:5.6;this.target.x=r.pos.x,this.target.z=r.pos.z,this.target.y=Qe(this.target.y,r.pos.y+(r.swimming?.9:1.6),Math.min(1,e*10));const h=Math.sin(this.yaw)*Math.cos(this.pitch),u=Math.sin(this.pitch),d=Math.cos(this.yaw)*Math.cos(this.pitch);let f=c;const g=r.indoor?r.pos.y+2.05:1/0;for(let x=.6;x<=c;x+=.4){const p=this.target.x+h*x,m=this.target.y+u*x,A=this.target.z+d*x,S=Math.max(a.col.ground(p,A,m+.4).y,a.field.at(p,A))+.3;if(m<S||m>g){f=x-.4;break}}this.dist=Qe(this.dist,Math.max(.9,f),Math.min(1,e*(f<this.dist?14:3))),this.eye.set(this.target.x+h*this.dist,this.target.y+u*this.dist,this.target.z+d*this.dist),!r.swimming&&this.eye.y<l+.25&&(this.eye.y=l+.25),t.position.copy(this.eye),t.lookAt(this.target)}}const bo=12.4,vc=168,ew=3.2,tw=.35,xf=60,Vl=2;function yf(i,e=1){return ew*(1+tw*Math.cos(Ps*(i-xf)/vc))*e}function Qi(i){return .5+.5*Math.cos(Ps*(i-xf)/vc)}function nn(i,e){return yf(i,e.weirGain)*Math.cos(Ps*(i-Vl)/bo)+e.surge}function Ri(i,e){return(nn(i+.05,e)-nn(i-.05,e))/.1}function Lo(i,e,t=4){const n=[],s=bo/2;let o=Math.ceil((i-Vl)/s);for(;n.length<t;){const r=Vl+o*s;r>i&&n.push({t:r,level:nn(r,e),high:o%2===0}),o++}return n}function wf(i,e,t,n=bo*2){let o=0;for(let r=0;r<48;r++)nn(i+n*r/48,t)<e&&o++;return o/48}function Wl(i,e,t){const n=nn(i,t)>=e;for(let s=.05;s<72;s+=.05)if(nn(i+s,t)>=e!==n)return s;return 1/0}function Or(i,e,t=24){let n=-1/0;for(let s=0;s<=t;s+=.2)n=Math.max(n,nn(i+s,e));return n}const Li={salt:{name:"Brine salt",unit:"sack",base:5.5,blurb:"Raked from the pans at ebb. The Shelf's oldest export."},kelp:{name:"Greenline kelp",unit:"bale",base:2.2,blurb:"Cut on the low beds. Flour, fuel and glass-ash."},fish:{name:"Drift fish",unit:"crate",base:4.6,blurb:"Netted on the flood. Spoils nobody's appetite."},bread:{name:"Kelp loaf",unit:"loaf",base:2.5,blurb:"What the Low Rows actually eat."},oil:{name:"Lamp oil",unit:"flask",base:7,blurb:"Rendered from the catch. Nights are long on the water."},timber:{name:"Stilt timber",unit:"baulk",base:9,blurb:"Nothing grows here. Every post comes by ship."},glass:{name:"Brineglass",unit:"pane",base:28,blurb:"Salt and kelp-ash, fired green. Ships sail in for it."}},Br=()=>({salt:0,kelp:0,fish:0,glass:0,timber:0,oil:0,bread:0}),nw=i=>({...Br(),...i}),au={bread:1,fish:.4,oil:.3,kelp:.15,salt:.1,timber:.05,glass:.02},Ci=.6,ql=-.6,iw=-1.5,sw=-3.9;function dr(i,e,t,n,s,o=!0,r=.03){const a=nw(n),l={};return Object.keys(a).forEach(c=>l[c]=[]),{id:i,name:e,site:t,stock:{...a},target:a,cash:s,float:s,tithed:o,spread:r,hist:l}}const ow=[{id:"combine",name:"Rakers' Combine",blurb:"A cooperative of salt rakers who own their pans in common.",site:"saltworks",market:"yard",out:"salt",daily:17,tide:"ebb",tideElev:ql,faction:"combine",cash:420,wage:11,shares:{public:70,a0:20,bank:10},staff:[["Harrow Tem","Combine foreman","cot1","proud",30],["Bly Morrow","Raker","cot1","warm"],["Neve Ashlock","Raker","cot1","anxious"],["Corin Vael","Raker","cot2","frugal"],["Dunna Pike","Pan-boiler","cot2","warm",20],["Osk Hallet","Raker","cot2","sly"]]},{id:"mott",name:"Mott Pans",blurb:"The bank's own saltworks, leased pan by pan.",site:"mottpans",market:"yard",out:"salt",daily:10.5,tide:"ebb",tideElev:ql,faction:"bank",cash:380,wage:10,shares:{bank:80,public:20},staff:[["Jessamy Roke","Pan overseer","row1","sly"],["Pim Starling","Raker","row1","anxious"],["Uda Fenn","Raker","row1","frugal"],["Garrick Low","Raker","row2","proud"]]},{id:"kelpers",name:"Greenline Cutters",blurb:"They walk out with the ebb and cut until the water takes their knees.",site:"kelpbeds",market:"quay",out:"kelp",daily:29,tide:"ebb",tideElev:iw,cash:300,wage:10.5,shares:{a10:50,bank:30,public:20},staff:[["Sorrel Wick","Kelp-master","row2","warm",25],["Tam Underhay","Cutter","row2","frugal"],["Lio Marsh","Cutter","row3","anxious"],["Brida Coyle","Cutter","row3","proud"]]},{id:"drifters",name:"Low Rows Drift Fleet",blurb:"Flat boats that sit on the mud until the sea comes to fetch them.",site:"driftquay",market:"quay",out:"fish",daily:17,tide:"flood",tideElev:0,cash:320,wage:11,shares:{a14:40,public:40,bank:20},staff:[["Cass Rowan","Fleet skipper","row3","proud"],["Emeric Shoal","Netter","row4","warm"],["Nan Tolliver","Netter","row4","frugal",35],["Jory Keel","Deckhand","row4","anxious"]]},{id:"halloran",name:"Halloran Deepwater",blurb:"A family boat with a keel, which is to say, ambitions.",site:"deepdock",market:"exchange",out:"fish",daily:13,tide:"none",cash:340,wage:11.5,shares:{a18:70,bank:30},staff:[["Petra Halloran","Boat owner","town1","frugal"],["Dov Halloran","Mate","town1","warm"],["Miro Sands","Deckhand","town1","sly"]]},{id:"glass",name:"Emberwell Glassworks",blurb:"The kilns that turn the Shelf's salt into something the world will pay for.",site:"glassworks",market:"exchange",out:"glass",inputs:{salt:2,kelp:1},daily:5.8,cash:520,wage:12.5,shares:{a21:55,bank:25,public:20},staff:[["Isolde Ferrow","Glassmaster","town2","proud"],["Kit Emberwell","Blower","town2","warm"],["Anselm Gray","Kiln-hand","town2","frugal"],["Rue Calder","Ash-burner","town3","anxious"]]},{id:"bakery",name:"Tallow & Crumb",blurb:"Kelp-flour loaves, out of the oven before the first bell.",site:"bakery",market:"exchange",out:"bread",inputs:{kelp:.34,fish:.03},daily:47,cash:260,wage:10.5,shares:{a25:60,bank:40},staff:[["Maud Kettering","Baker","row5","warm",40],["Ffion Dray","Oven-hand","row5","anxious"],["Olly Crumb","Delivery boy","row5","sly"]]},{id:"chandlery",name:"Wick & Render",blurb:"Lamp oil, tallow, and the smell that comes with them.",site:"chandlery",market:"exchange",out:"oil",inputs:{fish:.83},daily:15.6,cash:240,wage:11,shares:{a28:70,bank:30},staff:[["Silas Wick","Chandler","row6","frugal"],["Marta Render","Renderer","row6","proud"]]},{id:"carriers",name:"Causeway Carriers",blurb:"They buy where it is cheap and arrive where it is dear — tide permitting.",site:"carriers",market:"exchange",out:null,daily:0,cash:360,wage:11,shares:{a30:45,bank:35,public:20},staff:[["Tobin Kettering","Head carrier","row7","warm"],["Hesper Lund","Carrier","row7","sly"],["Joss Barrow","Carrier","row6","frugal"]]},{id:"tavern",name:"The Slack Water",blurb:"Named for the quarter hour when the sea does nothing at all.",site:"tavern",market:"exchange",out:null,inputs:{bread:2,fish:1.5,oil:.6},daily:0,cash:220,wage:10,shares:{a33:100},staff:[["Brannoch Sile","Tavern-keeper","tavern","warm",30],["Ivy Sile","Pot-girl","tavern","sly"]]},{id:"bank",name:"The Sluice Bank",blurb:"Keeper of the Weir, issuer of scrip, landlord of half the Low Rows.",site:"bank",market:"exchange",out:null,daily:0,faction:"bank",cash:0,wage:14,shares:{a35:60,public:40},staff:[["Aurel Mott","Governor of the Bank","manor","proud"],["Odalys Brenn","Ledger clerk","town3","frugal"],["Fenwick Stace","Teller","town3","anxious"]]},{id:"reeve",name:"The Tide-Reeve's Hall",blurb:"Tithes, tide tables, and the keeping of the sea wall.",site:"reevehall",market:"exchange",out:null,daily:0,faction:"reeve",cash:0,wage:13,shares:{},staff:[["Pell Arrow","Tide-Reeve","town4","anxious"],["Wren Dask","Lightkeeper","light","warm"]]},{id:"undertow",name:"The Undertow",blurb:"No tithe, no questions, no receipts. Reachable when the sea allows.",site:"hulk",market:"hulk",out:null,daily:0,faction:"undertow",cash:200,wage:9,shares:{a40:100},staff:[["Sabe Quill","Broker of the Hulk","hulk","sly"],["Little Agnes","Lookout","hulk","proud"]]}],rw=[["vask","The Vask House","vask","home",3.6,"player",0],["row1","No. 1 Low Rows","row1","home",3.5,"bank",4.4],["row2","No. 2 Low Rows","row2","home",3.7,"bank",4.4],["row3","No. 3 Low Rows","row3","home",3.9,"bank",4.6],["row4","No. 4 Low Rows","row4","home",4.1,"a33",4.6],["row5","No. 5 Low Rows","row5","home",4,"a18",4.6],["row6","No. 6 Low Rows","row6","home",3.6,"bank",4.4],["row7","No. 7 Low Rows","row7","home",4.3,"a30",4.2],["row8","No. 8 Low Rows (empty)","row8","home",3.4,"bank",4.2],["cot1","Raker Cottage East","cot1","home",3.2,"a0",3.6],["cot2","Raker Cottage West","cot2","home",3,"a0",3.6],["town1","Halloran House","town1","home",9,"a18",5.4],["town2","Kiln Row","town2","home",10,"a21",5.4],["town3","Clerks' Lodging","town3","home",11,"bank",5.4],["town4","Reeve's House","town4","home",12,"reeve",3],["manor","Mott Manor","manor","home",30,"a35",0],["light","The Drycrown Light","light","home",26,"reeve",0],["saltworks","Combine Pans","saltworks","works",3.1,"reeve",7],["mottpans","Mott Pans","mottpans","works",3.1,"bank",6],["kelpbeds","Greenline Sheds","kelpbeds","works",3.4,"reeve",4],["driftquay","Drift Quay","driftquay","works",3.3,"reeve",4],["deepdock","Halloran Dock","deepdock","works",6,"a18",0],["glassworks","Emberwell Kilns","glassworks","works",9,"a21",0],["bakery","Tallow & Crumb","bakery","shop",8.5,"bank",5],["chandlery","Wick & Render","chandlery","shop",8.5,"a28",0],["carriers","Carriers' Yard","carriers","works",8,"bank",5],["tavern","The Slack Water","tavern","shop",5,"a33",0],["bank","The Sluice Bank","bank","shop",12,"bank",0],["reevehall","Tide-Reeve's Hall","reevehall","shop",11,"reeve",0],["hulk","The Hulk","hulk","shop",2.5,"a40",0],["quayshed","Quay Shed","quayshed","store",3.2,"bank",2.5,40],["yardshed","Yard Salt-Loft","yardshed","store",3.4,"reeve",2.5,60],["cellar","Exchange Cellar","cellar","store",8,"bank",4,50]],xc=["to buy the house out from under the landlord","a keel boat, one day","to see the daughter apprenticed at the glassworks","to owe nobody by the next long moon","a stall at the Exchange","a dry floor, mostly","to leave the Shelf before the knees go","to out-earn the neighbours and have them know it","a quiet winter","to pay off the boat","to get the brother out of the bank's books"],Xl={drifters:4,halloran:5,bakery:4};function aw(i,e,t){if(i==="none")return 1;let n=0,s=0;for(let o=0;o<vc;o+=.25){const r=o%24;if(r<t||r>=t+12)continue;const a=nn(o,{weirGain:1,surge:0});n+=ke(i==="ebb"?(e-a)/.6:(a-e)/.6,0,1),s++}return n/s}function $l(i){const e=new Kt(i),t=[],n=ow.map(l=>{const c=[];for(const[f,g,x,p,m]of l.staff){const A=t.length;c.push(A),t.push({id:A,name:f,role:g,firm:l.id,home:x,cash:Math.round(e.range(18,70)),savings:Math.round(e.range(0,60)),wellbeing:.8,opinion:-4,mem:[],friends:[],kin:[],trait:p,activity:"home",dest:x,oldNote:m??0,met:!1,goal:e.pick(xc),jitter:e.range(-.6,.6),arrears:0})}const h=aw(l.tide??"none",l.tideElev??0,Xl[l.id]??6),u=l.daily?l.daily/(c.length*12*h*.93):0,d=l.out?140:0;return{id:l.id,name:l.name,blurb:l.blurb,site:l.site,market:l.market,out:l.out,inputs:l.inputs??{},prod:u,tide:l.tide??"none",tideElev:l.tideElev??0,faction:l.faction??null,cash:l.cash,wage:l.wage,workers:c,maxWorkers:c.length+1,inv:Br(),loan:d,shares:{...l.shares},dayStartCash:l.cash,profitToday:0,profitAvg:0,lossDays:0,alive:!0,wagePolicy:1,outToday:0}}),s={"Aurel Mott":900,"Isolde Ferrow":320,"Petra Halloran":280,"Brannoch Sile":190,"Sabe Quill":260,"Odalys Brenn":150};for(const l of t)s[l.name]&&(l.savings=s[l.name]);for(const l of t){const c=l.name.split(" ").pop();for(const h of t)l!==h&&(h.name.split(" ").pop()===c&&c!=="Agnes"?l.kin.push(h.id):(h.firm===l.firm||h.home===l.home)&&l.friends.length<3&&e.chance(.6)&&l.friends.push(h.id))}const o=rw.map(([l,c,h,u,d,f,g,x])=>({id:l,name:c,site:h,kind:u,elev:d,owner:f,rent:g,condition:l==="vask"?.55:l==="row8"?.5:.95,insured:!1,wet:!1,storage:x??0,floodCount:0})),r={exchange:dr("exchange","Sluicegate Exchange","exchange",{salt:60,kelp:70,fish:60,glass:20,timber:40,oil:40,bread:90},2200),yard:dr("yard","Rakers' Yard","yard",{salt:110,kelp:18,fish:14,timber:18,bread:16,oil:8},1300),quay:dr("quay","Low Rows Quay","quay",{kelp:80,fish:60,bread:40,oil:18,salt:16,timber:14},1300),hulk:dr("hulk","The Hulk","hulk",{glass:8,oil:10,salt:22,timber:10,fish:10},700,!1,.08)},a={version:1,seed:i,rng:e.state,t:7.5,lastHour:7,priceLevel:1,money0:1,markets:r,firms:n,agents:t,plots:o,bank:{cash:2600,scripOut:3200,deposits:0,confidence:.82,rate:.06,scripRate:1,run:!1,failed:!1,govDebt:0,writeOffs:0},gov:{cash:500,tithe:.04,wageTax:.1,propTax:.0012,seawall:!0,debt:0,revToday:0,spendToday:0,lastRev:0,lastSpend:0},player:{cash:22,scrip:0,deposit:0,inv:Br(),cap:12,loans:[],paper:[],paperConf:.12,npcLoans:[],shares:{},standing:{bank:-10,combine:0,undertow:0,reeve:0},store:{},lien:400,lienDue:24*8,home:"vask",nextId:1,harvested:0,tradeProfit:0},weather:{storm:0,stormTarget:0,stormLeft:0,rain:0,fog:.25,wind:.3},news:[],stats:[],contracts:[],flags:{weirGain:1}};return a.bank.deposits=t.reduce((l,c)=>l+c.savings,0),a}const Nt=["salt","kelp","fish","bread","oil","timber","glass"],ht=(i,e,t,n)=>({ok:!0,msg:i,value:e,key:t,params:n}),Ee=(i,e,t)=>({ok:!1,msg:i,key:e,params:t}),Wn=i=>Math.round(i*10)/10;function Ut(i,e,t){const n=i.s.player.standing;n[e]=ke(n[e]+t,-100,100)}function lu(i,e,t,n,s){const o=i.s.markets[e],r=o.stock[t];let a=0;for(let l=0;l<n&&o.stock[t]>=1;l++)a+=i.ask(e,t),o.stock[t]--;return o.stock[t]=r,s==="scrip"?a/i.s.bank.scripRate:s==="paper"?a/i.paperRate():a}function Ra(i,e,t,n,s){const o=i.s,r=o.player,a=o.markets[e];if(!i.trades(e,t))return Ee(`${a.name} does not deal in ${Li[t].name.toLowerCase()}.`,"noDeal",{place:a.name,good:t});if(n=Math.min(n,Math.floor(a.stock[t]),r.cap-i.invCount()),n<=0)return i.invCount()>=r.cap?Ee("Your satchel is full.","satchelFull"):Ee("Nothing left on the boards.","nothingLeft");if(s==="coin"){const g=i.marketBuy(e,t,n,r);return g.qty<=0?Ee("Not enough coin.","notEnoughCoin"):(r.inv[t]+=g.qty,ht(`Bought ${g.qty} ${Li[t].unit}${g.qty>1?"s":""} for ${g.cost.toFixed(1)} marks.`,g.cost,"bought",{good:t,qty:g.qty,cost:Wn(g.cost)}))}const l=s==="scrip"?o.bank.scripRate:i.paperRate(),h={cash:(s==="scrip"?r.scrip:i.paperLimit())*l},u=h.cash,d=i.marketBuy(e,t,n,h);if(d.qty<=0)return s==="scrip"?Ee("Not enough scrip at today's rate.","notEnoughScrip"):Ee("The dealer will not take that much of your paper.","paperRefused");const f=(u-h.cash)/l;return r.inv[t]+=d.qty,s==="scrip"?(r.scrip-=f,ht(`Bought ${d.qty} for ${f.toFixed(1)} scrip (worth ${(f*l).toFixed(1)}).`,d.cost,"boughtScrip",{good:t,qty:d.qty,scrip:Wn(f),worth:Wn(f*l)})):(a.cash-=d.cost,r.paper.push({id:r.nextId++,holder:e,amount:f,due:o.t+72,defaulted:!1}),ht(`Bought ${d.qty} against a note for ${f.toFixed(1)} marks, due in three days.`,d.cost,"boughtPaper",{good:t,qty:d.qty,face:Wn(f)}))}function Ca(i,e,t,n){const s=i.s.player,o=i.s.markets[e];if(!i.trades(e,t))return Ee(`${o.name} does not deal in ${Li[t].name.toLowerCase()}.`,"noDeal",{place:o.name,good:t});if(n=Math.min(n,s.inv[t]),n<=0)return Ee("You have none to sell.","noneToSell");const r=i.marketSell(e,t,n,s);return r.qty<=0?Ee("The dealer is out of coin.","dealerBroke"):(s.inv[t]-=r.qty,s.tradeProfit+=r.revenue,e==="yard"&&Ut(i,"combine",.3),e==="hulk"&&(Ut(i,"undertow",.6),Ut(i,"reeve",-.3)),ht(`Sold ${r.qty} for ${r.revenue.toFixed(1)} marks.`,r.revenue,"sold",{good:t,qty:r.qty,revenue:Wn(r.revenue)}))}function lw(i,e,t){const n=i.s.player,s=Math.min(t,n.cap-i.invCount());return s<=0?Ee("Your satchel is full.","satchelFull"):(n.inv[e]+=s,n.harvested+=s,ht(`+${s} ${Li[e].name.toLowerCase()}`,s,"harvested",{good:e,qty:s}))}function _f(i){return ke(i.s.bank.rate+.03-i.s.player.standing.bank/1500,.02,.5)}function cw(i,e,t){const n=i.s,s=n.bank;if(s.run||s.failed)return Ee("The Bank is not lending while there is a queue at the window.","notLending");if(e>i.creditLimit()+.01)return Ee(`The Bank will advance you ${i.creditLimit().toFixed(0)} at most.`,"overLimit",{limit:Math.round(i.creditLimit())});if(e<5)return Ee("Too small to be worth the ink.","tooSmall");const o=n.player;return o.loans.push({id:o.nextId++,principal:e,rate:_f(i),due:n.t+t*24}),o.scrip+=e,s.scripOut+=e,ht(`The clerk counts out ${e.toFixed(0)} in Sluice scrip, due in ${t} days.`,void 0,"borrowed",{amount:Math.round(e),count:t})}function cu(i,e,t){const n=i.s.player,s=n.loans.find(r=>r.id===e);if(!s)return Ee("No such loan.","noLoan");const o=Math.min(t,s.principal,n.scrip);return o<=0?Ee("Loans are repaid in scrip. Buy some at the window first.","repayInScrip"):(n.scrip-=o,s.principal-=o,i.s.bank.scripOut=Math.max(0,i.s.bank.scripOut-o),s.principal<.5?(n.loans=n.loans.filter(r=>r!==s),Ut(i,"bank",4),ht("Loan cleared. The clerk strikes your name from the page.",void 0,"loanCleared")):ht(`Repaid ${o.toFixed(1)} scrip.`,void 0,"repaid",{scrip:Wn(o)}))}function hu(i,e,t){const n=i.s.player,s=i.s.bank,o=s.scripRate;if(e){const l=Math.min(t,n.scrip);if(l<=0)return Ee("You hold no scrip.","noScrip");const c=l*o*.99;return s.cash<c||s.failed?(s.confidence=ke(s.confidence-.03,0,1),Ee('"The window is shut for today." Word of that will travel.',"windowShutToday")):(n.scrip-=l,n.cash+=c,s.cash-=c,s.scripOut=Math.max(0,s.scripOut-l),ht(`${l.toFixed(0)} scrip → ${c.toFixed(1)} marks.`,void 0,"scripToCoin",{scrip:Math.round(l),coin:Wn(c)}))}const r=Math.min(t,n.cash);if(r<=0)return Ee("You have no coin.","noCoin");const a=r/o*.99;return n.cash-=r,n.scrip+=a,s.cash+=r,s.scripOut+=a,ht(`${r.toFixed(0)} marks → ${a.toFixed(1)} scrip.`,void 0,"coinToScrip",{coin:Math.round(r),scrip:Wn(a)})}function hw(i,e){const t=i.s.player,n=Math.min(e,t.cash);return n<=0?Ee("You have no coin to deposit.","noCoinDeposit"):i.s.bank.failed?Ee("The window is shut.","windowShut"):(t.cash-=n,t.deposit+=n,i.s.bank.cash+=n,ht(`Deposited ${n.toFixed(0)} marks.`,void 0,"deposited",{amount:Math.round(n)}))}function uw(i,e){const t=i.s.player,n=i.s.bank,s=Math.min(e,t.deposit);return s<=0?Ee("Nothing on deposit.","nothingDeposited"):n.cash<s||n.failed?Ee("The Bank cannot pay you out today.","cannotPayOut"):(t.deposit-=s,t.cash+=s,n.cash-=s,ht(`Withdrew ${s.toFixed(0)} marks.`,void 0,"withdrew",{amount:Math.round(s)}))}function dw(i){const e=i.s.player;if(e.lien<=0)return Ee("The lien is already cleared.","lienAlreadyCleared");if(e.cash<e.lien)return Ee(`You need ${e.lien.toFixed(0)} marks in coin. The Bank does not take its own scrip for this.`,"lienNeedCoin",{amount:Math.round(e.lien)});e.cash-=e.lien,i.s.bank.cash+=e.lien,e.lien=0;const t=i.plot("vask");return t.owner="player",t.rent=0,Ut(i,"bank",10),i.news("The lien on the Vask house is paid in full. The deed is yours, clean.","you"),ht("The lien is cleared.",void 0,"lienCleared")}function uu(i,e,t){const n=i.firm(e),s=i.s.player;if(!n)return Ee("No such house.","noHouse");const o=(n.shares.public??0)>=t?"public":(n.shares.bank??0)>=t?"bank":null;if(!o)return Ee("Nobody is selling that many.","nobodySelling");const r=t*i.sharePrice(n)*1.04;return s.cash<r?Ee(`You need ${r.toFixed(0)} marks.`,"needMarks",{amount:Math.round(r)}):(s.cash-=r,i.wallet(o).cash+=r,n.shares[o]-=t,s.shares[e]=(s.shares[e]??0)+t,n.shares.player=s.shares[e],n.faction&&Ut(i,n.faction,1),ht(`You now hold ${s.shares[e]}% of ${n.name}.`,void 0,"sharesHeld",{pct:s.shares[e],place:n.name}))}function du(i,e,t){const n=i.firm(e),s=i.s.player;if(!n||(s.shares[e]??0)<t)return Ee("You do not hold that many.","notThatMany");const o=t*i.sharePrice(n)*.96,r=i.s.markets.exchange;return r.cash<o?Ee("No buyers on the floor today.","noBuyers"):(r.cash-=o,s.cash+=o,s.shares[e]-=t,n.shares.player=s.shares[e],n.shares.public=(n.shares.public??0)+t,s.shares[e]||(delete s.shares[e],delete n.shares.player),ht(`Sold ${t}% for ${o.toFixed(0)} marks.`,void 0,"sharesSold",{pct:t,amount:Math.round(o)}))}function fw(i,e,t){const n=i.firm(e);if(!n||(i.s.player.shares[e]??0)<=50)return Ee("You need a majority to set the wage.","needMajority");const s=t-n.wagePolicy;n.wagePolicy=t;for(const o of n.workers)i.remember(i.s.agents[o],s>0?"raised wages":"cut wages",s*12);return n.faction==="combine"&&Ut(i,"combine",s*8),ht(`${n.name} now pays ${["lean","fair","generous"][t]} wages.`,void 0,["wageLean","wageFair","wageGenerous"][t],{place:n.name})}function pw(i,e){const t=i.firm(e),n=i.s.player;if(!t||t.alive)return Ee("That house is still trading.","stillTrading");const s=240*i.s.priceLevel;if(n.cash<s)return Ee(`Reopening ${t.name} takes ${s.toFixed(0)} marks of working capital.`,"reopenCost",{place:t.name,amount:Math.round(s)});n.cash-=s,i.s.bank.cash+=60,t.cash=s-60,t.dayStartCash=t.cash,t.alive=!0,t.lossDays=0,t.profitAvg=0,t.shares={player:70,bank:30},n.shares[e]=70;for(const o of i.unemployed().slice(0,Math.max(2,t.maxWorkers-2)))o.firm=t.id,t.workers.push(o.id),i.remember(o,"gave work",18);return i.news(`${t.name} reopens under new ownership: yours.`,"you"),ht(`You own 70% of ${t.name}.`,void 0,"reopened",{place:t.name})}function yc(i,e){const t=i.plot(e);return i.plotValue(t)*(t.owner==="bank"||t.owner==="reeve"?1.08:1.35)}function mw(i,e){const t=i.plot(e),n=i.s.player;if(!t||t.owner==="player")return Ee("Not for sale.","notForSale");if(["bank","reevehall","manor","light","hulk"].includes(t.id))return Ee("That is not for sale at any price you can name.","neverForSale");const s=yc(i,e);return n.cash<s?Ee(`The deed costs ${s.toFixed(0)} marks in coin.`,"deedCost",{amount:Math.round(s)}):(n.cash-=s,i.wallet(t.owner).cash+=s,t.owner.startsWith("a")&&i.remember(i.s.agents[Number(t.owner.slice(1))],"bought deed",3),t.owner="player",t.storage&&(n.store[t.id]=Br()),i.news(`You hold the deed to ${t.name}.`,"you"),ht(`Deed signed: ${t.name}.`,void 0,"deedSigned",{place:t.name}))}function gw(i,e){const t=i.plot(e),n=i.s.player,s=i.s.bank;if(!t||t.owner!=="player")return Ee("That deed is not yours.","notYourDeed");if(t.id==="vask"&&n.lien>0)return Ee("The Bank holds a lien on this house. Clear it first.","lienFirst");const o=i.plotValue(t)*.9;if(s.cash<o+200||s.failed)return Ee("The Bank is not buying property today.","bankNotBuying");s.cash-=o,n.cash+=o,t.owner="bank",t.insured=!1;const r=n.store[t.id];if(r){for(const a of Nt)n.inv[a]+=r[a];delete n.store[t.id]}return ht(`Sold ${t.name} to the Bank for ${o.toFixed(0)} marks.`,void 0,"plotSold",{place:t.name,amount:Math.round(o)})}function vw(i,e){const t=i.plot(e),n=i.s.player;if(!t||t.owner!=="player")return Ee("That deed is not yours.","notYourDeed");if(t.condition>.97)return Ee("Sound as the day it was raised.","alreadySound");if(t.wet)return Ee("Wait for the water to leave.","waitForWater");const s=i.repairCost(t);if(n.inv.timber<s.timber)return Ee(`Repairs need ${s.timber} baulks of timber in your satchel.`,"repairTimber",{good:"timber",qty:s.timber});if(n.cash<s.marks)return Ee(`Labour will cost ${s.marks} marks.`,"repairLabour",{amount:s.marks});n.inv.timber-=s.timber,n.cash-=s.marks;const o=i.firm("carriers");(o?.alive?o:i.s.markets.exchange).cash+=s.marks,t.condition=1;for(const r of i.s.agents)r.home===t.id&&i.remember(r,"mended roof",9);return ht(`${t.name} is sound again.`,void 0,"repaired",{place:t.name})}function xw(i,e,t){const n=i.plot(e);return!n||n.owner!=="player"?Ee("That deed is not yours.","notYourDeed"):t&&n.wet?Ee("The Bank does not insure a house that is already under water.","noCoverWet"):t&&i.s.bank.failed?Ee("The Bank is writing no cover.","noCover"):(n.insured=t,t?ht(`Flood cover written: ${i.premium(n).toFixed(1)} marks a day at present odds.`,void 0,"coverWritten",{premium:Wn(i.premium(n))}):ht("Cover cancelled.",void 0,"coverCancelled"))}function fu(i,e,t){const n=i.plot(e);if(!n||n.owner!=="player"||n.kind==="store")return Ee("You cannot set rent there.","noRentThere");const s=t-n.rent;n.rent=ke(t,0,12);for(const o of i.s.agents)o.home===n.id&&i.remember(o,s>0?"raised rent":"eased rent",-s*6);return ht(`Rent at ${n.name} is now ${n.rent.toFixed(1)} a day.`,void 0,"rentSet",{place:n.name,rent:Wn(n.rent)})}function fr(i,e,t,n){const s=i.s.player,o=s.store[e],r=i.plot(e);if(!o||!r)return Ee("You have no store there.","noStore");if(n>0){const l=Nt.reduce((h,u)=>h+o[u],0),c=Math.min(n,s.inv[t],r.storage-l);return c<=0?Ee("Nothing to put in, or the loft is full.","loftFull"):(s.inv[t]-=c,o[t]+=c,ht(`Stored ${c}.`,void 0,"stored",{good:t,qty:c}))}const a=Math.min(-n,o[t],s.cap-i.invCount());return a<=0?Ee("Nothing to take, or your satchel is full.","nothingToTake"):(o[t]-=a,s.inv[t]+=a,ht(`Took ${a}.`,void 0,"took",{good:t,qty:a}))}function yw(i,e){const t=i.s.agents[e],n=i.s.player;if(!t.oldNote)return Ee("They hold no Vask paper.","noVaskPaper");if(n.cash<t.oldNote)return Ee(`The note is for ${t.oldNote} marks. You do not have it.`,"noteTooDear",{amount:t.oldNote});n.cash-=t.oldNote,t.cash+=t.oldNote,n.paperConf=ke(n.paperConf+.07,0,1),i.remember(t,"honoured old note",30);for(const s of[...t.friends,...t.kin])i.remember(i.s.agents[s],"heard well of you",6);return i.news(`You honoured a dead Vask note held by ${t.name}. People are talking about it.`,"you"),t.oldNote=0,i.s.flags.oldNotesPaid=(i.s.flags.oldNotesPaid??0)+1,ht("The note is paid. They fold it once and hand it back to you.",void 0,"oldNotePaid")}function bf(i,e){const t=i.s.player,n=t.paper.find(s=>s.id===e);return n?t.cash<n.amount?Ee("Not enough coin.","notEnoughCoin"):(t.cash-=n.amount,i.wallet(n.holder).cash+=n.amount,t.paperConf=ke(t.paperConf+(n.defaulted?.01:.035)+n.amount/2500,0,1),t.paper=t.paper.filter(s=>s!==n),ht("Note redeemed early. That gets noticed.",void 0,"noteRedeemed")):Ee("No such note.","noNote")}function ww(i,e){const t=i.s.agents[e];return t.cash+t.savings>14||t.opinion<-20||i.s.player.npcLoans.some(n=>n.agent===e)?0:20+e%3*10}function _w(i,e,t){const n=i.s.agents[e],s=i.s.player;return s.cash<t?Ee("You do not have that much coin.","notThatMuchCoin"):(s.cash-=t,n.cash+=t,s.npcLoans.push({agent:e,amount:t,owed:t*1.12,due:i.s.t+72}),i.remember(n,"lent money",12),ht(`Lent ${t} marks to ${n.name}; ${(t*1.12).toFixed(0)} due in three days.`,void 0,"lent",{amount:t,name:n.name,owed:Math.round(t*1.12)}))}function bw(i,e,t){const n=i.s.agents[e],s=i.s.player;return s.inv[t]<1?Ee("You have none to give.","noneToGive"):(s.inv[t]--,n.wellbeing=ke(n.wellbeing+.08,0,1),i.remember(n,"gift",n.trait==="proud"?2:6),ht(`${n.name} takes the ${Li[t].name.toLowerCase()}.`,void 0,"gifted",{name:n.name,good:t}))}function Mf(i,e){const t=i.s,n=t.contracts.find(c=>c.id===e),s=t.player;if(!n)return Ee("That job is gone.","jobGone");if(s.inv[n.good]<n.qty)return Ee(`You need ${n.qty} ${Li[n.good].name.toLowerCase()}.`,"needGoods",{good:n.good,qty:n.qty});const o=t.agents[n.agent],r=i.firm(o.firm),a=r&&r.alive&&r.cash>n.pay?r:o,l=Math.min(n.pay,Math.max(0,a.cash));return s.inv[n.good]-=n.qty,r&&(r.inv[n.good]+=n.qty),a.cash-=l,s.cash+=l,i.remember(o,"delivered",10),r?.faction&&Ut(i,r.faction,3),t.contracts=t.contracts.filter(c=>c!==n),ht(`Delivered. ${o.name} pays ${l.toFixed(0)} marks.`,l,"delivered",{name:o.name,amount:Math.round(l)})}const Mw=[.88,1,1.14],Sw=[.94,1,1.07];class ho{s;rng;events=new yd;rising=!0;constructor(e){if(this.s=e,this.rng=new Kt(e.rng),e.money0===1){e.money0=this.moneySupply(),this.scheduleAgents(Math.floor(e.t)%24),this.refreshContracts();for(const t of Object.values(e.markets))this.recordPrices(t)}this.rising=Ri(e.t,this.mods)>0}static create(e){return new ho($l(e))}serialize(){return this.s.rng=this.rng.state,JSON.stringify(this.s)}get mods(){return{weirGain:this.s.flags.weirGain??1,surge:this.s.weather.storm*1.1}}level(e=this.s.t){return nn(e,this.mods)}get hod(){return(this.s.t%24+24)%24}get day(){return by(this.s.t)}advance(e){const t=this.s,n=t.weather;t.t+=e,n.storm+=(n.stormTarget-n.storm)*(1-Math.exp(-e*.7));const s=Ri(t.t,this.mods)>0;for(s!==this.rising&&(this.rising=s,this.events.emit("tideTurn",{high:!s,level:this.level()}));Math.floor(t.t)>t.lastHour;)t.lastHour++,this.hourTick(t.lastHour)}market(e){return this.s.markets[e]}trades(e,t){return this.s.markets[e].target[t]>0}price(e,t){const n=this.s.markets[e],s=n.target[t];if(!s)return 0;const o=s/Math.max(n.stock[t],.08*s);return Li[t].base*this.s.priceLevel*ke(Math.pow(o,.8),.3,5)}ask(e,t){const n=this.s.markets[e];return this.price(e,t)*(1+n.spread)*(1+(n.tithed?this.s.gov.tithe:0))}bid(e,t){return this.price(e,t)*(1-this.s.markets[e].spread)}marketBuy(e,t,n,s,o=!0){const r=this.s.markets[e];let a=0,l=0;if(!r.target[t])return{qty:0,cost:0};for(;a<n-1e-6;){const c=Math.min(1,n-a);if(r.stock[t]<c)break;const h=this.price(e,t)*(1+r.spread),u=o&&r.tithed?h*this.s.gov.tithe:0,d=(h+u)*c;if(s.cash<d)break;s.cash-=d,r.cash+=h*c,this.govIncome(u*c),r.stock[t]-=c,a+=c,l+=d}return{qty:a,cost:l}}marketSell(e,t,n,s){const o=this.s.markets[e];let r=0,a=0;if(!o.target[t])return{qty:0,revenue:0};for(;r<n-1e-6;){const l=Math.min(1,n-r),c=this.price(e,t)*(1-o.spread)*l;if(o.cash<c)break;o.cash-=c,s.cash+=c,o.stock[t]+=l,r+=l,a+=c}return{qty:r,revenue:a}}recordPrices(e){for(const t of Nt){if(!e.target[t])continue;const n=e.hist[t];n.push(this.price(e.id,t)),n.length>120&&n.shift()}}wallet(e){const t=this.s;return e==="player"?t.player:e==="bank"?t.bank:e==="reeve"?t.gov:e==="public"?t.markets.exchange:e in t.markets?t.markets[e]:t.agents[Number(e.slice(1))]}ownerName(e){return e==="player"?"You":e==="bank"?"The Sluice Bank":e==="reeve"?"The Tide-Reeve":e==="public"?"Small holders":e in this.s.markets?this.s.markets[e].name:this.s.agents[Number(e.slice(1))].name}firm(e){return this.s.firms.find(t=>t.id===e)}plot(e){return this.s.plots.find(t=>t.id===e)}agentByName(e){return this.s.agents.find(t=>t.name===e)}homeMarket(e){return e.home.startsWith("row")||e.home==="tavern"?"quay":e.home.startsWith("cot")?"yard":e.home==="hulk"?"hulk":"exchange"}unemployed(){return this.s.agents.filter(e=>!e.firm)}causewayOpen(){return this.level()<Ci-.1}news(e,t){const n={t:this.s.t,text:e,kind:t};this.s.news.push(n),this.s.news.length>40&&this.s.news.shift(),this.events.emit("news",n)}remember(e,t,n){e.mem.push({t:this.s.t,kind:t,v:n}),e.mem.length>8&&e.mem.shift(),e.opinion=ke(e.opinion+n,-100,100)}govIncome(e){this.s.gov.cash+=e,this.s.gov.revToday+=e}govSpend(e,t){const n=this.s.gov,s=Math.max(0,Math.min(e,n.cash));return n.cash-=s,n.spendToday+=s,t.cash+=s,s}plotValue(e){const t=e.rent>0?e.rent:e.kind==="home"?4.5:5,n=this.s.bank.rate/7+.016,s=Or(this.s.t,this.mods,72),o=ke((s-e.elev+.6)/1.6,0,1),r=.45+.55*wf(this.s.t,e.elev,this.mods,72)*(1-.5*o);return t*(.35+.65*e.condition)*r/n}floodOdds(e){const t=Or(this.s.t,{weirGain:this.mods.weirGain,surge:0},24);return ke((t+1.1*Math.max(this.s.weather.storm,.25)-e.elev+.35)/1.2,.02,1)}premium(e){return this.plotValue(e)*.012*this.floodOdds(e)*1.4+.2}repairCost(e){const t=1-e.condition;return{timber:Math.ceil(t*6),marks:Math.round(t*24*this.s.priceLevel)}}firmValue(e){return e.alive?Math.max(60,e.cash-e.loan+22*Math.max(0,e.profitAvg)):60}sharePrice(e){return this.firmValue(e)/100}agentWorth(e){let t=e.cash+e.savings;for(const n of this.s.firms)t+=(n.shares["a"+e.id]??0)*this.firmValue(n)/100;return t}moneySupply(){const e=this.s;let t=e.gov.cash+e.player.cash+e.player.deposit+e.player.scrip*e.bank.scripRate;for(const n of e.agents)t+=n.cash+n.savings;for(const n of e.firms)t+=n.cash;for(const n of Object.values(e.markets))t+=n.cash;return t}cpi(){let e=0,t=0;for(const n of Nt){const s=au[n]??0;e+=s*this.price("exchange",n),t+=s*Li[n].base}return e/t}gini(){const e=this.s.agents.map(o=>Math.max(0,this.agentWorth(o))).sort((o,r)=>o-r),t=e.length,n=e.reduce((o,r)=>o+r,0)||1;let s=0;return e.forEach((o,r)=>s+=(2*(r+1)-t-1)*o),s/(t*n)}reserveRatio(){const e=this.s.bank;return e.cash/(e.scripOut+e.deposits+this.s.player.deposit+1)}hourTick(e){const t=this.s,n=e%24,s=this.level(e);this.weatherTick(n),t.flags.strike>0&&t.flags.strike--,t.flags.fair>0&&t.flags.fair--,n===5&&this.firmsBuyInputs(),this.production(n,s),n>=6&&n<=20&&this.carriers(s),this.floods(s),this.bankTick(),this.scheduleAgents(n),n===17&&this.payWages(),n===18&&this.households(),n===9&&this.day%2===0&&this.tradeShip();for(const o of Object.values(t.markets))this.recordPrices(o);n===0&&this.dailyClose(),this.events.emit("hour",{t:t.t})}weatherTick(e){const t=this.s.weather;t.stormLeft>0?(t.stormLeft--,t.stormLeft===0&&(t.stormTarget=0,this.news("The weather is breaking. The surge is going out of the water.","tide"))):this.day>2&&this.rng.chance(.011+.01*Qi(this.s.t))&&(t.stormTarget=this.rng.range(.55,1),t.stormLeft=this.rng.int(7,15),this.news(`Storm glass is falling. The Reeve warns of a surge of ${(t.stormTarget*1.1).toFixed(1)} m on top of the tide.`,"tide"));const n=e>=4&&e<=8?1:0;t.fog=ke(Qe(t.fog,n*(.35+.5*(1-Qi(this.s.t)))+this.rng.range(0,.12),.25),0,1),t.rain=ke(Qe(t.rain,t.storm>.3?t.storm:this.rng.chance(.04)?.4:0,.3),0,1),t.wind=ke(.2+t.storm*.75+this.rng.range(-.08,.12),0,1)}morale(e){if(!e.workers.length)return 0;let t=0;for(const n of e.workers)t+=this.s.agents[n].wellbeing;return .55+.45*(t/e.workers.length)}tideFactor(e,t=this.level()){let n=1;return e.tide==="ebb"?n=ke((e.tideElev-t)/.6,0,1):e.tide==="flood"&&(n=ke((t-e.tideElev)/.6,0,1)),e.out==="fish"&&(n*=1-.9*this.s.weather.storm),e.id==="combine"&&this.s.flags.strike>0&&(n=0),n}production(e,t){for(const n of this.s.firms){if(!n.alive||!n.out)continue;const s=Xl[n.id]??6;if(e<s||e>=s+12)continue;let o=n.workers.length*n.prod*this.tideFactor(n,t)*this.morale(n)*Sw[n.wagePolicy];for(const a of Nt){const l=n.inputs[a];l&&(o=Math.min(o,n.inv[a]/l))}if(o<=0)continue;for(const a of Nt){const l=n.inputs[a];l&&(n.inv[a]-=o*l)}n.inv[n.out]+=o,n.outToday+=o;const r=Math.floor(n.inv[n.out]);r>=1&&(n.inv[n.out]-=this.marketSell(n.market,n.out,r,n).qty)}}firmsBuyInputs(){for(const e of this.s.firms)if(e.alive){for(const t of Nt){const n=e.inputs[t];if(!n)continue;const s=e.out?e.workers.length*e.prod*12*n*1.15-e.inv[t]:n;s>0&&(e.inv[t]+=this.marketBuy(this.cheapest(t,s),t,s,e).qty)}e.site!=="hulk"&&this.marketBuy(e.market,"timber",.3,e)}}cheapest(e,t){const n=this.causewayOpen()?["exchange","quay","yard"]:["exchange","quay"];let s="exchange",o=1/0;for(const r of n){const a=this.s.markets[r];if(!a.target[e]||a.stock[e]<Math.min(t,2))continue;const l=this.price(r,e);l<o&&(o=l,s=r)}return s}carriers(e){const t=this.firm("carriers");if(!t||!t.alive||!t.workers.length)return;let n=t.workers.length*6;const s=[["exchange","quay",!0],["exchange","yard",e<Ci-.1]];for(const[o,r,a]of s)if(a)for(const l of Nt){if(n<=0)return;if(!this.trades(o,l)||!this.trades(r,l))continue;const c=this.price(o,l),h=this.price(r,l),[u,d]=h>c*1.11?[o,r]:c>h*1.11?[r,o]:[null,null];if(!u||!d)continue;const f=Math.min(4,n),g=this.marketBuy(u,l,f,t,!1);g.qty>0&&(this.marketSell(d,l,g.qty,t),n-=g.qty)}}floods(e){const t=this.s;for(const n of t.plots){const s=e-n.elev;if(s>0){n.wet||(n.wet=!0,n.floodCount++,this.events.emit("flood",{plot:n}),(n.owner==="player"||n.id==="row3")&&this.news(`The sea is over the sill at ${n.name}.`,"tide")),n.condition=ke(n.condition-.035*(s+.3)*(t.gov.seawall?.6:1),.05,1);const o=t.player.store[n.id];if(o)for(const r of Nt)o[r]=Math.floor(o[r]*.88)}else if(n.wet){if(n.wet=!1,n.insured&&n.owner==="player"&&n.condition<.9){const o=Math.min(t.bank.cash,this.repairCost(n).marks+this.repairCost(n).timber*this.price("exchange","timber"));t.bank.cash-=o,t.player.cash+=o,t.bank.confidence=ke(t.bank.confidence-o/4e3,0,1),this.news(`Flood cover on ${n.name} pays out ${o.toFixed(0)} marks.`,"you")}if(n.owner!=="player"&&n.condition<.8){const o=this.wallet(n.owner),r=(.9-n.condition)*30;o.cash>r+50&&this.marketBuy("exchange","timber",2,o).qty>0&&(o.cash-=r*.5,t.markets.exchange.cash+=r*.5,n.condition=.9)}}}}bankTick(){const e=this.s,t=e.bank,n=this.reserveRatio(),s=ke(.1+2*n-t.writeOffs/1500,0,1);if(t.confidence+=(s-t.confidence)*.025,t.writeOffs*=.995,!t.run&&t.confidence<.34?(t.run=!0,this.news("There is a queue at the Sluice Bank window. People want coin for their scrip.","bank"),this.events.emit("bankRun",{started:!0})):t.run&&t.confidence>.5&&(t.run=!1,this.news("The queue at the Bank has gone home. Scrip is passing again.","bank"),this.events.emit("bankRun",{started:!1})),t.run){const r=Math.min(t.scripOut*.03,t.cash*.6);if(t.scripOut-=r,t.cash-=r,!t.failed&&t.cash<60){t.failed=!0;const a=e.player,l=a.deposit*.5;a.deposit-=l;for(const c of e.agents){const h=c.savings*.4;c.savings-=h,t.deposits-=h,c.wellbeing*=.85}this.news(`The Sluice Bank has shut its window. Deposits are cut${l>1?`; you lose ${l.toFixed(0)} marks`:""}.`,"bank")}}const o=ke(.3+.7*t.confidence*Math.min(1,n/.2),.2,1)*(t.failed?.6:1);t.scripRate+=(o-t.scripRate)*.12,t.failed&&t.cash>600&&t.confidence>.45&&(t.failed=!1,this.news("The Sluice Bank reopens under the Reeve's seal.","bank"))}scheduleAgents(e){const t=this.day;for(const n of this.s.agents){const s=this.firm(n.firm),o=s?Xl[s.id]??6:6;let r;n.role==="Lightkeeper"?r=e>=15||e<9?"work":"sleep":e>=22||e<o-1?r="sleep":s&&s.alive&&e>=o&&e<o+11?r="work":!s&&e>=9&&e<13||e===17||e===18&&n.id%2===0?r="market":e>=19&&n.cash>20&&(n.trait!=="frugal"||(t+n.id)%3===0)?r="tavern":r="home",n.activity=r,n.dest=r==="work"&&s?s.site:r==="market"?this.s.markets[this.homeMarket(n)].site:r==="tavern"?"tavern":n.home,r==="work"&&s&&(s.site==="saltworks"||s.site==="mottpans")&&!n.home.startsWith("cot")&&!this.causewayOpen()&&(n.dest="exchange")}}payWages(){const e=this.s;for(const t of e.firms){if(!t.alive||!t.workers.length)continue;const n=t.id==="bank"?e.bank:t.id==="reeve"?e.gov:t,s=t.wage*Mw[t.wagePolicy]*e.priceLevel**.5,o=s*t.workers.length,r=ke(n.cash/o,0,1);for(const a of t.workers){const l=e.agents[a],c=s*r,h=c*e.gov.wageTax;n.cash-=c,t.id==="reeve"&&(e.gov.spendToday+=c),l.cash+=c-h,this.govIncome(h),r<.95&&(l.wellbeing*=.93)}}}households(){const e=this.s,t=e.flags.fair>0?1.4:1,n=this.firm("tavern");for(const s of e.agents){const o=this.homeMarket(s);if(s.firm||this.govSpend(5.5*e.priceLevel,s),s.cash<12&&s.savings>0){const h=Math.min(s.savings,25,e.bank.cash);s.savings-=h,e.bank.deposits-=h,e.bank.cash-=h,s.cash+=h}let r=0,a=0;for(const h of Nt){const u=(au[h]??0)*(h==="bread"||h==="oil"?t:1);if(!u)continue;const d=this.trades(o,h)&&e.markets[o].stock[h]>=u?o:"exchange",f=h==="bread"?3:h==="fish"||h==="oil"?1.5:.5;r+=f,a+=f*this.marketBuy(d,h,u,s).qty/u}s.wellbeing=ke(Qe(s.wellbeing,a/r,.3),.05,1);const l=this.plot(s.home);if(l&&l.rent>0){const h=e.agents.filter(f=>f.home===s.home).length,u=l.rent*(.4+.6*l.condition)*e.priceLevel**.5/h+s.arrears,d=Math.min(u,Math.max(0,s.cash-2));s.cash-=d,this.wallet(l.owner).cash+=d,s.arrears=Math.min(30,u-d),s.arrears>1&&(s.wellbeing*=.96),l.owner==="player"&&l.condition<.5&&this.rng.chance(.3)&&this.remember(s,"damp",-2)}if(s.savings>180&&e.bank.cash>200){const h=(s.savings-180)*.015;s.savings-=h,e.bank.deposits-=h,e.bank.cash-=h,s.cash+=h}const c=Math.max(0,s.cash-32)*.09*t+(s.activity==="tavern"?Math.min(1.4,Math.max(0,s.cash-10)):0);if(c>0){const h=c*.35,u=this.marketBuy("exchange","glass",h/this.ask("exchange","glass"),s).cost,d=c-h+(h-u)*.5;n?.alive&&(s.cash-=d,n.cash+=d,s.wellbeing=ke(s.wellbeing+.015,0,1))}if(s.cash>150){const h=Math.min(30,s.cash-120);s.cash-=h,s.savings+=h,e.bank.deposits+=h,e.bank.cash+=h}}}tradeShip(){const t=this.s.markets.exchange;let n=0,s=0;const o=Math.min(36,t.target.timber*1.45-t.stock.timber);if(o>0){const a=Math.min(o*7.4,t.cash*.4);t.cash-=a,t.stock.timber+=a/7.4}const r=[["glass",42,12],["salt",9,30]];for(const[a,l,c]of r){let h=0;for(;h<c&&t.stock[a]>.4*t.target[a]&&this.price("exchange",a)*(1+t.spread)<l;){const u=this.price("exchange",a)*(1+t.spread);t.cash+=u,t.stock[a]--,s+=u,h++}n+=h}this.news(n>4?`A trade ship clears the Weir: timber landed, ${s.toFixed(0)} marks of glass and salt taken aboard.`:"A trade ship lands timber but finds Shelf prices too dear and sails half empty.","market")}dailyClose(){const e=this.s,t=e.bank,n=this.day;for(const l of e.firms){if(!l.alive)continue;const c=this.plot(l.site);if(c&&c.rent>0&&l.id!=="bank"&&l.id!=="reeve"){const d=Math.min(l.cash,c.rent*e.priceLevel**.5);l.cash-=d;const f=this.wallet(c.owner);f.cash+=d,c.owner==="reeve"&&(e.gov.revToday+=d)}if(l.id==="tavern")for(const d of Nt)l.inv[d]=0;if(l.loan>0){const d=Math.min(l.cash,l.loan*t.rate/7);l.cash-=d,t.cash+=d}if(l.profitToday=l.cash-l.dayStartCash,l.profitAvg=Qe(l.profitAvg,l.profitToday,.25),l.lossDays=l.profitToday<-1?l.lossDays+1:Math.max(0,l.lossDays-1),l.id==="bank"||l.id==="reeve"){l.outToday=0;continue}const h=l.wage*Math.max(1,l.workers.length);if(l.cash<h&&l.loan<420&&!t.run&&!t.failed)l.loan+=70,l.cash+=70,t.scripOut+=70;else if(l.loan>0&&(l.cash>h*5||t.failed)){const d=Math.min(l.loan,t.failed?l.cash*.2:40);l.loan-=d,l.cash-=d,t.scripOut=Math.max(0,t.scripOut-d)}if(l.profitToday>0&&l.cash>h*3.5){const d=Math.min(l.profitToday*.5,l.cash-h*3.5);for(const[f,g]of Object.entries(l.shares))this.wallet(f).cash+=d*g/100;l.cash-=d}if(l.cash>h*9){const d=(l.cash-h*9)*.12;for(const[f,g]of Object.entries(l.shares))this.wallet(f).cash+=d*g/100;l.cash-=d}const u=this.unemployed();if(l.lossDays>=4&&l.profitAvg<-l.wage*.4&&l.cash<h*6&&l.workers.length>1){const d=e.agents[l.workers.pop()];d.firm=null,d.wellbeing*=.8,l.lossDays=1,this.news(`${l.name} lets ${d.name} go.`,"people")}else if(l.profitAvg>l.wage*.7&&l.workers.length<l.maxWorkers&&u.length){const d=u.sort((f,g)=>g.wellbeing-f.wellbeing)[0];d.firm=l.id,l.workers.push(d.id),this.news(`${d.name} takes a place at ${l.name}.`,"people")}else if(l.profitAvg>l.wage*2&&l.workers.length<l.maxWorkers&&!u.length){const d=e.firms.filter(f=>f.alive&&f!==l&&f.out&&f.workers.length>1&&f.profitAvg<l.profitAvg*.25).sort((f,g)=>f.profitAvg/f.workers.length-g.profitAvg/g.workers.length)[0];if(d){const f=e.agents[d.workers.pop()];f.firm=l.id,l.workers.push(f.id),l.wage*=1.03,this.news(`${f.name} leaves ${d.name} for better pay at ${l.name}.`,"people")}}else l.profitAvg>h*.3?l.wage*=1.012:l.lossDays>=2&&l.wage>7.5&&(l.wage*=.988);l.lossDays>=7&&l.loan>=420&&l.cash<h&&this.bankrupt(l),l.dayStartCash=l.cash,l.outToday=0}const s=this.reserveRatio();t.rate=ke(Qe(t.rate,.06+.5*(.4-s)+(t.run?.12:0),.35),.02,.4);const o=t.scripOut+t.deposits+e.player.deposit;if(!t.run&&!t.failed&&t.cash>o*.38){const l=(t.cash-o*.38)*.25,c=this.firm("bank");for(const[h,u]of Object.entries(c.shares))this.wallet(h).cash+=l*u/100;t.cash-=l}for(const l of e.agents){const c=Math.min(t.cash,l.savings*t.rate*.35/7);l.savings+=c,t.deposits+=c}for(const l of Object.values(e.markets)){const c=l.cash-l.float*e.priceLevel;if(!(c<=0))if(l.cash-=c,l.tithed){this.govIncome(c*.4);for(const h of e.agents)h.cash+=c*.6/e.agents.length}else this.firm("undertow").cash+=c}this.govClose(),this.playerClose();for(const l of e.agents){const c=[...l.friends,...l.kin];if(!c.length)continue;const h=c.reduce((u,d)=>u+e.agents[d].opinion,0)/c.length;l.opinion+=(h-l.opinion)*.1}this.rng.chance(.1)&&(e.markets.quay.stock.fish+=34,this.news("A shoal runs into the bay. The Quay is knee-deep in fish.","market"));const r=this.firm("combine");r?.alive&&!e.flags.strike&&this.morale(r)<.82&&this.rng.chance(.35)&&(e.flags.strike=30,this.news("The Rakers' Combine downs rakes. No salt from the common pans until tomorrow night.","people")),(n-3)%7===0&&(e.flags.fair=24,this.news("Springtide Fair: lamps on every boardwalk, and nobody is counting loaves.","people")),this.refreshContracts();const a=this.moneySupply();e.priceLevel+=(Math.pow(a/e.money0,.5)-e.priceLevel)*.15,e.stats.push({day:n,cpi:this.cpi(),money:a,unemployment:this.unemployed().length/e.agents.length,gini:this.gini(),scripRate:t.scripRate,rate:t.rate,paperRate:this.paperRate(),netWorth:this.playerNetWorth()}),e.stats.length>60&&e.stats.shift(),this.events.emit("day",{day:n})}bankrupt(e){const t=this.s;e.alive=!1;for(const n of e.workers)t.agents[n].firm=null,t.agents[n].wellbeing*=.75;e.workers=[],t.bank.writeOffs+=e.loan,t.bank.scripOut=Math.max(0,t.bank.scripOut-e.loan*.3),e.loan=0,e.shares={bank:100},t.player.shares[e.id]&&delete t.player.shares[e.id],this.news(`${e.name} is bankrupt. The Bank holds what is left.`,"market"),this.events.emit("bankrupt",{firm:e})}govClose(){const e=this.s,t=e.gov,n=e.bank;for(const s of e.plots){if(s.owner==="reeve")continue;const o=this.wallet(s.owner),r=Math.min(Math.max(0,o.cash),this.plotValue(s)*t.propTax);o.cash-=r,this.govIncome(r)}if(t.seawall=t.cash>60,t.seawall){this.govSpend(9*e.priceLevel,e.markets.exchange);const s=this.firm("carriers");s?.alive&&this.govSpend(6*e.priceLevel,s)}if(t.cash<40&&!n.failed)t.cash+=90,t.debt+=90,n.govDebt+=90,n.scripOut+=90,t.tithe=Math.min(.09,t.tithe+.005),this.news(`The Reeve borrows from the Bank and raises the tithe to ${(t.tithe*100).toFixed(1)}%.`,"reeve");else if(t.cash>450)if(t.debt>0){const s=Math.min(t.debt,90);t.cash-=s,t.debt-=s,n.govDebt-=s,n.scripOut=Math.max(0,n.scripOut-s)}else t.tithe>.025&&(t.tithe-=.005,this.news(`The Hall is flush. The tithe eases to ${(t.tithe*100).toFixed(1)}%.`,"reeve"));if(t.cash>600&&t.debt<=0){const s=(t.cash-600)*.1,o=e.plots.filter(a=>a.owner!=="player"&&!a.wet).sort((a,l)=>a.condition-l.condition)[0];o&&o.condition<.85&&(o.condition=Math.min(1,o.condition+.2),this.govSpend(s*.4,this.firm("carriers")?.alive?this.firm("carriers"):e.markets.exchange));const r=s*.6/e.agents.length;for(const a of e.agents)this.govSpend(r,a)}if(t.debt>0){const s=Math.min(t.cash,t.debt*n.rate/7);t.cash-=s,n.cash+=s}t.lastRev=t.revToday,t.lastSpend=t.spendToday,t.revToday=0,t.spendToday=0}paperOutstanding(){return this.s.player.paper.reduce((e,t)=>e+t.amount,0)}liquid(){const e=this.s.player;return e.cash+e.deposit*.9+e.scrip*this.s.bank.scripRate}paperRate(){const e=this.paperOutstanding(),t=ke(this.liquid()*1.5/(e+1),.4,1);return ke(this.s.player.paperConf*t+(this.s.flags.weirHeld?.25:0),.05,1)}paperLimit(){return Math.max(0,30+420*this.s.player.paperConf-this.paperOutstanding())}invCount(){return Nt.reduce((e,t)=>e+this.s.player.inv[t],0)}debtTotal(){return this.s.player.loans.reduce((e,t)=>e+t.principal,0)}creditLimit(){const e=this.s.player;let t=60+e.standing.bank*2.5+e.deposit*.8;for(const n of this.s.plots)n.owner==="player"&&(t+=this.plotValue(n)*.55);for(const[n,s]of Object.entries(e.shares))t+=s*this.sharePrice(this.firm(n))*.4;return Math.max(0,t-this.debtTotal())}playerAssets(){const e=this.s,t=e.player,n=[{id:"coin",label:"Coin",value:t.cash},{id:"scrip",label:"Sluice scrip",value:t.scrip*e.bank.scripRate},{id:"deposit",label:"On deposit",value:t.deposit}];let s=0;for(const o of Nt){let r=t.inv[o];for(const a of Object.values(t.store))r+=a[o];s+=r*this.bid("exchange",o)}return n.push({id:"goods",label:"Goods",value:s}),n.push({id:"deeds",label:"Deeds",value:e.plots.filter(o=>o.owner==="player").reduce((o,r)=>o+this.plotValue(r),0)}),n.push({id:"shares",label:"Shares",value:Object.entries(t.shares).reduce((o,[r,a])=>o+a*this.sharePrice(this.firm(r)),0)}),n.push({id:"owedToYou",label:"Owed to you",value:t.npcLoans.reduce((o,r)=>o+r.owed,0)}),n}playerLiabilities(){const e=this.s.player;return[{id:"bankLoans",label:"Bank loans (scrip)",value:this.debtTotal()*this.s.bank.scripRate},{id:"notesOut",label:"Your notes outstanding",value:this.paperOutstanding()},{id:"lien",label:"Lien on the Vask house",value:e.lien}]}playerNetWorth(){return this.playerAssets().reduce((e,t)=>e+t.value,0)-this.playerLiabilities().reduce((e,t)=>e+t.value,0)}playerClose(){const e=this.s,t=e.player,n=e.bank;for(const s of t.loans)if(s.principal*=1+s.rate/7,e.t>s.due){const o=Math.min(s.principal,t.scrip);if(t.scrip-=o,s.principal-=o,n.scripOut=Math.max(0,n.scripOut-o),s.principal>.5){const r=Math.min(s.principal*n.scripRate,t.cash+t.deposit),a=Math.min(r,t.deposit);t.deposit-=a,t.cash-=r-a,n.cash+=r-a,s.principal-=r/Math.max(.2,n.scripRate)}s.principal>.5&&(s.principal*=1.05,s.due+=24,t.standing.bank=ke(t.standing.bank-6,-100,100),this.news("A loan of yours is past due. The Bank adds its penalty and makes a note of you.","you"))}if(t.loans=t.loans.filter(s=>s.principal>.5),t.deposit>0&&!n.failed){const s=Math.min(n.cash,t.deposit*n.rate*.35/7);t.deposit+=s}for(const s of t.paper)if(!(e.t<s.due))if(t.cash>=s.amount)t.cash-=s.amount,this.wallet(s.holder).cash+=s.amount,t.paperConf=ke(t.paperConf+.025+s.amount/2500,0,1),s.holder.startsWith("a")&&this.remember(e.agents[Number(s.holder.slice(1))],"honoured",8),this.events.emit("paperDue",{paper:s,paid:!0}),s.amount=0;else{if(!s.defaulted){if(t.paperConf=ke(t.paperConf-.12,.02,1),s.holder.startsWith("a"))this.remember(e.agents[Number(s.holder.slice(1))],"dishonoured",-28);else for(const o of e.agents)this.rng.chance(.3)&&(o.opinion=ke(o.opinion-5,-100,100));this.news("A note with your name on it was presented and not paid. People will hear.","you")}s.defaulted=!0,s.amount*=1.04,this.events.emit("paperDue",{paper:s,paid:!1})}t.paper=t.paper.filter(s=>s.amount>.01);for(const s of t.npcLoans){if(e.t<s.due)continue;const o=e.agents[s.agent],r=Math.min(s.owed,Math.max(0,o.cash-6));o.cash-=r,t.cash+=r,s.owed-=r,s.owed>.5?(s.due+=48,this.news(`${o.name} could only pay ${r.toFixed(0)} of what they owe you, and asks for two more days.`,"you")):(this.remember(o,"repaid",6),this.news(`${o.name} has paid you back in full.`,"you"))}t.npcLoans=t.npcLoans.filter(s=>s.owed>.5);for(const s of e.plots){if(s.owner!=="player"||!s.insured)continue;const o=this.premium(s);t.cash>=o?(t.cash-=o,n.cash+=o):(s.insured=!1,this.news(`Flood cover on ${s.name} lapses: the premium went unpaid.`,"you"))}if(t.lien>0&&e.t>t.lienDue&&!e.flags.lienForeclosed){e.flags.lienForeclosed=1;const s=this.plot("vask");s.owner="bank",s.rent=4.2,this.news("The lien has fallen due unpaid. The Vask house is the Bank's now, and you are its tenant.","you")}if(e.flags.lienForeclosed&&this.plot("vask").owner==="bank"){const s=Math.min(t.cash,4.2);t.cash-=s,n.cash+=s}e.flags.weirHeld&&(t.cash+=14)}refreshContracts(){const e=this.s;for(const n of e.contracts)e.t>n.deadline&&n.taken&&(this.remember(e.agents[n.agent],"let down",-10),this.news(`You missed the delivery for ${e.agents[n.agent].name}.`,"you"));e.contracts=e.contracts.filter(n=>e.t<=n.deadline);let t=0;for(;e.contracts.length<3&&t++<10;){const n=this.rng.pick(e.agents),s=this.firm(n.firm);if(!s||!s.alive||s.id==="bank"||e.contracts.some(l=>l.agent===n.id))continue;const o=this.rng.pick(["timber","oil","bread","salt","fish","kelp"]),r=this.rng.int(3,7),a=Math.round(r*this.price("exchange",o)*1.55+8);e.contracts.push({id:e.player.nextId++,agent:n.id,good:o,qty:r,site:s.site,deadline:e.t+this.rng.int(22,44),pay:a,taken:!1})}}}const Tw=[{from:[-430,70,540],to:[-270,38,390],lookFrom:[-120,0,80],lookTo:[-70,2,10],dur:10,title:"TIDEWRIT",caption:"cine.intro1"},{from:[-292,8.5,26],to:[-128,7,20],lookFrom:[-210,4.4,-8],lookTo:[-50,4.4,-8],dur:9,caption:"cine.intro2"},{from:[300,26,170],to:[372,15,118],lookFrom:[433,4,50],lookTo:[433,5,50],dur:9,caption:"cine.intro3"},{from:[26,13,46],to:[4,6.4,4],lookFrom:[-22,5,14],lookTo:[-14,4.6,-4],dur:9,caption:"cine.intro4"}],Ew=[{from:[380,16,130],to:[470,22,150],lookFrom:[433,3,50],lookTo:[433,4,50],dur:9},{from:[-40,30,160],to:[-180,18,110],lookFrom:[-130,4,-10],lookTo:[-160,4,-10],dur:9}];class kw{active=!1;shots=[];index=0;t=0;done=()=>{};a=new H;b=new H;onShot=()=>{};play(e,t){this.shots=e,this.index=0,this.t=0,this.done=t,this.active=!0,this.onShot(e[0])}skip(){this.active&&(this.active=!1,this.onShot(null),this.done())}update(e,t){if(!this.active)return 0;const n=this.shots[this.index];this.t+=e;const s=jt(0,1,this.t/n.dur);t.position.set(...n.from).lerp(this.a.set(...n.to),s),t.lookAt(this.b.set(...n.lookFrom).lerp(this.a.set(...n.lookTo),s));const o=Math.max(1-jt(0,.9,this.t),jt(n.dur-.9,n.dur,this.t));return this.t>=n.dur&&(this.index++,this.t=0,this.index>=this.shots.length?(this.active=!1,this.onShot(null),this.done()):this.onShot(this.shots[this.index])),o}}const ti=(i,e)=>i[Math.abs(Math.floor(e))%i.length],pu={honouredOldNote:2,honoured:1,dishonoured:2,delivered:1,letDown:1,lentMoney:1,repaid:1,gift:1,raisedRent:1,easedRent:1,mendedRoof:1,damp:1,raisedWages:1,cutWages:1,gaveWork:1,heardWell:1,boughtDeed:1};function Aw(i,e){const t=!e.met,n=i.level(i.s.t+.2)>i.level();if(t)return Z(`social.intro.${e.trait}`,{role:()=>Po(e.role),name:e.name,first:e.name.split(" ")[0]});const s=e.mem[e.mem.length-1],o=s?Ly(s.kind):void 0;return s&&o&&pu[o]&&i.s.t-s.t<24*9?Z(`social.memory.${o}.${ti([...Array(pu[o]).keys()],e.id+s.t)}`):e.opinion>45?Z(ti(["social.greet.fond1","social.greet.fond2"],e.id+i.day)):e.opinion<-35?Z(ti(["social.greet.cold1","social.greet.cold2"],e.id)):e.wellbeing<.5?Z(ti(["social.greet.thin1","social.greet.thin2"],e.id+i.day)):Z(ti(n?["social.greet.rising1","social.greet.rising2"]:["social.greet.falling1","social.greet.falling2"],e.id+i.day))}function Rw(i,e){const t=i.s,n=i.firm(e.firm),s=i.ask(i.homeMarket(e),"bread")||i.ask("exchange","bread");if(!n||!n.alive)return Z("social.work.noPlace",{dole:Lt(5.5*t.priceLevel,1),loaf:Lt(s,1)});const o=n.wage*[.88,1,1.14][n.wagePolicy]*Math.sqrt(t.priceLevel),r=[];if(n.tide!=="none"){const a=i.tideFactor(n),l=Lo(t.t,i.mods,2).find(c=>c.high===(n.tide==="flood"));if(n.id==="combine"&&t.flags.strike>0)r.push(Z("social.work.strike"));else if(a>.5){const c=Math.round(n.outToday);r.push(n.tide==="ebb"?Z("social.work.bareGround",{units:()=>zl(n.out,c)}):Z("social.work.boatsOut",{count:c}))}else{const c=Z(n.tide==="ebb"?"social.work.waitEbb":"social.work.waitFlood"),h=l?Z(n.tide==="ebb"?"social.work.lowAt":"social.work.highAt",{time:()=>Ji(l.t)}):"";r.push(()=>w("social.work.idle",{wait:c(),when:typeof h=="function"?h():h}))}}else if(n.out){const a=Object.keys(n.inputs).find(h=>n.inv[h]<1),l=Math.round(n.outToday),c=n.out;r.push(a?Z("social.work.idleFor",{good:()=>Ai(a).toLocaleLowerCase()}):Z("social.work.turningOut",{place:()=>Zt(n.name),units:()=>zl(c,l)}))}else n.id==="carriers"?r.push(Z(i.causewayOpen()?"social.work.hauling":"social.work.causewayUnder")):n.id==="bank"?r.push(Z("social.work.bank",{scrip:Lt(t.bank.scripRate,2),rate:Lt(t.bank.rate*100,1)})):n.id==="reeve"?r.push(Z(t.gov.seawall?"social.work.reeveKept":"social.work.reeveNotKept",{tithe:Lt(t.gov.tithe*100,1),chest:Lt(t.gov.cash)})):r.push(Z("social.work.living"));return r.push(Z("social.work.wage",{wage:Lt(o,1),loaf:Lt(s,1)})),n.lossDays>=3?r.push(Z("social.work.red")):n.profitAvg>n.wage*2&&r.push(Z("social.work.doingWell")),ao(...r)}function Cw(i,e){const t=i.s,n=[],s=t.bank;s.failed?n.push(Z("social.gossip.bankShut")):s.run?n.push(Z("social.gossip.bankRun")):s.scripRate<.86&&n.push(Z("social.gossip.scripFalling",{rate:Lt(s.scripRate,2)}));const o=i.paperRate();o>.55?n.push(Z("social.gossip.paperGood")):i.paperOutstanding()>0&&o<.2&&n.push(Z("social.gossip.paperBad"));const r=t.plots.filter(h=>h.floodCount>0&&h.condition<.6&&h.kind==="home");if(r.length){const h=ti(r,e.id+i.day).name;n.push(Z("social.gossip.wetHouse",{place:()=>Zt(h)}))}t.weather.stormTarget>.4&&n.push(Z("social.gossip.storm")),i.causewayOpen()||n.push(Z("social.gossip.causewayShut",{town:Lt(i.price("exchange","salt"),1),yard:Lt(i.price("yard","salt"),1)}));const a=[...e.kin,...e.friends].map(h=>t.agents[h])[0];a&&(a.firm?a.wellbeing<.55?n.push(Z("social.gossip.friendHungry",{name:a.name})):a.opinion>40?n.push(Z("social.gossip.friendLikes",{name:a.name})):a.opinion<-30&&n.push(Z("social.gossip.friendDislikes",{name:a.name})):n.push(Z("social.gossip.friendJobless",{name:a.name})));const l=t.news.filter(h=>h.kind!=="you").slice(-4);if(l.length){const h=ti(l,e.id+i.hod).text;n.push(Z("social.gossip.heard",{news:()=>Ur(h)}))}const c=t.firms.find(h=>!h.alive);return c&&n.push(Z("social.gossip.deadHouse",{place:()=>Zt(c.name)})),n.push(Z("social.gossip.want",{goal:()=>Pw(mf(xc,e.goal)),amount:Lt(Math.round(e.cash+e.savings))})),ti(n,e.id*3+i.hod+i.day*5)}const Pw=i=>i.charAt(0).toLocaleUpperCase()+i.slice(1),Lw=["p1","p2","p3","p4","p5","p6","p7"],_n={m1:"A House on Stilts",m2:"First Ebb",m3:"A Name Worth Something",m4:"What the Low Water Shows",m5:"The Gate Ledger",m6:"Whose Tide",s1:"Oil for the Light",s2:"Maud's Flour",s3:"The Empty House"};function Dw(i){if(!i)return w("menu.onTheShelf");if(i==="After the Weir")return w("menu.afterWeir");if(i==="Free tide")return w("menu.freeTide");const e=Object.keys(_n).find(t=>_n[t]===i);return e?w(`missions.${e}.title`):i}class Pa{state;host;missions;handlers=new Map;lastPaper=0;current=null;constructor(e,t){this.host=e,this.state=t??{flags:{},pages:[],active:["m1"],done:[],ending:""},this.missions=this.define()}get sim(){return this.host.sim}flag(e){return this.state.flags[e]??0}set(e,t=1){this.state.flags[e]=t}near(e,t,n){const s=this.host.playerPos();return Math.hypot(s.x-e,s.z-t)<n}findPage(e){this.state.pages.includes(e)||(this.state.pages.push(e),this.host.sfx("page"),this.host.toast(w("story.pageFound",{title:w(`pages.${e}.title`)}),"info"))}englishTitle(e){return _n[e]??""}define(){const e=t=>()=>({x:pn[t].x,z:pn[t].z});return[{id:"m1",title:_n.m1,main:!0,objectives:[{done:t=>t.near(pn.vask.x,pn.vask.z,16)||t.flag("readLien")>0,mark:e("vask")},{done:t=>t.flag("readLien")>0,mark:e("vask")},{done:t=>t.flag("metOdalys")>0,mark:e("bank")}],onDone:t=>t.start("m2")},{id:"m2",title:_n.m2,main:!0,objectives:[{done:t=>t.flag("metHarrow")>0,mark:e("yard")},{done:t=>t.sim.s.player.harvested>=6,mark:()=>bt.panField},{done:t=>t.sim.s.player.tradeProfit>0,mark:e("yard")},{done:t=>t.flag("skimmer")>0,mark:e("yard")}],onDone:t=>t.start("m3")},{id:"m3",title:_n.m3,main:!0,objectives:[{done:t=>(t.sim.s.flags.oldNotesPaid??0)>=1},{done:t=>t.flag("paperIssued")>0,mark:e("quay")},{done:t=>t.flag("paperHonoured")>0,mark:e("bank")},{done:t=>t.flag("knowCounting")>0,mark:e("bank")}],onDone:t=>t.start("m4")},{id:"m4",title:_n.m4,main:!0,objectives:[{done:t=>t.near(bt.drowned.x,bt.drowned.z,60)||t.flag("strongbox")>0,mark:()=>bt.drowned},{done:t=>t.flag("strongbox")>0,mark:()=>bt.countingHouse}],onDone:t=>t.start("m5")},{id:"m5",title:_n.m5,main:!0,objectives:[{done:t=>t.near(bt.weirGallery.x,bt.weirGallery.z,70)&&Math.abs(t.host.playerPos().y-xt.gallery)<1.2||t.flag("gateLedger")>0,mark:()=>bt.weirWest},{done:t=>t.flag("gateLedger")>0,mark:()=>bt.weirGallery},{done:t=>t.flag("ally")>0}],onDone:t=>t.start("m6")},{id:"m6",title:_n.m6,main:!0,objectives:[{done:t=>t.state.ending!=="",mark:()=>bt.weirGallery}]},{id:"s1",title:_n.s1,main:!1,objectives:[{done:t=>t.flag("s1done")>0,mark:e("light")}]},{id:"s2",title:_n.s2,main:!1,objectives:[{done:t=>t.flag("s2done")>0,mark:e("bakery")}]},{id:"s3",title:_n.s3,main:!1,objectives:[{done:t=>t.sim.plot("row8").owner==="player",mark:e("row8")},{done:t=>t.sim.plot("row8").owner==="player"&&t.sim.plot("row8").condition>.9,mark:e("row8")}],onDone:t=>{const n=t.sim.s.agents.filter(s=>s.home==="row2"||s.home==="row3").slice(0,2);for(const s of n)s.home="row8",t.sim.remember(s,"mended roof",14);t.sim.plot("row8").name="No. 8 Low Rows",t.sim.news(`${n.map(s=>s.name).join(" and ")} move into No. 8 Low Rows. There is a lamp in the window for the first time in a year.`,"you"),Ut(t.sim,"combine",6)}}]}start(e){if(this.state.active.includes(e)||this.state.done.includes(e))return;this.state.active.push(e);const t=this.missions.find(n=>n.id===e);this.host.toast(w(t.main?"story.newChapter":"story.favourAsked",{title:w(`missions.${e}.title`)}),"info"),this.host.sfx("mission")}tick(){const e=this.sim.s.player;e.paper.length>0&&this.set("paperIssued"),e.paper.length<this.lastPaper&&e.paperConf>.13&&!e.paper.some(n=>n.defaulted)&&this.set("paperHonoured"),this.lastPaper=e.paper.length;let t=!1;for(const n of[...this.state.active]){const s=this.missions.find(r=>r.id===n);let o=!0;s.objectives.forEach((r,a)=>{const l=`${n}:${a}`;!this.flag(l)&&o&&r.done(this)&&(this.set(l),t=!0,this.host.sfx("ui_tab")),this.flag(l)||(o=!1)}),o&&(this.state.active=this.state.active.filter(r=>r!==n),this.state.done.push(n),this.host.toast(w(s.main?"story.chapterClosed":"story.favourDone",{title:w(`missions.${n}.title`)}),"good"),s.onDone?.(this),t=!0)}return t}missionViews(){const e=(t,n)=>({id:t.id,title:w(`missions.${t.id}.title`),summary:w(`missions.${t.id}.summary`),main:t.main,state:n,objectives:t.objectives.map((s,o)=>({text:w(`missions.${t.id}.objectives.${o}`),done:n==="done"||this.flag(`${t.id}:${o}`)>0}))});return[...this.state.active.map(t=>e(this.missions.find(n=>n.id===t),"active")),...this.state.done.map(t=>e(this.missions.find(n=>n.id===t),"done")).reverse()]}pageViews(){return Lw.map(e=>({id:e,title:w(`pages.${e}.title`),text:w(`pages.${e}.text`),where:w(`pages.${e}.where`),found:this.state.pages.includes(e)}))}marks(){const e=[];for(const t of this.state.active){const n=this.missions.find(r=>r.id===t),s=n.objectives.findIndex((r,a)=>!this.flag(`${t}:${a}`)),o=s>=0?n.objectives[s].mark?.(this):null;o&&e.push({x:o.x,z:o.z,label:w(`missions.${t}.title`),kind:"mission"})}for(const t of this.sim.s.contracts)t.taken&&e.push({x:pn[t.site].x,z:pn[t.site].z,label:w("map.deliver",{amount:Ki(t.good,t.qty)}),kind:"contract"});return e.push({x:pn.vask.x,z:pn.vask.z,label:w("map.home"),kind:"home"}),e}say(e,t,n,s,o){this.handlers.clear();const r=o.map(([a,l,c,h,u])=>(this.handlers.set(a,c??(()=>null)),{id:a,disabled:u,get label(){return Ss(l)},get hint(){return h===void 0?void 0:Ss(h)}}));return this.current={get speaker(){return Ss(e)},get role(){return Ss(t)},agentId:n,get text(){return Ss(s)},options:r},this.current}narrate(e,t,n){return this.say(e,"",-1,t,n)}choose(e){const t=this.handlers.get(e),n=t?t():null;return this.current=n??null,this.current}talk(e){const t=this.sim,n=t.s.agents[e],s=Aw(t,n);return n.met=!0,this.root(n,s)}role(e){return()=>Po(e.role)}root(e,t){const n=this.sim,s=n.s.player,o=c=>()=>this.root(e,c),r=[];this.storyOptions(e,r),e.oldNote>0&&r.push(["note",Z("dlg.common.payNote"),()=>{const c=yw(n,e.id);return this.host.sfx(c.ok?"coins":"deny"),this.root(e,c.ok?ao(()=>zn(c),Z("dlg.common.payNoteThanks")):()=>zn(c))},Z("dlg.hints.marks",{amount:Lt(e.oldNote)}),s.cash<e.oldNote]);for(const c of n.s.contracts)c.agent!==e.id||!c.taken||r.push([`c${c.id}`,()=>w("dlg.common.haveYour",{amount:Ki(c.good,c.qty)}),()=>{const h=Mf(n,c.id);return this.host.sfx(h.ok?"coins":"deny"),this.root(e,h.ok?ao(Z("dlg.common.onTheDay"),()=>zn(h)):()=>zn(h))},Z("dlg.hints.plusMarks",{amount:Lt(c.pay)}),s.inv[c.good]<c.qty]);const a=ww(n,e.id);a>0&&r.push(["lend",Z("dlg.common.lend",{amount:Lt(a)}),()=>{const c=_w(n,e.id,a);return this.host.sfx(c.ok?"coin":"deny"),this.root(e,c.ok?ao(Z("dlg.common.lendThanks"),()=>zn(c)):()=>zn(c))},Z("dlg.hints.backIn3Days",{amount:Lt(Math.round(a*1.12))}),s.cash<a]),r.push(["work",Z("dlg.common.work"),o(Rw(n,e))]),r.push(["news",Z("dlg.common.news"),o(Cw(n,e))]);const l=["bread","fish"].find(c=>s.inv[c]>0);return l&&e.wellbeing<.75&&r.push(["gift",Z(l==="bread"?"dlg.common.giftBread":"dlg.common.giftFish"),()=>{const c=bw(n,e.id,l);return this.root(e,c.ok?ao(()=>zn(c),Z("dlg.common.giftThanks")):()=>zn(c))}]),r.push(["bye",Z("dlg.common.bye")]),this.say(e.name,this.role(e),e.id,t,r)}storyOptions(e,t){const n=this.sim,s=n.s.player,o=(a,l)=>()=>(l?.(),this.root(e,a)),r=this.flag("gateLedger")>0&&!this.flag("ally");switch(e.name){case"Odalys Brenn":this.flag("metOdalys")?this.state.done.includes("m2")&&this.flag("m3:2")&&!this.flag("knowCounting")?t.push(["s_od2",Z("dlg.odalys.paperAgain"),()=>this.say(e.name,this.role(e),e.id,Z("dlg.odalys.countingHouse"),[["a",Z("dlg.odalys.why"),o(Z("dlg.odalys.whyReply"),()=>this.set("knowCounting"))]])]):this.flag("gateLedger")&&!this.flag("odalys")&&t.push(["s_od3",Z("dlg.odalys.ledgerInHand"),()=>this.say(e.name,this.role(e),e.id,Z("dlg.odalys.confession"),[["a",Z("dlg.odalys.debt"),o(Z("dlg.odalys.debtReply"),()=>{this.set("odalys"),e.oldNote=200,n.remember(e,"heard well of you",20)})],["b",Z("dlg.odalys.watched"),o(Z("dlg.odalys.watchedReply"),()=>{this.set("odalys"),e.oldNote=200,n.remember(e,"let down",-15)})]])]):t.push(["s_od1",Z("dlg.odalys.askHouse"),()=>this.say(e.name,this.role(e),e.id,Z("dlg.odalys.intro"),[["a",Z("dlg.odalys.howFind"),o(Z("dlg.odalys.howFindReply"),()=>this.set("metOdalys"))],["b",Z("dlg.odalys.ifNot"),o(Z("dlg.odalys.ifNotReply"),()=>this.set("metOdalys"))]])]),r&&t.push(["s_od4",Z("dlg.odalys.whoToTell"),o(Z("dlg.odalys.whoToTellReply"))]);break;case"Harrow Tem":this.state.active.includes("m2")&&!this.flag("metHarrow")?t.push(["s_ha1",Z("dlg.harrow.glean"),()=>this.say(e.name,this.role(e),e.id,Z("dlg.harrow.gleanCustom"),[["a",Z("dlg.harrow.understood"),o(Z("dlg.harrow.understoodReply"),()=>{this.set("metHarrow"),Ut(n,"combine",4)})]])]):this.state.active.includes("m2")&&this.flag("m2:2")&&!this.flag("skimmer")&&t.push(["s_ha2",Z("dlg.harrow.raked"),o(Z("dlg.harrow.rakedReply"),()=>{this.set("skimmer"),this.host.giveSkimmer(),Ut(n,"combine",8),n.remember(e,"heard well of you",10)})]),r&&t.push(["s_ha3",Z("dlg.harrow.ledger"),o(Z("dlg.harrow.ledgerReply"),()=>this.ally(1))]);break;case"Pell Arrow":r?t.push(["s_pe1",Z("dlg.pell.ledger"),o(Z("dlg.pell.ledgerReply"),()=>this.ally(2))]):this.flag("pellTalk")||t.push(["s_pe0",Z("dlg.pell.whatDo"),o(Z("dlg.pell.whatDoReply",{tithe:Lt(n.s.gov.tithe*100,1)}),()=>this.set("pellTalk"))]);break;case"Sabe Quill":r?t.push(["s_sa1",Z("dlg.sabe.ledger"),o(Z("dlg.sabe.ledgerReply"),()=>{s.cash+=120,this.ally(3)})]):this.flag("sabeTalk")||t.push(["s_sa0",Z("dlg.sabe.place"),o(Z("dlg.sabe.placeReply"),()=>this.set("sabeTalk"))]);break;case"Aurel Mott":r?t.push(["s_au1",Z("dlg.aurel.ledger"),o(Z("dlg.aurel.ledgerReply"),()=>this.ally(4))]):this.flag("aurelTalk")||t.push(["s_au0",Z("dlg.aurel.daughter"),o(Z("dlg.aurel.daughterReply"),()=>this.set("aurelTalk"))]);break;case"Wren Dask":!this.flag("s1")&&!this.flag("s1done")?t.push(["s_wr1",Z("dlg.wren.knew"),o(Z("dlg.wren.knewReply"),()=>{this.set("s1"),this.start("s1")})]):this.flag("s1")&&!this.flag("s1done")&&t.push(["s_wr2",Z("dlg.wren.oil"),o(Z("dlg.wren.oilReply"),()=>{s.inv.oil-=4,this.set("s1done"),this.findPage("p4"),n.remember(e,"delivered",22),Ut(n,"reeve",5)}),()=>Ki("oil",4),s.inv.oil<4]);break;case"Maud Kettering":!this.flag("s2")&&!this.flag("s2done")?t.push(["s_ma1",Z("dlg.maud.short"),o(Z("dlg.maud.shortReply",{price:Lt(n.price("exchange","kelp"),1)}),()=>{this.set("s2"),this.start("s2")})]):this.flag("s2")&&!this.flag("s2done")&&t.push(["s_ma2",Z("dlg.maud.kelp"),o(Z("dlg.maud.kelpReply"),()=>{s.inv.kelp-=8,s.cash+=34;const a=n.firm("bakery");a&&(a.inv.kelp+=8,a.cash=Math.max(0,a.cash-34)),this.set("s2done"),this.findPage("p5"),n.remember(e,"delivered",20)}),()=>w("dlg.maud.kelpHint",{amount:Ki("kelp",8),pay:Lt(34)()}),s.inv.kelp<8]);break;case"Tobin Kettering":!this.flag("s3")&&n.plot("row8").owner!=="player"&&t.push(["s_to1",Z("dlg.tobin.no8"),o(Z("dlg.tobin.no8Reply",{price:Lt(yc(n,"row8"))}),()=>{this.set("s3"),this.start("s3")})]);break}}ally(e){this.set("ally",e);const t=this.sim;Ut(t,e===1?"combine":e===2?"reeve":e===3?"undertow":"bank",e===4?15:25),this.host.music("tense")}interact(e,t){const n=this.sim,s=n.level(),o=["ok",Z("dlg.common.stepBack")],r=["ok",Z("dlg.common.leaveIt")];if(e==="lore"&&t==="stones")return this.findPage("p2"),this.narrate(Z("lore.stones.title"),Z("lore.stones.text"),[o]);if(e==="lore"&&t==="cistern"){this.findPage("p3");const a=yf(n.s.t,1);return this.narrate(Z("lore.cistern.title"),Z("lore.cistern.text",{range:()=>Ir(a)}),[o])}if(e==="strongbox")return this.flag("strongbox")?this.narrate(Z("lore.strongbox.title"),Z("lore.strongbox.empty"),[r]):s>sw+.75?this.narrate(Z("lore.strongbox.title"),Z("lore.strongbox.underWater"),[["ok",Z("dlg.common.comeBackLower")]]):this.flag("knowCounting")===0&&!this.state.done.includes("m3")?this.narrate(Z("lore.strongbox.title"),Z("lore.strongbox.seized"),[r]):this.narrate(Z("lore.strongbox.title"),Z("lore.strongbox.open"),[["take",Z("lore.strongbox.take"),()=>(this.set("strongbox"),this.findPage("p6"),n.s.player.paperConf=ke(n.s.player.paperConf+.15,0,1),n.news("Word is going round the Quay that a Vask has been seen out on the Drowned Quarter at the bottom of the ebb.","you"),this.host.music("reveal"),this.host.save(),null)]]);if(e==="lore"&&t==="gateledger")return this.flag("strongbox")?this.flag("gateLedger")?this.narrate(Z("lore.gateLedger.title"),Z("lore.gateLedger.known"),[["ok",Z("dlg.common.closeIt")]]):this.narrate(Z("lore.gateLedger.title"),Z("lore.gateLedger.read"),[["ok",Z("lore.gateLedger.take"),()=>(this.set("gateLedger"),this.findPage("p7"),this.host.music("tense"),this.host.save(),null)]]):this.narrate(Z("lore.gateLedger.lockedTitle"),Z("lore.gateLedger.locked"),[r]);if(e==="console")return this.console();if(e==="bell"){const a=Lo(n.s.t,n.mods,2),l={t1:()=>Ji(a[0].t),l1:()=>Ir(a[0].level),t2:()=>Ji(a[1].t)};return this.narrate(Z("lore.bell.title"),()=>`${w("lore.bell.text")}

${Z(a[0].high?"lore.bell.nextHigh":"lore.bell.nextLow",l)()}`,[o])}return null}console(){const e=Z("lore.console.title"),t=["ok",Z("dlg.common.stepBack")];if(this.state.ending){const o=this.state.ending==="open"?"lore.console.setOpen":this.state.ending==="hold"?"lore.console.setHold":"lore.console.setSold";return this.narrate(e,Z("lore.console.after",{state:Z(o)}),[t])}if(!this.flag("strongbox"))return this.narrate(e,Z("lore.console.chained"),[t]);if(!this.flag("ally"))return this.narrate(e,Z("lore.console.nobodyTold"),[["ok",Z("dlg.common.notYet")]]);const n=this.flag("ally"),s=["","lore.console.allyHarrow","lore.console.allyReeve","lore.console.allySabe","lore.console.allyMott"][n];return this.narrate(e,Z("lore.console.ready",{who:s?Z(s):""}),[["open",Z("lore.console.open"),()=>this.end("open"),Z("lore.console.openHint")],["hold",Z("lore.console.hold"),()=>this.end("hold"),Z("lore.console.holdHint")],["sell",Z("lore.console.sell"),()=>this.end("sell"),Z("lore.console.sellHint",{amount:Lt(1500)}),n!==4],["wait",Z("dlg.common.notYet")]])}end(e){const t=this.sim,n=t.s,s=n.player;if(this.state.ending=e,this.host.sfx("lever"),e==="open"){n.flags.weirGain=.86,n.bank.writeOffs+=1100,n.bank.confidence=Math.min(n.bank.confidence,.3),Ut(t,"combine",40),Ut(t,"bank",-70),s.paperConf=ke(s.paperConf+.25,0,1);for(const o of n.agents)t.remember(o,"heard well of you",o.home.startsWith("row")||o.home.startsWith("cot")?30:o.firm==="bank"?-30:8);t.news("The Weir gates are open on the flood. The Low Rows will not drown this spring — and paper secured on drowned houses is suddenly worth very little.","bank")}else if(e==="hold"){n.flags.weirGain=.92,n.flags.weirHeld=1,s.paperConf=ke(s.paperConf+.35,0,1),n.bank.writeOffs+=350,Ut(t,"reeve",20),Ut(t,"bank",-40);for(const o of n.agents)t.remember(o,"heard well of you",o.home.startsWith("row")?12:0);t.news("A Vask holds the Weir. The gates stand on the old order, tolls are payable to the holder, and Vask paper is passing like coin.","you")}else{s.cash+=1500,n.bank.cash=Math.max(0,n.bank.cash-1500),n.flags.weirGain=1.07,n.bank.confidence=ke(n.bank.confidence+.15,0,1),Ut(t,"bank",50),Ut(t,"combine",-50);for(const o of n.agents)(o.home.startsWith("row")||o.home.startsWith("cot"))&&t.remember(o,"let down",-25);t.news('The Bank announces "improvements to the gate regime". Flood cover in the Low Rows is to cost more this spring.',"bank")}return this.host.music("ending"),this.host.ending(e),this.host.save(),null}readLien(){this.flag("readLien")||(this.set("readLien"),this.findPage("p1"))}}function Sf(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,l=new Mt;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in o){const u=mu(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);const g=mu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function mu(i){let e,t,n,s=-1,o=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}const r=new e(o),a=new Qt(r,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else r.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}class Iw{parts=new Map;frame=new nt;fx=0;fy=0;fz=0;frot=0;m=new nt;q=new ci;e=new Tn;mats;col;constructor(e,t){this.mats=e,this.col=t}at(e,t,n,s=0){return this.fx=e,this.fy=t,this.fz=n,this.frot=s,this.frame.makeRotationY(s).setPosition(e,t,n),this}push(e,t,n,s,o,r,a=0,l=0){this.e.set(a,r,l,"YXZ"),this.m.compose(new H(n,s,o),this.q.setFromEuler(this.e),new H(1,1,1)),this.m.premultiply(this.frame),t.applyMatrix4(this.m);let c=this.parts.get(e);c||this.parts.set(e,c=[]),c.push(t.index?t.toNonIndexed():t)}box(e,t,n,s,o,r,a,l=0,c=0,h=0){const u=new It(t,n,s),d=u.attributes.uv,f=this.mats.scale[e],g=[[s,n],[s,n],[t,s],[t,s],[t,n],[t,n]];for(let x=0;x<6;x++)for(let p=0;p<4;p++){const m=x*4+p;d.setXY(m,d.getX(m)*g[x][0]/f,d.getY(m)*g[x][1]/f)}return u.translate(0,n/2,0),this.push(e,u,o,r,a,l,c,h),this}cyl(e,t,n,s,o,r,a,l=8,c=0,h=0){const u=new cn(t,n,s,l,1),d=u.attributes.uv,f=this.mats.scale[e];for(let g=0;g<d.count;g++)d.setXY(g,d.getX(g)*Math.PI*2*Math.max(t,n)/f,d.getY(g)*s/f);return u.translate(0,s/2,0),this.push(e,u,o,r,a,0,c,h),this}cone(e,t,n,s,o,r,a=10){return this.cyl(e,.001,t,n,s,o,r,a)}sphere(e,t,n,s,o,r=!1,a=1){const l=new ii(t,14,r?7:10,0,Math.PI*2,0,r?Math.PI/2:Math.PI);return l.scale(1,a,1),this.push(e,l,n,s,o,0),this}gable(e,t,n,s,o,r,a,l=0,c){const h=this.mats.scale[e],u=t/2,d=n/2,f=Math.hypot(d,s),g=[],x=[],p=(I,_,k,b,y,P)=>{g.push(...I,..._,...k,...I,...k,...b),x.push(0,0,y,0,y,P,0,0,y,P,0,P)};p([-u,0,d],[u,0,d],[u,s,0],[-u,s,0],t/h,f/h),p([u,0,-d],[-u,0,-d],[-u,s,0],[u,s,0],t/h,f/h);const m=new Mt;m.setAttribute("position",new je(g,3)),m.setAttribute("uv",new je(x,2)),m.computeVertexNormals(),this.push(e,m,o,r,a,l);const A=c??e,S=this.mats.scale[A],M=new Mt,N=u-.35;return M.setAttribute("position",new je([N,0,d,N,0,-d,N,s,0,-N,0,-d,-N,0,d,-N,s,0],3)),M.setAttribute("uv",new je([0,0,n/S,0,d/S,s/S,0,0,n/S,0,d/S,s/S],2)),M.computeVertexNormals(),this.push(A,M,o,r,a,l),this}geo(e,t,n,s,o,r=0,a=0,l=0){if(!t.attributes.uv){const c=t.attributes.position.count;t.setAttribute("uv",new je(new Float32Array(c*2),2))}return this.push(e,t,n,s,o,r,a,l),this}world(e,t){const n=Math.cos(this.frot),s=Math.sin(this.frot);return[this.fx+e*n+t*s,this.fz-e*s+t*n]}walk(e,t,n,s,o,r="wood",a=0,l=s,c=!1){const[h,u]=this.world(n,o),d=this.frot+a;return this.col.addWalkable({cx:h,cz:u,hx:e/2,hz:t/2,cos:Math.cos(d),sin:Math.sin(d),y0:this.fy+s,y1:this.fy+l,surface:r,indoor:c}),this}wall(e,t,n,s,o,r,a=0){const[l,c]=this.world(s,r),h=this.frot+a;return this.col.addBlocker({cx:l,cz:c,hx:e/2,hz:n/2,cos:Math.cos(h),sin:Math.sin(h),y0:this.fy+o,y1:this.fy+o+t}),this}point(e,t,n){const[s,o]=this.world(e,n);return new H(s,this.fy+t,o)}build(e){const t=new kt;t.name=e;for(const[n,s]of this.parts){const o=s.map(l=>{for(const c of Object.keys(l.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&l.deleteAttribute(c);return l}),r=Sf(o,!1);if(!r)continue;for(const l of s)l.dispose();const a=new ot(r,this.mats.map[n]);a.castShadow=n!=="window"&&n!=="lamp"&&n!=="road"&&n!=="brine",a.receiveShadow=!0,a.name=`${e}:${n}`,t.add(a)}return this.parts.clear(),t}}const qi={x0:-276,x1:6,z:-10,y:3.4,width:4},gu=["red","ochre","teal"];function Nw(i,e,t,n){const s={group:new kt,lamps:[],smoke:[],doors:{},spots:{},interact:[],clock:new H,lightTop:new H,mills:[],bell:new H,galleryLights:[]},o=T=>{const B=new Iw(i,e);return r.push([T,B]),B},r=[],a=(T,B)=>t.at(T,B),l=(T,B,v,L)=>{s.interact.push({id:`${T}:${B}`,kind:T,ref:B,label:v,pos:L})},c=(T,B,v,L,C=0,F=.9,W=1.2)=>{T.box("drift",F+.22,W+.22,.1,B,v-.11,L,C),T.box("window",F,W,.14,B,v,L,C),T.box("drift",.06,W,.16,B,v,L,C)},h=(T,B,v,L,C=3.2)=>{T.cyl("iron",.06,.09,C,B,v,L,6),T.box("iron",.5,.05,.05,B+.2,v+C-.1,L),T.box("lamp",.26,.36,.26,B+.42,v+C-.52,L),T.cone("iron",.24,.16,B+.42,v+C-.16,L,4),s.lamps.push(T.point(B+.42,v+C-.34,L))},u=(T,B,v,L,C)=>{T.cyl("tar",.07,.08,1.3,v,L,C,6),T.box("drift",.6,.42,.06,v,L+1,C),T.box("paper",.42,.28,.07,v,L+1.07,C),l("deed",B.id,B.label,T.point(v,L+1.1,C))},d=(T,B,v,L)=>{T.cyl("deck",.36,.34,.95,B,v,L,10),T.cyl("iron",.375,.375,.06,B,v+.2,L,10).cyl("iron",.375,.375,.06,B,v+.7,L,10)},f=(T,B,v,L,C=.8,F=0)=>{T.box("drift",C,C*.8,C,B,v,L,F)},g=(T,B,v,L,C,F)=>{for(let W=0;W<C;W++)T.sphere("sack",.36,B+F.range(-.5,.5),v+.22+(W>2?.4:0),L+F.range(-.4,.4),!1,.62)},x=(T,B,v,L,C,F,W)=>{T.box("deck",2.6,.1,1.2,B,v+.85,L,C);for(const[ie,le]of[[-1.2,-.5],[1.2,-.5],[-1.2,.5],[1.2,.5]]){const _e=Math.cos(C),Y=Math.sin(C);T.box("tar",.1,.85,.1,B+ie*_e+le*Y,v,L-ie*Y+le*_e)}for(let ie=-1;ie<=1;ie++){const le=B+ie*.8*Math.cos(C),_e=L-ie*.8*Math.sin(C);F==="salt"?T.cone("salt",.3,.42,le,v+.95,_e,8):F==="glass"?T.box("lamp",.5,.6,.05,le,v+.95,_e,C+W.range(-.3,.3),-.2):F==="kelp"?T.sphere("kelp",.3,le,v+1.08,_e,!1,.5):F==="fish"?T.box("iron",.6,.12,.4,le,v+.95,_e,C):T.sphere("sack",.3,le,v+1.1,_e,!1,.6)}},p=(T,B,v,L=!1)=>{const C=a(B.x,B.z),F=new Kt(Math.floor(ji(B.x,B.z)*1e9));T.at(B.x,C,B.z,B.rot);const W=v-C,ie=qi.y-C,le=F.pick(["tar","tar","drift"]),_e=F.pick(gu);for(const oe of[-4.6,0,4.6])for(const re of[-4.2,0,4.2])T.cyl("tar",.2,.26,W+1.4,oe,-1.4,re,7);T.box("tar",.14,.14,9.6,-4.6,W*.45,0,0,.42).box("tar",.14,.14,9.6,4.6,W*.45,0,0,-.42),T.box("deck",11,.24,10,0,W-.24,0).walk(11,10,0,W,0),T.box(le,7.6,3,6,0,W,-1).wall(7.6,3,6,0,W,-1),T.gable(F.chance(.5)?"shingle":"thatch",8.8,7.6,2.3,0,W+3,-1,0,le),T.box(_e,1,2,.12,-1.6,W,2.04),c(T,1.7,W+1.15,2.06),c(T,3.84,W+1.15,-1,Math.PI/2),c(T,-3.84,W+1.15,-1.6,Math.PI/2),T.cyl("iron",.16,.16,1.7,2.3,W+3.7,-2,6);for(const oe of[-5.3,5.3])T.box("drift",.08,.08,9.8,oe,W+.95,0).wall(.2,1,9.8,oe,W,0);T.box("drift",4.2,.08,.08,-3.2,W+.95,4.9).box("drift",4.2,.08,.08,3.2,W+.95,4.9),T.wall(4.2,1,.2,-3.2,W,4.9).wall(4.2,1,.2,3.2,W,4.9).wall(11,1,.2,0,W,-4.95);for(const oe of[-5.3,-1.1,1.1,5.3])T.box("drift",.1,.95,.1,oe,W,4.9);const Y=Math.abs(B.z-qi.z)-5-qi.width/2+.3,ee=Math.atan2(ie-W,Y);T.box("deck",1.8,.14,Math.hypot(Y,ie-W),0,(W+ie)/2-.14,5+Y/2,0,-ee),T.walk(1.8,Y,0,W,5+Y/2,"wood",0,ie);for(let oe=1;oe<3;oe++)T.cyl("tar",.12,.14,W+1,.8,-1,5+Y*oe/3,6);d(T,4.2,W,3.6),F.chance(.6)&&g(T,-4.2,W,3.4,3,F),F.chance(.5)&&T.box("cloth",2.4,1.3,.04,-3.4,W+1.1,-4.6),L||(s.doors[B.id]=T.point(-1.6,W,3),s.spots[B.id]=[T.point(2.5,W,3.6),T.point(-3.8,W,1)],u(T,B,1.3,ie,5+Y-.6)),T.cyl("tar",.1,.1,2.4,3.2,0,-3.4,6).cyl("tar",.1,.1,2.4,.6,0,-3.4,6).box("tar",2.8,.08,.08,1.9,2.2,-3.4);for(let oe=0;oe<4;oe++)T.box("kelp",.5,1.4,.05,.9+oe*.66,.8,-3.4,0,0,F.range(-.1,.1));s.lamps.push(T.point(-.9,W+2.3,2.2)),T.box("lamp",.2,.3,.2,-.9,W+2.15,2.2),B.id==="vask"&&l("bed","vask","Your bed",T.point(-1.6,W+.9,2.6))},m=(T,B,v)=>{const L=a(B.x,B.z);T.at(B.x,L,B.z,B.rot);const{w:C,d:F,h:W}=v;T.box("stone",C+.5,1.6,F+.5,0,-1,0),T.box(v.wall,C,W,F,0,.6,0).wall(C+.4,W+2,F+.4,0,-1,0),T.gable(v.roof,C+1.1,F+1.2,v.rise,0,W+.6,0,0,v.wall),T.box("brick",.9,v.rise+1.2,.9,C*.28,W+.6,-F*.2);const ie=gu[Math.floor(ji(B.x,B.z)*3)];T.box(ie,1.1,2.1,.14,0,.6,F/2+.02).box("stone",1.8,.3,1.2,0,.3,F/2+.6);for(let le=0;le<v.floors;le++){const _e=1.6+le*2.9;for(const Y of[-C*.32,C*.32])c(T,Y,_e,F/2+.04);c(T,C/2+.04,_e,0,Math.PI/2),c(T,-C/2-.04,_e,F*.2,Math.PI/2),le>0&&c(T,0,_e,F/2+.04)}return s.doors[B.id]=T.point(0,.3,F/2+1.3),L},A=o("town"),S=o("rows"),M=o("yard"),N=o("headland"),I=o("sea"),_=o("moor");for(const T of Fr){const B=new Kt(Math.floor(ji(T.x*3,T.z*7)*1e9));switch(T.kind){case"stilt":p(S,T,n(T.id)??3.8);break;case"townhouse":{m(A,T,{w:10,d:9,h:6,wall:B.chance(.5)?"plaster":"plasterWarm",roof:"slate",rise:3.2,floors:2}),u(A,T,3.4,0,6.2),s.spots[T.id]=[A.point(-2.5,0,6.4)];break}case"cottage":{m(M,T,{w:9,d:6,h:2.6,wall:"stone",roof:"thatch",rise:2.4,floors:1}),u(M,T,3.2,0,4.4),d(M,-3.6,0,3.6),s.spots[T.id]=[M.point(2,0,4.6)];break}case"bakery":case"chandlery":{const v=A;m(v,T,{w:11,d:8,h:3.4,wall:T.kind==="bakery"?"plasterWarm":"tar",roof:"slate",rise:3,floors:1}),v.box("cloth",5,.06,2.2,-2.4,3,5,0,.22),v.box("tar",.1,2.9,.1,-4.8,0,6).box("tar",.1,2.9,.1,0,0,6),x(v,-2.4,0,5.4,0,T.kind==="bakery"?"sack":"fish",B);for(let L=0;L<3;L++)d(v,3.4+L*.8,0,4.8+L%2*.5);s.smoke.push(v.point(11*.28,8.4,-1.6)),s.spots[T.id]=[v.point(-2.4,0,4.4),v.point(3.6,0,6)],u(v,T,5.2,0,6.6),h(v,-6.4,0,6);break}case"carriers":{const v=A;m(v,T,{w:8,d:7,h:3.2,wall:"drift",roof:"shingle",rise:2.6,floors:1}),v.box("stone",14,.25,10,12,0,0);for(const[L,C]of[[6,-4.5],[18,-4.5],[6,4.5],[18,4.5]])v.cyl("tar",.2,.2,3.4,L,0,C,6);v.gable("shingle",14.6,10.6,1.8,12,3.4,0);for(const L of[9,14])v.box("deck",3,.5,1.6,L,.7,1).cyl("tar",.6,.6,.12,L-1,.1,1.9,10,Math.PI/2).cyl("tar",.6,.6,.12,L+1,.1,1.9,10,Math.PI/2),v.box("tar",.08,.08,2.4,L,.9,2.6,0,.2);g(v,16,.25,-2,5,B),f(v,8,.25,-3),v.wall(1,2,1,8,0,-3),s.spots[T.id]=[v.point(11,.25,3.4),v.point(16,.25,0),v.point(7,.25,-1)],u(v,T,5.4,0,5.4);break}case"tavern":{const v=A;m(v,T,{w:15,d:10,h:5.4,wall:"tar",roof:"thatch",rise:3.6,floors:2}),v.box("deck",15,.3,4,0,0,7).walk(15,4,0,.3,7);for(const L of[-7,-2.4,2.4,7])v.cyl("tar",.16,.16,3,L,.3,8.8,6);v.box("shingle",15.6,.14,4.6,0,3.3,7,0,.12);for(const L of[-5,5])v.box("deck",2.6,.1,.9,L,1,7.4).box("tar",2.4,.1,.4,L,.75,8.3).box("tar",.1,.7,.8,L-1.1,.3,7.4).box("tar",.1,.7,.8,L+1.1,.3,7.4),v.box("lamp",.2,.3,.2,L,2.8,8.6),s.lamps.push(v.point(L,2.9,8.6));v.box("ochre",1.8,.9,.08,0,3.6,5.1),d(v,-7.8,0,5.6),d(v,8,0,5.8),s.spots[T.id]=[v.point(-5,.3,8.6),v.point(5,.3,8.6),v.point(-2,.3,7),v.point(2.4,.3,6.6),v.point(7.4,.3,7.4),v.point(-7,.3,7)],l("bed","tavern","Take a room at the Slack Water",v.point(0,1.4,5.3)),u(v,T,9,0,6);break}case"markethall":{const v=A,L=a(T.x,T.z);v.at(T.x,L,T.z,T.rot),v.box("stone",30,1.4,19,0,-1.05,0).walk(30,19,0,.35,0,"stone");for(const F of[-13,-7.8,-2.6,2.6,7.8,13])for(const W of[-8,8])v.cyl("tar",.28,.34,5,F,.35,W,8).wall(.7,5,.7,F,.35,W),v.box("tar",.2,.2,2.6,F,4.2,W+(W<0?.9:-.9),0,W<0?.8:-.8);v.box("tar",28,.3,.3,0,5.2,-8).box("tar",28,.3,.3,0,5.2,8);for(const F of[-13,-2.6,7.8])v.box("tar",.26,.26,16,F,5.2,0);v.gable("slate",32,21,4.6,0,5.4,0,0,"drift"),["salt","fish","kelp","glass","sack","salt"].forEach((F,W)=>x(v,-10.4+W%3*10.4,.35,W<3?-4.6:4.6,0,F,B)),v.box("tar",4.4,1.1,1.1,0,.35,0).wall(4.4,1.2,1.1,0,.35,0).box("brass",.5,.5,.3,1.4,1.45,0),v.box("drift",3.6,1.8,.1,0,2.2,-.6).box("dark",3.3,1.5,.12,0,2.35,-.6);for(const F of[-13,13])for(const W of[-8,8])v.box("lamp",.22,.34,.22,F*.96,3.6,W*.92),s.lamps.push(v.point(F*.96,3.7,W*.92));l("market","exchange","Sluicegate Exchange",v.point(0,1.6,1)),v.box("tar",.14,2.4,.14,9.2,0,11).box("tar",.14,2.4,.14,11.4,0,11).box("drift",2.6,1.5,.1,10.3,.9,11);for(let F=0;F<5;F++)v.box("paper",.42,.52,.12,9.5+F%3*.8,1.05+Math.floor(F/3)*.66,11.02,0,0,B.range(-.06,.06));l("notices","board","Notice board",v.point(10.3,1.6,11.3)),s.spots[T.id]=[v.point(-10.4,.35,-3.2),v.point(0,.35,-3.4),v.point(10.4,.35,6),v.point(-10.4,.35,6),v.point(0,.35,5.8),v.point(5,.35,1.5),v.point(-5,.35,2),v.point(-1.5,.35,-1.4)],s.doors[T.id]=v.point(0,.35,1.6);break}case"cellar":case"shed":{const v=T.kind==="cellar"?A:T.id==="yardshed"?M:S,L=n(T.id)??a(T.x,T.z),C=a(T.x,T.z),F=Math.max(0,L-C);if(v.at(T.x,C,T.z,T.rot),F>.5){for(const W of[-4,0,4])for(const ie of[-3,3])v.cyl("tar",.2,.24,F+1,W,-1,ie,6);v.box("deck",10.5,.24,9,0,F-.24,1).walk(10.5,9,0,F,1),v.box("deck",2,.14,7.2,0,F/2-.2,8.6,0,Math.atan2(F,6.6)).walk(2,6.6,0,F,8.8,"wood",0,.1)}v.box(T.kind==="cellar"?"stone":"drift",8,3.2,6,0,F,0).wall(8,3.2,6,0,F,0),v.gable(T.kind==="cellar"?"slate":"shingle",8.8,7,2,0,F+3.2,0,0,"drift"),v.box("tar",2.6,2.6,.12,0,F,3.03).box("iron",.3,.3,.1,.9,F+1.2,3.1),f(v,3,F,4,.9,.3),d(v,-3,F,4),u(v,T,2.4,F,4.4),s.doors[T.id]=v.point(0,F,3.8),s.spots[T.id]=[v.point(-2,F,4.6),v.point(3.6,F,4.8)];break}case"quaymarket":{const v=S,L=a(T.x,T.z),C=qi.y-L;v.at(T.x,L,T.z,0);const F=T.z-7-(qi.z+qi.width/2);v.box("deck",4,.24,F+.4,0,C-.24,-7-F/2).walk(4,F+.6,0,C,-7-F/2),v.box("deck",34,.24,14,0,C-.24,0).walk(34,14,0,C,0);for(let ie=-16;ie<=16;ie+=8)for(const le of[-6,0,6])v.cyl("tar",.22,.28,C+2.4,ie,-2.4,le,7);for(const ie of[-12,-6,6,12])v.cyl("tar",.16,.16,3,ie,C,-5,6);v.box("cloth",10,.05,4.6,-9,C+3,-3.6,0,.1).box("cloth",10,.05,4.6,9,C+3,-3.6,0,.1),v.cyl("tar",.14,.14,2.7,-12,C,-1.6,6).cyl("tar",.14,.14,2.7,-6,C,-1.6,6).cyl("tar",.14,.14,2.7,6,C,-1.6,6).cyl("tar",.14,.14,2.7,12,C,-1.6,6),x(v,-9,C,-3.6,0,"fish",B),x(v,9,C,-3.6,0,"kelp",B),v.box("tar",3.6,1.1,1,0,C,-3.6).wall(3.6,1.2,1,0,C,-3.6).box("dark",2.6,1.3,.1,0,C+1.5,-4.3).box("drift",2.9,1.6,.08,0,C+1.35,-4.36),l("market","quay","Low Rows Quay",v.point(0,C+1.3,-2.6));for(let ie=0;ie<6;ie++)f(v,-14+ie*1.1,C,4.6+ie%2*.9,.8,ie);const W=a(T.x+14,T.z+19)-L;v.box("deck",3,.16,Math.hypot(12,C-W),14,(C+W)/2-.16,13,0,Math.atan2(C-W,12)).walk(3,12.6,14,C,13.1,"wood",0,W-.05);for(const ie of[-16.5,16.5])h(v,ie,C,6.4,2.8),h(v,ie,C,-6.4,2.8);v.wall(34,1,.2,-3.6,C,7).wall(.2,1,14,-17,C,0).wall(.2,1,14,17,C,0),v.box("drift",26,.08,.08,-4,C+.95,6.95),s.spots[T.id]=[v.point(-9,C,-2.2),v.point(9,C,-2.2),v.point(-3,C,2),v.point(4,C,3),v.point(-12,C,3),v.point(12,C,-1),v.point(0,C,-1.8)],s.doors[T.id]=v.point(0,C,-2);break}case"yardmarket":{const v=M,L=a(T.x,T.z);v.at(T.x,L,T.z,0),v.box("stone",16,.6,10,0,-.4,0).walk(16,10,0,.2,0,"stone");for(const C of[-7,0,7])for(const F of[-4,4])v.cyl("tar",.22,.26,3.6,C,.2,F,7);v.gable("shingle",17.4,11.4,2.4,0,3.8,0,0,"drift");for(let C=0;C<9;C++)v.cone("salt",B.range(.8,1.5),B.range(.7,1.3),-6+C%5*2.8,.2,2.6+Math.floor(C/5)*1.6,9);g(v,5.4,.2,-2.6,6,B),v.box("tar",3.6,1.1,1,0,.2,-2.6).wall(3.6,1.2,1,0,.2,-2.6).box("dark",2.6,1.3,.1,0,1.7,-3.3),v.cyl("brass",.5,.5,.06,2.6,1.3,-2.6,12).box("iron",.06,1.2,.06,2.6,1.3,-2.6),l("market","yard","Rakers' Yard",v.point(0,1.4,-1.6)),h(v,-8.6,0,5.6),h(v,8.6,0,-5.6),s.spots[T.id]=[v.point(-4,.2,0),v.point(4,.2,1),v.point(0,.2,-1),v.point(6,.2,-1.2),v.point(-6.4,.2,-2.6)],s.doors[T.id]=v.point(0,.2,-1);break}case"saltworks":{const v=M,L=a(T.x,T.z),C=(n(T.id)??3.1)-L;v.at(T.x,L,T.z,T.rot);for(const F of[-5,0,5])for(const W of[-3.6,3.6])v.cyl("tar",.24,.3,C+1.5,F,-1.5,W,7);v.box("deck",13,.24,10,0,C-.24,0).walk(13,10,0,C,0),v.box("drift",9,3,6,-1,C,-1.4).wall(9,3,6,-1,C,-1.4).gable("shingle",10,7,2,-1,C+3,-1.4,0,"drift"),v.box("brick",1.4,7.5,1.4,4.6,C,-2.6).wall(1.4,3,1.4,4.6,C,-2.6),s.smoke.push(v.point(4.6,C+7.8,-2.6)),v.box("kiln",1.2,.7,.1,-1,C+.2,1.62);for(let F=0;F<4;F++)v.cone("salt",.7,.8,-4.6+F*1.5,C,3.4,8);v.box("deck",2.4,.16,Math.hypot(13,C),0,C/2-.16,11.4,0,Math.atan2(C,13)).walk(2.4,13.4,0,C,11.6,"wood",0,-.05),s.spots[T.id]=[v.point(-3,0,22),v.point(4,0,27),v.point(-8,0,30),v.point(9,0,20),v.point(0,0,34),v.point(2,C,3)],s.doors[T.id]=v.point(-1,C,2.4),u(v,T,5.6,C,4.2);break}case"jetty":{const v=T.id==="deepdock"?A:S,L=n(T.id)??3.3,C=a(T.x,T.z);v.at(T.x,0,T.z,T.rot);const F=T.id==="deepdock"?30:36;v.box("deck",3.4,.24,F,0,L-.24,F/2-2).walk(3.4,F,0,L,F/2-2);for(let W=0;W<=F-3;W+=6)for(const ie of[-1.6,1.6])v.cyl("tar",.2,.26,L+9,ie,-9,W,7);for(let W=4;W<F-2;W+=10)v.cyl("tar",.16,.16,.9,1.5,L,W,6);v.box("deck",7,.24,5,0,L-.24,F-2).walk(7,5,0,L,F-2),f(v,2,L,F-2,.9,.4),g(v,-2,L,F-1,3,B),h(v,-1.4,L,F-4,2.8),Math.abs(C-L)>.6&&v.box("deck",3.4,.16,Math.hypot(8,L-C),0,(L+C)/2-.16,-2-8/2,0,-Math.atan2(L-C,8)).walk(3.4,8,0,C-.05,-2-8/2,"wood",0,L),s.spots[T.id]=[v.point(0,L,F-3),v.point(-1,L,F/2),v.point(1,L,6),v.point(2.4,L,F-1)],s.doors[T.id]=v.point(0,L,2),u(v,T,1.3,L,1);break}case"bank":{const v=A,L=a(T.x,T.z);v.at(T.x,L,T.z,T.rot),v.box("stoneDark",24,2.6,18,0,-1.4,-1).walk(24,7,0,1.2,4.5,"stone"),v.box("stone",12,.16,4.4,0,.5,10,0,Math.atan2(1.2,4)).walk(12,4,0,1.2,10,"stone",0,0),v.box("stoneDark",20,8,11,0,1.2,-4.5).wall(20,9,11,0,0,-4.5);for(const C of[-9,-5.4,-1.8,1.8,5.4,9])v.cyl("stone",.5,.58,6.6,C,1.2,6.6,12).wall(1,6.6,1,C,1.2,6.6);v.box("stone",21,.9,8.4,0,7.8,4.2).gable("stoneDark",8.6,22,2.6,0,8.7,4.2,Math.PI/2,"stone"),v.cyl("stoneDark",5.2,5.2,1.4,0,9.2,-4.5,16).sphere("copper",5,0,10.6,-4.5,!0,.9).cyl("copper",.5,.7,1.4,0,14.9,-4.5,8).box("lamp",.5,.7,.5,0,16.2,-4.5),s.lamps.push(v.point(0,16.5,-4.5)),v.box("brass",2.4,4.2,.2,0,1.2,1.05);for(const C of[-6.5,6.5]){c(v,C,4.2,1.06,0,1.3,2.4);for(let F=-2;F<=2;F++)v.box("iron",.05,2.4,.05,C+F*.26,4.2,1.2)}v.box("tar",5,1.15,1.2,-5.4,1.2,3.2).wall(5,1.3,1.2,-5.4,1.2,3.2).box("brass",4.6,.06,1,-5.4,2.35,3.2),v.box("iron",.05,1.2,.05,-7.6,2.4,3.2).box("iron",.05,1.2,.05,-3.2,2.4,3.2).box("iron",4.5,.05,.05,-5.4,3.55,3.2),l("bank","bank","The Sluice Bank",v.point(-5.4,2.6,4.2)),s.spots[T.id]=[v.point(-5.4,1.2,2.2),v.point(4,1.2,4),v.point(0,1.2,5.4)],s.doors[T.id]=v.point(0,1.2,1.8);for(const C of[-11,11])h(v,C,0,11.4,3.6);break}case"hall":{const v=A;m(v,T,{w:14,d:10,h:6,wall:"stone",roof:"slate",rise:3.4,floors:2}),v.box("stone",5,15,5,8.6,0,2.5).wall(5,15,5,8.6,0,2.5),v.box("stoneDark",5.6,.5,5.6,8.6,15,2.5).cone("slate",4,4.4,8.6,15.5,2.5,4),v.cyl("plaster",1.9,1.9,.14,8.6,10.2,5.06,20,Math.PI/2),s.clock.copy(v.point(8.6,10.2+1.9,5.2));for(const L of[-7,12])h(v,L,0,7);s.spots[T.id]=[v.point(-3,0,6.6),v.point(8.6,0,6.4)];break}case"glassworks":{const v=A;m(v,T,{w:16,d:9,h:4.6,wall:"brick",roof:"slate",rise:2.8,floors:1});for(const L of[-5,5])v.cyl("brick",1.2,3,7.4,L,0,-8.6,12).wall(5.4,7,5.4,L,0,-8.6),v.box("kiln",1.3,1.1,.2,L,.5,-5.72),s.smoke.push(v.point(L,7.8,-8.6));for(let L=0;L<7;L++)v.box("lamp",.9,1.2,.05,-6.4+L*.5,0,5.6+L%2*.2,0,-.16-L*.01);v.box("tar",5,.14,.14,-4.9,.6,5.3),v.cone("sack",1.6,1,6.4,0,6,9),s.spots[T.id]=[v.point(-3,0,6.6),v.point(5,0,-4.6),v.point(-5,0,-4.6),v.point(3.4,0,6.4)],u(v,T,7.4,0,6);break}case"manor":{const v=N;m(v,T,{w:18,d:11,h:7,wall:"plaster",roof:"slate",rise:3.8,floors:2}),v.box("plaster",7,5.6,8,-11.5,.6,-4).wall(7.4,7,8.4,-11.5,0,-4).gable("slate",8,9,2.6,-11.5,6.2,-4,0,"plaster"),v.box("plaster",7,5.6,8,11.5,.6,-4).wall(7.4,7,8.4,11.5,0,-4).gable("slate",8,9,2.6,11.5,6.2,-4,0,"plaster");for(const[L,C,F,W]of[[0,24,44,.6],[-22,12,.6,24],[22,12,.6,24]])v.box("stone",F,1.8,W,L,0,C).wall(F,1.8,W,L,0,C);v.box("brass",.3,2.6,.3,-2,0,24).box("brass",.3,2.6,.3,2,0,24);for(const L of[-8,8])h(v,L,0,8,3.6);s.spots[T.id]=[v.point(-3,0,8),v.point(6,0,14)];break}case"lighthouse":{const v=N,L=a(T.x,T.z);v.at(T.x,L,T.z,T.rot),v.cyl("stone",3.1,4.6,22,0,-1,0,18).wall(8.4,22,8.4,0,-1,0),v.cyl("red",3.55,3.75,2.2,0,9,0,18).cyl("red",4.25,4.45,2.2,0,1.2,0,18),v.cyl("iron",4.2,4.2,.3,0,21,0,18).cyl("window",2.3,2.3,2.8,0,21.3,0,12).cone("copper",3,2.4,0,24.1,0,12);for(let C=0;C<12;C++)v.box("iron",.06,1.1,.06,Math.cos(C/12*Math.PI*2)*4.1,21.3,Math.sin(C/12*Math.PI*2)*4.1);s.lightTop.copy(v.point(0,22.7,0)),v.box("brass",1.1,2.1,.2,0,0,4.5),v.box("stone",7,3,6,-8,0,1).wall(7,3,6,-8,0,1).gable("slate",7.8,7,2.2,-8,3,1,0,"stone").box("teal",1,2,.12,-8,0,4.04),c(v,-6,1.5,4.05),s.doors[T.id]=v.point(-8,0,5),s.spots[T.id]=[v.point(2.6,0,6.4),v.point(-4,0,7)],h(v,5,0,6);break}case"hulk":{const v=I,L=n("hulk")??2.5;v.at(T.x,0,T.z,T.rot);const C=36,F=14,W=[],ie=[],le=ee=>5.4*Math.pow(Math.sin(Math.PI*Math.min(.97,Math.max(.03,ee))),.55);for(let ee=0;ee<F;ee++){const oe=ee/F,re=(ee+1)/F;for(const be of[-1,1]){const Re=[be*le(oe),L+1,-C/2+oe*C],Ge=[be*le(re),L+1,-C/2+re*C],st=[be*le(re)*.35,-3.2,-C/2+re*C],Ve=[be*le(oe)*.35,-3.2,-C/2+oe*C],rt=be>0?[Re,Ve,st,Re,st,Ge]:[Re,Ge,st,Re,st,Ve];for(const q of rt)W.push(q[0],q[1],q[2]);ie.push(oe*6,2,oe*6,0,re*6,0,oe*6,2,re*6,0,re*6,2)}}const _e=new Mt;_e.setAttribute("position",new je(W,3)),_e.setAttribute("uv",new je(ie,2)),_e.computeVertexNormals(),v.geo("hull",_e,0,0,0),v.box("deck",9.4,.24,30,0,L-.24,0).walk(9.4,30,0,L,0);for(const ee of[-1,1])v.wall(.3,1.2,30,ee*4.9,L,0).box("tar",.14,.14,30,ee*4.8,L+.9,0);v.wall(9.4,1.2,.3,0,L,-15),v.box("tar",6.4,2.6,6,0,L,-9).wall(6.4,2.6,6,0,L,-9).box("shingle",7,.16,6.8,0,L+2.6,-9,0,0,.06),c(v,1.8,L+1.2,-5.96),v.box("teal",1,2,.12,-1.4,L,-5.96),v.cyl("tar",.3,.4,13,0,L,3,8,.1,.14).cyl("tar",.12,.14,8,.8,L+8,3.6,6,0,1.2),v.box("cloth",7,.05,5.4,.4,L+3.4,6.4,0,.14,.05);for(const[ee,oe]of[[-3.6,4],[3.8,4],[-3.6,9],[3.8,9]])v.cyl("tar",.1,.1,3.3,ee,L,oe,6);v.box("tar",3.4,1.05,1,0,L,6.6).wall(3.4,1.2,1,0,L,6.6);for(let ee=0;ee<5;ee++)v.box("lamp",.3,.42,.04,-1.2+ee*.6,L+1.08,6.5,.3*ee);l("market","hulk","The Hulk",v.point(0,L+1.3,7.8));for(let ee=0;ee<5;ee++)f(v,-3.4+ee%2*.9,L,10+ee*.9,.8,ee);d(v,3.6,L,11.4);const Y=a(T.x,T.z)+.05;v.at(T.x,0,T.z,T.rot+Math.PI),v.box("deck",2.2,.16,Math.hypot(13,L-Y),-5.6,(L+Y)/2-.16,-21.4,0,-Math.atan2(L-Y,13)).walk(2.2,13,-5.6,Y,-21.4,"wood",0,L),v.box("deck",4,.24,3,-5.2,L-.24,-14.4).walk(4,3.4,-5.2,L,-14.6),v.at(T.x,0,T.z,T.rot);for(const[ee,oe]of[[-4.4,-13],[4.4,12],[0,-5.6]])v.box("lamp",.24,.36,.24,ee,L+2.3,oe).box("iron",.04,.5,.04,ee,L+2.66,oe),s.lamps.push(v.point(ee,L+2.5,oe));s.spots[T.id]=[v.point(0,L,5.2),v.point(2.8,L,0),v.point(-2.6,L,10),v.point(3,L,-4)],s.doors[T.id]=v.point(-1.4,L,-5);break}}}[[-220,-36,0],[-160,-36,0],[-100,-36,0],[-40,-36,0],[-220,16,Math.PI],[-100,16,Math.PI]].forEach(([T,B,v],L)=>p(S,{id:`shack${L}`,x:T,z:B,rot:v,label:""},3.6+L%3*.3,!0)),[[135,-156,0],[212,-156,0],[160,-60,0],[250,-80,0],[70,-92,Math.PI/2],[322,-205,0],[26,-150,Math.PI/2],[330,-118,-Math.PI/2]].forEach(([T,B,v],L)=>{const C=new Kt(900+L);m(A,{id:`fill${L}`,x:T,z:B,rot:v},{w:C.range(7.5,10.5),d:C.range(6.5,8.5),h:C.chance(.5)?3.3:6,wall:C.pick(["plaster","plasterWarm","stone","brick"]),roof:C.chance(.7)?"slate":"shingle",rise:C.range(2.4,3.4),floors:1}),d(A,5.6,0,3.2),C.chance(.6)&&f(A,-5.4,0,3.4,.9,.3),delete s.doors[`fill${L}`]});const y=Fr.find(T=>T.id==="exchange");A.at(y.x+24,a(y.x+24,y.z+2),y.z+2,0),A.cyl("stone",1.3,1.4,.9,0,0,0,12).wall(2.6,1,2.6,0,0,0).cyl("brine",1.05,1.05,.05,0,.7,0,12),A.cyl("tar",.1,.1,2.6,-1.2,0,0,6).cyl("tar",.1,.1,2.6,1.2,0,0,6).box("tar",2.8,.14,.14,0,2.6,0).gable("shingle",3.4,2.2,.7,0,2.7,0);const P=new Kt(4242);for(let T=0;T<16;T++){const B=y.x+P.range(-22,22),v=y.z+(P.chance(.5)?-13.5:13.5)+P.range(-1.5,1.5);A.at(B,a(B,v),v,P.range(0,3)),T%3===0?d(A,0,0,0):T%3===1?f(A,0,0,0,P.range(.7,1.1)):g(A,0,0,0,4,P)}Uw(S,s,a,h),Fw(M),Ow(I,N,s,a,l),Bw(I,s,l),zw(_,s,a,l),Hw(i,t,s.group);const z=o("lamps");for(const T of gc)for(let B=0;B<T.length-1;B++){const v=ai[T[B]],L=ai[T[B+1]],C=Math.hypot(L.x-v.x,L.z-v.z);for(let F=12;F<C-6;F+=34){const W=F/C,ie=-(L.z-v.z)/C,le=(L.x-v.x)/C,_e=v.x+(L.x-v.x)*W+ie*2.6,Y=v.z+(L.z-v.z)*W+le*2.6,ee=a(_e,Y);ee<.4||e.ground(_e,Y,ee+1).onDeck||(z.at(_e,ee,Y,Math.atan2(-ie,-le)+Math.PI/2),h(z,0,0,0))}}const O=[[-150,110],[-60,150],[-300,110],[-380,250],[40,250],[140,330],[-200,230],[260,150],[-520,250],[0,330],[330,230],[-90,300]];for(const[T,B]of O){const v=a(T,B);I.at(T,v,B,0);for(let L=Math.ceil(v);L<5;L++)I.cyl(L%2?"red":"salt",.11,.11,1,0,L-v,0,6);I.cyl("drift",.11,.13,Math.ceil(v)-v+.01,0,0,0,6).cyl("brass",.16,.16,.08,0,-v,0,8)}for(const[T,B]of r)s.group.add(B.build(T));return s}function Uw(i,e,t,n){const{x0:s,x1:o,z:r,y:a,width:l}=qi,c=o-s;i.at((s+o)/2,0,r,0),i.box("deck",c,.24,l,0,a-.24,0).walk(c,l,0,a,0);for(let h=-c/2+3;h<=c/2-2;h+=9){const u=(s+o)/2+h;for(const d of[-1.7,1.7]){const f=t(u,r+d);i.cyl("tar",.18,.24,a-f+1.2,h,f-1.2,d,7)}i.box("tar",.16,.16,l-.2,h,a-.42,0)}for(let h=-c/2+14;h<c/2;h+=30)n(i,h,a,1.75,2.9);for(const[h,u]of[[o,1],[s,-1]]){const f=t(h+u*14,r);i.at(h+u*14/2,0,r,u*Math.PI/2),i.box("deck",l,.16,Math.hypot(14,a-f),0,(a+f)/2-.16,0,0,Math.atan2(a-f,14)),i.walk(l,14+.4,0,a,0,"wood",0,f-.04)}e.spots.spine=[]}function Fw(i,e,t){i.at(-465,-.6,190,0);for(let l=0;l<=14;l++)i.box("stoneDark",.7,.5,112,-224/2+l*224/14,-.08,0);for(let l=0;l<=7;l++)i.box("stoneDark",224,.5,.7,0,-.08,-112/2+l*112/7);const a=new Kt(77);for(let l=0;l<14;l++)for(let c=0;c<7;c++){const h=-112+(l+.5)*224/14,u=-112/2+(c+.5)*112/7,d=a.next();if(d<.45?i.box("brine",15,.05,15,h,.1,u):d<.8&&i.box("salt",15,.06,15,h,.06,u),d>.55&&a.chance(.5))for(let f=0;f<3;f++)i.cone("salt",a.range(.6,1.1),a.range(.5,.9),h+a.range(-5,5),.1,u+a.range(-5,5),8)}}function Ow(i,e,t,n,s){const o=xt.x1-xt.x0,r=(xt.x0+xt.x1)/2,a=xt.top,l=xt.gallery;i.at(r,0,xt.z,0),i.box("stoneDark",o,l+10,9,0,-10,0).wall(o,l+9.6,9,0,-10,0);for(const u of[-1,1])i.box("stoneDark",o,a-2.1-l,2.5,0,l,u*3.25).wall(o-.2,a-2.1-l,2.5,0,l,u*3.25);i.box("stoneDark",o,2.1,9,0,a-2.1,0),i.walk(o+.6,9,0,a,0,"stone").walk(o+8,4,0,l,0,"stone",0,l,!0);for(const u of[-1,1])i.box("stone",o,1,.6,0,a,u*4.2).wall(o,1.1,.6,0,a,u*4.2);for(let u=0;u<6;u++){const d=-o/2+18+u*((o-36)/5);i.box("dark",9,6.5,.5,d,-4.5,4.4).box("iron",8.4,5.6,.3,d,-3.6+u%2*.8,4.75);for(let f=-3;f<=3;f++)i.box("iron",.14,6,.4,d+f*1.2,-4.2,4.86);i.box("stone",2.2,1.8,1.4,d,a,3.4).cyl("brass",.9,.9,.14,d,a+1.2,2.6,14,Math.PI/2).cyl("iron",.1,.1,6,d,a-5.6,4.4,6);for(let f=-4;f<=5;f++)i.box(f===0?"red":"salt",f%2?.5:.9,.08,.06,d+5.4,f,4.54)}for(let u=-o/2+10;u<o/2;u+=18)i.box("lamp",.3,.14,.3,u,a-2.26,0).box("iron",.06,.3,.06,u,a-2.1-.16,0),t.galleryLights.push(i.point(u,a-2.5,0));i.box("tar",3.2,1,.8,0,l,-1.5).box("brass",3,.06,.7,0,l+1,-1.5);for(const u of[-1,0,1])i.box("iron",.08,.9,.08,u,l+1,-1.5,0,.5).sphere("brass",.11,u,l+1.75,-1.1);i.box("tar",1,1.1,.7,4,l,-1.5).box("paper",.8,.05,.56,4,l+1.12,-1.5,0,.3),s("console","weir","The gate console",i.point(0,l+1.3,-.8)),s("lore","gateledger","The gate ledger",i.point(4,l+1.3,-.8));for(const u of[-1.4,1.4])i.cyl("tar",.16,.2,4.2,u,a,0,6);i.box("tar",3.4,.24,.3,0,a+4.2,0).cyl("brass",.34,.9,1.2,0,a+2.8,0,14).sphere("brass",.36,0,a+4,0),t.bell.copy(i.point(0,a+3.2,0)),s("bell","bell","The tide bell",i.point(0,a+1.6,.9));const c=n(xt.x0-6,xt.z-8);i.at(xt.x0+13,0,xt.z-6.3,Math.PI/2),i.box("stone",3.4,.5,Math.hypot(30,a-c),0,(a+c)/2-.5,0,0,-Math.atan2(a-c,30)).walk(3.4,30,0,c,0,"stone",0,a),i.box("stoneDark",3.4,a+8,30,0,-9,0),i.at(r,0,xt.z,0).walk(4,4,-o/2+27.6,a,-5.6,"stone");const h=n(xt.x1+46,xt.z);e.at(xt.x1+22,0,xt.z,Math.PI/2),e.box("stone",5,.6,Math.hypot(46,h-a),0,(a+h)/2-.6,0,0,-Math.atan2(h-a,46)).walk(5,46.6,0,a,0,"stone",0,h+.05);for(let u=0;u<5;u++)e.box("stoneDark",4.4,a+(h-a)*((u+.5)/5)+9,1.2,0,-10,-18+u*9);for(const u of[-1,1])e.box("stone",.5,.9,47,u*2.6,(a+h)/2-.1,0,0,-Math.atan2(h-a,46)).wall(.5,30,47,u*2.9,0,0);t.spots.weir=[i.point(-30,a,1),i.point(20,a,-1.4),i.point(0,l,.8)]}function Bw(i,e,t){const{x:n,z:s}=bt.drowned,o=-3.9,r=new Kt(4041);i.at(n,o,s,.18);for(let a=0;a<26;a++){const l=r.range(-70,70),c=r.range(-52,52);if(Math.hypot(l-12,c-8)<12)continue;const h=r.range(3,9),u=r.range(.8,3.6),d=r.chance(.5)?0:Math.PI/2;i.box("barnacle",h,u,.8,l,-.2,c,d).wall(h,u,.8,l,-.2,c,d),r.chance(.4)&&i.box("barnacle",.9,u*.6,r.range(2,5),l+(d?0:h/2),-.2,c+(d?h/2:0),d),r.chance(.3)&&i.sphere("kelp",.5,l,u-.1,c,!0,.5)}for(const[a,l,c]of[[-30,0,0],[34,-22,Math.PI/2],[-8,34,0]]){const h=Math.cos(c),u=Math.sin(c);i.box("barnacle",1,4.2,1,a-1.6*h,-.2,l+1.6*u).box("barnacle",1,4.2,1,a+1.6*h,-.2,l-1.6*u).box("barnacle",4.6,.9,1.1,a,4,l,c)}i.cyl("barnacle",1.6,2,.8,-6,-.2,-6,8).cyl("barnacle",.35,.5,4.6,-6,.6,-6,8).box("barnacle",2.2,.4,.4,-6,4.2,-6);for(let a=0;a<40;a++)i.box("barnacle",r.range(1.2,2.6),.16,r.range(1.2,2.6),r.range(-40,40),-.06,r.range(-3,3)+(a%2?8:-20),r.range(0,1));i.at(bt.countingHouse.x,o,bt.countingHouse.z,.18),i.box("barnacle",9,.3,7,0,-.1,0),i.box("barnacle",9,3.4,.7,0,0,-3.5).wall(9,3.4,.7,0,0,-3.5),i.box("barnacle",.7,2.6,7,-4.5,0,0).wall(.7,2.6,7,-4.5,0,0),i.box("barnacle",.7,1.4,4,4.5,0,-1.5).wall(.7,1.4,4,4.5,0,-1.5),i.box("barnacle",3,2.2,.7,-3,0,3.5).wall(3,2.2,.7,-3,0,3.5).box("barnacle",2.4,1,.7,3.3,0,3.5).wall(2.4,1,.7,3.3,0,3.5),i.box("iron",1.3,.8,.9,-2.6,.2,-2.4).box("brass",1.36,.08,.96,-2.6,.5,-2.4).box("brass",.2,.26,.06,-2.6,.56,-1.92),t("strongbox","strongbox","A strongbox, bolted to the floor",i.point(-2.6,1.2,-1.6)),i.box("barnacle",2.6,.2,.5,0,3.4,3.5).box("brass",1.4,.4,.06,0,2.6,3.9),e.spots.drowned=[i.point(0,.2,6)]}function zw(i,e,t,n){const s=new Kt(909),{x:o,z:r}=bt.stones;for(let c=0;c<9;c++){const h=c/9*Math.PI*2,u=o+Math.cos(h)*11,d=r+Math.sin(h)*11;i.at(u,t(u,d),d,h);const f=1.6+c*.42;i.box("stone",1.3,f,.7,0,-.4,0,0,s.range(-.08,.08),s.range(-.06,.06)).wall(1.3,f,.7,0,-.4,0)}i.at(o,t(o,r),r,0).cyl("stone",1.6,1.8,.5,0,-.1,0,10).box("brass",.9,.05,.9,0,.42,0,.6),n("lore","stones","The Reckoning Stones",i.point(0,1.2,0));for(const[c,h]of[[-120,-300],[-210,-340],[10,-330]]){const u=t(c,h);i.at(c,u,h,0),i.cyl("plaster",2.2,3.6,11,0,-.5,0,12).wall(6.6,11,6.6,0,-.5,0).cone("shingle",2.8,2.6,0,10.5,0,12).box("teal",1,2,.2,0,0,3.5),e.mills.push(i.point(0,10.2,3))}const a=bt.cistern,l=t(a.x,a.z);i.at(a.x,l,a.z,0);for(let c=0;c<14;c++){const h=c/14*Math.PI*2;i.box("stone",2.2,.9,1,Math.cos(h)*5,-.3,Math.sin(h)*5,-h+Math.PI/2).wall(2.2,.9,1,Math.cos(h)*5,-.3,Math.sin(h)*5,-h+Math.PI/2)}i.cyl("brine",4.6,4.6,.1,0,.1,0,20).cyl("brass",.08,.1,3,5.6,0,0,6).box("brass",.5,.5,.06,5.6,2.4,.1),n("lore","cistern","The high cistern",i.point(5.6,1.4,.6))}function Hw(i,e,t){const n=[],s=[],o=[];for(const l of gc){const c=[];for(let f=0;f<l.length-1;f++){const g=ai[l[f]],x=ai[l[f+1]],p=Math.max(2,Math.ceil(Math.hypot(x.x-g.x,x.z-g.z)/3));for(let m=0;m<p;m++)c.push([g.x+(x.x-g.x)*m/p,g.z+(x.z-g.z)*m/p])}const h=ai[l[l.length-1]];c.push([h.x,h.z]);let u=0;const d=n.length/3;c.forEach(([f,g],x)=>{const[p,m]=c[Math.max(0,x-1)],[A,S]=c[Math.min(c.length-1,x+1)],M=Math.hypot(A-p,S-m)||1,N=-(S-m)/M*1.9,I=(A-p)/M*1.9;x>0&&(u+=Math.hypot(f-p,g-m));for(const _ of[-1,1]){const k=f+N*_,b=g+I*_;n.push(k,e.at(k,b)+.07,b),s.push(_*.6+.5,u/3)}if(x>0){const _=d+(x-1)*2;o.push(_,_+1,_+2,_+1,_+3,_+2)}})}const r=new Mt;r.setAttribute("position",new je(n,3)),r.setAttribute("uv",new je(s,2)),r.setIndex(o),r.computeVertexNormals();const a=new ot(r,i.map.road);a.receiveShadow=!0,a.name="roads",t.add(a)}const wi=24,Gw=.75,La=(i,e)=>(i+512)*2048+(e+512);class Vw{walkGrid=new Map;blockGrid=new Map;walkables=[];blockers=[];hit={y:0,surface:"mud",indoor:!1,onDeck:!1};field;constructor(e){this.field=e}bucket(e,t){const n=Math.hypot(t.hx,t.hz);for(let s=Math.floor((t.cx-n)/wi);s<=Math.floor((t.cx+n)/wi);s++)for(let o=Math.floor((t.cz-n)/wi);o<=Math.floor((t.cz+n)/wi);o++){const r=La(s,o);let a=e.get(r);a||e.set(r,a=[]),a.push(t)}}addWalkable(e){this.walkables.push(e),this.bucket(this.walkGrid,e)}addBlocker(e){this.blockers.push(e),this.bucket(this.blockGrid,e)}terrainSurface(e){return e<1.9?"mud":e<3.3?"sand":"grass"}ground(e,t,n){const s=this.hit;s.y=this.field.at(e,t),s.surface=this.terrainSurface(s.y),s.indoor=!1,s.onDeck=!1;const o=this.walkGrid.get(La(Math.floor(e/wi),Math.floor(t/wi)));if(o)for(const r of o){const a=e-r.cx,l=t-r.cz,c=a*r.cos-l*r.sin,h=a*r.sin+l*r.cos;if(Math.abs(c)>r.hx||Math.abs(h)>r.hz)continue;const u=r.y0+(r.y1-r.y0)*((h+r.hz)/(2*r.hz));u<=n+Gw&&u>s.y&&(s.y=u,s.surface=r.surface,s.indoor=r.indoor,s.onDeck=!0)}return s}resolve(e,t,n){let s=!1;const o=this.blockGrid.get(La(Math.floor(e.x/wi),Math.floor(e.z/wi)));if(!o)return!1;for(const r of o){if(t+1.6<r.y0||t+.35>r.y1)continue;const a=e.x-r.cx,l=e.z-r.cz,c=a*r.cos-l*r.sin,h=a*r.sin+l*r.cos,u=Math.max(-r.hx,Math.min(r.hx,c)),d=Math.max(-r.hz,Math.min(r.hz,h));let f=c-u,g=h-d;const x=f*f+g*g;if(x>=n*n)continue;let p;if(x>1e-8){const m=Math.sqrt(x);p=n-m,f/=m,g/=m}else{const m=r.hx-Math.abs(c),A=r.hz-Math.abs(h);m<A?(f=Math.sign(c)||1,g=0,p=m+n):(f=0,g=Math.sign(h)||1,p=A+n)}e.x+=(f*r.cos+g*r.sin)*p,e.z+=(-f*r.sin+g*r.cos)*p,s=!0}return s}}function vu(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new vd(i)}function Ww(){const i=[],t=[],s=a=>.95*Math.pow(Math.sin(Math.PI*Math.min(.96,Math.max(.04,a))),.6);for(let a=0;a<8;a++){const l=a/8,c=(a+1)/8;for(const h of[-1,1]){const u=[h*s(l),.62,-2.6+l*5.2],d=[h*s(c),.62,-5.2/2+c*5.2],f=[0,0,-5.2/2+c*5.2*.96+.1],g=[0,0,-5.2/2+l*5.2*.96+.1];for(const x of h>0?[u,g,f,u,f,d]:[u,d,f,u,f,g])t.push(x[0],x[1],x[2])}}const o=new Mt;o.setAttribute("position",new je(t,3)),o.setAttribute("uv",new je(new Float32Array(t.length/3*2),2)),o.computeVertexNormals(),i.push(o);for(const a of[-.9,.8]){const l=new It(1.5,.06,.3).toNonIndexed();l.translate(0,.46,a),i.push(l)}const r=new cn(.04,.05,2.4,5).toNonIndexed();return r.translate(0,1.5,-.3),i.push(r),Sf(i,!1)}class qw{group=new kt;boats=[];sails=[];beam=new kt;hand=new kt;halos;smoke;smokeSrc;smokeAge;gulls;gullSeed=[];galleryLights=[];m=new nt;q=new ci;e=new Tn;constructor(e,t,n){const s=new Kt(555),o=Ww(),r=[[-226,62],[-210,70],[-232,80],[-200,86],[-170,58],[-120,62],[-60,64],[-30,70],[-400,100],[-520,110],[360,-50],[366,-84],[380,-20],[400,310],[436,352],[300,120],[-300,60],[120,80]];for(const[S,M]of r){const N=new ot(o,s.chance(.5)?t.map.hull:t.map.tar);N.castShadow=!0,N.receiveShadow=!0,N.rotation.y=s.range(0,Ps),this.group.add(N),this.boats.push({mesh:N,x:S,z:M,ground:n.at(S,M),phase:s.range(0,Ps),list:s.range(.12,.3)*(s.chance(.5)?1:-1)})}for(const S of e.mills){const M=new kt;for(let N=0;N<4;N++){const I=new ot(new It(.16,6.4,.12),t.map.tar);I.position.y=3.2;const _=new ot(new is(1.5,5),t.map.cloth);_.position.set(.85,3.6,0);const k=new kt;k.add(I,_),k.rotation.z=N*Math.PI/2,M.add(k)}M.position.copy(S),M.traverse(N=>N.castShadow=!0),this.sails.push(M),this.group.add(M)}const a=new Ro(9,150,14,1,!0);a.translate(0,-75,0),a.rotateZ(-Math.PI/2);const l=new xo({color:16773576,transparent:!0,opacity:.06,blending:go,depthWrite:!1,side:vn,fog:!1}),c=new ot(a,l),h=new ot(a,l);h.rotation.y=Math.PI,this.beam.add(c,h),this.beam.position.copy(e.lightTop),this.group.add(this.beam);const u=new ot(new wo(1.75,.07,6,28),t.map.brass),d=new ot(new It(.12,1.5,.05),t.map.iron);d.position.y=.75,this.hand.add(d);const f=new kt;f.add(u,this.hand);for(let S=0;S<4;S++){const M=new ot(new It(.1,.34,.05),S%2?t.map.iron:t.map.red);M.position.set(Math.sin(S*Math.PI/2)*1.45,Math.cos(S*Math.PI/2)*1.45,0),M.rotation.z=-S*Math.PI/2,f.add(M)}f.position.copy(e.clock).add(new H(0,-1.9,0)),this.group.add(f);const g=new Float32Array(e.lamps.length*3);e.lamps.forEach((S,M)=>g.set([S.x,S.y,S.z],M*3));const x=new Mt;x.setAttribute("position",new Qt(g,3)),this.halos=new Jh(x,new Nl({map:vu(),color:9306070,size:3.4,sizeAttenuation:!0,transparent:!0,opacity:0,blending:go,depthWrite:!1})),this.halos.frustumCulled=!1,this.group.add(this.halos),this.smokeSrc=e.smoke;const p=18;this.smokeAge=new Float32Array(e.smoke.length*p);for(let S=0;S<this.smokeAge.length;S++)this.smokeAge[S]=s.next();const m=new Mt;m.setAttribute("position",new Qt(new Float32Array(this.smokeAge.length*3),3)),this.smoke=new Jh(m,new Nl({map:vu(),color:9078658,size:5,sizeAttenuation:!0,transparent:!0,opacity:.2,depthWrite:!1})),this.smoke.frustumCulled=!1,this.group.add(this.smoke);const A=new Mt;A.setAttribute("position",new je([0,0,.14,0,0,-.14,.7,.16,0,0,0,-.14,0,0,.14,-.7,.16,0],3)),A.computeVertexNormals(),this.gulls=new Cr(A,new xo({color:15263970,side:vn}),22),this.gulls.frustumCulled=!1;for(let S=0;S<22;S++)this.gullSeed.push(s.range(0,100),s.range(-420,360),s.range(10,130),s.range(18,60),s.range(9,26));this.group.add(this.gulls);for(const S of e.galleryLights.filter((M,N)=>N%2===0)){const M=new xy(9306070,9,22,1.6);M.position.copy(S),this.galleryLights.push(M),this.group.add(M)}}update(e,t,n,s,o,r){for(const c of this.boats){const h=s-.12>c.ground+.1,u=h?s-.12+Math.sin(t*1.3+c.phase)*.05*(.4+o):c.ground+.04;c.mesh.position.set(c.x,Qe(c.mesh.position.y||u,u,Math.min(1,e*3)),c.z);const d=h?Math.sin(t*.9+c.phase)*.05*(.5+o):c.list;c.mesh.rotation.z=Qe(c.mesh.rotation.z,d,Math.min(1,e*1.5)),c.mesh.rotation.x=h?Math.sin(t*1.1+c.phase*2)*.03:0}for(const c of this.sails)c.rotation.z-=e*(.25+o*1.6);this.beam.rotation.y=t*.55,this.beam.visible=r>.25,this.hand.rotation.z=-((n-2)%bo/bo)*Ps,this.halos.material.opacity=r*.85,this.halos.visible=r>.03;for(const c of this.galleryLights)c.intensity=7+Math.sin(t*9+c.position.x)*.5;const a=this.smoke.geometry.attributes.position,l=this.smokeAge.length/Math.max(1,this.smokeSrc.length);for(let c=0;c<this.smokeAge.length;c++){const h=this.smokeSrc[Math.floor(c/l)],u=this.smokeAge[c]=(this.smokeAge[c]+e*.11)%1;a.setXYZ(c,h.x+u*u*(8+o*46)+Math.sin(c*12.9+u*6)*u*1.4,h.y+u*13,h.z+Math.cos(c*7.3+u*5)*u*1.4+u*o*10)}if(a.needsUpdate=!0,this.gulls.visible=r<.7,this.gulls.visible){for(let c=0;c<22;c++){const[h,u,d,f,g]=this.gullSeed.slice(c*5,c*5+5),x=t*(.22+c%5*.03)+h,p=Math.sin(t*(5+c%3)+h)*.5;this.e.set(0,-x,.3+p*.25),this.q.setFromEuler(this.e),this.m.compose(new H(u+Math.cos(x)*f,g+Math.sin(x*.7+h)*3,d+Math.sin(x)*f),this.q,new H(1.4,1+p,1.4)),this.gulls.setMatrixAt(c,this.m)}this.gulls.instanceMatrix.needsUpdate=!0}}}const xu=1800,Da=384;function Xw(i){return i<60?Qe(2.6,-.3,i/60):i<200?Qe(-.3,-1.6,(i-60)/140):i<400?Qe(-1.6,-3.9,(i-200)/200):i<560?Qe(-3.9,-10,jt(400,560,i)):-10-Math.min(5,(i-560)*.02)}function $w(i,e,t,n,s,o){const r=s-t,a=o-n,l=ke(((i-t)*r+(e-n)*a)/(r*r+a*a),0,1);return Math.hypot(i-t-r*l,e-n-a*l)}function Yw(i,e){const t=28+26*Math.sin(i/230+.6)+14*Math.sin(i/97),n=e-t;let s;if(n<0){const a=-n,l=Qe(.22,1,jt(-720,-540,i)),c=lr(i/280+3.1,e/280-1.7,4)*30*jt(60,360,a),h=(lr(i/70,e/70,3)-.4)*5*jt(10,140,a);s=2.6+(a*.042+c+h)*l,l<.9&&(s-=Math.max(0,Fl(i/34,e/34)-.62)*6*(1-l))}else{s=Xw(n);const a=Math.pow(1-Math.abs(2*Fl(i/84+5,e/120)-1),6);s-=a*.9*jt(30,110,n)*(1-jt(380,470,n)),s+=(lr(i/16,e/16,3)-.5)*.34}for(const[a,l,c,h,u,d]of Vn){const f=Math.max(Math.abs(i-a)-c,0),g=Math.max(Math.abs(e-l)-h,0),x=Math.hypot(f,g);x<d&&(s=Qe(s,u+(lr(i/11,e/11,2)-.5)*.16,1-jt(0,d,x)))}for(const[a,l,c,h,u,d]of gf){const f=$w(i,e,a,l,c,h);f<d+7&&(s=Math.max(s,Qe(u,s,jt(d,d+7,f))))}const o=Math.max(Math.abs(i),Math.abs(e));o>780&&(s=Qe(s,-14,jt(780,880,o)));const r=jt(690,770,i);return r>0&&(s=Qe(s,-11,r)),s}class jw{size=xu;res=Da;n=Da+1;cell=xu/Da;data;constructor(){const e=this.n;this.data=new Float32Array(e*e);const t=this.size/2;for(let n=0;n<e;n++)for(let s=0;s<e;s++)this.data[n*e+s]=Yw(-t+s*this.cell,-t+n*this.cell)}at(e,t){const n=this.size/2,s=ke((e+n)/this.cell,0,this.res-.001),o=ke((t+n)/this.cell,0,this.res-.001),r=Math.floor(s),a=Math.floor(o),l=s-r,c=o-a,h=this.n,u=this.data,d=u[a*h+r],f=u[a*h+r+1],g=u[(a+1)*h+r],x=u[(a+1)*h+r+1];return Qe(Qe(d,f,l),Qe(g,x,l),c)}normal(e,t,n){const s=this.cell,o=this.at(e-s,t)-this.at(e+s,t),r=this.at(e,t-s)-this.at(e,t+s),a=Math.hypot(o,2*s,r);n.x=o/a,n.y=2*s/a,n.z=r/a}slope(e,t){const n=this.cell;return Math.hypot(this.at(e+n,t)-this.at(e-n,t),this.at(e,t+n)-this.at(e,t-n))/(2*n)}}function Kw(i,e,t,n=!0){const s=document.createElement("canvas");s.width=s.height=i;const o=s.getContext("2d");t(o,i,new Kt(e));const r=new vd(s);return r.wrapS=r.wrapT=kr,r.anisotropy=8,n&&(r.colorSpace=ln),r}const Sn=(i,e,t,n=1)=>`rgba(${i|0},${e|0},${t|0},${n})`;function Xr(i,e,t,n,s,o,r){for(let a=0;a<n;a++){const l=t.range(s,o);i.fillStyle=Sn(l,l,l,r),i.fillRect(t.range(0,e),t.range(0,e),t.range(1,3),t.range(1,3))}}function zi(i,e,t){return(n,s,o)=>{const r=s/e;for(let a=0;a<e;a++){const l=o.range(.82,1.12);n.fillStyle=Sn(i[0]*l,i[1]*l,i[2]*l),n.fillRect(a*r,0,r,s);for(let h=0;h<46;h++){const u=o.range(-26,22);n.strokeStyle=Sn(i[0]+u,i[1]+u,i[2]+u,.35),n.lineWidth=o.range(.5,1.6);const d=a*r+o.range(1,r-1);n.beginPath(),n.moveTo(d,0),n.bezierCurveTo(d+o.range(-3,3),s*.3,d+o.range(-3,3),s*.7,d+o.range(-2,2),s),n.stroke()}o.chance(.5)&&(n.fillStyle=Sn(i[0]*.45,i[1]*.42,i[2]*.4,.8),n.beginPath(),n.ellipse(a*r+o.range(4,r-4),o.range(0,s),o.range(2,4),o.range(3,7),0,0,7),n.fill()),n.fillStyle="rgba(0,0,0,0.6)",n.fillRect(a*r,0,1.5,s);const c=o.range(0,s);n.fillStyle="rgba(0,0,0,0.45)",n.fillRect(a*r,c,r,1.5),n.fillStyle="rgba(20,16,12,0.8)",n.fillRect(a*r+3,c+4,2,2),n.fillRect(a*r+r-5,c+4,2,2)}Xr(n,s,o,900*t,150,215,.12)}}function yu(i){return(e,t,n)=>{e.fillStyle=Sn(...i),e.fillRect(0,0,t,t);for(let s=0;s<260;s++){const o=n.range(-22,14);e.fillStyle=Sn(i[0]+o,i[1]+o,i[2]+o,.1),e.beginPath(),e.ellipse(n.range(0,t),n.range(0,t),n.range(6,44),n.range(4,22),n.range(0,3),0,7),e.fill()}for(let s=0;s<34;s++){const o=n.range(0,t),r=e.createLinearGradient(0,0,0,t);r.addColorStop(0,"rgba(60,66,60,0.12)"),r.addColorStop(1,"rgba(60,66,60,0)"),e.fillStyle=r,e.fillRect(o,0,n.range(1,5),n.range(t*.2,t*.8))}Xr(e,t,n,2400,90,240,.06)}}function pr(i,e,t){return(n,s,o)=>{n.fillStyle=t,n.fillRect(0,0,s,s);const r=s/e;for(let a=0;a<e;a++){let l=a%2?-r*.8:0;for(;l<s;){const c=r*o.range(1.3,2.4),h=o.range(.78,1.14);n.fillStyle=Sn(i[0]*h,i[1]*h,i[2]*h),n.fillRect(l+1.5,a*r+1.5,c-3,r-3),n.fillStyle="rgba(255,255,255,0.07)",n.fillRect(l+1.5,a*r+1.5,c-3,2),n.fillStyle="rgba(0,0,0,0.16)",n.fillRect(l+1.5,a*r+r-4,c-3,2.5),l+=c}}Xr(n,s,o,2600,40,220,.07)}}function Ia(i,e,t,n){return(s,o,r)=>{s.fillStyle=Sn(i[0]*.5,i[1]*.5,i[2]*.5),s.fillRect(0,0,o,o);const a=o/e,l=o/t;for(let c=0;c<e;c++)for(let h=-1;h<t+1;h++){const u=r.range(.72,1.16),d=h*l+(c%2?l/2:0),f=r.range(0,n)*a,g=s.createLinearGradient(0,c*a,0,(c+1)*a+f);g.addColorStop(0,Sn(i[0]*u*.7,i[1]*u*.7,i[2]*u*.7)),g.addColorStop(1,Sn(i[0]*u,i[1]*u,i[2]*u)),s.fillStyle=g,s.fillRect(d+.8,c*a,l-1.6,a+f),s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(d+.8,(c+1)*a+f-1.5,l-1.6,1.5)}Xr(s,o,r,1400,60,200,.08)}}function bs(i,e){return(t,n,s)=>{t.fillStyle=Sn(...i),t.fillRect(0,0,n,n);for(let o=0;o<5e3;o++){const r=s.range(-e,e);t.fillStyle=Sn(i[0]+r,i[1]+r,i[2]+r,.5),t.fillRect(s.range(0,n),s.range(0,n),s.range(1,4),s.range(1,4))}}}class Zw{map={};scale={};constructor(){const e=(n,s,o=256)=>Kw(o,n,s),t=(n,s,o,r,a=.6)=>{const l=new Ei({roughness:.9,metalness:0,...o});r&&(l.map=r,l.bumpMap=r,l.bumpScale=a),l.name=n,this.map[n]=l,this.scale[n]=s};t("tar",2.4,{roughness:.82},e(11,zi([52,44,38],8,.4)),.9),t("drift",2.4,{roughness:.95},e(12,zi([138,132,122],8,1.2)),.8),t("deck",2,{roughness:.9},e(13,zi([112,98,80],6,1)),1),t("plaster",4,{roughness:.96},e(14,yu([214,208,192])),.25),t("plasterWarm",4,{roughness:.96},e(15,yu([198,172,138])),.25),t("stone",3,{roughness:.92},e(16,pr([128,126,118],6,"#4a4944")),1.1),t("stoneDark",3,{roughness:.9},e(17,pr([78,80,82],6,"#2c2d2e")),1.1),t("barnacle",3,{roughness:1},e(18,pr([92,104,92],5,"#39443c")),1.4),t("slate",3,{roughness:.7},e(19,Ia([84,96,110],8,10,.1)),.9),t("shingle",3,{roughness:.95},e(20,Ia([126,118,104],9,12,.3)),1),t("thatch",3.4,{roughness:1},e(21,Ia([92,96,58],12,40,.8)),1.3),t("brick",2.6,{roughness:.94},e(22,pr([142,82,62],10,"#5a4a40")),.8),t("copper",3,{color:5217414,roughness:.55,metalness:.6},e(23,bs([150,190,176],30)),.2),t("brass",1,{color:11569724,roughness:.4,metalness:.85}),t("red",2,{roughness:.8},e(24,zi([140,52,40],5,1.4)),.5),t("ochre",2,{roughness:.8},e(25,zi([176,132,54],5,1.4)),.5),t("teal",2,{roughness:.8},e(26,zi([52,112,108],5,1.4)),.5),t("window",1,{color:2375738,roughness:.2,metalness:.3,emissive:16761466,emissiveIntensity:0}),t("lamp",1,{color:3828316,roughness:.3,emissive:8257488,emissiveIntensity:0}),t("salt",2,{roughness:.75},e(27,bs([232,230,222],14)),.5),t("brine",1,{color:10336690,roughness:.08,metalness:.1}),t("cloth",2,{roughness:1,side:vn},e(28,bs([150,62,44],20)),.3),t("iron",1,{color:3815478,roughness:.6,metalness:.7}),t("kiln",1,{color:3150858,emissive:16738844,emissiveIntensity:2.2}),t("dark",1,{color:724238,roughness:1}),t("sack",1.2,{roughness:1},e(29,bs([158,140,106],18)),.6),t("kelp",1.5,{roughness:.6},e(30,bs([60,84,44],22)),.5),t("road",3,{roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},e(31,bs([124,112,94],26)),.8),t("hull",2.6,{roughness:.9,side:vn},e(32,zi([70,58,48],7,1.6)),1.1),t("paper",1,{color:15327951,roughness:.9,emissive:15327951,emissiveIntensity:.08})}setNight(e){this.map.window.emissiveIntensity=e*1.6,this.map.lamp.emissiveIntensity=.15+e*3.2}}const wc=`
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 ngrad(vec2 i){ return fract(sin(vec2(dot(i, vec2(127.1, 311.7)), dot(i, vec2(269.5, 183.3)))) * 43758.5453) * 2.0 - 1.0; }
// Gradient noise in [0,1]: unlike value noise its slope has no lattice-aligned creases, so normals built from it look like water, not tiles.
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(ngrad(i), f), b = dot(ngrad(i + vec2(1,0)), f - vec2(1,0));
  float c = dot(ngrad(i + vec2(0,1)), f - vec2(0,1)), d = dot(ngrad(i + vec2(1,1)), f - vec2(1,1));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 0.72 + 0.5;
}
float fbm(vec2 p){
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += vnoise(p) * a; p = mat2(1.62, 1.22, -1.22, 1.62) * p + vec2(17.1, -9.7); a *= 0.5; }
  return s / 0.9375;
}`,Ds={uSea:{value:0},uWet:{value:0},uTime:{value:0}};function Jw(i){const e=new is(i.size,i.size,i.res,i.res);e.rotateX(-Math.PI/2);const t=e.attributes.position,n=new Float32Array(t.count);for(let r=0;r<t.count;r++){const a=t.getX(r),l=t.getZ(r);t.setY(r,i.at(a,l));let c=0;for(const f of[Vn[0],Vn[2],Vn[8]]){const g=Math.max(Math.abs(a-f[0])-f[2],0),x=Math.max(Math.abs(l-f[1])-f[3],0);c=Math.max(c,1-Math.min(1,Math.hypot(g,x)/14))}const h=Vn[3],u=Math.max(Math.abs(a-h[0])-h[2],0),d=Math.max(Math.abs(l-h[1])-h[3],0);n[r]=c-(1-Math.min(1,Math.hypot(u,d)/10))}e.setAttribute("aBuilt",new Qt(n,1)),e.computeVertexNormals();const s=new Ei({roughness:.95,metalness:0});s.onBeforeCompile=r=>{Object.assign(r.uniforms,Ds),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float aBuilt;
varying vec3 vWPos;
varying vec3 vWN;
varying float vBuilt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWN = normalize(mat3(modelMatrix) * normal);
vBuilt = aBuilt;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSea; uniform float uWet; uniform float uTime;
varying vec3 vWPos; varying vec3 vWN; varying float vBuilt;
float tWetness; float tPuddle;
${wc}`).replace("#include <color_fragment>",`#include <color_fragment>
{
  vec2 p = vWPos.xz;
  float h = vWPos.y;
  float n1 = fbm(p * 0.05);
  float n2 = fbm(p * 0.35 + 31.0);
  float n3 = vnoise(p * 2.6);
  float slope = 1.0 - clamp(vWN.y, 0.0, 1.0);
  vec3 mud = mix(vec3(0.16, 0.135, 0.105), vec3(0.235, 0.205, 0.16), n2);
  vec3 sand = mix(vec3(0.40, 0.34, 0.24), vec3(0.50, 0.44, 0.32), n2);
  vec3 turf = mix(vec3(0.115, 0.165, 0.055), vec3(0.21, 0.24, 0.09), n1) * (0.82 + 0.3 * n3);
  vec3 heath = mix(vec3(0.20, 0.14, 0.13), vec3(0.27, 0.22, 0.11), n2) * (0.85 + 0.25 * n3);
  vec3 rock = mix(vec3(0.20, 0.20, 0.20), vec3(0.30, 0.285, 0.26), n2);
  vec3 earth = mix(vec3(0.24, 0.20, 0.155), vec3(0.32, 0.275, 0.21), n2);
  // Ripples in the mud run along the shore.
  float ripple = sin(p.y * 2.4 + n1 * 14.0 + sin(p.x * 0.3) * 2.0) * 0.5 + 0.5;
  vec3 col = mix(mud * (0.9 + 0.14 * ripple), sand, smoothstep(-0.9, 2.3, h + (n1 - 0.5) * 2.2));
  col = mix(col, turf, smoothstep(2.9, 4.2, h + (n2 - 0.5) * 1.6));
  col = mix(col, heath, smoothstep(13.0, 27.0, h + (n1 - 0.5) * 12.0));
  col = mix(col, rock, smoothstep(0.26, 0.48, slope + (n2 - 0.5) * 0.14) * step(1.0, h));
  col = mix(col, earth, clamp(vBuilt, 0.0, 1.0) * (0.75 + 0.25 * n2));
  vec3 crust = mix(vec3(0.52, 0.50, 0.45), vec3(0.68, 0.67, 0.63), n3);
  col = mix(col, crust, clamp(-vBuilt, 0.0, 1.0) * (0.55 + 0.45 * n2));
  // Surface grain: pebbles, blotches, and setts where people have paved.
  float distT = length(cameraPosition - vWPos);
  float nearT = 1.0 / (1.0 + distT * 0.025);
  col *= 0.86 + (0.24 * vnoise(p * 5.5) + 0.16 * (fbm(p * 0.8 + 40.0) - 0.5)) * (0.4 + 0.6 * nearT);
  col *= 1.0 - 0.35 * smoothstep(0.78, 0.9, vnoise(p * 9.0 + 3.0)) * nearT;
  float paved = smoothstep(0.62, 0.95, clamp(vBuilt, 0.0, 1.0) + (n2 - 0.5) * 0.5);
  if (paved > 0.001) {
    vec2 cp = p * 2.4;
    cp.x += floor(cp.y) * 0.5;
    vec2 cf = fract(cp) - 0.5;
    float joint = smoothstep(0.36, 0.5, max(abs(cf.x), abs(cf.y)));
    vec3 sett = mix(vec3(0.19, 0.18, 0.16), vec3(0.27, 0.255, 0.225), hash21(floor(cp)));
    sett = mix(sett, vec3(0.11, 0.105, 0.095), joint);
    sett = mix(vec3(0.215, 0.205, 0.18), sett, nearT * 0.9 + 0.1);
    col = mix(col, sett, paved);
  }
  // Wrack line: the dark band of weed the last tide left.
  float wrack = exp(-pow((h - uWet + 0.05 + (n3 - 0.5) * 0.2) * 7.0, 2.0)) * step(-3.5, h);
  col = mix(col, vec3(0.10, 0.11, 0.06), wrack * 0.55);
  // Wetness: anything the sea has touched recently is darker and shines.
  tWetness = 1.0 - smoothstep(uWet - 0.05, uWet + 0.22, h + (n3 - 0.5) * 0.12);
  tPuddle = tWetness * smoothstep(0.52, 0.66, fbm(p * 0.11 + 9.0)) * (1.0 - smoothstep(0.02, 0.07, slope));
  col *= mix(1.0, 0.56, tWetness);
  // Seen through water: colour falls away with depth, with moving caustics in the shallows.
  float depth = uSea - h;
  if (depth > 0.0) {
    float c = vnoise(p * 0.9 + uTime * 0.35) * vnoise(p * 1.3 - uTime * 0.28);
    col += vec3(0.20, 0.26, 0.20) * smoothstep(0.24, 0.5, c) * exp(-depth * 0.9) * 0.6;
    col = mix(col, vec3(0.05, 0.13, 0.13), 1.0 - exp(-depth * 0.5));
  }
  diffuseColor.rgb = col;
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.96, 0.32, tWetness);
roughnessFactor = mix(roughnessFactor, 0.04, tPuddle);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
  // Fine grain: bend the normal by the slope of a small noise field, flattened in puddles.
  vec2 q = vWPos.xz * 3.1;
  float e = 0.9;
  float gx = fbm(q + vec2(e, 0.0)) - fbm(q - vec2(e, 0.0));
  float gz = fbm(q + vec2(0.0, e)) - fbm(q - vec2(0.0, e));
  float fadeN = 1.0 / (1.0 + length(cameraPosition - vWPos) * 0.03);
  vec3 bumpW = vec3(gx, 0.0, gz) * 0.55 * fadeN * (1.0 - tPuddle);
  normal = normalize(normal - (viewMatrix * vec4(bumpW, 0.0)).xyz);
}`)},s.customProgramCacheKey=()=>"tidewrit-terrain";const o=new ot(e,s);return o.receiveShadow=!0,o.castShadow=!1,o.name="terrain",o}function Qw(i){const e=new md(i.data,i.n,i.n,Vr,Dn);return e.magFilter=Mn,e.minFilter=Mn,e.wrapS=e.wrapT=Ti,e.needsUpdate=!0,e}const ei={uSunDir:{value:new H(0,1,0)},uSunColor:{value:new Oe(1,1,1)},uHorizon:{value:new Oe(.6,.7,.8)},uZenith:{value:new Oe(.2,.4,.7)},uFogColor:{value:new Oe(.6,.7,.8)},uFogDensity:{value:.0012},uNight:{value:0}},uo={uWind:{value:.3},uFlow:{value:0},uRain:{value:0}};function e1(i){const e=new is(i.size*2.2,i.size*2.2,200,200);e.rotateX(-Math.PI/2);const t=new Wt({transparent:!0,depthWrite:!1,uniforms:{...Ds,...ei,...uo,uHeight:{value:Qw(i)},uField:{value:i.size}},vertexShader:`
      uniform float uTime; uniform float uWind; uniform float uSea; uniform float uField;
      uniform sampler2D uHeight;
      varying vec3 vWPos; varying float vDepthV;
      void main() {
        vec3 p = position;
        vec4 w = modelMatrix * vec4(p, 1.0);
        vec2 huv = w.xz / uField + 0.5;
        float ground = (huv.x > 0.0 && huv.x < 1.0 && huv.y > 0.0 && huv.y < 1.0) ? texture2D(uHeight, huv).r : -14.0;
        float depth = max(0.0, uSea - ground);
        // Swell only where there is water to carry it: the shallows stay glassy.
        float amp = min(0.08 + uWind * 0.55, depth * 0.22);
        float sw = sin(w.x * 0.045 + uTime * 0.7) * cos(w.z * 0.06 - uTime * 0.55) + 0.5 * sin((w.x + w.z) * 0.11 + uTime * 1.3);
        w.y += sw * amp;
        vDepthV = depth;
        vWPos = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      uniform float uTime; uniform float uSea; uniform float uWind; uniform float uFlow; uniform float uRain; uniform float uField; uniform float uNight;
      uniform sampler2D uHeight;
      uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uFogColor; uniform float uFogDensity;
      varying vec3 vWPos; varying float vDepthV;
      ${wc}
      float waves(vec2 p) {
        float t = uTime;
        float h = fbm(p * 0.06 + vec2(t * 0.05, t * 0.035)) * 1.2;
        h += fbm(p * 0.19 - vec2(t * 0.09, -t * 0.06)) * 0.5;
        h += vnoise(p * 0.9 + vec2(t * 0.4, t * 0.25)) * 0.12 * (0.4 + uWind);
        return h;
      }
      void main() {
        vec2 p = vWPos.xz;
        vec2 huv = p / uField + 0.5;
        float ground = (huv.x > 0.0 && huv.x < 1.0 && huv.y > 0.0 && huv.y < 1.0) ? texture2D(uHeight, huv).r : -14.0;
        float depth = uSea - ground;
        float dist = length(cameraPosition - vWPos);
        // Surface normal from the wave field; flatter far away to hide the tiling.
        float e = 0.6;
        float strength = (0.45 + uWind * 1.3) * clamp(depth * 0.8, 0.12, 1.0) / (1.0 + dist * 0.0035);
        float h0 = waves(p);
        float hx = (waves(p + vec2(e, 0.0)) - h0) * 2.0;
        float hz = (waves(p + vec2(0.0, e)) - h0) * 2.0;
        // Rain pocks the surface.
        float pock = step(0.985, hash21(floor(p * 3.0) + floor(uTime * 9.0))) * uRain;
        vec3 n = normalize(vec3(-hx * strength, 1.0, -hz * strength) + vec3(pock, 0.0, pock));
        vec3 v = normalize(cameraPosition - vWPos);
        float fres = 0.035 + 0.965 * pow(1.0 - max(dot(n, v), 0.0), 4.2);
        vec3 r = reflect(-v, n);
        r.y = abs(r.y);
        vec3 sky = mix(uHorizon, uZenith, pow(clamp(r.y, 0.0, 1.0), 0.45)) * 0.86;
        float sd = max(dot(r, uSunDir), 0.0);
        vec3 sun = uSunColor * (pow(sd, 380.0) * 14.0 + pow(sd, 24.0) * 0.22);
        // Body colour: silt in the shallows, teal over the flats, ink in the channel.
        vec3 silt = vec3(0.21, 0.20, 0.145);
        vec3 shallow = vec3(0.055, 0.17, 0.165);
        vec3 deep = vec3(0.012, 0.075, 0.10);
        vec3 body = mix(silt, shallow, smoothstep(0.0, 1.1, depth));
        body = mix(body, deep, smoothstep(0.6, 5.0, depth));
        float light = clamp(uSunDir.y * 1.6 + 0.25, 0.08, 1.0) * (1.0 - uNight * 0.7);
        body *= light * (0.75 + 0.5 * uSunColor);
        vec3 col = mix(body, sky, fres) + sun * fres * 1.4;
        // Foam: a lapping edge where the water meets the ground, and streaks pulled out by the stream.
        float lap = sin(uTime * 1.1 + fbm(p * 0.25) * 9.0) * 0.07;
        float edge = 1.0 - smoothstep(0.0, 0.2 + lap + uWind * 0.25, depth);
        float lace = smoothstep(0.56, 0.8, fbm(p * 0.5 + vec2(uTime * 0.1 * (uFlow + 0.2), uTime * 0.4 * uFlow)));
        float streak = lace * (1.0 - smoothstep(0.1, 0.9, depth)) * (0.1 + abs(uFlow) * 0.5);
        float caps = smoothstep(0.66, 0.9, vnoise(p * 0.35 + vec2(uTime * 0.3, 0.0)) * 0.6 + h0 * 0.35) * smoothstep(0.45, 1.0, uWind) * smoothstep(1.0, 3.0, depth);
        float foam = clamp(edge * (0.5 + 0.5 * lace) + streak * 0.45 + caps * 0.5, 0.0, 1.0);
        col = mix(col, vec3(0.92, 0.94, 0.9) * (0.25 + light * 0.85), foam);
        float alpha = clamp(smoothstep(-0.02, 0.5, depth) * 0.95 + fres * 0.4 + foam, 0.0, 1.0);
        alpha *= step(-0.25, depth);
        float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, fog);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n=new ot(e,t);return n.name="sea",n.renderOrder=2,n.frustumCulled=!1,n}const mr=[{s:-.35,zenith:[.006,.012,.035],horizon:[.02,.035,.07],sun:[.4,.5,.75],power:0},{s:-.08,zenith:[.03,.05,.14],horizon:[.28,.2,.24],sun:[1,.45,.25],power:0},{s:.02,zenith:[.09,.15,.34],horizon:[.95,.5,.26],sun:[1,.5,.24],power:.7},{s:.2,zenith:[.15,.3,.58],horizon:[.9,.72,.52],sun:[1,.78,.55],power:1.8},{s:.5,zenith:[.13,.33,.68],horizon:[.6,.74,.84],sun:[1,.95,.86],power:2.3},{s:1,zenith:[.11,.3,.68],horizon:[.56,.72,.86],sun:[1,.97,.9],power:2.5}],gr=2600;class t1{group=new kt;sun=new wy(16777215,3);hemi=new gy(16777215,5588019,.6);sunDir=new H(0,1,0);night=0;thunder=!1;dome;domeMat;rain;rainPos;flash=0;flashTimer=8;fog;zen=new Oe;hor=new Oe;sunCol=new Oe;grey=new Oe;constructor(e){this.fog=new dc(10466496,.0012),e.fog=this.fog,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const t=this.sun.shadow.camera;t.left=t.bottom=-90,t.right=t.top=90,t.near=10,t.far=520,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.6,this.group.add(this.sun,this.sun.target,this.hemi),this.domeMat=new Wt({side:tn,depthWrite:!1,fog:!1,uniforms:{...ei,uMoonDir:{value:new H(0,-1,0)},uMoonFull:{value:1},uCloud:{value:.35},uTime:{value:0},uFlash:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`
        uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uMoonDir;
        uniform float uNight; uniform float uMoonFull; uniform float uCloud; uniform float uTime; uniform float uFlash;
        varying vec3 vDir;
        ${wc}
        void main() {
          vec3 d = normalize(vDir);
          float up = max(d.y, 0.0);
          vec3 col = mix(uHorizon, uZenith, pow(up, 0.5));
          col = mix(col, uHorizon * 0.55, smoothstep(0.0, -0.25, d.y));
          float sd = max(dot(d, uSunDir), 0.0);
          col += uSunColor * (pow(sd, 6.0) * 0.16 + pow(sd, 64.0) * 0.35) * (1.0 - uNight);
          col += uSunColor * smoothstep(0.9994, 0.9997, sd) * 22.0 * step(0.0, uSunDir.y + 0.05);
          // Stars and the long moon.
          vec2 sp = d.xz / (abs(d.y) + 0.35) * 240.0;
          float star = step(0.9965, hash21(floor(sp))) * hash21(floor(sp) + 3.1);
          col += vec3(0.8, 0.86, 1.0) * star * uNight * step(0.02, d.y) * 1.4;
          float md = dot(d, uMoonDir);
          float disc = smoothstep(0.9990, 0.9993, md);
          float shade = smoothstep(-0.2, 0.5, dot(normalize(d - uMoonDir * md + vec3(0.0001)), normalize(vec3(1.0, 0.3, 0.0))) + uMoonFull * 2.0 - 1.0);
          col += vec3(0.95, 0.96, 0.9) * disc * mix(0.15, 1.0, shade) * (0.4 + uNight * 2.2);
          col += vec3(0.3, 0.38, 0.5) * pow(max(md, 0.0), 40.0) * 0.25 * uNight * uMoonFull;
          // Cloud deck, lit from the sun's side.
          vec2 cuv = d.xz / (up + 0.14) * 1.6 + vec2(uTime * 0.006, uTime * 0.003);
          float c = fbm(cuv) * 0.65 + fbm(cuv * 2.7 + 4.0) * 0.35;
          float cover = smoothstep(1.0 - uCloud * 0.95, 1.06 - uCloud * 0.55, c + 0.28) * smoothstep(0.0, 0.12, d.y);
          vec3 cloudLit = mix(uHorizon, vec3(1.0), 0.35) * (0.35 + 0.65 * (1.0 - uNight)) + uSunColor * pow(sd, 4.0) * 0.5 * (1.0 - uNight);
          vec3 cloudDark = mix(uZenith, vec3(0.16, 0.17, 0.19), 0.7) * (0.25 + 0.75 * (1.0 - uNight));
          vec3 cloud = mix(cloudLit, cloudDark, smoothstep(0.35, 0.95, c) * (0.4 + uCloud * 0.6));
          col = mix(col, cloud + uFlash * 1.6, cover * 0.95);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.dome=new ot(new ii(900,32,20),this.domeMat),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.group.add(this.dome),this.rainPos=new Float32Array(gr*6);for(let s=0;s<gr;s++)this.resetDrop(s,!0);const n=new Mt;n.setAttribute("position",new Qt(this.rainPos,3)),this.rain=new py(n,new gd({color:12571356,transparent:!0,opacity:.3,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.group.add(this.rain),e.add(this.group)}resetDrop(e,t){const n=(Math.random()-.5)*60,s=(Math.random()-.5)*60,o=t?Math.random()*30:30;this.rainPos.set([n,o,s,n+.25,o-.9,s+.1],e*6)}update(e,t,n,s,o,r,a){const l=(n-6)/12*Math.PI;this.sunDir.set(Math.cos(l)*.9,Math.sin(l)*.92,Math.sin(l)*.42+.18).normalize();const c=this.sunDir.y;let h=0;for(;h<mr.length-2&&c>mr[h+1].s;)h++;const u=mr[h],d=mr[h+1],f=ke((c-u.s)/(d.s-u.s),0,1),g=(P,z,O)=>P.setRGB(Qe(z[0],O[0],f),Qe(z[1],O[1],f),Qe(z[2],O[2],f));g(this.zen,u.zenith,d.zenith),g(this.hor,u.horizon,d.horizon),g(this.sunCol,u.sun,d.sun);let x=Qe(u.power,d.power,f);this.night=1-jt(-.22,.08,c);const p=ke(.28+o.storm*.75+o.rain*.3+o.fog*.2,0,1),m=(this.hor.r+this.hor.g+this.hor.b)/3;this.grey.setRGB(m*.8,m*.84,m*.88);const A=ke(o.storm*.85+o.fog*.45,0,.9);this.hor.lerp(this.grey,A),this.zen.lerp(this.grey.multiplyScalar(.7),A*.85),x*=1-A*.7,this.thunder=!1,this.flash=Math.max(0,this.flash-e*5),o.storm>.55&&(this.flashTimer-=e,this.flashTimer<0&&(this.flashTimer=5+Math.random()*16,this.flash=1,this.thunder=!0));const S=l+Math.PI+(1-s)*1.1,M=this.domeMat.uniforms.uMoonDir.value.set(Math.cos(S)*.9,Math.sin(S)*.86,Math.sin(S)*.3+.36).normalize(),N=jt(-.05,.2,M.y),I=(.1+.34*s)*N*this.night*(1-A*.6),_=this.night>.6,k=_?M:this.sunDir;this.sun.position.copy(r).addScaledVector(k,260),this.sun.target.position.copy(r),this.sun.color.copy(_?this.grey.setRGB(.55,.66,.9):this.sunCol),this.sun.intensity=_?I*2.2:x*(1-this.night)+this.flash*4,this.hemi.color.copy(this.zen).lerp(this.hor,.5),this.hemi.groundColor.setRGB(.2,.17,.13).multiplyScalar(.3+.7*(1-this.night)),this.hemi.intensity=Qe(.78,.5,this.night)+.25*this.night*s+this.flash*2,this.night>.5&&this.hemi.color.lerp(this.grey.setRGB(.1,.14,.24),.75),ei.uSunDir.value.copy(_?M:this.sunDir),ei.uSunColor.value.copy(_?this.grey.setRGB(.5,.6,.8).multiplyScalar(I*2.4):this.sunCol).multiplyScalar(_?1:Math.min(1,x/2.2+.05)),ei.uHorizon.value.copy(this.hor),ei.uZenith.value.copy(this.zen),ei.uNight.value=this.night;const b=.0011+o.fog*.006+o.rain*.0022+o.storm*.0012;this.fog.density=Qe(this.fog.density,b,1-Math.exp(-e*.6)),this.fog.color.copy(this.hor).lerp(this.zen,.25),ei.uFogColor.value.copy(this.fog.color),ei.uFogDensity.value=this.fog.density;const y=this.domeMat.uniforms;if(y.uMoonFull.value=s,y.uCloud.value=Qe(y.uCloud.value,p,1-Math.exp(-e*.4)),y.uTime.value=t*(1+o.wind*3),y.uFlash.value=this.flash,this.dome.position.copy(r),a.toneMappingExposure=Qe(1,.82,this.night),this.rain.visible=o.rain>.08,this.rain.visible){this.rain.material.opacity=.12+o.rain*.3;const P=(26+o.wind*14)*e,z=o.wind*9*e,O=this.rainPos,T=Math.floor(gr*ke(o.rain*1.3,.1,1));for(let B=0;B<gr;B++){const v=B*6;if(B>=T){O[v+1]=O[v+4]=-999;continue}O[v]+=z,O[v+3]+=z,O[v+1]-=P,O[v+4]-=P,(O[v+4]<-4||O[v]>30)&&this.resetDrop(B,!1)}this.rain.position.set(r.x,r.y-4,r.z),this.rain.geometry.attributes.position.needsUpdate=!0}}}const Jn=150;function Na(i,e,t,n){const s=[],o=[];for(let a=0;a<i;a++){const l=a/i*Math.PI+a*.7,c=Math.cos(l),h=Math.sin(l),u=t*(.7+.3*(a*37%5)/5),d=e*(.7+.3*(a*53%7)/7),f=c*.06*a,g=h*.06*a,x=f+h*n*d,p=g+c*n*d;s.push(f-c*u,0,g+h*u,f+c*u,0,g-h*u,x,d,p),s.push(f+c*u,0,g-h*u,f-c*u,0,g+h*u,x,d,p);for(let m=0;m<6;m++)o.push(h*.2,.96,c*.2)}const r=new Mt;return r.setAttribute("position",new je(s,3)),r.setAttribute("normal",new je(o,3)),r}function Ua(i,e,t=!1){const n=new Ei({color:i,roughness:.85});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,Ds,uo),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uWind; uniform float uSea;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 ip = instanceMatrix[3].xyz;
        float bend = transformed.y * transformed.y;
        float gust = sin(uTime * 1.6 + ip.x * 0.31 + ip.z * 0.23) + 0.5 * sin(uTime * 3.4 + ip.x * 0.9);
        ${t?`float afloat = smoothstep(-0.1, 0.7, uSea - ip.y);
             transformed.xz += vec2(gust, cos(uTime * 1.1 + ip.z)) * bend * 0.22 * afloat;
             transformed.y *= mix(0.16, 1.0, afloat);
             transformed.xz *= mix(2.2, 1.0, afloat);`:`transformed.x += (gust * 0.5 + 0.6) * bend * ${e.toFixed(2)} * (0.25 + uWind);
             transformed.z += gust * bend * ${(e*.4).toFixed(2)} * (0.25 + uWind);`}`)},n.customProgramCacheKey=()=>`sway-${e}-${t}`,n}function On(i,e,t,n){const s=Vn[t];return Math.abs(i-s[0])<s[2]+n&&Math.abs(e-s[1])<s[3]+n}class wu{group=new kt;chunks=[];constructor(e,t,n){const s=h=>new Oe(h),o=new Dr(1,1),r=new fc(1,0);r.scale(1,.62,.86);const a=new cn(.1,.24,3.2,6);a.translate(0,1.6,0),a.rotateZ(-.32);const l=new Dr(1.5,1);l.scale(1.5,.62,1.1),l.translate(1.5,3,0);const c=[{geo:Na(9,.42,.06,.5),mat:Ua(16777215,.5),density:.2*n,scale:[.7,1.5],tint:[s(7307066),s(10855258)],shadows:!1,range:210,accept:(h,u,d,f,g)=>d>3.15&&f<.5&&!On(h,u,0,-6)&&!On(h,u,2,-4)&&g.next()<.5+.5*Math.min(1,(d-3)/3)},{geo:Na(7,1.9,.035,.22),mat:Ua(16777215,.34),density:.05*n,scale:[.8,1.5],tint:[s(10721882),s(13219960)],shadows:!1,range:260,accept:(h,u,d,f)=>f<.3&&(d>.2&&d<2.7&&h<-520&&u<60||d>2.2&&d<3.1&&!On(h,u,1,4))},{geo:Na(6,1.7,.09,.3),mat:Ua(16777215,0,!0),density:.07*n,scale:[.8,1.6],tint:[s(6258752),s(9411146)],shadows:!1,range:240,accept:(h,u,d)=>d<-1.1&&d>-2.9&&Math.hypot(h-bt.kelpField.x,(u-bt.kelpField.z)*1.6)<150||d<-3.4&&d>-4.4&&On(h,u,4,10)},{geo:o,mat:new Ei({color:16777215,roughness:1}),density:.006*n,scale:[.5,1.3],tint:[s(9071232),s(10126422)],shadows:!0,range:320,sink:.45,accept:(h,u,d,f)=>d>11&&f<.55},{geo:r,mat:new Ei({color:16777215,roughness:.95,flatShading:!0}),density:.0016,scale:[.4,2.2],tint:[s(9210242),s(11841186)],shadows:!0,range:420,sink:.3,accept:(h,u,d,f,g)=>!On(h,u,0,0)&&!On(h,u,1,0)&&!On(h,u,3,4)&&(f>.3||d<1&&d>-5&&g.chance(.25)||d>16&&g.chance(.3))}];for(const h of c)this.scatter(h,e,t);this.trees(e,a,l)}scatter(e,t,n){const o=new nt,r=new ci,a=new H(0,1,0),l=new Oe;for(let c=-810;c<810;c+=Jn)for(let h=-810;h<810;h+=Jn){const u=new Kt(Math.floor((c+2e3)*7919+(h+2e3)*104729+e.density*1e6)),d=Math.floor(e.density*Jn*Jn),f=[],g=[];for(let p=0;p<d;p++){const m=c+u.next()*Jn,A=h+u.next()*Jn,S=t.at(m,A);if(!e.accept(m,A,S,t.slope(m,A),u)||n.ground(m,A,S+12).onDeck)continue;const M=u.range(e.scale[0],e.scale[1]);r.setFromAxisAngle(a,u.next()*6.283),f.push(o.compose(new H(m,S-(e.sink??0)*M,A),r,new H(M,M*u.range(.8,1.2),M)).clone()),l.copy(e.tint[0]).lerp(e.tint[1],u.next()),g.push(l.r,l.g,l.b)}if(!f.length)continue;const x=new Cr(e.geo,e.mat,f.length);f.forEach((p,m)=>x.setMatrixAt(m,p)),x.instanceColor=new Il(new Float32Array(g),3),x.castShadow=e.shadows,x.receiveShadow=!0,x.computeBoundingSphere(),this.group.add(x),this.chunks.push({mesh:x,cx:c+Jn/2,cz:h+Jn/2,range:e.range})}}trees(e,t,n){const s=new Kt(3131),o=[],r=new nt,a=new ci;let l=0;for(;o.length<70&&l++<4e3;){const h=s.range(-760,660),u=s.range(-760,10),d=e.at(h,u);if(d<5||e.slope(h,u)>.4||On(h,u,0,4)||On(h,u,6,-20)||On(h,u,5,10))continue;const f=s.range(.8,1.7);a.setFromAxisAngle(new H(0,1,0),s.range(-.4,.4)),o.push(r.compose(new H(h,d-.2,u),a,new H(f,f,f)).clone())}const c=[[t,new Ei({color:5917244,roughness:1})],[n,new Ei({color:5663548,roughness:1,flatShading:!0})]];for(const[h,u]of c){const d=new Cr(h,u,o.length);o.forEach((f,g)=>d.setMatrixAt(g,f)),d.castShadow=!0,d.receiveShadow=!0,d.frustumCulled=!1,this.group.add(d)}}update(e){for(const t of this.chunks)t.mesh.visible=Math.hypot(t.cx-e.x,t.cz-e.z)<t.range+Jn*.7}}const n1=.55;class i1{field;col;mats;built;sky;water;terrain;veg;dyn;scene;wetLine=0;lastT=-1;time=0;constructor(e,t,n,s){this.scene=e,s(.1,"sounding"),this.field=new jw,this.col=new Vw(this.field),this.mats=new Zw,s(.3,"raising"),this.built=Nw(this.mats,this.col,this.field,t),e.add(this.built.group),s(.55,"seaIn"),this.terrain=Jw(this.field),this.water=e1(this.field),e.add(this.terrain,this.water),this.sky=new t1(e),s(.7,"sowing"),this.veg=new wu(this.field,this.col,n),e.add(this.veg.group),this.dyn=new qw(this.built,this.mats,this.field),e.add(this.dyn.group)}setVegetation(e){this.scene.remove(this.veg.group),this.veg.group.traverse(t=>{t instanceof Cr&&t.dispose()}),this.veg=new wu(this.field,this.col,e),this.scene.add(this.veg.group)}setShadows(e,t){this.sky.sun.castShadow=e,this.sky.sun.shadow.mapSize.x!==t&&(this.sky.sun.shadow.mapSize.set(t,t),this.sky.sun.shadow.map?.dispose(),this.sky.sun.shadow.map=null)}settle(e){this.wetLine=e.level(),this.lastT=e.s.t}get night(){return this.sky.night}update(e,t,n,s){this.time+=e;const o=t.s,r=t.level();this.lastT<0&&this.settle(t);const a=Math.max(0,o.t-this.lastT);this.lastT=o.t,this.wetLine=Math.max(r,this.wetLine-n1*a*(1-.7*o.weather.rain)),Ds.uSea.value=r,Ds.uWet.value=this.wetLine+o.weather.rain*60*(o.weather.rain>.5?1:0),Ds.uTime.value=this.time,uo.uWind.value=o.weather.wind,uo.uFlow.value=Math.max(-1,Math.min(1,Ri(o.t,t.mods)/2)),uo.uRain.value=o.weather.rain,this.water.position.y=r,this.sky.update(e,this.time,t.hod,Qi(o.t),o.weather,n,s),this.mats.setNight(this.sky.night),this.veg.update(n),this.dyn.update(e,this.time,o.t,r,o.weather.wind,this.sky.night)}}class s1{group=new kt;nodes=[];left=10;wasCovered=!0;constructor(e){const t=new Kt(2024),n=e.mats.map,s=(a,l,c,h,u)=>{const d=e.field.at(a,l),f=new kt;if(c==="salt")for(let g=0;g<4;g++){const x=new ot(new Ro(t.range(.25,.45),t.range(.25,.5),7),n.salt);x.position.set(t.range(-.6,.6),.36,t.range(-.6,.6)),f.add(x)}else if(c==="kelp")for(let g=0;g<5;g++){const x=new ot(new ii(t.range(.25,.4),6,4),n.kelp);x.scale.y=.35,x.position.set(t.range(-.7,.7),.08,t.range(-.7,.7)),f.add(x)}else for(let g=0;g<3;g++){const x=new ot(new pc(t.range(.12,.22)),n.lamp);x.position.set(t.range(-.4,.4),.1,t.range(-.4,.4)),x.rotation.set(t.next()*3,t.next()*3,0),f.add(x)}f.position.set(a,d,l),f.traverse(g=>g.castShadow=!0),this.group.add(f),this.nodes.push({x:a,y:d,z:l,good:c,left:h,max:h,mesh:f,free:u})};for(let a=0;a<10;a++)s(-356-a%2*14+t.range(-2,2),142+Math.floor(a/2)*22+t.range(-3,3),"salt",3,!1);let o=0,r=0;for(;o<10&&r++<400;){const a=bt.kelpField.x+t.range(-110,110),l=bt.kelpField.z+t.range(-50,60),c=e.field.at(a,l);c>-1.3||c<-2.5||(s(a,l,"kelp",3,!1),o++)}for(let a=0;a<6;a++)s(bt.drowned.x+t.range(-55,55),bt.drowned.z+t.range(-40,40),"glass",1,!0)}update(e,t){for(const s of this.nodes)e>s.y+.5&&(s.left=s.max),s.mesh.visible=s.left>0;const n=e>ql+.4;n&&!this.wasCovered&&(this.left=t>=20?16:10),this.wasCovered=n}near(e,t,n=2.4){let s=null,o=n;for(const r of this.nodes){if(r.left<=0||t>r.y+.25)continue;const a=Math.hypot(r.x-e.x,r.z-e.z);a<o&&(o=a,s=r)}return s}}class o1{down=new Set;fresh=new Set;mx=0;my=0;locked=!1;enabled=!0;canvas;onLockChange=()=>{};constructor(e){this.canvas=e,window.addEventListener("keydown",t=>{t.target instanceof HTMLInputElement||t.target instanceof HTMLTextAreaElement||(this.down.has(t.code)||this.fresh.add(t.code),this.down.add(t.code),t.code==="Space"&&this.locked&&t.preventDefault())}),window.addEventListener("keyup",t=>this.down.delete(t.code)),window.addEventListener("blur",()=>this.down.clear()),document.addEventListener("mousemove",t=>{this.locked&&(this.mx+=t.movementX,this.my+=t.movementY)}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.locked||this.down.clear(),this.onLockChange(this.locked)})}lock(){this.locked||this.canvas.requestPointerLock()?.catch?.(()=>{})}unlock(){this.locked&&document.exitPointerLock()}held(e){return this.enabled&&this.down.has(e)}pressed(e){return this.enabled&&this.fresh.has(e)}axis(e,t){return(this.held(t)?1:0)-(this.held(e)?1:0)}look(){const e={x:this.enabled?this.mx:0,y:this.enabled?this.my:0};return this.mx=0,this.my=0,e}endFrame(){this.fresh.clear()}}const Tf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ws{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const r1=new hc(-1,1,1,-1,0,1);class a1 extends Mt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}const l1=new a1;class _c{constructor(e){this._mesh=new ot(l1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,r1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ef extends Ws{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yo.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new _c(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class _u extends Ws{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class c1 extends Ws{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class h1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ze);this._width=n.width,this._height=n.height,t=new Un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ef(Tf),this.copyPass.material.blending=si,this.clock=new _y}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}_u!==void 0&&(r instanceof _u?n=!0:r instanceof c1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const u1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class d1 extends Ws{constructor(){super();const e=u1;this.uniforms=yo.clone(e.uniforms),this.material=new my({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new _c(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ou?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class f1 extends Ws{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Oe}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const p1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class zs extends Ws{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new Oe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Un(o,r,{type:oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Un(o,r,{type:oi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Un(o,r,{type:oi});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}const a=p1;this.highPassUniforms=yo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ze(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Tf;this.copyUniforms=yo.clone(h.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:go,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Oe,this.oldClearAlpha=1,this.basic=new xo,this.fsQuad=new _c(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=zs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=zs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Wt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}zs.BlurDirectionX=new ze(1,0);zs.BlurDirectionY=new ze(0,1);const m1={uniforms:{tDiffuse:{value:null},uVignette:{value:.42},uSaturation:{value:1.06},uUnder:{value:0},uFade:{value:0},uTime:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uVignette; uniform float uSaturation; uniform float uUnder; uniform float uFade; uniform float uTime; uniform float uWarm;
    varying vec2 vUv;
    void main() {
      vec2 uv = vUv;
      // Under water the image swims.
      uv += uUnder * 0.006 * vec2(sin(uv.y * 28.0 + uTime * 2.2), cos(uv.x * 24.0 + uTime * 1.8));
      vec3 col = texture2D(tDiffuse, uv).rgb;
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(lum), col, uSaturation);
      // Split tone: cool shadows, warm highlights, more so at the golden hours.
      col *= mix(vec3(0.96, 1.0, 1.05), vec3(1.05 + uWarm * 0.06, 1.0, 0.95 - uWarm * 0.05), smoothstep(0.05, 0.9, lum));
      col = mix(col, col * vec3(0.35, 0.75, 0.8) + vec3(0.0, 0.02, 0.03), uUnder);
      vec2 c = vUv - 0.5;
      col *= 1.0 - uVignette * smoothstep(0.18, 0.85, dot(c, c) * 1.9);
      col *= 1.0 - uFade;
      gl_FragColor = vec4(col, 1.0);
    }`};class g1{composer;bloom;grade;renderer;scene;camera;enabled=!0;fade=0;constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n,this.composer=new h1(e),this.composer.addPass(new f1(t,n)),this.bloom=new zs(new ze(1,1),.3,.7,.9),this.composer.addPass(this.bloom),this.grade=new Ef(m1),this.composer.addPass(this.grade),this.composer.addPass(new d1)}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(e,t)}render(e,t,n,s,o){if(!this.enabled){this.renderer.render(this.scene,this.camera);return}const r=this.grade.uniforms;r.uUnder.value+=((s?1:0)-r.uUnder.value)*Math.min(1,e*6),r.uFade.value=this.fade,r.uTime.value=t,r.uWarm.value=o,this.bloom.strength=.22+n*.5,this.bloom.threshold=.92-n*.3,this.composer.render(e)}}const v1=1200,Fa="tidewrit.save.",bu="tidewrit.settings",Oa={low:{ratio:.85,post:!1,shadows:0,veg:.3},medium:{ratio:1.25,post:!0,shadows:1024,veg:.6},high:{ratio:1.75,post:!0,shadows:2048,veg:1}},x1={quality:"high",master:.8,music:.6,sfx:.8,sensitivity:1,invertY:!1,timeScale:1,fov:62,hints:!0};function y1(i,e,t){const n=(s,o)=>Math.abs(i-Vn[s][0])<Vn[s][2]+o&&Math.abs(e-Vn[s][1])<Vn[s][3]+o;return Math.abs(e-xt.z)<8&&i>xt.x0-4&&i<xt.x1+4?"weir":n(0,10)?"sluicegate":n(1,8)?"lowRows":n(2,8)?"yard":n(3,6)?"pans":n(4,10)?"drowned":n(6,10)?"drycrown":Math.hypot(i-pn.hulk.x,e-pn.hulk.z)<40?"hulk":t<1.9?"flats":t>13?"moor":"strand"}class w1{events=new yd;settings;audio;mode="loading";sim;renderer;scene=new uy;camera=new gn(62,1,.25,2600);post;world;actors;gleaning;hero;follow=new Qy;cinema=new kw;story;input;uiOpen=!1;inDialogue=!1;last=0;time=0;storyTimer=0;promptText=null;gleanHold=0;restCtx=null;warnedTide=!1;fadeTarget=0;musicOverride=0;dynScale=1;frameAcc=0;frameCount=0;simUnsubs=[];storyHost;endingPending=null;drowning=!1;constructor(e,t){this.audio=t,this.settings={...x1,...this.readJson(bu)},this.renderer=new hy({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Iu,this.renderer.toneMapping=tc,this.renderer.outputColorSpace=ln,this.input=new o1(e),this.sim=new ho($l(20261130));const n=this;this.storyHost={get sim(){return n.sim},playerPos:()=>this.hero.pos,toast:(s,o)=>this.events.emit("toast",{text:s,tone:o}),openContext:s=>this.openContext(s),giveSkimmer:()=>this.giveSkimmer(!0),ending:s=>this.endingPending=s,sfx:s=>this.audio.sfx(s),music:s=>this.setMusic(s,90),save:()=>this.save(0)},this.story=new Pa(this.storyHost),t.setVolumes(this.settings.master,this.settings.music,this.settings.sfx),this.input.onLockChange=s=>{!s&&this.mode==="playing"&&!this.uiOpen&&!this.inDialogue&&this.pause(!0)},e.addEventListener("click",()=>{this.mode==="playing"&&!this.uiOpen&&this.input.lock()}),window.addEventListener("resize",()=>this.resize()),hi(()=>this.promptText="\0"),this.cinema.onShot=s=>this.events.emit("cinematic",{active:!!s,title:s?.title,caption:s?.caption})}async boot(){const e=()=>new Promise(s=>{requestAnimationFrame(()=>s()),window.setTimeout(s,120)}),t=(s,o)=>this.events.emit("loading",{progress:s,label:w(`loading.${o}`)});this.setMode("loading"),t(.03,"almanac"),await e(),await e();const n=Oa[this.settings.quality];this.world=new i1(this.scene,s=>this.sim.plot(s)?.elev,n.veg,t),await e(),t(.82,"waking"),this.actors=new Xy(this.world),this.gleaning=new s1(this.world),this.hero=new Jy(this.world.mats),this.hero.onStep=s=>this.audio.footstep(s),this.hero.onSplash=()=>this.audio.sfx("splash"),this.scene.add(this.actors.group,this.gleaning.group,this.hero.figure.root,this.hero.skimmer.root),this.post=new g1(this.renderer,this.scene,this.camera),this.applyQuality(!1),this.sim.advance(1.5),this.bindSim(!0),this.hero.figure.root.visible=!1,this.hero.skimmer.root.visible=!1,await e(),this.camera.position.set(-250,60,320),this.camera.lookAt(-80,0,0),this.world.update(.016,this.sim,new H(-80,3,0),this.renderer),this.renderer.compile(this.scene,this.camera),t(1,"lowWater"),await e(),this.setMode("menu"),this.audio.music("menu"),this.last=performance.now(),requestAnimationFrame(s=>this.frame(s))}bindSim(e){for(const n of this.simUnsubs)n();const t=this.sim.events;this.simUnsubs=[t.on("tideTurn",({high:n,level:s})=>{this.warnedTide=!1,this.mode==="playing"&&(this.audio.bell(n?2:1,this.world.built.bell.x,this.world.built.bell.z),this.events.emit("toast",{text:w(n?"toasts.highWater":"toasts.lowWater",{level:Ir(s)}),tone:"tide"}))}),t.on("day",()=>{(this.mode==="playing"||this.mode==="paused")&&this.save(0)}),t.on("flood",({plot:n})=>{n.owner==="player"&&this.mode==="playing"&&this.events.emit("toast",{text:w("toasts.flooding",{place:Zt(n.name)}),tone:"bad"})}),t.on("bankRun",({started:n})=>{this.mode==="playing"&&this.events.emit("toast",{text:w(n?"toasts.runStarted":"toasts.runOver"),tone:n?"bad":"info"})}),t.on("paperDue",({paper:n,paid:s})=>{this.mode==="playing"&&(this.audio.sfx(s?"stamp":"deny"),this.events.emit("toast",{text:s?w("toasts.notePaid",{amount:ue(n.amount)}):w("toasts.noteUnpaid"),tone:s?"good":"bad"}))})],this.actors.bind(this.sim),this.world.settle(this.sim),this.events.emit("simReplaced",{fresh:e})}setMode(e){this.mode=e,this.events.emit("mode",{mode:e})}setSetting(e,t){this.settings[e]=t,localStorage.setItem(bu,JSON.stringify(this.settings)),(e==="master"||e==="music"||e==="sfx")&&this.audio.setVolumes(this.settings.master,this.settings.music,this.settings.sfx),e==="quality"&&this.applyQuality(!0),e==="fov"&&this.resize()}applyQuality(e){const t=Oa[this.settings.quality];this.post.enabled=t.post,this.world.setShadows(t.shadows>0,t.shadows||1024),e&&this.world.setVegetation(t.veg),this.dynScale=1,this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,n=Math.min(window.devicePixelRatio,Oa[this.settings.quality].ratio)*this.dynScale;this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.post?.setSize(e,t,n),this.camera.aspect=e/t,this.camera.fov=this.settings.fov,this.camera.updateProjectionMatrix()}adapt(e){if(this.frameAcc+=e,this.frameCount++,this.frameAcc<2)return;const t=this.frameCount/this.frameAcc;this.frameAcc=0,this.frameCount=0;const n=this.dynScale;t<34?this.dynScale=Math.max(.6,this.dynScale-.1):t>56&&(this.dynScale=Math.min(1,this.dynScale+.05)),n!==this.dynScale&&this.resize()}player(){const e=this.hero;return{x:e.pos.x,y:e.pos.y,z:e.pos.z,yaw:this.follow.yaw,ground:e.ground,swimming:e.swimming,onSkimmer:e.mounted,breath:e.breath,gleanLeft:this.gleaning.left,district:y1(e.pos.x,e.pos.z,e.ground)}}missions(){return this.story.missionViews()}pages(){return this.story.pageViews()}mapMarks(){const e=this.story.marks();return this.hero.hasSkimmer&&!this.hero.mounted&&e.push({x:this.hero.skimmer.pos.x,z:this.hero.skimmer.pos.z,label:w("map.mudskate"),kind:"skimmer"}),e}sites(){return Fr}heightAt(e,t){return this.world.field.at(e,t)}newGame(){if(this.mode==="loading")return;this.audio.unlock(),this.sim=new ho($l(Date.now()%9e5+1e3)),this.story=new Pa(this.storyHost),this.bindSim(!0),this.gleaning.left=10,this.endingPending=null;const e=bt.spawn;this.hero.mounted=!1,this.hero.hasSkimmer=!1,this.hero.skimmer.root.visible=!1,this.hero.figure.root.visible=!0,this.hero.teleport(e.x,e.z,this.world),this.hero.heading=-Math.PI/2,this.follow.snap(this.hero.pos,-1.9),this.setMode("cinematic"),this.audio.music("explore"),this.cinema.play(Tw,()=>{this.setMode("playing"),this.input.lock(),this.events.emit("toast",{text:w("toasts.welcome"),tone:"info"}),this.save(0)})}hasSave(){return this.slots().some(e=>e!==null)}continueGame(){const e=this.slots().filter(t=>t!==null).sort((t,n)=>n.savedAt-t.savedAt)[0];return e?this.load(e.slot):!1}slots(){return[0,1,2,3].map(e=>this.readJson(Fa+e)?.meta??null)}save(e){if(!this.hero||this.mode==="menu"||this.mode==="loading"||this.mode==="cinematic")return;const t=this.story.missionViews().find(o=>o.state==="active"&&o.main),n=this.hero,s={v:1,sim:this.sim.serialize(),story:this.story.state,player:{x:n.pos.x,y:n.pos.y,z:n.pos.z,yaw:this.follow.yaw},skimmer:{x:n.skimmer.pos.x,z:n.skimmer.pos.z,rot:n.skimmer.rot},glean:this.gleaning.left,meta:{slot:e,day:this.sim.day,clock:su(this.sim.hod),netWorth:this.sim.playerNetWorth(),savedAt:Date.now(),chapter:this.story.state.ending?"After the Weir":t?this.story.englishTitle(t.id):"Free tide"}};try{localStorage.setItem(Fa+e,JSON.stringify(s)),this.events.emit("saved",{slot:e})}catch{this.events.emit("toast",{text:w("toasts.saveFailed"),tone:"bad"})}}load(e){const t=this.readJson(Fa+e);if(!t||t.v!==1||this.mode==="loading")return!1;this.audio.unlock();try{this.sim=new ho(JSON.parse(t.sim))}catch{return!1}this.story=new Pa(this.storyHost,t.story),this.bindSim(!1),this.gleaning.left=t.glean,this.endingPending=null;const n=this.hero;return n.mounted=!1,n.figure.root.visible=!0,n.teleport(t.player.x,t.player.z,this.world,t.player.y),this.follow.snap(n.pos,t.player.yaw),n.hasSkimmer=this.story.flag("skimmer")>0,n.skimmer.root.visible=n.hasSkimmer,n.hasSkimmer&&n.skimmer.place(t.skimmer.x,t.skimmer.z,t.skimmer.rot,this.world,this.sim.level()),this.cinema.active=!1,this.events.emit("cinematic",{active:!1}),this.uiOpen=!1,this.inDialogue=!1,this.input.enabled=!0,this.setMode("playing"),this.audio.music("explore"),this.events.emit("missions",{changed:"load"}),!0}pause(e){e&&this.mode==="playing"?(this.setMode("paused"),this.input.unlock(),this.audio.suspend(!0)):!e&&(this.mode==="paused"||this.mode==="ending")&&(this.audio.suspend(!1),this.setMode("playing"),this.input.lock())}quitToMenu(){(this.mode==="paused"||this.mode==="playing"||this.mode==="ending")&&(this.setMode("paused"),this.save(0)),this.audio.suspend(!1),this.input.unlock(),this.hero.figure.root.visible=!1,this.hero.skimmer.root.visible=!1,this.events.emit("dialogue",{view:null}),this.events.emit("context",{panel:null}),this.uiOpen=!1,this.inDialogue=!1,this.setMode("menu"),this.audio.music("menu")}skipCinematic(){this.cinema.skip()}choose(e){const t=this.story.choose(e);this.audio.sfx("ui_click"),this.inDialogue=!!t,this.events.emit("dialogue",{view:t}),this.events.emit("missions",{changed:"dialogue"}),!t&&this.endingPending&&this.showEnding()}closeDialogue(){this.story.current=null,this.inDialogue=!1,this.events.emit("dialogue",{view:null})}showEnding(){const e=this.endingPending;this.endingPending=null,this.setMode("cinematic"),this.cinema.play(Ew,()=>{this.setMode("ending"),this.input.unlock(),this.events.emit("ending",{kind:e})})}rest(e){const t=this.restCtx;if(!t)return{ok:!1,msg:"There is nowhere to lie down here.",key:"noBed"};const n=this.sim.s.player;if(n.cash<t.cost)return{ok:!1,msg:`A room is ${t.cost} marks.`,key:"roomCost",params:{amount:t.cost}};if(t.cost>0){n.cash-=t.cost;const a=this.sim.firm("tavern");(a?.alive?a:this.sim.s.markets.exchange).cash+=t.cost}const s=Math.round(ke(e,1,12)*4);for(let a=0;a<s;a++)this.sim.advance(.25);this.actors.settle(this.sim),this.world.settle(this.sim),this.post.fade=1,this.fadeTarget=0,this.story.tick(),this.save(0);const o=this.sim.level(),r=Ri(this.sim.s.t,this.sim.mods)>0;return{ok:!0,msg:`You wake at ${su(this.sim.hod)} on day ${this.sim.day}. The sea stands at ${o.toFixed(1)} m and is ${r?"making":"falling"}.`,key:r?"wokeMaking":"wokeFalling",params:{clock:Ji(this.sim.hod),day:this.sim.day,level:Ir(o)}}}report(e){this.audio.sfx(e.ok?"coin":"deny"),this.events.emit("toast",{text:zn(e),tone:e.ok?"good":"bad"})}setUiOpen(e){this.uiOpen=e,this.input.enabled=!e,e?this.input.unlock():(this.restCtx=null,this.inDialogue=!!this.story.current,this.mode==="playing"&&this.input.lock(),this.story.tick(),this.events.emit("missions",{changed:"ui"}))}openContext(e){this.audio.sfx("ui_open"),this.events.emit("context",{panel:e})}giveSkimmer(e){const t=this.hero;t.hasSkimmer=!0,t.skimmer.root.visible=!0,t.skimmer.place(bt.skimmer.x,bt.skimmer.z,2.4,this.world,this.sim.level()),e&&this.events.emit("toast",{text:w("toasts.mudskate"),tone:"good"})}setMusic(e,t){this.musicOverride=t,this.audio.music(e)}frame(e){requestAnimationFrame(c=>this.frame(c));const t=Math.min(.05,(e-this.last)/1e3);if(this.last=e,t<=0)return;this.time+=t;const n=this.sim,s=24/v1*this.settings.timeScale;let o=this.hero.pos,r=0;if(this.mode==="menu"){n.advance(t*s*5);const c=this.time*.02;this.camera.position.set(-90+Math.cos(c)*300,46+Math.sin(c*1.7)*14,60+Math.sin(c)*250),this.camera.lookAt(-70,2,0),o=new H(-90,3,20),this.actors.update(t,n,this.camera.position)}else this.mode==="cinematic"?(n.advance(t*s),r=this.cinema.update(t,this.camera),o=this.camera.position.clone().setY(3),this.actors.update(t,n,this.camera.position)):this.mode==="playing"&&(!this.uiOpen&&!this.inDialogue&&(n.advance(t*s),this.updatePlay(t)),this.adapt(t));this.mode!=="paused"&&this.mode!=="ending"&&(this.world.update(t,n,o,this.renderer),this.world.sky.thunder&&this.audio.sfx("thunder"),this.gleaning.update(n.level(),n.s.player.standing.combine),this.updateAudio(t)),this.post.fade+=(this.fadeTarget-this.post.fade)*Math.min(1,t*2.5);const a=this.post.fade;this.post.fade=Math.max(a,r);const l=this.world.sky.sunDir.y;this.post.render(t,this.time,this.world.night,this.camera.position.y<n.level()-.05,jt(.35,.02,Math.abs(l-.12))),this.post.fade=a,this.input.endFrame()}updatePlay(e){const t=this.sim,n=t.level(),s=this.hero,o=ke(Ri(t.s.t,t.mods)/2,-1,1);s.update(e,this.input,this.follow.yaw,this.world,n,o,t.s.weather.wind,this.time),this.follow.update(e,this.camera,this.input.look(),this.settings.sensitivity,this.settings.invertY,s,this.world,n),this.actors.update(e,t,s.pos),this.interactions(e,n),s.breath<=0&&!this.drowning&&this.drown(),!this.warnedTide&&!s.mounted&&o>.15&&s.ground<1.6&&s.ground-n<.8&&s.ground-n>-.4&&(this.warnedTide=!0,this.events.emit("toast",{text:w("toasts.tideBehind"),tone:"tide"})),this.storyTimer-=e,this.storyTimer<=0&&(this.storyTimer=.5,this.story.tick()&&this.events.emit("missions",{changed:"tick"})),this.musicOverride>0&&(this.musicOverride-=e,this.musicOverride<=0&&this.audio.music("explore"))}drown(){this.drowning=!0;const e=this.sim,t=e.s.player;this.fadeTarget=1,this.audio.sfx("breath"),window.setTimeout(()=>{let n=0;for(const o of Object.keys(t.inv))n+=t.inv[o],t.inv[o]=0;for(let o=0;o<12;o++)e.advance(.25);const s=this.world.built.doors.vask;this.hero.mounted=!1,this.hero.breath=.6,this.hero.teleport(s.x,s.z,this.world),this.actors.settle(e),this.world.settle(e),this.fadeTarget=0,this.drowning=!1,this.events.emit("toast",{text:n>0?w("toasts.rescuedLost",{count:n}):w("toasts.rescued"),tone:"bad"})},1400)}interactions(e,t){const n=this.hero,s=n.pos;let o=null,r="E",a=null,l=null;if(n.mounted)o=n.speed<3?w("prompts.stepOff"):null,r="F",this.input.pressed("KeyF")&&n.speed<3&&(n.mounted=!1,n.pos.x+=Math.cos(n.heading)*1.4,n.pos.z-=Math.sin(n.heading)*1.4,n.pos.y=Math.max(this.world.field.at(n.pos.x,n.pos.z),n.pos.y-.2),this.audio.sfx("creak"));else{let c=2.8;n.hasSkimmer&&n.skimmer.pos.distanceTo(s)<3.4&&(o=w("prompts.board"),r="F",this.input.pressed("KeyF")&&(n.mounted=!0,this.audio.sfx("sail")));const h=this.actors.nearest(s,2.6);h&&(c=Math.hypot(h.pos.x-s.x,h.pos.z-s.z),o=w("prompts.talk",{who:h.agent.met?h.agent.name:Po(h.agent.role)}),r="E",a=()=>{this.audio.sfx("ui_open"),this.inDialogue=!0,this.events.emit("dialogue",{view:this.story.talk(h.agent.id)})});let u=null;for(const f of this.world.built.interact){const g=Math.hypot(f.pos.x-s.x,f.pos.z-s.z);g<c&&Math.abs(f.pos.y-1.2-s.y)<2.6&&(c=g,u=f)}if(u){const f=u;r="E";const g=f.kind==="deed"||f.kind==="market"?Zt(f.label):w(`prompts.points.${f.ref}`);o={market:w("prompts.trade",{place:g}),bank:w("prompts.bank"),deed:w("prompts.deed",{place:g}),bed:g,notices:w("prompts.notices"),console:g,bell:g,strongbox:g,page:g,lore:g}[f.kind],a=()=>this.usePoint(f)}const d=this.gleaning.near(s,t,Math.min(c,2.4));if(d&&!n.swimming){l=d;const f=d.free||this.gleaning.left>0;r="E";const g=w(d.good==="salt"?"prompts.rakeSalt":d.good==="kelp"?"prompts.cutKelp":"prompts.priseGlass");o=f?d.free?g:w("prompts.gleanLeft",{action:g,count:this.gleaning.left}):w("prompts.custom"),a=null}}if(l&&this.input.held("KeyE")&&(l.free||this.gleaning.left>0)){if(this.gleanHold+=e,n.figure.animate(e,0,"work"),this.gleanHold>1.15){this.gleanHold=0;const c=lw(this.sim,l.good,1);c.ok?(l.left--,l.free||this.gleaning.left--,this.audio.sfx(l.good==="kelp"?"cut":l.good==="salt"?"rake":"pickup"),this.events.emit("toast",{text:w("toasts.gleaned",{amount:Ki(l.good,1),load:ue(this.sim.invCount()),cap:ue(this.sim.s.player.cap)}),tone:"good"})):(this.audio.sfx("deny"),this.events.emit("toast",{text:zn(c),tone:"bad"}))}}else this.gleanHold=0;a&&this.input.pressed("KeyE")&&a(),o!==this.promptText&&(this.promptText=o,this.events.emit("prompt",{text:o,key:r}))}usePoint(e){switch(e.kind){case"market":this.openContext({kind:"market",market:e.ref});break;case"bank":this.openContext({kind:"bank"});break;case"deed":e.ref==="vask"&&this.story.readLien(),this.openContext({kind:"plot",plot:e.ref});break;case"notices":this.openContext({kind:"notices"});break;case"bed":{const t=e.ref==="vask";this.restCtx={where:t?"vask":"tavern",cost:t?0:Math.round(3*this.sim.s.priceLevel)},this.openContext({kind:"rest",...this.restCtx});break}default:{const t=this.story.interact(e.kind,e.ref);t&&(this.audio.sfx(e.kind==="console"?"lever":"paper"),this.inDialogue=!0,this.events.emit("dialogue",{view:t}),this.events.emit("missions",{changed:"interact"}))}}}updateAudio(e){const t=this.sim,n=t.s,s=this.hero,o=this.mode==="playing",r=o?s.pos:this.camera.position,a=t.level(),l=o?s.ground:2,c=o?Math.max(1-s.breath,n.bank.run?.45:0,this.story.flag("ally")&&!this.story.state.ending?.55:0):0,h=t.hod,u=o?ke(this.actors.crowd(s.pos,16)/6,0,1)*(h>6&&h<22?1:.2):.15;this.audio.setListener(r.x,r.y,r.z,this.follow.yaw),this.audio.setEnv({sea:ke(1-(l-a-.3)/9,.08,1),wind:n.weather.wind,rain:n.weather.rain,night:this.world.night,tideRate:ke(Ri(n.t,t.mods)/2,-1,1),indoor:o&&s.indoor?1:0,crowd:u,underwater:this.camera.position.y<a-.05,tension:c,skim:o&&s.mounted?ke(s.speed/15,0,1):0}),this.audio.update(e)}readJson(e){try{const t=localStorage.getItem(e);return t?JSON.parse(t):null}catch{return null}}}const Mo="#221c16",Es="rgba(34,28,22,0.45)",Yl="rgba(34,28,22,0.16)",fo="#17694f",So="#9c3620",_1="rgba(31,125,98,0.20)";function bc(i,e,t=""){const n=document.createElement("canvas"),s=Math.min(2,window.devicePixelRatio||1);return n.width=Math.round(i*s),n.height=Math.round(e*s),n.style.width=i+"px",n.style.height=e+"px",n.className=t,n.getContext("2d")?.setTransform(s,0,0,s,0,0),n}function b1(i,e=84,t=22,n=Mo){const s=bc(e,t,"spark"),o=s.getContext("2d");if(!o||i.length<2)return s;const r=Math.min(...i),l=Math.max(...i)-r||1;o.strokeStyle=n,o.lineWidth=1.2,o.beginPath(),i.forEach((h,u)=>{const d=1+(e-2)*u/(i.length-1),f=t-2-(t-4)*(h-r)/l;u?o.lineTo(d,f):o.moveTo(d,f)}),o.stroke();const c=i[i.length-1];return o.fillStyle=c>=i[0]?So:fo,o.beginPath(),o.arc(e-1.5,t-2-(t-4)*(c-r)/l,1.8,0,7),o.fill(),s}function Hi(i,e,t,n){const s=document.createElement("figure");s.className="chart";const o=document.createElement("figcaption"),r=n.fmt??(x=>ue(x,2));o.innerHTML="";const a=document.createElement("span");a.textContent=n.title;const l=document.createElement("span");l.className="num",l.textContent=i.length?r(i[i.length-1]):"—",o.append(a,l);const c=bc(e,t);s.append(o,c);const h=c.getContext("2d");if(!h)return s;h.direction="ltr",h.strokeStyle=Yl,h.lineWidth=1;for(let x=0;x<=3;x++){const p=Math.round(4+(t-8)*x/3)+.5;h.beginPath(),h.moveTo(0,p),h.lineTo(e,p),h.stroke()}if(i.length<2)return h.fillStyle=Es,h.font=Er('11px "DM Mono", monospace'),h.fillText(w("charts.firstFigures"),6,t/2+4),s;let u=Math.min(...i),d=Math.max(...i);n.zero&&(u=Math.min(0,u)),d-u<1e-6&&(d+=.5,u-=.5);const f=x=>2+(e-4)*x/(i.length-1),g=x=>t-4-(t-8)*(x-u)/(d-u);return h.strokeStyle=n.color??Mo,h.lineWidth=1.6,h.lineJoin="round",h.beginPath(),i.forEach((x,p)=>p?h.lineTo(f(p),g(x)):h.moveTo(f(p),g(x))),h.stroke(),h.fillStyle=Es,h.font=Er('10px "DM Mono", monospace'),h.fillText(r(d),3,12),h.fillText(r(u),3,t-5),s}function M1(i,e,t,n={}){const s=bc(e,t,"tide-chart"),o=s.getContext("2d");if(!o)return s;const r=n.hours??72,a=i.s.t,l=i.mods,c=-5.6,h=6,u=34,d=18,f=p=>u+(e-u-4)*(p-a)/r,g=p=>6+(t-d-10)*(h-p)/(h-c);o.font=Er('10px "DM Mono", monospace'),o.direction="ltr",o.textBaseline="middle";for(let p=-4;p<=4;p+=2){o.strokeStyle=p===0?Es:Yl,o.lineWidth=1;const m=Math.round(g(p))+.5;o.beginPath(),o.moveTo(u,m),o.lineTo(e-4,m),o.stroke(),o.fillStyle=Es,o.fillText((p>0?"+":p<0?"−":" ")+w("charts.metresShort",{n:ue(Math.abs(p))}),2,m)}for(let p=Math.ceil(a/24)*24;p<a+r;p+=24){const m=Math.round(f(p))+.5;o.strokeStyle=Yl,o.setLineDash([2,3]),o.beginPath(),o.moveTo(m,4),o.lineTo(m,t-d),o.stroke(),o.setLineDash([]),o.fillStyle=Es,o.fillText(w("charts.day",{day:Math.floor(p/24)+1}),m+4,t-8)}const x=[[Ci,w("charts.causeway"),Es],[3.6,w("charts.lowRowsSills"),So]];n.ground!==void 0&&n.ground>c&&n.ground<h&&x.push([n.ground,w("charts.whereYouStand"),"#8a6c33"]);for(const[p,m,A]of x){const S=Math.round(g(p))+.5;o.strokeStyle=A,o.setLineDash([5,4]),o.beginPath(),o.moveTo(u,S),o.lineTo(e-4,S),o.stroke(),o.setLineDash([]),o.fillStyle=A,o.textAlign="right",o.fillText(m,e-6,S-7),o.textAlign="left"}o.beginPath(),o.moveTo(f(a),g(c));for(let p=0;p<=240;p++){const m=a+r*p/240;o.lineTo(f(m),g(nn(m,l)))}o.lineTo(f(a+r),g(c)),o.closePath(),o.fillStyle=_1,o.fill(),o.beginPath();for(let p=0;p<=240;p++){const m=a+r*p/240,A=g(nn(m,l));p?o.lineTo(f(m),A):o.moveTo(f(m),A)}o.strokeStyle=fo,o.lineWidth=1.8,o.stroke(),o.textAlign="center";for(const p of Lo(a,l,14)){if(p.t>a+r-1)break;const m=f(p.t),A=g(p.level);o.fillStyle=Mo,o.beginPath(),o.arc(m,A,2.4,0,7),o.fill(),o.fillText(Ji(p.t),m,A+(p.high?-9:10))}return o.textAlign="left",o.fillStyle=So,o.beginPath(),o.arc(f(a)+1,g(nn(a,l)),3.5,0,7),o.fill(),s}function E(i,e,...t){const n=document.createElement(i);if(e)for(const[s,o]of Object.entries(e))o==null||o===!1||(s==="class"?n.className=String(o):s==="text"?n.textContent=String(o):s==="style"?n.style.cssText=String(o):s.startsWith("on")&&typeof o=="function"?n.addEventListener(s.slice(2),o):s==="disabled"||s==="checked"||s==="value"||s==="selected"?n[s]=o:n.setAttribute(s,o===!0?"":String(o)));for(const s of t.flat())s==null||s===!1||n.append(s instanceof Node?s:String(s));return n}let kf=()=>{};function S1(i){kf=i}function Vt(i){try{kf(i)}catch{}}function Ne(i,e,t={}){return E("button",{class:"btn "+(t.cls??""),type:"button",title:t.title,disabled:t.disabled,text:i,onclick:()=>{t.quiet||Vt("ui_click"),e()},onmouseenter:()=>Vt("ui_hover")})}function Ln(i){for(;i.firstChild;)i.removeChild(i.firstChild)}const Ue=Ty,gt=(i,e=0)=>pf(i,e),Ht=Ey,To=Ji;function Pe(i,e,t){return E("div",{class:"stat"+(t?" is-"+t:"")},E("span",{class:"stat-l",text:i}),E("span",{class:"stat-v num",text:e}))}function Eo(i,e={}){const t=Math.max(e.centred?-1:0,Math.min(1,Number.isFinite(i)?i:0)),n=E("i");return e.centred?(n.style.left=t>=0?"50%":`${50+t*50}%`,n.style.width=`${Math.abs(t)*50}%`):n.style.width=`${t*100}%`,E("span",{class:`meter ${e.centred?"meter-c":""} ${e.tone??(e.centred?t<0?"is-bad":"is-good":"")}`,title:e.title},n)}function Et(i,...e){return E("section",{class:"sec"},E("h3",{class:"sec-t",text:i}),...e)}function an(i,e,t={}){if(!e.length)return E("p",{class:"muted",text:t.empty??w("ui.nothingToShow")});const n=t.numericFrom??1;return E("table",{class:"tbl "+(t.cls??"")},E("thead",null,E("tr",null,i.map((s,o)=>E("th",{class:o>=n?"r":"",text:s})))),E("tbody",null,e.map(s=>E("tr",null,s.map((o,r)=>E("td",{class:r>=n?"r num":""},o))))))}function Mu(){const i=document.activeElement;return i?i instanceof HTMLTextAreaElement?!0:i instanceof HTMLInputElement&&["text","number","search"].includes(i.type):!1}const T1=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,Gt=256,Su=40,Tu=-20,_i=700,Gi=720,E1=new Set(["markethall","yardmarket","quaymarket","bank","hall","tavern","hulk","lighthouse","manor","saltworks","glassworks"]);function k1(i){const e=E("canvas",{class:"map-canvas",width:Gi,height:Gi}),t=E("div",{class:"map-tip"}),n=E("div",{class:"map-legend"}),s=E("div",{class:"map-wrap"},E("div",{class:"map-frame"},e,t),n);let o=null;const r=document.createElement("canvas");r.width=Gt,r.height=Gt;const a=p=>Su-_i+(p+.5)/Gt*_i*2,l=p=>Tu-_i+(p+.5)/Gt*_i*2,c=p=>(p-Su+_i)/(_i*2)*Gi,h=p=>(p-Tu+_i)/(_i*2)*Gi,u=()=>{const p=new Float32Array(Gt*Gt);for(let m=0;m<Gt;m++)for(let A=0;A<Gt;A++)p[m*Gt+A]=i.heightAt(a(A),l(m));return p},d=p=>{o||(o=u());const m=r.getContext("2d");if(!m)return;const A=m.createImageData(Gt,Gt),S=A.data,M=(N,I)=>o[Math.min(Gt-1,Math.max(0,I))*Gt+Math.min(Gt-1,Math.max(0,N))];for(let N=0;N<Gt;N++)for(let I=0;I<Gt;I++){const _=M(I,N),k=Math.max(-1,Math.min(1,(M(I-1,N)-M(I+1,N)+(M(I,N-1)-M(I,N+1)))*.09));let b=226,y=217,P=194;if(_>4.6){const T=Math.min(1,(_-4.6)/30);b=214-T*26,y=208-T*30,P=176-T*30}else _>-4.6&&(b=205,y=194,P=168,(I+N)%2===0&&(b-=10,y-=10,P-=10));const z=1+k*.22;if(b*=z,y*=z,P*=z,_>5&&Math.floor(_/5)!==Math.floor(M(I+1,N)/5)&&(b-=26,y-=26,P-=24),_<p){const T=Math.min(1,(p-_)/7),B=.5+T*.4;b=b*(1-B)+46*B,y=y*(1-B)+(128-T*40)*B,P=P*(1-B)+(122-T*30)*B}else _-p<.25&&(b-=40,y-=30,P-=26);const O=(N*Gt+I)*4;S[O]=b,S[O+1]=y,S[O+2]=P,S[O+3]=255}m.putImageData(A,0,0)},f=(p,m,A,S,M=!1)=>{p.font=Er(`${M?600:400} ${M?13:11}px "Fraunces Variable", Georgia, serif`),p.direction="ltr",p.textAlign="left",p.lineWidth=3,p.strokeStyle="rgba(233,226,208,0.9)",p.strokeText(m,A,S),p.fillStyle="#221c16",p.fillText(m,A,S)};let g=[];const x=()=>{const p=e.getContext("2d");if(!p)return;const m=i.sim,A=m.level();d(A),p.imageSmoothingEnabled=!0,p.imageSmoothingQuality="high",p.drawImage(r,0,0,Gi,Gi),p.lineCap="round",p.lineJoin="round";for(const M of gc)p.beginPath(),M.forEach((N,I)=>{const _=ai[N];_&&(I?p.lineTo(c(_.x),h(_.z)):p.moveTo(c(_.x),h(_.z)))}),p.strokeStyle="rgba(34,28,22,0.55)",p.lineWidth=1.4,p.setLineDash([]),p.stroke();for(const[M,N,I,_,k]of gf)p.beginPath(),p.moveTo(c(M),h(N)),p.lineTo(c(I),h(_)),p.setLineDash([4,4]),p.strokeStyle=A>k-.1?"rgba(156,54,32,0.85)":"rgba(34,28,22,0.6)",p.lineWidth=1.6,p.stroke();p.setLineDash([]),p.strokeStyle="#221c16",p.lineWidth=4,p.beginPath(),p.moveTo(c(xt.x0),h(xt.z)),p.lineTo(c(xt.x1),h(xt.z)),p.stroke(),f(p,w("map.weir"),c((xt.x0+xt.x1)/2)-22,h(xt.z)+16,!0),g=i.sites();for(const M of g){const N=c(M.x),I=h(M.z),_=E1.has(M.kind),k=m.plot(M.id);p.fillStyle=k?.owner==="player"?"#17694f":k?.wet?"#9c3620":"#221c16",_?(p.fillRect(N-4,I-4,8,8),p.strokeStyle="#e9e2d0",p.lineWidth=1,p.strokeRect(N-4,I-4,8,8),f(p,Nr(M.id,M.label),N+8,I+4,!0)):p.fillRect(N-2.5,I-2.5,5,5)}f(p,w("map.lowRows"),c(-190),h(-62)),f(p,w("map.flats"),c(-260),h(250)),f(p,w("map.drycrown"),c(585),h(-60)),f(p,w("map.sluicegate"),c(150),h(-232),!0);for(const M of i.mapMarks()){const N=c(M.x),I=h(M.z),_=M.kind==="mission"?"#9c3620":M.kind==="contract"?"#8a6c33":"#17694f";p.fillStyle=_,p.strokeStyle="#e9e2d0",p.lineWidth=1.5,p.beginPath(),M.kind==="mission"?(p.moveTo(N,I-8),p.lineTo(N+6,I),p.lineTo(N,I+8),p.lineTo(N-6,I),p.closePath()):p.arc(N,I,5,0,7),p.fill(),p.stroke(),f(p,M.label,N+9,I-6)}const S=i.player();p.save(),p.translate(c(S.x),h(S.z)),p.rotate(-S.yaw),p.fillStyle="#5fd0a8",p.strokeStyle="#14110f",p.lineWidth=1.5,p.beginPath(),p.moveTo(0,-10),p.lineTo(6.5,8),p.lineTo(0,4),p.lineTo(-6.5,8),p.closePath(),p.fill(),p.stroke(),p.restore(),n.textContent="",n.append(E("span",null,E("i",{class:"lg sea"}),w("map.legend.sea",{level:Ht(A)})),E("span",null,E("i",{class:"lg tidal"}),w("map.legend.tidal")),E("span",null,E("i",{class:"lg mine"}),w("map.legend.mine")),E("span",null,E("i",{class:"lg wet"}),w("map.legend.wet")),E("span",null,E("i",{class:"lg mark"}),w("map.legend.mark")),E("span",{class:"muted",text:w("map.legend.north")}))};return e.addEventListener("mousemove",p=>{const m=e.getBoundingClientRect(),A=Gi/m.width,S=(p.clientX-m.left)*A,M=(p.clientY-m.top)*A;let N=null,I=16;for(const b of g){const y=Math.hypot(c(b.x)-S,h(b.z)-M);y<I&&(I=y,N=b)}if(!N){t.classList.remove("on");return}const _=i.sim.plot(N.id),k=Nr(N.id,N.label);t.textContent=_?`${k} · ${w("map.sill",{sill:Ht(_.elev)})} · ${Ls(i.sim,_.owner)}`:k,t.style.left=`${(p.clientX-m.left)/m.width*100}%`,t.style.top=`${(p.clientY-m.top)/m.height*100}%`,t.classList.add("on")}),e.addEventListener("mouseleave",()=>t.classList.remove("on")),hi(()=>{s.isConnected&&x()}),{el:s,refresh:x}}const Rt=(i,e)=>w(i,e),A1=[["ledger","L"],["almanac",""],["markets",""],["houses",""],["people",""],["map","M"],["journal","J"],["satchel",""]];function R1(i,e,t){const n=E("nav",{class:"book-tabs",role:"tablist"}),s=E("div",{class:"book-page"}),o=E("span",{class:"book-stamp num"}),r=E("div",{class:"sheet book-sheet",role:"dialog","aria-modal":"true"},E("header",{class:"sheet-head"},E("div",null,At(E("h2"),"tidewrit:book.title"),o),At(Ne("",()=>d(),{cls:"ghost",quiet:!0}),"common:actions.close")),n,s),a=E("div",{class:"overlay book"},r);a.addEventListener("mousedown",_=>{_.target===a&&d()}),e.append(a);const l=k1(i);let c=!1,h="ledger",u=null;const d=()=>{c&&(c=!1,a.classList.remove("on"),Vt("ui_close"),t())},f=_=>{i.report(_),I()},g=()=>{const _=i.sim,k=_.s,b=k.player,y=_.playerAssets(),P=_.playerLiabilities(),z=y.reduce((v,L)=>v+L.value,0),O=P.reduce((v,L)=>v+L.value,0),T=(v,L,C,F)=>E("div",{class:"bs-side "+F},E("h3",{class:"sec-t",text:v}),E("table",{class:"tbl"},E("tbody",null,L.map(W=>E("tr",{class:W.value<.05?"dim":""},E("td",{text:w(`ledger.lines.${W.id}`)}),E("td",{class:"r num",text:Ue(W.value)}))),E("tr",{class:"total"},E("td",{text:w("ledger.total")}),E("td",{class:"r num",text:Ue(C)}))))),B=z-O;s.append(E("div",{class:"statrow"},Pe(w("ledger.netWorth"),Ue(B),B<0?"bad":"good"),Pe(w("ledger.namePasses"),ue(_.paperRate(),2),_.paperRate()<.3?"bad":_.paperRate()>.7?"good":void 0),Pe(w("ledger.dealersTake"),w("ledger.more",{amount:Ue(_.paperLimit())})),Pe(w("ledger.bankLend"),Ue(_.creditLimit())),Pe(w("ledger.standing"),w("ledger.standingLine",{bank:ue(b.standing.bank),combine:ue(b.standing.combine),reeve:ue(b.standing.reeve),undertow:ue(b.standing.undertow)}))),E("div",{class:"bs"},T(w("ledger.have"),y,z,"bs-a"),T(w("ledger.owe"),P,O,"bs-l"),Hi(k.stats.map(v=>v.netWorth),300,130,{title:w("ledger.netWorthChart"),color:fo,fmt:Ue}))),b.lien>0&&s.append(E("div",{class:"banner "+(b.lienDue-k.t<48?"bad":"warn"),text:w("ledger.lienBanner",{amount:Ue(b.lien),due:mn(b.lienDue),left:b.lienDue>k.t?w("ledger.left",{span:Mi(b.lienDue-k.t)}):w("ledger.pastDue")})})),s.append(Et(w("ledger.bankLoans"),an([w("ledger.col.loan"),w("ledger.col.owedScrip"),w("ledger.col.ratePerWeek"),w("ledger.col.due")],b.loans.map(v=>[w("ledger.loanNo",{n:v.id}),Ue(v.principal),gt(v.rate,1),E("span",{class:k.t>v.due?"is-bad":"",text:mn(v.due)})]),{empty:w("ledger.none")})),Et(w("ledger.notes"),an([w("ledger.col.heldBy"),w("ledger.col.face"),w("ledger.col.due"),""],b.paper.map(v=>[Ls(_,v.holder),Ue(v.amount),E("span",{class:v.defaulted?"is-bad":"",text:v.defaulted?w("ledger.dishonoured"):mn(v.due)}),Ne(w("ledger.redeem"),()=>f(bf(_,v.id)),{cls:"sm",disabled:b.cash<v.amount})]),{empty:w("ledger.noPaper")})),Et(w("ledger.owedToYou"),an([w("ledger.col.by"),w("ledger.col.lent"),w("ledger.col.toComeBack"),w("ledger.col.due")],b.npcLoans.map(v=>[k.agents[v.agent]?.name??"—",Ue(v.amount),Ue(v.owed),mn(v.due)]),{empty:w("ledger.nobodyOwes")})),Et(w("ledger.shares"),an([w("ledger.col.house"),w("ledger.col.youHold"),w("ledger.col.worth"),w("ledger.col.itsProfit"),w("ledger.col.yourCut")],Object.entries(b.shares).map(([v,L])=>{const C=_.firm(v);return[C?co(C):v,gt(L/100,0),Ue(C?L*_.sharePrice(C):0),C?Ue(C.profitAvg):"—",C?Ue(Math.max(0,C.profitAvg)*.5*L/100):"—"]}),{empty:w("ledger.noShares")})),Et(w("ledger.deeds"),an([w("ledger.col.property"),w("ledger.col.sill"),w("ledger.col.value"),w("ledger.col.rentPerDay"),w("ledger.col.condition"),w("ledger.col.cover")],k.plots.filter(v=>v.owner==="player").map(v=>[E("span",{class:v.wet?"is-bad":"",text:Zt(v.name)+(v.wet?w("ledger.flooded"):"")}),Ht(v.elev),Ue(_.plotValue(v)),ue(v.rent,1),gt(v.condition,0),v.insured?w("ledger.perDay",{amount:ue(_.premium(v),1)}):"—"]),{empty:w("ledger.noDeeds")})))},x=()=>{const _=i.sim,k=_.s,b=_.mods,y=k.weather,P=Qi(k.t),z=i.player(),O=Math.max(520,Math.min(980,s.clientWidth-8)),T=Or(k.t,b,24),B=k.plots.filter(C=>C.elev<T).sort((C,F)=>C.elev-F.elev),v=[];let L=nn(k.t,b)<Ci-.1?k.t:null;for(let C=k.t;C<=k.t+48;C+=.1){const F=nn(C,b)<Ci-.1;F&&L===null&&(L=C),!F&&L!==null&&(v.push(`${L<=k.t+.05?Rt("almanac.now"):mn(L)} → ${To(C)}`),L=null)}L!==null&&v.push(`${mn(L)} → ${Rt("almanac.beyond")}`),s.append(E("div",{class:"statrow"},Pe(Rt("almanac.seaNow"),Ht(_.level())),Pe(Rt("almanac.longMoon"),`${Rt(P>.8?"moon.springs":P<.2?"moon.neaps":Qi(k.t+6)>P?"moon.making":"moon.takingOff")} · ${gt(P,0)}`),Pe(Rt("almanac.weather"),Rt(y.storm>.3?"weather.storm":y.rain>.3?"weather.rain":y.fog>.5?"weather.mist":"weather.fair"),y.storm>.3?"bad":void 0),Pe(Rt("almanac.surge"),Ht(b.surge),b.surge>.3?"bad":void 0),Pe(Rt("almanac.wind"),gt(y.wind,0)),Pe(Rt("almanac.gates"),Rt(b.weirGain>=1?"almanac.gatesBank":"almanac.gatesOpened")+` · ×${ue(b.weirGain,2)}`)),Et(Rt("almanac.coming"),M1(_,O,250,{hours:72,ground:z.ground})),E("div",{class:"cols"},Et(Rt("almanac.highLow"),an(["",Rt("almanac.col.when"),Rt("almanac.col.height")],Lo(k.t,b,8).map(C=>[Rt(C.high?"almanac.highWater":"almanac.lowWater"),`${mn(C.t)} (${Mi(C.t-k.t)})`,Ht(C.level)]))),E("div",null,Et(Rt("almanac.causeway"),v.length?E("ul",{class:"plain num"},v.slice(0,5).map(C=>E("li",{text:C}))):E("p",{class:"is-bad",text:Rt("almanac.underTwoDays")})),Et(Rt("almanac.overSill",{peak:Ht(T)}),B.length?E("ul",{class:"plain"},B.map(C=>E("li",{class:C.owner==="player"?"is-bad":""},Zt(C.name),E("span",{class:"num muted",text:Rt("almanac.sillBy",{sill:Ht(C.elev),by:Rt("units.metres",{n:ue(T-C.elev,1)})})})))):E("p",{class:"muted",text:Rt("almanac.allDry")})))),E("p",{class:"muted fine",text:Rt("almanac.forecastNote")}))},p=()=>{const _=i.sim,k=_.s,b=Object.keys(k.markets),y=Nt.map(O=>{const T=b.map(F=>_.trades(F,O)?_.price(F,O):NaN),B=T.filter(F=>Number.isFinite(F)),v=Math.min(...B),L=Math.max(...B),C=T.map(F=>Number.isFinite(F)?E("span",{class:B.length>1&&L>v*1.05?F===v?"is-good tag":F===L?"is-bad tag":"":"",text:ue(F,1)}):E("span",{class:"muted",text:"·"}));return[E("span",{title:Bl(O)},E("strong",{text:Ai(O)})),...C,B.length>1?gt(L/v-1,0):"—",ue(k.player.inv[O])]}),P=k.stats,z=_.unemployed().length/Math.max(1,k.agents.length);s.append(E("div",{class:"statrow"},Pe(w("markets.costOfLiving"),ue(_.cpi(),2)+"×",_.cpi()>1.5?"bad":void 0),Pe(w("markets.money"),Ue(_.moneySupply())),Pe(w("markets.tithe"),gt(k.gov.tithe,1)),Pe(w("markets.chest"),Ue(k.gov.cash),k.gov.cash<60?"bad":void 0),Pe(w("markets.outOfWork"),gt(z,0),z>.15?"bad":void 0),Pe(w("markets.causeway"),w(_.causewayOpen()?"markets.open":"markets.underWater"),_.causewayOpen()?"good":"bad")),Et(w("markets.midPrices"),an([w("markets.col.good"),...b.map(O=>Zt(k.markets[O].name)),w("markets.col.gap"),w("markets.col.youHold")],y,{cls:"matrix"}),E("p",{class:"muted fine",text:w("markets.legend")})),Et(w("markets.dayByDay"),E("div",{class:"charts"},Hi(P.map(O=>O.cpi),230,110,{title:w("markets.costOfLiving"),color:Mo}),Hi(P.map(O=>O.scripRate),230,110,{title:w("markets.scripRate"),color:fo}),Hi(P.map(O=>O.unemployment*100),230,110,{title:w("markets.outOfWorkPct"),color:So,fmt:O=>ue(O),zero:!0}),Hi(P.map(O=>O.gini),230,110,{title:w("markets.gini"),color:Mo}),Hi(P.map(O=>O.rate*100),230,110,{title:w("markets.bankRate"),color:So,fmt:O=>ue(O,1)}),Hi(P.map(O=>O.paperRate),230,110,{title:w("markets.yourName"),color:fo}))))},m=_=>{const k=i.sim,b=k.s.player,y=b.shares[_.id]??0,P=k.sharePrice(_),z=Math.max(_.shares.public??0,_.shares.bank??0),O=k.tideFactor(_),T=Object.entries(_.shares).filter(([,F])=>F>0).sort((F,W)=>W[1]-F[1]),B=_.out?Ai(_.out):w(_.id==="carriers"?"houses.makes.carriers":_.id==="tavern"?"houses.makes.tavern":_.id==="bank"?"houses.makes.bank":_.id==="reeve"?"houses.makes.reeve":"houses.makes.undertow"),v=["houses.lean","","houses.generous"][_.wagePolicy],L=E("article",{class:"house"+(_.alive?"":" dead")},E("header",null,E("h4",{text:co(_)}),_.alive?y>50?E("span",{class:"tag is-good",text:w("houses.yours")}):null:E("span",{class:"tag is-bad",text:w("houses.bankrupt")})),E("p",{class:"muted",text:Cy(_)}),E("div",{class:"statrow tight"},Pe(w("houses.makesLabel"),B),Pe(w("houses.hands"),`${ue(_.workers.length)}/${ue(_.maxWorkers)}`),Pe(w("houses.wage"),ue(_.wage,1)+(v?"  "+w(v):"")),Pe(w("houses.profit"),Ue(_.profitAvg),_.profitAvg<0?"bad":"good"),Pe(w("houses.coin"),Ue(_.cash)),Pe(w("houses.owesBank"),Ue(_.loan),_.loan>300?"bad":void 0),_.tide!=="none"?Pe(w(_.tide==="ebb"?"houses.worksEbb":"houses.worksFlood"),gt(O,0),O<.1?"bad":O>.8?"good":void 0):null),T.length?E("div",{class:"owners"},T.map(([F,W])=>E("span",{class:"own"+(F==="player"?" me":""),style:`flex:${W}`,title:`${Ls(k,F)} — ${gt(W/100,0)}`},E("em",{text:`${Ls(k,F)} ${gt(W/100,0)}`})))):null),C=E("div",{class:"line wrap"});return _.alive?T.length&&(C.append(E("span",{class:"num muted",text:`${gt(.01,0)} = ${ue(P,1)}`}),Ne(w("houses.buy",{pct:gt(.05,0)}),()=>f(uu(k,_.id,5)),{cls:"sm",disabled:z<5||b.cash<P*5*1.04}),Ne(w("houses.buy",{pct:gt(.01,0)}),()=>f(uu(k,_.id,1)),{cls:"sm",disabled:z<1||b.cash<P*1.04}),Ne(w("houses.sell",{pct:gt(.05,0)}),()=>f(du(k,_.id,5)),{cls:"sm alt",disabled:y<5}),Ne(w("houses.sell",{pct:gt(.01,0)}),()=>f(du(k,_.id,1)),{cls:"sm alt",disabled:y<1})),y>50&&C.append(E("span",{class:"seg"},["houses.policyLean","houses.policyFair","houses.policyGenerous"].map((F,W)=>E("button",{type:"button",class:"seg-b"+(_.wagePolicy===W?" on":""),text:w(F),onclick:()=>{Vt("ui_tab"),_.wagePolicy!==W&&f(fw(k,_.id,W))}}))))):C.append(Ne(w("houses.reopen",{amount:Ue(240*k.s.priceLevel)}),()=>f(pw(k,_.id)),{cls:"primary",disabled:_.id==="bank"||_.id==="reeve"})),L.append(C),L},A=()=>{s.append(E("p",{class:"muted",text:w("houses.intro")}),E("div",{class:"houses"},i.sim.s.firms.map(m)))},S=()=>{const _=i.sim,k=_.s,b=k.agents.filter(y=>y.met).sort((y,P)=>P.opinion-y.opinion);if(!b.length){s.append(E("p",{class:"muted",text:w("people.nobody")}));return}s.append(E("p",{class:"muted",text:w("people.known",{met:b.length,count:k.agents.length})}),E("div",{class:"people"},b.map(y=>{const P=_.firm(y.firm),z=k.player.npcLoans.find(O=>O.agent===y.id);return E("article",{class:"person"},E("header",null,E("h4",{text:y.name}),y.oldNote?E("span",{class:"tag is-bad",title:w("people.oldNoteTitle"),text:w("people.oldNote",{amount:ue(y.oldNote)})}):null,z?E("span",{class:"tag",text:w("people.owesYou",{amount:Ue(z.owed)})}):null),E("p",{class:"muted",text:w("people.line",{role:Po(y.role),house:P?co(P):w("people.outOfWorkLower"),trait:w(`traits.${y.trait}`),goal:mf(xc,y.goal)})}),E("div",{class:"pmeters"},E("span",{class:"cap",text:w("people.thinksOfYou")}),Eo(y.opinion/100,{centred:!0}),E("span",{class:"num",text:ue(Math.round(y.opinion))}),E("span",{class:"cap",text:w("people.gettingBy")}),Eo(y.wellbeing,{tone:y.wellbeing<.5?"is-bad":"is-good"}),E("span",{class:"num",text:gt(y.wellbeing,0)})),y.mem.length?E("ul",{class:"mem"},[...y.mem].reverse().slice(0,4).map(O=>E("li",{class:O.v<0?"is-bad":"is-good"},E("span",{class:"num",text:w("people.dayShort",{day:Math.floor(O.t/24)+1})})," "+w("people.remembers",{what:Dy(O.kind)})))):E("p",{class:"muted fine",text:w("people.noMemory")}))})))},M=()=>{const _=i.missions(),k=i.pages(),b={active:0,done:1,failed:2},y=k.filter(z=>z.found);u&&!y.some(z=>z.id===u)&&(u=null);const P=y.find(z=>z.id===u)??y[y.length-1];s.append(E("div",{class:"cols"},Et(w("journal.inHand"),_.length?E("div",{class:"missions"},[..._].sort((z,O)=>b[z.state]-b[O.state]||Number(O.main)-Number(z.main)).map(z=>E("article",{class:`ms ms-${z.state}`+(z.main?" ms-main":"")},E("header",null,E("h4",{text:z.title}),E("span",{class:"tag "+(z.state==="failed"?"is-bad":z.state==="done"?"is-good":""),text:z.state==="active"?w(z.main?"journal.theLedger":"journal.aFavour"):w(`journal.state_${z.state}`)})),E("p",{text:z.summary}),E("ul",{class:"objs"},z.objectives.map(O=>E("li",{class:O.done?"done":""},E("i"),O.text)))))):E("p",{class:"muted",text:w("journal.nothing")})),Et(w("journal.pages",{found:y.length,count:k.length}),y.length?E("div",{class:"pagelist"},y.map(z=>E("button",{type:"button",class:"pg"+(P?.id===z.id?" on":""),text:z.title,onclick:()=>{Vt("page"),u=z.id,I()}}))):null,P?E("article",{class:"leaf"},E("h4",{text:P.title}),E("p",{class:"muted fine",text:P.where}),...P.text.split(/\n+/).map(z=>E("p",{text:z}))):E("p",{class:"muted",text:w("journal.pagesHint")}))))},N=()=>{const _=i.sim,k=_.s.player,b=i.player();let y=0;const P=Nt.filter(O=>k.inv[O]>0).map(O=>{const T=k.inv[O]*_.bid("exchange",O);return y+=T,[E("span",null,E("strong",{text:Ai(O)}),E("span",{class:"muted",text:" — "+Bl(O)})),ue(k.inv[O]),ue(_.bid("exchange",O),1),Ue(T)]});s.append(E("div",{class:"statrow"},Pe(w("satchel.carrying"),`${ue(_.invCount())} / ${ue(k.cap)}`,_.invCount()>=k.cap?"warn":void 0),Pe(w("satchel.worth"),Ue(y)),Pe(w("hud.coin"),Ue(k.cash)),Pe(w("hud.scrip"),Ue(k.scrip)),Pe(w("satchel.gleanLeft"),ue(b.gleanLeft)),Pe(w("satchel.harvested"),ue(k.harvested))),Et(w("satchel.inSatchel"),an([w("markets.col.good"),w("satchel.col.count"),w("satchel.col.exchangePays"),w("satchel.col.worth")],P,{empty:w("satchel.empty")})));const z=Object.entries(k.store);z.length&&s.append(Et(w("satchel.lofts"),an([w("satchel.col.loft"),w("satchel.col.holding"),w("satchel.col.sill"),w("satchel.col.state")],z.map(([O,T])=>{const B=_.plot(O),v=Nt.filter(L=>T[L]>0).map(L=>Ki(L,T[L])).join(", ")||w("satchel.loftEmpty");return[B?Zt(B.name):O,v,B?Ht(B.elev):"—",E("span",{class:B?.wet?"is-bad":"",text:w(B?.wet?"satchel.spoiling":"satchel.dry")})]}),{numericFrom:2})))},I=()=>{if(!c)return;const _=i.sim;o.textContent=w("book.stamp",{day:_.day,clock:To(_.s.t),sea:Ht(_.level())}),Ln(n);for(const[b,y]of A1){const P=w(`book.tabs.${b}`);n.append(E("button",{type:"button",role:"tab",class:"book-tab"+(h===b?" on":""),"aria-selected":String(h===b),onclick:()=>{h!==b&&(h=b,Vt("ui_tab"),s.scrollTop=0,I())}},P,y?E("kbd",{class:"key",text:y}):null))}const k=s.scrollTop;Ln(s),s.dataset.tab=h;try{h==="ledger"?g():h==="almanac"?x():h==="markets"?p():h==="houses"?A():h==="people"?S():h==="journal"?M():h==="satchel"?N():(s.append(l.el),l.refresh())}catch(b){s.append(E("p",{class:"is-bad",text:w("ui.unreadable")})),console.error(b)}s.scrollTop=k};return i.events.on("simReplaced",()=>d()),hi(()=>I()),i.events.on("missions",()=>{c&&h==="journal"&&I()}),{get open(){return c},toggle(_){if(c&&(!_||_===h)){d();return}_&&(h=_);const k=c;c=!0,a.classList.add("on"),s.scrollTop=0,I(),Vt(k?"ui_tab":"ui_open"),k||t()},close:d}}const C1=i=>w(`ctx.short.${i}`),rn=(i,e)=>w(i,e);function P1(i,e,t){const n=E("h2"),s=E("p",{class:"ctx-sub muted"}),o=E("div",{class:"ctx-body"}),r=E("div",{class:"sheet ctx-sheet",role:"dialog","aria-modal":"true"},E("header",{class:"sheet-head"},E("div",null,n,s),At(Ne("",()=>g(),{cls:"ghost",quiet:!0}),"common:actions.close")),o),a=E("div",{class:"overlay ctx"},r);a.addEventListener("mousedown",_=>{_.target===a&&g()}),e.append(a);let l=null,c="coin",h=50,u=5,d=50,f=6;const g=()=>{l&&(l=null,a.classList.remove("on"),Vt("ui_close"),t())},x=_=>{i.report(_),I()},p=_=>{const k=i.sim,b=k.s,y=b.markets[_],P=b.player;n.textContent=Zt(y.name),s.textContent=y.tithed?w("ctx.market.tithed",{tithe:gt(b.gov.tithe,1),turn:gt(y.spread,0)}):w("ctx.market.untithed",{turn:gt(y.spread,0)});const z=[["coin",w("ctx.tender.coin"),w("ctx.tender.coinNote",{amount:Ue(P.cash)})],["scrip",w("ctx.tender.scrip"),`${Ue(P.scrip)} @ ${ue(b.bank.scripRate,2)}`],["paper",w("ctx.tender.paper"),w("ctx.tender.paperNote",{rate:ue(k.paperRate(),2),limit:Ue(k.paperLimit())})]],O=E("div",{class:"seg tender",role:"group","aria-label":w("ctx.market.payWith")},z.map(([F,W,ie])=>E("button",{type:"button",class:"seg-b"+(c===F?" on":""),onclick:()=>{Vt("ui_tab"),c=F,I()}},E("strong",{text:W}),E("span",{class:"num",text:ie})))),T=Object.keys(b.markets).filter(F=>F!==_),B=[];for(const F of Nt){if(!k.trades(_,F))continue;const W=k.price(_,F),ie=y.stock[F]/y.target[F],le=E("span",{class:"else"},T.filter(oe=>k.trades(oe,F)).map(oe=>{const re=k.price(oe,F),be=re>W*1.1?"is-good":re<W*.9?"is-bad":"";return E("span",{class:"else-i "+be,title:`${Zt(b.markets[oe].name)}: ${ue(re,1)}`},E("em",{text:C1(oe)})," ",ue(re,1))})),_e=lu(k,_,F,1,c),Y=P.cap-k.invCount(),ee=y.stock[F]>=1&&Y>0;B.push([E("span",{class:"good",title:Bl(F)},E("strong",{text:Ai(F)}),E("span",{class:"muted",text:" / "+Ay(F)})),E("span",{class:"stockcell",title:w("ctx.market.stockTitle",{stock:ue(y.stock[F]),usual:ue(y.target[F])})},Eo(Math.min(1,ie/2),{tone:ie<.5?"is-bad":ie>1.4?"is-good":""}),E("span",{class:"num",text:ue(y.stock[F])})),b1(y.hist[F]??[]),ue(k.bid(_,F),1),ue(k.ask(_,F),1),le,ue(P.inv[F]),E("span",{class:"acts"},Ne(w("ctx.market.buy"),()=>x(Ra(k,_,F,1,c)),{cls:"sm",disabled:!ee,title:w("ctx.market.quote",{n:1,price:ue(_e,1),tender:w(`ctx.tender.${c}Short`)})}),Ne(ue(5),()=>x(Ra(k,_,F,5,c)),{cls:"sm",disabled:!ee,title:w("ctx.market.quote",{n:5,price:ue(lu(k,_,F,5,c),1),tender:w(`ctx.tender.${c}Short`)})}),Ne(w("ctx.market.max"),()=>x(Ra(k,_,F,99,c)),{cls:"sm",disabled:!ee}),E("i",{class:"gap"}),Ne(w("ctx.market.sell"),()=>x(Ca(k,_,F,1)),{cls:"sm alt",disabled:P.inv[F]<1}),Ne(ue(5),()=>x(Ca(k,_,F,5)),{cls:"sm alt",disabled:P.inv[F]<1}),Ne(w("ctx.market.all"),()=>x(Ca(k,_,F,P.inv[F])),{cls:"sm alt",disabled:P.inv[F]<1}))])}const v=k.level(),L=k.causewayOpen(),C=Wl(b.t,Ci-.1,k.mods);o.append(E("div",{class:"statrow"},Pe(w("ctx.market.satchel"),`${ue(k.invCount())} / ${ue(P.cap)}`,k.invCount()>=P.cap?"warn":void 0),Pe(w("ctx.market.dealerCoin"),Ue(y.cash),y.cash<80?"bad":void 0),Pe(w("ctx.market.sea"),Ht(v)),Pe(w("markets.causeway"),L?w("ctx.market.cwOpen",{span:Mi(C)}):w("ctx.market.cwUnder",{span:Mi(C)}),L?"good":"bad")),E("div",{class:"tender-row"},E("span",{class:"cap",text:w("ctx.market.payWith")}),O),an([w("markets.col.good"),w("ctx.market.col.onBoards"),w("ctx.market.col.trend"),w("ctx.market.col.theyPay"),w("ctx.market.col.theyAsk"),w("ctx.market.col.elsewhere"),w("markets.col.youHold"),""],B,{cls:"market",numericFrom:3,empty:w("ctx.market.nothing")}),E("p",{class:"muted fine",text:w("ctx.market.note")}))},m=(_,k,b,y)=>{const P=Math.max(1,Math.floor(b)),z=Math.min(k,P),O=E("span",{class:"num set-v",text:Ue(z)});return E("label",{class:"set-row"},E("span",{class:"set-l",text:_}),E("input",{type:"range",min:0,max:P,step:P>200?10:5,value:String(z),disabled:b<1,oninput:T=>{const B=Number(T.target.value);O.textContent=Ue(B),y(B)}}),O)},A=()=>{const _=i.sim,k=_.s,b=k.bank,y=k.player;n.textContent=w("places.bank"),s.textContent=w("ctx.bank.sub"),b.failed?o.append(E("div",{class:"banner bad",text:w("ctx.bank.failed")})):b.run&&o.append(E("div",{class:"banner warn",text:w("ctx.bank.run")}));const P=_.reserveRatio();if(o.append(E("div",{class:"statrow"},Pe(w("ctx.bank.scripPasses"),ue(b.scripRate,2),b.scripRate<.7?"bad":b.scripRate>.95?"good":void 0),Pe(w("ctx.bank.reserves"),gt(P,0),P<.15?"bad":void 0),Pe(w("ctx.bank.confidence"),gt(b.confidence,0),b.confidence<.45?"bad":void 0),Pe(w("ctx.bank.lendingRate"),w("ctx.bank.perWeek",{rate:gt(b.rate,1)})),Pe(w("ctx.bank.yourCoin"),Ue(y.cash)),Pe(w("ctx.bank.yourScrip"),Ue(y.scrip)),Pe(w("ctx.bank.onDeposit"),Ue(y.deposit)))),y.lien>0){const L=y.lienDue-k.t;o.append(Et(w("ctx.bank.lienTitle"),E("div",{class:"line"},E("span",null,w("ctx.bank.owedInCoin")+" ",E("strong",{class:"num",text:Ue(y.lien)}),` · ${w("ctx.bank.due",{when:mn(y.lienDue)})} `,E("span",{class:L<24?"is-bad":"muted",text:`(${L>0?w("ledger.left",{span:Mi(L)}):w("ledger.pastDue")})`})),Ne(w("ctx.bank.payLien"),()=>x(dw(_)),{cls:"primary",disabled:y.cash<y.lien}))))}const z=_.creditLimit();h=Math.min(h,Math.floor(z));const O=_f(_),T=E("div",{class:"seg"},[3,5,7].map(L=>E("button",{type:"button",class:"seg-b"+(u===L?" on":""),text:w("ctx.bank.days",{count:L}),onclick:()=>{Vt("ui_tab"),u=L,I()}}))),B=E("span",{class:"num muted"}),v=()=>{B.textContent=h>=5?w("ctx.bank.toRepay",{amount:Ue(h*Math.pow(1+O/7,u))}):""};v(),o.append(Et(w("ctx.bank.borrow"),E("p",{class:"muted",text:w("ctx.bank.advance",{limit:Ue(z),rate:gt(O,1)})}),m(w("ctx.bank.amount"),h,z,L=>{h=L,v()}),E("div",{class:"line"},T,B,Ne(w("ctx.bank.takeLoan"),()=>x(cw(_,h,u)),{cls:"primary",disabled:z<5||b.run||b.failed})))),o.append(Et(w("ctx.bank.owe"),an([w("ledger.col.loan"),w("ledger.col.owedScrip"),w("ctx.bank.inMarks"),w("ledger.col.ratePerWeek"),w("ledger.col.due"),""],y.loans.map(L=>[w("ledger.loanNo",{n:L.id}),Ue(L.principal),Ue(L.principal*b.scripRate),gt(L.rate,1),E("span",{class:k.t>L.due?"is-bad":"",text:mn(L.due)}),E("span",{class:"acts"},Ne(w("ctx.bank.repaySome",{amount:ue(20)}),()=>x(cu(_,L.id,20)),{cls:"sm",disabled:y.scrip<1}),Ne(w("ctx.bank.repayAll"),()=>x(cu(_,L.id,L.principal)),{cls:"sm",disabled:y.scrip<1}))]),{empty:w("ctx.bank.oweNothing")}))),d=Math.max(5,d),o.append(Et(w("ctx.bank.window"),m(w("ctx.bank.amount"),d,Math.max(y.cash,y.deposit,y.scrip,10),L=>{d=L}),E("div",{class:"line wrap"},Ne(w("ctx.bank.deposit"),()=>x(hw(_,d)),{disabled:y.cash<1||b.failed,title:w("ctx.bank.depositTitle",{rate:gt(b.rate*.35,1)})}),Ne(w("ctx.bank.withdraw"),()=>x(uw(_,d)),{disabled:y.deposit<1}),E("i",{class:"gap"}),Ne(w("ctx.bank.coinToScrip"),()=>x(hu(_,!1,d)),{disabled:y.cash<1,title:w("ctx.bank.coinToScripTitle",{amount:ue(.99/b.scripRate,2)})}),Ne(w("ctx.bank.scripToCoin"),()=>x(hu(_,!0,d)),{disabled:y.scrip<1,title:w("ctx.bank.scripToCoinTitle",{amount:ue(.99*b.scripRate,2)})})),E("p",{class:"muted fine",text:w("ctx.bank.drainNote")}))),o.append(Et(w("ledger.notes"),an([w("ledger.col.heldBy"),w("ledger.col.face"),w("ledger.col.due"),""],y.paper.map(L=>[Ls(_,L.holder),Ue(L.amount),E("span",{class:L.defaulted?"is-bad":"",text:L.defaulted?w("ctx.bank.dishonouredGrowing"):mn(L.due)}),Ne(w("ctx.bank.redeemNow"),()=>x(bf(_,L.id)),{cls:"sm",disabled:y.cash<L.amount})]),{empty:w("ledger.noPaper")}),E("p",{class:"muted fine",text:w("ctx.bank.nameNote",{rate:ue(_.paperRate(),2)})})))},S=_=>{const k=i.sim,b=k.s,y=k.plot(_),P=b.player;if(!y){n.textContent=w("ctx.plot.post"),s.textContent="",o.append(E("p",{class:"muted",text:w("ctx.plot.bare")}));return}n.textContent=Zt(y.name);const z=y.owner==="player";s.textContent=w("ctx.plot.sub",{kind:w(`ctx.plot.kind.${y.kind}`),owner:Ls(k,y.owner)});const O=k.mods,T=wf(b.t,y.elev,O,72),B=Wl(b.t,y.elev,O),v=Or(b.t,O,24),L=k.plotValue(y),C=b.agents.filter(le=>le.home===y.id),F=b.firms.find(le=>le.site===y.site);o.append(E("div",{class:"statrow"},Pe(w("ctx.plot.sill"),Ht(y.elev)),Pe(w("almanac.seaNow"),Ht(k.level())),Pe(w("ctx.plot.peak"),Ht(v),v>y.elev?"bad":v>y.elev-.5?"warn":"good"),Pe(w("ctx.plot.dry"),gt(T,0),T<.9?"warn":void 0),Pe(w(y.wet?"ctx.plot.waterLeaves":"ctx.plot.nextFlood"),Number.isFinite(B)?Mi(B):w("ctx.plot.notThisMoon"),y.wet?"bad":void 0)),E("div",{class:"statrow"},Pe(w("ledger.col.condition"),gt(y.condition,0),y.condition<.5?"bad":y.condition<.8?"warn":"good"),Pe(w("ledger.col.value"),Ue(L)),Pe(w("ledger.col.rentPerDay"),y.rent>0?ue(y.rent,1):"—"),Pe(w("ctx.plot.timesFlooded"),ue(y.floodCount)),Pe(w("ctx.plot.cover"),w(y.insured?"ctx.plot.coverWritten":"ctx.plot.coverNone"),y.insured?"good":void 0))),y.wet&&o.append(E("div",{class:"banner bad",text:w("ctx.plot.wetBanner")})),o.append(Et(w(y.kind==="home"?"ctx.plot.livesHere":"ctx.plot.worksHere"),C.length||F?E("ul",{class:"plain"},F?E("li",null,E("strong",{text:co(F)})," — "+(F.alive?w("ctx.plot.hands",{count:F.workers.length}):w("houses.bankrupt"))):null,C.map(le=>E("li",null,le.met?le.name:w("ctx.plot.notMet"),E("span",{class:"muted",text:le.met?` — ${Po(le.role)}${le.arrears>1?w("ctx.plot.behindRent"):""}`:""})))):E("p",{class:"muted",text:w("ctx.plot.nobody")})));const W=E("div",{class:"line wrap"});if(z){const le=k.repairCost(y);W.append(Ne(y.condition>.97?w("ctx.plot.sound"):w("ctx.plot.repair",{timber:ue(le.timber),marks:ue(le.marks)}),()=>x(vw(k,_)),{disabled:y.condition>.97||y.wet}),Ne(y.insured?w("ctx.plot.cancelCover"):w("ctx.plot.writeCover",{amount:ue(k.premium(y),1)}),()=>x(xw(k,_,!y.insured)),{title:w("ctx.plot.coverTitle")}),Ne(w("ctx.plot.sellBank",{amount:Ue(L*.9)}),()=>x(gw(k,_)),{cls:"danger"})),y.kind!=="store"&&W.append(E("span",{class:"rentctl"},E("span",{class:"cap",text:w("ctx.plot.rent")}),Ne("−",()=>x(fu(k,_,y.rent-.5)),{cls:"sm",disabled:y.rent<=0}),E("span",{class:"num",text:ue(y.rent,1)}),Ne("+",()=>x(fu(k,_,y.rent+.5)),{cls:"sm",disabled:y.rent>=12})))}else{const le=yc(k,_);W.append(E("span",null,w("ctx.plot.asking")+" ",E("strong",{class:"num",text:Ue(le)})," "+w("ctx.plot.marksInCoin")),Ne(w("ctx.plot.buyDeed"),()=>x(mw(k,_)),{cls:"primary",disabled:P.cash<le}))}o.append(Et(w("ctx.plot.deed"),W,z&&y.id==="vask"&&P.lien>0?E("p",{class:"is-bad fine",text:w("ctx.plot.lienNote",{amount:Ue(P.lien),due:mn(P.lienDue)})}):null));const ie=P.store[_];if(z&&ie){const le=Nt.reduce((Y,ee)=>Y+ie[ee],0),_e=Nt.filter(Y=>ie[Y]>0||P.inv[Y]>0).map(Y=>[Ai(Y),ue(P.inv[Y]),ue(ie[Y]),E("span",{class:"acts"},Ne(w("ctx.loft.store1"),()=>x(fr(k,_,Y,1)),{cls:"sm",disabled:P.inv[Y]<1}),Ne(w("ctx.loft.storeAll"),()=>x(fr(k,_,Y,P.inv[Y])),{cls:"sm",disabled:P.inv[Y]<1}),E("i",{class:"gap"}),Ne(w("ctx.loft.take1"),()=>x(fr(k,_,Y,-1)),{cls:"sm alt",disabled:ie[Y]<1}),Ne(w("ctx.loft.takeAll"),()=>x(fr(k,_,Y,-ie[Y])),{cls:"sm alt",disabled:ie[Y]<1}))]);o.append(Et(w("ctx.loft.title",{used:ue(le),cap:ue(y.storage)}),an([w("markets.col.good"),w("ctx.market.satchel"),w("ctx.loft.inLoft"),""],_e,{empty:w("ctx.loft.empty")}),E("p",{class:"muted fine",text:w("ctx.loft.note")})))}},M=(_,k)=>{const b=i.sim,y=b.s;n.textContent=rn("ctx.rest.title"),s.textContent=Nr(_,_)+(k>0?" · "+rn("ctx.rest.bedCost",{amount:Ue(k)}):"");const P=E("div",{class:"statrow"}),z=()=>{Ln(P);const T=y.t+f,B=b.mods,v=nn(T,B),L=Ri(T,B);P.append(Pe(rn("ctx.rest.wake"),mn(T)),Pe(rn("ctx.rest.seaThen"),`${Ht(v)} ${Math.abs(L)<.25?rn("ctx.rest.slack"):L>0?"▲":"▼"}`),Pe(rn("markets.causeway"),rn(v<Ci-.1?"markets.open":"markets.underWater"),v<Ci-.1?"good":"bad"),Pe(rn("ctx.rest.light"),rn(T%24>=6&&T%24<19?"ctx.rest.day":"ctx.rest.dark")))};z();const O=E("span",{class:"num set-v",text:rn("ctx.rest.hoursShort",{h:f})});o.append(E("p",{text:rn("ctx.rest.intro")}),E("label",{class:"set-row"},E("span",{class:"set-l",text:rn("ctx.rest.hours")}),E("input",{type:"range",min:1,max:12,step:1,value:String(f),oninput:T=>{f=Number(T.target.value),O.textContent=rn("ctx.rest.hoursShort",{h:f}),z()}}),O),P,E("div",{class:"line"},Ne(rn("ctx.rest.sleep"),()=>{const T=i.rest(f);i.report(T),T.ok?g():I()},{cls:"primary",disabled:y.player.cash<k})))},N=()=>{const _=i.sim,k=_.s,b=k.player;n.textContent=w("ctx.notices.title"),s.textContent=w("ctx.notices.sub");const y=k.contracts.map(P=>{const z=k.agents[P.agent],O=P.deadline-k.t,T=b.inv[P.good]>=P.qty;return[E("span",null,E("strong",{text:`${ue(P.qty)} × ${Ai(P.good)}`}),E("span",{class:"muted",text:" "+w("ctx.notices.for",{who:z?.name??w("ctx.notices.someone")})})),Nr(P.site,pn[P.site]?.label??P.site),E("span",{class:O<6?"is-bad":"",text:`${mn(P.deadline)} (${Mi(O)})`}),Ue(P.pay),P.taken?Ne(T?w("ctx.notices.handOver"):w("ctx.notices.need",{n:ue(P.qty)}),()=>x(Mf(_,P.id)),{cls:"sm primary",disabled:!T}):Ne(w("ctx.notices.take"),()=>{P.taken=!0;const B=pn[P.site]?.label??P.site;x({ok:!0,msg:`Taken: ${P.qty} ${P.good} to ${B}.`,key:"jobTaken",params:{good:P.good,qty:P.qty,place:B}})},{cls:"sm"})]});o.append(Et(w("ctx.notices.work"),an([w("ctx.notices.col.wanted"),w("ctx.notices.col.deliverTo"),w("ctx.notices.col.by"),w("ctx.notices.col.pays"),""],y,{numericFrom:3,empty:w("ctx.notices.noWork")}),E("p",{class:"muted fine",text:w("ctx.notices.missed")})),Et(w("ctx.notices.heard"),k.news.length?E("ul",{class:"news"},[...k.news].reverse().slice(0,24).map(P=>E("li",{class:"n-"+P.kind},E("span",{class:"num muted",text:`${w("people.dayShort",{day:Math.floor(P.t/24)+1})} ${To(P.t)}`}),E("span",{text:Ur(P.text)})))):E("p",{class:"muted",text:w("ctx.notices.quiet")})))},I=()=>{if(!l)return;const _=o.scrollTop;Ln(o);try{l.kind==="market"?p(l.market):l.kind==="bank"?A():l.kind==="plot"?S(l.plot):l.kind==="rest"?M(l.where,l.cost):N()}catch(k){o.append(E("p",{class:"is-bad",text:w("ui.unreadableLedger")})),console.error(k)}o.scrollTop=_};return i.events.on("context",({panel:_})=>{if(!_){g();return}const k=!!l;l=_,a.classList.add("on"),a.dataset.kind=_.kind,o.scrollTop=0,I(),Vt("ui_open"),k||t()}),i.events.on("simReplaced",()=>g()),hi(()=>I()),{get open(){return!!l},close:g}}function L1(i,e,t){const n=E("div",{class:"dl-name"}),s=E("div",{class:"dl-role"}),o=E("div",{class:"dl-mood"}),r=E("p",{class:"dl-text"}),a=E("div",{class:"dl-opts"}),l=E("div",{class:"dialogue"},E("div",{class:"dl-sheet sheet"},E("header",{class:"dl-head"},E("div",null,n,s),o),r,a));e.append(l);let c=null,h=0;const u=()=>{!h||!c||(window.clearInterval(h),h=0,r.textContent=c.text)},d=(f,g=!1)=>{if(n.textContent=f.speaker,s.textContent=f.role,Ln(o),f.agentId>=0){const x=i.sim.s.agents[f.agentId];if(x){const p=i.sim.firm(x.firm);o.append(E("span",{class:"dl-m"},E("span",{class:"cap",text:w("people.thinksOfYou")}),Eo(x.opinion/100,{centred:!0,title:w("people.opinionOf",{value:ue(Math.round(x.opinion))})})),E("span",{class:"dl-m"},E("span",{class:"cap",text:w("people.gettingBy")}),Eo(x.wellbeing,{tone:x.wellbeing<.5?"is-bad":"is-good"})),E("span",{class:"dl-m cap",text:p?co(p):w("people.outOfWork")}))}}if(window.clearInterval(h),h=0,g||T1()||f.text.length<4)r.textContent=f.text;else{let x=0;r.textContent="",h=window.setInterval(()=>{x+=3,r.textContent=f.text.slice(0,x),x>=f.text.length&&u()},16)}Ln(a),f.options.forEach((x,p)=>{a.append(E("button",{class:"dl-opt",type:"button",disabled:x.disabled,onclick:()=>{Vt("ui_click"),i.choose(x.id)},onmouseenter:()=>Vt("ui_hover")},E("kbd",{class:"key",text:String(p+1)}),E("span",{class:"dl-o-l",text:x.label}),x.hint?E("span",{class:"dl-o-h num",text:x.hint}):null))}),f.options.length||a.append(E("button",{class:"dl-opt",type:"button",onclick:()=>i.closeDialogue()},E("kbd",{class:"key",text:"Esc"}),E("span",{class:"dl-o-l",text:w("dlg.common.leaveItThere")})))};return hi(()=>{c&&d(c,!0)}),i.events.on("dialogue",({view:f})=>{const g=!!c;c=f,l.classList.toggle("on",!!f),f?d(f):u(),g!==!!f&&(Vt(f?"paper":"ui_close"),t())}),l.addEventListener("click",f=>{f.target===r&&u()}),{get open(){return!!c},key(f){if(!c)return!1;if(f.key==="Escape")return i.closeDialogue(),!0;if(/^[1-9]$/.test(f.key)){if(h)return u(),!0;const g=c.options[Number(f.key)-1];return g&&!g.disabled&&(Vt("ui_click"),i.choose(g.id)),!0}return!1}}}const Sr=-5.5,zr=5.5,so=i=>`${ke((zr-i)/(zr-Sr)*100,0,100)}%`,Ba=i=>((i+180)%360+360)%360-180;function D1(i,e){const t=E("div",{class:"g-fill"}),n=E("div",{class:"g-now"},E("span",{class:"num"})),s=E("div",{class:"g-mark g-high"},E("i"),E("span",{class:"num"})),o=E("div",{class:"g-mark g-low"},E("i"),E("span",{class:"num"})),r=Tr(E("div",{class:"g-ground"},E("i")),"title","tidewrit:hud.groundTitle"),a=[],l=[];for(let G=-5;G<=5;G++)a.push(E("div",{class:"g-tick"+(G===0?" g-zero":""),style:`top:${so(G)}`})),G%2===0&&l.push(E("span",{class:"g-num num",style:`top:${so(G)}`,text:(G>0?"+":G<0?"−":"")+ue(Math.abs(G))}));const c=E("span",{class:"num g-level"}),h=E("span",{class:"g-trend"}),u=E("div",{class:"g-note"}),d=E("div",{class:"gauge-wrap plate"},E("div",{class:"g-head"},At(E("span",{class:"cap"}),"tidewrit:hud.sea"),c,h),E("div",{class:"gauge"},E("div",{class:"g-track"},t,...a),...l,s,o,n,r),u),f=E("div",{class:"ms-title"}),g=E("div",{class:"ms-obj"}),x=E("div",{class:"mission plate"},At(E("span",{class:"cap"}),"tidewrit:hud.ledger"),f,g),p=["n","ne","e","se","s","sw","w","nw"].map((G,J)=>({el:At(E("span",{class:"c-l"+(J%2?" c-minor":"")}),`tidewrit:hud.compass.${G}`),deg:J*45})),m=Tr(E("span",{class:"c-mark"}),"title","tidewrit:hud.markTitle"),A=E("div",{class:"c-strip"}),S=E("div",{class:"compass"},A,...p.map(G=>G.el),m,E("i",{class:"c-needle"})),M=E("span",{class:"k-day"}),N=E("span",{class:"k-clock num"}),I=E("i",{class:"k-moon"}),_=E("span",{class:"k-phase"}),k=E("span",{class:"k-wx"}),b=E("span",{class:"k-place"}),y=E("div",{class:"clockbox plate"},E("div",{class:"k-row"},M,N),E("div",{class:"k-row k-sub"},I,_,E("b",{text:"·"}),k),b),P=E("span",{class:"num"}),z=E("span",{class:"num"}),O=E("span",{class:"num sub"}),T=E("span",{class:"num"}),B=E("span",{class:"num"}),v=E("span",{class:"num sub"}),L=E("div",{class:"purse plate"},E("div",{class:"p-row p-main"},At(E("span",{class:"cap"}),"tidewrit:hud.coin"),P),E("div",{class:"p-row"},At(E("span",{class:"cap"}),"tidewrit:hud.scrip"),E("span",null,z," ",O)),E("div",{class:"p-row"},At(E("span",{class:"cap"}),"tidewrit:hud.yourName"),T),E("div",{class:"p-row"},At(E("span",{class:"cap"}),"tidewrit:hud.satchel"),E("span",null,B," ",v))),C=E("kbd",{class:"key"}),F=E("span"),W=E("div",{class:"prompt"},C,F),ie=E("i"),le=E("div",{class:"breath"},At(E("span",{class:"cap"}),"tidewrit:hud.breath"),E("span",{class:"meter"},ie)),_e=E("div",{class:"ticker"}),Y=E("div",{class:"toasts","aria-live":"polite"}),ee=E("div",{class:"keys-hint"},"Tab",At(E("span"),"tidewrit:hud.hintBook"),"M",At(E("span"),"tidewrit:hud.hintMap"),"J",At(E("span"),"tidewrit:hud.hintJournal"),"L",At(E("span"),"tidewrit:hud.hintLedger")),oe=E("div",{class:"hud"},E("div",{class:"hud-left"},d,x),S,y,L,E("div",{class:"hud-low"},le,W),_e,ee),re=E("div",{class:"cine-title"}),be=E("div",{class:"cine-cap"}),Re=E("i"),Ge=E("div",{class:"cine"},E("div",{class:"bar bar-t"}),E("div",{class:"bar bar-b"}),re,be,E("div",{class:"cine-skip"},E("kbd",{class:"key",text:"Space"}),At(E("span"),"tidewrit:hud.holdToSkip"),E("span",{class:"meter"},Re)));e.append(oe,Y,Ge),i.events.on("prompt",({text:G,key:J})=>{W.classList.toggle("on",!!G),G&&(C.textContent=J||"E",F.textContent=G)}),i.events.on("toast",({text:G,tone:J})=>{const te=E("div",{class:"toast t-"+J,text:G});for(Y.append(te);Y.children.length>4;)Y.firstElementChild?.remove();requestAnimationFrame(()=>te.classList.add("on")),window.setTimeout(()=>{te.classList.remove("on"),window.setTimeout(()=>te.remove(),300)},4200)});let st=!1,Ve="";i.events.on("cinematic",({active:G,title:J,caption:te})=>{st=G,Ge.classList.toggle("on",G),re.textContent=J??"",re.classList.toggle("on",!!J),Ve=te??"",be.textContent=Ve?w(Ve):"",be.classList.toggle("on",!!te)});let rt=0;window.addEventListener("keydown",G=>{G.code!=="Space"||!st||G.repeat||rt||(Re.style.transition="width 0.7s linear",Re.style.width="100%",rt=window.setTimeout(()=>{rt=0,Re.style.transition="none",Re.style.width="0",i.skipCinematic()},700))}),window.addEventListener("keyup",G=>{G.code!=="Space"||!rt||(window.clearTimeout(rt),rt=0,Re.style.transition="none",Re.style.width="0")});let q=0,qt="";hi(()=>{Ve&&(be.textContent=w(Ve)),qt&&(_e.textContent=Ur(qt)),i.mode==="playing"&&Le()});let Ke=null;const Ze=()=>{Ke?.(),Ke=i.sim.events.on("news",G=>{qt=G.text,_e.textContent=Ur(G.text),_e.className="ticker on n-"+G.kind,window.clearTimeout(q),q=window.setTimeout(()=>_e.classList.remove("on"),9e3)})};i.events.on("simReplaced",Ze);try{Ze()}catch{}const De=()=>{ee.classList.toggle("on",i.settings.hints)};let pt=0;const Le=()=>{const G=i.sim,J=G.s,te=i.player(),ne=G.mods,we=G.level(),he=Ri(J.t,ne);t.style.height=`${ke((we-Sr)/(zr-Sr)*100,0,100)}%`,n.style.top=so(we),n.firstElementChild.textContent=Ht(we),c.textContent=Ht(we);const fe=Math.abs(he)<.25;h.textContent=fe?w("hud.slack"):w(he>0?"hud.flooding":"hud.ebbing",{rate:w("units.metresPerHour",{n:Lt(Math.abs(he),1)()})}),h.className="g-trend "+(fe?"":he>0?"is-flood":"is-ebb");const et=Lo(J.t,ne,2);for(const Ie of et){const Be=Ie.high?s:o;Be.style.top=so(Ie.level),Be.lastElementChild.textContent=`${w(Ie.high?"hud.hw":"hud.lw")} ${To(Ie.t)}`}const ae=te.ground>Sr&&te.ground<zr;if(r.style.display=ae?"":"none",r.style.top=so(te.ground),te.onSkimmer)u.textContent=w("hud.afloat");else if(te.swimming)u.textContent=w("hud.outOfDepth");else if(!ae||te.ground>5.4)u.textContent=w("hud.highGround");else{const Ie=we>=te.ground,Be=Wl(J.t,te.ground,ne);u.textContent=Number.isFinite(Be)?w(Ie?"hud.driesIn":"hud.floodsIn",{span:Mi(Be)}):w(Ie?"hud.underForDays":"hud.dryForDays"),u.classList.toggle("is-bad",!Ie&&Be<.75)}M.textContent=w("hud.day",{day:G.day}),N.textContent=To(J.t);const ye=Qi(J.t);I.style.boxShadow=`inset ${((1-ye)*.95).toFixed(2)}em 0 0 0 rgba(20,17,15,0.85)`,_.textContent=w(ye>.8?"moon.springs":ye<.2?"moon.neaps":Qi(J.t+6)>ye?"moon.making":"moon.takingOff");const Ce=J.weather;k.textContent=Ce.storm>.3?w("weather.stormSurge",{surge:Ht(Ce.storm*1.1)}):w(Ce.rain>.3?"weather.rain":Ce.fog>.5?"weather.mist":Ce.wind>.55?"weather.blowing":"weather.fair"),k.classList.toggle("is-bad",Ce.storm>.3),b.textContent=w(`districts.${te.district}`);const Fe=J.player;P.textContent=Ue(Fe.cash),z.textContent=Ue(Fe.scrip),O.textContent=`@${ue(J.bank.scripRate,2)}`,O.classList.toggle("is-bad",J.bank.scripRate<.7),T.textContent=w("hud.onTheMark",{rate:ue(G.paperRate(),2)}),B.textContent=`${ue(G.invCount())}/${ue(Fe.cap)}`,v.textContent=te.gleanLeft>0?w("hud.glean",{count:te.gleanLeft}):"",le.classList.toggle("on",te.swimming||te.breath<.99),ie.style.width=`${ke(te.breath,0,1)*100}%`,le.classList.toggle("is-bad",te.breath<.35);const ve=i.missions().find(Ie=>Ie.main&&Ie.state==="active")??i.missions().find(Ie=>Ie.state==="active");x.classList.toggle("on",!!ve),ve&&(f.textContent=ve.title,g.textContent=ve.objectives.find(Ie=>!Ie.done)?.text??ve.summary)},U=()=>{const G=i.player(),J=Ba(-G.yaw*180/Math.PI),te=S.clientWidth/2||170,ne=te/90;A.style.backgroundPositionX=`${te-J*ne}px`;for(const he of p){const fe=Ba(he.deg-J);he.el.style.opacity=Math.abs(fe)>86?"0":String(1-Math.abs(fe)/130),he.el.style.transform=`translateX(${fe*ne}px) translateX(-50%)`}const we=i.mapMarks().find(he=>he.kind==="mission");if(we){const he=Math.atan2(we.x-G.x,-(we.z-G.z))*180/Math.PI,fe=ke(Ba(he-J),-88,88);m.style.display="",m.style.transform=`translateX(${fe*ne}px) translateX(-50%)`,m.classList.toggle("edge",Math.abs(fe)>=88)}else m.style.display="none"},R=G=>{if(requestAnimationFrame(R),i.mode==="playing")try{U(),G-pt>100&&(pt=G,Le(),De())}catch{}};requestAnimationFrame(R)}function Ms(i,e,t,n,s,o,r){const a=E("span",{class:"num set-v",text:o(e)}),l=E("input",{type:"range",min:t,max:n,step:s,value:String(e),"aria-label":i,oninput:c=>{const h=Number(c.target.value);a.textContent=o(h),r(h)}});return E("label",{class:"set-row"},E("span",{class:"set-l",text:i}),l,a)}function Eu(i){const e=i.settings,t=(r,a)=>i.setSetting(r,a),n=E("div",{class:"seg",role:"group","aria-label":w("settings.qualityAria")},["low","medium","high"].map(r=>E("button",{type:"button",class:"seg-b"+(e.quality===r?" on":""),text:w(`settings.quality_${r}`),onclick:a=>{Vt("ui_click"),t("quality",r);const l=a.currentTarget;l.parentElement?.querySelectorAll(".seg-b").forEach(c=>c.classList.toggle("on",c===l))}}))),s=(r,a)=>E("label",{class:"set-row set-check"},E("span",{class:"set-l",text:r}),E("input",{type:"checkbox",checked:e[a],onchange:l=>t(a,l.target.checked)})),o=r=>pf(r,0);return E("div",{class:"settings"},E("h3",{class:"sec-t",text:w("settings.picture")}),E("div",{class:"set-row"},E("span",{class:"set-l",text:w("settings.quality")}),n),Ms(w("settings.fov"),e.fov,50,95,1,r=>ue(r)+"°",r=>t("fov",r)),E("h3",{class:"sec-t",text:w("settings.sound")}),Ms(w("settings.master"),e.master,0,1,.01,o,r=>t("master",r)),Ms(w("settings.music"),e.music,0,1,.01,o,r=>t("music",r)),Ms(w("settings.effects"),e.sfx,0,1,.01,o,r=>t("sfx",r)),E("h3",{class:"sec-t",text:w("settings.handPace")}),Ms(w("settings.sensitivity"),e.sensitivity,.2,3,.05,r=>ue(r,2)+"×",r=>t("sensitivity",r)),s(w("settings.invertY"),"invertY"),Ms(w("settings.timeScale"),e.timeScale,.5,2,.1,r=>ue(r,1)+"×",r=>t("timeScale",r)),s(w("settings.hints"),"hints"))}function za(i,e,t){const n=i.slots(),s=[];for(let o=e==="save"?1:0;o<=3;o++){const r=n[o]??null,a=o===0?w("menu.autosave"):w("menu.slot",{n:o}),l=r?E("div",{class:"slot-b"},E("strong",{text:Dw(r.chapter)}),E("span",{class:"num",text:w("menu.slotInfo",{day:r.day,clock:ky(r.clock),worth:Ue(r.netWorth)})}),E("span",{class:"muted",text:Oy(r.savedAt)})):E("div",{class:"slot-b"},E("span",{class:"muted",text:w("menu.empty")})),c=e==="save"?Ne(w(r?"menu.overwrite":"menu.saveHere"),()=>{i.save(o),t()}):Ne(w("menu.load"),()=>{i.load(o)||i.report({ok:!1,msg:"That save could not be read.",key:"saveUnreadable"}),t()},{disabled:!r});s.push(E("div",{class:"slot"},E("span",{class:"cap",text:a}),l,c))}return E("div",{class:"slots"},s)}const I1=[["W A S D","walk"],["Shift","run"],["Space","jump"],["mouse","look"],["E","use"],["F","board"],["Tab","book"],["M · J · L","panels"],["Esc","pause"]];function N1(){return E("div",{class:"about"},E("p",{text:w("about.intro")}),E("div",{class:"keys"},I1.map(([i,e])=>E("div",{class:"keys-r"},E("kbd",{class:"key",text:i==="mouse"?w("controls.mouse"):i}),E("span",{text:w(`controls.${e}`)})))),E("p",{class:"muted",text:w("about.credits")}))}function ku(i,e){const t=E("div",{class:"lang-row"});return ep(t,{variant:"pill",placement:i,align:e,className:"tw-lsw"}),t}function U1(i,e){const t=E("nav",{class:"mm-nav"}),n=E("div",{class:"mm-side sheet"}),s=E("div",{class:"screen mainmenu"},E("div",{class:"mm-left"},E("div",{class:"mm-mark"},E("i"),E("i"),E("i")),E("h1",{class:"mm-title",text:"TIDEWRIT"}),At(E("p",{class:"mm-sub"}),"tidewrit:menu.subtitle"),At(E("p",{class:"mm-tag"}),"tidewrit:menu.tagline"),t,ku("up","start")),n);let o="none";const r=()=>{Ln(n),n.classList.toggle("on",o!=="none"),o==="load"?n.append(E("h2",{text:w("menu.load")}),za(i,"load",()=>a("none"))):o==="settings"?n.append(E("h2",{text:w("common:actions.settings")}),Eu(i)):o==="about"&&n.append(E("h2",{text:w("menu.howPlayed")}),N1())},a=k=>{o=o===k?"none":k,r(),o!=="none"&&Vt("ui_open")},l=()=>{Ln(t);const k=i.hasSave(),b=y=>()=>{i.audio.unlock(),y()};k&&t.append(Ne(w("common:actions.continue"),b(()=>void i.continueGame()),{cls:"mm-b primary"})),t.append(Ne(w("menu.newGame"),b(()=>i.newGame()),{cls:"mm-b"+(k?"":" primary")}),Ne(w("menu.load"),b(()=>a("load")),{cls:"mm-b",disabled:!k}),Ne(w("common:actions.settings"),b(()=>a("settings")),{cls:"mm-b"}),Ne(w("menu.howPlayed"),b(()=>a("about")),{cls:"mm-b"}))},c=()=>{o="none",Ln(n),n.classList.remove("on"),l()},h=E("i"),u=E("span",{class:"ld-label"}),d=E("div",{class:"screen loading"},E("div",{class:"ld-box"},E("h1",{class:"mm-title small",text:"TIDEWRIT"}),E("div",{class:"ld-bar"},h),u));i.events.on("loading",({progress:k,label:b})=>{h.style.width=`${Math.round(Math.max(0,Math.min(1,k))*100)}%`,u.textContent=b});const f=E("div",{class:"pz-body"}),g=E("div",{class:"screen pause"},E("div",{class:"sheet pz-sheet"},At(E("h2"),"tidewrit:pause.title"),At(E("p",{class:"muted"}),"tidewrit:pause.subtitle"),ku("down","start"),f));let x="root";const p=(k="root")=>{if(x=k,Ln(f),k==="root"){f.append(E("nav",{class:"pz-nav"},Ne(w("common:actions.resume"),()=>i.pause(!1),{cls:"primary"}),Ne(w("pause.save"),()=>p("save")),Ne(w("menu.load"),()=>p("load")),Ne(w("common:actions.settings"),()=>p("settings")),Ne(w("pause.quit"),()=>i.quitToMenu(),{cls:"danger"})));return}const b=Ne(`← ${w("common:actions.back")}`,()=>p("root"),{cls:"ghost"});k==="save"?f.append(b,za(i,"save",()=>p("save"))):k==="load"?f.append(b,za(i,"load",()=>p("root"))):f.append(b,Eu(i))},m=E("h1",{class:"end-title"}),A=E("div",{class:"end-text"}),S=E("span"),M=E("div",{class:"screen ending"},E("div",{class:"end-box"},At(E("span",{class:"cap"}),"tidewrit:ending.closes"),m,A,Ne("",()=>{M.classList.remove("on"),i.pause(!1)},{cls:"primary"})));M.querySelector(".btn").append(At(S,"tidewrit:ending.goOn"));let N="";const I=()=>{if(N){m.textContent=w(`endings.${N}.title`),Ln(A);for(const k of w(`endings.${N}.text`).split(/\n+/))k.trim()&&A.append(E("p",{text:k.trim()}))}};i.events.on("ending",({kind:k})=>{N=k,I(),M.classList.add("on")}),e.append(s,d,g,M);const _=k=>{s.classList.toggle("on",k==="menu"),d.classList.toggle("on",k==="loading"),g.classList.toggle("on",k==="paused"),k!=="ending"&&M.classList.remove("on"),k==="menu"&&c(),k==="paused"&&p()};return i.events.on("mode",({mode:k})=>_(k)),i.events.on("saved",()=>{i.mode==="paused"&&x==="save"&&p("save")}),_(i.mode),hi(()=>{i.mode==="menu"&&(l(),r()),i.mode==="paused"&&p(x),I()}),{escape(){return i.mode==="paused"?(x!=="root"?p("root"):i.pause(!1),!0):i.mode==="menu"&&o!=="none"?(a(o),!0):!1}}}function F1(i){const e=document.getElementById("ui");if(!e)throw new Error("#ui root is missing from index.html");e.classList.add("tw-ui"),e.dataset.mode=i.mode,S1(c=>i.audio.sfx(c));let t=!1,n=!1;const s=()=>{n||(n=!0,queueMicrotask(()=>{n=!1;const c=a.open||r.open||o.open;e.classList.toggle("has-panel",c),c!==t&&(t=c,i.setUiOpen(c))}))};D1(i,e);const o=L1(i,e,s),r=P1(i,e,s),a=R1(i,e,s),l=U1(i,e);i.events.on("mode",({mode:c})=>{e.dataset.mode=c,c!=="playing"&&(a.close(),r.close())}),i.events.on("context",({panel:c})=>{c&&a.close()}),i.events.on("dialogue",({view:c})=>{c&&a.close()}),window.addEventListener("keydown",c=>{if(c.ctrlKey||c.metaKey||c.altKey)return;const h=i.mode;if(c.key==="Escape"){Mu()?document.activeElement.blur():o.key(c)?c.preventDefault():r.open?r.close():a.open?a.close():l.escape()?c.preventDefault():h==="playing"&&i.pause(!0);return}if(h!=="playing"&&h!=="paused"||Mu())return;if(o.open){o.key(c)&&c.preventDefault(),c.key==="Tab"&&c.preventDefault();return}if(c.key==="Tab"){c.preventDefault(),h==="playing"&&!r.open&&!c.repeat&&a.toggle();return}if(h!=="playing"||r.open||c.repeat)return;const u=c.key.toLowerCase();u==="m"?a.toggle("map"):u==="j"?a.toggle("journal"):u==="l"&&a.toggle("ledger")})}async function O1(){await ip({ns:"tidewrit",files:Object.assign({"../../../i18n/locales/tidewrit/ar.json":()=>ct(()=>import("./ar-23z7ismG.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/de.json":()=>ct(()=>import("./de-DWZJ1p4B.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/en.json":()=>ct(()=>Promise.resolve().then(()=>My),void 0,import.meta.url),"../../../i18n/locales/tidewrit/es.json":()=>ct(()=>import("./es-B-kE5iXC.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/fr.json":()=>ct(()=>import("./fr-DjyM6eIl.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/hi.json":()=>ct(()=>import("./hi-C8gbnvuo.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/hy.json":()=>ct(()=>import("./hy-ChmNEM2A.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/it.json":()=>ct(()=>import("./it-DTFJQyUm.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/ja.json":()=>ct(()=>import("./ja-yH_GPaDx.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/ko.json":()=>ct(()=>import("./ko-i0ayvP3M.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/pt.json":()=>ct(()=>import("./pt-DOjKtMKz.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/ru.json":()=>ct(()=>import("./ru-Djkg_lEh.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/tr.json":()=>ct(()=>import("./tr-DmEPybd2.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/uk.json":()=>ct(()=>import("./uk-Ct_TaCtx.js"),[],import.meta.url),"../../../i18n/locales/tidewrit/zh-CN.json":()=>ct(()=>import("./zh-CN-B50MwUY4.js"),[],import.meta.url)})}),Wf("meta.title"),qf("description","meta.description");const i=document.getElementById("scene"),e=new w1(i,vp());F1(e),window.tidewrit=e,await e.boot()}O1();
