(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Dp="modulepreload",Ip=function(n,e){return new URL(n,e).href},Qu={},$t=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=Promise.allSettled(t.map(c=>{if(c=Ip(c,i),c in Qu)return;Qu[c]=!0;const u=c.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(!!i)for(let g=o.length-1;g>=0;g--){const v=o[g];if(v.href===c&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${h}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":Dp,u||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((g,v)=>{f.addEventListener("load",g),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Es=Object.freeze([{code:"hy",native:"Հայերեն",english:"Armenian",dir:"ltr",primary:!0},{code:"ru",native:"Русский",english:"Russian",dir:"ltr",primary:!0},{code:"en",native:"English",english:"English",dir:"ltr",primary:!0},{code:"es",native:"Español",english:"Spanish",dir:"ltr"},{code:"fr",native:"Français",english:"French",dir:"ltr"},{code:"de",native:"Deutsch",english:"German",dir:"ltr"},{code:"pt",native:"Português",english:"Portuguese",dir:"ltr"},{code:"it",native:"Italiano",english:"Italian",dir:"ltr"},{code:"tr",native:"Türkçe",english:"Turkish",dir:"ltr"},{code:"zh-CN",native:"简体中文",english:"Chinese (Simplified)",dir:"ltr"},{code:"ja",native:"日本語",english:"Japanese",dir:"ltr"},{code:"ko",native:"한국어",english:"Korean",dir:"ltr"},{code:"ar",native:"العربية",english:"Arabic",dir:"rtl"},{code:"hi",native:"हिन्दी",english:"Hindi",dir:"ltr"},{code:"uk",native:"Українська",english:"Ukrainian",dir:"ltr"}]),is="en",eh=Object.freeze(Es.map(n=>n.code)),uf="mw:lang";function Gr(n){if(!n)return null;const e=String(n).trim(),t=eh.find(s=>s.toLowerCase()===e.toLowerCase());if(t)return t;const i=e.toLowerCase().split(/[-_]/)[0];return i==="zh"?/tw|hk|mo|hant/i.test(e)?null:"zh-CN":eh.find(s=>s.toLowerCase()===i)??null}function Up(n){return Es.find(e=>e.code===n)??Es.find(e=>e.code===is)}const Np=new Set(["zero","one","two","few","many","other"]),Ru=new Map,Ja=new Map,wc=new Set,Sc=new Set;let Ri=is,hf="common",th=null;const Za=(n,e)=>`${n}|${e}`,Fp=n=>Gr(n.split("/").pop().replace(/\.json$/,""));function Tc(n,e){const t=new Map;for(const[i,s]of Object.entries(e)){const r=Fp(i);r&&t.set(r,s)}Ru.set(n,t)}async function nh(n,e){if(Ja.has(Za(n,e)))return;const t=Ru.get(n)?.get(e);if(!t)return;const i=await t();Ja.set(Za(n,e),i.default??i)}const df=n=>Promise.all([...Ru.keys()].flatMap(e=>[nh(e,is),nh(e,n)]));function kp(){try{const e=Gr(new URLSearchParams(location.search).get("lang"));if(e)return e}catch{}try{const e=Gr(localStorage.getItem(uf));if(e)return e}catch{}const n=typeof navigator<"u"?[...navigator.languages??[],navigator.language]:[];for(const e of n){const t=Gr(e);if(t)return t}return is}function ff(n){if(typeof document>"u")return;const e=document.documentElement;e.lang=n,e.dir=Up(n).dir,e.dataset.lang=n}function Op(n={}){for(const[t,i]of Object.entries(n.namespaces??{}))Tc(t,i);n.defaultNamespace&&(hf=n.defaultNamespace);const e=Gr(n.lang)??kp();return th=df(e).then(()=>{Ri=e,ff(e)}),th}const xl=()=>Ri;async function pf(n){const e=Gr(n);if(e){await df(e),Ri=e;try{localStorage.setItem(uf,e)}catch{}ff(e);for(const t of[...wc])try{t(e)}catch(i){console.error(i)}}}function Pu(n){return wc.add(n),()=>wc.delete(n)}function ih(n,e){if(!n)return;if(e in n)return n[e];let t=n;for(const i of e.split("."))if(t&&typeof t=="object"&&i in t)t=t[i];else return;return t}const zp=n=>!!n&&typeof n=="object"&&"other"in n&&Object.keys(n).every(e=>Np.has(e)),sh=new Map;function Bp(n,e){let t=sh.get(n);return t||(t=new Intl.PluralRules(n),sh.set(n,t)),t.select(e)}function rh(n,e){return e?n.replace(/\{(\w+)\}/g,(t,i)=>{if(!(i in e))return t;const s=e[i];return typeof s=="number"?Kt(s,Math.abs(s)>=1e4?{}:{useGrouping:!1}):String(s)}):n}function oh(n,e,t){if(typeof e=="string")return rh(e,t);if(zp(e)){const i=Number(t?.count??0),s=e[Bp(n,i)]??e.other;return rh(s,t)}}function ah(n,e){const t=`${e}:${n}`;Sc.has(t)||(Sc.add(t),e===is&&console.warn(`[i18n] missing key "${n}"`))}function vi(n,e){const t=n.indexOf(":"),i=t>0?n.slice(0,t):hf,s=t>0?n.slice(t+1):n,r=oh(Ri,ih(Ja.get(Za(i,Ri)),s),e);if(r!==void 0)return r;Ri!==is&&ah(`${i}:${s}`,Ri);const o=oh(is,ih(Ja.get(Za(i,is)),s),e);return o!==void 0?o:(ah(`${i}:${s}`,is),s)}function Vp(n){return(e,t)=>vi(e.includes(":")?e:`${n}:${e}`,t)}const lh=new Map;function Kt(n,e={}){const t=`${Ri}|${JSON.stringify(e)}`;let i=lh.get(t);return i||(i=new Intl.NumberFormat(Ri,e),lh.set(t,i)),i.format(n)}typeof window<"u"&&(window.__i18n={get lang(){return Ri},missing:Sc,locales:Es,setLang:pf,t:vi});const Ec=new WeakMap,Ac=new Set;let Ha=null;const Lu=new Map;function Du(n){let e=Ec.get(n);return e||(e={},Ec.set(n,e),Ac.add(new WeakRef(n))),e}function cl(n,e){if(e.text&&(n.textContent=vi(e.text.key,e.text.params)),e.html&&n instanceof Element&&(n.innerHTML=vi(e.html.key,e.html.params)),e.attrs&&n instanceof Element)for(const[t,i]of e.attrs)n.setAttribute(t,vi(i.key,i.params))}function mf(n,e,t){const i=Du(n);return i.text={key:e,params:t},i.html=void 0,cl(n,i),n}function Gp(n,e,t){const i=Du(n);return i.html={key:e,params:t},i.text=void 0,cl(n,i),n}function gf(n,e,t,i){const s=Du(n);return(s.attrs??=new Map).set(e,{key:t,params:i}),cl(n,s),n}function Hp(n,e){Ha={key:n,params:e},document.title=vi(n,e)}function Wp(n,e,t){Lu.set(n,{key:e,params:t}),vf(n)}function vf(n){const e=Lu.get(n);if(!e)return;const t=document.querySelector(`meta[name="${n}"], meta[property="${n}"]`);t&&(t.content=vi(e.key,e.params))}function qp(n){const e=n.getAttribute("data-i18n-params");if(e)try{return JSON.parse(e)}catch{return}}function Xp(n=document){const e=n instanceof Element?[n,...n.querySelectorAll("*")]:[...n.querySelectorAll("*")];for(const t of e){const i=t.getAttribute("data-i18n"),s=t.getAttribute("data-i18n-html"),r=t.getAttribute("data-i18n-attr");if(!i&&!s&&!r)continue;const o=qp(t);if(i&&mf(t,i,o),s&&Gp(t,s,o),r)for(const a of r.split(";")){const l=a.indexOf(":");l>0&&gf(t,a.slice(0,l).trim(),a.slice(l+1).trim(),o)}}}function jp(){for(const n of[...Ac]){const e=n.deref(),t=e&&Ec.get(e);if(!e||!t){Ac.delete(n);continue}cl(e,t)}Ha&&(document.title=vi(Ha.key,Ha.params));for(const n of Lu.keys())vf(n)}typeof window<"u"&&Pu(jp);const ur=(n,e,t,i=-90)=>{const s=[];for(let r=0;r<10;r++){const o=(i+r*36)*Math.PI/180,a=r%2?t*.4:t;s.push(`${(n+a*Math.cos(o)).toFixed(2)},${(e+a*Math.sin(o)).toFixed(2)}`)}return`<polygon points="${s.join(" ")}"/>`},Yo=(n,e,t)=>`<rect width="30" height="20" fill="${n}"/><rect y="6.67" width="30" height="6.67" fill="${e}"/><rect y="13.33" width="30" height="6.67" fill="${t}"/>`,ch=(n,e,t)=>`<rect width="30" height="20" fill="${e}"/><rect width="10" height="20" fill="${n}"/><rect x="20" width="10" height="20" fill="${t}"/>`,Cc={hy:Yo("#D90012","#0033A0","#F2A800"),ru:Yo("#FFFFFF","#0039A6","#D52B1E"),en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>',es:'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',fr:ch("#002395","#FFFFFF","#ED2939"),de:Yo("#000000","#DD0000","#FFCE00"),pt:'<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>',it:ch("#009246","#FFFFFF","#CE2B37"),tr:`<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${ur(17.6,10,2.4,180)}</g>`,"zh-CN":`<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${ur(5,5,3)}${ur(10,2,1,-60)}${ur(12,4,1,-80)}${ur(12,7,1,-100)}${ur(10,9,1,-120)}</g>`,ja:'<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',ko:'<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>',ar:'<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>',hi:`${Yo("#FF9933","#FFFFFF","#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,uk:'<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>'};function uh(n,{width:e=21,height:t=14,title:i=""}={}){const s=Cc[n]??Cc.en,r=i?`<title>${i}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${e}" height="${t}" role="img" aria-hidden="${i?"false":"true"}">${r}<clipPath id="f-${n}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${n})">${s}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`}Object.freeze(Object.keys(Cc));const $p=`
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
`,Yp='<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',Kp='<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let hh=!1,Jp=0;function Zp(){if(hh||typeof document>"u")return;hh=!0;const n=document.createElement("style");n.id="lsw-style",n.textContent=$p,document.head.append(n)}function Qp(n,e={}){Zp();const t=`lsw-${++Jp}`,i=document.createElement("div");i.className=`lsw${e.className?` ${e.className}`:""}`,i.dataset.variant=e.variant??"pill",i.dataset.placement=e.placement??"down",i.dataset.align=e.align??"end",i.setAttribute("translate","no");const s=document.createElement("button");s.type="button",s.className="lsw-btn",s.setAttribute("aria-haspopup","listbox"),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",`${t}-list`);const r=document.createElement("ul");r.className="lsw-list",r.id=`${t}-list`,r.setAttribute("role","listbox"),r.tabIndex=-1;const o=Es.map((b,y)=>{const R=document.createElement("li");return R.className="lsw-opt",R.id=`${t}-${b.code}`,R.setAttribute("role","option"),R.setAttribute("lang",b.code),R.setAttribute("dir",b.dir),R.dataset.code=b.code,R.innerHTML=`${uh(b.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${Kp}`,R.querySelector(".lsw-native").textContent=b.native,R.querySelector(".lsw-english").textContent=b.english,R.addEventListener("click",()=>g(b.code)),R.addEventListener("pointermove",()=>h(y,!1)),R}),a=Es.filter(b=>b.primary).length;o.forEach((b,y)=>{if(r.append(b),y===a-1){const R=document.createElement("li");R.className="lsw-sep",R.setAttribute("role","presentation"),r.append(R)}}),i.append(s,r),n.append(i);let l=!1,c=0;function u(){const b=xl(),y=Es.find(C=>C.code===b),R=e.variant==="compact"?`<span class="lsw-code">${b.split("-")[0]}</span>`:`<span class="lsw-name" lang="${b}"></span>`;s.innerHTML=`${uh(b)}${R}${Yp}`,s.querySelector(".lsw-name")?.append(y.native),s.setAttribute("aria-label",`${vi("common:language.label")}: ${y.native}`),s.title=vi("common:language.change"),r.setAttribute("aria-label",vi("common:language.label"));for(const C of o)C.setAttribute("aria-selected",String(C.dataset.code===b))}function h(b,y=!0){c=(b+o.length)%o.length,o.forEach((R,C)=>C===c?R.setAttribute("data-focus",""):R.removeAttribute("data-focus")),r.setAttribute("aria-activedescendant",o[c].id),y&&o[c].scrollIntoView({block:"nearest"})}function d(b,y=!0){l!==b&&(l=b,s.setAttribute("aria-expanded",String(l)),l?(i.setAttribute("data-open",""),h(Math.max(0,o.findIndex(R=>R.dataset.code===xl()))),r.focus({preventScroll:!0}),document.addEventListener("pointerdown",f,!0)):(i.removeAttribute("data-open"),document.removeEventListener("pointerdown",f,!0),y&&s.focus({preventScroll:!0})))}function f(b){i.contains(b.target)||d(!1,!1)}function g(b){d(!1),b!==xl()&&pf(b)}const v=b=>b.stopPropagation();i.addEventListener("keyup",v),s.addEventListener("click",()=>d(!l)),s.addEventListener("keydown",b=>{b.stopPropagation(),(b.key==="ArrowDown"||b.key==="ArrowUp")&&(b.preventDefault(),d(!0))});let m="",p=0;r.addEventListener("keydown",b=>{switch(b.stopPropagation(),b.key){case"ArrowDown":b.preventDefault(),h(c+1);break;case"ArrowUp":b.preventDefault(),h(c-1);break;case"Home":b.preventDefault(),h(0);break;case"End":b.preventDefault(),h(o.length-1);break;case"Enter":case" ":b.preventDefault(),g(o[c].dataset.code);break;case"Escape":b.preventDefault(),d(!1);break;case"Tab":d(!1,!1);break;default:if(b.key.length===1&&!b.ctrlKey&&!b.metaKey&&!b.altKey){const y=performance.now();m=y-p>700?b.key.toLowerCase():m+b.key.toLowerCase(),p=y;const R=Es.findIndex(C=>C.native.toLowerCase().startsWith(m)||C.english.toLowerCase().startsWith(m)||C.code.toLowerCase().startsWith(m));R>=0&&h(R)}}}),u();const M=Pu(u);return()=>{M(),document.removeEventListener("pointerdown",f,!0),i.remove()}}const e0=`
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
`;if(typeof document<"u"&&!document.getElementById("i18n-typography")){const n=document.createElement("style");n.id="i18n-typography",n.textContent=e0,document.head.prepend(n)}const t0=Object.assign({"../locales/common/ar.json":()=>$t(()=>import("./ar-zUXRTJsN.js"),[],import.meta.url),"../locales/common/de.json":()=>$t(()=>import("./de-BeP7f2kb.js"),[],import.meta.url),"../locales/common/en.json":()=>$t(()=>import("./en-BOwkj4Z-.js"),[],import.meta.url),"../locales/common/es.json":()=>$t(()=>import("./es-xAeaPNVF.js"),[],import.meta.url),"../locales/common/fr.json":()=>$t(()=>import("./fr-BA7svgP9.js"),[],import.meta.url),"../locales/common/hi.json":()=>$t(()=>import("./hi-CF1glos2.js"),[],import.meta.url),"../locales/common/hy.json":()=>$t(()=>import("./hy-Sk03C4kV.js"),[],import.meta.url),"../locales/common/it.json":()=>$t(()=>import("./it-BEHj9Pnh.js"),[],import.meta.url),"../locales/common/ja.json":()=>$t(()=>import("./ja-DZo6TSuj.js"),[],import.meta.url),"../locales/common/ko.json":()=>$t(()=>import("./ko-B4g5RuwU.js"),[],import.meta.url),"../locales/common/pt.json":()=>$t(()=>import("./pt-RqQvNGyl.js"),[],import.meta.url),"../locales/common/ru.json":()=>$t(()=>import("./ru-B5TwxW41.js"),[],import.meta.url),"../locales/common/tr.json":()=>$t(()=>import("./tr-CpcU-Yt3.js"),[],import.meta.url),"../locales/common/uk.json":()=>$t(()=>import("./uk-Cbae7HG-.js"),[],import.meta.url),"../locales/common/zh-CN.json":()=>$t(()=>import("./zh-CN-CSItBRcm.js"),[],import.meta.url)});async function n0(n){Tc("common",t0);for(const[t,i]of Object.entries(n.extra??{}))Tc(t,i);await Op({namespaces:{[n.ns]:n.files},defaultNamespace:n.ns}),Xp(document);const e=document.getElementById("arcade-back");e&&(mf(e,"common:nav.arcadeShort"),gf(e,"aria-label","common:nav.backToArcade"))}const Pi=(n,e,t)=>Number.isFinite(n)?Math.min(t,Math.max(e,n)):e,Wa=n=>440*Math.pow(2,(n-69)/12);function Po(n){for(const e of n)try{e.disconnect()}catch{}}function i0(n){for(const e of n)try{e.stop()}catch{}}function s0(){const n=globalThis,e=n.AudioContext??n.webkitAudioContext;if(!e)return null;try{return new e}catch{return null}}function r0(n,e){const t=n.sampleRate,i=Math.max(1,Math.floor(t*e)),s=n.createBuffer(2,i,t),r=Math.floor(t*.018);for(let o=0;o<2;o++){const a=s.getChannelData(o);let l=0;for(let c=r;c<i;c++){const u=c/i,h=.55-.47*u;l+=h*(Math.random()*2-1-l),a[c]=l*Math.pow(1-u,2.6)}}return s}function o0(n){const e=Math.floor(n.sampleRate*2),t=n.createBuffer(1,e,n.sampleRate),i=t.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1;return t}function a0(n){const e=n.createGain(),t=n.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=24,t.ratio.value=3,t.attack.value=.012,t.release.value=.3,e.connect(t),t.connect(n.destination);const i=n.createConvolver();i.buffer=r0(n,3.4);const s=n.createGain();s.gain.value=.85,i.connect(s),s.connect(e);const r=()=>{const d=n.createBiquadFilter();return d.type="lowpass",d.frequency.value=2e4,d.Q.value=.5,d},o=n.createGain(),a=n.createGain(),l=r(),c=r();o.connect(l),l.connect(e),a.connect(c),c.connect(i);const u=n.createGain(),h=n.createGain();return u.connect(e),h.connect(i),{ac:n,master:e,musicDry:o,musicWet:a,musicLpDry:l,musicLpWet:c,sfxDry:u,sfxWet:h,noise:o0(n)}}const Ml=2,l0=1,dh=20,Ms=Math.random,c0=n=>n[Math.floor(Ms()*n.length)],li=(n,e)=>n[(e%n.length+n.length)%n.length],u0=[[50,57,66,68],[52,59,64,68],[47,54,62,66],[45,57,61,68]],h0=[74,76,78,80,81,83,85,86,90],d0=[[50,57,62,65],[48,57,62,64],[46,53,62,65],[43,55,58,62],[45,52,61,64]],f0=[[48,55,64,71],[45,55,60,71],[41,57,60,64],[43,55,62,64]],p0=[[72,76,79,83,86],[69,72,76,79,83],[69,72,76,77,81],[67,71,74,76,79]],m0=[0,2,1,3,2,4,3,1],g0=[[48,55,62,63],[44,55,60,63],[41,56,60,62],[43,53,59,68]],v0=new Set([0,5,8,15,19,26]),_0=[[987.8,1046.5],[1244.5,1318.5],[740,784]],y0=[[38,57,62,66],[49,57,64,69],[47,59,62,66],[43,59,62,67]],b0=[[74,76,78,81],[73,76,78,81],[74,78,81,83],[74,79,83,86]],x0={menu:{stepDur:1,step(n,e,t){e%8===0&&n.chord(t,li(u0,e/8),11.5,.05,{cutoff:950,attack:4,release:4.5,wet:.6}),Ms()<.3&&n.bell(t+Ms()*.6,Wa(c0(h0)),.045,3,.9)}},intro:{stepDur:1,init(n,e){n.drone(e,{f:36.71,peak:.3,swell:14,lfoRate:.06,lfoDepth:.08}),n.drone(e,{f:55,peak:.12,swell:20}),n.drone(e,{type:"triangle",f:73.42,peak:.07,swell:10,cutoff:300,wet:.4})},step(n,e,t){if(e%8===0){const i=e/8;n.chord(t,li(d0,i),11,.05,{cutoff:480+Math.min(i,6)*130,attack:4,release:4,wet:.7})}e%4===2&&n.note(t,{f:e%8===2?146.83:110,peak:.05,dur:1.3,attack:.012,wet:1,dry:.25}),e%16===8&&n.note(t,{f:587.33,f1:880,peak:.014,dur:10,swell:!0,wet:1,dry:.3})}},explore:{stepDur:.28,step(n,e,t){const i=Math.floor(e/32);if(e%32===0&&n.chord(t,li(f0,i),12.5,.07,{type:"triangle",cutoff:1300,attack:3.5,release:4,wet:.5}),e%4===0||Ms()<.5){const s=li(p0,i);n.note(t,{type:"triangle",f:Wa(li(s,li(m0,e))),peak:.06,dur:.9,cutoff:850,wet:.8})}if(Ms()<.05){const s=1400+Ms()*900;n.note(t+.1,{f:s,f1:s*.5,peak:.022,dur:.16,wet:1,dry:.4})}}},tension:{stepDur:.5,init(n,e){n.drone(e,{type:"sawtooth",f:65.41,peak:.1,swell:4,cutoff:180,lfoRate:.09,lfoDepth:.03,wet:.3}),n.drone(e,{f:32.7,peak:.22,swell:5})},step(n,e,t){if(e%24===0&&n.chord(t,li(g0,e/24),15,.04,{cutoff:520,attack:5,release:5,wet:.6}),(v0.has(e%32)||Ms()<.06)&&n.note(t,{f:62,f1:40,peak:.2,dur:.5,attack:.015,wet:.3}),e%16===6)for(const i of li(_0,Math.floor(e/16)))n.note(t,{f:i,peak:.011,dur:7,swell:!0,wet:1,dry:.4})}},hope:{stepDur:.5,step(n,e,t){const i=Math.floor(e/16);e%16===0&&n.chord(t,li(y0,i),11,.05,{cutoff:1350,attack:3,release:4,wet:.55});const s=e%16;s>=2&&s<=8&&s%2===0&&n.bell(t,Wa(li(li(b0,i),s/2-1)),.055,1.8,.7)}}};function M0(n){const e=n.ac;let t=[],i=null,s="none";const r=()=>{let h=0;for(const d of t)for(const f of d.voices)h+=f.srcs.length;return h},o=(h,d,f,g=0,v=1)=>{if(v===1)d.connect(h.dry);else if(v>0){const m=e.createGain();m.gain.value=v,d.connect(m),m.connect(h.dry),f.push(m)}if(g>0){const m=e.createGain();m.gain.value=g,d.connect(m),m.connect(h.wet),f.push(m)}},a=h=>{const d=(f,g,v=!1)=>{if(!v&&r()>=dh)return;const m=e.createOscillator();m.type=g.type??"sine",m.frequency.setValueAtTime(g.f,f),g.f1&&m.frequency.exponentialRampToValueAtTime(g.f1,f+g.dur);const p=e.createGain();p.gain.setValueAtTime(0,f),g.swell?(p.gain.linearRampToValueAtTime(g.peak,f+g.dur*.5),p.gain.linearRampToValueAtTime(0,f+g.dur)):(p.gain.linearRampToValueAtTime(g.peak,f+Math.min(g.attack??.006,g.dur*.5)),p.gain.exponentialRampToValueAtTime(1e-4,f+g.dur));const M=[m,p];if(g.cutoff){const b=e.createBiquadFilter();b.type="lowpass",b.Q.value=1.2,b.frequency.setValueAtTime(g.cutoff*3,f),b.frequency.exponentialRampToValueAtTime(g.cutoff,f+.25),m.connect(b),b.connect(p),M.push(b)}else m.connect(p);o(h,p,M,g.wet,g.dry),m.start(f),m.stop(f+g.dur+.03),h.voices.push({end:f+g.dur+.1,srcs:[m],nodes:M})};return{note:d,bell(f,g,v,m,p=.7){r()>=dh-1||(d(f,{f:g,peak:v,dur:m,wet:p,attack:.004},!0),d(f,{f:g*2.76,peak:v*.22,dur:m*.35,wet:p,attack:.003},!0))},chord(f,g,v,m,p={}){const M=Math.min(p.attack??3,v*.45),b=Math.min(p.release??3,v*.45),y=p.cutoff??900,R=e.createBiquadFilter();R.type="lowpass",R.Q.value=.4,R.frequency.setValueAtTime(y*.55,f),R.frequency.linearRampToValueAtTime(y,f+v*.5),R.frequency.linearRampToValueAtTime(y*.6,f+v);const C=e.createGain();C.gain.setValueAtTime(0,f),C.gain.linearRampToValueAtTime(m,f+M),C.gain.setValueAtTime(m,f+v-b),C.gain.linearRampToValueAtTime(0,f+v),R.connect(C);const L=[];g.forEach((S,x)=>{const P=e.createOscillator();P.type=p.type??"sawtooth",P.frequency.value=Wa(S),P.detune.value=(x%2?-6:6)+(Ms()*4-2),P.connect(R),P.start(f),P.stop(f+v+.05),L.push(P)});const A=[...L,R,C];o(h,C,A,p.wet),h.voices.push({end:f+v+.15,srcs:L,nodes:A})},drone(f,g){const v=e.createOscillator();v.type=g.type??"sine",v.frequency.value=g.f;const m=e.createGain();m.gain.setValueAtTime(0,f),m.gain.linearRampToValueAtTime(g.peak,f+g.swell);const p=[v],M=[v,m];if(g.cutoff){const b=e.createBiquadFilter();b.type="lowpass",b.frequency.value=g.cutoff,v.connect(b),b.connect(m),M.push(b)}else v.connect(m);if(g.lfoRate&&g.lfoDepth){const b=e.createOscillator();b.frequency.value=g.lfoRate;const y=e.createGain();y.gain.value=g.lfoDepth,b.connect(y),y.connect(m.gain),b.start(f),p.push(b),M.push(b,y)}o(h,m,M,g.wet),v.start(f),h.voices.push({end:1/0,srcs:p,nodes:M})}}},l=h=>{for(const d of h.voices)i0(d.srcs),Po(d.nodes);h.voices=[],Po([h.dry,h.wet])},c=(h,d)=>{for(const f of[h.dry.gain,h.wet.gain]){const g=f.value;f.cancelScheduledValues(d),f.setValueAtTime(g,d),f.linearRampToValueAtTime(0,d+Ml)}h.killAt=d+Ml+.1},u=h=>{const d=i;if(!d)return;d.next<h&&(d.next=h+.05);const f=a(d);for(;d.next<h+l0;)d.def.step(f,d.step,d.next),d.step++,d.next+=d.def.stepDur};return{get active(){return t.length>0},set(h){if(h===s)return;const d=e.currentTime;if(i&&c(i,d),i=null,s=h,h==="none")return;const f=e.createGain(),g=e.createGain();for(const m of[f,g])m.gain.setValueAtTime(0,d),m.gain.linearRampToValueAtTime(1,d+Ml);f.connect(n.musicDry),g.connect(n.musicWet);const v={def:x0[h],dry:f,wet:g,voices:[],step:0,next:d+.06,killAt:0};t.push(v),i=v,v.def.init?.(a(v),v.next),u(d)},tick(h){for(const d of t){if(d.killAt&&h>=d.killAt){l(d);continue}d.voices.some(f=>f.end<h)&&(d.voices=d.voices.filter(f=>f.end>=h?!0:(Po(f.nodes),!1)))}t=t.filter(d=>!(d.killAt&&h>=d.killAt)),u(h)}}}const zo=n=>Pi(n,10,18e3);function Ft(n,e,t,i,s,r,o={}){const a=n.g.ac,l=n.t+i,c=a.createOscillator();c.type=e,c.frequency.setValueAtTime(zo(t*n.p),l),o.f1&&c.frequency.exponentialRampToValueAtTime(zo(o.f1*n.p),l+s);const u=a.createGain();u.gain.setValueAtTime(0,l),u.gain.linearRampToValueAtTime(r,l+Math.min(o.attack??.004,s*.85)),u.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(u),u.connect(o.dest??n.out),c.start(l),c.stop(l+s+.02),n.end=Math.max(n.end,i+s)}function Un(n,e,t,i,s){const r=n.g.ac,o=n.t+e,a=r.createBufferSource();a.buffer=n.g.noise,a.loop=!0,a.playbackRate.value=Pi(n.p,.25,4);const l=r.createBiquadFilter();l.type=s.type??"bandpass",l.Q.value=s.q??1,l.frequency.setValueAtTime(zo(s.f0*n.p),o),s.f1&&l.frequency.exponentialRampToValueAtTime(zo(s.f1*n.p),o+t);const c=r.createGain();c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(i,o+Math.min(s.attack??.003,t*.85)),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(c),c.connect(s.dest??n.out),a.start(o,Math.random()*1.5),a.stop(o+t+.02),n.end=Math.max(n.end,e+t)}function fh(n,e,t,i,s){const r=n.g.ac,o=r.createGain();o.gain.value=1-t;const a=r.createOscillator();a.frequency.value=e;const l=r.createGain();return l.gain.value=t,a.connect(l),l.connect(o.gain),o.connect(n.out),a.start(n.t+i),a.stop(n.t+i+s+.05),o}const w0={uiHover:[.05,n=>Ft(n,"sine",2400,0,.035,.07,{f1:1800,attack:.002})],uiClick:[.1,n=>{Ft(n,"sine",920,0,.07,.2,{f1:600,attack:.002}),Un(n,0,.018,.1,{type:"highpass",f0:4e3})}],uiBack:[.1,n=>Ft(n,"sine",620,0,.12,.18,{f1:310})],select:[.6,n=>{Ft(n,"sine",1250,0,.55,.18),Ft(n,"sine",1875,0,.3,.05)}],inspect:[.6,n=>{[880,1320,1760].forEach((e,t)=>Ft(n,"sine",e,t*.065,.5,.12-t*.02)),Ft(n,"sine",3520,.13,.25,.025)}],objective:[.35,n=>{Ft(n,"triangle",660,0,.22,.18),Ft(n,"triangle",990,.12,.34,.18)}],missionComplete:[.7,n=>{[293.66,369.99,440,587.33,739.99].forEach((e,t)=>{Ft(n,"triangle",e,t*.07,1.5-t*.07,.11,{attack:.02}),Ft(n,"sine",e*2,t*.07,.9,.035,{attack:.02})}),Un(n,.1,1.1,.02,{type:"highpass",f0:6e3,attack:.3})}],achievement:[.7,n=>{[1568,1975.5,2349.3,3136,2349.3,3136,3951].forEach((e,t)=>{Ft(n,"sine",e,t*.055,.32,.09)})}],quizRight:[.4,n=>{Ft(n,"sine",783.99,0,.2,.18),Ft(n,"sine",1174.66,.11,.4,.18),Ft(n,"triangle",2349.3,.11,.25,.04)}],quizWrong:[.25,n=>{Ft(n,"sine",196,0,.22,.24,{f1:180,attack:.012}),Ft(n,"sine",146.83,.14,.36,.24,{f1:128,attack:.012})}],whoosh:[.4,n=>{Un(n,0,.3,.22,{f0:300,f1:2400,q:.8,attack:.2}),Un(n,.22,.32,.16,{f0:2400,f1:420,q:.8,attack:.06})}],dive:[.6,n=>{Un(n,0,1.8,.26,{type:"lowpass",f0:3200,f1:110,q:.7,attack:.25}),Ft(n,"sine",110,0,1.8,.36,{f1:28,attack:.3})}],bind:[.4,n=>{Un(n,0,.03,.2,{f0:2500,q:4}),Ft(n,"sine",300,0,.06,.2,{f1:720,attack:.002}),Ft(n,"sine",520,.04,.24,.13,{attack:.01})}],release:[.4,n=>{Ft(n,"sine",300,0,.17,.2,{f1:820,attack:.13}),Un(n,.13,.03,.1,{type:"highpass",f0:3e3})}],zap:[.3,n=>{Ft(n,"sawtooth",1800,0,.12,.12,{f1:180,attack:.002}),Ft(n,"square",3100,.02,.06,.04,{f1:900,attack:.002}),Un(n,0,.09,.14,{type:"highpass",f0:5e3})}],beam:[.4,n=>{const e=fh(n,31,.3,0,.8),t=n.g.ac.createBiquadFilter();t.type="lowpass",t.frequency.value=zo(1300*n.p),t.connect(e),Ft(n,"sawtooth",110,0,.8,.14,{attack:.08,dest:t}),Ft(n,"sawtooth",220.8,0,.8,.07,{attack:.08,dest:t}),Un(n,0,.8,.035,{f0:3200,q:2,attack:.1,dest:e})}],dnaBreak:[.4,n=>{Un(n,0,.045,.3,{type:"highpass",f0:3200,attack:.001}),Ft(n,"square",2200,0,.03,.07,{f1:1400,attack:.001}),Ft(n,"triangle",900,.03,.45,.14,{f1:170})}],divide:[.4,n=>{Ft(n,"sine",170,0,.14,.24,{f1:520,attack:.05}),Ft(n,"sine",240,.17,.12,.22,{f1:640,attack:.04}),Un(n,.12,.025,.07,{f0:1800,q:2}),Un(n,.27,.025,.07,{f0:2200,q:2})}],apoptosis:[.5,n=>{for(let e=0;e<10;e++){const t=320+Math.random()*1100;Ft(n,"sine",t,Math.random()*.68,.06,.14*(1-e*.06),{f1:t*1.6,attack:.008})}Un(n,0,.8,.07,{type:"lowpass",f0:1400,f1:180,attack:.1})}],pulse:[.3,n=>Ft(n,"sine",72,0,.38,.38,{f1:44,attack:.03})],inject:[.35,n=>{Un(n,0,.36,.13,{type:"highpass",f0:5200,f1:2200,attack:.02}),Ft(n,"sine",380,.16,.2,.13,{f1:900,attack:.03}),Ft(n,"sine",700,.3,.07,.09,{f1:1200,attack:.008}),Ft(n,"sine",560,.38,.07,.07,{f1:980,attack:.008})}],warning:[.25,n=>{for(const e of[0,.26])Ft(n,"triangle",330,e,.18,.2,{attack:.015}),Ft(n,"sine",165,e,.18,.14,{attack:.015})}],scan:[.5,n=>{const e=fh(n,14,.35,0,1);Ft(n,"sine",300,0,1,.15,{f1:1800,attack:.12,dest:e}),Un(n,0,1,.03,{f0:600,f1:3600,q:3,attack:.15,dest:e})}]},S0=.04;function T0(n){const e=n.ac,t=new Map;return{play(i,s={}){const r=w0[i];if(!r||e.state!=="running")return;const o=e.currentTime,a=t.get(i);if(a!==void 0&&o-a<S0)return;t.set(i,o);const l=e.createGain();l.gain.value=Pi(s.gain??1,0,2);const c=[l];let u=l;const h=Pi(s.pan??0,-1,1);if(h!==0&&typeof e.createStereoPanner=="function"){const g=e.createStereoPanner();g.pan.value=h,l.connect(g),u=g,c.push(g)}u.connect(n.sfxDry);const d=e.createGain();d.gain.value=r[0],u.connect(d),d.connect(n.sfxWet),c.push(d);const f={g:n,t:o+.005,p:Pi(s.pitch??1,.25,4),out:l,end:0};r[1](f),setTimeout(()=>Po(c),(f.end+.3)*1e3)}}}const E0=.35;function A0(n){const e=n.ac,t=e.createBiquadFilter();t.type="lowpass",t.frequency.value=180;const i=e.createGain();i.gain.value=0,t.connect(i),i.connect(n.sfxDry);const s=e.createGain();s.gain.value=.12,i.connect(s),s.connect(n.sfxWet);let r=0,o=0,a=0,l=[];const c=(h,d,f,g,v)=>{const m=e.createOscillator();m.frequency.setValueAtTime(d,h),m.frequency.exponentialRampToValueAtTime(f,h+g);const p=e.createGain();p.gain.setValueAtTime(0,h),p.gain.linearRampToValueAtTime(v,h+.014),p.gain.exponentialRampToValueAtTime(1e-4,h+g),m.connect(p),p.connect(t),m.start(h),m.stop(h+g+.02),l.push({end:h+g+.1,nodes:[m,p]})},u=(h,d,f)=>{i.gain.cancelScheduledValues(d),i.gain.setTargetAtTime(h,d,f)};return{get active(){return r>0||l.length>0},set(h){const d=h>0?Pi(h,20,220):0,f=e.currentTime;d>0&&r===0?(o=d,a=f+.08,u(1,f,.2)):d===0&&r>0&&u(0,f,.12),r=d},tick(h){if(l.length&&l.some(d=>d.end<h)&&(l=l.filter(d=>d.end>=h?!0:(Po(d.nodes),!1))),r!==0)for(a<h&&(a=h+.05);a<h+E0;){const d=60/o;c(a,74,46,.16,.5),c(a+Math.min(.3,d*.36),92,56,.12,.34),o+=(r-o)*.4,a+=d}}}}const C0=120;function R0(){let n=null,e=!1,t=null,i="none",s=0,r=0;const o={master:.8,music:.7,sfx:.9};let a=!1;const l=d=>{try{d()}catch(f){a||(a=!0,console.warn("[audio]",f))}},c=(d,f=!1)=>{const{g}=d,v=g.ac.currentTime,m=o.music*(1-.7*r),p=2e4*Math.pow(.03,r),M=(b,y,R)=>{f?b.value=y:b.setTargetAtTime(y,v,R)};M(g.master.gain,o.master,.05),M(g.musicDry.gain,m,.12),M(g.musicWet.gain,m,.12),M(g.sfxDry.gain,o.sfx,.05),M(g.sfxWet.gain,o.sfx,.05),M(g.musicLpDry.frequency,p,.15),M(g.musicLpWet.frequency,p,.15)},u=()=>l(()=>{if(!n)return;const d=n.g.ac.currentTime;n.music.tick(d),n.heart.tick(d),!n.music.active&&!n.heart.active&&t!==null&&(clearInterval(t),t=null)}),h=()=>{t===null&&(t=setInterval(u,C0))};return{unlock(){l(()=>{if(e)return;if(!n){const f=s0();if(!f){e=!0;return}const g=a0(f);n={g,music:M0(g),sfx:T0(g),heart:A0(g)},c(n,!0),n.music.set(i),n.heart.set(s),h(),u()}const d=n.g.ac;d.state==="suspended"&&d.resume()?.catch?.(()=>{})})},music(d){i=d,l(()=>{n&&(n.music.set(d),h())})},sfx(d,f){l(()=>n?.sfx.play(d,f))},heartbeat(d){s=Number.isFinite(d)&&d>0?d:0,l(()=>{n&&(n.heart.set(s),h(),u())})},setVolume(d,f,g){o.master=Pi(d,0,1),o.music=Pi(f,0,1),o.sfx=Pi(g,0,1),l(()=>{n&&c(n)})},duck(d){r=Pi(d,0,1),l(()=>{n&&c(n)})}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Iu="170",P0=0,ph=1,L0=2,_f=1,D0=2,Yi=3,Fi=0,In=1,gn=2,Ii=0,nr=1,cn=2,mh=3,gh=4,I0=5,Zs=100,U0=101,N0=102,F0=103,k0=104,O0=200,z0=201,B0=202,V0=203,Rc=204,Pc=205,G0=206,H0=207,W0=208,q0=209,X0=210,j0=211,$0=212,Y0=213,K0=214,Lc=0,Dc=1,Ic=2,$r=3,Uc=4,Nc=5,Fc=6,kc=7,yf=0,J0=1,Z0=2,Ls=0,bf=1,xf=2,Mf=3,Uu=4,Q0=5,wf=6,Sf=7,Tf=300,Yr=301,Kr=302,Oc=303,zc=304,ul=306,Qa=1e3,er=1001,Bc=1002,zn=1003,em=1004,Ko=1005,Li=1006,wl=1007,tr=1008,os=1009,Ef=1010,Af=1011,Bo=1012,Nu=1013,ir=1014,Di=1015,Ui=1016,Fu=1017,ku=1018,Jr=1020,Cf=35902,Rf=1021,Pf=1022,gi=1023,Lf=1024,Df=1025,Hr=1026,Zr=1027,Ou=1028,zu=1029,If=1030,Bu=1031,Vu=1033,qa=33776,Xa=33777,ja=33778,$a=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,qc=36196,Xc=37492,jc=37496,$c=37808,Yc=37809,Kc=37810,Jc=37811,Zc=37812,Qc=37813,eu=37814,tu=37815,nu=37816,iu=37817,su=37818,ru=37819,ou=37820,au=37821,Ya=36492,lu=36494,cu=36495,Uf=36283,uu=36284,hu=36285,du=36286,tm=3200,Nf=3201,Ff=0,nm=1,Ss="",On="srgb",no="srgb-linear",hl="linear",Yt="srgb",hr=7680,vh=519,im=512,sm=513,rm=514,kf=515,om=516,am=517,lm=518,cm=519,fu=35044,Bn=35048,_h="300 es",ss=2e3,el=2001;class io{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sl=Math.PI/180,pu=180/Math.PI;function Ds(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function wn(n,e,t){return Math.max(e,Math.min(t,n))}function um(n,e){return(n%e+e)%e}function Tl(n,e,t){return(1-t)*n+t*e}function Ai(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(wn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pt{constructor(e,t,i,s,r,o,a,l,c){Pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],b=s[4],y=s[7],R=s[2],C=s[5],L=s[8];return r[0]=o*v+a*M+l*R,r[3]=o*m+a*b+l*C,r[6]=o*p+a*y+l*L,r[1]=c*v+u*M+h*R,r[4]=c*m+u*b+h*C,r[7]=c*p+u*y+h*L,r[2]=d*v+f*M+g*R,r[5]=d*m+f*b+g*C,r[8]=d*p+f*y+g*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const El=new Pt;function Of(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function tl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hm(){const n=tl("canvas");return n.style.display="block",n}const yh={};function Co(n){n in yh||(yh[n]=!0,console.warn(n))}function dm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function fm(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pm(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Bt={enabled:!0,workingColorSpace:no,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Yt&&(n.r=rs(n.r),n.g=rs(n.g),n.b=rs(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Yt&&(n.r=Wr(n.r),n.g=Wr(n.g),n.b=Wr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ss?hl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const bh=[.64,.33,.3,.6,.15,.06],xh=[.2126,.7152,.0722],Mh=[.3127,.329],wh=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Bt.define({[no]:{primaries:bh,whitePoint:Mh,transfer:hl,toXYZ:wh,fromXYZ:Sh,luminanceCoefficients:xh,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:bh,whitePoint:Mh,transfer:Yt,toXYZ:wh,fromXYZ:Sh,luminanceCoefficients:xh,outputColorSpaceConfig:{drawingBufferColorSpace:On}}});let dr;class mm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{dr===void 0&&(dr=tl("canvas")),dr.width=e.width,dr.height=e.height;const i=dr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=dr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=tl("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rs(t[i]/255)*255):t[i]=rs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gm=0;class zf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Al(s[o].image)):r.push(Al(s[o]))}else r=Al(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vm=0;class Rn extends io{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,i=er,s=er,r=Li,o=tr,a=gi,l=os,c=Rn.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Ds(),this.name="",this.source=new zf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case Bc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case Bc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Tf;Rn.DEFAULT_ANISOTROPY=1;class Jt{constructor(e=0,t=0,i=0,s=1){Jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,y=(f+1)/2,R=(p+1)/2,C=(u+d)/4,L=(h+v)/4,A=(g+m)/4;return b>y&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=C/i,r=L/i):y>R?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=C/s,r=A/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=L/r,s=A/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-v)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _m extends io{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new zf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends _m{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Bf extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ym extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class un{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let m=1-a;const p=l*d+c*f+u*g+h*v,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const R=Math.sqrt(b),C=Math.atan2(R,p*M);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}const y=a*M;if(l=l*m+d*y,c=c*m+f*y,u=u*m+g*y,h=h*m+v*y,m===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(e=0,t=0,i=0){T.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(wn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cl=new T,Th=new un;class Ns{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),Zo.subVectors(this.max,co),fr.subVectors(e.a,co),pr.subVectors(e.b,co),mr.subVectors(e.c,co),fs.subVectors(pr,fr),ps.subVectors(mr,pr),Bs.subVectors(fr,mr);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Bs.z,Bs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Bs.z,0,-Bs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Bs.y,Bs.x,0];return!Rl(t,fr,pr,mr,Zo)||(t=[1,0,0,0,1,0,0,0,1],!Rl(t,fr,pr,mr,Zo))?!1:(Qo.crossVectors(fs,ps),t=[Qo.x,Qo.y,Qo.z],Rl(t,fr,pr,mr,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Vi=[new T,new T,new T,new T,new T,new T,new T,new T],ci=new T,Jo=new Ns,fr=new T,pr=new T,mr=new T,fs=new T,ps=new T,Bs=new T,co=new T,Zo=new T,Qo=new T,Vs=new T;function Rl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vs.fromArray(n,r);const a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),u=i.dot(Vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const bm=new Ns,uo=new T,Pl=new T;class zi{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):bm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);const t=uo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(uo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(Pl)),this.expandByPoint(uo.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gi=new T,Ll=new T,ea=new T,ms=new T,Dl=new T,ta=new T,Il=new T;class dl{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ll.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(Ll);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=ms.dot(this.direction),l=-ms.dot(ea),c=ms.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ll).addScaledVector(ea,d),f}intersectSphere(e,t){Gi.subVectors(e.center,this.origin);const i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,i,s,r){Dl.subVectors(t,e),ta.subVectors(i,e),Il.crossVectors(Dl,ta);let o=this.direction.dot(Il),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ms.subVectors(this.origin,e);const l=a*this.direction.dot(ta.crossVectors(ms,ta));if(l<0)return null;const c=a*this.direction.dot(Dl.cross(ms));if(c<0||l+c>o)return null;const u=-a*ms.dot(Il);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(e,t,i,s,r,o,a,l,c,u,h,d,f,g,v,m){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,f,g,v,m)}set(e,t,i,s,r,o,a,l,c,u,h,d,f,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,Mm)}lookAt(e,t,i){const s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),gs.crossVectors(i,jn),gs.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),gs.crossVectors(i,jn)),gs.normalize(),na.crossVectors(jn,gs),s[0]=gs.x,s[4]=na.x,s[8]=jn.x,s[1]=gs.y,s[5]=na.y,s[9]=jn.y,s[2]=gs.z,s[6]=na.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],b=i[7],y=i[11],R=i[15],C=s[0],L=s[4],A=s[8],S=s[12],x=s[1],P=s[5],O=s[9],V=s[13],F=s[2],W=s[6],$=s[10],Z=s[14],k=s[3],q=s[7],U=s[11],ee=s[15];return r[0]=o*C+a*x+l*F+c*k,r[4]=o*L+a*P+l*W+c*q,r[8]=o*A+a*O+l*$+c*U,r[12]=o*S+a*V+l*Z+c*ee,r[1]=u*C+h*x+d*F+f*k,r[5]=u*L+h*P+d*W+f*q,r[9]=u*A+h*O+d*$+f*U,r[13]=u*S+h*V+d*Z+f*ee,r[2]=g*C+v*x+m*F+p*k,r[6]=g*L+v*P+m*W+p*q,r[10]=g*A+v*O+m*$+p*U,r[14]=g*S+v*V+m*Z+p*ee,r[3]=M*C+b*x+y*F+R*k,r[7]=M*L+b*P+y*W+R*q,r[11]=M*A+b*O+y*$+R*U,r[15]=M*S+b*V+y*Z+R*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*f-i*l*f)+v*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+i*o*f+r*a*u-i*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=h*m*c-v*d*c+v*l*f-a*m*f-h*l*p+a*d*p,b=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,y=u*v*c-g*h*c+g*a*f-o*v*f-u*a*p+o*h*p,R=g*h*l-u*v*l-g*a*d+o*v*d+u*a*m-o*h*m,C=t*M+i*b+s*y+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/C;return e[0]=M*L,e[1]=(v*d*r-h*m*r-v*s*f+i*m*f+h*s*p-i*d*p)*L,e[2]=(a*m*r-v*l*r+v*s*c-i*m*c-a*s*p+i*l*p)*L,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*f-i*l*f)*L,e[4]=b*L,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*L,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*L,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*L,e[8]=y*L,e[9]=(g*h*r-u*v*r-g*i*f+t*v*f+u*i*p-t*h*p)*L,e[10]=(o*v*r-g*a*r+g*i*c-t*v*c-o*i*p+t*a*p)*L,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*f-t*a*f)*L,e[12]=R*L,e[13]=(u*v*s-g*h*s+g*i*d-t*v*d-u*i*m+t*h*m)*L,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*m-t*a*m)*L,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*d+t*a*d)*L,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,v=o*u,m=o*h,p=a*h,M=l*c,b=l*u,y=l*h,R=i.x,C=i.y,L=i.z;return s[0]=(1-(v+p))*R,s[1]=(f+y)*R,s[2]=(g-b)*R,s[3]=0,s[4]=(f-y)*C,s[5]=(1-(d+p))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+b)*L,s[9]=(m-M)*L,s[10]=(1-(d+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=gr.set(s[0],s[1],s[2]).length();const o=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ui.copy(this);const c=1/r,u=1/o,h=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=u,ui.elements[5]*=u,ui.elements[6]*=u,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ss){const l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s);let f,g;if(a===ss)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===el)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ss){const l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(o-r),d=(t+e)*c,f=(i+s)*u;let g,v;if(a===ss)g=(o+r)*h,v=-2*h;else if(a===el)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const gr=new T,ui=new Et,xm=new T(0,0,0),Mm=new T(1,1,1),gs=new T,na=new T,jn=new T,Eh=new Et,Ah=new un;class Vn{constructor(e=0,t=0,i=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(wn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class Gu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wm=0;const Ch=new T,vr=new un,Hi=new Et,ia=new T,ho=new T,Sm=new T,Tm=new un,Rh=new T(1,0,0),Ph=new T(0,1,0),Lh=new T(0,0,1),Dh={type:"added"},Em={type:"removed"},_r={type:"childadded",child:null},Ul={type:"childremoved",child:null};class Qt extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new T,t=new Vn,i=new un,s=new T(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Pt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(Rh,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rh,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ia.copy(e):ia.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ho,ia,this.up):Hi.lookAt(ia,ho,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Hi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Em),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,Sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Qt.DEFAULT_UP=new T(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new T,Wi=new T,Nl=new T,qi=new T,yr=new T,br=new T,Ih=new T,Fl=new T,kl=new T,Ol=new T,zl=new Jt,Bl=new Jt,Vl=new Jt;class ii{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hi.subVectors(e,t),s.cross(hi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hi.subVectors(s,t),Wi.subVectors(i,t),Nl.subVectors(e,t);const o=hi.dot(hi),a=hi.dot(Wi),l=hi.dot(Nl),c=Wi.dot(Wi),u=Wi.dot(Nl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return zl.setScalar(0),Bl.setScalar(0),Vl.setScalar(0),zl.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,i),Vl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zl,r.x),o.addScaledVector(Bl,r.y),o.addScaledVector(Vl,r.z),o}static isFrontFacing(e,t,i,s){return hi.subVectors(i,t),Wi.subVectors(e,t),hi.cross(Wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),hi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ii.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;yr.subVectors(s,i),br.subVectors(r,i),Fl.subVectors(e,i);const l=yr.dot(Fl),c=br.dot(Fl);if(l<=0&&c<=0)return t.copy(i);kl.subVectors(e,s);const u=yr.dot(kl),h=br.dot(kl);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(yr,o);Ol.subVectors(e,r);const f=yr.dot(Ol),g=br.dot(Ol);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(br,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Ih.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Ih,a);const p=1/(m+v+d);return o=v*p,a=d*p,t.copy(i).addScaledVector(yr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},sa={h:0,s:0,l:0};function Gl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class he{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Bt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Bt.workingColorSpace){if(e=um(e,1),t=wn(t,0,1),i=wn(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Gl(o,r,e+1/3),this.g=Gl(o,r,e),this.b=Gl(o,r,e-1/3)}return Bt.toWorkingColorSpace(this,s),this}setStyle(e,t=On){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=On){const i=Vf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return Bt.fromWorkingColorSpace(Ln.copy(this),e),Math.round(wn(Ln.r*255,0,255))*65536+Math.round(wn(Ln.g*255,0,255))*256+Math.round(wn(Ln.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.fromWorkingColorSpace(Ln.copy(this),t);const i=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Bt.workingColorSpace){return Bt.fromWorkingColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=On){Bt.fromWorkingColorSpace(Ln.copy(this),e);const t=Ln.r,i=Ln.g,s=Ln.b;return e!==On?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(sa);const i=Tl(vs.h,sa.h,t),s=Tl(vs.s,sa.s,t),r=Tl(vs.l,sa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new he;he.NAMES=Vf;let Am=0;class Fs extends io{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ds(),this.name="",this.blending=nr,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Pc,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rc&&(i.blendSrc=this.blendSrc),this.blendDst!==Pc&&(i.blendDst=this.blendDst),this.blendEquation!==Zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class on extends Fs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new T,ra=new Ve;class en{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fu,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fu&&(e.usage=this.usage),e}}class Gf extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Hf extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ut extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Cm=0;const Qn=new Et,Hl=new Qt,xr=new T,$n=new Ns,fo=new Ns,Mn=new T;class sn extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Of(e)?Hf:Gf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Pt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors($n.min,fo.min),$n.expandByPoint(Mn),Mn.addVectors($n.max,fo.max),$n.expandByPoint(Mn)):($n.expandByPoint(fo.min),$n.expandByPoint(fo.max))}$n.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(xr.fromBufferAttribute(e,c),Mn.add(xr)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new T,l[A]=new T;const c=new T,u=new T,h=new T,d=new Ve,f=new Ve,g=new Ve,v=new T,m=new T;function p(A,S,x){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,x),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,x),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),a[A].add(v),a[S].add(v),a[x].add(v),l[A].add(m),l[S].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,S=M.length;A<S;++A){const x=M[A],P=x.start,O=x.count;for(let V=P,F=P+O;V<F;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const b=new T,y=new T,R=new T,C=new T;function L(A){R.fromBufferAttribute(s,A),C.copy(R);const S=a[A];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(C,S);const P=y.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,P)}for(let A=0,S=M.length;A<S;++A){const x=M[A],P=x.start,O=x.count;for(let V=P,F=P+O;V<F;V+=3)L(e.getX(V+0)),L(e.getX(V+1)),L(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,u=new T,h=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new en(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uh=new Et,Gs=new dl,oa=new zi,Nh=new T,aa=new T,la=new T,ca=new T,Wl=new T,ua=new T,Fh=new T,ha=new T;class dt extends Qt{constructor(e=new sn,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Wl.fromBufferAttribute(h,e),o?ua.addScaledVector(Wl,u):ua.addScaledVector(Wl.sub(t),u))}t.add(ua)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(oa.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(oa,Nh)===null||Gs.origin.distanceToSquared(Nh)>(e.far-e.near)**2))&&(Uh.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Uh),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,R=b;y<R;y+=3){const C=a.getX(y),L=a.getX(y+1),A=a.getX(y+2);s=da(this,p,e,i,c,u,h,C,L,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=da(this,o,e,i,c,u,h,M,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,R=b;y<R;y+=3){const C=y,L=y+1,A=y+2;s=da(this,p,e,i,c,u,h,C,L,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const M=m,b=m+1,y=m+2;s=da(this,o,e,i,c,u,h,M,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Rm(n,e,t,i,s,r,o,a){let l;if(e.side===In?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Fi,a),l===null)return null;ha.copy(a),ha.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ha);return c<t.near||c>t.far?null:{distance:c,point:ha.clone(),object:n}}function da(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,aa),n.getVertexPosition(l,la),n.getVertexPosition(c,ca);const u=Rm(n,e,t,i,aa,la,ca,Fh);if(u){const h=new T;ii.getBarycoord(Fh,aa,la,ca,h),s&&(u.uv=ii.getInterpolatedAttribute(s,a,l,c,h,new Ve)),r&&(u.uv1=ii.getInterpolatedAttribute(r,a,l,c,h,new Ve)),o&&(u.normal=ii.getInterpolatedAttribute(o,a,l,c,h,new T),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new T,materialIndex:0};ii.getNormal(aa,la,ca,d.normal),u.face=d,u.barycoord=h}return u}class so extends sn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function g(v,m,p,M,b,y,R,C,L,A,S){const x=y/L,P=R/A,O=y/2,V=R/2,F=C/2,W=L+1,$=A+1;let Z=0,k=0;const q=new T;for(let U=0;U<$;U++){const ee=U*P-V;for(let ne=0;ne<W;ne++){const Ce=ne*x-O;q[v]=Ce*M,q[m]=ee*b,q[p]=F,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[p]=C>0?1:-1,u.push(q.x,q.y,q.z),h.push(ne/L),h.push(1-U/A),Z+=1}}for(let U=0;U<A;U++)for(let ee=0;ee<L;ee++){const ne=d+ee+W*U,Ce=d+ee+W*(U+1),H=d+(ee+1)+W*(U+1),Q=d+(ee+1)+W*U;l.push(ne,Ce,Q),l.push(Ce,H,Q),k+=6}a.addGroup(f,k,S),f+=k,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new so(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Fn(n){const e={};for(let t=0;t<n.length;t++){const i=Qr(n[t]);for(const s in i)e[s]=i[s]}return e}function Pm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}const sr={clone:Qr,merge:Fn};var Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends Fs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class qf extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ss}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _s=new T,kh=new Ve,Oh=new Ve;class Kn extends qf{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pu*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Oh),t.subVectors(Oh,kh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Mr=-90,wr=1;class Im extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kn(Mr,wr,e,t);s.layers=this.layers,this.add(s);const r=new Kn(Mr,wr,e,t);r.layers=this.layers,this.add(r);const o=new Kn(Mr,wr,e,t);o.layers=this.layers,this.add(o);const a=new Kn(Mr,wr,e,t);a.layers=this.layers,this.add(a);const l=new Kn(Mr,wr,e,t);l.layers=this.layers,this.add(l);const c=new Kn(Mr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===ss)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===el)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xf extends Rn{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Yr,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Um extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Li}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new so(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Ii});r.uniforms.tEquirect.value=t;const o=new dt(s,r),a=t.minFilter;return t.minFilter===tr&&(t.minFilter=Li),new Im(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const ql=new T,Nm=new T,Fm=new Pt;class Ys{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ql.subVectors(i,t).cross(Nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ql),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Fm.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hs=new zi,fa=new T;class Hu{constructor(e=new Ys,t=new Ys,i=new Ys,s=new Ys,r=new Ys,o=new Ys){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ss){const i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],M=s[13],b=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,m-f,y-p).normalize(),i[1].setComponents(l+r,d+c,m+f,y+p).normalize(),i[2].setComponents(l+o,d+u,m+g,y+M).normalize(),i[3].setComponents(l-o,d-u,m-g,y-M).normalize(),i[4].setComponents(l-a,d-h,m-v,y-b).normalize(),t===ss)i[5].setComponents(l+a,d+h,m+v,y+b).normalize();else if(t===el)i[5].setComponents(a,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function km(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class qo extends sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const M=p*d-o;for(let b=0;b<c;b++){const y=b*h-r;g.push(y,-M,0),v.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const b=M+c*p,y=M+c*(p+1),R=M+1+c*(p+1),C=M+1+c*p;f.push(b,y,C),f.push(y,R,C)}this.setIndex(f),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qo(e.width,e.height,e.widthSegments,e.heightSegments)}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Fg=`struct PhysicalMaterial {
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
}`,kg=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ov=`#ifdef USE_NORMALMAP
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
#endif`,av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_v=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mv=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sv=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ov=`uniform sampler2D t2D;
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`#include <common>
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
}`,Wv=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,Xv=`#define DISTANCE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Qv=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,t1=`#define MATCAP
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
}`,n1=`#define MATCAP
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
}`,i1=`#define NORMAL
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
}`,s1=`#define NORMAL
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
}`,r1=`#define PHONG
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
}`,o1=`#define PHONG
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
}`,a1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,u1=`#define TOON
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
}`,h1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,m1=`uniform float rotation;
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
}`,g1=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Om,alphahash_pars_fragment:zm,alphamap_fragment:Bm,alphamap_pars_fragment:Vm,alphatest_fragment:Gm,alphatest_pars_fragment:Hm,aomap_fragment:Wm,aomap_pars_fragment:qm,batching_pars_vertex:Xm,batching_vertex:jm,begin_vertex:$m,beginnormal_vertex:Ym,bsdfs:Km,iridescence_fragment:Jm,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:tg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:og,common:ag,cube_uv_reflection_fragment:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:ug,displacementmap_vertex:hg,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:vg,envmap_pars_fragment:_g,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Pg,envmap_vertex:bg,fog_vertex:xg,fog_pars_vertex:Mg,fog_fragment:wg,fog_pars_fragment:Sg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Eg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Cg,lights_pars_begin:Rg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Ug,lights_physical_fragment:Ng,lights_physical_pars_fragment:Fg,lights_fragment_begin:kg,lights_fragment_maps:Og,lights_fragment_end:zg,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Hg,map_fragment:Wg,map_pars_fragment:qg,map_particle_fragment:Xg,map_particle_pars_fragment:jg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Yg,morphinstance_vertex:Kg,morphcolor_vertex:Jg,morphnormal_vertex:Zg,morphtarget_pars_vertex:Qg,morphtarget_vertex:ev,normal_fragment_begin:tv,normal_fragment_maps:nv,normal_pars_fragment:iv,normal_pars_vertex:sv,normal_vertex:rv,normalmap_pars_fragment:ov,clearcoat_normal_fragment_begin:av,clearcoat_normal_fragment_maps:lv,clearcoat_pars_fragment:cv,iridescence_pars_fragment:uv,opaque_fragment:hv,packing:dv,premultiplied_alpha_fragment:fv,project_vertex:pv,dithering_fragment:mv,dithering_pars_fragment:gv,roughnessmap_fragment:vv,roughnessmap_pars_fragment:_v,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:bv,shadowmap_vertex:xv,shadowmask_pars_fragment:Mv,skinbase_vertex:wv,skinning_pars_vertex:Sv,skinning_vertex:Tv,skinnormal_vertex:Ev,specularmap_fragment:Av,specularmap_pars_fragment:Cv,tonemapping_fragment:Rv,tonemapping_pars_fragment:Pv,transmission_fragment:Lv,transmission_pars_fragment:Dv,uv_pars_fragment:Iv,uv_pars_vertex:Uv,uv_vertex:Nv,worldpos_vertex:Fv,background_vert:kv,background_frag:Ov,backgroundCube_vert:zv,backgroundCube_frag:Bv,cube_vert:Vv,cube_frag:Gv,depth_vert:Hv,depth_frag:Wv,distanceRGBA_vert:qv,distanceRGBA_frag:Xv,equirect_vert:jv,equirect_frag:$v,linedashed_vert:Yv,linedashed_frag:Kv,meshbasic_vert:Jv,meshbasic_frag:Zv,meshlambert_vert:Qv,meshlambert_frag:e1,meshmatcap_vert:t1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:s1,meshphong_vert:r1,meshphong_frag:o1,meshphysical_vert:a1,meshphysical_frag:l1,meshtoon_vert:c1,meshtoon_frag:u1,points_vert:h1,points_frag:d1,shadow_vert:f1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},Ze={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Ei={basic:{uniforms:Fn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Fn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new he(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Fn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Fn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Fn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new he(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Fn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Fn([Ze.points,Ze.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Fn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Fn([Ze.common,Ze.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Fn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Fn([Ze.sprite,Ze.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:Fn([Ze.common,Ze.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:Fn([Ze.lights,Ze.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Ei.physical={uniforms:Fn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const pa={r:0,b:0,g:0},Ws=new Vn,v1=new Et;function _1(n,e,t,i,s,r,o){const a=new he(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function v(M){let b=!1;const y=g(M);y===null?p(a,l):y&&y.isColor&&(p(y,1),b=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,b){const y=g(b);y&&(y.isCubeTexture||y.mapping===ul)?(u===void 0&&(u=new dt(new so(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Qr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ws.copy(b.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(Ws)),u.material.toneMapped=Bt.getTransfer(y.colorSpace)!==Yt,(h!==y||d!==y.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,d=y.version,f=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new dt(new qo(2,2),new yn({name:"BackgroundMaterial",uniforms:Qr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(y.colorSpace)!==Yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(pa,Wf(n)),i.buffers.color.setClear(pa.r,pa.g,pa.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:m}}function y1(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(x,P,O,V,F){let W=!1;const $=h(V,O,P);r!==$&&(r=$,c(r.object)),W=f(x,V,O,F),W&&g(x,V,O,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(x,P,O,V),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function h(x,P,O){const V=O.wireframe===!0;let F=i[x.id];F===void 0&&(F={},i[x.id]=F);let W=F[P.id];W===void 0&&(W={},F[P.id]=W);let $=W[V];return $===void 0&&($=d(l()),W[V]=$),$}function d(x){const P=[],O=[],V=[];for(let F=0;F<t;F++)P[F]=0,O[F]=0,V[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:V,object:x,attributes:{},index:null}}function f(x,P,O,V){const F=r.attributes,W=P.attributes;let $=0;const Z=O.getAttributes();for(const k in Z)if(Z[k].location>=0){const U=F[k];let ee=W[k];if(ee===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(ee=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(ee=x.instanceColor)),U===void 0||U.attribute!==ee||ee&&U.data!==ee.data)return!0;$++}return r.attributesNum!==$||r.index!==V}function g(x,P,O,V){const F={},W=P.attributes;let $=0;const Z=O.getAttributes();for(const k in Z)if(Z[k].location>=0){let U=W[k];U===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(U=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(U=x.instanceColor));const ee={};ee.attribute=U,U&&U.data&&(ee.data=U.data),F[k]=ee,$++}r.attributes=F,r.attributesNum=$,r.index=V}function v(){const x=r.newAttributes;for(let P=0,O=x.length;P<O;P++)x[P]=0}function m(x){p(x,0)}function p(x,P){const O=r.newAttributes,V=r.enabledAttributes,F=r.attributeDivisors;O[x]=1,V[x]===0&&(n.enableVertexAttribArray(x),V[x]=1),F[x]!==P&&(n.vertexAttribDivisor(x,P),F[x]=P)}function M(){const x=r.newAttributes,P=r.enabledAttributes;for(let O=0,V=P.length;O<V;O++)P[O]!==x[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function b(x,P,O,V,F,W,$){$===!0?n.vertexAttribIPointer(x,P,O,F,W):n.vertexAttribPointer(x,P,O,V,F,W)}function y(x,P,O,V){v();const F=V.attributes,W=O.getAttributes(),$=P.defaultAttributeValues;for(const Z in W){const k=W[Z];if(k.location>=0){let q=F[Z];if(q===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(q=x.instanceColor)),q!==void 0){const U=q.normalized,ee=q.itemSize,ne=e.get(q);if(ne===void 0)continue;const Ce=ne.buffer,H=ne.type,Q=ne.bytesPerElement,j=H===n.INT||H===n.UNSIGNED_INT||q.gpuType===Nu;if(q.isInterleavedBufferAttribute){const ie=q.data,pe=ie.stride,we=q.offset;if(ie.isInstancedInterleavedBuffer){for(let Le=0;Le<k.locationSize;Le++)p(k.location+Le,ie.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Le=0;Le<k.locationSize;Le++)m(k.location+Le);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let Le=0;Le<k.locationSize;Le++)b(k.location+Le,ee/k.locationSize,H,U,pe*Q,(we+ee/k.locationSize*Le)*Q,j)}else{if(q.isInstancedBufferAttribute){for(let ie=0;ie<k.locationSize;ie++)p(k.location+ie,q.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ie=0;ie<k.locationSize;ie++)m(k.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let ie=0;ie<k.locationSize;ie++)b(k.location+ie,ee/k.locationSize,H,U,ee*Q,ee/k.locationSize*ie*Q,j)}}else if($!==void 0){const U=$[Z];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(k.location,U);break;case 3:n.vertexAttrib3fv(k.location,U);break;case 4:n.vertexAttrib4fv(k.location,U);break;default:n.vertexAttrib1fv(k.location,U)}}}}M()}function R(){A();for(const x in i){const P=i[x];for(const O in P){const V=P[O];for(const F in V)u(V[F].object),delete V[F];delete P[O]}delete i[x]}}function C(x){if(i[x.id]===void 0)return;const P=i[x.id];for(const O in P){const V=P[O];for(const F in V)u(V[F].object),delete V[F];delete P[O]}delete i[x.id]}function L(x){for(const P in i){const O=i[P];if(O[x.id]===void 0)continue;const V=O[x.id];for(const F in V)u(V[F].object),delete V[F];delete O[x.id]}}function A(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function b1(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function x1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==gi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const A=L===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==os&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Di&&!A)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:R,maxSamples:C}}function M1(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Ys,a=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const M=r?0:i,b=M*4;let y=p.clippingState||null;l.value=y,y=u(g,d,b,f);for(let R=0;R!==b;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==v;++b,y+=4)o.copy(h[b]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function w1(n){let e=new WeakMap;function t(o,a){return a===Oc?o.mapping=Yr:a===zc&&(o.mapping=Kr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Oc||a===zc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Um(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Wu extends qf{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const zr=4,zh=[.125,.215,.35,.446,.526,.582],Qs=20,Xl=new Wu,Bh=new he;let jl=null,$l=0,Yl=0,Kl=!1;const Ks=(1+Math.sqrt(5))/2,Sr=1/Ks,Vh=[new T(-Ks,Sr,0),new T(Ks,Sr,0),new T(-Sr,0,Ks),new T(Sr,0,Ks),new T(0,Ks,-Sr),new T(0,Ks,Sr),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Gh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){jl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jl,$l,Yl),this._renderer.xr.enabled=Kl,e.scissorTest=!1,ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yr||e.mapping===Kr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Li,minFilter:Li,generateMipmaps:!1,type:Ui,format:gi,colorSpace:no,depthBuffer:!1},s=Hh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S1(r)),this._blurMaterial=T1(r,e,t)}return s}_compileMaterial(e){const t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,Xl)}_sceneToCubeUV(e,t,i,s){const a=new Kn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Bh),u.toneMapping=Ls,u.autoClear=!1;const f=new on({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),g=new dt(new so,f);let v=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Bh),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const b=this._cubeSize;ma(s,M*b,p>2?b:0,b,b),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Yr||e.mapping===Kr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ma(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Xl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vh[(s-r-1)%Vh.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new dt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Qs;m>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qs}`);const p=[];let M=0;for(let L=0;L<Qs;++L){const A=L/v,S=Math.exp(-A*A/2);p.push(S),L===0?M+=S:L<m&&(M+=2*S)}for(let L=0;L<p.length;L++)p[L]=p[L]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;const y=this._sizeLods[s],R=3*y*(s>b-zr?s-b+zr:0),C=4*(this._cubeSize-y);ma(t,R,C,3*y,2*y),l.setRenderTarget(t),l.render(h,Xl)}}function S1(n){const e=[],t=[],i=[];let s=n;const r=n-zr+1+zh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>n-zr?l=zh[o-n+zr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let C=0;C<f;C++){const L=C%3*2/3-1,A=C>2?0:-1,S=[L,A,0,L+2/3,A,0,L+2/3,A+1,0,L,A,0,L+2/3,A+1,0,L,A+1,0];M.set(S,v*g*C),b.set(d,m*g*C);const x=[C,C,C,C,C,C];y.set(x,p*g*C)}const R=new sn;R.setAttribute("position",new en(M,v)),R.setAttribute("uv",new en(b,m)),R.setAttribute("faceIndex",new en(y,p)),e.push(R),s>zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Hh(n,e,t){const i=new oi(n,e,t);return i.texture.mapping=ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ma(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function T1(n,e,t){const i=new Float32Array(Qs),s=new T(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qu(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Wh(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qu(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function qh(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function qu(){return`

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
	`}function E1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Oc||l===zc,u=l===Yr||l===Kr;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Gh(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Gh(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function A1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function C1(n,e,t,i){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let b=0,y=M.length;b<y;b+=3){const R=M[b+0],C=M[b+1],L=M[b+2];d.push(R,C,C,L,L,R)}}else if(g!==void 0){const M=g.array;v=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){const R=b+0,C=b+1,L=b+2;d.push(R,C,C,L,L,R)}}else return;const m=new(Of(d)?Hf:Gf)(d,1);m.version=v;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function R1(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function h(d,f,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*v[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function P1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function L1(n,e,t){const i=new WeakMap,s=new Jt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let S=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const C=new Float32Array(y*R*4*h),L=new Bf(C,y,R,h);L.type=Di,L.needsUpdate=!0;const A=b*4;for(let x=0;x<h;x++){const P=m[x],O=p[x],V=M[x],F=y*R*4*x;for(let W=0;W<P.count;W++){const $=W*A;f===!0&&(s.fromBufferAttribute(P,W),C[F+$+0]=s.x,C[F+$+1]=s.y,C[F+$+2]=s.z,C[F+$+3]=0),g===!0&&(s.fromBufferAttribute(O,W),C[F+$+4]=s.x,C[F+$+5]=s.y,C[F+$+6]=s.z,C[F+$+7]=0),v===!0&&(s.fromBufferAttribute(V,W),C[F+$+8]=s.x,C[F+$+9]=s.y,C[F+$+10]=s.z,C[F+$+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:L,size:new Ve(y,R)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function D1(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class $f extends Rn{constructor(e,t,i,s,r,o,a,l,c,u=Hr){if(u!==Hr&&u!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Hr&&(i=ir),i===void 0&&u===Zr&&(i=Jr),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:zn,this.minFilter=l!==void 0?l:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Yf=new Rn,Xh=new $f(1,1),Kf=new Bf,Jf=new ym,Zf=new Xf,jh=[],$h=[],Yh=new Float32Array(16),Kh=new Float32Array(9),Jh=new Float32Array(4);function ro(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=jh[s];if(r===void 0&&(r=new Float32Array(s),jh[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fl(n,e){let t=$h[e];t===void 0&&(t=new Int32Array(e),$h[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function I1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function U1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function N1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function F1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function k1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;Jh.set(i),n.uniformMatrix2fv(this.addr,!1,Jh),xn(t,i)}}function O1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;Kh.set(i),n.uniformMatrix3fv(this.addr,!1,Kh),xn(t,i)}}function z1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;Yh.set(i),n.uniformMatrix4fv(this.addr,!1,Yh),xn(t,i)}}function B1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function V1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function G1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function H1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function W1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function q1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function X1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function j1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function $1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Xh.compareFunction=kf,r=Xh):r=Yf,t.setTexture2D(e||r,s)}function Y1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jf,s)}function K1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Zf,s)}function J1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Kf,s)}function Z1(n){switch(n){case 5126:return I1;case 35664:return U1;case 35665:return N1;case 35666:return F1;case 35674:return k1;case 35675:return O1;case 35676:return z1;case 5124:case 35670:return B1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return W1;case 36294:return q1;case 36295:return X1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return $1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return J1}}function Q1(n,e){n.uniform1fv(this.addr,e)}function e_(n,e){const t=ro(e,this.size,2);n.uniform2fv(this.addr,t)}function t_(n,e){const t=ro(e,this.size,3);n.uniform3fv(this.addr,t)}function n_(n,e){const t=ro(e,this.size,4);n.uniform4fv(this.addr,t)}function i_(n,e){const t=ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function s_(n,e){const t=ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function r_(n,e){const t=ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function o_(n,e){n.uniform1iv(this.addr,e)}function a_(n,e){n.uniform2iv(this.addr,e)}function l_(n,e){n.uniform3iv(this.addr,e)}function c_(n,e){n.uniform4iv(this.addr,e)}function u_(n,e){n.uniform1uiv(this.addr,e)}function h_(n,e){n.uniform2uiv(this.addr,e)}function d_(n,e){n.uniform3uiv(this.addr,e)}function f_(n,e){n.uniform4uiv(this.addr,e)}function p_(n,e,t){const i=this.cache,s=e.length,r=fl(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Yf,r[o])}function m_(n,e,t){const i=this.cache,s=e.length,r=fl(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jf,r[o])}function g_(n,e,t){const i=this.cache,s=e.length,r=fl(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zf,r[o])}function v_(n,e,t){const i=this.cache,s=e.length,r=fl(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Kf,r[o])}function __(n){switch(n){case 5126:return Q1;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return u_;case 36294:return h_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return v_}}class y_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Z1(t.type)}}class b_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=__(t.type)}}class x_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Jl=/(\w+)(\])?(\[|\.)?/g;function Zh(n,e){n.seq.push(e),n.map[e.id]=e}function M_(n,e,t){const i=n.name,s=i.length;for(Jl.lastIndex=0;;){const r=Jl.exec(i),o=Jl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zh(t,c===void 0?new y_(a,n,e):new b_(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new x_(a),Zh(t,h)),t=h}}}class Ka{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);M_(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Qh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const w_=37297;let S_=0;function T_(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const ed=new Pt;function E_(n){Bt._getMatrix(ed,Bt.workingColorSpace,n);const e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(n)){case hl:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function td(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+T_(n.getShaderSource(e),o)}else return s}function A_(n,e){const t=E_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C_(n,e){let t;switch(e){case bf:t="Linear";break;case xf:t="Reinhard";break;case Mf:t="Cineon";break;case Uu:t="ACESFilmic";break;case wf:t="AgX";break;case Sf:t="Neutral";break;case Q0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ga=new T;function R_(){Bt.getLuminanceCoefficients(ga);const n=ga.x.toFixed(4),e=ga.y.toFixed(4),t=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function L_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ro(n){return n!==""}function nd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function id(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(n){return n.replace(I_,N_)}const U_=new Map;function N_(n,e){let t=Lt[e];if(t===void 0){const i=U_.get(e);if(i!==void 0)t=Lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return mu(t)}const F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(n){return n.replace(F_,k_)}function k_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function O_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_f?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===D0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function z_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yr:case Kr:e="ENVMAP_TYPE_CUBE";break;case ul:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Kr:e="ENVMAP_MODE_REFRACTION";break}return e}function V_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yf:e="ENVMAP_BLENDING_MULTIPLY";break;case J0:e="ENVMAP_BLENDING_MIX";break;case Z0:e="ENVMAP_BLENDING_ADD";break}return e}function G_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function H_(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=O_(t),c=z_(t),u=B_(t),h=V_(t),d=G_(t),f=P_(t),g=L_(r),v=s.createProgram();let m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ro).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ro).join(`
`),p.length>0&&(p+=`
`)):(m=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ls?"#define TONE_MAPPING":"",t.toneMapping!==Ls?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Ls?C_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,A_("linearToOutputTexel",t.outputColorSpace),R_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ro).join(`
`)),o=mu(o),o=nd(o,t),o=id(o,t),a=mu(a),a=nd(a,t),a=id(a,t),o=sd(o),a=sd(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=M+m+o,y=M+p+a,R=Qh(s,s.VERTEX_SHADER,b),C=Qh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(P){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(v).trim(),V=s.getShaderInfoLog(R).trim(),F=s.getShaderInfoLog(C).trim();let W=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,R,C);else{const Z=td(s,R,"vertex"),k=td(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+Z+`
`+k)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||F==="")&&($=!1);$&&(P.diagnostics={runnable:W,programLog:O,vertexShader:{log:V,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(R),s.deleteShader(C),A=new Ka(s,v),S=D_(s,v)}let A;this.getUniforms=function(){return A===void 0&&L(this),A};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,w_)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}let W_=0;class q_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new X_(e),t.set(e,i)),i}}class X_{constructor(e){this.id=W_++,this.code=e,this.usedTimes=0}}function j_(n,e,t,i,s,r,o){const a=new Gu,l=new q_,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,P,O,V){const F=O.fog,W=V.geometry,$=S.isMeshStandardMaterial?O.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||$),k=Z&&Z.mapping===ul?Z.image.height:null,q=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const U=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=U!==void 0?U.length:0;let ne=0;W.morphAttributes.position!==void 0&&(ne=1),W.morphAttributes.normal!==void 0&&(ne=2),W.morphAttributes.color!==void 0&&(ne=3);let Ce,H,Q,j;if(q){const Xe=Ei[q];Ce=Xe.vertexShader,H=Xe.fragmentShader}else Ce=S.vertexShader,H=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);const ie=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),we=V.isInstancedMesh===!0,Le=V.isBatchedMesh===!0,je=!!S.map,ze=!!S.matcap,_e=!!Z,K=!!S.aoMap,ot=!!S.lightMap,it=!!S.bumpMap,Pe=!!S.normalMap,Re=!!S.displacementMap,qe=!!S.emissiveMap,$e=!!S.metalnessMap,I=!!S.roughnessMap,E=S.anisotropy>0,te=S.clearcoat>0,oe=S.dispersion>0,re=S.iridescence>0,ce=S.sheen>0,Te=S.transmission>0,be=E&&!!S.anisotropyMap,Ue=te&&!!S.clearcoatMap,st=te&&!!S.clearcoatNormalMap,Me=te&&!!S.clearcoatRoughnessMap,Ie=re&&!!S.iridescenceMap,Fe=re&&!!S.iridescenceThicknessMap,Oe=ce&&!!S.sheenColorMap,Ee=ce&&!!S.sheenRoughnessMap,Ke=!!S.specularMap,de=!!S.specularColorMap,Qe=!!S.specularIntensityMap,Y=Te&&!!S.transmissionMap,Ne=Te&&!!S.thicknessMap,se=!!S.gradientMap,xe=!!S.alphaMap,fe=S.alphaTest>0,J=!!S.alphaHash,me=!!S.extensions;let Je=Ls;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Je=n.toneMapping);const ft={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:Ce,fragmentShader:H,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Le,batchingColor:Le&&V._colorsTexture!==null,instancing:we,instancingColor:we&&V.instanceColor!==null,instancingMorph:we&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:no,alphaToCoverage:!!S.alphaToCoverage,map:je,matcap:ze,envMap:_e,envMapMode:_e&&Z.mapping,envMapCubeUVHeight:k,aoMap:K,lightMap:ot,bumpMap:it,normalMap:Pe,displacementMap:d&&Re,emissiveMap:qe,normalMapObjectSpace:Pe&&S.normalMapType===nm,normalMapTangentSpace:Pe&&S.normalMapType===Ff,metalnessMap:$e,roughnessMap:I,anisotropy:E,anisotropyMap:be,clearcoat:te,clearcoatMap:Ue,clearcoatNormalMap:st,clearcoatRoughnessMap:Me,dispersion:oe,iridescence:re,iridescenceMap:Ie,iridescenceThicknessMap:Fe,sheen:ce,sheenColorMap:Oe,sheenRoughnessMap:Ee,specularMap:Ke,specularColorMap:de,specularIntensityMap:Qe,transmission:Te,transmissionMap:Y,thicknessMap:Ne,gradientMap:se,opaque:S.transparent===!1&&S.blending===nr&&S.alphaToCoverage===!1,alphaMap:xe,alphaTest:fe,alphaHash:J,combine:S.combine,mapUv:je&&v(S.map.channel),aoMapUv:K&&v(S.aoMap.channel),lightMapUv:ot&&v(S.lightMap.channel),bumpMapUv:it&&v(S.bumpMap.channel),normalMapUv:Pe&&v(S.normalMap.channel),displacementMapUv:Re&&v(S.displacementMap.channel),emissiveMapUv:qe&&v(S.emissiveMap.channel),metalnessMapUv:$e&&v(S.metalnessMap.channel),roughnessMapUv:I&&v(S.roughnessMap.channel),anisotropyMapUv:be&&v(S.anisotropyMap.channel),clearcoatMapUv:Ue&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(S.sheenRoughnessMap.channel),specularMapUv:Ke&&v(S.specularMap.channel),specularColorMapUv:de&&v(S.specularColorMap.channel),specularIntensityMapUv:Qe&&v(S.specularIntensityMap.channel),transmissionMapUv:Y&&v(S.transmissionMap.channel),thicknessMapUv:Ne&&v(S.thicknessMap.channel),alphaMapUv:xe&&v(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pe||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(je||xe),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:pe,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ne,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:je&&S.map.isVideoTexture===!0&&Bt.getTransfer(S.map.colorSpace)===Yt,decodeVideoTextureEmissive:qe&&S.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(S.emissiveMap.colorSpace)===Yt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gn,flipSided:S.side===In,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:me&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&S.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)x.push(P),x.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(x,S),b(x,S),x.push(n.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function b(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const x=g[S.type];let P;if(x){const O=Ei[x];P=sr.clone(O.uniforms)}else P=S.uniforms;return P}function R(S,x){let P;for(let O=0,V=u.length;O<V;O++){const F=u[O];if(F.cacheKey===x){P=F,++P.usedTimes;break}}return P===void 0&&(P=new H_(n,x,S,r),u.push(P)),P}function C(S){if(--S.usedTimes===0){const x=u.indexOf(S);u[x]=u[u.length-1],u.pop(),S.destroy()}}function L(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:C,releaseShaderCache:L,programs:u,dispose:A}}function $_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Y_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function od(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ad(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,v,m){const p=o(h,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Y_),i.length>1&&i.sort(d||od),s.length>1&&s.sort(d||od)}function u(){for(let h=e,d=n.length;h<d;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function K_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new ad,n.set(i,[o])):s>=r.length?(o=new ad,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function J_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new he};break;case"SpotLight":t={position:new T,direction:new T,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new T,halfWidth:new T,halfHeight:new T};break}return n[e.id]=t,t}}}function Z_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Q_=0;function ey(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ty(n){const e=new J_,t=Z_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new T);const s=new T,r=new Et,o=new Et;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,M=0,b=0,y=0,R=0,C=0,L=0;c.sort(ey);for(let S=0,x=c.length;S<x;S++){const P=c[S],O=P.color,V=P.intensity,F=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*V,h+=O.g*V,d+=O.b*V;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],V);L++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,k=t.get(P);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,i.directionalShadow[f]=k,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=P.shadow.matrix,M++}i.directional[f]=$,f++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(O).multiplyScalar(V),$.distance=F,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[v]=$;const Z=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,Z.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[v]=Z.matrix,P.castShadow){const k=t.get(P);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=W,y++}v++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(O).multiplyScalar(V),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=$,m++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const Z=P.shadow,k=t.get(P);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,k.shadowCameraNear=Z.camera.near,k.shadowCameraFar=Z.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=$,g++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(V),$.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[p]=$,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ze.LTC_FLOAT_1,i.rectAreaLTC2=Ze.LTC_FLOAT_2):(i.rectAreaLTC1=Ze.LTC_HALF_1,i.rectAreaLTC2=Ze.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const A=i.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==R||A.numLightProbes!==L)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=L,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=R,A.numLightProbes=L,i.version=Q_++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const b=c[p];if(b.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(b.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function ld(n){const e=new ty(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ny(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new ld(n),e.set(s,[a])):r>=o.length?(a=new ld(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class Qf extends Fs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class iy extends Fs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`;function oy(n,e,t){let i=new Hu;const s=new Ve,r=new Ve,o=new Jt,a=new Qf({depthPacking:Nf}),l=new iy,c={},u=t.maxTextureSize,h={[Fi]:In,[In]:Fi,[gn]:gn},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_f;let p=this.type;this.render=function(C,L,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const S=n.getRenderTarget(),x=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ii),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=p!==Yi&&this.type===Yi,F=p===Yi&&this.type!==Yi;for(let W=0,$=C.length;W<$;W++){const Z=C[W],k=Z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const q=k.getFrameExtents();if(s.multiply(q),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,k.mapSize.y=r.y)),k.map===null||V===!0||F===!0){const ee=this.type!==Yi?{minFilter:zn,magFilter:zn}:{};k.map!==null&&k.map.dispose(),k.map=new oi(s.x,s.y,ee),k.map.texture.name=Z.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();const U=k.getViewportCount();for(let ee=0;ee<U;ee++){const ne=k.getViewport(ee);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),O.viewport(o),k.updateMatrices(Z,ee),i=k.getFrustum(),y(L,A,k.camera,Z,this.type)}k.isPointLightShadow!==!0&&this.type===Yi&&M(k,A),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,x,P)};function M(C,L){const A=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new oi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(L,null,A,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(L,null,A,f,v,null)}function b(C,L,A,S){let x=null;const P=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)x=P;else if(x=A.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const O=x.uuid,V=L.uuid;let F=c[O];F===void 0&&(F={},c[O]=F);let W=F[V];W===void 0&&(W=x.clone(),F[V]=W,L.addEventListener("dispose",R)),x=W}if(x.visible=L.visible,x.wireframe=L.wireframe,S===Yi?x.side=L.shadowSide!==null?L.shadowSide:L.side:x.side=L.shadowSide!==null?L.shadowSide:h[L.side],x.alphaMap=L.alphaMap,x.alphaTest=L.alphaTest,x.map=L.map,x.clipShadows=L.clipShadows,x.clippingPlanes=L.clippingPlanes,x.clipIntersection=L.clipIntersection,x.displacementMap=L.displacementMap,x.displacementScale=L.displacementScale,x.displacementBias=L.displacementBias,x.wireframeLinewidth=L.wireframeLinewidth,x.linewidth=L.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const O=n.properties.get(x);O.light=A}return x}function y(C,L,A,S,x){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===Yi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);const V=e.update(C),F=C.material;if(Array.isArray(F)){const W=V.groups;for(let $=0,Z=W.length;$<Z;$++){const k=W[$],q=F[k.materialIndex];if(q&&q.visible){const U=b(C,q,S,x);C.onBeforeShadow(n,C,L,A,V,U,k),n.renderBufferDirect(A,null,V,U,C,k),C.onAfterShadow(n,C,L,A,V,U,k)}}}else if(F.visible){const W=b(C,F,S,x);C.onBeforeShadow(n,C,L,A,V,W,null),n.renderBufferDirect(A,null,V,W,C,null),C.onAfterShadow(n,C,L,A,V,W,null)}}const O=C.children;for(let V=0,F=O.length;V<F;V++)y(O[V],L,A,S,x)}function R(C){C.target.removeEventListener("dispose",R);for(const A in c){const S=c[A],x=C.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const ay={[Lc]:Dc,[Ic]:Fc,[Uc]:kc,[$r]:Nc,[Dc]:Lc,[Fc]:Ic,[kc]:Uc,[Nc]:$r};function ly(n,e){function t(){let Y=!1;const Ne=new Jt;let se=null;const xe=new Jt(0,0,0,0);return{setMask:function(fe){se!==fe&&!Y&&(n.colorMask(fe,fe,fe,fe),se=fe)},setLocked:function(fe){Y=fe},setClear:function(fe,J,me,Je,ft){ft===!0&&(fe*=Je,J*=Je,me*=Je),Ne.set(fe,J,me,Je),xe.equals(Ne)===!1&&(n.clearColor(fe,J,me,Je),xe.copy(Ne))},reset:function(){Y=!1,se=null,xe.set(-1,0,0,0)}}}function i(){let Y=!1,Ne=!1,se=null,xe=null,fe=null;return{setReversed:function(J){if(Ne!==J){const me=e.get("EXT_clip_control");Ne?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT);const Je=fe;fe=null,this.setClear(Je)}Ne=J},getReversed:function(){return Ne},setTest:function(J){J?ie(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(J){se!==J&&!Y&&(n.depthMask(J),se=J)},setFunc:function(J){if(Ne&&(J=ay[J]),xe!==J){switch(J){case Lc:n.depthFunc(n.NEVER);break;case Dc:n.depthFunc(n.ALWAYS);break;case Ic:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case Uc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Fc:n.depthFunc(n.GREATER);break;case kc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=J}},setLocked:function(J){Y=J},setClear:function(J){fe!==J&&(Ne&&(J=1-J),n.clearDepth(J),fe=J)},reset:function(){Y=!1,se=null,xe=null,fe=null,Ne=!1}}}function s(){let Y=!1,Ne=null,se=null,xe=null,fe=null,J=null,me=null,Je=null,ft=null;return{setTest:function(Xe){Y||(Xe?ie(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(Xe){Ne!==Xe&&!Y&&(n.stencilMask(Xe),Ne=Xe)},setFunc:function(Xe,Ye,Mt){(se!==Xe||xe!==Ye||fe!==Mt)&&(n.stencilFunc(Xe,Ye,Mt),se=Xe,xe=Ye,fe=Mt)},setOp:function(Xe,Ye,Mt){(J!==Xe||me!==Ye||Je!==Mt)&&(n.stencilOp(Xe,Ye,Mt),J=Xe,me=Ye,Je=Mt)},setLocked:function(Xe){Y=Xe},setClear:function(Xe){ft!==Xe&&(n.clearStencil(Xe),ft=Xe)},reset:function(){Y=!1,Ne=null,se=null,xe=null,fe=null,J=null,me=null,Je=null,ft=null}}}const r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,y=null,R=null,C=null,L=new he(0,0,0),A=0,S=!1,x=null,P=null,O=null,V=null,F=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Z=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),$=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),$=Z>=2);let q=null,U={};const ee=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),Ce=new Jt().fromArray(ee),H=new Jt().fromArray(ne);function Q(Y,Ne,se,xe){const fe=new Uint8Array(4),J=n.createTexture();n.bindTexture(Y,J),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let me=0;me<se;me++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Ne,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(Ne+me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return J}const j={};j[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc($r),it(!1),Pe(ph),ie(n.CULL_FACE),K(Ii);function ie(Y){u[Y]!==!0&&(n.enable(Y),u[Y]=!0)}function pe(Y){u[Y]!==!1&&(n.disable(Y),u[Y]=!1)}function we(Y,Ne){return h[Y]!==Ne?(n.bindFramebuffer(Y,Ne),h[Y]=Ne,Y===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ne),Y===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Le(Y,Ne){let se=f,xe=!1;if(Y){se=d.get(Ne),se===void 0&&(se=[],d.set(Ne,se));const fe=Y.textures;if(se.length!==fe.length||se[0]!==n.COLOR_ATTACHMENT0){for(let J=0,me=fe.length;J<me;J++)se[J]=n.COLOR_ATTACHMENT0+J;se.length=fe.length,xe=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,xe=!0);xe&&n.drawBuffers(se)}function je(Y){return g!==Y?(n.useProgram(Y),g=Y,!0):!1}const ze={[Zs]:n.FUNC_ADD,[U0]:n.FUNC_SUBTRACT,[N0]:n.FUNC_REVERSE_SUBTRACT};ze[F0]=n.MIN,ze[k0]=n.MAX;const _e={[O0]:n.ZERO,[z0]:n.ONE,[B0]:n.SRC_COLOR,[Rc]:n.SRC_ALPHA,[X0]:n.SRC_ALPHA_SATURATE,[W0]:n.DST_COLOR,[G0]:n.DST_ALPHA,[V0]:n.ONE_MINUS_SRC_COLOR,[Pc]:n.ONE_MINUS_SRC_ALPHA,[q0]:n.ONE_MINUS_DST_COLOR,[H0]:n.ONE_MINUS_DST_ALPHA,[j0]:n.CONSTANT_COLOR,[$0]:n.ONE_MINUS_CONSTANT_COLOR,[Y0]:n.CONSTANT_ALPHA,[K0]:n.ONE_MINUS_CONSTANT_ALPHA};function K(Y,Ne,se,xe,fe,J,me,Je,ft,Xe){if(Y===Ii){v===!0&&(pe(n.BLEND),v=!1);return}if(v===!1&&(ie(n.BLEND),v=!0),Y!==I0){if(Y!==m||Xe!==S){if((p!==Zs||y!==Zs)&&(n.blendEquation(n.FUNC_ADD),p=Zs,y=Zs),Xe)switch(Y){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cn:n.blendFunc(n.ONE,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}M=null,b=null,R=null,C=null,L.set(0,0,0),A=0,m=Y,S=Xe}return}fe=fe||Ne,J=J||se,me=me||xe,(Ne!==p||fe!==y)&&(n.blendEquationSeparate(ze[Ne],ze[fe]),p=Ne,y=fe),(se!==M||xe!==b||J!==R||me!==C)&&(n.blendFuncSeparate(_e[se],_e[xe],_e[J],_e[me]),M=se,b=xe,R=J,C=me),(Je.equals(L)===!1||ft!==A)&&(n.blendColor(Je.r,Je.g,Je.b,ft),L.copy(Je),A=ft),m=Y,S=!1}function ot(Y,Ne){Y.side===gn?pe(n.CULL_FACE):ie(n.CULL_FACE);let se=Y.side===In;Ne&&(se=!se),it(se),Y.blending===nr&&Y.transparent===!1?K(Ii):K(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const xe=Y.stencilWrite;a.setTest(xe),xe&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),qe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(Y){x!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),x=Y)}function Pe(Y){Y!==P0?(ie(n.CULL_FACE),Y!==P&&(Y===ph?n.cullFace(n.BACK):Y===L0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),P=Y}function Re(Y){Y!==O&&($&&n.lineWidth(Y),O=Y)}function qe(Y,Ne,se){Y?(ie(n.POLYGON_OFFSET_FILL),(V!==Ne||F!==se)&&(n.polygonOffset(Ne,se),V=Ne,F=se)):pe(n.POLYGON_OFFSET_FILL)}function $e(Y){Y?ie(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=n.TEXTURE0+W-1),q!==Y&&(n.activeTexture(Y),q=Y)}function E(Y,Ne,se){se===void 0&&(q===null?se=n.TEXTURE0+W-1:se=q);let xe=U[se];xe===void 0&&(xe={type:void 0,texture:void 0},U[se]=xe),(xe.type!==Y||xe.texture!==Ne)&&(q!==se&&(n.activeTexture(se),q=se),n.bindTexture(Y,Ne||j[Y]),xe.type=Y,xe.texture=Ne)}function te(){const Y=U[q];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function oe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ce(){try{n.texSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function be(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ue(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{n.texStorage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ie(){try{n.texImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Fe(){try{n.texImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Oe(Y){Ce.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),Ce.copy(Y))}function Ee(Y){H.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),H.copy(Y))}function Ke(Y,Ne){let se=c.get(Ne);se===void 0&&(se=new WeakMap,c.set(Ne,se));let xe=se.get(Y);xe===void 0&&(xe=n.getUniformBlockIndex(Ne,Y.name),se.set(Y,xe))}function de(Y,Ne){const xe=c.get(Ne).get(Y);l.get(Ne)!==xe&&(n.uniformBlockBinding(Ne,xe,Y.__bindingPointIndex),l.set(Ne,xe))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},q=null,U={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,M=null,b=null,y=null,R=null,C=null,L=new he(0,0,0),A=0,S=!1,x=null,P=null,O=null,V=null,F=null,Ce.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:pe,bindFramebuffer:we,drawBuffers:Le,useProgram:je,setBlending:K,setMaterial:ot,setFlipSided:it,setCullFace:Pe,setLineWidth:Re,setPolygonOffset:qe,setScissorTest:$e,activeTexture:I,bindTexture:E,unbindTexture:te,compressedTexImage2D:oe,compressedTexImage3D:re,texImage2D:Ie,texImage3D:Fe,updateUBOMapping:Ke,uniformBlockBinding:de,texStorage2D:st,texStorage3D:Me,texSubImage2D:ce,texSubImage3D:Te,compressedTexSubImage2D:be,compressedTexSubImage3D:Ue,scissor:Oe,viewport:Ee,reset:Qe}}function cd(n,e,t,i){const s=cy(i);switch(t){case Rf:return n*e;case Lf:return n*e;case Df:return n*e*2;case Ou:return n*e/s.components*s.byteLength;case zu:return n*e/s.components*s.byteLength;case If:return n*e*2/s.components*s.byteLength;case Bu:return n*e*2/s.components*s.byteLength;case Pf:return n*e*3/s.components*s.byteLength;case gi:return n*e*4/s.components*s.byteLength;case Vu:return n*e*4/s.components*s.byteLength;case qa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ja:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Wc:return Math.max(n,16)*Math.max(e,8)/4;case Vc:case Hc:return Math.max(n,8)*Math.max(e,8)/2;case qc:case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case au:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ya:case lu:case cu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Uf:case uu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hu:case du:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cy(n){switch(n){case os:case Ef:return{byteLength:1,components:1};case Bo:case Af:case Ui:return{byteLength:2,components:1};case Fu:case ku:return{byteLength:2,components:4};case ir:case Nu:case Di:return{byteLength:4,components:1};case Cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function uy(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return f?new OffscreenCanvas(I,E):tl("canvas")}function v(I,E,te){let oe=1;const re=$e(I);if((re.width>te||re.height>te)&&(oe=te/Math.max(re.width,re.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ce=Math.floor(oe*re.width),Te=Math.floor(oe*re.height);h===void 0&&(h=g(ce,Te));const be=E?g(ce,Te):h;return be.width=ce,be.height=Te,be.getContext("2d").drawImage(I,0,0,ce,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ce+"x"+Te+")."),be}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,E,te,oe,re=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ce=E;if(E===n.RED&&(te===n.FLOAT&&(ce=n.R32F),te===n.HALF_FLOAT&&(ce=n.R16F),te===n.UNSIGNED_BYTE&&(ce=n.R8)),E===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(ce=n.R8UI),te===n.UNSIGNED_SHORT&&(ce=n.R16UI),te===n.UNSIGNED_INT&&(ce=n.R32UI),te===n.BYTE&&(ce=n.R8I),te===n.SHORT&&(ce=n.R16I),te===n.INT&&(ce=n.R32I)),E===n.RG&&(te===n.FLOAT&&(ce=n.RG32F),te===n.HALF_FLOAT&&(ce=n.RG16F),te===n.UNSIGNED_BYTE&&(ce=n.RG8)),E===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(ce=n.RG8UI),te===n.UNSIGNED_SHORT&&(ce=n.RG16UI),te===n.UNSIGNED_INT&&(ce=n.RG32UI),te===n.BYTE&&(ce=n.RG8I),te===n.SHORT&&(ce=n.RG16I),te===n.INT&&(ce=n.RG32I)),E===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),te===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),te===n.UNSIGNED_INT&&(ce=n.RGB32UI),te===n.BYTE&&(ce=n.RGB8I),te===n.SHORT&&(ce=n.RGB16I),te===n.INT&&(ce=n.RGB32I)),E===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),te===n.UNSIGNED_INT&&(ce=n.RGBA32UI),te===n.BYTE&&(ce=n.RGBA8I),te===n.SHORT&&(ce=n.RGBA16I),te===n.INT&&(ce=n.RGBA32I)),E===n.RGB&&te===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),E===n.RGBA){const Te=re?hl:Bt.getTransfer(oe);te===n.FLOAT&&(ce=n.RGBA32F),te===n.HALF_FLOAT&&(ce=n.RGBA16F),te===n.UNSIGNED_BYTE&&(ce=Te===Yt?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(I,E){let te;return I?E===null||E===ir||E===Jr?te=n.DEPTH24_STENCIL8:E===Di?te=n.DEPTH32F_STENCIL8:E===Bo&&(te=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ir||E===Jr?te=n.DEPTH_COMPONENT24:E===Di?te=n.DEPTH_COMPONENT32F:E===Bo&&(te=n.DEPTH_COMPONENT16),te}function R(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==zn&&I.minFilter!==Li?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function C(I){const E=I.target;E.removeEventListener("dispose",C),A(E),E.isVideoTexture&&u.delete(E)}function L(I){const E=I.target;E.removeEventListener("dispose",L),x(E)}function A(I){const E=i.get(I);if(E.__webglInit===void 0)return;const te=I.source,oe=d.get(te);if(oe){const re=oe[E.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(I),Object.keys(oe).length===0&&d.delete(te)}i.remove(I)}function S(I){const E=i.get(I);n.deleteTexture(E.__webglTexture);const te=I.source,oe=d.get(te);delete oe[E.__cacheKey],o.memory.textures--}function x(I){const E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(E.__webglFramebuffer[oe]))for(let re=0;re<E.__webglFramebuffer[oe].length;re++)n.deleteFramebuffer(E.__webglFramebuffer[oe][re]);else n.deleteFramebuffer(E.__webglFramebuffer[oe]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[oe])}else{if(Array.isArray(E.__webglFramebuffer))for(let oe=0;oe<E.__webglFramebuffer.length;oe++)n.deleteFramebuffer(E.__webglFramebuffer[oe]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let oe=0;oe<E.__webglColorRenderbuffer.length;oe++)E.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[oe]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const te=I.textures;for(let oe=0,re=te.length;oe<re;oe++){const ce=i.get(te[oe]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),o.memory.textures--),i.remove(te[oe])}i.remove(I)}let P=0;function O(){P=0}function V(){const I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function F(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function W(I,E){const te=i.get(I);if(I.isVideoTexture&&Re(I),I.isRenderTargetTexture===!1&&I.version>0&&te.__version!==I.version){const oe=I.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(te,I,E);return}}t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+E)}function $(I,E){const te=i.get(I);if(I.version>0&&te.__version!==I.version){H(te,I,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+E)}function Z(I,E){const te=i.get(I);if(I.version>0&&te.__version!==I.version){H(te,I,E);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+E)}function k(I,E){const te=i.get(I);if(I.version>0&&te.__version!==I.version){Q(te,I,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+E)}const q={[Qa]:n.REPEAT,[er]:n.CLAMP_TO_EDGE,[Bc]:n.MIRRORED_REPEAT},U={[zn]:n.NEAREST,[em]:n.NEAREST_MIPMAP_NEAREST,[Ko]:n.NEAREST_MIPMAP_LINEAR,[Li]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[tr]:n.LINEAR_MIPMAP_LINEAR},ee={[im]:n.NEVER,[cm]:n.ALWAYS,[sm]:n.LESS,[kf]:n.LEQUAL,[rm]:n.EQUAL,[lm]:n.GEQUAL,[om]:n.GREATER,[am]:n.NOTEQUAL};function ne(I,E){if(E.type===Di&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Li||E.magFilter===wl||E.magFilter===Ko||E.magFilter===tr||E.minFilter===Li||E.minFilter===wl||E.minFilter===Ko||E.minFilter===tr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,q[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,q[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,q[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,U[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,U[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ee[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zn||E.minFilter!==Ko&&E.minFilter!==tr||E.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ce(I,E){let te=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C));const oe=E.source;let re=d.get(oe);re===void 0&&(re={},d.set(oe,re));const ce=F(E);if(ce!==I.__cacheKey){re[ce]===void 0&&(re[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,te=!0),re[ce].usedTimes++;const Te=re[I.__cacheKey];Te!==void 0&&(re[I.__cacheKey].usedTimes--,Te.usedTimes===0&&S(E)),I.__cacheKey=ce,I.__webglTexture=re[ce].texture}return te}function H(I,E,te){let oe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=n.TEXTURE_3D);const re=Ce(I,E),ce=E.source;t.bindTexture(oe,I.__webglTexture,n.TEXTURE0+te);const Te=i.get(ce);if(ce.version!==Te.__version||re===!0){t.activeTexture(n.TEXTURE0+te);const be=Bt.getPrimaries(Bt.workingColorSpace),Ue=E.colorSpace===Ss?null:Bt.getPrimaries(E.colorSpace),st=E.colorSpace===Ss||be===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Me=v(E.image,!1,s.maxTextureSize);Me=qe(E,Me);const Ie=r.convert(E.format,E.colorSpace),Fe=r.convert(E.type);let Oe=b(E.internalFormat,Ie,Fe,E.colorSpace,E.isVideoTexture);ne(oe,E);let Ee;const Ke=E.mipmaps,de=E.isVideoTexture!==!0,Qe=Te.__version===void 0||re===!0,Y=ce.dataReady,Ne=R(E,Me);if(E.isDepthTexture)Oe=y(E.format===Zr,E.type),Qe&&(de?t.texStorage2D(n.TEXTURE_2D,1,Oe,Me.width,Me.height):t.texImage2D(n.TEXTURE_2D,0,Oe,Me.width,Me.height,0,Ie,Fe,null));else if(E.isDataTexture)if(Ke.length>0){de&&Qe&&t.texStorage2D(n.TEXTURE_2D,Ne,Oe,Ke[0].width,Ke[0].height);for(let se=0,xe=Ke.length;se<xe;se++)Ee=Ke[se],de?Y&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Ee.width,Ee.height,Ie,Fe,Ee.data):t.texImage2D(n.TEXTURE_2D,se,Oe,Ee.width,Ee.height,0,Ie,Fe,Ee.data);E.generateMipmaps=!1}else de?(Qe&&t.texStorage2D(n.TEXTURE_2D,Ne,Oe,Me.width,Me.height),Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me.width,Me.height,Ie,Fe,Me.data)):t.texImage2D(n.TEXTURE_2D,0,Oe,Me.width,Me.height,0,Ie,Fe,Me.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){de&&Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Oe,Ke[0].width,Ke[0].height,Me.depth);for(let se=0,xe=Ke.length;se<xe;se++)if(Ee=Ke[se],E.format!==gi)if(Ie!==null)if(de){if(Y)if(E.layerUpdates.size>0){const fe=cd(Ee.width,Ee.height,E.format,E.type);for(const J of E.layerUpdates){const me=Ee.data.subarray(J*fe/Ee.data.BYTES_PER_ELEMENT,(J+1)*fe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,J,Ee.width,Ee.height,1,Ie,me)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Ee.width,Ee.height,Me.depth,Ie,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Oe,Ee.width,Ee.height,Me.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Y&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Ee.width,Ee.height,Me.depth,Ie,Fe,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Oe,Ee.width,Ee.height,Me.depth,0,Ie,Fe,Ee.data)}else{de&&Qe&&t.texStorage2D(n.TEXTURE_2D,Ne,Oe,Ke[0].width,Ke[0].height);for(let se=0,xe=Ke.length;se<xe;se++)Ee=Ke[se],E.format!==gi?Ie!==null?de?Y&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Ee.width,Ee.height,Ie,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Oe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Y&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Ee.width,Ee.height,Ie,Fe,Ee.data):t.texImage2D(n.TEXTURE_2D,se,Oe,Ee.width,Ee.height,0,Ie,Fe,Ee.data)}else if(E.isDataArrayTexture)if(de){if(Qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Oe,Me.width,Me.height,Me.depth),Y)if(E.layerUpdates.size>0){const se=cd(Me.width,Me.height,E.format,E.type);for(const xe of E.layerUpdates){const fe=Me.data.subarray(xe*se/Me.data.BYTES_PER_ELEMENT,(xe+1)*se/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,Me.width,Me.height,1,Ie,Fe,fe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ie,Fe,Me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,Me.width,Me.height,Me.depth,0,Ie,Fe,Me.data);else if(E.isData3DTexture)de?(Qe&&t.texStorage3D(n.TEXTURE_3D,Ne,Oe,Me.width,Me.height,Me.depth),Y&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ie,Fe,Me.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,Me.width,Me.height,Me.depth,0,Ie,Fe,Me.data);else if(E.isFramebufferTexture){if(Qe)if(de)t.texStorage2D(n.TEXTURE_2D,Ne,Oe,Me.width,Me.height);else{let se=Me.width,xe=Me.height;for(let fe=0;fe<Ne;fe++)t.texImage2D(n.TEXTURE_2D,fe,Oe,se,xe,0,Ie,Fe,null),se>>=1,xe>>=1}}else if(Ke.length>0){if(de&&Qe){const se=$e(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Ne,Oe,se.width,se.height)}for(let se=0,xe=Ke.length;se<xe;se++)Ee=Ke[se],de?Y&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Ie,Fe,Ee):t.texImage2D(n.TEXTURE_2D,se,Oe,Ie,Fe,Ee);E.generateMipmaps=!1}else if(de){if(Qe){const se=$e(Me);t.texStorage2D(n.TEXTURE_2D,Ne,Oe,se.width,se.height)}Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie,Fe,Me)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Ie,Fe,Me);m(E)&&p(oe),Te.__version=ce.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Q(I,E,te){if(E.image.length!==6)return;const oe=Ce(I,E),re=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+te);const ce=i.get(re);if(re.version!==ce.__version||oe===!0){t.activeTexture(n.TEXTURE0+te);const Te=Bt.getPrimaries(Bt.workingColorSpace),be=E.colorSpace===Ss?null:Bt.getPrimaries(E.colorSpace),Ue=E.colorSpace===Ss||Te===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const st=E.isCompressedTexture||E.image[0].isCompressedTexture,Me=E.image[0]&&E.image[0].isDataTexture,Ie=[];for(let xe=0;xe<6;xe++)!st&&!Me?Ie[xe]=v(E.image[xe],!0,s.maxCubemapSize):Ie[xe]=Me?E.image[xe].image:E.image[xe],Ie[xe]=qe(E,Ie[xe]);const Fe=Ie[0],Oe=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),Ke=b(E.internalFormat,Oe,Ee,E.colorSpace),de=E.isVideoTexture!==!0,Qe=ce.__version===void 0||oe===!0,Y=re.dataReady;let Ne=R(E,Fe);ne(n.TEXTURE_CUBE_MAP,E);let se;if(st){de&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Ke,Fe.width,Fe.height);for(let xe=0;xe<6;xe++){se=Ie[xe].mipmaps;for(let fe=0;fe<se.length;fe++){const J=se[fe];E.format!==gi?Oe!==null?de?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,fe,0,0,J.width,J.height,Oe,J.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,fe,Ke,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,fe,0,0,J.width,J.height,Oe,Ee,J.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,fe,Ke,J.width,J.height,0,Oe,Ee,J.data)}}}else{if(se=E.mipmaps,de&&Qe){se.length>0&&Ne++;const xe=$e(Ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Ke,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Me){de?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ie[xe].width,Ie[xe].height,Oe,Ee,Ie[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ke,Ie[xe].width,Ie[xe].height,0,Oe,Ee,Ie[xe].data);for(let fe=0;fe<se.length;fe++){const me=se[fe].image[xe].image;de?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,fe+1,0,0,me.width,me.height,Oe,Ee,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,fe+1,Ke,me.width,me.height,0,Oe,Ee,me.data)}}else{de?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Oe,Ee,Ie[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ke,Oe,Ee,Ie[xe]);for(let fe=0;fe<se.length;fe++){const J=se[fe];de?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,fe+1,0,0,Oe,Ee,J.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,fe+1,Ke,Oe,Ee,J.image[xe])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),ce.__version=re.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function j(I,E,te,oe,re,ce){const Te=r.convert(te.format,te.colorSpace),be=r.convert(te.type),Ue=b(te.internalFormat,Te,be,te.colorSpace),st=i.get(E),Me=i.get(te);if(Me.__renderTarget=E,!st.__hasExternalTextures){const Ie=Math.max(1,E.width>>ce),Fe=Math.max(1,E.height>>ce);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ce,Ue,Ie,Fe,E.depth,0,Te,be,null):t.texImage2D(re,ce,Ue,Ie,Fe,0,Te,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,re,Me.__webglTexture,0,it(E)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,re,Me.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(I,E,te){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){const oe=E.depthTexture,re=oe&&oe.isDepthTexture?oe.type:null,ce=y(E.stencilBuffer,re),Te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=it(E);Pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,ce,E.width,E.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,ce,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ce,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,I)}else{const oe=E.textures;for(let re=0;re<oe.length;re++){const ce=oe[re],Te=r.convert(ce.format,ce.colorSpace),be=r.convert(ce.type),Ue=b(ce.internalFormat,Te,be,ce.colorSpace),st=it(E);te&&Pe(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Ue,E.width,E.height):Pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Ue,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=i.get(E.depthTexture);oe.__renderTarget=E,(!oe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);const re=oe.__webglTexture,ce=it(E);if(E.depthTexture.format===Hr)Pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(E.depthTexture.format===Zr)Pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function we(I){const E=i.get(I),te=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const oe=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){const re=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",re)};oe.addEventListener("dispose",re),E.__depthDisposeCallback=re}E.__boundDepthTexture=oe}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");pe(E.__webglFramebuffer,I)}else if(te){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=n.createRenderbuffer(),ie(E.__webglDepthbuffer[oe],I,!1);else{const re=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ie(E.__webglDepthbuffer,I,!1);else{const oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(I,E,te){const oe=i.get(I);E!==void 0&&j(oe.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&we(I)}function je(I){const E=I.texture,te=i.get(I),oe=i.get(E);I.addEventListener("dispose",L);const re=I.textures,ce=I.isWebGLCubeRenderTarget===!0,Te=re.length>1;if(Te||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=E.version,o.memory.textures++),ce){te.__webglFramebuffer=[];for(let be=0;be<6;be++)if(E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer[be]=[];for(let Ue=0;Ue<E.mipmaps.length;Ue++)te.__webglFramebuffer[be][Ue]=n.createFramebuffer()}else te.__webglFramebuffer[be]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer=[];for(let be=0;be<E.mipmaps.length;be++)te.__webglFramebuffer[be]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Te)for(let be=0,Ue=re.length;be<Ue;be++){const st=i.get(re[be]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Pe(I)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let be=0;be<re.length;be++){const Ue=re[be];te.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[be]);const st=r.convert(Ue.format,Ue.colorSpace),Me=r.convert(Ue.type),Ie=b(Ue.internalFormat,st,Me,Ue.colorSpace,I.isXRRenderTarget===!0),Fe=it(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,Ie,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,te.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(te.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),ne(n.TEXTURE_CUBE_MAP,E);for(let be=0;be<6;be++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)j(te.__webglFramebuffer[be][Ue],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ue);else j(te.__webglFramebuffer[be],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let be=0,Ue=re.length;be<Ue;be++){const st=re[be],Me=i.get(st);t.bindTexture(n.TEXTURE_2D,Me.__webglTexture),ne(n.TEXTURE_2D,st),j(te.__webglFramebuffer,I,st,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),m(st)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,oe.__webglTexture),ne(be,E),E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)j(te.__webglFramebuffer[Ue],I,E,n.COLOR_ATTACHMENT0,be,Ue);else j(te.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,be,0);m(E)&&p(be),t.unbindTexture()}I.depthBuffer&&we(I)}function ze(I){const E=I.textures;for(let te=0,oe=E.length;te<oe;te++){const re=E[te];if(m(re)){const ce=M(I),Te=i.get(re).__webglTexture;t.bindTexture(ce,Te),p(ce),t.unbindTexture()}}}const _e=[],K=[];function ot(I){if(I.samples>0){if(Pe(I)===!1){const E=I.textures,te=I.width,oe=I.height;let re=n.COLOR_BUFFER_BIT;const ce=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(I),be=E.length>1;if(be)for(let Ue=0;Ue<E.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ue=0;Ue<E.length;Ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ue]);const st=i.get(E[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,te,oe,0,0,te,oe,re,n.NEAREST),l===!0&&(_e.length=0,K.length=0,_e.push(n.COLOR_ATTACHMENT0+Ue),I.depthBuffer&&I.resolveDepthBuffer===!1&&(_e.push(ce),K.push(ce),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Ue=0;Ue<E.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ue]);const st=i.get(E[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function it(I){return Math.min(s.maxSamples,I.samples)}function Pe(I){const E=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(I){const E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function qe(I,E){const te=I.colorSpace,oe=I.format,re=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||te!==no&&te!==Ss&&(Bt.getTransfer(te)===Yt?(oe!==gi||re!==os)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),E}function $e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=$,this.setTexture3D=Z,this.setTextureCube=k,this.rebindTextures=Le,this.setupRenderTarget=je,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Pe}function hy(n,e){function t(i,s=Ss){let r;const o=Bt.getTransfer(s);if(i===os)return n.UNSIGNED_BYTE;if(i===Fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ku)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ef)return n.BYTE;if(i===Af)return n.SHORT;if(i===Bo)return n.UNSIGNED_SHORT;if(i===Nu)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===Di)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===Rf)return n.ALPHA;if(i===Pf)return n.RGB;if(i===gi)return n.RGBA;if(i===Lf)return n.LUMINANCE;if(i===Df)return n.LUMINANCE_ALPHA;if(i===Hr)return n.DEPTH_COMPONENT;if(i===Zr)return n.DEPTH_STENCIL;if(i===Ou)return n.RED;if(i===zu)return n.RED_INTEGER;if(i===If)return n.RG;if(i===Bu)return n.RG_INTEGER;if(i===Vu)return n.RGBA_INTEGER;if(i===qa||i===Xa||i===ja||i===$a)if(o===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vc||i===Gc||i===Hc||i===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qc||i===Xc||i===jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qc||i===Xc)return o===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jc)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$c||i===Yc||i===Kc||i===Jc||i===Zc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===ou||i===au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$c)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kc)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jc)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zc)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qc)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===iu)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===su)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ru)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ou)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===au)return o===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ya||i===lu||i===cu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ya)return o===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uf||i===uu||i===hu||i===du)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===du)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class dy extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class rt extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fy={type:"move"};class Zl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`;class gy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yn({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new qo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vy extends io{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=new gy,m=t.getContextAttributes();let p=null,M=null;const b=[],y=[],R=new Ve;let C=null;const L=new Kn;L.viewport=new Jt;const A=new Kn;A.viewport=new Jt;const S=[L,A],x=new dy;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Q=b[H];return Q===void 0&&(Q=new Zl,b[H]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(H){let Q=b[H];return Q===void 0&&(Q=new Zl,b[H]=Q),Q.getGripSpace()},this.getHand=function(H){let Q=b[H];return Q===void 0&&(Q=new Zl,b[H]=Q),Q.getHandSpace()};function V(H){const Q=y.indexOf(H.inputSource);if(Q===-1)return;const j=b[Q];j!==void 0&&(j.update(H.inputSource,H.frame,c||o),j.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let H=0;H<b.length;H++){const Q=y[H];Q!==null&&(y[H]=null,b[H].disconnect(Q))}P=null,O=null,v.reset(),e.setRenderTarget(p),f=null,d=null,h=null,s=null,M=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new oi(f.framebufferWidth,f.framebufferHeight,{format:gi,type:os,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,j=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?Zr:Hr,j=m.stencil?Jr:ir);const pe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new oi(d.textureWidth,d.textureHeight,{format:gi,type:os,depthTexture:new $f(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(H){for(let Q=0;Q<H.removed.length;Q++){const j=H.removed[Q],ie=y.indexOf(j);ie>=0&&(y[ie]=null,b[ie].disconnect(j))}for(let Q=0;Q<H.added.length;Q++){const j=H.added[Q];let ie=y.indexOf(j);if(ie===-1){for(let we=0;we<b.length;we++)if(we>=y.length){y.push(j),ie=we;break}else if(y[we]===null){y[we]=j,ie=we;break}if(ie===-1)break}const pe=b[ie];pe&&pe.connect(j)}}const $=new T,Z=new T;function k(H,Q,j){$.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(j.matrixWorld);const ie=$.distanceTo(Z),pe=Q.projectionMatrix.elements,we=j.projectionMatrix.elements,Le=pe[14]/(pe[10]-1),je=pe[14]/(pe[10]+1),ze=(pe[9]+1)/pe[5],_e=(pe[9]-1)/pe[5],K=(pe[8]-1)/pe[0],ot=(we[8]+1)/we[0],it=Le*K,Pe=Le*ot,Re=ie/(-K+ot),qe=Re*-K;if(Q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(qe),H.translateZ(Re),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),pe[10]===-1)H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const $e=Le+Re,I=je+Re,E=it-qe,te=Pe+(ie-qe),oe=ze*je/I*$e,re=_e*je/I*$e;H.projectionMatrix.makePerspective(E,te,oe,re,$e,I),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function q(H,Q){Q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Q=H.near,j=H.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(j=v.depthFar)),x.near=A.near=L.near=Q,x.far=A.far=L.far=j,(P!==x.near||O!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,O=x.far),L.layers.mask=H.layers.mask|2,A.layers.mask=H.layers.mask|4,x.layers.mask=L.layers.mask|A.layers.mask;const ie=H.parent,pe=x.cameras;q(x,ie);for(let we=0;we<pe.length;we++)q(pe[we],ie);pe.length===2?k(x,L,A):x.projectionMatrix.copy(L.projectionMatrix),U(H,x,ie)};function U(H,Q,j){j===null?H.matrix.copy(Q.matrixWorld):(H.matrix.copy(j.matrixWorld),H.matrix.invert(),H.matrix.multiply(Q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=pu*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let ee=null;function ne(H,Q){if(u=Q.getViewerPose(c||o),g=Q,u!==null){const j=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ie=!1;j.length!==x.cameras.length&&(x.cameras.length=0,ie=!0);for(let we=0;we<j.length;we++){const Le=j[we];let je=null;if(f!==null)je=f.getViewport(Le);else{const _e=h.getViewSubImage(d,Le);je=_e.viewport,we===0&&(e.setRenderTargetTextures(M,_e.colorTexture,d.ignoreDepthValues?void 0:_e.depthStencilTexture),e.setRenderTarget(M))}let ze=S[we];ze===void 0&&(ze=new Kn,ze.layers.enable(we),ze.viewport=new Jt,S[we]=ze),ze.matrix.fromArray(Le.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Le.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(je.x,je.y,je.width,je.height),we===0&&(x.matrix.copy(ze.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ie===!0&&x.cameras.push(ze)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")){const we=h.getDepthInformation(j[0]);we&&we.isValid&&we.texture&&v.init(e,we,s.renderState)}}for(let j=0;j<b.length;j++){const ie=y[j],pe=b[j];ie!==null&&pe!==void 0&&pe.update(ie,Q,c||o)}ee&&ee(H,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Ce=new jf;Ce.setAnimationLoop(ne),this.setAnimationLoop=function(H){ee=H},this.dispose=function(){}}}const qs=new Vn,_y=new Et;function yy(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Wf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===In&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===In&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,qs.copy(y),qs.x*=-1,qs.y*=-1,qs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),m.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(qs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function by(n,e,t,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){const y=b.program;i.uniformBlockBinding(M,y)}function c(M,b){let y=s[M.id];y===void 0&&(g(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(M,R);const C=e.render.frame;r[M.id]!==C&&(d(M),r[M.id]=C)}function u(M){const b=h();M.__bindingPointIndex=b;const y=n.createBuffer(),R=M.__size,C=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const b=s[M.id],y=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,L=y.length;C<L;C++){const A=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,x=A.length;S<x;S++){const P=A[S];if(f(P,C,S,R)===!0){const O=P.__offset,V=Array.isArray(P.value)?P.value:[P.value];let F=0;for(let W=0;W<V.length;W++){const $=V[W],Z=v($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,O+F,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,F),F+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,b,y,R){const C=M.value,L=b+"_"+y;if(R[L]===void 0)return typeof C=="number"||typeof C=="boolean"?R[L]=C:R[L]=C.clone(),!0;{const A=R[L];if(typeof C=="number"||typeof C=="boolean"){if(A!==C)return R[L]=C,!0}else if(A.equals(C)===!1)return A.copy(C),!0}return!1}function g(M){const b=M.uniforms;let y=0;const R=16;for(let L=0,A=b.length;L<A;L++){const S=Array.isArray(b[L])?b[L]:[b[L]];for(let x=0,P=S.length;x<P;x++){const O=S[x],V=Array.isArray(O.value)?O.value:[O.value];for(let F=0,W=V.length;F<W;F++){const $=V[F],Z=v($),k=y%R,q=k%Z.boundary,U=k+q;y+=q,U!==0&&R-U<Z.storage&&(y+=R-U),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=Z.storage}}}const C=y%R;return C>0&&(y+=R-C),M.__size=y,M.__cache={},this}function v(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){const b=M.target;b.removeEventListener("dispose",m);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class xy{constructor(e={}){const{canvas:t=hm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=On,this.toneMapping=Ls,this.toneMappingExposure=1;const y=this;let R=!1,C=0,L=0,A=null,S=-1,x=null;const P=new Jt,O=new Jt;let V=null;const F=new he(0);let W=0,$=t.width,Z=t.height,k=1,q=null,U=null;const ee=new Jt(0,0,$,Z),ne=new Jt(0,0,$,Z);let Ce=!1;const H=new Hu;let Q=!1,j=!1;const ie=new Et,pe=new Et,we=new T,Le=new Jt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function _e(){return A===null?k:1}let K=i;function ot(_,w){return t.getContext(_,w)}try{const _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Iu}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",J,!1),K===null){const w="webgl2";if(K=ot(w,_),K===null)throw ot(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let it,Pe,Re,qe,$e,I,E,te,oe,re,ce,Te,be,Ue,st,Me,Ie,Fe,Oe,Ee,Ke,de,Qe,Y;function Ne(){it=new A1(K),it.init(),de=new hy(K,it),Pe=new x1(K,it,e,de),Re=new ly(K,it),Pe.reverseDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),qe=new P1(K),$e=new $_,I=new uy(K,it,Re,$e,Pe,de,qe),E=new w1(y),te=new E1(y),oe=new km(K),Qe=new y1(K,oe),re=new C1(K,oe,qe,Qe),ce=new D1(K,re,oe,qe),Oe=new L1(K,Pe,I),Me=new M1($e),Te=new j_(y,E,te,it,Pe,Qe,Me),be=new yy(y,$e),Ue=new K_,st=new ny(it),Fe=new _1(y,E,te,Re,ce,f,l),Ie=new oy(y,ce,Pe),Y=new by(K,qe,Pe,Re),Ee=new b1(K,it,qe),Ke=new R1(K,it,qe),qe.programs=Te.programs,y.capabilities=Pe,y.extensions=it,y.properties=$e,y.renderLists=Ue,y.shadowMap=Ie,y.state=Re,y.info=qe}Ne();const se=new vy(y,K);this.xr=se,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const _=it.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=it.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(_){_!==void 0&&(k=_,this.setSize($,Z,!1))},this.getSize=function(_){return _.set($,Z)},this.setSize=function(_,w,N=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=_,Z=w,t.width=Math.floor(_*k),t.height=Math.floor(w*k),N===!0&&(t.style.width=_+"px",t.style.height=w+"px"),this.setViewport(0,0,_,w)},this.getDrawingBufferSize=function(_){return _.set($*k,Z*k).floor()},this.setDrawingBufferSize=function(_,w,N){$=_,Z=w,k=N,t.width=Math.floor(_*N),t.height=Math.floor(w*N),this.setViewport(0,0,_,w)},this.getCurrentViewport=function(_){return _.copy(P)},this.getViewport=function(_){return _.copy(ee)},this.setViewport=function(_,w,N,z){_.isVector4?ee.set(_.x,_.y,_.z,_.w):ee.set(_,w,N,z),Re.viewport(P.copy(ee).multiplyScalar(k).round())},this.getScissor=function(_){return _.copy(ne)},this.setScissor=function(_,w,N,z){_.isVector4?ne.set(_.x,_.y,_.z,_.w):ne.set(_,w,N,z),Re.scissor(O.copy(ne).multiplyScalar(k).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(_){Re.setScissorTest(Ce=_)},this.setOpaqueSort=function(_){q=_},this.setTransparentSort=function(_){U=_},this.getClearColor=function(_){return _.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(_=!0,w=!0,N=!0){let z=0;if(_){let X=!1;if(A!==null){const ge=A.texture.format;X=ge===Vu||ge===Bu||ge===zu}if(X){const ge=A.texture.type,Ae=ge===os||ge===ir||ge===Bo||ge===Jr||ge===Fu||ge===ku,We=Fe.getClearColor(),Ge=Fe.getClearAlpha(),at=We.r,ct=We.g,et=We.b;Ae?(g[0]=at,g[1]=ct,g[2]=et,g[3]=Ge,K.clearBufferuiv(K.COLOR,0,g)):(v[0]=at,v[1]=ct,v[2]=et,v[3]=Ge,K.clearBufferiv(K.COLOR,0,v))}else z|=K.COLOR_BUFFER_BIT}w&&(z|=K.DEPTH_BUFFER_BIT),N&&(z|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",J,!1),Ue.dispose(),st.dispose(),$e.dispose(),E.dispose(),te.dispose(),ce.dispose(),Qe.dispose(),Y.dispose(),Te.dispose(),se.dispose(),se.removeEventListener("sessionstart",St),se.removeEventListener("sessionend",Se),Be.stop()};function xe(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const _=qe.autoReset,w=Ie.enabled,N=Ie.autoUpdate,z=Ie.needsUpdate,X=Ie.type;Ne(),qe.autoReset=_,Ie.enabled=w,Ie.autoUpdate=N,Ie.needsUpdate=z,Ie.type=X}function J(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function me(_){const w=_.target;w.removeEventListener("dispose",me),Je(w)}function Je(_){ft(_),$e.remove(_)}function ft(_){const w=$e.get(_).programs;w!==void 0&&(w.forEach(function(N){Te.releaseProgram(N)}),_.isShaderMaterial&&Te.releaseShaderCache(_))}this.renderBufferDirect=function(_,w,N,z,X,ge){w===null&&(w=je);const Ae=X.isMesh&&X.matrixWorld.determinant()<0,We=tn(_,w,N,z,X);Re.setMaterial(z,Ae);let Ge=N.index,at=1;if(z.wireframe===!0){if(Ge=re.getWireframeAttribute(N),Ge===void 0)return;at=2}const ct=N.drawRange,et=N.attributes.position;let At=ct.start*at,Ot=(ct.start+ct.count)*at;ge!==null&&(At=Math.max(At,ge.start*at),Ot=Math.min(Ot,(ge.start+ge.count)*at)),Ge!==null?(At=Math.max(At,0),Ot=Math.min(Ot,Ge.count)):et!=null&&(At=Math.max(At,0),Ot=Math.min(Ot,et.count));const Dt=Ot-At;if(Dt<0||Dt===1/0)return;Qe.setup(X,z,We,N,Ge);let jt,Ct=Ee;if(Ge!==null&&(jt=oe.get(Ge),Ct=Ke,Ct.setIndex(jt)),X.isMesh)z.wireframe===!0?(Re.setLineWidth(z.wireframeLinewidth*_e()),Ct.setMode(K.LINES)):Ct.setMode(K.TRIANGLES);else if(X.isLine){let vt=z.linewidth;vt===void 0&&(vt=1),Re.setLineWidth(vt*_e()),X.isLineSegments?Ct.setMode(K.LINES):X.isLineLoop?Ct.setMode(K.LINE_LOOP):Ct.setMode(K.LINE_STRIP)}else X.isPoints?Ct.setMode(K.POINTS):X.isSprite&&Ct.setMode(K.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ct.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const vt=X._multiDrawStarts,Gn=X._multiDrawCounts,D=X._multiDrawCount,ye=Ge?oe.get(Ge).bytesPerElement:1,G=$e.get(z).currentProgram.getUniforms();for(let le=0;le<D;le++)G.setValue(K,"_gl_DrawID",le),Ct.render(vt[le]/ye,Gn[le])}else if(X.isInstancedMesh)Ct.renderInstances(At,Dt,X.count);else if(N.isInstancedBufferGeometry){const vt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Gn=Math.min(N.instanceCount,vt);Ct.renderInstances(At,Dt,Gn)}else Ct.render(At,Dt)};function Xe(_,w,N){_.transparent===!0&&_.side===gn&&_.forceSinglePass===!1?(_.side=In,_.needsUpdate=!0,Nt(_,w,N),_.side=Fi,_.needsUpdate=!0,Nt(_,w,N),_.side=gn):Nt(_,w,N)}this.compile=function(_,w,N=null){N===null&&(N=_),p=st.get(N),p.init(w),b.push(p),N.traverseVisible(function(X){X.isLight&&X.layers.test(w.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),_!==N&&_.traverseVisible(function(X){X.isLight&&X.layers.test(w.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const z=new Set;return _.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ge=X.material;if(ge)if(Array.isArray(ge))for(let Ae=0;Ae<ge.length;Ae++){const We=ge[Ae];Xe(We,N,X),z.add(We)}else Xe(ge,N,X),z.add(ge)}),b.pop(),p=null,z},this.compileAsync=function(_,w,N=null){const z=this.compile(_,w,N);return new Promise(X=>{function ge(){if(z.forEach(function(Ae){$e.get(Ae).currentProgram.isReady()&&z.delete(Ae)}),z.size===0){X(_);return}setTimeout(ge,10)}it.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ye=null;function Mt(_){Ye&&Ye(_)}function St(){Be.stop()}function Se(){Be.start()}const Be=new jf;Be.setAnimationLoop(Mt),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(_){Ye=_,se.setAnimationLoop(_),_===null?Be.stop():Be.start()},se.addEventListener("sessionstart",St),se.addEventListener("sessionend",Se),this.render=function(_,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(w),w=se.getCamera()),_.isScene===!0&&_.onBeforeRender(y,_,w,A),p=st.get(_,b.length),p.init(w),b.push(p),pe.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),H.setFromProjectionMatrix(pe),j=this.localClippingEnabled,Q=Me.init(this.clippingPlanes,j),m=Ue.get(_,M.length),m.init(),M.push(m),se.enabled===!0&&se.isPresenting===!0){const ge=y.xr.getDepthSensingMesh();ge!==null&&wt(ge,w,-1/0,y.sortObjects)}wt(_,w,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(q,U),ze=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ze&&Fe.addToRenderList(m,_),this.info.render.frame++,Q===!0&&Me.beginShadows();const N=p.state.shadowsArray;Ie.render(N,_,w),Q===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,X=m.transmissive;if(p.setupLights(),w.isArrayCamera){const ge=w.cameras;if(X.length>0)for(let Ae=0,We=ge.length;Ae<We;Ae++){const Ge=ge[Ae];yt(z,X,_,Ge)}ze&&Fe.render(_);for(let Ae=0,We=ge.length;Ae<We;Ae++){const Ge=ge[Ae];De(m,_,Ge,Ge.viewport)}}else X.length>0&&yt(z,X,_,w),ze&&Fe.render(_),De(m,_,w);A!==null&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),_.isScene===!0&&_.onAfterRender(y,_,w),Qe.resetDefaultState(),S=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],Q===!0&&Me.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function wt(_,w,N,z){if(_.visible===!1)return;if(_.layers.test(w.layers)){if(_.isGroup)N=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(w);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||H.intersectsSprite(_)){z&&Le.setFromMatrixPosition(_.matrixWorld).applyMatrix4(pe);const Ae=ce.update(_),We=_.material;We.visible&&m.push(_,Ae,We,N,Le.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||H.intersectsObject(_))){const Ae=ce.update(_),We=_.material;if(z&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Le.copy(_.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Le.copy(Ae.boundingSphere.center)),Le.applyMatrix4(_.matrixWorld).applyMatrix4(pe)),Array.isArray(We)){const Ge=Ae.groups;for(let at=0,ct=Ge.length;at<ct;at++){const et=Ge[at],At=We[et.materialIndex];At&&At.visible&&m.push(_,Ae,At,N,Le.z,et)}}else We.visible&&m.push(_,Ae,We,N,Le.z,null)}}const ge=_.children;for(let Ae=0,We=ge.length;Ae<We;Ae++)wt(ge[Ae],w,N,z)}function De(_,w,N,z){const X=_.opaque,ge=_.transmissive,Ae=_.transparent;p.setupLightsView(N),Q===!0&&Me.setGlobalState(y.clippingPlanes,N),z&&Re.viewport(P.copy(z)),X.length>0&&_t(X,w,N),ge.length>0&&_t(ge,w,N),Ae.length>0&&_t(Ae,w,N),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function yt(_,w,N,z){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new oi(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Ui:os,minFilter:tr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bt.workingColorSpace}));const ge=p.state.transmissionRenderTarget[z.id],Ae=z.viewport||P;ge.setSize(Ae.z,Ae.w);const We=y.getRenderTarget();y.setRenderTarget(ge),y.getClearColor(F),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),ze&&Fe.render(N);const Ge=y.toneMapping;y.toneMapping=Ls;const at=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),Q===!0&&Me.setGlobalState(y.clippingPlanes,z),_t(_,N,z),I.updateMultisampleRenderTarget(ge),I.updateRenderTargetMipmap(ge),it.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let et=0,At=w.length;et<At;et++){const Ot=w[et],Dt=Ot.object,jt=Ot.geometry,Ct=Ot.material,vt=Ot.group;if(Ct.side===gn&&Dt.layers.test(z.layers)){const Gn=Ct.side;Ct.side=In,Ct.needsUpdate=!0,Vt(Dt,N,z,jt,Ct,vt),Ct.side=Gn,Ct.needsUpdate=!0,ct=!0}}ct===!0&&(I.updateMultisampleRenderTarget(ge),I.updateRenderTargetMipmap(ge))}y.setRenderTarget(We),y.setClearColor(F,W),at!==void 0&&(z.viewport=at),y.toneMapping=Ge}function _t(_,w,N){const z=w.isScene===!0?w.overrideMaterial:null;for(let X=0,ge=_.length;X<ge;X++){const Ae=_[X],We=Ae.object,Ge=Ae.geometry,at=z===null?Ae.material:z,ct=Ae.group;We.layers.test(N.layers)&&Vt(We,w,N,Ge,at,ct)}}function Vt(_,w,N,z,X,ge){_.onBeforeRender(y,w,N,z,X,ge),_.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),X.onBeforeRender(y,w,N,z,_,ge),X.transparent===!0&&X.side===gn&&X.forceSinglePass===!1?(X.side=In,X.needsUpdate=!0,y.renderBufferDirect(N,w,z,X,_,ge),X.side=Fi,X.needsUpdate=!0,y.renderBufferDirect(N,w,z,X,_,ge),X.side=gn):y.renderBufferDirect(N,w,z,X,_,ge),_.onAfterRender(y,w,N,z,X,ge)}function Nt(_,w,N){w.isScene!==!0&&(w=je);const z=$e.get(_),X=p.state.lights,ge=p.state.shadowsArray,Ae=X.state.version,We=Te.getParameters(_,X.state,ge,w,N),Ge=Te.getProgramCacheKey(We);let at=z.programs;z.environment=_.isMeshStandardMaterial?w.environment:null,z.fog=w.fog,z.envMap=(_.isMeshStandardMaterial?te:E).get(_.envMap||z.environment),z.envMapRotation=z.environment!==null&&_.envMap===null?w.environmentRotation:_.envMapRotation,at===void 0&&(_.addEventListener("dispose",me),at=new Map,z.programs=at);let ct=at.get(Ge);if(ct!==void 0){if(z.currentProgram===ct&&z.lightsStateVersion===Ae)return Xt(_,We),ct}else We.uniforms=Te.getUniforms(_),_.onBeforeCompile(We,y),ct=Te.acquireProgram(We,Ge),at.set(Ge,ct),z.uniforms=We.uniforms;const et=z.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(et.clippingPlanes=Me.uniform),Xt(_,We),z.needsLights=B(_),z.lightsStateVersion=Ae,z.needsLights&&(et.ambientLightColor.value=X.state.ambient,et.lightProbe.value=X.state.probe,et.directionalLights.value=X.state.directional,et.directionalLightShadows.value=X.state.directionalShadow,et.spotLights.value=X.state.spot,et.spotLightShadows.value=X.state.spotShadow,et.rectAreaLights.value=X.state.rectArea,et.ltc_1.value=X.state.rectAreaLTC1,et.ltc_2.value=X.state.rectAreaLTC2,et.pointLights.value=X.state.point,et.pointLightShadows.value=X.state.pointShadow,et.hemisphereLights.value=X.state.hemi,et.directionalShadowMap.value=X.state.directionalShadowMap,et.directionalShadowMatrix.value=X.state.directionalShadowMatrix,et.spotShadowMap.value=X.state.spotShadowMap,et.spotLightMatrix.value=X.state.spotLightMatrix,et.spotLightMap.value=X.state.spotLightMap,et.pointShadowMap.value=X.state.pointShadowMap,et.pointShadowMatrix.value=X.state.pointShadowMatrix),z.currentProgram=ct,z.uniformsList=null,ct}function rn(_){if(_.uniformsList===null){const w=_.currentProgram.getUniforms();_.uniformsList=Ka.seqWithValue(w.seq,_.uniforms)}return _.uniformsList}function Xt(_,w){const N=$e.get(_);N.outputColorSpace=w.outputColorSpace,N.batching=w.batching,N.batchingColor=w.batchingColor,N.instancing=w.instancing,N.instancingColor=w.instancingColor,N.instancingMorph=w.instancingMorph,N.skinning=w.skinning,N.morphTargets=w.morphTargets,N.morphNormals=w.morphNormals,N.morphColors=w.morphColors,N.morphTargetsCount=w.morphTargetsCount,N.numClippingPlanes=w.numClippingPlanes,N.numIntersection=w.numClipIntersection,N.vertexAlphas=w.vertexAlphas,N.vertexTangents=w.vertexTangents,N.toneMapping=w.toneMapping}function tn(_,w,N,z,X){w.isScene!==!0&&(w=je),I.resetTextureUnits();const ge=w.fog,Ae=z.isMeshStandardMaterial?w.environment:null,We=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:no,Ge=(z.isMeshStandardMaterial?te:E).get(z.envMap||Ae),at=z.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,ct=!!N.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),et=!!N.morphAttributes.position,At=!!N.morphAttributes.normal,Ot=!!N.morphAttributes.color;let Dt=Ls;z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Dt=y.toneMapping);const jt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ct=jt!==void 0?jt.length:0,vt=$e.get(z),Gn=p.state.lights;if(Q===!0&&(j===!0||_!==x)){const xt=_===x&&z.id===S;Me.setState(z,_,xt)}let D=!1;z.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==Gn.state.version||vt.outputColorSpace!==We||X.isBatchedMesh&&vt.batching===!1||!X.isBatchedMesh&&vt.batching===!0||X.isBatchedMesh&&vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&vt.instancing===!1||!X.isInstancedMesh&&vt.instancing===!0||X.isSkinnedMesh&&vt.skinning===!1||!X.isSkinnedMesh&&vt.skinning===!0||X.isInstancedMesh&&vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&vt.instancingMorph===!1&&X.morphTexture!==null||vt.envMap!==Ge||z.fog===!0&&vt.fog!==ge||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==Me.numPlanes||vt.numIntersection!==Me.numIntersection)||vt.vertexAlphas!==at||vt.vertexTangents!==ct||vt.morphTargets!==et||vt.morphNormals!==At||vt.morphColors!==Ot||vt.toneMapping!==Dt||vt.morphTargetsCount!==Ct)&&(D=!0):(D=!0,vt.__version=z.version);let ye=vt.currentProgram;D===!0&&(ye=Nt(z,w,X));let G=!1,le=!1,ke=!1;const nt=ye.getUniforms(),Gt=vt.uniforms;if(Re.useProgram(ye.program)&&(G=!0,le=!0,ke=!0),z.id!==S&&(S=z.id,le=!0),G||x!==_){Re.buffers.depth.getReversed()?(ie.copy(_.projectionMatrix),fm(ie),pm(ie),nt.setValue(K,"projectionMatrix",ie)):nt.setValue(K,"projectionMatrix",_.projectionMatrix),nt.setValue(K,"viewMatrix",_.matrixWorldInverse);const Cn=nt.map.cameraPosition;Cn!==void 0&&Cn.setValue(K,we.setFromMatrixPosition(_.matrixWorld)),Pe.logarithmicDepthBuffer&&nt.setValue(K,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&nt.setValue(K,"isOrthographic",_.isOrthographicCamera===!0),x!==_&&(x=_,le=!0,ke=!0)}if(X.isSkinnedMesh){nt.setOptional(K,X,"bindMatrix"),nt.setOptional(K,X,"bindMatrixInverse");const xt=X.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),nt.setValue(K,"boneTexture",xt.boneTexture,I))}X.isBatchedMesh&&(nt.setOptional(K,X,"batchingTexture"),nt.setValue(K,"batchingTexture",X._matricesTexture,I),nt.setOptional(K,X,"batchingIdTexture"),nt.setValue(K,"batchingIdTexture",X._indirectTexture,I),nt.setOptional(K,X,"batchingColorTexture"),X._colorsTexture!==null&&nt.setValue(K,"batchingColorTexture",X._colorsTexture,I));const ut=N.morphAttributes;if((ut.position!==void 0||ut.normal!==void 0||ut.color!==void 0)&&Oe.update(X,N,ye),(le||vt.receiveShadow!==X.receiveShadow)&&(vt.receiveShadow=X.receiveShadow,nt.setValue(K,"receiveShadow",X.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Gt.envMap.value=Ge,Gt.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&w.environment!==null&&(Gt.envMapIntensity.value=w.environmentIntensity),le&&(nt.setValue(K,"toneMappingExposure",y.toneMappingExposure),vt.needsLights&&ae(Gt,ke),ge&&z.fog===!0&&be.refreshFogUniforms(Gt,ge),be.refreshMaterialUniforms(Gt,z,k,Z,p.state.transmissionRenderTarget[_.id]),Ka.upload(K,rn(vt),Gt,I)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ka.upload(K,rn(vt),Gt,I),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&nt.setValue(K,"center",X.center),nt.setValue(K,"modelViewMatrix",X.modelViewMatrix),nt.setValue(K,"normalMatrix",X.normalMatrix),nt.setValue(K,"modelMatrix",X.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const xt=z.uniformsGroups;for(let Cn=0,nn=xt.length;Cn<nn;Cn++){const pn=xt[Cn];Y.update(pn,ye),Y.bind(pn,ye)}}return ye}function ae(_,w){_.ambientLightColor.needsUpdate=w,_.lightProbe.needsUpdate=w,_.directionalLights.needsUpdate=w,_.directionalLightShadows.needsUpdate=w,_.pointLights.needsUpdate=w,_.pointLightShadows.needsUpdate=w,_.spotLights.needsUpdate=w,_.spotLightShadows.needsUpdate=w,_.rectAreaLights.needsUpdate=w,_.hemisphereLights.needsUpdate=w}function B(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(_,w,N){$e.get(_.texture).__webglTexture=w,$e.get(_.depthTexture).__webglTexture=N;const z=$e.get(_);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=N===void 0,z.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,w){const N=$e.get(_);N.__webglFramebuffer=w,N.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(_,w=0,N=0){A=_,C=w,L=N;let z=!0,X=null,ge=!1,Ae=!1;if(_){const Ge=$e.get(_);if(Ge.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(K.FRAMEBUFFER,null),z=!1;else if(Ge.__webglFramebuffer===void 0)I.setupRenderTarget(_);else if(Ge.__hasExternalTextures)I.rebindTextures(_,$e.get(_.texture).__webglTexture,$e.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const et=_.depthTexture;if(Ge.__boundDepthTexture!==et){if(et!==null&&$e.has(et)&&(_.width!==et.image.width||_.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(_)}}const at=_.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ae=!0);const ct=$e.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ct[w])?X=ct[w][N]:X=ct[w],ge=!0):_.samples>0&&I.useMultisampledRTT(_)===!1?X=$e.get(_).__webglMultisampledFramebuffer:Array.isArray(ct)?X=ct[N]:X=ct,P.copy(_.viewport),O.copy(_.scissor),V=_.scissorTest}else P.copy(ee).multiplyScalar(k).floor(),O.copy(ne).multiplyScalar(k).floor(),V=Ce;if(Re.bindFramebuffer(K.FRAMEBUFFER,X)&&z&&Re.drawBuffers(_,X),Re.viewport(P),Re.scissor(O),Re.setScissorTest(V),ge){const Ge=$e.get(_.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+w,Ge.__webglTexture,N)}else if(Ae){const Ge=$e.get(_.texture),at=w||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ge.__webglTexture,N||0,at)}S=-1},this.readRenderTargetPixels=function(_,w,N,z,X,ge,Ae){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=$e.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ae!==void 0&&(We=We[Ae]),We){Re.bindFramebuffer(K.FRAMEBUFFER,We);try{const Ge=_.texture,at=Ge.format,ct=Ge.type;if(!Pe.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=_.width-z&&N>=0&&N<=_.height-X&&K.readPixels(w,N,z,X,de.convert(at),de.convert(ct),ge)}finally{const Ge=A!==null?$e.get(A).__webglFramebuffer:null;Re.bindFramebuffer(K.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(_,w,N,z,X,ge,Ae){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=$e.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ae!==void 0&&(We=We[Ae]),We){const Ge=_.texture,at=Ge.format,ct=Ge.type;if(!Pe.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(w>=0&&w<=_.width-z&&N>=0&&N<=_.height-X){Re.bindFramebuffer(K.FRAMEBUFFER,We);const et=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,et),K.bufferData(K.PIXEL_PACK_BUFFER,ge.byteLength,K.STREAM_READ),K.readPixels(w,N,z,X,de.convert(at),de.convert(ct),0);const At=A!==null?$e.get(A).__webglFramebuffer:null;Re.bindFramebuffer(K.FRAMEBUFFER,At);const Ot=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await dm(K,Ot,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,et),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,ge),K.deleteBuffer(et),K.deleteSync(Ot),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,w=null,N=0){_.isTexture!==!0&&(Co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),w=arguments[0]||null,_=arguments[1]);const z=Math.pow(2,-N),X=Math.floor(_.image.width*z),ge=Math.floor(_.image.height*z),Ae=w!==null?w.x:0,We=w!==null?w.y:0;I.setTexture2D(_,0),K.copyTexSubImage2D(K.TEXTURE_2D,N,0,0,Ae,We,X,ge),Re.unbindTexture()},this.copyTextureToTexture=function(_,w,N=null,z=null,X=0){_.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,_=arguments[1],w=arguments[2],X=arguments[3]||0,N=null);let ge,Ae,We,Ge,at,ct,et,At,Ot;const Dt=_.isCompressedTexture?_.mipmaps[X]:_.image;N!==null?(ge=N.max.x-N.min.x,Ae=N.max.y-N.min.y,We=N.isBox3?N.max.z-N.min.z:1,Ge=N.min.x,at=N.min.y,ct=N.isBox3?N.min.z:0):(ge=Dt.width,Ae=Dt.height,We=Dt.depth||1,Ge=0,at=0,ct=0),z!==null?(et=z.x,At=z.y,Ot=z.z):(et=0,At=0,Ot=0);const jt=de.convert(w.format),Ct=de.convert(w.type);let vt;w.isData3DTexture?(I.setTexture3D(w,0),vt=K.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(I.setTexture2DArray(w,0),vt=K.TEXTURE_2D_ARRAY):(I.setTexture2D(w,0),vt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,w.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,w.unpackAlignment);const Gn=K.getParameter(K.UNPACK_ROW_LENGTH),D=K.getParameter(K.UNPACK_IMAGE_HEIGHT),ye=K.getParameter(K.UNPACK_SKIP_PIXELS),G=K.getParameter(K.UNPACK_SKIP_ROWS),le=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,Dt.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Dt.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Ge),K.pixelStorei(K.UNPACK_SKIP_ROWS,at),K.pixelStorei(K.UNPACK_SKIP_IMAGES,ct);const ke=_.isDataArrayTexture||_.isData3DTexture,nt=w.isDataArrayTexture||w.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){const Gt=$e.get(_),ut=$e.get(w),xt=$e.get(Gt.__renderTarget),Cn=$e.get(ut.__renderTarget);Re.bindFramebuffer(K.READ_FRAMEBUFFER,xt.__webglFramebuffer),Re.bindFramebuffer(K.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let nn=0;nn<We;nn++)ke&&K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$e.get(_).__webglTexture,X,ct+nn),_.isDepthTexture?(nt&&K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$e.get(w).__webglTexture,X,Ot+nn),K.blitFramebuffer(Ge,at,ge,Ae,et,At,ge,Ae,K.DEPTH_BUFFER_BIT,K.NEAREST)):nt?K.copyTexSubImage3D(vt,X,et,At,Ot+nn,Ge,at,ge,Ae):K.copyTexSubImage2D(vt,X,et,At,Ot+nn,Ge,at,ge,Ae);Re.bindFramebuffer(K.READ_FRAMEBUFFER,null),Re.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else nt?_.isDataTexture||_.isData3DTexture?K.texSubImage3D(vt,X,et,At,Ot,ge,Ae,We,jt,Ct,Dt.data):w.isCompressedArrayTexture?K.compressedTexSubImage3D(vt,X,et,At,Ot,ge,Ae,We,jt,Dt.data):K.texSubImage3D(vt,X,et,At,Ot,ge,Ae,We,jt,Ct,Dt):_.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,X,et,At,ge,Ae,jt,Ct,Dt.data):_.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,X,et,At,Dt.width,Dt.height,jt,Dt.data):K.texSubImage2D(K.TEXTURE_2D,X,et,At,ge,Ae,jt,Ct,Dt);K.pixelStorei(K.UNPACK_ROW_LENGTH,Gn),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,D),K.pixelStorei(K.UNPACK_SKIP_PIXELS,ye),K.pixelStorei(K.UNPACK_SKIP_ROWS,G),K.pixelStorei(K.UNPACK_SKIP_IMAGES,le),X===0&&w.generateMipmaps&&K.generateMipmap(vt),Re.unbindTexture()},this.copyTextureToTexture3D=function(_,w,N=null,z=null,X=0){return _.isTexture!==!0&&(Co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,z=arguments[1]||null,_=arguments[2],w=arguments[3],X=arguments[4]||0),Co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,w,N,z,X)},this.initRenderTarget=function(_){$e.get(_).__webglFramebuffer===void 0&&I.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?I.setTextureCube(_,0):_.isData3DTexture?I.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?I.setTexture2DArray(_,0):I.setTexture2D(_,0),Re.unbindTexture()},this.resetState=function(){C=0,L=0,A=null,Re.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}}class yi{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(e),this.density=t}clone(){return new yi(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class My extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class wy{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=Ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ds()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ds()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Nn=new T;class nl{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ai(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new nl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Is extends Fs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Tr;const po=new T,Er=new T,Ar=new T,Cr=new Ve,mo=new Ve,ep=new Et,va=new T,go=new T,_a=new T,ud=new Ve,Ql=new Ve,hd=new Ve;class rr extends Qt{constructor(e=new Is){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new wy(t,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new nl(i,3,0,!1)),Tr.setAttribute("uv",new nl(i,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new Ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),ep.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Ar.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ya(va.set(-.5,-.5,0),Ar,o,Er,s,r),ya(go.set(.5,-.5,0),Ar,o,Er,s,r),ya(_a.set(.5,.5,0),Ar,o,Er,s,r),ud.set(0,0),Ql.set(1,0),hd.set(1,1);let a=e.ray.intersectTriangle(va,go,_a,!1,po);if(a===null&&(ya(go.set(-.5,.5,0),Ar,o,Er,s,r),Ql.set(0,1),a=e.ray.intersectTriangle(va,_a,go,!1,po),a===null))return;const l=e.ray.origin.distanceTo(po);l<e.near||l>e.far||t.push({distance:l,point:po.clone(),uv:ii.getInterpolation(po,va,go,_a,ud,Ql,hd,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ya(n,e,t,i,s,r){Cr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(mo.x=r*Cr.x-s*Cr.y,mo.y=s*Cr.x+r*Cr.y):mo.copy(Cr),n.copy(e),n.x+=mo.x,n.y+=mo.y,n.applyMatrix4(ep)}class Sy extends Rn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=zn,u=zn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gu extends en{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Rr=new Et,dd=new Et,ba=[],fd=new Ns,Ty=new Et,vo=new dt,_o=new zi;class ln extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ty)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ns),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),fd.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(fd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Rr),_o.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(_o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),e.ray.intersectsSphere(_o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),dd.multiplyMatrices(i,Rr),vo.matrixWorld=dd,vo.raycast(e,ba);for(let o=0,a=ba.length;o<a;o++){const l=ba[o];l.instanceId=r,l.object=this,t.push(l)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sy(new Float32Array(s*this.count),s,this.count,Ou,Di));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Xu extends Fs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const il=new T,sl=new T,pd=new Et,yo=new dl,xa=new zi,ec=new T,md=new T;class tp extends Qt{constructor(e=new sn,t=new Xu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)il.fromBufferAttribute(t,s-1),sl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=il.distanceTo(sl);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;pd.copy(s).invert(),yo.copy(e.ray).applyMatrix4(pd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=u.getX(v),M=u.getX(v+1),b=Ma(this,e,yo,l,p,M);b&&t.push(b)}if(this.isLineLoop){const v=u.getX(g-1),m=u.getX(f),p=Ma(this,e,yo,l,v,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=Ma(this,e,yo,l,v,v+1);p&&t.push(p)}if(this.isLineLoop){const v=Ma(this,e,yo,l,g-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ma(n,e,t,i,s,r){const o=n.geometry.attributes.position;if(il.fromBufferAttribute(o,s),sl.fromBufferAttribute(o,r),t.distanceSqToSegment(il,sl,ec,md)>i)return;ec.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ec);if(!(l<e.near||l>e.far))return{distance:l,point:md.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const gd=new T,vd=new T;class Ey extends tp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)gd.fromBufferAttribute(t,s),vd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gd.distanceTo(vd);e.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ay extends tp{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Cy extends Fs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _d=new Et,vu=new dl,wa=new zi,Sa=new T;class np extends Qt{constructor(e=new sn,t=new Cy){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;_d.copy(s).invert(),vu.copy(e.ray).applyMatrix4(_d);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);Sa.fromBufferAttribute(h,m),yd(Sa,m,l,s,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Sa.fromBufferAttribute(h,g),yd(Sa,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yd(n,e,t,i,s,r,o){const a=vu.distanceSqToPoint(n);if(a<t){const l=new T;vu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class _u extends Rn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],d=i[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ve:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new T,s=[],r=[],o=[],a=new T,l=new Et;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(wn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(wn(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class pl extends bi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ve){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ry extends pl{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ju(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const Ta=new T,tc=new ju,nc=new ju,ic=new ju;class xi extends bi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new T){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),c=Ta);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),tc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,m),nc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,m),ic.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),nc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),ic.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(tc.calc(l),nc.calc(l),ic.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new T().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bd(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Py(n,e){const t=1-n;return t*t*e}function Ly(n,e){return 2*(1-n)*n*e}function Dy(n,e){return n*n*e}function Lo(n,e,t,i){return Py(n,e)+Ly(n,t)+Dy(n,i)}function Iy(n,e){const t=1-n;return t*t*t*e}function Uy(n,e){const t=1-n;return 3*t*t*n*e}function Ny(n,e){return 3*(1-n)*n*n*e}function Fy(n,e){return n*n*n*e}function Do(n,e,t,i,s){return Iy(n,e)+Uy(n,t)+Ny(n,i)+Fy(n,s)}class ip extends bi{constructor(e=new Ve,t=new Ve,i=new Ve,s=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ve){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Do(e,s.x,r.x,o.x,a.x),Do(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ky extends bi{constructor(e=new T,t=new T,i=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new T){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Do(e,s.x,r.x,o.x,a.x),Do(e,s.y,r.y,o.y,a.y),Do(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sp extends bi{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oy extends bi{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rp extends bi{constructor(e=new Ve,t=new Ve,i=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ve){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Lo(e,s.x,r.x,o.x),Lo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class op extends bi{constructor(e=new T,t=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new T){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Lo(e,s.x,r.x,o.x),Lo(e,s.y,r.y,o.y),Lo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ml extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(bd(a,l.x,c.x,u.x,h.x),bd(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Ve().fromArray(s))}return this}}var yu=Object.freeze({__proto__:null,ArcCurve:Ry,CatmullRomCurve3:xi,CubicBezierCurve:ip,CubicBezierCurve3:ky,EllipseCurve:pl,LineCurve:sp,LineCurve3:Oy,QuadraticBezierCurve:rp,QuadraticBezierCurve3:op,SplineCurve:ml});class zy extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yu[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new yu[s.type]().fromJSON(s))}return this}}class By extends zy{constructor(e){super(),this.type="Path",this.currentPoint=new Ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new sp(this.currentPoint.clone(),new Ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new rp(this.currentPoint.clone(),new Ve(e,t),new Ve(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new ip(this.currentPoint.clone(),new Ve(e,t),new Ve(i,s),new Ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new ml(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){const c=new pl(e,t,i,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class oo extends sn{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=wn(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,h=new T,d=new Ve,f=new T,g=new T,v=new T;let m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let M=0;M<=t;M++){const b=i+M*u*s,y=Math.sin(b),R=Math.cos(b);for(let C=0;C<=e.length-1;C++){h.x=e[C].x*y,h.y=e[C].y,h.z=e[C].x*R,o.push(h.x,h.y,h.z),d.x=M/t,d.y=C/(e.length-1),a.push(d.x,d.y);const L=l[3*C+0]*y,A=l[3*C+1],S=l[3*C+0]*R;c.push(L,A,S)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){const y=b+M*e.length,R=y,C=y+e.length,L=y+e.length+1,A=y+1;r.push(R,C,A),r.push(L,A,C)}this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("uv",new Ut(a,2)),this.setAttribute("normal",new Ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.points,e.segments,e.phiStart,e.phiLength)}}class ks extends oo{constructor(e=1,t=1,i=4,s=8){const r=new By;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new ks(e.radius,e.length,e.capSegments,e.radialSegments)}}class Io extends sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new T,u=new Ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zn extends sn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function M(){const y=new T,R=new T;let C=0;const L=(t-e)/i;for(let A=0;A<=r;A++){const S=[],x=A/r,P=x*(t-e)+e;for(let O=0;O<=s;O++){const V=O/s,F=V*l+a,W=Math.sin(F),$=Math.cos(F);R.x=P*W,R.y=-x*i+m,R.z=P*$,h.push(R.x,R.y,R.z),y.set(W,L,$).normalize(),d.push(y.x,y.y,y.z),f.push(V,1-x),S.push(g++)}v.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const x=v[S][A],P=v[S+1][A],O=v[S+1][A+1],V=v[S][A+1];(e>0||S!==0)&&(u.push(x,P,V),C+=3),(t>0||S!==r-1)&&(u.push(P,O,V),C+=3)}c.addGroup(p,C,0),p+=C}function b(y){const R=g,C=new Ve,L=new T;let A=0;const S=y===!0?e:t,x=y===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const P=g;for(let O=0;O<=s;O++){const F=O/s*l+a,W=Math.cos(F),$=Math.sin(F);L.x=S*$,L.y=m*x,L.z=S*W,h.push(L.x,L.y,L.z),d.push(0,x,0),C.x=W*.5+.5,C.y=$*.5*x+.5,f.push(C.x,C.y),g++}for(let O=0;O<s;O++){const V=R+O,F=P+O;y===!0?u.push(F,F+1,V):u.push(F+1,F,V),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gl extends Zn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new gl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ao extends sn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const b=new T,y=new T,R=new T;for(let C=0;C<t.length;C+=3)f(t[C+0],b),f(t[C+1],y),f(t[C+2],R),l(b,y,R,M)}function l(M,b,y,R){const C=R+1,L=[];for(let A=0;A<=C;A++){L[A]=[];const S=M.clone().lerp(y,A/C),x=b.clone().lerp(y,A/C),P=C-A;for(let O=0;O<=P;O++)O===0&&A===C?L[A][O]=S:L[A][O]=S.clone().lerp(x,O/P)}for(let A=0;A<C;A++)for(let S=0;S<2*(C-A)-1;S++){const x=Math.floor(S/2);S%2===0?(d(L[A][x+1]),d(L[A+1][x]),d(L[A][x])):(d(L[A][x+1]),d(L[A+1][x+1]),d(L[A+1][x]))}}function c(M){const b=new T;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){const M=new T;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];const y=m(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;o.push(y,1-R)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){const b=o[M+0],y=o[M+2],R=o[M+4],C=Math.max(b,y,R),L=Math.min(b,y,R);C>.9&&L<.1&&(b<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){const y=M*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){const M=new T,b=new T,y=new T,R=new T,C=new Ve,L=new Ve,A=new Ve;for(let S=0,x=0;S<r.length;S+=9,x+=6){M.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),C.set(o[x+0],o[x+1]),L.set(o[x+2],o[x+3]),A.set(o[x+4],o[x+5]),R.copy(M).add(b).add(y).divideScalar(3);const P=m(R);v(C,x+0,M,P),v(L,x+2,b,P),v(A,x+4,y,P)}}function v(M,b,y,R){R<0&&M.x===1&&(o[b]=M.x-1),y.x===0&&y.z===0&&(o[b]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ao(e.vertices,e.indices,e.radius,e.details)}}class $u extends ao{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $u(e.radius,e.detail)}}class En extends ao{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new En(e.radius,e.detail)}}class Vo extends ao{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vo(e.radius,e.detail)}}class rl extends sn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=e;const d=(t-e)/s,f=new T,g=new Ve;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=r+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const M=p+m,b=M,y=M+i+1,R=M+i+2,C=M+1;a.push(b,y,C),a.push(y,R,C)}}this.setIndex(a),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Tn extends sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new T,d=new T,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const M=[],b=p/i;let y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const C=R/t;h.x=-e*Math.cos(s+C*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+C*r)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(C+y,1-b),M.push(c++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const b=u[p][M+1],y=u[p][M],R=u[p+1][M],C=u[p+1][M+1];(p!==0||o>0)&&f.push(b,y,C),(p!==i-1||l<Math.PI)&&f.push(y,R,C)}this.setIndex(f),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ol extends ao{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ol(e.radius,e.detail)}}class ki extends sn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new T,h=new T,d=new T;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(v,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class as extends sn{constructor(e=new op(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new T,l=new T,c=new Ve;let u=new T;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),M(),p()}function m(b){u=e.getPointAt(b/t,u);const y=o.normals[b],R=o.binormals[b];for(let C=0;C<=s;C++){const L=C/s*Math.PI*2,A=Math.sin(L),S=-Math.cos(L);l.x=S*y.x+A*R.x,l.y=S*y.y+A*R.y,l.z=S*y.z+A*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){const R=(s+1)*(b-1)+(y-1),C=(s+1)*b+(y-1),L=(s+1)*b+y,A=(s+1)*(b-1)+y;g.push(R,C,A),g.push(C,L,A)}}function M(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)c.x=b/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new as(new yu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Vy extends yn{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Go extends Fs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ff,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gy extends Go{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Yu extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ap extends Yu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const sc=new Et,xd=new T,Md=new T;class lp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hu,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(xd),Md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Md),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const wd=new Et,bo=new T,rc=new T;class Hy extends lp{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),bo.setFromMatrixPosition(e.matrixWorld),i.position.copy(bo),rc.copy(i.position),rc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(rc),i.updateMatrixWorld(),s.makeTranslation(-bo.x,-bo.y,-bo.z),wd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wd)}}class Oi extends Yu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Hy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Wy extends lp{constructor(){super(new Wu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sd extends Yu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Wy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class qy{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Td(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Td();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Td(){return performance.now()}const Ed=new Et;class Ku{constructor(e,t,i=0,s=1/0){this.ray=new dl(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Gu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ed),this}intersectObject(e,t=!0,i=[]){return bu(e,this,i,t),i.sort(Ad),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)bu(e[s],this,i,t);return i.sort(Ad),i}}function Ad(n,e){return n.distance-e.distance}function bu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)bu(r[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Iu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Iu);const cp={value:0},Xy=`
uniform float uBioTime; uniform float uWobble; uniform float uWobbleScale; uniform float uWobbleSpeed; uniform float uDetail; uniform float uSeed;
float bioHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float bioNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(bioHash(i), bioHash(i + vec3(1,0,0)), f.x), mix(bioHash(i + vec3(0,1,0)), bioHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(bioHash(i + vec3(0,0,1)), bioHash(i + vec3(1,0,1)), f.x), mix(bioHash(i + vec3(0,1,1)), bioHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float bioField(vec3 p, vec3 off) {
  vec3 q = p * uWobbleScale + off;
  float t = uBioTime * uWobbleSpeed;
  float n = bioNoise(q + vec3(t, t * 0.7, -t * 0.4)) + 0.5 * bioNoise(q * 2.03 - vec3(t * 0.6, 0.0, t));
  n += uDetail * bioNoise(q * 6.1 + 3.7);
  return (n / (1.5 + uDetail) - 0.5) * 2.0;
}`;function qt(n){const e=new Gy({color:n.color,roughness:n.roughness??.42,metalness:n.metalness??0,clearcoat:n.clearcoat??.35,clearcoatRoughness:.35,opacity:n.opacity??1,transparent:n.transparent??(n.opacity!==void 0&&n.opacity<1),side:n.side??Fi,depthWrite:n.depthWrite??!(n.opacity!==void 0&&n.opacity<1),emissive:n.emissive??0,emissiveIntensity:n.emissiveIntensity??1,vertexColors:n.vertexColors??!1}),t={uRim:{value:new he(n.rim??n.color)},uRimStrength:{value:n.rimStrength??.6},uRimPower:{value:n.rimPower??2.6},uInner:{value:new he(n.inner??n.color)},uInnerStrength:{value:n.innerStrength??.12},uWobble:{value:n.wobble??0},uWobbleScale:{value:n.wobbleScale??1.4},uWobbleSpeed:{value:n.wobbleSpeed??.25},uDetail:{value:n.detail??.25},uSeed:{value:n.seed??0}};return e.organic=t,e.onBeforeCompile=i=>{Object.assign(i.uniforms,t,{uBioTime:cp}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
${Xy}`).replace("#include <beginnormal_vertex>",`
        vec3 bioOff = vec3(uSeed * 7.31, uSeed * 3.17, uSeed * 5.71);
        #ifdef USE_INSTANCING
          bioOff += instanceMatrix[3].xyz * 0.37;
        #endif
        vec3 objectNormal = normalize(normal);
        if (uWobble > 0.0) {
          // Re-derive the normal from the displaced surface with two tangent samples.
          vec3 tA = normalize(abs(objectNormal.y) < 0.99 ? cross(objectNormal, vec3(0.0, 1.0, 0.0)) : cross(objectNormal, vec3(1.0, 0.0, 0.0)));
          vec3 tB = cross(objectNormal, tA);
          float e = 0.06 / max(0.2, uWobbleScale);
          float h0 = bioField(position, bioOff), hA = bioField(position + tA * e, bioOff), hB = bioField(position + tB * e, bioOff);
          objectNormal = normalize(objectNormal - (tA * (hA - h0) + tB * (hB - h0)) * (uWobble / e));
        }
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3(tangent.xyz);
        #endif`).replace("#include <begin_vertex>",`
        vec3 transformed = vec3(position);
        if (uWobble > 0.0) transformed += normalize(normal) * bioField(position, bioOff) * uWobble;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uRim; uniform float uRimStrength; uniform float uRimPower; uniform vec3 uInner; uniform float uInnerStrength;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          float bioFacing = clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0);
          totalEmissiveRadiance += uRim * pow(1.0 - bioFacing, uRimPower) * uRimStrength;
          totalEmissiveRadiance += uInner * pow(bioFacing, 1.6) * uInnerStrength;
        }`)},e.customProgramCacheKey=()=>"organic",e}let Fr=null;function or(){if(Fr)return Fr;const n=document.createElement("canvas");n.width=n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),Fr=new _u(n),Fr.colorSpace=On,Fr}function jy(n){n.traverse(e=>{const t=e;t.geometry&&t.geometry.dispose();const i=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(const s of i){for(const r of Object.values(s))r instanceof Rn&&r!==Fr&&r.dispose();s.dispose()}}),n.removeFromParent()}const tt=Vp("cancer-cure-3d");function $y(){return n0({ns:"cancer-cure-3d",files:Object.assign({"../../../i18n/locales/cancer-cure-3d/ar.json":()=>$t(()=>import("./ar-CUZMLtcW.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/de.json":()=>$t(()=>import("./de-CNLp1plw.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/en.json":()=>$t(()=>import("./en-BeIoeD1O.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/es.json":()=>$t(()=>import("./es-BHkVWu79.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/fr.json":()=>$t(()=>import("./fr-CJZ6Onxh.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/hi.json":()=>$t(()=>import("./hi-DF4Dsu1y.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/hy.json":()=>$t(()=>import("./hy-B2G2Erep.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/it.json":()=>$t(()=>import("./it-D0RD2KwL.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/ja.json":()=>$t(()=>import("./ja-BsrMlZSM.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/ko.json":()=>$t(()=>import("./ko-DFStrjQY.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/pt.json":()=>$t(()=>import("./pt-zvuVuwkB.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/ru.json":()=>$t(()=>import("./ru-DHj151YK.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/tr.json":()=>$t(()=>import("./tr-AIB-9NCL.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/uk.json":()=>$t(()=>import("./uk-D26Fdjes.js"),[],import.meta.url),"../../../i18n/locales/cancer-cure-3d/zh-CN.json":()=>$t(()=>import("./zh-CN-Clf0Yv0F.js"),[],import.meta.url)})})}const Rt=Math.PI*2,qr=(n,e,t)=>n<e?e:n>t?t:n,lt=n=>qr(n,0,1),ht=(n,e,t)=>n+(e-n)*t,gt=n=>{const e=lt(n);return e*e*(3-2*e)},kr=n=>{const e=lt(n);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},Sn=(n,e,t,i)=>ht(n,e,1-Math.exp(-t*i)),Wt=(n,e,t)=>lt((n-e)/(t-e));class It{s;constructor(e=1){this.s=e>>>0}next(){let e=this.s+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}}function ue(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}class Yy{constructor(e,t){this.camera=e,t.addEventListener("pointerdown",s=>{this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY,button:s.button}),this.moved=0,this.dragged=!1,this.pointers.size===2&&(this.pinch=this.pinchDistance()),t.setPointerCapture?.(s.pointerId)}),t.addEventListener("pointermove",s=>{const r=this.pointers.get(s.pointerId);if(!r)return;const o=s.clientX-r.x,a=s.clientY-r.y;if(r.x=s.clientX,r.y=s.clientY,this.moved+=Math.abs(o)+Math.abs(a),this.moved>6&&(this.dragged=!0),!(!this.free||this.flight))if(this.pointers.size===2){const l=this.pinchDistance();this.pinch>0&&this.zoom(this.pinch/Math.max(1,l)),this.pinch=l}else r.button===2||r.button===1||s.shiftKey?this.pan(-o,a):(this.goalYaw-=o*.0052,this.goalPitch=qr(this.goalPitch+a*.0045,-1.45,1.45))});const i=s=>{this.pointers.delete(s.pointerId),this.pinch=0};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("wheel",s=>{s.preventDefault(),this.free&&!this.flight&&this.zoom(Math.exp(s.deltaY*.0011))},{passive:!1}),t.addEventListener("contextmenu",s=>s.preventDefault()),window.addEventListener("keydown",s=>{s.target?.tagName!=="INPUT"&&this.keys.add(s.code)}),window.addEventListener("keyup",s=>this.keys.delete(s.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.pointers.clear()})}target=new T;yaw=0;pitch=.2;dist=8;goalYaw=0;goalPitch=.2;goalDist=8;goalTarget=new T;free=!0;minDist=.6;maxDist=60;bounds=40;boundsCenter=new T;flight=null;shakeAmt=0;keys=new Set;pointers=new Map;pinch=0;dragged=!1;moved=0;drift=0;pinchDistance(){const[e,t]=[...this.pointers.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0}zoom(e){this.goalDist=qr(this.goalDist*e,this.minDist,this.maxDist)}pan(e,t){const i=this.goalDist*.0016,s=new T().setFromMatrixColumn(this.camera.matrixWorld,0),r=new T().setFromMatrixColumn(this.camera.matrixWorld,1);this.goalTarget.addScaledVector(s,e*i).addScaledVector(r,t*i)}get position(){return this.camera.position}get distance(){return this.dist}get flying(){return this.flight!==null}set(e,t,i){this.flight=null,this.adopt(e,t),i&&(this.camera.fov=i,this.camera.updateProjectionMatrix()),this.apply()}adopt(e,t){const i=new T().subVectors(e,t);this.dist=this.goalDist=Math.max(.01,i.length()),this.yaw=this.goalYaw=Math.atan2(i.x,i.z),this.pitch=this.goalPitch=Math.asin(qr(i.y/this.dist,-1,1)),this.target.copy(t),this.goalTarget.copy(t)}flyTo(e,t,i=1.6,s={}){return this.flight?.done(),new Promise(r=>{this.flight={fromPos:this.camera.position.clone(),fromLook:this.target.clone(),toPos:e.clone(),toLook:t.clone(),fromFov:this.camera.fov,toFov:s.fov??this.camera.fov,t:0,dur:Math.max(.01,i),done:r,arc:s.arc??0}})}focus(e,t,i=1.2){const s=new T().subVectors(this.camera.position,e);return s.lengthSq()<1e-6&&s.set(0,0,1),s.normalize(),this.flyTo(e.clone().addScaledVector(s,t),e,i)}shake(e){this.shakeAmt=Math.max(this.shakeAmt,e)}update(e){const t=this.flight;if(t){t.t+=e/t.dur;const i=kr(Math.min(1,t.t)),s=new T().lerpVectors(t.fromPos,t.toPos,i),r=new T().lerpVectors(t.fromLook,t.toLook,i);if(t.arc){const o=new T().subVectors(t.toPos,t.fromPos).cross(new T(0,1,0)).normalize();s.addScaledVector(o,Math.sin(i*Math.PI)*t.arc)}this.camera.fov=t.fromFov+(t.toFov-t.fromFov)*i,this.camera.updateProjectionMatrix(),this.adopt(s,r),t.t>=1&&(this.flight=null,t.done())}else{if(this.free){const s=this.keys,r=this.goalDist*.9*e,o=new T(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),a=new T(o.z*-1,0,o.x);(s.has("KeyW")||s.has("ArrowUp"))&&this.goalTarget.addScaledVector(o,r),(s.has("KeyS")||s.has("ArrowDown"))&&this.goalTarget.addScaledVector(o,-r),(s.has("KeyD")||s.has("ArrowRight"))&&this.goalTarget.addScaledVector(a,r),(s.has("KeyA")||s.has("ArrowLeft"))&&this.goalTarget.addScaledVector(a,-r),s.has("KeyE")&&(this.goalTarget.y+=r),s.has("KeyQ")&&(this.goalTarget.y-=r),(s.has("Equal")||s.has("NumpadAdd"))&&this.zoom(Math.exp(-1.4*e)),(s.has("Minus")||s.has("NumpadSubtract"))&&this.zoom(Math.exp(1.4*e)),this.drift&&this.pointers.size===0&&(this.goalYaw+=this.drift*e)}const i=new T().subVectors(this.goalTarget,this.boundsCenter);i.length()>this.bounds&&this.goalTarget.copy(this.boundsCenter).addScaledVector(i.normalize(),this.bounds),this.yaw=Sn(this.yaw,this.goalYaw,9,e),this.pitch=Sn(this.pitch,this.goalPitch,9,e),this.dist=Sn(this.dist,this.goalDist,7,e),this.target.x=Sn(this.target.x,this.goalTarget.x,8,e),this.target.y=Sn(this.target.y,this.goalTarget.y,8,e),this.target.z=Sn(this.target.z,this.goalTarget.z,8,e)}if(this.apply(),this.shakeAmt>.001){const i=this.shakeAmt*.05*Math.max(.3,this.dist*.2);this.camera.position.x+=(Math.random()-.5)*i,this.camera.position.y+=(Math.random()-.5)*i,this.shakeAmt*=Math.exp(-6*e)}}apply(){const e=Math.cos(this.pitch);this.camera.position.set(this.target.x+Math.sin(this.yaw)*e*this.dist,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+Math.cos(this.yaw)*e*this.dist),this.camera.lookAt(this.target)}}const up={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class cr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ky=new Wu(-1,1,1,-1,0,1);class Jy extends sn{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}}const Zy=new Jy;class vl{constructor(e){this._mesh=new dt(Zy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ky)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class hp extends cr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof yn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=sr.clone(e.uniforms),this.material=new yn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vl(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Cd extends cr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Qy extends cr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class eb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ve);this._width=i.width,this._height=i.height,t=new oi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ui}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hp(up),this.copyPass.material.blending=Ii,this.clock=new qy}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Cd!==void 0&&(o instanceof Cd?i=!0:o instanceof Qy&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tb extends cr{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new he}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}const nb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new he(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class eo extends cr{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ve(e.x,e.y):new Ve(256,256),this.clearColor=new he(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new oi(r,o,{type:Ui}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new oi(r,o,{type:Ui});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new oi(r,o,{type:Ui});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=nb;this.highPassUniforms=sr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=up;this.copyUniforms=sr.clone(u.uniforms),this.blendMaterial=new yn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:cn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new he,this.oldClearAlpha=1,this.basic=new on,this.fsQuad=new vl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ve(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=eo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=eo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new yn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ve(.5,.5)},direction:{value:new Ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new yn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}eo.BlurDirectionX=new Ve(1,0);eo.BlurDirectionY=new Ve(0,1);const ib={defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};class sb extends cr{constructor(e,t,i){super(),this.scene=e,this.camera=t;const s=i.focus!==void 0?i.focus:1,r=i.aperture!==void 0?i.aperture:.025,o=i.maxblur!==void 0?i.maxblur:1;this.renderTargetDepth=new oi(1,1,{minFilter:zn,magFilter:zn,type:Ui}),this.renderTargetDepth.texture.name="BokehPass.depth",this.materialDepth=new Qf,this.materialDepth.depthPacking=Nf,this.materialDepth.blending=Ii;const a=ib,l=sr.clone(a.uniforms);l.tDepth.value=this.renderTargetDepth.texture,l.focus.value=s,l.aspect.value=t.aspect,l.aperture.value=r,l.maxblur.value=o,l.nearClip.value=t.near,l.farClip.value=t.far,this.materialBokeh=new yn({defines:Object.assign({},a.defines),uniforms:l,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.uniforms=l,this.fsQuad=new vl(this.materialBokeh),this._oldClearColor=new he}render(e,t,i){this.scene.overrideMaterial=this.materialDepth,e.getClearColor(this._oldClearColor);const s=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this.renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=i.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this.fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(s),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this.renderTargetDepth.setSize(e,t)}dispose(){this.renderTargetDepth.dispose(),this.materialDepth.dispose(),this.materialBokeh.dispose(),this.fsQuad.dispose()}}const rb={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ob extends cr{constructor(){super();const e=rb;this.uniforms=sr.clone(e.uniforms),this.material=new Vy({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new vl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===Yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ab={uniforms:{tDiffuse:{value:null},uTint:{value:new he(1,1,1)},uVignette:{value:.5},uGrain:{value:.06},uTime:{value:0},uAberration:{value:.0015},uFlash:{value:new Jt(1,1,1,0)},uDesat:{value:0},uBars:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
    }`},xu={exposure:1.05,bloomStrength:.75,bloomThreshold:.72,bloomRadius:.7,tint:new he(1,1,1),vignette:.55};class lb{gl;scene=new My;camera=new Kn(50,16/9,.05,600);composer;bloom;bokeh;grade;quality="high";baseTint=new he(1,1,1);bars=0;barsTarget=0;desat=0;desatTarget=0;flashA=0;dof=!1;focusDistance=6;aperture=1;constructor(e){this.gl=new xy({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.gl.toneMapping=Uu,this.gl.outputColorSpace=On,this.scene.add(this.camera),this.composer=new eb(this.gl),this.composer.addPass(new tb(this.scene,this.camera)),this.bokeh=new sb(this.scene,this.camera,{focus:6,aperture:2e-4,maxblur:.009}),this.bokeh.enabled=!1,this.composer.addPass(this.bokeh),this.bloom=new eo(new Ve(1280,720),.7,.6,.85),this.composer.addPass(this.bloom),this.grade=new hp(ab),this.composer.addPass(this.grade),this.composer.addPass(new ob),this.applyLook(xu),this.resize(),window.addEventListener("resize",()=>this.resize())}setQuality(e){this.quality=e,this.bloom.enabled=e!=="low",this.resize()}resize(){const e=window.innerWidth,t=window.innerHeight,i=this.quality==="high"?2:this.quality==="medium"?1.25:1,s=Math.min(window.devicePixelRatio||1,i);this.gl.setPixelRatio(s),this.gl.setSize(e,t,!1),this.composer.setPixelRatio(s),this.composer.setSize(e,t),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}applyLook(e){const t={...xu,...e};this.gl.toneMappingExposure=t.exposure,this.bloom.strength=t.bloomStrength,this.bloom.threshold=t.bloomThreshold,this.bloom.radius=t.bloomRadius,this.baseTint.copy(t.tint),this.grade.uniforms.uVignette.value=t.vignette}flash(e,t=.8){this.grade.uniforms.uFlash.value.set((e>>16&255)/255,(e>>8&255)/255,(e&255)/255,t),this.flashA=t}render(e,t){const i=this.grade.uniforms;if(this.bars=Sn(this.bars,this.barsTarget,5,e),this.desat=Sn(this.desat,this.desatTarget,4,e),this.flashA=Math.max(0,this.flashA-e*1.6),i.uFlash.value.w=this.flashA,i.uBars.value=this.bars,i.uDesat.value=this.desat,i.uTime.value=t,i.uTint.value.copy(this.baseTint),this.bokeh.enabled=this.dof&&this.quality==="high",this.bokeh.enabled){const s=this.bokeh.uniforms;s.focus.value=this.focusDistance,s.aperture.value=2e-4*this.aperture}this.composer.render(e)}}const es=["m1","m2","m3","m4","m5","m6","m7"],dp=["firstLook","cartographer","perfectQuiz","m1_spotter","m2_scout","m3_brakesOff","m4_lockAndKey","m5_balance","m6_planner","m7_tumorBoard","scholar","graduate"],Rd="cancer-cure-3d:v1",oc=()=>({missions:{},achievements:[],introSeen:!1,settings:{quality:"high",volume:.8,music:.7,sfx:.9}});class cb{constructor(e,t){this.canvas=e,this.audio=t,this.renderer=new lb(e),this.rig=new Yy(this.renderer.camera,e),this.save=this.load(),this.applySettings(),e.addEventListener("pointermove",i=>{this.mouse.set(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1)}),e.addEventListener("pointerleave",()=>this.mouse.set(9,9)),e.addEventListener("pointerup",i=>{if(this.rig.dragged||i.button!==0)return;this.mouse.set(i.clientX/window.innerWidth*2-1,-(i.clientY/window.innerHeight)*2+1);const s=this.pick();s&&this.openInfo(s.item,s.point)})}renderer;rig;save;ui;time=0;last=0;missionId=null;mission=null;stepIndex=0;paused=!1;backdrop=null;film=null;inspectables=new Map;seen=new Set;hover=null;current=null;returnView=null;labels=new Set;ray=new Ku;mouse=new Ve(9,9);pickClock=0;captionTimer=0;stepDone=!1;factories={};makeMenu=null;makeFilm=null;load(){try{const e=localStorage.getItem(Rd);if(e){const t=JSON.parse(e),i=oc();return{...i,...t,settings:{...i.settings,...t.settings??{}}}}}catch{}return oc()}persist(){try{localStorage.setItem(Rd,JSON.stringify(this.save))}catch{}}resetProgress(){const e=this.save.settings;this.save={...oc(),settings:e},this.persist()}applySettings(){const e=this.save.settings;this.renderer.setQuality(e.quality),this.audio.setVolume(e.volume,e.music,e.sfx)}unlocked(e){const t=es.indexOf(e);return t===0||!!this.save.missions[es[t-1]]?.done}achieve(e){this.save.achievements.includes(e)||!dp.includes(e)||(this.save.achievements.push(e),this.persist(),this.audio.sfx("achievement"),this.ui.achievement(e))}boot(){this.last=performance.now(),requestAnimationFrame(this.loop)}clearScene(){this.mission&&(this.renderer.scene.remove(this.mission.group),this.mission.dispose(),this.mission=null,this.missionId=null),this.backdrop&&(this.renderer.scene.remove(this.backdrop.group),this.backdrop.dispose(),this.backdrop=null),this.film=null,this.inspectables.clear(),this.seen.clear(),this.hover=null,this.current=null,this.returnView=null;for(const t of[...this.labels])this.labels.delete(t),this.ui.labelRemoved(t);this.ui.setControls([]),this.ui.setReadouts([]),this.ui.showInfo(null),this.ui.caption(null),this.ui.compare(null),this.ui.panel(null),this.ui.setHover(null);const e=this.renderer;e.barsTarget=0,e.desatTarget=0,e.dof=!1,e.applyLook(xu),e.camera.fov=50,e.camera.updateProjectionMatrix(),this.rig.free=!0,this.rig.drift=0,this.rig.bounds=40,this.rig.minDist=.6,this.rig.maxDist=60,this.rig.boundsCenter.set(0,0,0),this.paused=!1}stage(e){const t=this.renderer.scene;t.add(e.group),t.background=e.background??new he(263948),t.fog=e.fog??null}toMenu(){this.backdrop&&!this.film&&!this.mission||(this.clearScene(),this.makeMenu&&(this.backdrop=this.makeMenu(this),this.stage(this.backdrop)),this.rig.free=!1,this.audio.music("menu"),this.audio.heartbeat(0))}playFilm(){if(this.clearScene(),!this.makeFilm){this.ui.filmEnded();return}this.film=this.makeFilm(this),this.backdrop=this.film,this.stage(this.film),this.rig.free=!1,this.renderer.barsTarget=1,this.audio.music("intro")}startMission(e){const t=this.factories[e];if(!t)return;this.clearScene(),this.missionId=e;const i=t(this.context(e));this.mission=i,this.stage({group:i.group,background:i.background,fog:i.fog,update:()=>{},dispose:()=>{}}),i.look&&this.renderer.applyLook(i.look),this.rig.bounds=i.bounds??30,this.rig.minDist=i.minDist??.8,this.rig.maxDist=i.maxDist??45,this.rig.set(i.home.pos,i.home.look),this.stepIndex=-1,this.ui.missionStarted(e,i.steps.length),this.audio.heartbeat(58),this.gotoStep(0)}gotoStep(e){const t=this.mission;if(!t)return;if(this.stepIndex>=0&&t.steps[this.stepIndex]?.exit?.(),this.closeInfo(!1),e>=t.steps.length){this.audio.duck(.6),this.ui.startQuiz(t);return}this.stepIndex=e,this.stepDone=!1;const i=t.steps[e];this.ui.stepChanged(e,i),i.enter?.()}nextStep(){this.mission&&this.stepDone&&(this.audio.sfx("uiClick"),this.gotoStep(this.stepIndex+1))}skipStep(){this.mission&&this.gotoStep(this.stepIndex+1)}finishMission(e){const t=this.missionId;if(!t)return;this.audio.duck(0);const i=this.save.missions[t];this.save.missions[t]={done:!0,best:Math.max(i?.best??0,e)},this.persist(),this.audio.sfx("missionComplete"),this.audio.music("hope"),t==="m1"&&this.achieve("firstLook"),this.inspectables.size>0&&[...this.inspectables.keys()].every(s=>this.seen.has(s))&&this.achieve("cartographer"),e>=1&&this.achieve("perfectQuiz"),es.every(s=>this.save.missions[s]?.done)&&(this.achieve("graduate"),es.every(s=>(this.save.missions[s]?.best??0)>=1)&&this.achieve("scholar"))}pick(){if(!this.mission||this.paused||this.rig.flying)return null;this.ray.setFromCamera(this.mouse,this.renderer.camera);let e=null;for(const t of this.inspectables.values()){if(t===this.current||t.enabled&&!t.enabled()||!t.object.visible)continue;const i=this.ray.intersectObject(t.object,!0)[0];i&&(!e||i.distance<e.d)&&(e={item:t,point:i.point,d:i.distance})}return e}openInfo(e,t){this.current?this.current.highlight?.(0):this.returnView={pos:this.rig.position.clone(),look:this.rig.target.clone()},this.current=e,this.seen.add(e.id);const i=new Ns().setFromObject(e.object),s=i.getBoundingSphere(new zi),r=e.object.isInstancedMesh,o=e.anchor?e.anchor():r&&t?t.clone():s.center,a=e.distance??(r?4:Math.max(.6,s.radius*3.2));this.rig.focus(o,a,1.1),e.highlight?.(1),e.onInspect?.(),this.audio.sfx("inspect"),this.ui.showInfo(e)}closeInfo(e=!0){this.current&&(this.current.highlight?.(0),this.current=null,this.ui.showInfo(null),e&&this.returnView&&this.rig.flyTo(this.returnView.pos,this.returnView.look,.9),this.returnView=null)}context(e){const t=this;return{id:e,renderer:this.renderer,scene:this.renderer.scene,camera:this.rig,audio:this.audio,quality:this.save.settings.quality,t:tt,inspect:{add:i=>{this.inspectables.set(i.id,i)},remove:i=>{this.current?.id===i&&this.closeInfo(!1),this.inspectables.delete(i)},seen:i=>this.seen.has(i),count:i=>(i??[...this.inspectables.keys()]).filter(s=>this.seen.has(s)).length,open:i=>{const s=this.inspectables.get(i);s&&this.openInfo(s)}},controls:i=>this.ui.setControls(i),readouts:i=>this.ui.setReadouts(i),label(i,s,r){const a={key:i,anchor:typeof s=="function"?s:()=>s.getWorldPosition(new T),evidence:r?.evidence,tone:r?.tone,visible:!0};return t.labels.add(a),t.ui.labelAdded(a),{remove:()=>{t.labels.delete(a)&&t.ui.labelRemoved(a)},setVisible:l=>{a.visible=l}}},caption:(i,s)=>{this.ui.caption(i?tt(i):null),this.captionTimer=i?s??0:0},compare:i=>this.ui.compare(i),panel:i=>this.ui.panel(i),toast:(i,s)=>this.ui.toast(tt(i),s),achieve:i=>this.achieve(i)}}loop=e=>{requestAnimationFrame(this.loop);const t=Math.min(.05,(e-this.last)/1e3);this.last=e,this.tick(t)};tick(e){const t=this.paused?0:e;this.time+=t,cp.value=this.time;const i=this.mission;if(i&&t>0){const s=i.steps[this.stepIndex];if(s?.update?.(t,this.time),i.update(t,this.time),s){const r=Math.max(0,Math.min(1,s.progress()));this.ui.stepProgress(r),r>=1&&!this.stepDone&&(this.stepDone=!0,this.audio.sfx("objective"))}if(this.captionTimer>0&&(this.captionTimer-=t,this.captionTimer<=0&&this.ui.caption(null)),(this.pickClock+=e)>.07){this.pickClock=0;const r=this.pick()?.item??null;r!==this.hover&&(this.hover&&this.hover!==this.current&&this.hover.highlight?.(0),this.hover=r,r&&(r.highlight?.(.6),this.audio.sfx("uiHover",{gain:.5})),this.ui.setHover(r))}}else this.backdrop&&t>0&&(this.backdrop.update(t,this.time),this.film?.finished&&(this.film=null,this.renderer.barsTarget=0,this.save.introSeen=!0,this.persist(),this.ui.filmEnded()));this.rig.update(e),this.ui.frame(e),this.renderer.render(e,this.time)}}const Jn={healthy:15906984,cancer:11544666,tcell:12574975,nk:10476751,macrophage:15984324,dendritic:13218805,rbc:11538464,platelet:15786656,fibroblast:14268812,endothelial:15245480,stem:16769224,treg:15908976},ei={scale:1,shape:[1,1,1],rim:16777215,inner:16777215,rimStr:.55,innerStr:.14,opacity:.52,wobble:.035,wScale:1.6,wSpeed:.2,fine:.25,rough:.36,coat:.5,nuc:.35,nucColor:5917340,nucleoli:1,nucOffset:[0,0,0],mito:6,er:!1,granules:0,granuleColor:8000544,marker:9427384,stud:1,villi:!1,polar:!1,active:16765096},fp={healthy:{...ei,rim:16767436,inner:16751236,mito:7,er:!0},cancer:{...ei,rim:16736154,inner:16726618,rimStr:.75,innerStr:.32,opacity:.6,wobble:.09,wScale:1,wSpeed:.3,fine:.45,rough:.46,coat:.3,nuc:.57,nucColor:3808348,nucleoli:3,mito:4,marker:16752688,active:16738874},tcell:{...ei,scale:.55,rim:15267583,inner:8374527,rimStr:.6,innerStr:.16,opacity:.55,wobble:.05,wScale:4.5,wSpeed:.5,fine:.8,nuc:.76,nucColor:3952542,mito:0,marker:4251903,villi:!0,polar:!0,active:14221311},treg:{...ei,scale:.55,rim:16769704,inner:16755258,rimStr:.6,innerStr:.16,opacity:.55,wobble:.05,wScale:4.5,wSpeed:.5,fine:.8,nuc:.76,nucColor:6965870,mito:0,marker:16765514,villi:!0,polar:!0,active:16773296},nk:{...ei,scale:.65,rim:14221301,inner:6279352,rimStr:.6,innerStr:.16,opacity:.5,wobble:.05,wScale:4,wSpeed:.5,fine:.7,nuc:.56,nucColor:3952526,nucOffset:[.05,0,-.22],mito:0,granules:14,granuleColor:8000544,marker:7336144,villi:!0,polar:!0,active:14745592},macrophage:{...ei,scale:1.4,rim:16774876,inner:16767120,opacity:.55,wobble:.13,wScale:1.1,wSpeed:.35,fine:.4,nuc:.34,nucOffset:[.14,.04,-.1],mito:6,er:!0,granules:12,granuleColor:13214298,marker:16110986,active:16771488},dendritic:{...ei,scale:1.1,shape:[.58,.58,.58],rim:15721727,inner:11111664,opacity:.62,wobble:.06,wScale:2.2,wSpeed:.3,nuc:.5,nucColor:4535679,mito:4,marker:14268671,active:15786239},rbc:{...ei,scale:.5,rim:16734794,inner:14160926,rimStr:.45,innerStr:.2,opacity:.97,wobble:.025,wScale:1.5,wSpeed:.3,fine:.1,rough:.22,coat:.9,nuc:0,mito:0,marker:16747130,stud:.5,active:16740448},platelet:{...ei,scale:.2,shape:[1,.42,.85],rim:16775376,inner:15255648,opacity:.9,wobble:.05,wScale:2,wSpeed:.4,nuc:0,mito:0,marker:16771488,stud:.6,active:16773808},fibroblast:{...ei,scale:.9,shape:[2.4,.5,.6],rim:16114372,inner:14723176,opacity:.6,wobble:.04,wScale:1.8,nuc:.42,mito:5,er:!0,marker:15255706,stud:.7,active:16769200},endothelial:{...ei,shape:[1.8,.2,1.15],rim:16765140,inner:15235720,opacity:.72,wobble:.02,wScale:1.6,nuc:.45,nucColor:6965900,mito:3,marker:16756928,stud:.5,active:16761024},stem:{...ei,scale:.9,rim:16777215,inner:16763024,rimStr:.7,innerStr:.24,opacity:.5,nuc:.47,nucColor:5984952,nucleoli:2,mito:5,er:!0,marker:10479871,active:16773848}},ub={healthy:0,cancer:1,tcell:2,nk:3,macrophage:4,dendritic:5,rbc:6,platelet:7,fibroblast:8,endothelial:9,stem:10,treg:11},Ju=(n,e)=>e.copy(n),hb=(n,e)=>{const t=n.x*n.x+n.z*n.z;return e.set(n.x,n.y*(.1036+1.0013*t-.5614*t*t),n.z)},db=(n,e)=>{const t=.42+.58*(1-n.x*n.x);return e.set(n.x,n.y*t,n.z*t)};function ti(n,e){const t=n.range(-1,1),i=n.range(0,Rt),s=Math.sqrt(Math.max(0,1-t*t));return e.set(Math.cos(i)*s,t,Math.sin(i)*s)}function Uo(n,e,t,i,s,r,o){const a=new It(n),l=[],c=new T;for(let u=0;u<e;u++)ti(a,c),l.push(c.x,c.y,c.z,a.range(t,i)*(a.chance(o)?-.45:1),1/a.range(s,r));return(u,h)=>{const d=u.x,f=u.y,g=u.z;let v=1;for(let m=0;m<l.length;m+=5)v+=l[m+3]*Math.exp((d*l[m]+f*l[m+1]+g*l[m+2]-1)*l[m+4]);return h.set(d*v,f*v,g*v)}}const Pd=new Map;function pp(n,e){const t=Math.abs(Math.floor(e));let i="sphere";n==="cancer"?i=`cancer${t%4}`:n==="macrophage"?i=`macro${t%3}`:n==="platelet"?i=`plate${t%2}`:n==="rbc"?i="disc":n==="fibroblast"&&(i="spindle");let s=Pd.get(i);return s||(n==="cancer"?s=Uo(101+t%4,8,.1,.26,.1,.3,.3):n==="macrophage"?s=Uo(211+t%3,7,.22,.5,.05,.14,.1):n==="platelet"?s=Uo(307+t%2,6,.08,.2,.06,.15,.2):n==="rbc"?s=hb:n==="fibroblast"?s=db:s=Ju,Pd.set(i,s)),{key:i,fn:s}}const Ld=new Map;function ai(n,e){let t=Ld.get(n);return t||(t=e(),Ld.set(n,t)),t}const Mi=new T,ys=new T,Dd=new T,Yn=new T,Ht=new T,Br=new T,qn=new T,Dn=new Et,Ki=new un,Js=new T,al=new T(0,1,0),mp=new T(1,0,0);function Xr(n,e,t=1,i=1,s=1){const r=new En(1,n);r.deleteAttribute("uv");const o=r.attributes.position,a=r.attributes.normal,l=.02;for(let c=0;c<o.count;c++)Yn.fromBufferAttribute(o,c).normalize(),Math.abs(Yn.y)<.99?Mi.crossVectors(al,Yn).normalize():Mi.crossVectors(mp,Yn).normalize(),ys.crossVectors(Yn,Mi),e(Yn,Ht),e(Dd.copy(Yn).addScaledVector(Mi,l).normalize(),Br),Mi.subVectors(Br,Ht),e(Dd.copy(Yn).addScaledVector(ys,l).normalize(),Br),ys.subVectors(Br,Ht),Mi.set(Mi.x*t,Mi.y*i,Mi.z*s),ys.set(ys.x*t,ys.y*i,ys.z*s),qn.crossVectors(Mi,ys).normalize(),o.setXYZ(c,Ht.x*t,Ht.y*i,Ht.z*s),a.setXYZ(c,qn.x,qn.y,qn.z);return r.computeBoundingSphere(),r.computeBoundingBox(),r}function gp(n){const e=[],t=[];for(const s of n){const r=s.geo.index?s.geo.toNonIndexed():s.geo.clone();r.applyMatrix4(s.matrix);const o=r.attributes.position,a=r.attributes.normal;for(let l=0;l<o.count;l++)e.push(o.getX(l),o.getY(l),o.getZ(l)),t.push(a.getX(l),a.getY(l),a.getZ(l));r.dispose(),s.geo.dispose()}const i=new sn;return i.setAttribute("position",new Ut(e,3)),i.setAttribute("normal",new Ut(t,3)),i.computeBoundingSphere(),i.computeBoundingBox(),i}const fb=[2,6,12],pb=[1,3,7];function vp(n){n.deleteAttribute("uv");const e=n.attributes.normal,t=n.attributes.position;for(let i=0;i<e.count;i++)qn.fromBufferAttribute(e,i),qn.lengthSq()<.25&&qn.fromBufferAttribute(t,i),qn.normalize(),e.setXYZ(i,qn.x,qn.y,qn.z);return n}const Pr=n=>ai(`s${n}`,()=>Xr(n,Ju)),mb=()=>ai("stud",()=>gp([{geo:new Zn(.014,.022,.1,4,1,!0),matrix:new Et().makeTranslation(0,.04,0)},{geo:new En(.036,0),matrix:new Et().makeTranslation(0,.105,0)}])),gb=()=>ai("villus",()=>{const n=new Zn(.008,.034,.17,5,1,!0);return n.translate(0,.065,0),n.deleteAttribute("uv"),n}),vb=()=>ai("mito",()=>vp(new ks(.042,.13,2,6))),_b=()=>ai("rod",()=>vp(new ks(.028,.1,1,4)).rotateZ(Math.PI/2)),yb=()=>ai("er",()=>{const n=new It(77),e=[],t=[1.17,1.33,1.49];for(let i=0;i<t.length;i++){const s=new un().setFromEuler(new Vn(n.range(-.5,.5)+(i===1?1.2:0),n.range(0,Rt),n.range(-.5,.5))),r=new Et().compose(new T,s,new T(1,1,3.2));e.push({geo:new ki(t[i],.045,6,20,n.range(2.2,3.6)),matrix:r})}return gp(e)});function bb(n,e){return ai(`arms${n}:${e}`,()=>{const t=new It(900+n),i=[],s=[],r=[3,5,6][e],o=[3,5,7][e],a=[5,7,8][e],l=new T,c=new T,u=new T,h=new T,d=new T,f=new T,g=new T,v=new T,m=new T,p=(y,R)=>R.lerpVectors(l,c,y).addScaledVector(u,Math.sin(Math.PI*y)),M=(y,R,C)=>{const L=i.length/3;h.subVectors(c,l).normalize(),Math.abs(h.y)<.9?h.cross(al).normalize():h.cross(mp).normalize();for(let A=0;A<o;A++){const S=A/(o-1);p(S,m),f.subVectors(c,l).addScaledVector(u,Math.PI*Math.cos(Math.PI*S)).normalize(),g.copy(h).addScaledVector(f,-h.dot(f)).normalize(),v.crossVectors(f,g);const x=ht(y,R,Math.pow(S,.8))*(1+C*Math.pow(1-S,4));for(let P=0;P<r;P++){const O=P/r*Rt,V=Math.cos(O)*x,F=Math.sin(O)*x;i.push(m.x+g.x*V+v.x*F,m.y+g.y*V+v.y*F,m.z+g.z*V+v.z*F)}}for(let A=0;A<o-1;A++)for(let S=0;S<r;S++){const x=L+A*r+S,P=L+A*r+(S+1)%r,O=x+r,V=P+r;s.push(x,P,O,P,V,O)}};for(let y=0;y<a;y++){const R=1-(2*y+1)/a,C=Math.sqrt(1-R*R),L=y*2.39996+n;d.set(Math.cos(L)*C,R,Math.sin(L)*C).addScaledVector(ti(t,f),.25).normalize();const A=t.range(.85,1.35),S=t.range(.1,.14);l.copy(d).multiplyScalar(.4),c.copy(d).multiplyScalar(.5+A).addScaledVector(ti(t,f),.3),ti(t,u).addScaledVector(d,-u.dot(d)).normalize().multiplyScalar(t.range(.08,.26));const x=l.clone(),P=c.clone(),O=u.clone();if(M(S,.012,.9),e>0){const V=t.int(1,2);for(let F=0;F<V;F++){l.copy(x),c.copy(P),u.copy(O);const W=t.range(.35,.7);p(W,m);const $=ht(S,.012,Math.pow(W,.8))*.85;ti(t,f),f.multiplyScalar(.9).add(d).normalize(),l.copy(m),c.copy(m).addScaledVector(f,t.range(.35,.65)),ti(t,u).addScaledVector(f,-u.dot(f)).normalize().multiplyScalar(t.range(.04,.14)),M($,.01,0)}}}const b=new sn;return b.setAttribute("position",new Ut(i,3)),b.setIndex(s),b.computeVertexNormals(),b.computeBoundingSphere(),b.computeBoundingBox(),b})}function xb(n){const e={value:0},t=n.onBeforeCompile;return n.onBeforeCompile=(i,s)=>{t.call(n,i,s),i.uniforms.uDivide=e,i.vertexShader=`uniform float uDivide;
`+i.vertexShader.replace("#include <project_vertex>",`
      if (uDivide > 0.0) {
        float cleaveX = transformed.x;
        transformed.x *= 1.0 + 0.55 * uDivide;
        transformed.yz *= (1.0 - 0.85 * uDivide * exp(-cleaveX * cleaveX / 0.09)) * (1.0 - 0.18 * uDivide);
      }
      #include <project_vertex>`)},n.customProgramCacheKey=()=>"organic-cleave",e}function Mb(n){const e=n.onBeforeCompile;n.onBeforeCompile=(t,i)=>{e.call(n,t,i),t.vertexShader=`attribute float instanceAlpha;
varying float vInstanceAlpha;
`+t.vertexShader.replace("#include <project_vertex>",`
      vInstanceAlpha = instanceAlpha;
      #include <project_vertex>`),t.fragmentShader=`varying float vInstanceAlpha;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.a *= vInstanceAlpha;`)},n.customProgramCacheKey=()=>"organic-swarm-alpha"}function Ea(n,e,t,i,s=1){return qt({color:e,rim:n.rim,rimStrength:n.rimStr,rimPower:2.4,inner:n.inner,innerStrength:n.innerStr,wobble:n.wobble*s,wobbleScale:n.wScale,wobbleSpeed:n.wSpeed,detail:n.fine,roughness:n.rough,clearcoat:n.coat,opacity:i,transparent:!0,depthWrite:i>=.9,seed:t})}const wb=new he(7036754),Sb=new he(3814188),Tb=new he(1182236),ac=new he(.75,.95,1),Mu=new he(1,1,1),Aa=64,Eb=Math.PI*(3-Math.sqrt(5));class Ab{kind;group=new rt;membrane;nucleus=null;radius;state={health:1,dividing:0,apoptosis:0,highlight:0,active:0,markers:0};cfg;detail;seed;phase;surf;root=new rt;body=new rt;skin;uDivide;skins=[];tints=[];materials=[];instanced=[];baseColor;activeColor;rimColor;innerColor;color=new he;shape=new T(1,1,1);ball;cleave=0;hi=-1;nucMat=null;nucRadius=0;nucBase=new T;organelles=null;arms=null;markers=null;villi=null;blebs=null;mitosis=null;fragments=null;constructor(e){const t=fp[e.kind];this.kind=e.kind,this.cfg=t,this.detail=e.detail??1,this.seed=e.seed??1;const i=new It(Math.imul(Math.floor(this.seed)+1,2654435761)+ub[e.kind]*977>>>0);this.phase=i.range(0,Rt),this.radius=(e.radius??1)*t.scale*(e.kind==="cancer"?i.range(.85,1.3):1),this.ball=Math.cbrt(t.shape[0]*t.shape[1]*t.shape[2]),this.baseColor=new he(Jn[e.kind]),this.activeColor=new he(t.active),this.rimColor=new he(t.rim),this.innerColor=new he(t.inner);const s=pp(e.kind,this.seed);this.surf=s.fn;const r=fb[this.detail];if(this.skin=this.own(Ea(t,Jn[e.kind],this.seed%97+i.next(),t.opacity)),this.uDivide=xb(this.skin),this.skins.push({mat:this.skin,opacity:t.opacity}),this.membrane=new dt(ai(`m:${s.key}:${r}`,()=>Xr(r,s.fn)),this.skin),this.membrane.renderOrder=2,this.group.name=`cell:${e.kind}`,this.group.add(this.root),this.root.add(this.body),this.buildInterior(i),this.body.add(this.membrane),e.kind==="dendritic"){const o=this.own(Ea(t,Jn.dendritic,this.seed+.5,.96,.35));this.skins.push({mat:o,opacity:.96}),this.arms=new dt(bb(Math.abs(Math.floor(this.seed))%3,this.detail),o),this.arms.renderOrder=2,this.root.add(this.arms)}if(t.villi&&this.detail>0){const o=this.detail===2?40:20,a=this.own(Ea(t,Jn[e.kind],this.seed+.25,.95,0));this.skins.push({mat:a,opacity:.95}),this.villi=this.carpet(gb(),a,o,i,2)}this.adopt(this.group),this.update(0,0)}own(e){return this.materials.push(e),e}adopt(e){e.traverse(t=>{t.userData.cell=this})}instances(e,t,i){const s=new ln(e,t,i);return this.instanced.push(s),s}interiorMaterial(e,t=!1,i=0){const s=this.own(qt({color:e,rim:e,rimStrength:.3,inner:e,innerStrength:.08,roughness:.55,clearcoat:.2,emissive:i,seed:this.seed}));return this.tints.push({mat:s,base:new he(e),nuclear:t}),s}carpet(e,t,i,s,r){const o=this.instances(e,t,i);o.renderOrder=r;const a=new Float32Array(i*3),l=new Float32Array(i);for(let c=0;c<i;c++)s?ti(s,Ht):this.surfacePoint(c,Ht),a[c*3]=Ht.x,a[c*3+1]=Ht.y,a[c*3+2]=Ht.z,l[c]=s?s.next():c*.6180339%1;return this.root.add(o),this.adopt(o),{mesh:o,dirs:a,rand:l,sig:NaN}}buildInterior(e){const t=this.cfg,i=this.detail;if(t.nuc<=0)return;const s=this.kind==="cancer",r=new rt;this.nucleus=r,this.nucBase.set(t.nucOffset[0],t.nucOffset[1],t.nucOffset[2]),r.position.copy(this.nucBase);const o=s&&e.chance(.3),a=[];o?(ti(e,Ht),a.push({pos:Ht.clone().multiplyScalar(.3),r:t.nuc*.74},{pos:Ht.clone().multiplyScalar(-.3),r:t.nuc*.68})):a.push({pos:new T,r:t.nuc}),this.nucRadius=t.nuc;const l=pb[i],c=Math.abs(Math.floor(this.seed))%3,u=s?ai(`n:c${c}:${l}`,()=>Xr(l,Uo(501+c,6,.08,.2,.12,.3,.4))):this.kind==="macrophage"?ai(`n:k:${l}`,()=>Xr(l,Uo(601,1,-.5,-.4,.25,.3,0))):Pr(l),h=new he(t.nucColor).lerp(Mu,.45);this.nucMat=this.own(qt({color:t.nucColor,rim:h,rimStrength:.4,inner:t.nucColor,innerStrength:s?.22:.12,wobble:s?.05:.02,wobbleScale:3,wobbleSpeed:.12,detail:.7,roughness:.6,clearcoat:.15,...i>0?{opacity:.86,transparent:!0,depthWrite:!1}:{},seed:this.seed+3})),this.tints.push({mat:this.nucMat,base:new he(t.nucColor),nuclear:!0});for(const y of a){const R=new dt(u,this.nucMat);R.position.copy(y.pos),R.scale.setScalar(y.r),R.rotation.set(e.range(0,Rt),e.range(0,Rt),0),R.renderOrder=1,r.add(R)}if(this.body.add(r),i===0)return;const d=o?2:t.nucleoli+(s?e.int(0,1):0),f=this.instances(Pr(2),this.interiorMaterial(s?1837614:2761048,!0),d*a.length);let g=0;for(const y of a)for(let R=0;R<d;R++)ti(e,Ht).multiplyScalar(y.r*e.range(.1,.5)).add(y.pos),Dn.compose(Ht,Ki.identity(),Js.setScalar(y.r*(s?e.range(.2,.3):e.range(.17,.24)))),f.setMatrixAt(g++,Dn);if(r.add(f),t.er&&i===2){const y=new dt(yb(),this.interiorMaterial(13142712));y.scale.setScalar(t.nuc),r.add(y)}const v=new rt,m=Math.min(t.shape[0],t.shape[1],t.shape[2])/Math.max(t.shape[0],t.shape[1],t.shape[2]),p=y=>{for(let R=0;R<24;R++){ti(e,y).multiplyScalar(e.range(.3,.8));let C=!0;for(const L of a)Br.copy(L.pos).add(this.nucBase).distanceTo(y)<L.r+.07&&(C=!1);if(C)return!0}return!1},M=i===2?t.mito:Math.ceil(t.mito/2);if(M>0){const y=this.instances(vb(),this.interiorMaterial(14251850),M),R=m<.5?.8:1;for(let C=0;C<M;C++){const L=p(Ht);Ki.setFromUnitVectors(al,ti(e,Br)),Dn.compose(Ht,Ki,Js.setScalar(L?R*e.range(.8,1.25):0)),y.setMatrixAt(C,Dn)}v.add(y)}const b=i===2?t.granules:Math.ceil(t.granules/2);if(b>0){const y=this.instances(Pr(1),this.interiorMaterial(t.granuleColor),b);for(let R=0;R<b;R++){const C=p(Ht);Dn.compose(Ht,Ki.identity(),Js.setScalar(C?e.range(.05,.085):0)),y.setMatrixAt(R,Dn)}v.add(y)}v.children.length>0&&(this.organelles=v,this.body.add(v))}surfacePoint(e,t=new T){const i=(Math.floor(e)*23%Aa+Aa)%Aa,s=1-(2*i+1)/Aa,r=Math.sqrt(1-s*s),o=i*Eb+this.phase;return t.set(Math.cos(o)*r,s,Math.sin(o)*r)}surfacePosition(e,t=new T){return this.place(this.surfacePoint(e,t),t).multiplyScalar(this.root.scale.x)}place(e,t){this.surf(e,t);const i=this.cleave;if(i>0){const s=t.x,r=(1-.85*i*Math.exp(-s*s/.09))*(1-.18*i);t.x*=1+.55*i,t.y*=r,t.z*=r}return t.multiply(this.shape)}lay(e,t,i,s){if(Math.abs(t-e.sig)<1e-5)return;e.sig=t;const{mesh:r,dirs:o}=e,a=this.shape;for(let l=0;l<r.count;l++)Yn.set(o[l*3],o[l*3+1],o[l*3+2]),this.place(Yn,Ht),qn.set(Yn.x/a.x,Yn.y/a.y,Yn.z/a.z).normalize(),Ht.addScaledVector(qn,s(l)),Dn.compose(Ht,Ki.setFromUnitVectors(al,qn),Js.setScalar(Math.max(0,i(l)))),r.setMatrixAt(l,Dn);r.instanceMatrix.needsUpdate=!0,r.computeBoundingSphere()}ensureMarkers(){if(this.markers)return this.markers;const e=this.cfg,t=[12,24,48][this.detail],i=this.own(qt({color:e.marker,rim:e.marker,rimStrength:.5,inner:e.marker,innerStrength:.25,emissive:e.marker,emissiveIntensity:.25,roughness:.4,seed:this.seed}));return this.tints.push({mat:i,base:new he(e.marker),nuclear:!1}),this.markers=this.carpet(mb(),i,t,null,0)}ensureBlebs(){if(this.blebs)return this.blebs;const e=Math.min(.9,this.cfg.opacity+.15),t=this.own(Ea(this.cfg,Jn[this.kind],this.seed+.75,e,.6));return this.skins.push({mat:t,opacity:e}),this.blebs=this.carpet(Pr(this.detail===2?2:1),t,[8,12,14][this.detail],new It(Math.floor(this.seed)*31+7),2)}ensureMitosis(){if(this.mitosis)return this.mitosis;const e=[8,14,22][this.detail],t=new It(Math.floor(this.seed)*13+5),i=new rt,s=this.instances(_b(),this.interiorMaterial(4864666,!0,1708616),e*2),r=new Float32Array(e*4);for(let c=0;c<e;c++)r[c*4]=t.range(0,Rt),r[c*4+1]=Math.sqrt(t.next()),r[c*4+2]=t.range(-.5,.5),r[c*4+3]=t.range(-.5,.5);const o=Pr([1,3,5][this.detail]),a=new dt(o,this.nucMat),l=new dt(o,this.nucMat);return a.renderOrder=l.renderOrder=1,l.rotation.y=Math.PI,i.add(s,a,l),this.body.add(i),this.adopt(i),this.mitosis={group:i,rods:s,a,b:l,lay:r,sig:NaN}}ensureFragments(){if(this.fragments)return this.fragments;const e=this.detail===0?4:6,t=new It(Math.floor(this.seed)*17+3),i=this.instances(Pr(1),this.interiorMaterial(1707818,!0),e),s=new Float32Array(e*4);for(let r=0;r<e;r++)ti(t,Ht),s[r*4]=Ht.x,s[r*4+1]=Ht.y,s[r*4+2]=Ht.z,s[r*4+3]=t.next();return this.body.add(i),this.adopt(i),this.fragments={mesh:i,dirs:s,sig:NaN}}update(e,t){const i=this.state,s=this.cfg,r=lt(i.health),o=lt(i.dividing),a=lt(i.apoptosis),l=lt(i.active),c=lt(i.markers);this.hi=this.hi<0?lt(i.highlight):Sn(this.hi,lt(i.highlight),14,e);const u=this.hi,h=gt(Wt(o,0,.4)),d=gt(Wt(o,.4,1)),f=gt(a),g=1-gt(Wt(a,.8,1)),v=Math.max(1-r,a*.85);if(this.root.visible=g>.002,!this.root.visible)return;this.root.scale.setScalar(this.radius*(1-.3*f)*ht(.86,1,r));const m=Math.max(h,f*.7),p=this.shape;if(p.set(ht(s.shape[0],this.ball,m),ht(s.shape[1],this.ball,m),ht(s.shape[2],this.ball,m)),s.polar){const S=l*(1-m);p.z*=1+.24*S,p.x*=1-.08*S,p.y*=1-.08*S}this.body.scale.copy(p),this.cleave=d,this.uDivide.value=d;const M=p.x*31.7+p.y*17.3+p.z*7.1+d*3.3;this.color.copy(this.baseColor).lerp(this.activeColor,l*.55).lerp(wb,v*.8);const b=s.rimStr*(1-.7*v)+u*.9+l*.45,y=s.innerStr*(1-.85*v)+l*.3+u*.2;for(const S of this.skins){const x=S.mat,P=x.organic;x.color.copy(this.color),x.opacity=S.opacity*g,P.uRimStrength.value=b,P.uInnerStrength.value=y,P.uRim.value.copy(this.rimColor).lerp(Mu,u*.5),P.uInner.value.copy(this.innerColor).lerp(this.activeColor,l*.7),x.emissive.setRGB(ac.r*u*.22+this.activeColor.r*l*.1,ac.g*u*.22+this.activeColor.g*l*.1,ac.b*u*.22+this.activeColor.b*l*.1)}this.skin.organic.uWobble.value=s.wobble*(1-.65*h)*(1+.6*l)+.05*f;const R=gt(Wt(a,0,.45));for(const S of this.tints)S.mat.color.copy(S.base).lerp(Sb,v*.7),S.nuclear&&S.mat.color.lerp(Tb,R*.8);const C=this.nucleus;if(C){const S=(1-gt(Wt(o,.1,.38)))*(1-.45*R)*(1-gt(Wt(a,.4,.7)));C.visible=S>.01,C.scale.setScalar(Math.max(S,.001));const x=.012,P=this.phase;if(C.position.set(this.nucBase.x+Math.sin(t*.31+P)*x,this.nucBase.y+Math.cos(t*.27+P*2)*x,this.nucBase.z+Math.sin(t*.23+P*3)*x-(s.polar?.1*l:0)),C.rotation.y=P+t*.02,o>.08){const O=this.ensureMitosis();if(O.group.visible=!0,Math.abs(O.sig-o)>1e-5){O.sig=o;const V=O.rods.count/2,F=gt(Wt(o,.45,.8)),W=F*.5*(1+.55*d),$=Math.min(.5,this.nucRadius*1.15)*(1-.45*F),Z=gt(Wt(o,.15,.4))*(1-gt(Wt(o,.75,.95)));for(let q=0;q<V*2;q++){const U=q%V*4,ee=q<V?1:-1,ne=O.lay[U+1]*$;Ht.set(ee*(W+.012),Math.cos(O.lay[U])*ne,Math.sin(O.lay[U])*ne),Ki.setFromEuler(Cb.set(0,O.lay[U+2],O.lay[U+3])),Dn.compose(Ht,Ki,Js.setScalar(Z)),O.rods.setMatrixAt(q,Dn)}O.rods.instanceMatrix.needsUpdate=!0,O.rods.computeBoundingSphere();const k=this.nucRadius*.75*gt(Wt(o,.72,1));O.a.visible=O.b.visible=k>.005,O.a.position.set(W,0,0),O.b.position.set(-W,0,0),O.a.scale.setScalar(Math.max(k,.001)),O.b.scale.setScalar(Math.max(k,.001))}}else this.mitosis&&(this.mitosis.group.visible=!1);if(a>.38){const O=this.ensureFragments();if(O.mesh.visible=!0,Math.abs(O.sig-a)>1e-5){O.sig=a;const V=this.nucRadius*.3+.28*gt(Wt(a,.4,.85)),F=gt(Wt(a,.38,.6))*g;for(let W=0;W<O.mesh.count;W++){const $=W*4;Ht.set(O.dirs[$],O.dirs[$+1],O.dirs[$+2]).multiplyScalar(V*(.6+.4*O.dirs[$+3])).add(this.nucBase),Dn.compose(Ht,Ki.identity(),Js.setScalar(this.nucRadius*(.2+.14*O.dirs[$+3])*F)),O.mesh.setMatrixAt(W,Dn)}O.mesh.instanceMatrix.needsUpdate=!0,O.mesh.computeBoundingSphere()}}else this.fragments&&(this.fragments.mesh.visible=!1)}const L=this.organelles;if(L){const S=(1-h)*g*(1-.5*f);L.visible=S>.01,L.scale.setScalar(Math.max(S,.001)),L.rotation.set(Math.sin(t*.07+this.phase)*.18,this.phase+t*.035,Math.cos(t*.05+this.phase)*.12)}if(this.arms){const S=(1-h)*(1-.85*f);this.arms.visible=S>.01,this.arms.scale.setScalar(Math.max(S,.001))}if(c>0&&s.stud>0||this.markers){const S=this.ensureMarkers(),x=S.mesh.count,P=c*g*s.stud;S.mesh.visible=c>0,c>0&&this.lay(S,M+c*1.7+g*.9,O=>P*gt(c*x-O),()=>-.01)}if(this.villi){const S=(1-h)*(1-f);this.villi.mesh.visible=S>.01;const x=this.villi.rand;S>.01&&this.lay(this.villi,M+S*1.3,P=>S*(.7+.6*x[P]),()=>-.02)}const A=Math.max(a,(1-r)*.45);if(A>.01){const S=this.ensureBlebs(),x=S.mesh.count,P=S.rand,O=gt(Wt(a,.7,1))*.35;S.mesh.visible=!0;const V=F=>gt(Wt(A,F/x*.5,F/x*.5+.3));this.lay(S,M+A*2.3+a*1.1,F=>(.13+.15*P[F])*V(F),F=>.08*V(F)+O*(.5+P[F]))}else this.blebs&&(this.blebs.mesh.visible=!1)}dispose(){this.group.removeFromParent();for(const e of this.instanced)e.dispose();for(const e of this.materials)e.dispose();this.group.traverse(e=>{delete e.userData.cell})}}const Cb=new Vn;function fn(n){return new Ab(n)}class Rb{group=new rt;count;mesh;radius;nuclei=null;pos;quat;scale;alpha;alphaAttr=null;owned=[];dirtyMatrix=!0;dirtyColor=!0;constructor(e,t,i){const s=fp[e],r=i.seed??1;this.count=t,this.radius=(i.radius??1)*s.scale,this.pos=new Float32Array(t*3),this.quat=new Float32Array(t*4),this.scale=new Float32Array(t),this.alpha=new Float32Array(t).fill(1);for(let d=0;d<t;d++)this.quat[d*4+3]=1;const o=!!i.nuclei&&s.nuc>0,a=i.opacity??(o?Math.min(s.opacity+.08,1):1),l=a<1,c=pp(e,r),u=ai(`sw:${e}:${c.key}`,()=>Xr(3,c.fn,s.shape[0],s.shape[1],s.shape[2])).clone(),h=qt({color:Jn[e],rim:s.rim,rimStrength:s.rimStr,rimPower:2.4,inner:s.inner,innerStrength:s.innerStr,wobble:s.wobble,wobbleScale:s.wScale,wobbleSpeed:s.wSpeed,detail:s.fine,roughness:s.rough,clearcoat:s.coat,...l?{opacity:a,transparent:!0,depthWrite:!1}:{},seed:r});l&&(this.alphaAttr=new gu(this.alpha,1),this.alphaAttr.setUsage(Bn),u.setAttribute("instanceAlpha",this.alphaAttr),Mb(h)),this.mesh=new ln(u,h,t),this.mesh.instanceMatrix.setUsage(Bn),this.mesh.renderOrder=l?2:0,this.mesh.userData.swarm=this,this.owned.push(u,h,this.mesh),Dn.makeScale(0,0,0);for(let d=0;d<t;d++)this.mesh.setMatrixAt(d,Dn),this.mesh.setColorAt(d,Mu);if(this.mesh.instanceColor.setUsage(Bn),o){const d=s.nuc,f=ai(`swn:${e}`,()=>{const v=Xr(1,Ju,s.shape[0]*d,s.shape[1]*d,s.shape[2]*d);return v.translate(s.nucOffset[0]*s.shape[0],s.nucOffset[1]*s.shape[1],s.nucOffset[2]*s.shape[2]),v}).clone(),g=qt({color:s.nucColor,rim:s.nucColor,rimStrength:.35,inner:s.nucColor,innerStrength:.12,roughness:.6,clearcoat:.15,seed:r});this.nuclei=new ln(f,g,t),this.nuclei.instanceMatrix=this.mesh.instanceMatrix,this.nuclei.instanceColor=this.mesh.instanceColor,this.nuclei.raycast=()=>{},this.nuclei.userData.swarm=this,this.owned.push(f,g,this.nuclei),this.group.add(this.nuclei)}this.group.name=`swarm:${e}`,this.group.add(this.mesh),this.commit()}write(e){const t=this.pos,i=this.quat,s=this.alpha[e]>0?this.scale[e]*this.radius:0;Dn.compose(Ht.set(t[e*3],t[e*3+1],t[e*3+2]),Ki.set(i[e*4],i[e*4+1],i[e*4+2],i[e*4+3]),Js.setScalar(s)),this.mesh.setMatrixAt(e,Dn),this.dirtyMatrix=!0}setTransform(e,t,i,s){e<0||e>=this.count||(this.pos[e*3]=t.x,this.pos[e*3+1]=t.y,this.pos[e*3+2]=t.z,this.scale[e]=i,s&&(this.quat[e*4]=s.x,this.quat[e*4+1]=s.y,this.quat[e*4+2]=s.z,this.quat[e*4+3]=s.w),this.write(e))}setTint(e,t,i=1){if(e<0||e>=this.count)return;this.mesh.setColorAt(e,Pb.set(t)),this.dirtyColor=!0;const s=this.alpha[e];s!==i&&(this.alpha[e]=i,this.alphaAttr&&(this.alphaAttr.needsUpdate=!0),s>0!=i>0&&this.write(e))}getPosition(e,t){return t.set(this.pos[e*3],this.pos[e*3+1],this.pos[e*3+2])}commit(){this.dirtyMatrix&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.computeBoundingSphere(),this.nuclei&&(this.nuclei.boundingSphere=this.mesh.boundingSphere),this.dirtyMatrix=!1),this.dirtyColor&&(this.mesh.instanceColor.needsUpdate=!0,this.dirtyColor=!1)}dispose(){this.group.removeFromParent();for(const e of this.owned)e.dispose()}}const Pb=new he;function si(n,e,t={}){return new Rb(n,e,t)}function Lb(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new sn;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=n[d].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Id(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][d]);const g=Id(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Id(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new en(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){const v=u.getComponent(d,g);a.setComponent(d+h,g,v)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}const lc=new Map,Ud=new Map;function Xn(n,e){let t=Ud.get(n);return t||(t=e(),Ud.set(n,t)),t}class An{group=new rt;bin=[];own(e){return this.bin.push(()=>e.dispose()),e}shared(e,t){let i=lc.get(e);i||(i={geo:t(),refs:0},lc.set(e,i)),i.refs++;const s=i;return this.bin.push(()=>{--s.refs<=0&&(s.geo.dispose(),lc.delete(e))}),i.geo}dispose(){for(const e of this.bin)e();this.bin.length=0,this.group.removeFromParent()}}function Os(n){const e=Lb(n,!1);for(const t of n)t.dispose();if(!e)throw new Error("geometry merge failed");return e}function _p(n){const e=n.index?n.toNonIndexed():n;e!==n&&n.dispose();for(const t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e}const _i=()=>{},Nd=new Map;function Db(n){let e=Nd.get(n);if(!e){const t=new En(1,n);e=t.getAttribute("position").array.slice(),t.dispose(),Nd.set(n,e)}return e}function Ci(n,e,t=3){const i=Db(t),s=i.length/3,r=n.length,o=new Float32Array(s*3*r),a=new Float32Array(s*3*r),c=n.some(v=>v.shade!==void 0)?new Float32Array(s*3*r):null,u=new Float32Array(r),h=e*Math.log(r+1)*2.5+1e-4,d=(v,m,p)=>{let M=1/0;for(let y=0;y<r;y++){const R=n[y],C=Math.hypot(v-R.x,m-R.y,p-R.z)-R.r;u[y]=C,C<M&&(M=C)}let b=0;for(let y=0;y<r;y++)b+=Math.exp(-(u[y]-M)/e);return M-e*Math.log(b)};let f=0;for(let v=0;v<r;v++){const m=n[v];for(let p=0;p<s;p++){const M=i[p*3],b=i[p*3+1],y=i[p*3+2];let R=m.r,C=m.r+h;if(d(m.x+M*C,m.y+b*C,m.z+y*C)<0)R=C;else for(let Z=0;Z<10;Z++){const k=(R+C)*.5;d(m.x+M*k,m.y+b*k,m.z+y*k)<0?R=k:C=k}const L=m.x+M*R,A=m.y+b*R,S=m.z+y*R;d(L,A,S);let x=1/0;for(let Z=0;Z<r;Z++)u[Z]<x&&(x=u[Z]);let P=0,O=0,V=0,F=0,W=0;for(let Z=0;Z<r;Z++){const k=n[Z],q=Math.exp(-(u[Z]-x)/e),U=L-k.x,ee=A-k.y,ne=S-k.z,Ce=Math.hypot(U,ee,ne)||1;P+=q*U/Ce,O+=q*ee/Ce,V+=q*ne/Ce,F+=q,W+=q*(k.shade??1)}const $=Math.hypot(P,O,V)||1;if(o[f]=L,o[f+1]=A,o[f+2]=S,a[f]=P/$,a[f+1]=O/$,a[f+2]=V/$,c){const Z=W/F;c[f]=Z,c[f+1]=Z,c[f+2]=Z}f+=3}}const g=new sn;return g.setAttribute("position",new en(o,3)),g.setAttribute("normal",new en(a,3)),c&&g.setAttribute("color",new en(c,3)),g.computeBoundingSphere(),g}const yp=`
float kHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float kNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(kHash(i), kHash(i + vec3(1.0, 0.0, 0.0)), f.x), mix(kHash(i + vec3(0.0, 1.0, 0.0)), kHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
             mix(mix(kHash(i + vec3(0.0, 0.0, 1.0)), kHash(i + vec3(1.0, 0.0, 1.0)), f.x), mix(kHash(i + vec3(0.0, 1.0, 1.0)), kHash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y), f.z);
}
float kFbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * kNoise(p); p = p * 2.02 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }
`,_l=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    gl_FragColor.a *= exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  #else
    gl_FragColor.a *= 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
  #endif
#endif
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function yl(n){return new yn({uniforms:{...sr.clone(Ze.fog),...n.uniforms},vertexShader:n.vertex,fragmentShader:n.fragment,transparent:!0,depthWrite:!1,blending:n.additive===!1?nr:cn,side:n.side??Fi,fog:!0})}const Ib=new Ve;function bp(n,e){n.onBeforeRender=t=>{const i=t.getRenderTarget();e.value=(i?i.height:t.getDrawingBufferSize(Ib).y)*.5}}function Ub(n=!0){return yl({additive:n,uniforms:{uViewH:{value:400},uOpacity:{value:1}},vertex:`
      attribute vec4 aColor; attribute float aSize; uniform float uViewH; varying vec4 vColor;
      #include <fog_pars_vertex>
      void main() {
        vColor = aColor;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = min(512.0, aSize * uViewH * projectionMatrix[1][1] / max(0.001, -mvPosition.z));
        #include <fog_vertex>
      }`,fragment:`
      uniform float uOpacity; varying vec4 vColor;
      #include <fog_pars_fragment>
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = pow(max(0.0, 1.0 - d), 2.2);
        if (a * vColor.a < 0.002) discard;
        gl_FragColor = vec4(vColor.rgb, vColor.a * a * uOpacity);
        ${_l}
      }`})}function Xo(n,e,t=!0){const i=new Float32Array(e*3),s=new Float32Array(e*4),r=new Float32Array(e),o=n.own(new sn),a=new en(i,3),l=new en(s,4),c=new en(r,1);a.setUsage(Bn),l.setUsage(Bn),c.setUsage(Bn),o.setAttribute("position",a),o.setAttribute("aColor",l),o.setAttribute("aSize",c);const u=n.own(Ub(t)),h=new np(o,u);return h.frustumCulled=!1,h.raycast=_i,bp(h,u.uniforms.uViewH),{points:h,pos:i,col:s,size:r,material:u,commit:()=>{a.needsUpdate=!0,l.needsUpdate=!0,c.needsUpdate=!0}}}const ar=(n,e,t)=>new he(n).lerp(new he(e),t),xp=new T(0,1,0),dn=new T,As=new T,Ho=new T,mi=new un,Nb=new un,Wo=new Et,wu=new he;function jo(n){return n.group.traverse(e=>{e.isMesh&&(e.userData.prop=n)}),n}let Ca=null;function Fb(){if(Ca)return Ca;const n=384,e=4,t=8,i=e*t,s=new It(4242),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i);for(let p=0;p<i;p++)r[p]=(p%e+.5+s.range(-.38,.38))/e,o[p]=(Math.floor(p/e)+.5+s.range(-.38,.38))/t,a[p]=s.next();const l=()=>{const p=document.createElement("canvas");p.width=p.height=n;const M=p.getContext("2d");return[p,M,M.createImageData(n,n)]},[c,u,h]=l(),[d,f,g]=l();for(let p=0;p<n;p++)for(let M=0;M<n;M++){const b=M/n,y=p/n;let R=9,C=9,L=0;for(let k=0;k<i;k++){let q=Math.abs(b-r[k]),U=Math.abs(y-o[k]);q>.5&&(q=1-q),U>.5&&(U=1-U);const ee=q*q*.25+U*U;ee<R?(C=R,R=ee,L=k):ee<C&&(C=ee)}const A=Math.sqrt(R),S=Math.sqrt(C)-A,x=1-gt(S/.014),P=Math.exp(-R/(.024*.024)),O=Math.sin(M*12.9898+p*78.233)*43758.5453%1,V=1-x,F=V*(.5+.22*lt(1-A/.075)+.28*P),W=a[L],$=(.56+.44*V)*(.94+.06*Math.abs(O)),Z=(p*n+M)*4;h.data[Z]=(148+26*W+26*P)*$,h.data[Z+1]=(40+14*W+16*P)*$,h.data[Z+2]=(46+12*W+14*P)*$,h.data[Z+3]=255,g.data[Z]=g.data[Z+1]=g.data[Z+2]=F*255,g.data[Z+3]=255}u.putImageData(h,0,0),f.putImageData(g,0,0);const v=new _u(c),m=new _u(d);v.colorSpace=On;for(const p of[v,m])p.wrapS=p.wrapT=Qa,p.anisotropy=4;return Ca={map:v,bump:m},Ca}const kb=()=>Xn("rbc",()=>{const n=i=>.5*Math.sqrt(Math.max(0,1-i*i))*(.207+2.003*i*i-1.123*i**4),e=[];for(let i=0;i<=9;i++){const s=Math.sin(i/9*Math.PI*.5);e.push(new Ve(Math.max(s,1e-4),-n(s)))}for(let i=8;i>=0;i--){const s=Math.sin(i/9*Math.PI*.5);e.push(new Ve(Math.max(s,1e-4),n(s)))}return new oo(e,18)});function Fd(n,e,t,i){const s={n,u:new Float32Array(n),rho:new Float32Array(n),th:new Float32Array(n),sp:new Float32Array(n),ax:new Float32Array(n*3),spin:new Float32Array(n),ph:new Float32Array(n)};for(let r=0;r<n;r++)s.u[r]=e.next(),s.rho[r]=ht(t,i,Math.sqrt(e.next())),s.th[r]=e.range(0,Rt),s.sp[r]=1.25*(1-.6*s.rho[r]*s.rho[r])*e.range(.85,1.15),dn.set(e.range(-1,1),e.range(-1,1),e.range(-1,1)).normalize(),s.ax.set([dn.x,dn.y,dn.z],r*3),s.spin[r]=e.range(.3,1.4)*(e.chance(.5)?1:-1),s.ph[r]=e.range(0,Rt);return s}function bl(n={}){const e=n.seed??1,t=n.radius??3,i=n.cells??250,s=new An,r=new It(e*911+29),o=n.curve??new xi(Array.from({length:9},(q,U)=>new T(U===0?0:r.range(-5,5),U===0?0:r.range(-4,4),-U*20)),!1,"catmullrom",.5),a=o.getLength(),l=n.segments??Math.max(48,Math.round(a/(t*.35))),c=Fb(),u=3,h=Math.max(1,Math.round(a/(Rt*t/u))),d=s.own(c.map.clone()),f=s.own(c.bump.clone());for(const q of[d,f])q.repeat.set(h,u),q.needsUpdate=!0;const g=qt({color:16777215,rim:14239802,rimStrength:n.exterior?.45:.2,rimPower:2.2,inner:5902358,innerStrength:.3,wobble:t*.045,wobbleScale:.55/t,wobbleSpeed:.2,detail:.35,roughness:.36,clearcoat:.7,side:n.exterior?gn:In,opacity:n.exterior?.42:1,transparent:!!n.exterior,depthWrite:!n.exterior,seed:e});s.own(g),g.map=d,g.bumpMap=f,g.bumpScale=1.4;const v={value:0},m={value:0},p={value:a/(t*9)},M=g.onBeforeCompile;g.onBeforeCompile=(q,U)=>{M.call(g,q,U),Object.assign(q.uniforms,{uPulse:v,uPulsePhase:m,uPulseK:p}),q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
uniform float uPulse; uniform float uPulsePhase; uniform float uPulseK;`).replace("#include <project_vertex>",`{
          float pw = 0.5 + 0.5 * sin(uv.x * uPulseK * 6.2831853 - uPulsePhase);
          transformed += normalize(normal) * uPulse * pw * pw;
        }
        #include <project_vertex>`)},g.customProgramCacheKey=()=>"organic-vessel";const b=new dt(s.own(new as(o,l,t,40,!1)),g);b.frustumCulled=!1,s.group.add(b);const y=Math.max(64,Math.min(1200,Math.round(a*2))),R=o.computeFrenetFrames(y,!1),C=o.getSpacedPoints(y),L=new Float32Array((y+1)*3),A=new Float32Array((y+1)*3),S=new Float32Array((y+1)*3);for(let q=0;q<=y;q++)C[q].toArray(L,q*3),R.normals[q].toArray(A,q*3),R.binormals[q].toArray(S,q*3);const x=(q,U,ee)=>{const ne=q.u[U]*y,Ce=Math.min(y-1,Math.floor(ne)),H=ne-Ce,Q=Ce*3,j=Q+3,ie=q.rho[U]*t,pe=Math.cos(q.th[U])*ie,we=Math.sin(q.th[U])*ie;ee.set(ht(L[Q],L[j],H)+ht(A[Q],A[j],H)*pe+ht(S[Q],S[j],H)*we,ht(L[Q+1],L[j+1],H)+ht(A[Q+1],A[j+1],H)*pe+ht(S[Q+1],S[j+1],H)*we,ht(L[Q+2],L[j+2],H)+ht(A[Q+2],A[j+2],H)*pe+ht(S[Q+2],S[j+2],H)*we)},P=[],O=(q,U,ee,ne,Ce,H,Q,j,ie=1)=>{if(q<=0)return;const pe=s.own(new ln(U,s.own(ee),q)),we=Fd(q,r,ne,Ce);pe.instanceMatrix.setUsage(Bn),pe.frustumCulled=!1;const Le=new Float32Array(q);for(let je=0;je<q;je++)Le[je]=H*r.range(1-Q,1+Q),we.sp[je]=we.sp[je]*ie;s.group.add(pe),P.push({mesh:pe,f:we,size:Le,flat:j})};O(i,kb(),qt({color:10099744,rim:16740188,rimStrength:.55,rimPower:2.4,inner:7016210,innerStrength:.22,roughness:.34,clearcoat:.6}),0,.8,t*.13,.08,1),O(Math.max(1,Math.round(i/45)),Xn("wbc",()=>new En(1,4)),qt({color:14078692,rim:16777215,rimStrength:.5,inner:10129344,innerStrength:.2,wobble:.09,wobbleScale:3.2,wobbleSpeed:.5,detail:.7,roughness:.55}),.62,.74,t*.2,.1,1,.35),O(Math.round(i/6),Xn("platelet",()=>new En(1,1)),qt({color:14206876,rim:16773320,rimStrength:.4,innerStrength:.15,roughness:.5}),.1,.9,t*.035,.25,.4);const V=Math.round(i*1.1),F=Xo(s,V),W=Fd(V,r,0,.92);for(let q=0;q<V;q++)F.col.set([1,.82+r.range(-.08,.08),.7,r.range(.12,.4)],q*4),F.size[q]=t*r.range(.012,.035);s.group.add(F.points);let $=3,Z=68,k=0;return jo({group:s.group,curve:o,radius:t,at:(q,U,ee)=>{const ne=lt(q);o.getPointAt(ne,U),ee&&o.getTangentAt(ne,ee)},setFlow:q=>{$=q},setPulse:q=>{Z=Math.max(0,q)},update:(q,U)=>{k+=q*Z/60;const ee=k%1,ne=Z>0?ee<.12?gt(ee/.12):Math.exp(-(ee-.12)*5):0;v.value=t*.04*ne,m.value=k*Rt;const Ce=$*(.8+.5*ne)/a*q;for(const H of P){const Q=H.f;for(let j=0;j<Q.n;j++){Q.u[j]=((Q.u[j]+Ce*Q.sp[j])%1+1)%1,Q.th[j]=Q.th[j]+q*.08*Q.spin[j],x(Q,j,dn),As.fromArray(Q.ax,j*3),mi.setFromAxisAngle(As,Q.ph[j]+U*Q.spin[j]);const ie=H.size[j]*gt(Math.min(Q.u[j],1-Q.u[j])/.015);H.mesh.setMatrixAt(j,Wo.compose(dn,mi,Ho.set(ie,ie*H.flat,ie)))}H.mesh.instanceMatrix.needsUpdate=!0}for(let H=0;H<V;H++)W.u[H]=((W.u[H]+Ce*W.sp[H]*1.1)%1+1)%1,x(W,H,dn),dn.toArray(F.pos,H*3);F.points.geometry.getAttribute("position").needsUpdate=!0},dispose:()=>s.dispose()})}function kd(n){const e=n.seed??1,t=new It(e*733+5),i=n.chaotic??!1,s=new An,r=n.toward.clone().sub(n.from),o=n.length??(r.length()||1),a=n.radius??.08,l=n.branches??5,c=i?.55:.16,u=i?.12:.3,h=6,d=[],f=F=>new T(t.range(-F,F),t.range(-F,F),t.range(-F,F)),g=(F,W,$,Z,k,q)=>{const U=[F.clone()],ee=W.clone().normalize(),ne=F.clone();for(let H=0;H<Z;H++)ee.add(f(c)).addScaledVector(dn.copy(n.toward).sub(ne).normalize(),u).normalize(),ne.addScaledVector(ee,$/Z),U.push(ne.clone());const Ce={pts:U,t0:k,t1:k+$/o,r:q};return d.push(Ce),Ce},v=14,m=g(n.from,r.lengthSq()>0?r:new T(0,1,0),o,v,0,a);for(let F=0;F<l;F++){const W=ht(.15,.92,(F+t.next())/l),$=Math.min(v-1,Math.floor(W*v)),Z=m.pts[$+1].clone().sub(m.pts[$]).normalize(),k=g(m.pts[$],Z.clone().add(f(1).normalize().multiplyScalar(t.range(.8,1.5))),o*t.range(.28,.5),7,W,a*.68);if(t.chance(i?.7:.25)){const q=t.int(2,5),U=k.pts[q+1].clone().sub(k.pts[q]).normalize();g(k.pts[q],U.add(f(1).normalize().multiplyScalar(t.range(.8,1.4))),o*t.range(.14,.26),5,k.t0+q/7*(k.t1-k.t0),a*.48)}}const p=Math.max(...d.map(F=>F.t1)),M=[],b=[];let y=0;for(const F of d){const W=new xi(F.pts,!1,"catmullrom",.5),$=(F.pts.length-1)*4,Z=new as(W,$,F.r,h,!1),k=Z.getAttribute("position"),q=t.range(0,Rt);for(let U=0;U<=$;U++){W.getPointAt(U/$,dn);let ee=U===$?.04:ht(1,.5,U/$);i&&U<$&&(ee*=1+.4*Math.sin(U*1.3+q)+.2*Math.sin(U*.47+q*2));for(let ne=0;ne<=h;ne++){const Ce=U*(h+1)+ne;As.fromBufferAttribute(k,Ce).sub(dn).multiplyScalar(ee).add(dn),k.setXYZ(Ce,As.x,As.y,As.z)}}for(let U=0;U<$;U++)M.push({t:(F.t0+(U+1)/$*(F.t1-F.t0))/p,start:y+U*h*6});y+=Z.index.count,b.push(Z)}const R=s.own(Os(b)),C=R.index,L=C.array.slice(),A=C.array;M.sort((F,W)=>F.t-W.t);const S=new Float32Array(M.length),x=h*6;M.forEach((F,W)=>{S[W]=F.t,A.set(L.subarray(F.start,F.start+x),W*x)}),C.needsUpdate=!0;const P=s.own(qt({color:i?9053744:10103600,rim:16743014,rimStrength:.5,inner:5902358,innerStrength:.2,wobble:a*.22,wobbleScale:.3/a,wobbleSpeed:.3,roughness:.4,clearcoat:.55,seed:e})),O=new dt(R,P);O.frustumCulled=!1,s.group.add(O);const V=F=>{const W=lt(F);let $=0,Z=S.length;for(;$<Z;){const k=$+Z>>1;S[k]<=W?$=k+1:Z=k}R.setDrawRange(0,$*x)};return V(1),jo({group:s.group,tips:d.map(F=>F.pts[F.pts.length-1].clone()),setGrowth:V,update:()=>{},dispose:()=>s.dispose()})}const Mp=()=>Xn("fibre",()=>new as(new xi([new T(-.5,0,0),new T(-.18,.05,.02),new T(.16,-.045,-.03),new T(.5,0,.01)]),14,.0085,5,!1)),wp=(n,e)=>qt({color:16777215,rim:ar(n,16777215,.5),rimStrength:.35,rimPower:2,inner:n,innerStrength:.1,roughness:.6,clearcoat:.2,seed:e});function ls(n={}){const e=n.radius??10,t=n.count??220,i=n.seed??1,s=new he(n.color??11122630),r=new An,o=new It(i*577+11),a=r.own(new ln(Mp(),r.own(wp(s,i)),t));for(let l=0;l<t;l++){do dn.set(o.range(-1,1),o.range(-1,1),o.range(-1,1));while(dn.lengthSq()>1);dn.multiplyScalar(e),As.set(o.range(-1,1),o.range(-1,1),o.range(-1,1)).normalize(),mi.setFromAxisAngle(As,o.range(0,Rt));const c=Math.min(e,6.5)*o.range(.25,.75);a.setMatrixAt(l,Wo.compose(dn,mi,Ho.setScalar(c))),a.setColorAt(l,wu.copy(s).multiplyScalar(o.range(.6,1.1)))}return r.group.add(a),jo({group:r.group,update:()=>{},dispose:()=>r.dispose()})}function cs(n={}){const e=n.count??400,t=n.radius??14,i=new An,s=new It((n.seed??1)*419+3),r=new Float32Array(e*3),o=new Float32Array(e);for(let h=0;h<e;h++)r.set([s.next(),s.next(),s.next()],h*3),o[h]=s.next();const a=i.own(new sn);a.setAttribute("position",new en(r,3)),a.setAttribute("aPhase",new en(o,1));const l={uFocus:{value:new T},uRadius:{value:t},uTime:{value:0},uSize:{value:n.size??.09},uViewH:{value:400},uColor:{value:new he(n.color??10473696)}},c=i.own(yl({uniforms:l,vertex:`
      attribute float aPhase; uniform vec3 uFocus; uniform float uRadius; uniform float uTime; uniform float uSize; uniform float uViewH;
      varying float vA;
      #include <fog_pars_vertex>
      void main() {
        vec3 drift = vec3(sin(uTime * 0.11 + aPhase * 6.28), cos(uTime * 0.09 + aPhase * 4.1), sin(uTime * 0.07 + aPhase * 9.4)) * 0.7
                   + vec3(0.02, 0.035, 0.0) * uTime;
        vec3 p = position * 2.0 * uRadius + drift;
        p = mod(p - uFocus + uRadius, 2.0 * uRadius) - uRadius + uFocus;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        float d = length(p - uFocus) / uRadius;
        float twinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase) + aPhase * 40.0);
        // Fade at the edge of the volume (hides the wrap) and right in front of the lens.
        vA = (1.0 - smoothstep(0.65, 1.0, d)) * twinkle * smoothstep(0.25, 1.6, -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = min(96.0, uSize * (0.5 + aPhase) * uViewH * projectionMatrix[1][1] / max(0.001, -mvPosition.z));
        #include <fog_vertex>
      }`,fragment:`
      uniform vec3 uColor; varying float vA;
      #include <fog_pars_fragment>
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = pow(max(0.0, 1.0 - d), 2.0) * vA * 0.55;
        if (a < 0.003) discard;
        gl_FragColor = vec4(uColor, a);
        ${_l}
      }`})),u=new np(a,c);return u.frustumCulled=!1,u.raycast=_i,bp(u,l.uViewH),i.group.add(u),{group:i.group,follow:h=>{i.group.worldToLocal(l.uFocus.value.copy(h))},update:(h,d)=>{l.uTime.value=d},dispose:()=>i.dispose()}}function us(n={}){const e=new An,t={uTop:{value:new he(n.top??731706)},uBottom:{value:new he(n.bottom??132877)},uGlow:{value:new he(n.glow??1858154)},uTime:{value:0}},i=e.own(new yn({uniforms:t,side:In,depthTest:!1,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        // Rotation only: the shell is always centred on the camera and sits on the far plane.
        vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * mat3(modelMatrix) * vDir, 1.0);
        gl_Position = vec4(p.xy, p.w * 0.9999, p.w);
      }`,fragmentShader:`
      uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uGlow; uniform float uTime; varying vec3 vDir;
      ${yp}
      void main() {
        vec3 d = normalize(vDir);
        float t = uTime * 0.015;
        float cloud = kFbm(d * 2.6 + vec3(t, -t * 0.6, t * 0.4));
        float wisp = kFbm(d * 5.5 - vec3(t * 1.3, t, 0.0) + cloud * 1.2);
        vec3 col = mix(uBottom, uTop, smoothstep(-0.7, 0.8, d.y + (cloud - 0.5) * 0.5));
        col *= 0.72 + 0.6 * cloud;
        float halo = pow(max(0.0, dot(d, normalize(vec3(0.25, 0.3, -1.0)))), 2.5);
        col += uGlow * (0.55 * halo * (0.5 + wisp) + 0.18 * smoothstep(0.45, 0.8, wisp));
        col += (kHash(vec3(gl_FragCoord.xy, 1.0)) - 0.5) / 255.0; // dither against banding
        gl_FragColor = vec4(max(col, 0.0), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),s=new dt(Xn("backdrop",()=>new En(1,4)),i);return s.scale.setScalar(n.radius??400),s.frustumCulled=!1,s.renderOrder=-1e3,s.raycast=_i,e.group.add(s),{group:e.group,setColors:(r,o,a)=>{t.uTop.value.set(r),t.uBottom.value.set(o),a!==void 0&&t.uGlow.value.set(a)},update:(r,o)=>{t.uTime.value=o},dispose:()=>e.dispose()}}function Xs(n,e,t,i=20){const s=n.distanceTo(e),r=t[0],o=t[t.length-1],a=[new Ve(5e-4,-r*.9),new Ve(r*.72,-r*.55)];t.forEach((u,h)=>a.push(new Ve(u,s*h/(t.length-1)))),a.push(new Ve(o*.72,s+o*.55),new Ve(5e-4,s+o*.9));const l=new ml(a).getPoints(a.length*4);for(const u of l)u.x=Math.max(5e-4,u.x);const c=new oo(l,i);return mi.setFromUnitVectors(xp,dn.copy(e).sub(n).normalize()),c.applyMatrix4(Wo.compose(n,mi,Ho.set(1,1,1)))}function Ob(){const n=(s,r,o)=>new T(s,r,o),e=[],t=[[5e-4,.83],[.07,.84],[.135,.88],[.166,.95],[.163,1.02],[.142,1.1],[.14,1.17],[.156,1.26],[.172,1.35],[.176,1.41],[.158,1.455],[.1,1.485],[.05,1.5],[5e-4,1.505]].map(([s,r])=>new Ve(s,r)),i=new ml(t).getPoints(64);for(const s of i)s.x=Math.max(5e-4,s.x);e.push(new oo(i,28).applyMatrix4(new Et().makeScale(1,1,.6))),e.push(Xs(n(0,1.46,-.005),n(0,1.58,.005),[.052,.047,.049])),e.push(new Tn(1,24,18).applyMatrix4(new Et().compose(n(0,1.642,0),new un,n(.076,.108,.092)))),e.push(new Tn(1,20,14).applyMatrix4(new Et().compose(n(0,1.578,.018),new un,n(.058,.062,.066))));for(const s of[1,-1])e.push(new Tn(.058,16,12).translate(s*.186,1.428,0)),e.push(Xs(n(s*.19,1.425,0),n(s*.255,1.14,-.005),[.05,.052,.045,.038])),e.push(Xs(n(s*.255,1.14,-.005),n(s*.315,.885,.03),[.038,.042,.034,.026])),e.push(Xs(n(s*.315,.885,.03),n(s*.338,.77,.045),[.024,.036,.03,.014])),e.push(Xs(n(s*.092,.94,0),n(s*.1,.5,.005),[.082,.086,.07,.055])),e.push(Xs(n(s*.1,.5,.005),n(s*.095,.08,-.01),[.052,.06,.048,.034,.03])),e.push(Xs(n(s*.095,.038,-.03),n(s*.105,.028,.15),[.034,.04,.037,.022],14));return Os(e)}function zb(){const n=[],e=new he(16730682),t=new he(3835135),i=(s,r,o)=>{const a=new xi(s.map(h=>new T(h[0],h[1],h[2])),!1,"catmullrom",.5),l=new as(a,s.length*7,r,5,!1),c=l.getAttribute("position").count,u=new Float32Array(c*3);for(let h=0;h<c;h++)u.set([o.r,o.g,o.b],h*3);l.setAttribute("color",new en(u,3)),n.push(l)};i([[.02,1.33,.03],[0,1.4,.03],[.03,1.435,0],[.025,1.3,-.03],[.012,1.1,-.02],[0,.98,-.01]],.0085,e),i([[.012,1.12,-.02],[.07,1.13,-.03]],.003,e),i([[.012,1.12,-.02],[-.06,1.125,-.03]],.003,e),i([[-.02,1.44,.01],[-.022,1.34,.02],[-.026,1.15,-.02],[-.012,.97,-.015]],.0085,t);for(const s of[1,-1])i([[0,.98,-.01],[s*.07,.9,.01],[s*.096,.7,.02],[s*.1,.5,-.01],[s*.098,.3,-.012],[s*.095,.08,0],[s*.1,.03,.09]],.005,e),i([[.03,1.435,0],[s*.03,1.5,.01],[s*.04,1.58,.01],[s*.046,1.68,0]],.0035,e),i([[.03,1.435,0],[s*.1,1.455,0],[s*.188,1.43,0],[s*.225,1.28,0],[s*.255,1.14,-.003],[s*.29,1,.015],[s*.315,.885,.03],[s*.332,.8,.042]],.0035,e),i([[.02,1.34,.03],[s*.05,1.37,.025],[s*.095,1.36,.02]],.0035,s>0?e:t),i([[.02,1.33,.02],[s*.05,1.31,.02],[s*.1,1.29,.015]],.003,s>0?t:e),i([[-.012,.97,-.015],[s*.078,.9,-.005],[s*.084,.5,-.022],[s*.084,.1,-.018]],.0045,t),i([[-.02,1.44,.01],[s*.047,1.5,.02],[s*.056,1.6,.015]],.0035,t),i([[-.02,1.44,.01],[s*.12,1.45,-.01],[s*.2,1.4,-.012],[s*.265,1.13,-.018],[s*.325,.87,.012]],.0032,t);return Os(n)}function Bb(){const n=new An,e=n.shared("human:body",Ob),t=new dt(e,n.own(new on({colorWrite:!1,side:gn,transparent:!0})));t.renderOrder=2;const i={uColor:{value:new he(5232872)},uScanColor:{value:new he(12449535)},uScanY:{value:-1},uOpacity:{value:1},uTime:{value:0}},s=n.own(new yn({uniforms:i,transparent:!0,depthWrite:!1,blending:cn,side:gn,fog:!1,vertexShader:`
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main() {
        vY = position.y;
        vN = normalMatrix * normal;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform vec3 uScanColor; uniform float uScanY; uniform float uOpacity; uniform float uTime;
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main() {
        float facing = abs(dot(normalize(vN), normalize(vV)));
        float fres = pow(1.0 - facing, 2.2);
        vec3 col = uColor * (0.05 + 1.15 * fres);
        // Fine tomographic slices drifting upward
        float slice = smoothstep(0.9, 1.0, sin((vY - uTime * 0.02) * 420.0));
        col += uColor * slice * (0.035 + 0.12 * fres);
        // Scan line with a fading wake of freshly imaged body beneath it
        float dy = vY - uScanY;
        float line = exp(-dy * dy / 0.00012);
        float wake = dy < 0.0 ? exp(dy / 0.16) * 0.35 : 0.0;
        col += uScanColor * (line * (0.9 + 1.2 * fres) + wake * (0.15 + fres));
        gl_FragColor = vec4(col * uOpacity, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),r=new dt(e,s);r.renderOrder=3;const o=n.own(new on({vertexColors:!0,transparent:!0,opacity:.7,blending:cn,depthWrite:!1,fog:!1})),a=new dt(n.shared("human:vessels",zb),o);a.renderOrder=1,a.raycast=_i,t.raycast=_i;const l=new Qt,c=new Qt;l.position.set(.022,1.325,.03),c.position.set(-.085,1.345,.015);const u=n.own(new Is({map:or(),color:16732224,blending:cn,depthWrite:!1,transparent:!0})),h=new rr(u);h.renderOrder=1,h.raycast=_i,l.add(h),n.group.add(a,t,r,l,c);let d=1;return jo({group:n.group,target:c,heart:l,setScan:f=>{i.uScanY.value=f<=0||f>=1?-1:f*1.76},setOpacity:f=>{d=lt(f),n.group.visible=d>.002},update:(f,g)=>{const v=g*1.2%1,m=Math.exp(-v*9)+(v>.28?.6*Math.exp(-(v-.28)*12):0);i.uTime.value=g,i.uOpacity.value=d,o.opacity=d*(.5+.3*m),u.opacity=d*(.55+.45*m),h.scale.setScalar(.085+.035*m)},dispose:()=>n.dispose()})}function Vb(){const n=new An,e=new It(90731),t=3,i=[{z:0,flat:.3,color:14268826},{z:-.17,flat:.42,color:13936012},{z:-.37,flat:.6,color:13602944},{z:-.62,flat:.85,color:12875378}],s=.43,r=s*.866,o=Math.ceil(t*2/s),a=Math.ceil(t*2/r),l=o*a,c=l*i.length,u=n.own(qt({color:16777215,rim:16769224,rimStrength:.35,inner:12876394,innerStrength:.12,roughness:.6,clearcoat:.25})),h=n.own(new ln(Xn("skin-cell",()=>new En(1,2)),u,c));h.instanceMatrix.setUsage(Bn),h.frustumCulled=!1;const d=new Float32Array(c),f=new Float32Array(c),g=new Float32Array(c),v=new Float32Array(c),m=new Float32Array(c);for(let P=0;P<c;P++){const O=Math.floor(P/l),V=P%l,F=V%o,W=Math.floor(V/o),$=i[O];d[P]=(F+(W%2?.5:0)+O*.31+e.range(-.12,.12))*s-t,f[P]=(W+e.range(-.12,.12))*r-t,g[P]=$.z+e.range(-.025,.025),v[P]=s*.56*e.range(.92,1.08),m[P]=e.range(0,Rt),h.setColorAt(P,wu.set($.color).multiplyScalar(e.range(.85,1.08)))}const p=150,M=n.own(new ln(Mp(),n.own(wp(15126468,7)),p));M.instanceMatrix.setUsage(Bn),M.frustumCulled=!1;const b=new Float32Array(p*3),y=new Float32Array(p*4),R=new Float32Array(p);for(let P=0;P<p;P++)b.set([e.range(-t,t),e.range(-t,t),e.range(-2.8,-.9)],P*3),mi.setFromAxisAngle(dn.set(0,0,1),e.range(0,Rt)).multiply(Nb.setFromAxisAngle(xp,e.range(-.45,.45))),mi.toArray(y,P*4),R[P]=e.range(1.6,3.6),M.setColorAt(P,wu.set(15126468).multiplyScalar(e.range(.6,1.05)));const C=new xi([[1,-3,-2.5],[1.1,-1.2,-2],[1.22,-.1,-1.25],[1.37,.18,-.9],[1.52,-.1,-1.25],[1.62,-1.2,-2.05],[1.78,-3,-2.6]].map(P=>new T(P[0],P[1],P[2])),!1,"catmullrom",.5),L=n.own(qt({color:10103600,rim:16743014,rimStrength:.5,inner:5902358,innerStrength:.2,wobble:.012,wobbleScale:5,roughness:.4,clearcoat:.55})),A=new dt(n.own(new as(C,64,.07,8,!1)),L);n.group.add(h,M,A);const S=(P,O)=>O<.001?1:gt(Wt(P,O*.75,O*1.15)),x=P=>{const O=lt(P);for(let F=0;F<c;F++){const W=Math.floor(F/l),$=gt(Wt(O,W*.13,W*.13+.42))*5.2,Z=Math.hypot(d[F],f[F]),k=v[F]*S(Z,$),q=1+$*.22/(Z+.6);mi.setFromAxisAngle(dn.set(0,0,1),m[F]),h.setMatrixAt(F,Wo.compose(dn.set(d[F]*q,f[F]*q,g[F]),mi,Ho.set(k,k,k*i[W].flat)))}const V=gt(Wt(O,.45,1))*5.2;for(let F=0;F<p;F++){const W=b[F*3],$=b[F*3+1],Z=Math.hypot(W,$),k=1+V*.2/(Z+.6);M.setMatrixAt(F,Wo.compose(dn.set(W*k,$*k,b[F*3+2]),mi.fromArray(y,F*4),Ho.setScalar(R[F]*S(Z,V))))}h.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0};return x(0),jo({group:n.group,setPass:x,update:()=>{},dispose:()=>n.dispose()})}function Gb(n={}){const e=n.length??30,t=Math.max(1,n.count??5),i=new An,s=new It(t*53+7),r=[];for(let c=0;c<t;c++){const u=new gl(e*s.range(.07,.16),e,24,6,!0).translate(0,-e/2,0),h=u.getAttribute("position"),d=h.count,f=new Float32Array(d),g=new Float32Array(d).fill(s.next());for(let v=0;v<d;v++)f[v]=-h.getY(v)/e;u.setAttribute("aT",new en(f,1)),u.setAttribute("aSeed",new en(g,1)),u.rotateZ(s.range(-.38,.38)).rotateX(s.range(-.3,.3)),r.push(u)}const o={uColor:{value:new he(n.color??10475752)},uTime:{value:0}},a=i.own(yl({uniforms:o,side:gn,vertex:`
      attribute float aT; attribute float aSeed; varying vec3 vN; varying vec3 vV; varying float vT; varying float vSeed;
      #include <fog_pars_vertex>
      void main() {
        vT = aT; vSeed = aSeed;
        vN = normalMatrix * normal;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vV = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragment:`
      uniform vec3 uColor; uniform float uTime; varying vec3 vN; varying vec3 vV; varying float vT; varying float vSeed;
      #include <fog_pars_fragment>
      void main() {
        float facing = abs(dot(normalize(vN), normalize(vV)));
        float shimmer = 0.62 + 0.38 * sin(uTime * (0.25 + vSeed * 0.4) + vSeed * 40.0);
        float a = pow(facing, 1.6) * pow(1.0 - vT, 1.3) * smoothstep(0.0, 0.04, vT) * shimmer * 0.16;
        gl_FragColor = vec4(uColor, a);
        ${_l}
      }`})),l=new dt(i.own(Os(r)),a);return l.raycast=_i,l.frustumCulled=!1,i.group.add(l),{group:i.group,update:(c,u)=>{o.uTime.value=u},dispose:()=>i.dispose()}}const No=new T(0,1,0),kt=new T,kn=new T,Wn=new T,Xi=new T,ni=new un,Sp=new un,jr=new Et,Zi=new T,Cs=new he,Su=new he(6581106),Od=new he(16757325);function Ni(n,e,t={}){return qt({color:n,rim:ar(n,13627135,.55),rimStrength:.5,rimPower:2.4,inner:n,innerStrength:.1,wobble:.03,wobbleScale:2.4,wobbleSpeed:.6,detail:.45,roughness:.48,clearcoat:.45,seed:e,...t})}function zs(n){return n.group.traverse(e=>{e.isMesh&&(e.userData.prop=n)}),n}function Tp(n,e,t,i,s=0){n.rotation.set(Math.sin(e*1.7+t)*i+Math.sin(e*4.3+t*2.1)*i*.4,Math.sin(e*1.3+t*1.7)*i+Math.sin(e*3.7+t*.6)*i*.4,Math.cos(e*1.9+t*.9)*i+Math.sin(e*5.1+t*1.3)*i*.3),s>0&&n.position.set(Math.sin(e*2.3+t*3.1)*s,Math.sin(e*2.9+t*1.9)*s,Math.cos(e*2.1+t*2.7)*s)}function Ep(n,e,t,i){const s=n.own(new Is({map:or(),color:e,blending:cn,depthWrite:!1,transparent:!0,opacity:i})),r=new rr(s);return r.scale.setScalar(t),r.raycast=_i,r}const Hb=()=>Xn("sphere",()=>new En(1,2)),Wb=()=>Xn("cyl",()=>new Zn(1,1,1,7,1,!1)),qb=()=>Xn("spike",()=>new gl(1,1,7,1,!1).translate(0,.5,0));function Tu(n,e,t,i){const s=[];for(let u=0;u<t;u++){const h=n.range(.34,.52);if(u===0){s.push({x:0,y:0,z:0,r:h});continue}const d=s[Math.floor(n.next()*s.length)],f=n.range(-1,1),g=n.range(0,Rt),v=Math.sqrt(1-f*f),m=(d.r+h)*.62;s.push({x:d.x+Math.cos(g)*v*m,y:d.y+f*m,z:d.z+Math.sin(g)*v*m,r:h})}let r=0,o=0,a=0;for(const u of s)u.y*=i,r+=u.x,o+=u.y,a+=u.z;r/=t,o/=t,a/=t;let l=0;for(const u of s)u.x-=r,u.y-=o,u.z-=a,l=Math.max(l,Math.hypot(u.x,u.y,u.z)+u.r);const c=e/l;for(const u of s)u.x*=c,u.y*=c,u.z*=c,u.r*=c;return s}const Ap=(n,e,t,i)=>n.shared(`protein:${e}:${t}:${i}`,()=>Ci(Tu(new It(e*7919+13),1,t,i),.07,3));function Eu(n){const e=n.seed??1,t=new An,i=t.own(Ni(n.color??7311280,e)),s=new dt(Ap(t,e,Math.max(1,n.lobes??7),n.elongate??1),i);return s.scale.setScalar(n.radius??1),t.group.add(s),zs({group:t.group,update:(r,o)=>Tp(s,o,e,.06),dispose:()=>t.dispose()})}const Xb=[{x:0,y:.1,z:0,r:.085},{x:-.1,y:.36,z:.03,r:.2},{x:-.1,y:.8,z:-.03,r:.2},{x:.11,y:.38,z:-.04,r:.185,shade:1.3},{x:.11,y:.8,z:.04,r:.185,shade:1.3}],jb=[{x:0,y:-.1,z:0,r:.085,shade:1},{x:-.1,y:-.4,z:0,r:.19},{x:.1,y:-.4,z:0,r:.19},{x:-.09,y:-.82,z:.02,r:.2},{x:.09,y:-.82,z:-.02,r:.2}];function Cp(n={}){const e=n.seed??1,t=new An,i=n.color??13811076,s=t.own(Ni(i,e,{vertexColors:!0,wobble:.02,wobbleScale:4})),r=t.shared("antibody:arm",()=>Ci(Xb,.035,3)),o=t.shared("antibody:fc",()=>Ci(jb,.035,3)),a=new rt;a.scale.setScalar(n.scale??1);const l=[],c=[];for(const h of[1,-1]){const d=new rt,f=new dt(r,s),g=new Qt;h<0&&(f.rotation.y=Math.PI),g.position.set(0,1.03,0),d.add(f,g),d.rotation.z=h*.62,a.add(d),l.push(d),c.push(g)}const u=new dt(o,s);return a.add(u),t.group.add(a),zs({group:t.group,tips:[c[0],c[1]],update:(h,d)=>{l[0].rotation.set(Math.sin(d*1.1+e)*.07,0,.62+Math.sin(d*.9+e*2.3)*.07),l[1].rotation.set(Math.sin(d*1.3+e*1.7)*.07,0,-.62+Math.sin(d*.8+e*.7)*.07),u.rotation.set(Math.sin(d*.7+e*3.1)*.05,Math.sin(d*.5+e)*.08,Math.sin(d*.6+e*1.3)*.04)},dispose:()=>t.dispose()})}const cc=[{x:0,y:-.52,z:0,r:.12},{x:.05,y:-.72,z:.02,r:.14}],$b={rtk:{ecto:[{x:0,y:.56,z:0,r:.24},{x:.12,y:.96,z:.04,r:.27},{x:-.08,y:1.36,z:-.03,r:.26},{x:.1,y:1.74,z:.02,r:.24}],cyto:[{x:0,y:-.5,z:0,r:.14},{x:-.02,y:-.84,z:0,r:.26},{x:.04,y:-1.32,z:0,r:.33}],stalks:[0],site:[.1,2.02,.02],pocket:[.27,-1.04,0],color:6000560},pd1:{ecto:[{x:0,y:.46,z:0,r:.14},{x:0,y:.76,z:0,r:.3}],cyto:cc,stalks:[0],site:[0,1.09,0],pocket:[.16,-.66,0],color:9075128},pdl1:{ecto:[{x:0,y:.62,z:0,r:.27},{x:.03,y:1.1,z:0,r:.28}],cyto:cc,stalks:[0],site:[.03,1.42,0],pocket:[.16,-.66,0],color:12085866},tcr:{ecto:[{x:-.2,y:.62,z:0,r:.25},{x:-.19,y:1.08,z:.02,r:.25},{x:.2,y:.62,z:0,r:.25,shade:1.2},{x:.19,y:1.08,z:-.02,r:.25,shade:1.2}],cyto:[{x:-.2,y:-.52,z:0,r:.11},{x:.2,y:-.52,z:0,r:.11},{x:0,y:-.68,z:0,r:.16}],stalks:[-.2,.2],site:[0,1.36,0],pocket:[.14,-.7,0],color:6267802},mhc:{ecto:[{x:-.15,y:.6,z:0,r:.25},{x:.2,y:.62,z:0,r:.21,shade:1.25},{x:-.13,y:1.03,z:0,r:.27},{x:.14,y:1.05,z:0,r:.27}],cyto:cc.map(n=>({...n,x:n.x-.15})),stalks:[-.15],site:[0,1.32,0],pocket:[0,-.66,0],color:11573858,peptide:!0},ctla4:{ecto:[{x:-.17,y:.68,z:0,r:.25},{x:.17,y:.68,z:0,r:.25},{x:-.17,y:.44,z:0,r:.12},{x:.17,y:.44,z:0,r:.12}],cyto:[{x:-.17,y:-.52,z:0,r:.11},{x:.17,y:-.52,z:0,r:.11},{x:-.17,y:-.7,z:0,r:.12},{x:.17,y:-.7,z:0,r:.12}],stalks:[-.17,.17],site:[0,.98,0],pocket:[0,-.84,0],color:8029378},generic:{ecto:[{x:0,y:.58,z:0,r:.22},{x:.05,y:.95,z:0,r:.3}],cyto:[{x:0,y:-.58,z:0,r:.2},{x:.03,y:-.9,z:0,r:.23}],stalks:[0],site:[.05,1.28,0],pocket:[.2,-.76,0],color:8229798}};function Yb(n){const e=n.ecto.some(i=>i.shade!==void 0),t=[Ci(n.ecto,.05,3)];for(const i of n.stalks){const s=_p(new Zn(.072,.072,.92,10,1,!1).translate(i,0,0));e&&s.setAttribute("color",new en(new Float32Array(s.getAttribute("position").count*3).fill(.85),3)),t.push(s)}return Os(t)}function Or(n={}){const e=n.kind??"generic",t=$b[e],i=n.seed??1,s=new An,r=new he(n.color??t.color),o=ar(r,1780278,.22),a=s.own(Ni(r,i,{vertexColors:t.ecto.some(M=>M.shade!==void 0),wobble:.018,wobbleScale:4})),l=s.own(Ni(o,i+5,{wobble:.018,wobbleScale:4,emissive:Od,emissiveIntensity:0})),c=a.organic.uRimStrength.value,u=l.organic.uRimStrength.value,h=new rt;h.scale.setScalar(n.scale??1),h.add(new dt(s.shared(`rec:e:${e}`,()=>Yb(t)),a)),h.add(new dt(s.shared(`rec:k:${e}`,()=>Ci(t.cyto,.05,3)),l));const d=new Qt,f=new Qt;d.position.fromArray(t.site),f.position.fromArray(t.pocket);const g=Ep(s,Od,1.1,0);g.position.copy(f.position),h.add(d,f,g);let v=null;if(t.peptide){v=s.own(Ni(15778922,i+9,{wobble:0,emissive:15769664,emissiveIntensity:.7}));const M=new dt(Xn("peptide",()=>new ks(.055,.26,3,8).rotateZ(Math.PI/2)),v);M.position.set(t.site[0],t.site[1]-.06,t.site[2]),h.add(M)}s.group.add(h);let m=0,p=0;return zs({group:s.group,site:d,kinaseSite:f,setActivity:M=>{m=lt(M)},setBlocked:M=>{p=lt(M)},update:(M,b)=>{h.rotation.set(Math.sin(b*.9+i*1.3)*.05,Math.sin(b*.4+i)*.12,Math.cos(b*1.1+i*2.1)*.05);const y=m*(1-p),R=.65+.35*Math.sin(b*7+i);l.emissiveIntensity=y*R*1.3,g.material.opacity=y*R*.75,g.scale.setScalar(.9+.35*R*y),g.visible=y>.01,a.color.copy(r).lerp(Su,p*.85),l.color.copy(o).lerp(Su,p*.85),a.organic.uRimStrength.value=c*(1-.75*p),l.organic.uRimStrength.value=u*(1-.75*p)+y*.3,v&&(v.emissiveIntensity=.7*(1-.8*p))},dispose:()=>s.dispose()})}function zd(n){return Os(n.map(({g:e,p:t,s:i,r:s})=>{const r=_p(e);return s&&r.rotateZ(s).rotateX(s*.7),i&&r.scale(i[0],i[1],i[2]),r.translate(t[0],t[1],t[2])}))}const Kb=(n,e,t)=>Array.from({length:n},(i,s)=>({x:Math.cos(s/n*Rt)*e,y:Math.sin(s/n*Rt)*e,z:(s%2?1:-1)*t*.25,r:t})),Jb={drug:{color:4835774,glow:8058342,flat:!0,build:()=>zd([{g:new $u(.105,0),p:[0,0,0]},{g:new En(.07,0),p:[.125,.035,.01],r:.6},{g:new Vo(.06,0),p:[-.11,.055,.03],r:.9}])},chemo:{color:11977820,glow:14872698,flat:!0,build:()=>zd([{g:new Vo(.1,0),p:[0,0,0],s:[1,1.35,1]},{g:new ol(.075,0),p:[.1,-.03,.02],r:.5},{g:new ol(.07,0),p:[-.095,.04,-.02],r:1.7}])},ligand:{color:14656086,glow:16763264,build:()=>Ci(Tu(new It(5),.15,4,1.25),.014,2)},cytokine:{color:13077179,glow:15771872,build:()=>Ci(Tu(new It(9),.16,5,1),.014,2)},atp:{color:15317322,glow:16765040,vertexColors:!0,build:()=>Ci([{x:-.105,y:.03,z:0,r:.075,shade:.8},{x:-.03,y:-.005,z:.01,r:.06,shade:.9},{x:.05,y:0,z:0,r:.05,shade:1.35},{x:.12,y:.025,z:0,r:.05,shade:1.35},{x:.19,y:0,z:.012,r:.05,shade:1.35}],.012,2)},oxygen:{color:14243916,glow:16747128,build:()=>Ci([{x:-.045,y:0,z:0,r:.07},{x:.045,y:0,z:0,r:.07}],.012,2)},glucose:{color:14933186,glow:16773832,build:()=>Ci([...Kb(6,.082,.046),{x:.14,y:.035,z:.02,r:.036}],.012,2)}};function Lr(n={}){const e=n.kind??"drug",t=Jb[e],i=n.seed??1,s=new An,r=n.color??t.color,o=n.color!==void 0?ar(n.color,16777215,.35):new he(t.glow),a=s.own(Ni(r,i,{wobble:t.flat?0:.008,wobbleScale:9,wobbleSpeed:1.2,vertexColors:t.vertexColors??!1,emissive:o,emissiveIntensity:.28,roughness:t.flat?.3:.45,clearcoat:t.flat?.8:.45}));t.flat&&(a.flatShading=!0);const l=new rt,c=new dt(s.shared(`small:${e}`,t.build),a),u=Ep(s,o,.62,.42);l.add(c,u),l.scale.setScalar(n.scale??1),s.group.add(l);const h=new It(i*311+7),d=new T(h.range(-1,1),h.range(-1,1),h.range(-1,1)).normalize(),f=h.range(.5,1.2);return c.quaternion.setFromAxisAngle(d,h.range(0,Rt)),zs({group:s.group,update:(g,v)=>{c.rotateOnAxis(d,g*f),c.rotateY(g*Math.sin(v*1.9+i)*.9),u.material.opacity=.36+.1*Math.sin(v*3.1+i*2)},dispose:()=>s.dispose()})}const Zb=.72*Math.PI,Qb=[new he(7319183),new he(13072994),new he(13216090),new he(6262724)],ex=[1,0,3,2];class Bd extends bi{constructor(e,t,i,s){super(),this.R=e,this.L=t,this.turns=i,this.phase=s}getPoint(e,t=new T){const i=e*this.turns*Rt+this.phase;return t.set(Math.cos(i)*this.R,(e-.5)*this.L,-Math.sin(i)*this.R)}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){const i=this.turns*Rt,s=e*i+this.phase;return t.set(-Math.sin(s)*this.R*i,this.L,-Math.cos(s)*this.R*i).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}}function Us(n={}){const e=n.radius??1,t=n.length??13.6*e,i=n.turns??t/(3.4*e),s=n.seed??1,r=Math.max(4,Math.round(i*10.5)),o=r*3,a=8,l=.17*e,c=a*6,u=new An,h=new It(s*977+3),d=[new Bd(e,t,i,0),new Bd(e,t,i,Zb)],f=u.own(Ni(6127534,s,{wobble:.022*e,wobbleScale:1.7/e,detail:.5,rimStrength:.55})),g=d.map(U=>{const ee=u.own(new as(U,o,l,a,!1)),ne=ee.index,Ce=new dt(ee,f);return u.group.add(Ce),{index:ne,orig:ne.array.slice()}}),v=Array.from({length:r},()=>Math.floor(h.next()*4)),m=u.own(qt({color:16777215,rim:13625087,rimStrength:.28,innerStrength:0,roughness:.55,clearcoat:.3,seed:s})),p=u.own(new ln(Wb(),m,r*2));p.instanceMatrix.setUsage(Bn);const M=120,b=48,y=96,R=u.own(new ln(qb(),f,M)),C=u.own(Ni(12831832,s+3,{wobble:.12,wobbleScale:3,emissive:10135600,emissiveIntensity:.5})),L=u.own(new ln(Hb(),C,b));R.count=0,L.count=0,R.frustumCulled=!1,L.frustumCulled=!1;const A=Xo(u,y),S=new Float32Array(y),x=new Float32Array(y);let P=0;u.group.add(p,R,L,A.points);const O=new Map,V=new Map,F=[];let W=1;const $=U=>Math.min(r-1,Math.max(0,Math.floor(lt(U)*r))),Z=(U,ee,ne,Ce)=>{if(P>=y)return;const H=P++;A.pos.set([U.x,U.y,U.z],H*3),A.col.set([ee.r,ee.g,ee.b,Ce],H*4),A.size[H]=ne,S[H]=Ce,x[H]=H*1.7+U.y},k=(U,ee,ne,Ce,H)=>{const Q=d[U];Q.getPoint(lt(ee),kt),Q.getTangent(lt(ee),kn).multiplyScalar(ne),Wn.set(kt.x,0,kt.z).normalize(),Xi.crossVectors(kn,Wn).normalize();for(let j=0;j<3&&R.count<M;j++){const ie=H*2.4+j*2.6;j===0?Zi.copy(kn):Zi.copy(kn).addScaledVector(Wn,Math.cos(ie)*.9).addScaledVector(Xi,Math.sin(ie)*.9).normalize(),ni.setFromUnitVectors(No,Zi);const pe=(j===0?l:l*.42)*(.35+.65*Ce),we=(j===0?.5:.62)*e*Ce;R.setMatrixAt(R.count++,jr.compose(kt,ni,Zi.set(pe,we,pe)))}};function q(){for(const ee of g)ee.index.array.set(ee.orig);const U=new Float32Array(r).fill(1);R.count=0,L.count=0,P=0;for(const[ee,ne]of O){const Ce=ne.f*o,H=(ne.type==="double"?3.6:1.6)*(1-ne.k),Q=1-ne.k,j=Math.max(0,Math.round(Ce-H)),ie=Math.min(o,Math.round(Ce+H));for(let pe=0;pe<(ne.type==="double"?2:1);pe++)ie<=j||(g[pe].index.array.fill(0,j*c,ie*c),k(pe,j/o,1,Q,ee+pe*3.3),k(pe,ie/o,-1,Q,ee+pe*3.3+1.7));if(ne.type==="double"){const pe=H/3+.25;for(let we=0;we<r;we++)Math.abs(we+.5-ne.f*r)<pe&&(U[we]=0)}Cs.setRGB(ht(1,.3,ne.k),ht(.33,1,ne.k),ht(.2,.75,ne.k)),ne.type==="double"?kt.set(0,(ne.f-.5)*t,0):d[0].getPoint(ne.f,kt),Z(kt,Cs,(ne.type==="double"?3.4:1.8)*e,.75*(1-gt(Wt(ne.k,.75,1))))}for(let ee=0;ee<r;ee++){const ne=(ee+.5)/r,Ce=V.get(ee),H=U[ee];d[0].getPoint(ne,kt),d[1].getPoint(ne,kn),Wn.addVectors(kt,kn).multiplyScalar(.5);for(let Q=0;Q<2;Q++){const j=Q===0?kt:kn;Xi.subVectors(Wn,j);const ie=Xi.length();ni.setFromUnitVectors(No,Xi.divideScalar(ie||1)),Xi.addVectors(j,Wn).multiplyScalar(.5);const pe=(Ce?.17:.105)*e*H;p.setMatrixAt(ee*2+Q,jr.compose(Xi,ni,Zi.set(pe,ie*.98*H,pe)));const we=Q===0?v[ee]:ex[v[ee]];p.setColorAt(ee*2+Q,Ce?Cs.copy(Ce).multiplyScalar(Q===0?1.6:1.2):Qb[we])}Ce&&Z(Wn,Ce,2.2*e,.7)}for(const ee of F){if(L.count>=b)break;const ne=(ee+.5)/r;d[0].getPoint(ne,kt),d[1].getPoint(ne,kn),Wn.addVectors(kt,kn).multiplyScalar(.5),Xi.subVectors(kn,kt).normalize(),ni.setFromUnitVectors(No,Xi),L.setMatrixAt(L.count++,jr.compose(Wn,ni,Zi.set(.3*e,.52*e,.3*e))),Z(Wn,Cs.set(14082122),1.9*e,.5)}for(const ee of g)ee.index.needsUpdate=!0;p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),R.instanceMatrix.needsUpdate=!0,L.instanceMatrix.needsUpdate=!0;for(let ee=P;ee<y;ee++)A.col[ee*4+3]=0,A.size[ee]=0;A.commit()}return q(),zs({group:u.group,length:t,pointAt:(U,ee=new T)=>ee.set(0,(lt(U)-.5)*t,0),breakAt:(U,ee)=>{const ne=W++;return O.set(ne,{f:lt(U),type:ee,k:0}),q(),ne},repair:(U,ee)=>{const ne=O.get(U);ne&&(ee>=1?O.delete(U):ne.k=lt(ee),q())},mutate:(U,ee=16735603)=>{V.set($(U),new he(ee)),q()},adduct:U=>{const ee=$(U);F.includes(ee)||F.push(ee),q()},clearMarks:()=>{V.clear(),F.length=0,O.clear(),q()},update:(U,ee)=>{if(P!==0){for(let ne=0;ne<P;ne++)A.col[ne*4+3]=S[ne]*(.72+.28*Math.sin(ee*4.2+x[ne]));A.points.geometry.getAttribute("aColor").needsUpdate=!0}},dispose:()=>u.dispose()})}function tx(n={}){const e=n.radius??3,t=Math.max(1,n.chromosomes??8),i=n.seed??1,s=new An,r=new It(i*1301+17),o=k=>{const q=new T;do q.set(r.range(-1,1),r.range(-1,1),r.range(-1,1));while(q.lengthSq()>1);return q.multiplyScalar(k)},a=()=>new un().setFromAxisAngle(o(1).normalize(),r.range(0,Rt)),l=Array.from({length:t},(k,q)=>{const U=q/t*Rt+r.range(-.25,.25),ee=e*(q%2?.2:.36)*(t<4?.5:1),ne=new T(0,Math.cos(U),Math.sin(U));return{plate:ne.clone().multiplyScalar(ee),radial:ne,scatter:o(e*.55),chaos:o(e*.75),qRand:a(),qChaos:[a(),a()],th:[r.next(),r.next()]}}),c=s.own(Ni(7307215,i,{wobble:.02,wobbleScale:7,detail:.8,rimStrength:.6})),u=s.own(new ln(Xn("chromatid",()=>new ks(.16,.7,5,12)),c,t*2));u.instanceMatrix.setUsage(Bn),u.frustumCulled=!1;const h=16,d=10,f=12,g=Array.from({length:h},()=>({phi:r.range(0,Rt),bulge:e*r.range(.12,.62),th:r.next()})),v=Array.from({length:f*2},(k,q)=>{const U=o(1).normalize();return U.x=Math.abs(U.x)*(q<f?-1:1)*.6+(q<f?-.2:.2),U.normalize().multiplyScalar(e*r.range(.14,.3))}),m=t*2+h*d+f*2,p=new Float32Array(m*6),M=new Float32Array(m*6),b=s.own(new sn),y=new en(p,3),R=new en(M,3);y.setUsage(Bn),R.setUsage(Bn),b.setAttribute("position",y),b.setAttribute("color",R);const C=s.own(new Xu({vertexColors:!0,blending:cn,transparent:!0,depthWrite:!1,fog:!1})),L=new Ey(b,C);L.frustumCulled=!1,L.raycast=_i;const A=Xo(s,2);s.group.add(u,L,A.points);let S=0,x=0,P=0;const O=[.62,.89,.82],V=(k,q,U)=>{p[P]=k.x,p[P+1]=k.y,p[P+2]=k.z,p[P+3]=q.x,p[P+4]=q.y,p[P+5]=q.z;for(let ee=0;ee<6;ee++)M[P+ee]=O[ee%3]*U;P+=6},F=new T,W=new T,$=new T;function Z(k){const q=gt(Wt(S,0,.35)),U=gt(Wt(S,.6,.92))*(1-x),ee=Wt(S,.9,1),ne=gt(Wt(S,.08,.3))*(1-.75*ee)*.55,Ce=e*(.92+.08*U);P=0;for(let Q=0;Q<t;Q++){const j=l[Q];for(let ie=0;ie<2;ie++){const pe=ie===0?-1:1;kt.copy(j.scatter).lerp(j.plate,q),kt.x+=pe*(.04*e*q+U*.6*e)+Math.sin(k*1.3+Q*2.1)*.02*e*q*(1-U),kt.y*=1-.45*U,kt.z*=1-.45*U,kn.copy(j.chaos),kn.x+=pe*.08*e,kt.lerp(kn,x*.85),kt.x+=Math.sin(k*2.1+Q*1.7+ie)*.05*e*x,kt.y+=Math.cos(k*1.7+Q*2.3+ie)*.05*e*x,Wn.copy(j.radial),Wn.x=pe*.3*(1-U),Wn.normalize(),ni.copy(j.qRand).slerp(Sp.setFromUnitVectors(No,Wn),q).slerp(j.qChaos[ie],x*.8);const we=e*.27*ht(.55,1,q)*(1+.5*ee),Le=e*.3*ht(1.45,1,q)*(1-.3*ee);u.setMatrixAt(Q*2+ie,jr.compose(kt,ni,Zi.set(we,Le,we)));const je=gt(Wt(x,j.th[ie]*.7,j.th[ie]*.7+.3));F.set(pe*Ce,0,0),$.copy(F).lerp(kt,ht(1,.3,je)),V(F,$,ne*(1-je))}}for(let Q=0;Q<h;Q++){const j=g[Q],ie=1-gt(Wt(x,j.th*.7,j.th*.7+.3)),pe=Math.cos(j.phi),we=Math.sin(j.phi);for(let Le=0;Le<d;Le++){for(let ze=0;ze<2;ze++){const _e=(Le+ze)/d,K=j.bulge*Math.sin(Math.PI*_e)+x*Math.sin(k*3+(Le+ze)*1.9+Q)*.05*e;(ze===0?W:$).set(ht(-Ce,Ce,_e),pe*K,we*K)}const je=Math.min(Le+.5,d-Le-.5)/(d*.5);V(W,$,ne*.8*lt((ie*1.2-je)*5))}}for(let Q=0;Q<f*2;Q++)F.set(Q<f?-Ce:Ce,0,0),V(F,$.copy(F).add(v[Q]),ne*.6*(1-.7*x));u.instanceMatrix.needsUpdate=!0,y.needsUpdate=!0,R.needsUpdate=!0;const H=gt(Wt(S,.02,.25))*(1-.6*ee)*(1-.5*x);for(let Q=0;Q<2;Q++)A.pos.set([Q===0?-Ce:Ce,0,0],Q*3),A.col.set([.8,.95,.85,.7*H],Q*4),A.size[Q]=e*.55;A.commit()}return Z(0),zs({group:s.group,setPhase:k=>{S=lt(k)},setDisrupted:k=>{x=lt(k)},update:(k,q)=>Z(q),dispose:()=>s.dispose()})}function Au(n={}){const e=n.width??8,t=n.depth??8,i=n.density??6,s=n.color??8365752,r=new An,o=new It(Math.round(e*131+t*17+i*7)),a=1/Math.sqrt(Math.max(.5,i)),l=a*.866,c=Math.max(1,Math.round(e/a)),u=Math.max(1,Math.round(t/l)),h=Math.min(6e3,c*u),d=h*2,f=a*.52,g=.34,v=r.own(qt({color:s,rim:ar(s,14217983,.6),rimStrength:.45,rimPower:2.2,inner:s,innerStrength:.08,roughness:.4,clearcoat:.5})),m=r.own(qt({color:ar(s,14271882,.75),rimStrength:.15,innerStrength:.1,roughness:.7,clearcoat:0})),p=r.own(new ln(Xn("lipid-head",()=>new En(1,1)),v,d)),M=r.own(new ln(Xn("lipid-tail",()=>Os([new Zn(.16,.11,1,5,1,!0).translate(-.24,-.5,0),new Zn(.16,.11,1,5,1,!0).translate(.24,-.5,0)])),m,d));p.instanceMatrix.setUsage(Bn),M.instanceMatrix.setUsage(Bn);const b=new Float32Array(d),y=new Float32Array(d),R=new Float32Array(d),C=p.instanceMatrix.array,L=M.instanceMatrix.array;for(let A=0;A<d;A++){const S=A%h,x=A<h?1:-1,P=S%c,O=Math.floor(S/c)%u,V=(P+(O%2?.5:0)+o.range(-.22,.22))*a-e/2+(x<0?a*.3:0),F=(O+o.range(-.22,.22))*l-t/2;b[A]=V,y[A]=F,R[A]=o.range(0,Rt),ni.setFromAxisAngle(No,o.range(0,Rt));const W=f*o.range(.9,1.1);p.setMatrixAt(A,jr.compose(kt.set(V,x*g,F),ni,Zi.set(W,W*.85,W))),x<0&&ni.multiply(Sp.setFromAxisAngle(kn.set(1,0,0),Math.PI)),M.setMatrixAt(A,jr.compose(kt,ni,Zi.set(f,g*.92,f)))}return r.group.add(p,M),zs({group:r.group,update:(A,S)=>{for(let x=0;x<d;x++){const P=b[x],O=y[x],V=(x<h?g:-g)+.055*(Math.sin(P*.9+S*.8)+Math.sin(O*1.1-S*.6+P*.3))+.02*Math.sin(S*3.1+R[x]);C[x*16+13]=V,L[x*16+13]=V}p.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0},dispose:()=>r.dispose()})}function nx(n={}){const e=Math.max(2,n.nodes??5),t=n.spacing??1.4,i=n.seed??1,s=new he(n.color??7315408),r=new An,o=ar(s,16767392,.6),a=[],l=[],c=[];for(let M=0;M<e;M++){const b=new T(M===0?0:Math.sin(M*2.1+i)*.34*t,-M*t,M===0?0:Math.cos(M*1.7+i*1.3)*.26*t),y=r.own(Ni(s,i+M,{emissive:o,emissiveIntensity:0})),R=new dt(Ap(r,i*31+M,5,1+M%2*.25),y);R.position.copy(b),R.scale.setScalar(t*.3),R.userData.index=M,r.group.add(R),a.push(R),l.push(y),c.push(b)}const u=new xi(c,!1,"catmullrom",.5),h=r.own(new on({color:o,transparent:!0,opacity:.2,blending:cn,depthWrite:!1,fog:!1})),d=new dt(r.own(new as(u,e*10,t*.028,6,!1)),h);d.raycast=_i;const f=(e-1)*2,g=Xo(r,f);r.group.add(d,g.points);let v=1,m=0;const p=new Float32Array(e);return zs({group:r.group,nodes:a,setFlow:M=>{v=lt(M)},update:(M,b)=>{m+=M*(.12+.5*v)*v,h.opacity=.07+.2*v,p.fill(0);for(let y=0;y<f;y++){const R=(m+y/f)%1;u.getPoint(R,kt),g.pos.set([kt.x,kt.y,kt.z],y*3),g.col.set([o.r,o.g,o.b,v*.9*Math.sin(Math.PI*R)**.5],y*4),g.size[y]=t*.5;for(let C=0;C<e;C++){const L=(R-C/(e-1))*(e-1);p[C]=Math.max(p[C],Math.exp(-L*L*9))}}g.commit();for(let y=0;y<e;y++)l[y].emissiveIntensity=v*(.12+.9*p[y]),l[y].color.copy(s).lerp(Su,(1-v)*.6),Tp(a[y],b,i+y*3.7,.07)},dispose:()=>r.dispose()})}function ix(n={}){const e=n.length??20,t=new An,i=Xn("beam",()=>Os([.5,.32,.15].map((l,c)=>{const u=new Zn(l,l,1,28,24,!0).rotateX(Math.PI/2).translate(0,0,.5);return u.setAttribute("aLayer",new en(new Float32Array(u.getAttribute("position").count).fill(c),1)),u}))),s={uColor:{value:new he(n.color??10474751)},uIntensity:{value:1},uTime:{value:0},uLength:{value:e}},r=t.own(yl({uniforms:s,side:gn,vertex:`
      attribute float aLayer; varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vLayer;
      #include <fog_pars_vertex>
      void main() {
        vLayer = aLayer; vP = position;
        vN = normalMatrix * normal;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vV = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragment:`
      uniform vec3 uColor; uniform float uIntensity; uniform float uTime; uniform float uLength;
      varying vec3 vN; varying vec3 vV; varying vec3 vP; varying float vLayer;
      #include <fog_pars_fragment>
      ${yp}
      void main() {
        // Shells are brightest face-on and vanish at their silhouettes, which reads as a soft volume.
        float facing = abs(dot(normalize(vN), normalize(vV)));
        float body = pow(facing, 1.8);
        vec2 ring = normalize(vP.xy + 1e-5);
        float streak = kNoise(vec3(ring * (2.0 + vLayer), vP.z * uLength * 0.35 - uTime * 5.0));
        float grain = kNoise(vec3(ring * 7.0, vP.z * uLength * 1.6 - uTime * 11.0 + vLayer * 3.0));
        float ends = smoothstep(0.0, 0.04, vP.z) * (1.0 - smoothstep(0.72, 1.0, vP.z));
        float gain = mix(0.16, 0.5, vLayer * 0.5);
        float a = body * ends * gain * (0.45 + 0.75 * streak + 0.3 * grain) * uIntensity;
        vec3 col = mix(uColor, vec3(1.0), 0.25 * vLayer);
        gl_FragColor = vec4(col, a);
        ${_l}
      }`})),o=new dt(i,r);o.raycast=_i,o.scale.set(n.width??1,n.width??1,e),t.group.add(o);let a=1;return{group:t.group,setIntensity:l=>{a=lt(l)},setWidth:l=>{o.scale.x=o.scale.y=Math.max(.001,l)},update:(l,c)=>{s.uTime.value=c,s.uIntensity.value=a*(.93+.07*Math.sin(c*37)),o.visible=a>.002},dispose:()=>t.dispose()}}function lr(n={}){const e=Math.max(1,n.max??800),t=n.size??.12,i=new An,s=Xo(i,e,n.additive??!0);i.group.add(s.points);const r=new Float32Array(e*3),o=new Float32Array(e*3),a=new Float32Array(e*4),l=new Float32Array(e),c=new Float32Array(e),u=new Float32Array(e),h=new Float32Array(e);let d=0,f=0;const g=()=>Math.random()*2-1;return s.points.visible=!1,{group:i.group,emit:(v,m,p={})=>{const M=p.speed??.6,b=p.dir?lt(p.spread??.35):1,y=p.life??2.5;Cs.set(p.color??12577023);for(let R=0;R<m;R++){const C=d;d=(d+1)%e,l[C]<=0&&f++;do kt.set(g(),g(),g());while(kt.lengthSq()>1||kt.lengthSq()<1e-4);kt.normalize(),p.dir&&kt.multiplyScalar(b).addScaledVector(kn.copy(p.dir).normalize(),1-b).normalize();const L=M*(.55+.45*Math.random());r.set([kt.x*L,kt.y*L,kt.z*L],C*3),s.pos.set([v.x,v.y,v.z],C*3),s.col.set([Cs.r,Cs.g,Cs.b,0],C*4),o.set(p.gravity?[p.gravity.x,p.gravity.y,p.gravity.z]:[0,0,0],C*3),a.set(p.attract?[p.attract.x,p.attract.y,p.attract.z,1]:[0,0,0,0],C*4),l[C]=c[C]=y*(.7+.3*Math.random()),u[C]=.55+.45*Math.random(),h[C]=(p.size??t)*(.7+.6*Math.random())}s.points.visible=!0},clear:()=>{l.fill(0),s.size.fill(0),f=0;for(let v=0;v<e;v++)s.col[v*4+3]=0;s.commit(),s.points.visible=!1},update:v=>{if(f===0)return;const m=Math.exp(-.7*v),p=Math.min(v,.05),M=.9*Math.sqrt(p),{pos:b,col:y,size:R}=s;for(let C=0;C<e;C++){if(l[C]<=0)continue;const L=l[C]=l[C]-v,A=C*3;if(L<=0){y[C*4+3]=0,R[C]=0,f--;continue}let S=r[A]+o[A]*p,x=r[A+1]+o[A+1]*p,P=r[A+2]+o[A+2]*p;a[C*4+3]>0&&(S+=(a[C*4]-b[A])*2.2*p,x+=(a[C*4+1]-b[A+1])*2.2*p,P+=(a[C*4+2]-b[A+2])*2.2*p),S=(S+g()*M*.25)*m,x=(x+g()*M*.25)*m,P=(P+g()*M*.25)*m,r[A]=S,r[A+1]=x,r[A+2]=P,b[A]=b[A]+S*p,b[A+1]=b[A+1]+x*p,b[A+2]=b[A+2]+P*p;const O=c[C]-L;y[C*4+3]=u[C]*Math.min(1,O/.18)*Math.min(1,L/(.4*c[C])),R[C]=h[C]}s.commit(),f<=0&&(f=0,s.points.visible=!1)},dispose:()=>i.dispose()}}function ri(n,e={}){const t=new Sd(e.keyColor??14677247,e.key??2.2);t.position.set(6,9,7);const i=new Sd(e.rimColor??16751226,e.rim??1.3);i.position.set(-7,3,-8);const s=new ap(e.ambientColor??7321304,1707540,e.ambient??.7);return n.add(t,i,s),{key:t,rim:i,hemi:s}}class hs{items=[];add(e){return this.items.push(e),e}update(e,t){for(const i of this.items)i.update?.(e,t)}dispose(e){for(const t of this.items)t.dispose();this.items.length=0,e&&jy(e)}}class _n{constructor(e=0,t=4){this.goal=e,this.rate=t,this.value=e}value;step(e){return this.value+=(this.goal-this.value)*(1-Math.exp(-this.rate*e)),this.value}}const ji=0,js=1,xo=2,Mo=3,Ra=4,Dr=.5,sx=36,uc=6.2,Pa=new he(1,1,1),rx=new he(1.18,1.1,1.02),Vd=new he(.62,.46,1.1),ox=new he(.5,.78,1.3),ax=new he(.38,.38,.42),Ir=new he,hc=new T;class lx{group=new rt;max;accel=!1;brakesLost=!1;alive=0;damaged=0;paused=0;lost=0;onDivide=null;onApoptosis=null;swarm;actors=[];rng;st;dmg;fate;crowd;x;y;z;t;size;constructor(e,t=7){this.max=e,this.rng=new It(t),this.swarm=si("healthy",e,{radius:Dr,seed:t,nuclei:!0}),this.group.add(this.swarm.group);for(let i=0;i<2;i++){const s=fn({kind:"healthy",radius:Dr,seed:40+i,detail:1});s.group.visible=!1,this.group.add(s.group),this.actors.push({cell:s,slot:-1})}this.st=new Uint8Array(e),this.dmg=new Uint8Array(e),this.fate=new Uint8Array(e),this.crowd=new Uint8Array(e),this.x=new Float32Array(e),this.y=new Float32Array(e),this.z=new Float32Array(e),this.t=new Float32Array(e),this.size=new Float32Array(e),this.reset()}reset(){this.st.fill(ji),this.dmg.fill(0),this.lost=0;for(const e of this.actors)e.slot=-1,e.cell.group.visible=!1;for(let e=0;e<12;e++){const t=e*2.39996,i=.62*Math.sqrt(e+.5);this.st[e]=js,this.x[e]=Math.cos(t)*i,this.z[e]=Math.sin(t)*i,this.y[e]=0,this.size[e]=.9,this.t[e]=0}this.recount()}damage(e){let t=0;for(let i=0;i<this.max;i++){const s=this.st[i];(s===js||s===xo)&&!this.dmg[i]&&this.rng.chance(e)&&(this.dmg[i]=1,t++)}if(t===0)for(let i=0;i<this.max&&t===0;i++)(this.st[i]===js||this.st[i]===xo)&&!this.dmg[i]&&(this.dmg[i]=1,t++);return t}pausedPoint(e){for(let t=0;t<this.max;t++)if(this.st[t]===Mo)return this.group.localToWorld(e.set(this.x[t],this.y[t]+Dr,this.z[t])),!0;return!1}recount(){let e=0,t=0,i=0;for(let s=0;s<this.max;s++){const r=this.st[s];r===ji||r===Ra||(e++,this.dmg[s]&&t++,r===Mo&&i++)}this.alive=e,this.damaged=t,this.paused=i}freeSlot(){for(let e=0;e<this.max;e++)if(this.st[e]===ji)return e;return-1}pause(e,t){this.st[e]=Mo,this.t[e]=this.rng.range(1.6,2.8),this.fate[e]=this.rng.chance(t)?1:0}die(e){this.st[e]=Ra,this.t[e]=0,this.lost++;const t=this.actors.find(i=>i.slot<0);t&&(t.slot=e,t.cell.state.apoptosis=0,t.cell.group.visible=!0),this.onApoptosis?.()}update(e,t){const{st:i,dmg:s,x:r,y:o,z:a,t:l,size:c,rng:u,max:h}=this,d=this.accel&&this.brakesLost;this.recount();const f=this.alive;for(let m=0;m<h;m++){const p=i[m];if(p!==ji){if(p===Ra){if(l[m]=l[m]+e/1.8,l[m]>=1){i[m]=ji,s[m]=0;for(const M of this.actors)M.slot===m&&(M.slot=-1,M.cell.group.visible=!1)}continue}if(!s[m]&&u.chance(.02*e)&&(s[m]=1),p===Mo){l[m]=l[m]-e,l[m]<=0&&(this.fate[m]?this.die(m):(s[m]=0,i[m]=js,c[m]=.9));continue}if(s[m]&&!this.brakesLost){this.pause(m,.4);continue}if(p===js){if(c[m]=ht(c[m],.9,lt(e*2)),(this.accel||f<sx&&this.crowd[m]<5)&&u.chance((this.accel?.8:.45)*e)){if(this.accel&&!this.brakesLost){const b=f>44?.85:f<26?.3:.6;if(u.chance(b)){this.pause(m,.8);continue}}i[m]=xo,l[m]=0}}else if(l[m]=l[m]+e/(this.accel?2:2.8),c[m]=.9+.32*lt(l[m]),l[m]>=1){const M=this.freeSlot();if(i[m]=js,c[m]=.8,M>=0){const b=u.range(0,Math.PI*2),y=Dr*.45;i[M]=js,c[M]=.8,l[M]=0,s[M]=s[m],r[M]=r[m]+Math.cos(b)*y,a[M]=a[m]+Math.sin(b)*y,o[M]=o[m]+(d?u.range(0,.3):0),r[m]=r[m]-Math.cos(b)*y,a[m]=a[m]-Math.sin(b)*y,u.chance(.08)&&(s[M]=1),this.onDivide?.()}}}}const g=Math.min(1,e*16);this.crowd.fill(0);for(let m=0;m<h;m++){if(i[m]===ji)continue;const p=c[m]*Dr;for(let M=m+1;M<h;M++){if(i[M]===ji)continue;const b=r[M]-r[m],y=o[M]-o[m],R=a[M]-a[m];if(b>2||b<-2||R>2||R<-2)continue;const C=b*b+y*y+R*R,L=(p+c[M]*Dr)*1.02;if(C<1.7&&(this.crowd[m]<250&&this.crowd[m]++,this.crowd[M]<250&&this.crowd[M]++),C>=L*L)continue;const A=Math.sqrt(C)||.001,S=(L-A)*.5*g/A;if(r[m]=r[m]-b*S,a[m]=a[m]-R*S,r[M]=r[M]+b*S,a[M]=a[M]+R*S,d){const x=(y>=0?1:-1)*(L-A)*.25*g;o[M]=o[M]+x,o[m]=o[m]-x}}}for(let m=0;m<h;m++){if(i[m]===ji)continue;const p=1-.045*e;r[m]=r[m]*p,a[m]=a[m]*p;const M=Math.hypot(r[m],a[m]);M>uc&&(r[m]=r[m]*uc/M,a[m]=a[m]*uc/M),o[m]=d?Math.max(0,o[m]-.25*e):o[m]*Math.exp(-5*e)}const v=this.swarm;for(let m=0;m<h;m++){const p=i[m];if(p===ji){v.setTint(m,Pa,0);continue}hc.set(r[m],o[m],a[m]);const M=this.actors.some(y=>y.slot===m);if(p===Ra){const y=lt(l[m]);v.setTransform(m,hc,c[m]*(1-.45*y)),v.setTint(m,Ir.copy(s[m]?Vd:Pa).lerp(ax,lt(y*2)),M?0:1-y);continue}const b=p===xo?1+.03*Math.sin(t*7+m):1;v.setTransform(m,hc,c[m]*b),p===Mo?Ir.copy(ox).multiplyScalar(.85+.15*Math.sin(t*5+m)):s[m]?Ir.copy(Vd):p===xo?Ir.copy(Pa).lerp(rx,lt(l[m])):Ir.copy(Pa),v.setTint(m,Ir,1)}v.commit();for(const m of this.actors){if(m.slot<0)continue;const p=m.slot;m.cell.group.position.set(r[p],o[p],a[p]),m.cell.state.apoptosis=lt(l[p]),m.cell.update(e,t)}this.recount()}dispose(){this.swarm.dispose();for(const e of this.actors)e.cell.dispose();this.group.removeFromParent()}}const dc=new zi,cx=new T;function Qi(n,e=0){const t=new Qt;return t.raycast=(i,s)=>{t.getWorldPosition(dc.center),dc.radius=n*t.getWorldScale(cx).x;const r=i.ray.intersectSphere(dc,new T);if(!r)return;const o=i.ray.origin.distanceTo(r);o<i.near||o>i.far||s.push({distance:Math.max(0,o-e),point:r,object:t})},t}function Rs(n,e){const t=new Is({map:or(),color:n,transparent:!0,opacity:0,blending:cn,depthWrite:!1,depthTest:!1}),i=new rr(t);return i.scale.setScalar(e),i.raycast=()=>{},i.visible=!1,{sprite:i,set:s=>{t.opacity=.55*s,i.visible=s>.01}}}const La=new he,Da=new he;function ux(n,e,t=new he){return La.set(n),Da.set(e),t.setRGB(Da.r/Math.max(.02,La.r),Da.g/Math.max(.02,La.g),Da.b/Math.max(.02,La.b))}function hx(n,e){return e.set(n.clientX/window.innerWidth*2-1,-(n.clientY/window.innerHeight)*2+1)}const Vr=new Et,Ps=new T,Ts=new un,Ji=new T,Cu=new Vn,wo=new he,ll=()=>{},Gd=new he(Jn.healthy),dx=new he(Jn.cancer),Hd=new he(16767436),fx=new he(16736154),Wd=new he(16751236),px=new he(16726618),fc=new he(5917340),mx=new he(3808348);class gx{constructor(e,t=3){this.radius=e;const i=new It(t);this.nucMat=qt({color:fc,rim:11577560,rimStrength:.4,inner:fc,innerStrength:.12,wobble:.02,wobbleScale:3,wobbleSpeed:.12,detail:.7,roughness:.6,clearcoat:.15,opacity:.88,transparent:!0,depthWrite:!1,seed:t+3}),this.nucleus=new dt(new Tn(1,40,28),this.nucMat),this.nucleus.renderOrder=1;const s=qt({color:2761048,rimStrength:.2,innerStrength:.05,roughness:.7});this.nucleoli=new ln(new Tn(1,12,8),s,4),this.nucleoli.raycast=ll;for(let a=0;a<4;a++)this.spots.push(i.range(-.45,.45),i.range(-.35,.35),i.range(-.4,.4),i.range(.2,.28));const r=qt({color:14251850,rim:16760976,rimStrength:.35,innerStrength:.1,roughness:.55}),o=new ln(new ks(.042,.13,3,8),r,7);o.raycast=ll;for(let a=0;a<7;a++){const l=i.range(0,Rt),c=i.range(-.55,.55),u=Math.sqrt(1-c*c)*i.range(.72,.84);Ps.set(Math.cos(l)*u,c*.8,Math.sin(l)*u),Ts.setFromEuler(Cu.set(i.range(0,Rt),i.range(0,Rt),0)),o.setMatrixAt(a,Vr.compose(Ps,Ts,Ji.setScalar(i.range(.9,1.3))))}this.skin=qt({color:Gd,rim:Hd,rimStrength:.55,rimPower:2.4,inner:Wd,innerStrength:.14,wobble:.035,wobbleScale:1.6,wobbleSpeed:.2,detail:.25,roughness:.36,clearcoat:.5,opacity:.52,transparent:!0,depthWrite:!1,seed:t}),this.membrane=new dt(new Tn(1,56,40),this.skin),this.membrane.renderOrder=2,this.membrane.add(o),this.group.add(this.nucleus,this.nucleoli,this.membrane),this.set(0)}group=new rt;membrane;nucleus;hiCell=0;hiNucleus=0;k=0;shown=-1;hc=0;hn=0;skin;nucMat;nucleoli;spots=[];get value(){return this.k}set(e){this.k=lt(e)}update(e,t){this.shown=this.shown<0?this.k:Sn(this.shown,this.k,6,e),this.hc=Sn(this.hc,this.hiCell,12,e),this.hn=Sn(this.hn,this.hiNucleus,12,e);const i=gt(this.shown),s=this.radius,r=this.skin.organic,o=this.nucMat.organic;this.membrane.scale.set(s*ht(1,1.24,i),s*ht(1,1.02,i),s*ht(1,1.12,i)),this.skin.color.copy(Gd).lerp(dx,i),this.skin.opacity=ht(.52,.6,i),r.uRim.value.copy(Hd).lerp(fx,i),r.uInner.value.copy(Wd).lerp(px,i),r.uRimStrength.value=ht(.55,.75,i)+this.hc*.8,r.uInnerStrength.value=ht(.14,.3,i)+this.hc*.15,r.uWobble.value=ht(.035,.12,i),r.uWobbleScale.value=ht(1.6,1.05,i),r.uDetail.value=ht(.25,.45,i);const a=s*ht(.35,.6,i);this.nucleus.scale.set(a*ht(1,1.2,i),a*ht(1,.86,i),a),this.nucleus.rotation.y=t*.03,this.nucMat.color.copy(fc).lerp(mx,i),o.uWobble.value=ht(.02,.16,i),o.uWobbleScale.value=ht(3,1.9,i),o.uRimStrength.value=.4+this.hn*.9,o.uInnerStrength.value=ht(.12,.22,i)+this.hn*.25;for(let l=0;l<4;l++){const c=l*4,u=l===0?1:gt(lt(i*3-(l-1)*.8));Ps.set(this.spots[c]*a*(l===0?.3:1),this.spots[c+1]*a,this.spots[c+2]*a),this.nucleoli.setMatrixAt(l,Vr.compose(Ps,Ts.identity(),Ji.setScalar(a*this.spots[c+3]*ht(.85,1.25,i)*u)))}this.nucleoli.instanceMatrix.needsUpdate=!0}}class vx{group=new rt;total;found=0;mistakes=0;bodies;nuclei;rings;pos=[];abnormal=[];flag=[];flagAge=[];size=[];baseColor=[];hintIndex=-1;hintTime=0;constructor(e,t=11){const i=new It(t),s=1.95,r=7.6;for(let h=-6;h<=6;h++)for(let d=-6;d<=6;d++){const f=(d+(h&1)*.5)*s,g=h*s*.866;Math.hypot(f,g)>r||this.pos.push(new T(f+i.range(-.16,.16),i.range(-.08,.08),g+i.range(-.16,.16)))}const o=this.pos.length,a=[];for(let h=0;h<4e3&&a.length<e;h++){const d=i.int(0,o-1),f=this.pos[d];Math.hypot(f.x,f.z)>r-1.2||a.some(g=>this.pos[g].distanceTo(f)<s*1.6)||a.push(d)}this.total=a.length;const l=qt({color:Jn.healthy,rim:16767436,rimStrength:.55,rimPower:2.4,inner:16751236,innerStrength:.07,wobble:.04,wobbleScale:1.5,wobbleSpeed:.2,detail:.3,roughness:.36,clearcoat:.5,opacity:.44,transparent:!0,depthWrite:!1,seed:t});this.bodies=new ln(new Tn(1,28,20),l,o),this.bodies.renderOrder=2;const c=qt({color:16777215,rim:8419520,rimStrength:.16,inner:0,innerStrength:0,wobble:.05,wobbleScale:2.6,wobbleSpeed:.1,detail:.6,roughness:.6,clearcoat:.15,seed:t+1});this.nuclei=new ln(new Tn(1,18,12),c,o),this.nuclei.raycast=ll;const u=new ki(1,.035,8,48);u.rotateX(Math.PI/2),this.rings=new ln(u,new on({color:16777215,transparent:!0,opacity:.95,depthTest:!1}),o),this.rings.raycast=ll,this.rings.renderOrder=5,this.rings.frustumCulled=!1;for(let h=0;h<o;h++){const d=a.includes(h),f=this.pos[h];this.abnormal.push(d),this.flag.push(0),this.flagAge.push(0);const g=!d&&i.chance(.1),v=!d&&i.chance(.1),m=d?i.range(.98,1.08):g?i.range(.98,1.03):i.range(.86,.95);this.size.push(m),Ts.setFromEuler(Cu.set(0,i.range(0,Rt),0)),d?Ji.set(m*i.range(1.08,1.18),m*.86,m*i.range(.86,.96)):Ji.set(m*i.range(.97,1.03),m*.9,m*i.range(.97,1.03)),this.bodies.setMatrixAt(h,Vr.compose(f,Ts,Ji));const p=d?new he(.96,.8,.86):new he(1,1,1).multiplyScalar(i.range(.94,1.05));this.baseColor.push(p),this.bodies.setColorAt(h,p);const M=d?m*i.range(.5,.58):m*i.range(.31,.36);Ts.setFromEuler(Cu.set(i.range(0,Rt),i.range(0,Rt),0)),d?Ji.set(M*i.range(1.15,1.3),M*i.range(.74,.86),M):Ji.setScalar(M),Ps.copy(f),d&&(Ps.x+=i.range(-.1,.1),Ps.z+=i.range(-.1,.1)),this.nuclei.setMatrixAt(h,Vr.compose(Ps,Ts,Ji)),this.nuclei.setColorAt(h,wo.set(d?2232378:v?4141956:5522844)),this.rings.setMatrixAt(h,Vr.makeScale(0,0,0)),this.rings.setColorAt(h,wo.set(16777215))}this.group.add(this.nuclei,this.bodies,this.rings)}pick(e){const i=e.intersectObject(this.bodies,!1)[0]?.instanceId;if(i===void 0)return null;if(this.flag[i]===1)return"repeat";if(this.abnormal[i])this.flag[i]=1,this.flagAge[i]=0,this.found++,this.rings.setColorAt(i,wo.set(5826212)),this.hintIndex===i&&(this.hintIndex=-1);else{if(this.flag[i]===2)return"repeat";this.flag[i]=2,this.flagAge[i]=0,this.mistakes++,this.rings.setColorAt(i,wo.set(16738906))}return this.rings.instanceColor.needsUpdate=!0,this.abnormal[i]?"right":"wrong"}hint(e){const t=this.abnormal.findIndex((i,s)=>i&&this.flag[s]!==1);return t<0?!1:(this.clearHint(),this.hintIndex=t,this.hintTime=5,this.group.localToWorld(e.copy(this.pos[t])),!0)}clearHint(){this.hintIndex>=0&&(this.bodies.setColorAt(this.hintIndex,this.baseColor[this.hintIndex]),this.bodies.instanceColor.needsUpdate=!0),this.hintIndex=-1}update(e,t){let i=!1;for(let s=0;s<this.flag.length;s++){const r=this.flag[s];if(r===0)continue;const o=this.flagAge[s]=this.flagAge[s]+e;if(r===1&&o>.6)continue;let a=this.size[s]*1.22*(.6+.4*gt(lt(o/.35)));r===2&&(a*=1-gt(lt((o-1.1)/.5)),o>1.7&&(this.flag[s]=0,a=0)),this.rings.setMatrixAt(s,Vr.compose(this.pos[s],Ts.identity(),Ji.setScalar(a))),i=!0}i&&(this.rings.instanceMatrix.needsUpdate=!0),this.hintIndex>=0&&(this.hintTime-=e,this.hintTime<=0?this.clearHint():(this.bodies.setColorAt(this.hintIndex,wo.copy(this.baseColor[this.hintIndex]).multiplyScalar(1.25+.45*Math.sin(t*6))),this.bodies.instanceColor.needsUpdate=!0))}}const bs=new T,hn=(n,e,t)=>new T(n,e,t),xs=(n,e,t)=>{const i=new T(n,e,t);return()=>i};function _x(n){const e=[];return n.group.traverse(t=>{const i=t;if(!(!i.isInstancedMesh||t===n.membrane)){for(let s=t;s;s=s.parent)if(s===n.nucleus)return;e.push(i)}}),e[0]??null}const yx=n=>{const e=new rt,t=new hs,i=n.quality==="low",s=new It(101),r=(Se,Be)=>n.t("m1.ui.ofTotal",{n:Se,total:Be}),o=Se=>Kt(Se);ri(e,{key:2.3,rim:1.2,ambient:.75,rimColor:16755082});const a=t.add(us({top:1192512,bottom:263949,glow:2910834})),l=t.add(cs({count:i?140:300,radius:14,color:11065572,size:.08,seed:3}));e.add(a.group,l.group);const c=new rt;e.add(c);const u=t.add(ls({radius:9,count:i?60:130,color:9412788,seed:5}));u.group.position.y=-6.5,u.group.scale.set(1.3,.3,1.3),c.add(u.group);const h=fn({kind:"healthy",radius:1.05,seed:5,detail:2});c.add(h.group);const d=[],f=i?7:9.2;for(let Se=-6;Se<=6;Se++)for(let Be=-6;Be<=6;Be++){const wt=(Be+(Se&1)*.5)*2,De=Se*2*.866;Math.hypot(wt,De)>f||Math.hypot(wt,De)<1||d.push(hn(wt+s.range(-.12,.12),s.range(-.1,.1),De+s.range(-.12,.12)))}const g=si("healthy",d.length,{radius:.95,seed:2,nuclei:!0}),v=new un,m=hn(0,1,0);d.forEach((Se,Be)=>g.setTransform(Be,Se,s.range(.92,1.02),v.setFromAxisAngle(m,s.range(0,Rt)))),g.commit(),c.add(g.group);const p=g.mesh.material,M=p.organic?.uRimStrength.value??.55,b=Qi(.4,4),y=Rs(12169471,1.7);h.group.add(b,y.sprite);const R=new rt,C=Rs(16756864,.6),L=new Qt,A=_x(h);if(A){const Se=new Et,Be=new T,wt=new un,De=new T;let yt=!0;for(let _t=0;_t<A.count;_t++){if(A.getMatrixAt(_t,Se),Se.decompose(Be,wt,De),De.x<.01)continue;const Vt=Qi(.17,4);Vt.position.copy(Be),R.add(Vt),yt&&(L.position.copy(Be),yt=!1)}A.add(R,L)}else{L.position.set(.6,.1,.3);const Se=Qi(.22,4);Se.position.copy(L.position),R.add(Se),h.group.add(R,L)}L.add(C.sprite);const S=new T,x=new gx(1.05,9);x.group.visible=!1,c.add(x.group);const P=Qi(.68,4);x.group.add(P);const O=new rt;O.visible=!1,e.add(O);const V=new rt;V.rotation.z=Math.PI/2;const F=t.add(Us({radius:.6,length:13,seed:4}));V.add(F.group);const W=new Oi(10475775,14,16,1.6);W.position.set(0,3,4),O.add(V,W);const $=[0,1].map(Se=>{const Be=t.add(Eu({radius:.5,seed:21+Se,color:5226394,lobes:6}));return Be.group.visible=!1,O.add(Be.group),Be}),Z=new _n(0,3.2),k=Qi(.95,6),q=Rs(16738944,2.6);k.add(q.sprite),O.add(k);const U=(Se,Be)=>(F.group.updateWorldMatrix(!0,!1),F.group.localToWorld(F.pointAt(Se,Be)));let ee=0,ne=0,Ce=0,H=!1;const Q=[];let j=null;const ie=new T,pe=()=>{F.clearMarks();for(const Se of Q)F.mutate(Se,16735603)},we=Se=>{if(j||!H)return;ee++;const Be=.24+ee*.381966%1*.52,wt=ee===3||ee>3&&(ee-3)%4===0;let De=-1;Se?F.mutate(Be,16757575):De=F.breakAt(Be,"single"),j={f:Be,id:De,t:0,escape:wt,phase:0,end:0,shown:0},U(Be,ie),n.audio.sfx("dnaBreak"),n.camera.shake(.35),n.renderer.flash(16756848,.18),n.caption(Se?"m1.ui.capMismatch":"m1.ui.capDamage",6)},Le=new rt;Le.visible=!1,e.add(Le);const je=new lx(i?130:200,7),ze=i?80:95;Le.add(je.group);const _e=new dt(new ki(6.7,.03,8,96),new on({color:7321304,transparent:!0,opacity:.35}));_e.rotation.x=Math.PI/2,_e.position.y=-.5,_e.raycast=()=>{},Le.add(_e);const K=(Se,Be,wt)=>{const De=t.add(Us({radius:.3,length:3.4,seed:Be})),yt=new rt;yt.position.set(Se,2.9,-4.6),yt.rotation.z=Math.PI/2+(Se<1?.35:-.35),yt.add(De.group);const _t=Qi(1.5),Vt=Rs(wt,4);return yt.add(_t,Vt.sprite),Le.add(yt),{dna:De,pick:_t,halo:Vt}},ot=K(-1,31,8380584),it=K(3.4,32,9419007);let Pe=!1,Re=!1,qe=0,$e=0,I=!1,E=0,te=!1,oe=0,re=0,ce=0,Te=!1;je.onDivide=()=>{ce-oe>.5&&(oe=ce,n.audio.sfx("divide",{gain:.45}))},je.onApoptosis=()=>{ce-re>.7&&(re=ce,n.audio.sfx("apoptosis",{gain:.5}))};const be=()=>{je.accel=Pe,je.brakesLost=Re,je.reset(),E=0,te=!1,ot.dna.clearMarks(),Pe&&ot.dna.mutate(.5,16735603),it.dna.clearMarks(),Re&&it.dna.breakAt(.5,"double"),n.caption(Pe&&Re?"m1.ui.capBoth":Pe?"m1.ui.capAccelOnly":Re?"m1.ui.capBrakesOnly":"m1.ui.capNormal",12);const Se=Pe&&Re;Se!==Te&&(Te=Se,n.audio.music(Te?"tension":"explore"))},Ue=()=>(qe>=6?1:0)+($e>=6?1:0)+(I?1:0),st=new T,Me=new rt;Me.visible=!1,e.add(Me);const Ie=new vx(6,11);Me.add(Ie.group);let Fe=!1,Oe=!1;const Ee=new Ku,Ke=new Ve,de=new T,Qe=n.renderer.gl.domElement,Y=Se=>{if(!Me.visible||Se.button!==0||n.camera.dragged||n.camera.flying)return;Ee.setFromCamera(hx(Se,Ke),n.renderer.camera);const Be=Ie.pick(Ee);if(Be==="right"){if(n.audio.sfx("select"),n.toast("m1.ui.toastRight","good"),Ie.found>=Ie.total&&!Oe){Oe=!0;const wt=Ie.mistakes===0&&!Fe;n.toast(wt?"m1.ui.toastPerfect":"m1.ui.toastAll","good"),wt&&n.achieve("m1_spotter")}}else Be==="wrong"&&(n.audio.sfx("quizWrong",{gain:.6}),n.toast("m1.ui.toastWrong","warn"))};let Ne=!1;const se=Se=>{Se!==Ne&&(Ne=Se,Se?Qe.addEventListener("pointerup",Y):Qe.removeEventListener("pointerup",Y))},xe=()=>c.visible&&h.group.visible;n.inspect.add({id:"healthyCell",object:g.mesh,distance:4.2,enabled:()=>c.visible,highlight:Se=>{p.organic&&(p.organic.uRimStrength.value=M+.35*Se)}}),n.inspect.add({id:"membrane",object:h.membrane,distance:3,enabled:xe,anchor:()=>hn(.55,.7,.55),highlight:Se=>{h.state.highlight=Se}}),n.inspect.add({id:"nucleus",object:b,distance:1.9,enabled:xe,anchor:()=>bs.clone(),highlight:Se=>y.set(Se)}),n.inspect.add({id:"mitochondria",object:R,distance:1.3,enabled:xe,anchor:()=>L.getWorldPosition(new T),highlight:Se=>C.set(Se)}),n.inspect.add({id:"dna",object:F.group,distance:7.5,enabled:()=>O.visible&&H,anchor:()=>bs.clone()}),n.inspect.add({id:"mutatedGene",object:k,distance:3.4,enabled:()=>O.visible&&Ce>0,anchor:()=>k.position.clone(),highlight:Se=>q.set(Se)}),n.inspect.add({id:"oncogene",object:ot.pick,distance:4.5,enabled:()=>Le.visible,anchor:()=>ot.pick.getWorldPosition(new T),highlight:Se=>ot.halo.set(Se)}),n.inspect.add({id:"suppressor",object:it.pick,distance:4.5,enabled:()=>Le.visible,anchor:()=>it.pick.getWorldPosition(new T),highlight:Se=>it.halo.set(Se)});const fe=()=>c.visible&&x.group.visible&&x.value>=.6;n.inspect.add({id:"cancerCell",object:x.membrane,distance:3.6,evidence:"simplified",enabled:fe,anchor:()=>hn(.6,.7,.6),highlight:Se=>{x.hiCell=Se}}),n.inspect.add({id:"cancerNucleus",object:P,distance:2.3,evidence:"simplified",enabled:fe,anchor:()=>bs.clone(),highlight:Se=>{x.hiNucleus=Se}});const J=[],me=Se=>{c.visible=Se==="tissue",O.visible=Se==="dna",Le.visible=Se==="cycle",Me.visible=Se==="spot"},Je=()=>{for(const Se of J)Se.remove();J.length=0,n.controls([]),n.readouts([]),n.compare(null),n.caption(null),n.camera.free=!0,ft=!1};let ft=!1;const Xe=(Se,Be,wt,De=0)=>{ft=!0,n.camera.free=!1,n.camera.flyTo(Se,Be,wt,{arc:De})};let Ye=0,Mt=0;const St=[{id:"tissue",enter:()=>{me("tissue"),h.group.visible=!0,x.group.visible=!1,Xe(hn(0,5.4,3.4),bs,2.4,1.2),J.push(n.label("m1.ui.lblNucleus",xs(0,.42,0)),n.label("m1.ui.lblMito",()=>L.getWorldPosition(S)),n.label("m1.ui.lblMembrane",xs(-.85,.55,.3)))},progress:()=>n.inspect.count(["healthyCell","nucleus","mitochondria","membrane"])/4,exit:Je},{id:"dna",evidence:"simplified",enter:()=>{H=!1,Ye=1,Xe(hn(0,.2,1.25),bs,1.8),n.readouts([{label:"m1.ui.roDamage",value:()=>o(ee)},{label:"m1.ui.roRepaired",value:()=>o(ne),tone:()=>ne>0?"good":"neutral"},{label:"m1.ui.roMutations",value:()=>o(Ce),tone:()=>Ce>0?"bad":"neutral"}]);const Se=n.label("m1.ui.lblDamage",()=>ie,{tone:"warn"}),Be=n.label("m1.ui.lblRepair",()=>$[0].group.position,{tone:"good"}),wt=n.label("m1.ui.lblMutation",()=>k.position,{tone:"bad"});Se.setVisible(!1),Be.setVisible(!1),wt.setVisible(Ce>0),J.push(Se,Be,wt)},update:Se=>{Ye===1&&!n.camera.flying?(Ye=2,n.renderer.flash(13624575,.7),n.audio.sfx("dive"),me("dna"),n.camera.set(hn(-1.2,2.6,16),hn(-1.2,0,0)),Xe(hn(-1.2,1.5,10.4),hn(-1.2,0,0),1.6)):Ye===2&&!n.camera.flying&&(Ye=0,H=!0,n.controls([{kind:"button",id:"carcinogen",label:"m1.ui.btnCarcinogen",primary:!0,enabled:()=>!j,onPress:()=>we(!1)},{kind:"button",id:"copy",label:"m1.ui.btnCopyError",enabled:()=>!j,onPress:()=>we(!0)}])),F.group.rotation.y+=Se*.12;const[Be,wt,De]=J,yt=gt(Z.step(Se));if($.forEach((_t,Vt)=>{const Nt=Vt===0?1:-1;_t.group.visible=yt>.02,_t.group.position.set(ie.x+Nt*ht(2.6,.55,yt),ie.y+ht(5.5,.45*Nt,yt),ie.z+ht(1.5,.75,yt)),_t.group.scale.setScalar(.4+.6*yt)}),wt?.setVisible(yt>.3&&!!j),Be?.setVisible(!!j&&j.phase<3),!!j){if(j.t+=Se,j.phase===0&&j.t>.4&&(j.phase=1,Z.goal=j.escape?.5:1),j.phase===1&&j.t>1.9&&(j.escape?(j.id>=0&&F.repair(j.id,1),Q.push(j.f),pe(),Ce++,Ce===1&&k.position.copy(ie),De?.setVisible(!0),n.renderer.flash(16730714,.3),n.camera.shake(.5),n.audio.sfx("warning"),n.caption("m1.ui.capEscaped",9),Z.goal=0,j.phase=3,j.end=j.t+.7):(j.phase=2,n.audio.sfx("bind"))),j.phase===2){const _t=lt((j.t-1.9)/1.4);j.id>=0&&_t<1&&_t-j.shown>.05&&(j.shown=_t,F.repair(j.id,_t)),_t>=1&&(j.id>=0?F.repair(j.id,1):pe(),ne++,n.audio.sfx("release"),n.caption("m1.ui.capRepaired",7),Z.goal=0,j.phase=3,j.end=j.t+.7)}j.phase===3&&j.t>j.end&&(j=null)}},progress:()=>Ce>0?n.inspect.seen("mutatedGene")?1:.65:Math.min(.45,ee*.15),exit:()=>{Je(),Z.goal=0,Ye=0,O.visible||me("dna")}},{id:"cycle",evidence:"simplified",enter:()=>{me("cycle"),n.audio.sfx("whoosh"),Pe=!1,Re=!1,be(),n.camera.set(hn(0,13,15),hn(0,.4,0)),Xe(hn(0,8.2,10.4),hn(0,.6,-.4),1.8),n.controls([{kind:"choice",id:"accel",label:"m1.ui.ctlAccel",value:"normal",options:[{id:"normal",label:"m1.ui.optAccelNormal"},{id:"stuck",label:"m1.ui.optAccelStuck"}],onChange:Be=>{Pe=Be==="stuck",be()}},{kind:"choice",id:"brakes",label:"m1.ui.ctlBrakes",value:"on",options:[{id:"on",label:"m1.ui.optBrakesOn"},{id:"lost",label:"m1.ui.optBrakesLost"}],onChange:Be=>{Re=Be==="lost",be()}},{kind:"button",id:"damage",label:"m1.ui.btnDamage",primary:!0,onPress:()=>{je.damage(.35),n.audio.sfx("dnaBreak"),n.renderer.flash(16756848,.15),n.caption(Re?"m1.ui.capNoCheckpoint":"m1.ui.capCheckpoint",6)}},{kind:"button",id:"reset",label:"m1.ui.btnReset",onPress:()=>{je.reset(),E=0}}]),n.readouts([{label:"m1.ui.roCells",value:()=>o(je.alive)},{label:"m1.ui.roMutated",value:()=>o(je.damaged),tone:()=>je.damaged>3?"warn":"neutral"},{label:"m1.ui.roApoptosis",value:()=>o(je.lost)},{label:"m1.ui.roState",value:()=>n.t(Pe&&Re&&je.alive>50?"m1.ui.stRunaway":Pe&&!Re?"m1.ui.stStressed":"m1.ui.stControlled"),tone:()=>Pe&&Re&&je.alive>50?"bad":Pe&&!Re?"warn":"good"},{label:"m1.ui.roTried",value:()=>r(Ue(),3),tone:()=>Ue()>=3?"good":"neutral"}]);const Se=n.label("m1.ui.lblPaused",()=>st,{tone:"warn",evidence:"simplified"});Se.setVisible(!1),J.push(Se,n.label("m1.ui.lblOncogene",ot.pick,{tone:"neutral"}),n.label("m1.ui.lblSuppressor",it.pick,{tone:"neutral"}))},update:(Se,Be)=>{ce=Be,je.update(Se,Be),E+=Se,Pe&&!Re&&(qe+=Se),Re&&!Pe&&($e+=Se,!te&&E>2.5&&(te=!0,je.damage(.3),n.audio.sfx("dnaBreak",{gain:.6}))),Pe&&Re&&!I&&je.alive>=ze&&(I=!0,n.audio.sfx("warning")),J[0]?.setVisible(je.pausedPoint(st))},progress:()=>(Math.min(1,qe/6)+Math.min(1,$e/6)+(I?1:Pe&&Re?Math.min(.9,je.alive/ze):0))/3,exit:()=>{Je(),Te&&(Te=!1,n.audio.music("explore"))}},{id:"compare",evidence:"simplified",enter:()=>{me("tissue"),n.audio.sfx("whoosh"),h.group.visible=!1,x.group.visible=!0,x.set(0),Mt=0,n.camera.set(hn(0,10,9),bs),Xe(hn(.3,5.2,3.2),bs,1.8,.8),n.compare({before:"m1.ui.cmpBefore",after:"m1.ui.cmpAfter",value:0,onChange:Se=>{x.set(Se),Mt=Math.max(Mt,Se)}}),J.push(n.label("m1.ui.lblSmallNucleus",xs(0,.45,0),{tone:"good"}),n.label("m1.ui.lblRegular",xs(-.95,.5,.3),{tone:"good"}),n.label("m1.ui.lblBigNucleus",xs(0,.7,0),{tone:"bad"}),n.label("m1.ui.lblOutline",xs(-1.25,.5,.3),{tone:"bad"}),n.label("m1.ui.lblNoStop",xs(1.3,.2,.5),{tone:"bad"}),n.label("m1.ui.lblNoDeath",xs(.2,-.5,1.15),{tone:"bad"}))},update:()=>{const Se=x.value>=.6,Be=x.value<=.3;J.forEach((wt,De)=>wt.setVisible(De<2?Be:Se))},progress:()=>(Mt>=.95?.4:Mt*.3)+(n.inspect.seen("cancerCell")?.3:0)+(n.inspect.seen("cancerNucleus")?.3:0),exit:Je},{id:"spot",evidence:"simplified",enter:()=>{me("spot"),n.audio.sfx("scan"),n.camera.set(hn(-3.4,9,14),hn(-3.4,0,0)),Xe(hn(-3.4,19.5,8),hn(-3.4,0,-.4),2),se(!0),n.controls([{kind:"button",id:"hint",label:"m1.ui.btnHint",enabled:()=>Ie.found<Ie.total,onPress:()=>{Ie.hint(de)&&(Fe=!0,n.caption("m1.ui.capHint",6),n.audio.sfx("scan",{gain:.6}))}}]),n.readouts([{label:"m1.ui.roFound",value:()=>r(Ie.found,Ie.total),tone:()=>Ie.found>=Ie.total?"good":"neutral"},{label:"m1.ui.roMistakes",value:()=>o(Ie.mistakes),tone:()=>Ie.mistakes>0?"warn":"neutral"}])},update:(Se,Be)=>Ie.update(Se,Be),progress:()=>Ie.found/Math.max(1,Ie.total),exit:()=>{Je(),se(!1)}}];return n.audio.music("explore"),{group:e,steps:St,quiz:[{id:"q1",options:3,correct:1},{id:"q2",options:3,correct:0},{id:"q3",options:3,correct:2},{id:"q4",options:3,correct:1},{id:"q5",options:3,correct:2}],home:{pos:hn(0,10,9),look:bs.clone()},bounds:9,minDist:1.1,maxDist:26,look:{exposure:1.08,bloomStrength:.6,bloomThreshold:.74,bloomRadius:.7,vignette:.55},background:new he(329742),fog:new yi(463386,.026),update:(Se,Be)=>{t.update(Se,Be),l.follow(n.camera.target),ft&&!n.camera.flying&&(ft=!1,n.camera.free=!0),c.visible&&(h.group.visible&&h.update(Se,Be),x.group.visible&&x.update(Se,Be))},dispose:()=>{se(!1),h.dispose(),g.dispose(),je.dispose(),t.dispose(e)}}},Ia=new T,bx=new T(1,0,0),Tt=(n,e,t)=>new T(n,e,t),di=n=>()=>n,$s=4,xx=[new he(3942960),new he(5380656),new he(10234450)],Mx=[new he(2379992),new he(10111156),new he(16729650)],wx=new he(4207674),Sx=new he(6054764),Tx=(n,e,t)=>e<.5?t.copy(n[0]).lerp(n[1],e*2):t.copy(n[1]).lerp(n[2],(e-.5)*2),Ex=n=>{const e=new rt,t=new hs,i=n.quality==="low",s=new It(2024),r=ve=>n.t("m2.ui.pct",{n:Math.round(ve*100)});ri(e,{key:2.2,rim:1.5,ambient:.65,keyColor:16770784,rimColor:16738938,ambientColor:8035016});const o=t.add(us({top:2757668,bottom:329228,glow:6955064})),a=t.add(cs({count:i?160:340,radius:16,color:14727360,size:.08,seed:8}));e.add(o.group,a.group);const l=new Oi(16734826,10,14,1.8);l.position.set(-2,5,6),e.add(l);const c=new xi([Tt(9.6,-12,-3.5),Tt(8.7,-6,-1.8),Tt(8.3,-.5,-.6),Tt(8.9,5,-1.6),Tt(7.2,9.5,-4.2),Tt(3.4,12,-7)],!1,"catmullrom",.5),u=t.add(bl({curve:c,radius:.9,cells:i?50:90,seed:3,exterior:!0}));u.setFlow(2.4),e.add(u.group);const h=Tt(0,0,0),d=Tt(0,0,0),f=Tt(0,0,0);u.at(.45,h),u.at(.47,d),d.addScaledVector(d.clone().negate().normalize(),.85),u.at(.3,f),f.addScaledVector(f.clone().negate().normalize(),.85);const g=d.clone().normalize().multiplyScalar($s*.9),v=f.clone().normalize().multiplyScalar($s*.9),m=[t.add(kd({from:d,toward:g,branches:5,radius:.11,chaotic:!0,seed:4})),t.add(kd({from:f,toward:v,branches:4,radius:.1,chaotic:!0,seed:9}))],p=new rt,M=d.clone().lerp(g,.5),b=d.clone().lerp(g,.75).add(Tt(0,.9,0)),y=Qi(.9),R=Rs(16747120,3);y.position.copy(M),R.sprite.position.copy(M);for(const ve of m)ve.setGrowth(0),p.add(ve.group);p.add(y,R.sprite),e.add(p);const C=.43,L=.9,A=Tt(0,0,0),S=Tt(0,0,0),x=Tt(0,0,0);u.at(C,A),u.at(L,S),x.copy(S).add(Tt(-.7,-1.9,1.1));const P=A.clone().normalize().multiplyScalar($s*.98),O=A.clone().addScaledVector(P.clone().sub(A).normalize(),.9),V=i?230:420,F=i?60:110,W=12,$=i?.54:.44,Z=i?.84:.68,k=si("cancer",V+F+W,{radius:$,seed:6});e.add(k.group);const q=V+F+W,U=[],ee=new Float32Array(q),ne=new Float32Array(q),Ce=new Float32Array(q),H=new Uint8Array(q),Q=new T,j=new T,ie=ve=>$s*(1+.1*Math.sin(3.1*ve.x+1)*Math.cos(2.7*ve.y)+.08*Math.sin(4.3*ve.z+2.2*ve.x)),pe=[Tt(-.72,-.62,.3),Tt(.5,.7,.5),Tt(-.15,.85,-.5),Tt(.42,-.75,.5)].map(ve=>ve.normalize()),we=[Tt(-.32,-.7,.64).normalize().multiplyScalar(4.25),Tt(-.28,.74,.62).normalize().multiplyScalar(4.5)],Le=new T,je=(ve,He,pt)=>{for(const bt of we)if(bt.distanceToSquared(ve)<1.1)return!1;for(const bt of pe)if(Le.copy(bt).multiplyScalar(5.05).distanceToSquared(ve)<.8)return!1;for(let bt=0;bt<He;bt++)if(U[bt].distanceToSquared(ve)<pt*pt)return!1;return!0};for(let ve=0,He=0;ve<V&&He<9e4;He++){if(Q.set(s.range(-1,1),s.range(-1,1),s.range(-1,1)),Q.lengthSq()>1||Q.lengthSq()<.001)continue;Q.normalize();const pt=ie(Q),bt=pt*Math.cbrt(s.next());if(bt<1.15||(j.copy(Q).multiplyScalar(bt),!je(j,ve,Z)))continue;U.push(j.clone());const zt=bt/pt;ee[ve]=gt(lt((zt-.38)/.5)),H[ve]=zt<.4&&s.chance(.75)?1:0,Ce[ve]=H[ve]?s.range(.7,.85):s.range(.9,1.1),ve++}const ze=U.length,_e=[];for(let ve=0;_e.length<F&&ve<4e4;ve++)Q.set(s.range(-1,1),s.range(-1,1),s.range(-1,1)),!(Q.lengthSq()>1||Q.lengthSq()<.001)&&(Q.normalize(),!(Q.x<-.1||!s.chance(.25+.75*Q.x))&&(j.copy(Q).multiplyScalar(ie(Q)*s.range(1.02,1.24)),!(!je(j,U.length,Z)||_e.some(He=>He.distanceToSquared(j)<Z*Z))&&_e.push(j.clone())));_e.sort((ve,He)=>ve.distanceToSquared(g)-He.distanceToSquared(g));const K=U.length;for(const ve of _e)ee[U.length]=.95,Ce[U.length]=s.range(.9,1.08),U.push(ve);const ot=U.length;for(let ve=0;ve<W;ve++){const He=s.range(0,Rt),pt=s.range(-1,1),bt=ve===0?0:s.range(.45,1),zt=Math.sqrt(1-pt*pt);ee[U.length]=1,Ce[U.length]=s.range(.85,1.05),U.push(x.clone().add(Tt(Math.cos(He)*zt*bt,pt*bt,Math.sin(He)*zt*bt)))}const it=m.flatMap(ve=>ve.tips);for(let ve=0;ve<ot;ve++){let He=1/0;for(const pt of it)He=Math.min(He,pt.distanceToSquared(U[ve]));ne[ve]=Math.exp(-Math.sqrt(He)/1.5)}const Pe=new dt(new En(1.3,5),qt({color:3812400,rim:9069672,rimStrength:.35,inner:2759712,innerStrength:.2,wobble:.16,wobbleScale:1.6,wobbleSpeed:.08,detail:.8,roughness:.85,clearcoat:.05,seed:12})),Re=Pe.material,qe=k.mesh.material,$e={rim:(qe.organic?.uRimStrength.value??.75)*.7,inner:(qe.organic?.uInnerStrength.value??.32)*.28},I=Rs(11187400,4.2);e.add(Pe,I.sprite);let E=!1,te=0,oe=!0,re=0,ce=0,Te=0;const be=new _n(0,.7);let Ue=-1;const st=new he,Me=new he,Ie=ve=>lt(ee[ve]+.7*be.value*ne[ve]),Fe=()=>{oe=!1,Ue=be.value;const ve=ht($s*1.5,-.25,te),He=be.value*_e.length;let pt=0,bt=0;for(let zt=0;zt<U.length;zt++){const Bi=U[zt];let lo=1;zt>=ot?lo=gt(lt(re-(zt-ot))):zt>=K&&(lo=gt(lt(He-(zt-K))));const Lp=lo>.01&&(zt>=ot||Bi.z<=ve),Zu=Ie(zt);zt<ot&&lo>.5&&!H[zt]&&(bt++,Zu<.35&&pt++),H[zt]?st.copy(E?Sx:wx):Tx(E?Mx:xx,Zu,st),k.setTransform(zt,Bi,Ce[zt]*lo),k.setTint(zt,ux(Jn.cancer,st,Me),Lp?1:0)}k.commit(),ce=bt>0?pt/bt:0,Te=bt,Re.color.set(E?5659750:3812400),qe.organic&&(qe.organic.uRimStrength.value=$e.rim*(E?.35:1),qe.organic.uInnerStrength.value=$e.inner*(E?.6:1))},Oe=22,Ee=i?80:150,Ke=si("healthy",Ee+Oe,{radius:.5,seed:4}),de=c.getSpacedPoints(40);let Qe=null;for(let ve=0,He=0;ve<Ee&&He<2e4;He++){if(Q.set(s.range(-1,1),s.range(-1,1),s.range(-1,1)),Q.lengthSq()>1||Q.lengthSq()<.001||(j.copy(Q.normalize()).multiplyScalar(s.range(6,10)),j.z>2.5&&Math.abs(j.x)<7&&Math.abs(j.y)<5.5)||j.x<-3&&j.z>-1||j.x>4.5&&j.x<8&&Math.abs(j.y)<4||de.some(bt=>bt.distanceToSquared(j)<3.2)||j.distanceToSquared(x)<36)continue;Ke.setTransform(ve,j,s.range(.85,1.1));const pt=s.range(.42,.62);Ke.setTint(ve,st.setRGB(pt,pt,pt)),!Qe&&j.y<-4&&j.z>0&&(Qe=j.clone()),ve++}for(let ve=0;ve<Oe;ve++){const He=s.range(0,Rt),pt=s.range(-1,.7),bt=Math.sqrt(1-pt*pt),zt=s.range(1.5,2.6);if(j.copy(x).add(Tt(Math.cos(He)*bt*zt,pt*zt,-Math.abs(Math.sin(He))*bt*zt)),de.some(Bi=>Bi.distanceToSquared(j)<1.6)){Ke.setTransform(Ee+ve,j,0);continue}Ke.setTransform(Ee+ve,j,s.range(.9,1.1)),Ke.setTint(Ee+ve,st.setRGB(.7,.7,.7))}Ke.commit(),e.add(Ke.group);const Y=new rt,Ne=t.add(ls({radius:9.5,count:i?80:150,color:7833244,seed:7})),se=Tt(3.1,-4.7,3.6),xe=Qi(1.1),fe=Rs(12110048,3.4);xe.position.copy(se),fe.sprite.position.copy(se),Y.add(Ne.group,xe,fe.sprite),e.add(Y);const J=new dt(new Tn($s*1.2,28,18,Math.PI-.55,1.1,Math.PI/2-.55,1.1),qt({color:14205600,rim:16773328,rimStrength:.5,innerStrength:.05,opacity:.16,transparent:!0,depthWrite:!1,side:gn,wobble:.05,wobbleScale:1.2,roughness:.6}));J.raycast=()=>{},J.renderOrder=3,J.visible=!1,e.add(J);const me=P.clone().normalize().multiplyScalar($s*1.2),Je=i?0:1,ft=[],Xe=(ve,He,pt,bt,zt)=>{const Bi=fn({kind:He,radius:pt,seed:bt,detail:Je});return Bi.group.position.copy(zt),ve.add(Bi.group),ft.push(Bi),Bi},Ye=new rt,Mt=new rt,St=new rt,Se=new rt;e.add(Ye,Mt,St,Se);const Be=pe.map((ve,He)=>{const pt=Xe(Ye,"fibroblast",.8,50+He,ve.clone().multiplyScalar(5.05)),bt=Tt(.3,1,.2).cross(ve).normalize();return pt.group.quaternion.setFromUnitVectors(bx,bt),pt}),wt=we.map((ve,He)=>Xe(Se,"macrophage",.6,60+He,ve)),De=[Tt(-.9,.32,.3),Tt(-.72,.62,.3),Tt(-.82,-.2,.52),Tt(-.5,.8,-.3)].map(ve=>ve.normalize()),yt=De.map((ve,He)=>Tt(.2+He*.3,1,-.4+He*.2).cross(ve).normalize()),_t=De.map((ve,He)=>Xe(Mt,"tcell",.78,70+He,ve.clone().multiplyScalar(5.6))),Nt=[Tt(-.86,.46,.36),Tt(-.95,.02,.4)].map(ve=>ve.normalize()).map((ve,He)=>Xe(St,"treg",.78,80+He,ve.clone().multiplyScalar(5)));for(const ve of Nt)ve.state.markers=.5;const rn=t.add(lr({max:i?250:500,size:.09}));e.add(rn.group);let Xt=0,tn=!1;const ae=new T,B=new T;let _=0,w=0,N=0,z=0,X=!1,ge=!1;const Ae=()=>Math.min(1,_/3),We=ve=>{for(let He=0;He<ve;He++){let pt=s.int(0,Math.max(0,ze-1));for(let bt=0;bt<6&&(H[pt]||Ie(pt)>.45);bt++)pt=s.int(0,Math.max(0,ze-1));rn.emit(U[pt],1,{speed:.5,life:4.2,color:16765562,size:.11,attract:d})}},Ge=fn({kind:"cancer",radius:.44,seed:91,detail:Je});Ge.group.visible=!1,e.add(Ge.group);const at=Qi(1.5),ct=Rs(16738960,4.4);at.position.copy(x),ct.sprite.position.copy(x),e.add(at,ct.sprite);let et=0,At=0,Ot=0,Dt=0,jt=0,Ct=null;const vt=()=>{if(Ct)return;et++;const ve=Dt===0?et>=5||et===3&&s.chance(.4)||et===4&&s.chance(.6):s.chance(.15);Ct={phase:0,t:0,u:C,survive:ve,dieAt:C+s.range(.1,.36)},Ge.state.apoptosis=0,Ge.state.health=1,Ge.state.active=.6,Ge.group.position.copy(P),Ge.group.scale.setScalar(1),Ge.group.visible=!0,n.audio.sfx("release"),n.caption("m2.ui.capDetach",5),et===1&&le(Tt(3.2,4.5,21),Tt(3.6,4.4,-2),1.8)},Gn=ve=>{const He=Ct;if(!He)return;He.t+=ve;const pt=Ge.group;if(He.phase===0){const bt=lt(He.t/3.4);pt.position.lerpVectors(P,O,gt(bt)),pt.position.y+=Math.sin(bt*Math.PI*3)*.15,bt>=1&&(He.phase=1,He.t=0,n.caption("m2.ui.capIntra",5),n.audio.sfx("whoosh",{gain:.5}))}else if(He.phase===1){const bt=lt(He.t/1.5),zt=Math.sin(bt*Math.PI);pt.position.lerpVectors(O,A,gt(bt)),pt.scale.set(1-.45*zt,1+.35*zt,1-.45*zt),bt>=1&&(He.phase=2,He.t=0,At++,pt.scale.setScalar(1))}else if(He.phase===2)He.u+=ve*.085,u.at(He.u,pt.position),pt.rotation.z+=ve*1.5,!He.survive&&He.u>=He.dieAt?(He.phase=3,He.t=0,n.audio.sfx("apoptosis"),n.caption("m2.ui.capDied",6)):He.survive&&He.u>=L&&(He.phase=4,He.t=0,n.caption("m2.ui.capSeeded",8));else if(He.phase===3)He.u+=ve*.04,u.at(He.u,pt.position),Ge.state.apoptosis=lt(He.t/1.8),He.t>=1.9&&(Ot++,n.toast("m2.ui.toastDied","neutral"),pt.visible=!1,Ct=null);else{const bt=lt(He.t/2.2);pt.position.lerpVectors(S,x,gt(bt)),bt>=1&&(Dt++,jt=Math.max(jt,1),oe=!0,n.toast("m2.ui.toastSeeded","bad"),n.audio.sfx("warning"),pt.visible=!1,Ct=null)}};n.inspect.add({id:"rimCell",object:k.mesh,distance:3.6,enabled:()=>te<.3}),n.inspect.add({id:"fibroblast",object:Ye,distance:3.2,anchor:()=>Be[0].group.position.clone(),highlight:ve=>{for(const He of Be)He.state.highlight=ve}}),n.inspect.add({id:"matrix",object:Y,distance:4.5,anchor:()=>se.clone(),highlight:ve=>fe.set(ve)}),n.inspect.add({id:"core",object:Pe,distance:4.2,enabled:()=>te>=.7,anchor:()=>Ia.clone(),highlight:ve=>I.set(ve*.6),onInspect:()=>{n.achieve("m2_scout"),le(Tt(0,.9,5.8),Ia,1.1)}}),n.inspect.add({id:"vessel",object:u.group,distance:5,anchor:()=>h.clone()}),n.inspect.add({id:"sprout",object:p,distance:3.6,enabled:()=>w>.5,anchor:()=>M.clone(),highlight:ve=>R.set(ve)}),n.inspect.add({id:"tcell",object:Mt,distance:2.4,anchor:()=>_t[0].group.getWorldPosition(new T),highlight:ve=>{for(const He of _t)He.state.highlight=ve}}),n.inspect.add({id:"macrophage",object:Se,distance:3,anchor:()=>wt[0].group.position.clone(),highlight:ve=>{for(const He of wt)He.state.highlight=ve}}),n.inspect.add({id:"treg",object:St,distance:2.4,anchor:()=>Nt[0].group.position.clone(),highlight:ve=>{for(const He of Nt)He.state.highlight=ve}}),n.inspect.add({id:"metastasis",object:at,distance:4.5,evidence:"simplified",enabled:()=>Dt>0,anchor:()=>x.clone(),highlight:ve=>ct.set(ve),onInspect:()=>le(x.clone().add(Tt(.6,.8,5.4)),x,1.1)});const D=[],ye=()=>{for(const ve of D)ve.remove();D.length=0,n.controls([]),n.readouts([]),n.caption(null),n.camera.free=!0,G=!1};let G=!1;function le(ve,He,pt,bt=0){G=!0,n.camera.free=!1,n.camera.flyTo(ve,He,pt,{arc:bt})}const ke=()=>({kind:"choice",id:"view",label:"m2.ui.ctlView",value:E?"oxygen":"natural",options:[{id:"natural",label:"m2.ui.optNatural"},{id:"oxygen",label:"m2.ui.optOxygen"}],onChange:ve=>{E=ve==="oxygen",oe=!0,E&&(Gt=!0,n.audio.sfx("scan"),n.caption("m2.ui.capMap",7))}}),nt=ve=>n.t(ve>.6?"m2.ui.o2High":ve>.2?"m2.ui.o2Low":"m2.ui.o2None");let Gt=!1,ut=0,xt=!1;const Cn=Tt(.62,.5,.6).normalize(),nn=Cn.clone().multiplyScalar(ie(Cn)+.4),pn=Tt(-2.3,.4,0),ds=new T,$o=[{id:"mass",enter:()=>{le(Tt(1.5,3.2,16),Tt(-2.4,0,0),2.6,2),D.push(n.label("m2.ui.lblRim",di(nn)),n.label("m2.ui.lblFibro",()=>Be[0].group.position),n.label("m2.ui.lblMatrix",di(se))),Qe&&D.push(n.label("m2.ui.lblNormal",di(Qe)))},progress:()=>n.inspect.count(["rimCell","fibroblast","matrix"])/3,exit:ye},{id:"oxygen",evidence:"simplified",enter:()=>{le(Tt(-2.2,1.6,15),Tt(-2.2,0,0),1.8),n.controls([ke(),{kind:"slider",id:"cut",label:"m2.ui.ctlCut",min:0,max:100,step:1,value:Math.round(te*100),format:bt=>r(bt/100),onChange:bt=>{te=bt/100,ut=Math.max(ut,te),oe=!0,te>=.7&&!xt&&(xt=!0,n.caption("m2.ui.capCut",6),n.audio.sfx("select"))}}]),n.readouts([{label:"m2.ui.roRimO2",value:()=>nt(1),tone:()=>"good"},{label:"m2.ui.roCoreO2",value:()=>nt(.05+.3*be.value),tone:()=>"bad"}]);const ve=n.label("m2.ui.lblO2High",di(nn),{tone:"good"}),He=n.label("m2.ui.lblO2Low",di(pn),{tone:"warn"}),pt=n.label("m2.ui.lblCore",di(Ia),{tone:"bad"});D.push(ve,He,pt)},update:()=>{D[0]?.setVisible(E),D[1]?.setVisible(E&&te>=.45),D[2]?.setVisible(te>=.7)},progress:()=>(Gt?.25:0)+.35*Math.min(1,ut/.7)+(n.inspect.seen("core")?.4:0),exit:()=>{ye(),te=0,oe=!0}},{id:"angio",evidence:"simplified",enter:()=>{le(Tt(3,2.2,15.5),Tt(2.4,0,0),2,1),n.controls([{kind:"button",id:"vegf",label:"m2.ui.btnVegf",primary:!0,enabled:()=>_<3&&N<=0,onPress:()=>{_++,N=2.2,We(i?40:70),n.audio.sfx("pulse"),n.caption("m2.ui.capVegf",6)}},ke()]),n.readouts([{label:"m2.ui.roVessel",value:()=>r(w),tone:()=>w>.6?"warn":"neutral"},{label:"m2.ui.roTumour",value:()=>Kt(Te),tone:()=>be.value>.3?"bad":"neutral"},{label:"m2.ui.roOxygen",value:()=>r(ce),tone:()=>"neutral"}]);const ve=n.label("m2.ui.lblSprout",di(M),{tone:"bad"});ve.setVisible(w>.5);const He=n.label("m2.ui.lblVegf",di(b),{tone:"warn"});He.setVisible(!1),D.push(ve,n.label("m2.ui.lblVessel",di(h)),He)},update:ve=>{N>0&&(N-=ve);const He=Ae();if(w<He&&(z+=ve,z>.18&&(z=0,We(3)),N<1)){w=Math.min(He,w+ve*.1);for(const pt of m)pt.setGrowth(w);X||(X=!0,n.caption("m2.ui.capSprout",7),n.audio.sfx("bind"))}D[0]?.setVisible(w>.5),D[2]?.setVisible(w<He&&w<.5),be.value>.5&&!ge&&(ge=!0,n.caption("m2.ui.capArrived",8),n.audio.sfx("warning",{gain:.6}))},progress:()=>.7*w+(n.inspect.seen("sprout")?.3:0),exit:()=>{ye(),E&&(E=!1,oe=!0)}},{id:"immune",enter:()=>{tn=!0,le(Tt(-11,3.6,9.5),Tt(-5.6,1.2,1),2.2,-1.5),n.caption("m2.ui.capHeld",8),D.push(n.label("m2.ui.lblT",()=>_t[0].group.getWorldPosition(ds),{tone:"warn"}),n.label("m2.ui.lblTreg",()=>Nt[0].group.position),n.label("m2.ui.lblMacro",()=>wt[0].group.position))},progress:()=>n.inspect.count(["tcell","macrophage","treg"])/3,exit:()=>{ye(),tn=!1}},{id:"meta",evidence:"simplified",enter:()=>{J.visible=!0,n.audio.music("tension"),le(Tt(6,1.5,11),Tt(5.6,0,0),2,1),n.controls([{kind:"button",id:"launch",label:"m2.ui.btnLaunch",primary:!0,enabled:()=>!Ct,onPress:vt}]),n.readouts([{label:"m2.ui.roEntered",value:()=>Kt(At)},{label:"m2.ui.roDied",value:()=>Kt(Ot)},{label:"m2.ui.roSeeded",value:()=>Kt(Dt),tone:()=>Dt>0?"bad":"neutral"}]);const ve=n.label("m2.ui.lblTraveller",()=>Ge.group.position,{tone:"bad"});ve.setVisible(!1),D.push(ve,n.label("m2.ui.lblBasement",di(me)),n.label("m2.ui.lblSite",di(x),{evidence:"simplified"}))},update:(ve,He)=>{Gn(ve),D[0]?.setVisible(!!Ct),Ge.group.visible&&Ge.update(ve,He),Dt>0&&jt<W&&(jt=Math.min(W,jt+ve*.8)),Math.abs(jt-re)>.04&&(re=jt,oe=!0)},progress:()=>Dt>0?n.inspect.seen("metastasis")?1:.7:Math.min(.5,At*.12),exit:()=>{ye(),n.audio.music("explore")}}];return n.audio.music("explore"),Fe(),{group:e,steps:$o,quiz:[{id:"q1",options:3,correct:1},{id:"q2",options:3,correct:0},{id:"q3",options:3,correct:2},{id:"q4",options:3,correct:1},{id:"q5",options:3,correct:2}],home:{pos:Tt(0,4,21),look:Tt(0,.5,0)},bounds:13,minDist:1.2,maxDist:34,look:{exposure:1.05,bloomStrength:.7,bloomThreshold:.72,bloomRadius:.75,vignette:.6},background:new he(460042),fog:new yi(1050640,.017),update:(ve,He)=>{t.update(ve,He),a.follow(n.camera.target),G&&!n.camera.flying&&(G=!1,n.camera.free=!0),be.goal=lt((w-.55)/.45),be.step(ve),Math.abs(be.value-Ue)>.015&&(oe=!0),oe&&Fe();for(let pt=0;pt<_t.length;pt++){const bt=_t[pt],zt=Math.sin(He*.5+pt*2.1);ae.copy(De[pt]).applyAxisAngle(yt[pt],Math.sin(He*.33+pt*1.7)*.2),bt.group.position.copy(ae).multiplyScalar(5.6-.4*zt),bt.group.lookAt(Ia),bt.state.active=Sn(bt.state.active,zt>.3?.8:.1,3,ve)}if(tn&&(Xt+=ve,Xt>.45)){Xt=0;const pt=Nt[s.int(0,Nt.length-1)].group.position,bt=_t[s.int(0,1)].group.position;rn.emit(pt,3,{dir:B.copy(bt).sub(pt),speed:.9,spread:.3,life:1.8,color:16760944,size:.08})}for(const pt of ft)pt.update(ve,He);Pe.rotation.y=He*.01},dispose:()=>{for(const ve of ft)ve.dispose();Ge.dispose(),k.dispose(),Ke.dispose(),t.dispose(e)}}};class Rp{entries=[];add(e){const t={rims:[],k:0,shown:0},i=new Set;return e.traverse(s=>{const r=s.material;if(!r||Array.isArray(r)||!r.organic||i.has(r))return;i.add(r);const o=r.organic.uRimStrength;t.rims.push({u:o,base:o.value,last:o.value})}),this.entries.push(t),s=>{t.k=s}}apply(e){for(const t of this.entries){t.shown+=(t.k-t.shown)*(1-Math.exp(-14*e)),t.shown<.002&&t.k===0&&(t.shown=0);for(const i of t.rims)i.u.value!==i.last&&(i.base=i.u.value),i.last=i.u.value=i.base+t.shown*.9}}}function So(n,e,t){const i=e.x-n.x,s=e.y-n.y,r=e.z-n.z,o=Math.hypot(i,s,r);if(o<=t||o<1e-5)return n.copy(e),!0;const a=t/o;return n.x+=i*a,n.y+=s*a,n.z+=r*a,!1}class Ax{pts=[];lens=[];total=0;t=1;dur=1;done=null;get active(){return this.t<1}cancel(){this.t=1,this.done=null}start(e,t,i){this.pts=e.map(s=>s.clone()),this.lens=[0],this.total=0;for(let s=1;s<this.pts.length;s++)this.total+=this.pts[s].distanceTo(this.pts[s-1]),this.lens.push(this.total);this.t=0,this.dur=Math.max(.01,t),this.done=i??null}step(e,t){if(this.t>=1||this.pts.length===0)return!1;this.t=Math.min(1,this.t+e/this.dur);const i=gt(lt(this.t))*this.total;let s=1;for(;s<this.lens.length-1&&this.lens[s]<i;)s++;const r=this.lens[s-1]??0,o=this.lens[s]??0,a=o>r?(i-r)/(o-r):1;if(t.lerpVectors(this.pts[s-1],this.pts[s]??this.pts[s-1],lt(a)),this.t>=1){const l=this.done;this.done=null,l?.()}return!0}}function Cx(n,e){return e.set(n.clientX/window.innerWidth*2-1,-(n.clientY/window.innerHeight)*2+1)}function qd(n){const e=[];return n.traverse(t=>{const i=t.material;i&&!Array.isArray(i)&&i.color&&!e.includes(i)&&e.push(i)}),e}const pc=new zi,Rx=new T,mc=new T;function Px(n,e=0){const t=new Qt;return t.raycast=(i,s)=>{if(t.getWorldPosition(pc.center),pc.radius=n*t.getWorldScale(Rx).x,!i.ray.intersectSphere(pc,mc))return;const r=i.ray.origin.distanceTo(mc);r<i.near||r>i.far||s.push({distance:Math.max(0,r-e),point:mc.clone(),object:t})},t}const Ua=new he,Na=new he;function Xd(n,e,t=new he){return Ua.set(n),Na.set(e),t.setRGB(Na.r/Math.max(.02,Ua.r),Na.g/Math.max(.02,Ua.g),Na.b/Math.max(.02,Ua.b))}const jd=.9,Lx=7307232,To=13134552,gc=14730362,$d=10,Fa={pos:new T(0,4.6,11.5),look:new T(0,1,0)},Dx={pos:new T(.6,.5,9.5),look:new T(.4,0,0)},Yd=new T(0,1,0),Ix=n=>{const e=new rt,t=new hs,i=new Rp,s=n.quality==="low",r=new It(303),o=D=>`m3.ui.${D}`,a=D=>Kt(Math.round(D)),l=D=>n.t(o("valPercent"),{n:a(D*100)}),c=t.add(us({top:730422,bottom:198671,glow:1724520})),u=t.add(cs({count:s?140:300,radius:14,color:11066613}));e.add(c.group,u.group),ri(e,{key:2.3,rim:1.2,ambient:.75,rimColor:16747162});const h=new Oi(16738954,5,16);h.position.set(0,2.4,3.5),e.add(h);const d=new rt,f=new rt;f.visible=!1,e.add(d,f);const g=t.add(ls({radius:11,count:s?80:170,color:9348282,seed:3}));g.group.position.set(0,-1.5,-2),d.add(g.group);const v=t.add(lr({max:s?300:600,size:.09}));d.add(v.group);const m=[],p=[-4.6,-2.3,0,2.3,4.6];for(let D=0;D<2;D++)for(let ye=0;ye<5;ye++){const G=ye>=1&&ye<=3,le=t.add(fn({kind:G?"cancer":"healthy",radius:jd,seed:11+D*5+ye,detail:1})),ke=new T(p[ye]+r.range(-.12,.12),r.range(-.15,.15),D===0?-1.25:1.25);le.group.position.copy(ke),le.state.markers=.5,d.add(le.group),m.push({cell:le,tumour:G,pos:ke,alive:!0,dying:!1,mhc:!0,pdl1:new _n(0,2),markers:new _n(.5,3),stress:0,visited:!1,claimed:!1,grow:1,hover:0,scan:0})}const M=m.filter(D=>D.tumour),b=m.filter(D=>!D.tumour),y=m[7],R=m[5],C=qt({color:16777215,rim:To,rimStrength:.7,inner:To,innerStrength:.3,emissive:To,emissiveIntensity:.35,roughness:.4}),L=new ln(new En(1,1),C,M.length*$d);L.frustumCulled=!1,L.raycast=()=>{},d.add(L);const A=new he(To),S=new he(9406070),x=[],P=[new T(-3.3,3.3,.2),new T(0,3.7,.4),new T(3.3,3.3,.2)],O=[.6,.3,.9];for(let D=0;D<3;D++){const ye=t.add(fn({kind:"tcell",radius:jd,seed:31+D,detail:D===1?2:1}));ye.state.markers=.4,ye.state.active=.15,ye.update(0,0),ye.group.position.copy(P[D]),d.add(ye.group),x.push({cell:ye,home:P[D],pos:P[D].clone(),mode:"idle",target:null,t:0,emit:0,exhausted:!1,wasExhausted:!1,off:new _n(0,3),threshold:O[D],mats:[],phase:D*2.1})}const V=x[1],F=(D,ye,G)=>{const le=t.add(Or({kind:ye,scale:.27,seed:5}));return G.normalize(),le.group.position.copy(G).multiplyScalar(D.radius*.96),le.group.quaternion.setFromUnitVectors(Yd,G),D.group.add(le.group),le},W=F(V.cell,"tcr",new T(0,-.78,.62)),$=F(y.cell,"mhc",new T(0,.78,.62)),Z=F(R.cell,"mhc",new T(0,.78,.62));Z.group.traverse(D=>{const ye=D;if(ye.isMesh&&ye.geometry.type==="CapsuleGeometry"){const G=ye.material;G.color.set(9427384),G.emissive.set(5224592)}});const k=qd(W.group);for(const D of x)D.mats=qd(D.cell.group).filter(ye=>!k.includes(ye));const q=t.add(Au({width:9,depth:5,color:12159636,density:s?3:5}));q.group.position.y=-1.3;const U=t.add(Au({width:9,depth:5,color:8365768,density:s?3:5}));U.group.position.y=1.3;const ee=t.add(Or({kind:"mhc",seed:2}));ee.group.position.set(-1.7,-1.3,0);const ne=t.add(Or({kind:"tcr",seed:3}));ne.group.position.set(-1.7,1.3,0),ne.group.rotation.z=Math.PI;const Ce=t.add(Or({kind:"pd1",color:Lx,seed:4}));Ce.group.position.set(1.5,1.3,0),Ce.group.rotation.z=Math.PI;const H=t.add(Or({kind:"pdl1",color:To,seed:6}));H.group.position.set(1.5,-1.3,0);const Q=t.add(Cp({color:gc,scale:.62,seed:2}));Q.group.rotation.z=.95,Q.group.visible=!1;const j=t.add(lr({max:s?160:320,size:.07}));f.add(q.group,U.group,ee.group,ne.group,Ce.group,H.group,Q.group,j.group);let ie="patrol",pe="cell",we=!1,Le="pd1",je=3,ze=0;const _e=new _n(0,.8),K=new _n(0,2.2);let ot=0,it=0,Pe=!1,Re=!1,qe=null,$e=0,I=0;const E={kills:0,stepKills:0,healthyChecked:0,exhausted:0,released:!1,reactivated:0,freedKills:0,hiddenTried:!1,inflamedSeen:!1,triedMhc:!1,triedOver:!1},te=new T;let oe=!1;const re=new T,ce=new T,Te=new T,be=new Et,Ue=new un,st=new T,Me=new he,Ie=()=>M.reduce((D,ye)=>D+(ye.alive?1:0),0),Fe=()=>x.reduce((D,ye)=>D+(ye.exhausted?0:1),0),Oe=()=>b.reduce((D,ye)=>D+ye.stress,0)/b.length;function Ee(D){D.alive=!0,D.dying=!1,D.visited=!1,D.claimed=!1,D.mhc=!0,D.stress=0,D.grow=0,D.cell.state.apoptosis=0,D.cell.state.health=1,D.cell.state.active=0}function Ke(D){for(const ye of M){if(Ie()>=D)break;ye.alive||Ee(ye)}}function de(D){D.target&&(D.target.claimed=!1,D.target.alive&&D.target.tumour&&(D.target.cell.state.apoptosis=0,D.target.cell.state.active=0),D.target=null),D.mode!=="idle"&&(D.mode="back")}const Qe=(D,ye,G)=>G.copy(ye.pos).add(Te.set(.12,ye.cell.radius+D.cell.radius*.8,.25));function Y(D){if(!D.alive||D.claimed||ie==="patrol")return;let ye=null,G=1/0;for(const le of x){if(le.exhausted||le.mode!=="idle"&&le.mode!=="back")continue;const ke=le.pos.distanceToSquared(D.pos);ke<G&&(ye=le,G=ke)}if(!ye){n.toast(o("toastNoActive"),"warn"),n.audio.sfx("warning",{gain:.6});return}ye.mode="go",ye.target=D,ye.t=0,D.claimed=!0,n.audio.sfx("whoosh",{gain:.6})}function Ne(){const D=G=>G.alive&&!G.claimed;let ye;ie==="recognise"?ye=E.stepKills>=3?b.find(G=>D(G)&&!G.visited):M.find(D):ie==="limits"&&qe&&D(qe)?ye=qe:ye=M.find(G=>D(G)&&!G.visited)??M.find(D),ye??=m.find(G=>D(G)&&!G.visited),ye&&Y(ye)}const se=new Ku,xe=new Ve,fe=[...m.map(D=>D.cell.membrane),...x.map(D=>D.cell.membrane)],J=new Map(m.map(D=>[D.cell.membrane,D])),me=n.renderer.gl.domElement,Je=D=>{if(D.button!==0||n.camera.dragged||n.camera.flying||pe!=="cell"||ie==="patrol")return;se.setFromCamera(Cx(D,xe),n.camera.camera);const ye=se.intersectObjects(fe,!1)[0],G=ye?J.get(ye.object):void 0;G&&Y(G)};me.addEventListener("pointerup",Je);const ft=[],Xe=(D,ye,G,le,ke=!1)=>{ft.push({h:n.label(o(D),ye,{tone:le,evidence:ke?"simplified":void 0}),vis:G})},Ye=()=>{for(const D of ft)D.h.remove();ft.length=0},Mt=()=>pe==="cell",St=()=>pe==="mol",Se=(D,ye,G)=>{const le=new T(D,ye,G);return()=>le},Be=(D,ye=.3)=>{const G=new T;return()=>G.copy(D.pos).setY(D.pos.y+D.cell.radius+ye)};function wt(){for(const D of x)Xe("lblExhausted",Be(D,.15),()=>Mt()&&D.exhausted,"bad")}function De(D=!1){Xe("lblTMembrane",Se(-3.7,1.9,0),St),Xe("lblTumourMembrane",Se(-3.7,-1.9,0),St),Xe("lblTcrMhc",Se(-1.7,0,.2),St),Xe("lblPd1",()=>re.copy(Ce.group.position).setY(.85),St),Xe("lblPdl1",()=>ce.copy(H.group.position).setY(-.75),St),Xe("lblStop",()=>Te.copy(Ce.group.position).setY(2.25),()=>St()&&K.value<.4,"bad",!0),D&&Xe("lblAntibody",()=>Q.group.position,()=>St()&&K.value>.6,"good")}function yt(D,ye=!0){if(D===pe)return;pe=D,n.renderer.flash(132618,.85),d.visible=D==="cell",f.visible=D==="mol",n.renderer.dof=D==="mol";const G=D==="cell"?Fa:Dx;ye&&(n.camera.set(G.pos,G.look),n.camera.free=!0),n.audio.sfx(D==="mol"?"dive":"whoosh",{gain:.7}),D==="mol"&&n.caption(o("capMol"),5),_()}const _t=()=>({kind:"button",id:"view",label:o(pe==="cell"?"btnMolView":"btnCellView"),onPress:()=>yt(pe==="cell"?"mol":"cell")}),Vt=()=>({kind:"button",id:"send",label:o("btnSendNext"),enabled:()=>pe==="cell",onPress:Ne}),Nt=(D,ye,G,le)=>({kind:"choice",id:D,label:o(ye),value:G?"on":"off",options:[{id:"off",label:o("optOff")},{id:"on",label:o("optOn")}],onChange:ke=>le(ke==="on")}),rn={label:o("roTumour"),value:()=>a(Ie()),tone:()=>Ie()===0?"good":"neutral"},Xt={label:o("roKilled"),value:()=>a(E.kills),tone:()=>E.kills>0?"good":"neutral"},tn={label:o("roActive"),value:()=>n.t(o("valOfTotal"),{n:a(Fe()),total:a(x.length)}),tone:()=>Fe()===0?"bad":Fe()<x.length?"warn":"good"},ae={label:o("roBlockade"),value:()=>l(_e.value),tone:()=>_e.value>.85?"good":"neutral"},B={label:o("roInflammation"),value:()=>l(Oe()),tone:()=>Oe()>.5?"bad":Oe()>.15?"warn":"good"};function _(){n.compare(null),ie==="patrol"?(n.controls([]),n.readouts([])):ie==="recognise"?(n.controls([Vt()]),n.readouts([Xt,rn])):ie==="brake"?(n.controls([Vt(),_t()]),n.readouts([tn,rn])):ie==="inhibitor"?(n.controls([{kind:"choice",id:"target",label:o("ctlTarget"),value:Le,options:[{id:"pd1",label:o("optPd1")},{id:"pdl1",label:o("optPdl1")}],onChange:D=>{Le=D==="pdl1"?"pdl1":"pd1"}},{kind:"slider",id:"amount",label:o("ctlAmount"),min:1,max:10,step:1,value:je,format:D=>a(D),onChange:D=>{je=D}},{kind:"button",id:"release",label:o("btnRelease"),primary:!0,enabled:()=>ze<1,onPress:w},Vt(),_t()]),n.readouts([ae,tn,Xt]),pe==="mol"&&E.released&&n.compare({before:o("cmpBefore"),after:o("cmpAfter"),value:ot,onChange:D=>{ot=D}})):(n.controls([Nt("mhcLoss","ctlMhcLoss",Pe,N),Nt("overactive","ctlOveractive",Re,z),Vt()]),n.readouts([tn,B,rn]))}function w(){E.released=!0,ze=lt(ze+je/8),ot=1,it=ze<.9?3.2:0,n.audio.sfx("inject"),n.toast(o("toastReleased"),"neutral");const D=(s?10:20)+je*3;for(const ye of Le==="pd1"?x:M.filter(G=>G.alive))v.emit(re.set(-7,6,2),Math.ceil(D/3),{speed:1.2,life:4,color:gc,size:.1,attract:ye.pos});_()}function N(D){Pe=D,D?(E.triedMhc=!0,Ie()===0&&Ke(1),qe=M.find(ye=>ye.alive&&!ye.claimed)??M.find(ye=>ye.alive)??null,qe&&(qe.mhc=!1,qe.visited=!1),n.audio.sfx("warning",{gain:.5})):(qe&&(qe.mhc=!0),qe=null)}function z(D){if(Re=D,D)E.triedOver=!0,n.toast(o("toastInflamed"),"warn"),n.audio.sfx("warning",{gain:.5});else{for(const ye of x)ye.mode==="inflame"&&de(ye);n.toast(o("toastCalm"),"good")}}function X(D,ye,G){const le=D.cell.state,ke=D.target;switch(D.off.goal=D.exhausted?1:0,D.off.step(ye),D.mode){case"idle":{const nt=D.exhausted?.04:.22;if(re.copy(D.home),re.y+=Math.sin(G*.8+D.phase)*nt-D.off.value*.35,re.x+=Math.cos(G*.55+D.phase)*nt,So(D.pos,re,1.2*ye),le.active+=((D.exhausted?0:.15)-le.active)*Math.min(1,ye*3),Re&&!D.exhausted&&ie==="limits"){const Gt=b.filter(ut=>!ut.claimed).sort((ut,xt)=>ut.pos.distanceToSquared(D.pos)-xt.pos.distanceToSquared(D.pos))[0];Gt&&(D.mode="inflame",D.target=Gt,Gt.claimed=!0)}break}case"go":if(!ke||!ke.alive){de(D);break}le.active+=(.55-le.active)*Math.min(1,ye*3),So(D.pos,Qe(D,ke,re),3.4*ye)&&(D.mode="scan",D.t=0,n.audio.sfx("scan",{gain:.6}));break;case"scan":if(!ke||!ke.alive){de(D);break}D.t+=ye,Qe(D,ke,re),re.x+=Math.sin(G*9)*.05,re.z+=Math.cos(G*7)*.05,So(D.pos,re,1.5*ye),ke.scan=.35,D.t>=1.1&&ge(D,ke);break;case"kill":{if(!ke){de(D);break}D.t+=ye,D.emit-=ye,le.active+=(1-le.active)*Math.min(1,ye*5);const nt=lt(D.t/2.4);ke.cell.state.apoptosis=Math.max(ke.cell.state.apoptosis,nt*.5),ke.cell.state.active=gt(nt*2),te.copy(D.pos).lerp(ke.pos,.5),oe=!0,D.emit<=0&&(D.emit=.09,ce.copy(ke.pos).sub(D.pos).normalize(),v.emit(re.copy(D.pos).addScaledVector(ce,D.cell.radius*.8),s?1:2,{dir:ce,speed:.9,spread:.3,life:1.3,color:Math.random()<.5?16773832:16747082,size:.07,attract:ke.pos})),nt>=1&&(ke.alive=!1,ke.dying=!0,ke.claimed=!1,D.target=null,D.mode="back",E.kills++,E.stepKills++,n.audio.sfx("apoptosis"),n.camera.shake(.12),n.toast(o("toastKilled"),"good"),D.wasExhausted&&E.released&&(E.freedKills===0&&n.caption(o("capFreed"),6),E.freedKills++,n.achieve("m3_brakesOff")));break}case"inflame":if(!ke||!Re||D.exhausted){de(D);break}le.active+=(1-le.active)*Math.min(1,ye*3),Qe(D,ke,re),re.x+=Math.sin(G*3+D.phase)*.12,So(D.pos,re,2.2*ye),D.emit-=ye,D.emit<=0&&D.pos.distanceTo(ke.pos)<ke.cell.radius+1.2&&(D.emit=.3,v.emit(D.pos,1,{speed:.7,life:1.8,color:15769816,size:.06}));break;case"back":le.active+=((D.exhausted?0:.15)-le.active)*Math.min(1,ye*3),So(D.pos,D.home,(D.exhausted?1.3:2.6)*ye)&&(D.mode="idle");break}D.cell.group.position.copy(D.pos),D.cell.group.scale.setScalar(1-.1*D.off.value)}function ge(D,ye){ye.visited=!0;const G=()=>{ye.claimed=!1,D.target=null,D.mode="back"};ye.tumour?ye.mhc?we&&_e.value<D.threshold?(D.exhausted=!0,D.wasExhausted=!0,E.exhausted++,n.toast(o("toastExhausted"),"bad"),n.audio.sfx("warning"),G()):(D.mode="kill",D.t=0,D.emit=0,n.toast(o("toastMatch"),"good"),n.audio.sfx("bind"),n.audio.sfx("zap",{gain:.5})):(E.hiddenTried=!0,n.toast(o("toastHidden"),"warn"),n.audio.sfx("warning",{gain:.6}),G()):(E.healthyChecked++,n.toast(o("toastNoMatch"),"neutral"),n.audio.sfx("uiBack",{gain:.7}),G())}function Ae(D,ye){const G=D.cell.state;if(D.dying&&(G.apoptosis=Math.min(1,G.apoptosis+ye/2.6),G.apoptosis>=1&&(D.dying=!1)),D.grow<1&&(D.grow=Math.min(1,D.grow+ye/1.6)),D.cell.group.scale.setScalar(Math.max(.001,gt(D.grow))),D.markers.goal=D.mhc?.5:0,G.markers=D.markers.step(ye),D.pdl1.goal=D.tumour&&we&&D.alive?1:0,D.pdl1.step(ye),!D.tumour){const le=x.some(nt=>nt.mode==="inflame"&&nt.target===D&&nt.pos.distanceTo(D.pos)<D.cell.radius+1.4),ke=Re&&ie==="limits"?le?.85:.5:0;D.stress+=Math.sign(ke-D.stress)*Math.min(Math.abs(ke-D.stress),ye*(ke>D.stress?.22:.3)),G.active=D.stress,G.health=1-.22*D.stress}D.scan=Math.max(0,D.scan-ye*2),G.highlight=Math.max(D.hover,D.scan)}function We(){let D=0;const ye=Le==="pdl1"?_e.value:0;Me.copy(A).lerp(S,ye);for(const G of M){const le=.085*G.pdl1.value*gt(G.grow)*(1-gt(lt(G.cell.state.apoptosis*1.6)));for(let ke=0;ke<$d;ke++,D++){G.cell.surfacePosition(30+ke,re);const nt=re.length()||1;re.multiplyScalar((nt*gt(G.grow)+.05)/nt).add(G.pos),L.setMatrixAt(D,be.compose(re,Ue,st.setScalar(le))),L.setColorAt(D,Me)}}L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),L.visible=we}function Ge(D){K.goal=(ie==="inhibitor"||ie==="limits")&&E.released?ot:0;const ye=K.step(D),G=gt(ye),le=1-ye,ke=Le==="pd1"?Ce:H,nt=Le==="pd1"?H:Ce;if(ke.group.position.x=1.5+1.15*G,nt.group.position.x=1.5,Ce.setBlocked(Le==="pd1"?ye:0),H.setBlocked(Le==="pdl1"?ye:0),Ce.setActivity(le),ne.setActivity(.12+.88*ye),ee.setActivity(0),Q.group.visible=ye>.02,Q.group.visible){ke.site.getWorldPosition(re),Q.tips[0].getWorldPosition(ce).sub(Q.group.getWorldPosition(Te)),re.sub(ce);const Gt=1-G;Q.group.position.set(re.x+4.5*Gt,re.y+.5*Gt,re.z+2.6*Gt)}$e-=D,$e<=0&&pe==="mol"&&($e=.12,le>.5?(Ce.kinaseSite.getWorldPosition(re),j.emit(re,1,{dir:Yd,speed:.7,spread:.25,life:1.4,color:16734822,size:.07})):ye>.7&&(ce.set(0,-1,0),j.emit(re.set(-.4+Math.random()*.6,.9,(Math.random()-.5)*1.2),1,{dir:ce,speed:.8,spread:.2,life:2,color:Math.random()<.5?16773832:16747082,size:.07})))}const at=i.add(W.group),ct=i.add($.group),et=i.add(Z.group),At=i.add(Ce.group),Ot=i.add(H.group),Dt=i.add(Q.group);n.inspect.add({id:"tcr",object:W.group,evidence:"simplified",distance:1.6,enabled:Mt,highlight:at}),n.inspect.add({id:"tumourAntigen",object:$.group,evidence:"simplified",distance:1.7,enabled:()=>Mt()&&y.alive,highlight:ct}),n.inspect.add({id:"selfPeptide",object:Z.group,evidence:"simplified",distance:1.7,enabled:Mt,highlight:et}),n.inspect.add({id:"tcell",object:V.cell.membrane,distance:2.6,enabled:Mt,anchor:()=>V.pos.clone(),highlight:D=>{V.cell.state.highlight=D}}),n.inspect.add({id:"tumourCell",object:y.cell.membrane,distance:3.4,enabled:()=>Mt()&&ie==="patrol"&&y.alive,anchor:()=>y.pos.clone(),highlight:D=>{y.hover=D}}),n.inspect.add({id:"healthyCell",object:R.cell.membrane,distance:3.2,enabled:()=>Mt()&&ie==="patrol",anchor:()=>R.pos.clone(),highlight:D=>{R.hover=D}}),n.inspect.add({id:"pd1",object:Ce.group,distance:3.6,enabled:St,highlight:At}),n.inspect.add({id:"pdl1",object:H.group,distance:3.6,enabled:St,highlight:Ot}),n.inspect.add({id:"antibody",object:Q.group,distance:3.6,enabled:()=>St()&&K.value>.6,highlight:Dt});const jt=()=>{Ye(),n.controls([]),n.readouts([]),n.compare(null),n.caption(null)},Ct=D=>{ie=D,E.stepKills=0;for(const ye of m)ye.visited=!1;yt("cell",!1),n.camera.free=!1,n.camera.flyTo(Fa.pos,Fa.look,1.6,{arc:.8}).then(()=>{n.camera.free=!0}),_()};return{group:e,steps:[{id:"patrol",evidence:"established",enter:()=>{Ct("patrol"),n.caption(o("capPatrol"),6),Xe("lblTcell",Be(V),Mt),Xe("lblTumour",Be(m[2]),Mt,"bad"),Xe("lblHealthy",Be(m[0]),Mt,"good")},progress:()=>n.inspect.count(["tcell","tcr","tumourAntigen","selfPeptide","tumourCell","healthyCell"])/6,exit:jt},{id:"recognise",evidence:"established",enter:()=>{Ct("recognise"),Ke(4),Xe("lblSynapse",()=>te,()=>Mt()&&oe,"good")},progress:()=>(Math.min(3,E.stepKills)+Math.min(1,E.healthyChecked))/4,exit:jt},{id:"brake",evidence:"established",enter:()=>{Ct("brake"),Ke(3),we=!0,ze=0,_e.value=_e.goal=0,E.exhausted=0;for(const ye of x)ye.exhausted=!1,ye.wasExhausted=!1;n.caption(o("capBrake"),7),n.audio.music("tension");const D=M.find(ye=>ye.alive)??y;Xe("lblPdl1Cells",Be(D,.35),()=>Mt()&&D.alive,"warn"),wt(),De()},progress:()=>((E.exhausted>0?1:0)+(n.inspect.seen("pd1")?1:0)+(n.inspect.seen("pdl1")?1:0))/3,exit:jt},{id:"inhibitor",evidence:"simplified",enter:()=>{Ct("inhibitor"),Ke(3),we=!0,ze=0,_e.value=_e.goal=0,ot=0,E.released=!1,E.reactivated=0,E.freedKills=0;for(const D of x)de(D),D.exhausted=!0,D.wasExhausted=!0;n.caption(o("capInhibitor"),7),wt(),De(!0)},progress:()=>((E.released?1:0)+(E.reactivated>0?1:0)+(E.freedKills>0?1:0))/3,exit:jt},{id:"limits",evidence:"established",enter:()=>{we=!0,E.released=!0,ze=1,_e.value=_e.goal=1,ot=1;for(const D of x)de(D),D.exhausted=!1;Pe=!1,Re=!1,qe=null,Ke(2),Ct("limits"),n.caption(o("capLimits"),7),n.audio.music("explore"),Xe("lblHidden",()=>qe?re.copy(qe.pos).setY(qe.pos.y+qe.cell.radius+.3):re.set(0,-99,0),()=>Mt()&&Pe&&!!qe&&qe.alive,"warn"),Xe("lblInflamed",Be(b[1],.3),()=>Mt()&&Oe()>.3,"bad",!0)},progress:()=>(E.hiddenTried?.5:E.triedMhc?.25:0)+(E.inflamedSeen?.5:E.triedOver?.25:0),exit:()=>{jt(),Re&&z(!1),Pe&&N(!1)}}],quiz:[{id:"q1",options:3,correct:1},{id:"q2",options:3,correct:0},{id:"q3",options:3,correct:2},{id:"q4",options:3,correct:1},{id:"q5",options:3,correct:2}],home:{pos:new T(3,8.5,21),look:Fa.look.clone()},bounds:9,minDist:1.2,maxDist:24,look:{exposure:1.1,bloomStrength:.7,bloomThreshold:.74,vignette:.6},background:new he(264722),fog:new yi(398111,.034),update:(D,ye)=>{if(_e.goal=ze,_e.step(D),ie==="inhibitor"||ie==="limits"){for(const G of x)G.exhausted&&_e.value>=G.threshold&&(G.exhausted=!1,E.reactivated++,n.toast(o("toastReactivated"),"good"),n.audio.sfx("release"),E.reactivated===1&&n.audio.music("hope"));if(it>0&&(it-=D)<=0&&x.some(G=>G.exhausted)&&n.toast(o("toastPartial"),"warn"),I-=D,I<=0&&_e.value>.05&&pe==="cell"){I=.35;const G=Le==="pd1"?x:M.filter(ke=>ke.alive),le=G[Math.floor(Math.random()*G.length)];le&&v.emit(re.copy(le.pos).add(ce.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(2.6)),1,{speed:.3,life:2.2,color:gc,size:.07,attract:le.pos})}}oe=!1;for(const G of x)X(G,D,ye);for(const G of m)Ae(G,D);Oe()>=.5&&(E.inflamedSeen=!0),Ge(D),We(),t.update(D,ye);for(const G of x)if(G.off.value>.01){const le=1-.62*G.off.value;for(const ke of G.mats)ke.color.multiplyScalar(le)}i.apply(D),$.group.visible=y.alive;for(const G of ft)G.h.setVisible(G.vis());u.follow(n.camera.target),pe==="mol"&&(n.renderer.focusDistance=n.camera.distance)},dispose:()=>{me.removeEventListener("pointerup",Je),Ye(),n.renderer.dof=!1,L.dispose(),t.dispose(e)}}},ka=.34,Ux=1,fi=48,vc={pos:new T(.8,.2,13.5),look:new T(.6,-1.2,0)},Nx={pos:new T(-1.4,.4,12.5),look:new T(-.9,.5,0)},Fx={pos:new T(.2,.5,13.8),look:new T(.5,.5,0)},kx={pos:new T(2.6,.5,16.5),look:new T(2.4,-.4,0)},Eo=new T(7.2,2.6,-3.5),Ox=n=>{const e=new rt,t=new hs,i=new Rp,s=n.quality==="low",r=new It(404),o=G=>`m4.ui.${G}`,a=G=>Kt(Math.round(G)),l=new T,c=new T,u=new T,h=t.add(us({top:797244,bottom:263693,glow:1920870})),d=t.add(cs({count:s?140:300,radius:15,color:11065584})),f=t.add(ls({radius:9,count:s?50:110,color:9348282,seed:7}));f.group.position.set(0,10.5,-5),e.add(h.group,d.group,f.group),ri(e,{key:2.2,rim:1.2,ambient:.75,rimColor:16752752});const g=new Oi(16756832,0,16);g.position.set(1.6,-4,2.6),e.add(g);const v=t.add(Au({width:13,depth:6,color:8365752,density:s?3:5}));e.add(v.group);const m=new rt,p=new rt,M=new rt;p.visible=!1,m.add(M),e.add(m,p);const b=(G,le,ke)=>{const nt=t.add(Or({kind:"rtk",color:G,seed:le}));return ke&&(nt.group.rotation.y=Math.PI),nt},y=[b(6000560,1,!0),b(6000560,2,!1)],R=[b(13203550,3,!0),b(13203550,4,!1)];M.add(y[0].group,R[0].group),m.add(y[1].group,R[1].group);const C=new Go({color:16734794,emissive:16726570,emissiveIntensity:.6,roughness:.35}),L=new En(.1,2),A=R.map(G=>{const le=new dt(L,C);return le.position.copy(G.kinaseSite.position).add(l.set(.05,.13,.1)),le.scale.setScalar(.001),le.raycast=()=>{},G.kinaseSite.parent.add(le),le}),S=G=>G.kinaseSite.parent.children.filter(le=>le.isMesh)[1]??G.group,x=Px(.5,.7);e.add(x);const P=[0,1].map(G=>t.add(Lr({kind:"ligand",scale:1.7,seed:3+G}))),O=[new T(-3.1,3.3,.8),new T(3,3.6,.5)],V=[0,1].map(G=>t.add(Lr({kind:"atp",scale:1.5,seed:7+G})));for(const G of[...P,...V])e.add(G.group);const F=[new T(-3.4,0,.6),new T(0,0,-.5),new T(3.4,0,.7)],W=[];for(let G=0;G<6;G++){const le=b(13073062,10+G,G%2===0);W.push(le),p.add(le.group)}const $=W.map((G,le)=>t.add(Lr({kind:"drug",color:7000224,scale:2,seed:20+le})));for(const G of $)G.group.visible=!1,e.add(G.group);const Z=t.add(fn({kind:"nk",radius:1.1,seed:5,detail:1}));Z.group.visible=!1,e.add(Z.group);const k=t.add(nx({nodes:4,spacing:1.2,color:7315408,seed:4}));k.group.position.set(1.7,-.85,-.6),k.setFlow(0),e.add(k.group);const q=qt({color:3811948,rim:10128639,rimStrength:.55,inner:5913244,innerStrength:.2,wobble:.07,wobbleScale:.5,wobbleSpeed:.15,roughness:.6,emissive:16757325,emissiveIntensity:0}),U=new dt(new Tn(5.5,s?32:56,s?20:36),q);U.position.set(1.6,-10.6,0),U.raycast=()=>{},e.add(U);const ee=t.add(fn({kind:"cancer",radius:1.1,seed:8,detail:2}));ee.group.position.set(-6.6,-3,-1.5),e.add(ee.group);const ne=[0,1,2].map(G=>{const le=t.add(Cp({color:14730362,scale:.7,seed:2+G}));return le.group.rotation.z=Math.PI-.62,le.group.visible=!1,e.add(le.group),le}),Ce=t.add(Lr({kind:"chemo",color:10325984,scale:2.2,seed:4})),H=[0,1].map(G=>t.add(Lr({kind:"drug",scale:2.2,seed:11+G}))),Q=[0,1].map(G=>t.add(Lr({kind:"drug",color:9101418,scale:2.3,seed:15+G})));for(const G of[Ce,...H,...Q])G.group.visible=!1,e.add(G.group);const j=[],ie=(G,le,ke,nt)=>{const Gt={obj:G,rest:new T(le,ke,nt),flight:new Ax,phase:j.length*1.7,dock:null,hold:null};return G.position.copy(Gt.rest),j.push(Gt),Gt},pe=ie(ne[0].group,-5.3,3.9,.6),we=ie(Ce.group,-3.7,3.3,.9),Le=[ie(H[0].group,-2.1,3.4,.7),ie(H[1].group,-1.7,3.75,.3)],je=[ie(Q[0].group,-2.6,3.5,.8),ie(Q[1].group,2.5,3.6,.6)],ze=[new T,new T],_e=G=>R[G].kinaseSite.getWorldPosition(ze[G]),K=(G,le,ke)=>(G.tips[0].getWorldPosition(c).sub(G.group.getWorldPosition(u)),le.site.getWorldPosition(ke).sub(c)),ot=si("cancer",fi,{radius:.3,seed:5});ot.group.visible=!1,e.add(ot.group);const it=[],Pe=new Float32Array(fi),Re=new Uint8Array(fi);for(let G=0;G<fi;G++){do l.set(r.range(-1,1),r.range(-1,1),r.range(-1,1));while(l.lengthSq()>1);it.push(l.clone().multiplyScalar(2.1).multiply(c.set(1.15,1,.8)).add(Eo))}const qe=Xd(Jn.cancer,14263226),$e=Xd(Jn.cancer,15905342);let I="signal",E="egfr",te=!1,oe="free",re=0;const ce=new _n(0,2.4),Te=new _n(0,3),be=new _n(0,3),Ue=new _n(0,2.5),st=new _n(0,3),Me=new _n(0,4),Ie=new _n(0,2.5);let Fe=0,Oe=!1,Ee=!1,Ke="none",de=1;const Qe=new _n(0,2.2),Y=new _n(0,2.2);let Ne=0,se=0,xe=0,fe=46,J=2,me=0,Je="gen1",ft=!1,Xe=!1,Ye=!1,Mt=!1;const St={signalled:!1,tries:0,triedAb:!1,triedTki:!1,compared:!1},Se=[],Be=(G,le)=>{Se.push({t:G,fn:le})};function wt(){m.visible=M.visible=E==="egfr",p.visible=E==="her2";for(const G of y)G.group.visible=!te;for(const G of R)G.group.visible=te;for(const G of P)G.group.visible=E==="egfr"&&!te;ot.group.visible=I==="resistance"}function De(G){Se.length=0,Oe=!1,Ee=!1,Fe=0;for(const le of j)le.flight.cancel(),le.dock=null,le.hold=null,le.obj.position.copy(le.rest),le.obj.visible=!1;if(G){pe.obj.visible=we.obj.visible=!0;for(const le of Le)le.obj.visible=!0}}function yt(G){G.forEach((le,ke)=>{le.obj.visible=!0,le.flight.cancel(),le.dock=()=>_e(ke)})}function _t(){oe!=="free"||te||E!=="egfr"||(oe="binding",n.audio.sfx("release"))}function Vt(){if(Oe||Ee)return;Oe=!0,St.tries++,n.audio.sfx("whoosh",{gain:.6});const G=K(ne[0],R[1],new T).add(l.set(.25,.45,.2));pe.flight.start([pe.obj.position,G.clone().add(l.set(-1.6,1.6,.6)),G],1.9,()=>{pe.hold=G,Be(1.1,()=>{n.toast(o("toastNoTarget"),"warn"),n.audio.sfx("uiBack"),pe.hold=null,pe.flight.start([pe.obj.position,G.clone().add(l.set(-1.6,1.6,.6)),pe.rest],1.7,()=>{Oe=!1})})})}function Nt(){if(Oe||Ee)return;Oe=!0,St.tries++,n.audio.sfx("whoosh",{gain:.6});const G=new T(-2.7,1.3,.9),le=new T(-1.7,-.95,.7),ke=_e(0).clone().add(l.set(-.32,.04,.18));we.flight.start([we.obj.position,G,le,ke],2.1,()=>{we.hold=ke,Be(1,()=>{n.toast(o("toastNoFit"),"warn"),n.audio.sfx("uiBack"),we.hold=null,we.flight.start([we.obj.position,le,G,we.rest],1.9,()=>{Oe=!1})})})}function rn(){if(Oe||Ee)return;Oe=!0;const G=St.tries===0;St.tries++,n.audio.sfx("whoosh",{gain:.6});const le=[[new T(-2.6,1.3,.8),new T(-1.8,-.9,.6)],[new T(1.5,1.4,1.3),new T(1.15,-1,1)]];Le.forEach((ke,nt)=>ke.flight.start([ke.obj.position,le[nt][0],le[nt][1],_e(nt)],2.2+nt*.25,()=>{ke.dock=()=>_e(nt),nt!==0&&(Oe=!1,Ee=!0,Fe=1,n.toast(o("toastFit"),"good"),n.audio.sfx("bind"),G&&n.achieve("m4_lockAndKey"))}))}function Xt(){ft=!0,Fe=0,Ee=!1,Le.forEach((G,le)=>{G.dock=null;const ke=le===0?-1:1,nt=G.obj.position;G.flight.start([nt,nt.clone().add(l.set(ke*1.6,-1.2,1.6)),new T(ke*6.5,-5,4)],3,()=>{G.obj.visible=!1})}),n.toast(o("toastResistant"),"bad"),n.caption(o("capEmerged"),7),n.audio.sfx("warning")}function tn(){!ft||Xe||(Xe=!0,n.toast(o("toastRetest"),"neutral"),n.audio.sfx("scan"))}function ae(){if(!Xe||Ye)return;Ye=!0,n.audio.sfx("inject");const G=[[new T(-2.6,1.3,.8),new T(-1.8,-.9,.6)],[new T(1.5,1.4,1.3),new T(1.15,-1,1)]];je.forEach((le,ke)=>{le.obj.visible=!0,le.obj.position.copy(le.rest),le.flight.start([le.rest,G[ke][0],G[ke][1],_e(ke)],2.3+ke*.25,()=>{le.dock=()=>_e(ke),ke!==0&&(Je="gen2",Fe=1,Ee=!0,n.toast(o("toastNextGen"),"good"),n.audio.sfx("bind"))})})}function B(G){if(Je==="gen1"?(fe=Math.max(1.5,fe-.16*fe*G),J+=.26*J*Math.max(0,1-(fe+J)/(fi-2))*G,!ft&&J>=14&&Xt()):(fe=Math.max(1.5,fe-.16*fe*G),J=Math.max(3,J-.22*J*G),!Mt&&J<=8&&(Mt=!0,n.caption(o("capResidual"),8),n.audio.music("hope"))),me-=G,me<=0){me=.07;let le=0,ke=0;for(let xt=0;xt<fi;xt++)Re[xt]===1?le++:Re[xt]===2&&ke++;const nt=Math.round(fe),Gt=Math.round(J),ut=xt=>{const Cn=r.int(0,fi-1);for(let nn=0;nn<fi;nn++){const pn=(Cn+nn)%fi;if(Re[pn]===xt&&(xt!==0||Pe[pn]<.02))return pn}return-1};if(le>nt){const xt=ut(1);xt>=0&&(Re[xt]=0)}else if(le<nt){const xt=ut(0);xt>=0&&(Re[xt]=1,ot.setTint(xt,qe,1))}if(ke>Gt){const xt=ut(2);xt>=0&&(Re[xt]=0)}else if(ke<Gt){const xt=ut(0);xt>=0&&(Re[xt]=2,ot.setTint(xt,$e,1))}}for(let le=0;le<fi;le++){const ke=Re[le]===0?0:1,nt=Pe[le];Math.abs(ke-nt)<.001||(Pe[le]=nt+(ke-nt)*Math.min(1,G*4),ot.setTransform(le,it[le],Pe[le]))}ot.commit()}function _(){fe=46,J=2,Je="gen1",ft=Xe=Ye=Mt=!1,me=0;for(let G=0;G<fi;G++)Re[G]=G<2?2:1,Pe[G]=1,ot.setTransform(G,it[G],1),ot.setTint(G,G<2?$e:qe,1);ot.commit()}const w=[],N=()=>!0,z=(G,le,ke=N,nt,Gt=!1)=>{w.push({h:n.label(o(G),le,{tone:nt,evidence:Gt?"simplified":void 0}),vis:ke})},X=(G,le,ke)=>{const nt=new T(G,le,ke);return()=>nt},ge=(G,le)=>{const ke=new T;return()=>ke.copy(G.position).setY(G.position.y+le)},Ae=G=>G.obj.visible&&!G.flight.active&&!G.dock&&!G.hold,We={label:o("roSignal"),value:()=>n.t(o("valPercent"),{n:a(Ue.value*100)}),tone:()=>Ue.value>.6?"bad":Ue.value>.2?"warn":"good"},Ge={label:o("roDivisions"),value:()=>a(se),tone:()=>"neutral"},at={label:o("roSensitive"),value:()=>a(fe),tone:()=>"neutral"},ct={label:o("roResistant"),value:()=>a(J),tone:()=>J>20?"bad":J>8?"warn":"good"},et=()=>{for(const G of w)G.h.remove();w.length=0,Se.length=0,n.controls([]),n.readouts([]),n.compare(null),n.caption(null)},At=(G,le)=>{I=G,wt(),n.camera.free=!1,n.camera.flyTo(le.pos,le.look,1.7,{arc:.7}).then(()=>{n.camera.free=!0})},Ot=()=>n.compare({before:o("cmpBefore"),after:o("cmpAfter"),value:de,onChange:G=>{de=G,Ke!=="none"&&(St.compared=!0)}}),Dt=()=>E==="egfr",jt=i.add(M),Ct=i.add(W[2].group),vt=i.add(S(y[0])),Gn=i.add(S(R[0]));n.inspect.add({id:"kinase",object:x,distance:3,enabled:Dt,highlight:G=>{vt(G),Gn(G)}}),n.inspect.add({id:"receptor",object:M,distance:5.2,enabled:Dt,anchor:()=>(te?R[0]:y[0]).group.position.clone().setY(.6),highlight:jt}),n.inspect.add({id:"ligand",object:P[0].group,distance:2.2,enabled:()=>P[0].group.visible,highlight:i.add(P[0].group)}),["ras","raf","mek","erk"].forEach((G,le)=>{const ke=k.nodes[le];n.inspect.add({id:G,object:ke,evidence:"simplified",distance:2.6,highlight:i.add(ke)})}),n.inspect.add({id:"antibody",object:ne[0].group,distance:3.4,enabled:()=>ne[0].group.visible,highlight:i.add(ne[0].group)}),n.inspect.add({id:"wrongDrug",object:Ce.group,distance:2,enabled:()=>Ce.group.visible,highlight:i.add(Ce.group)}),n.inspect.add({id:"tki",object:H[0].group,distance:2,enabled:()=>H[0].group.visible,highlight:i.add(H[0].group)}),n.inspect.add({id:"her2",object:W[2].group,distance:5.2,enabled:()=>E==="her2",anchor:()=>W[2].group.position.clone().setY(.6),highlight:Ct}),n.inspect.add({id:"population",object:ot.mesh,evidence:"simplified",distance:7.5,enabled:()=>I==="resistance",anchor:()=>Eo.clone()});const ye={group:e,steps:[{id:"signal",evidence:"established",enter:()=>{E="egfr",te=!1,oe="free",De(!1),At("signal",vc),n.caption(o("capSignal"),6),n.controls([{kind:"button",id:"ligand",label:o("btnLigand"),primary:!0,enabled:()=>oe==="free",onPress:_t}]),n.readouts([We,Ge]),z("lblOutside",X(-5.4,1.3,0)),z("lblInside",X(-5.4,-1.3,0)),z("lblNucleus",X(1.6,-5.3,1.5),()=>Ue.value>.5,"warn"),z("lblCell",ge(ee.group,1.7),N,"neutral",!0)},progress:()=>(n.inspect.count(["receptor","ligand","kinase"])+(St.signalled?1:0))/4,exit:et},{id:"mutation",evidence:"established",enter:()=>{E="egfr",De(!1),At("mutation",vc),n.controls([{kind:"choice",id:"receptor",label:o("ctlReceptor"),value:te?"mutant":"normal",options:[{id:"normal",label:o("optNormal")},{id:"mutant",label:o("optMutant")}],onChange:G=>{te=G==="mutant",oe="free",ce.goal=0,wt(),n.toast(o(te?"toastMutant":"toastNormal"),te?"bad":"neutral"),te&&(n.caption(o("capMutant"),6),n.audio.sfx("warning",{gain:.6}),n.audio.music("tension"))}},{kind:"button",id:"ligand",label:o("btnLigand"),enabled:()=>oe==="free"&&!te,onPress:_t}]),n.readouts([We,Ge]),z("lblNoLigand",X(0,2.6,0),()=>te,"bad"),z("lblAtp",()=>l.copy(_e(1)).setY(ze[1].y-.45),()=>te,"neutral"),z("lblNucleus",X(1.6,-5.3,1.5),()=>Ue.value>.5,"warn"),z("lblCell",ge(ee.group,1.7),N,"neutral",!0)},progress:()=>((te?1:0)+n.inspect.count(["ras","raf","mek","erk"]))/5,exit:et},{id:"lockKey",evidence:"simplified",enter:()=>{E="egfr",te=!0,St.tries=0,De(!0),At("lockKey",Nx),n.caption(o("capLock"),7),n.controls([{kind:"button",id:"dockA",label:o("btnDockA"),enabled:()=>!Oe&&!Ee,onPress:Vt},{kind:"button",id:"dockB",label:o("btnDockB"),enabled:()=>!Oe&&!Ee,onPress:Nt},{kind:"button",id:"dockC",label:o("btnDockC"),enabled:()=>!Oe&&!Ee,onPress:rn}]),n.readouts([We,Ge]),z("lblA",ge(pe.obj,.75),()=>Ae(pe)),z("lblB",ge(we.obj,.55),()=>Ae(we)),z("lblC",ge(Le[1].obj,.55),()=>Ae(Le[1])),z("lblAtp",()=>l.copy(_e(1)).setY(ze[1].y-.45),()=>Me.value>.6,"neutral")},progress:()=>Ee?1:Math.min(.6,St.tries*.3),exit:et},{id:"antibody",evidence:"simplified",enter:()=>{De(!1),E="her2",Ke="none",de=1,At("antibody",Fx),n.caption(o("capHer2"),7),n.controls([{kind:"choice",id:"treatment",label:o("ctlTreatment"),value:"none",options:[{id:"none",label:o("optNone")},{id:"antibody",label:o("optAntibody")},{id:"inhibitor",label:o("optInhibitor")}],onChange:G=>{Ke=G==="antibody"?"antibody":G==="inhibitor"?"inhibitor":"none",de=1,Ot(),n.toast(o(Ke==="antibody"?"toastAntibody":Ke==="inhibitor"?"toastInhibitor":"toastUntreated"),Ke==="none"?"warn":"good"),n.audio.sfx(Ke==="none"?"uiBack":"inject")}}]),n.readouts([We,Ge]),Ot(),z("lblFlag",()=>l.copy(ne[1].group.position).add(c.set(.45,.85,0)),()=>Qe.value>.75,"good"),z("lblNk",ge(Z.group,1.1),()=>Qe.value>.75,"good"),z("lblNucleus",X(1.6,-5.3,1.5),()=>Ue.value>.5,"warn")},progress:()=>((St.triedAb?1:0)+(St.triedTki?1:0)+(St.compared?1:0))/3,exit:()=>{et(),Ke="none"}},{id:"resistance",evidence:"simplified",enter:()=>{De(!1),E="egfr",te=!0,At("resistance",kx),_(),yt(Le),Ee=!0,Fe=1,st.value=1,Me.value=0,n.caption(o("capResist"),7),n.audio.music("tension"),n.controls([{kind:"button",id:"retest",label:o("btnRetest"),enabled:()=>ft&&!Xe,onPress:tn},{kind:"button",id:"nextGen",label:o("btnNextGen"),primary:!0,enabled:()=>Xe&&!Ye,onPress:ae}]),n.readouts([at,ct,We]),z("lblPopulation",X(Eo.x,Eo.y+2.6,Eo.z),N,"neutral",!0),z("lblPocket",()=>l.copy(_e(1)).add(c.set(.5,.35,0)),()=>Xe,"bad",!0),z("lblCell",ge(ee.group,1.7),N,"neutral",!0)},update:G=>B(G),progress:()=>(ft?1:lt((J-2)/12)*.9)/3+(Xe?1:0)/3+(Mt?1:0)/3,exit:et}],quiz:[{id:"q1",options:3,correct:0},{id:"q2",options:3,correct:2},{id:"q3",options:3,correct:1},{id:"q4",options:3,correct:1},{id:"q5",options:3,correct:2}],home:{pos:new T(-5,6,25),look:vc.look.clone()},bounds:10,minDist:1.2,maxDist:28,look:{exposure:1.08,bloomStrength:.75,bloomThreshold:.72,vignette:.6},background:new he(264208),fog:new yi(397852,.028),update:(G,le)=>{for(let ut=Se.length-1;ut>=0;ut--){const xt=Se[ut];(xt.t-=G)<=0&&(Se.splice(ut,1),xt.fn())}oe==="binding"&&ce.value>.97?(oe="bound",re=7,n.toast(o("toastBound"),"good"),n.audio.sfx("bind"),n.audio.sfx("pulse",{gain:.7})):oe==="bound"&&(re-=G)<=0?(oe="leaving",n.toast(o("toastOff"),"neutral")):oe==="leaving"&&ce.value<.03&&(oe="free");const ke=oe==="binding"||oe==="bound";ce.goal=ke&&!te?1:0,ce.step(G),Te.goal=te||oe==="bound"?1:0,Te.step(G);const nt=ht(Ux,ka,gt(Te.value));y[0].group.position.x=-nt,y[1].group.position.x=nt,R[0].group.position.x=-ka,R[1].group.position.x=ka,P.forEach((ut,xt)=>{y[xt].site.getWorldPosition(l),c.copy(O[xt]),c.y+=Math.sin(le*.9+xt*2)*.15,ut.group.position.lerpVectors(c,l,gt(ce.value))}),st.goal=E==="egfr"?Fe:0,st.step(G),Qe.goal=E==="her2"&&Ke==="antibody"?de:0,Qe.step(G),Y.goal=E==="her2"&&Ke==="inhibitor"?de:0,Y.step(G),Qe.value>.9&&(St.triedAb=!0),Y.value>.9&&(St.triedTki=!0),be.goal=E==="her2"||te||oe==="bound"&&Te.value>.8?1:0,be.step(G),Ue.goal=E==="egfr"?be.value*(1-st.value):be.value*(1-Math.max(.82*Qe.value,.95*Y.value)),Ue.step(G),I==="signal"&&oe==="bound"&&Ue.value>.8&&(St.signalled=!0);for(const ut of y)ut.setActivity(be.value),ut.setBlocked(0);for(const ut of R)ut.setActivity(be.value),ut.setBlocked(st.value);k.setFlow(Ue.value);const Gt=.6+.4*Math.sin(le*5);q.emissiveIntensity=Ue.value*(.1+.22*Gt),g.intensity=Ue.value*9*Gt,Me.goal=E==="egfr"&&be.value>.5&&Fe<.5?1:0,Me.step(G),V.forEach((ut,xt)=>{const Cn=te?R[xt]:y[xt],nn=xt===0?-1:1,pn=1-Me.value;Cn.kinaseSite.getWorldPosition(l),ut.group.position.set(l.x+nn*pn*1.4,l.y-pn*.8,l.z+pn*.9),ut.group.scale.setScalar(Math.max(.001,gt(Me.value))),ut.group.visible=E==="egfr"&&Me.value>.02}),Ie.goal=I==="resistance"&&ft?1:0,Ie.step(G);for(const ut of A)ut.scale.setScalar(Math.max(.001,Ie.value));if((te?R[0]:y[0]).kinaseSite.getWorldPosition(x.position),x.position.x+=.22,x.position.y-=.05,E==="her2"){const ut=gt(Qe.value),xt=gt(Y.value),Cn=ka+.5*ut;W.forEach((nn,pn)=>{const ds=F[pn>>1],$o=pn%2===0?-1:1;nn.group.position.set(ds.x+$o*Cn,0,ds.z),nn.setActivity(1),nn.setBlocked(Math.max(Y.value,.45*Qe.value));const ve=$[pn];ve.group.visible=Y.value>.02,ve.group.visible&&(nn.kinaseSite.getWorldPosition(l),ve.group.position.set(ht(l.x+$o*1.3,l.x,xt),ht(3+pn%3*.3,l.y,xt),ht(1.7,l.z,xt)))}),ne.forEach((nn,pn)=>{if(nn.group.visible=Qe.value>.02,!nn.group.visible)return;K(nn,W[pn*2+1],l);const ds=1-ut;nn.group.position.set(l.x+(pn-1)*1.5*ds,l.y+5.5*ds,l.z+2*ds)}),Z.group.visible=Qe.value>.02,Z.group.position.set(ht(10,5.2,ut),ht(8.5,4.9,ut)+Math.sin(le*.7)*.12,ht(-5,-1.4,ut)),Z.state.active=Qe.value}else{Z.group.visible=!1;for(const ut of $)ut.group.visible=!1;I!=="lockKey"&&(ne[0].group.visible=!1),ne[1].group.visible=ne[2].group.visible=!1;for(const ut of j)!ut.obj.visible||ut.flight.step(G,ut.obj.position)||(ut.dock?ut.obj.position.copy(ut.dock()):ut.hold?ut.obj.position.set(ut.hold.x+Math.sin(le*11+ut.phase)*.05,ut.hold.y+Math.sin(le*13)*.04,ut.hold.z+Math.cos(le*9)*.05):ut.obj.position.set(ut.rest.x,ut.rest.y+Math.sin(le*.9+ut.phase)*.1,ut.rest.z))}Ne=Ue.value>.3?Ne+Ue.value*G/6:Math.max(0,Ne-G*.5),Ne>=1&&(Ne=0,se++,xe=1,n.audio.sfx("divide",{gain:.5})),xe=Math.max(0,xe-G*1.5),ee.state.dividing=Ne,ee.state.highlight=xe,ee.state.active=Ue.value*.4,t.update(G,le),i.apply(G);for(const ut of w)ut.h.setVisible(ut.vis());d.follow(n.camera.target)},dispose:()=>{for(const G of w)G.h.remove();w.length=0,Se.length=0,ot.dispose(),L.dispose(),C.dispose(),t.dispose(e)}};return wt(),ye},Hn=new T,Kd=new he,pi=new un,Jd=new Vn;let Fo=class{swarm;group;n;pos;depth;order;rank;show;goal;flag;base;tint;tintGoal;quat;settled=!1;baseTint;constructor(e){const t=this.n=e.count,i=new It(e.seed*7001+11);this.swarm=si(e.kind,t,{radius:e.cellRadius,seed:e.seed}),this.group=this.swarm.group,this.pos=new Float32Array(t*3),this.depth=new Float32Array(t),this.order=new Int32Array(t),this.rank=new Int32Array(t),this.show=new Float32Array(t).fill(1),this.goal=new Float32Array(t).fill(1),this.flag=new Uint8Array(t),this.base=new Float32Array(t),this.tint=new Float32Array(t*3).fill(1),this.tintGoal=new Float32Array(t*3).fill(1),this.quat=new Float32Array(t*4),this.baseTint=e.baseTint??[1,1,1];for(let l=0;l<t;l++)this.tint.set(this.baseTint,l*3),this.tintGoal.set(this.baseTint,l*3);const s=e.layout??"blob",r=this.swarm.radius;if(s==="fibres"){const c=Math.ceil(t/3),u=Math.max(1,Math.round(Math.sqrt(c/1.4))),h=Math.ceil(c/u);for(let d=0;d<t;d++){const f=Math.floor(d/3),g=d%3,v=f%u,m=Math.floor(f/u);this.pos.set([(g-2/2)*r*4.3+(f%2?r*1.1:-r*1.1)+i.range(-.1,.1)*r,(m-(h-1)/2)*r*1.15+i.range(-.08,.08)*r,(v-(u-1)/2)*r*1.35+i.range(-.08,.08)*r],d*3),pi.setFromEuler(Jd.set(i.range(-.3,.3),i.range(-.05,.05),i.range(-.05,.05))),this.quat.set([pi.x,pi.y,pi.z,pi.w],d*4),this.base[d]=i.range(.92,1.05)}}else{let l=r*1.9;const c=s==="disc"?.38:1,u=Math.min(.95,(e.hollow??0)/e.spread);for(let h=0;h<t;h++){let d=0;for(;;){do Hn.set(i.range(-1,1),i.range(-1,1),i.range(-1,1));while(Hn.lengthSq()>1||Hn.lengthSq()<u*u);Hn.multiplyScalar(e.spread),Hn.z*=c;let f=e.cutFront===void 0||Hn.z<=e.cutFront;for(let g=0;g<h&&f;g++){const v=this.pos[g*3]-Hn.x,m=this.pos[g*3+1]-Hn.y,p=this.pos[g*3+2]-Hn.z;v*v+m*m+p*p<l*l&&(f=!1)}if(f)break;++d>30&&(d=0,l*=.94)}this.pos.set([Hn.x,Hn.y,Hn.z],h*3),pi.setFromEuler(Jd.set(i.range(0,Rt),i.range(0,Rt),i.range(0,Rt))),this.quat.set([pi.x,pi.y,pi.z,pi.w],h*4),this.base[h]=i.range(.85,1.1)}}let o=1e-6;for(let l=0;l<t;l++)this.depth[l]=Math.hypot(this.pos[l*3],this.pos[l*3+1],this.pos[l*3+2]),o=Math.max(o,this.depth[l]);for(let l=0;l<t;l++)this.depth[l]=this.depth[l]/o;Array.from({length:t},(l,c)=>c).sort((l,c)=>this.depth[l]-this.depth[c]).forEach((l,c)=>{this.order[c]=l,this.rank[l]=c}),this.flush(!0)}position(e,t){return t.set(this.pos[e*3],this.pos[e*3+1],this.pos[e*3+2])}setGoal(e,t){this.goal[e]!==t&&(this.goal[e]=t,this.settled=!1)}snap(e,t){this.goal[e]=t,this.show[e]=t,this.settled=!1}setTint(e,t,i,s,r=!1){this.tintGoal.set([t,i,s],e*3),r&&this.tint.set([t,i,s],e*3),this.settled=!1}setShade(e,t,i,s,r=!1){this.setTint(e,this.baseTint[0]*t,this.baseTint[1]*i,this.baseTint[2]*s,r)}count(){let e=0;for(let t=0;t<this.n;t++)this.goal[t]>0&&e++;return e}reset(){this.goal.fill(1),this.show.fill(1),this.flag.fill(0);for(let e=0;e<this.n;e++)this.tint.set(this.baseTint,e*3),this.tintGoal.set(this.baseTint,e*3);this.flush(!0)}flush(e){for(let t=0;t<this.n;t++){const i=this.show[t];(e||i!==this.goal[t])&&this.swarm.setTransform(t,this.position(t,Hn),this.base[t]*i,pi.set(this.quat[t*4],this.quat[t*4+1],this.quat[t*4+2],this.quat[t*4+3])),this.swarm.setTint(t,Kd.setRGB(this.tint[t*3],this.tint[t*3+1],this.tint[t*3+2]),i>.015?1:0)}this.swarm.commit()}update(e){if(this.settled)return;const t=1-Math.exp(-3.2*e);let i=!1;for(let s=0;s<this.n;s++){const r=this.goal[s],o=this.show[s];if(o!==r){let l=o+(r-o)*t;Math.abs(r-l)<.012?l=r:i=!0,this.show[s]=l,this.swarm.setTransform(s,this.position(s,Hn),this.base[s]*l)}let a=!1;for(let l=0;l<3;l++){const c=s*3+l,u=this.tintGoal[c],h=this.tint[c];if(h!==u){let d=h+(u-h)*t;Math.abs(u-d)<.01?d=u:i=!0,this.tint[c]=d,a=!0}}(a||o!==r)&&this.swarm.setTint(s,Kd.setRGB(this.tint[s*3],this.tint[s*3+1],this.tint[s*3+2]),this.show[s]>.015?1:0)}this.swarm.commit(),this.settled=!i}dispose(){this.swarm.dispose()}};const Ur=[{id:"g1",from:0,to:.3,color:5814438,key:"m5.ui.phase_g1"},{id:"s",from:.3,to:.6,color:6984928,key:"m5.ui.phase_s"},{id:"g2",from:.6,to:.75,color:10848992,key:"m5.ui.phase_g2"},{id:"m",from:.75,to:1,color:14723676,key:"m5.ui.phase_m"}],ts=.3,ko=.6,ws=.75,Zd={alkyl:{arrest:ts+(ko-ts)*.45,caption:"m5.ui.cap_alkyl",label:"m5.ui.arrest_alkyl",color:14082122},antimet:{arrest:ts+(ko-ts)*.2,caption:"m5.ui.cap_antimet",label:"m5.ui.arrest_antimet",color:8378111},mitotic:{arrest:ws+(1-ws)*.4,caption:"m5.ui.cap_mitotic",label:"m5.ui.arrest_mitotic",color:16754896}},vn={kT:2.08,kH:1.79,rT:.05,capT:120,rH:.12,safe:40,crash:30,resume:60,target:10,infuseSpan:1,waitSpan:5,playRate:2.2},zx=n=>{const e=n.quality==="low",t=new rt,i=new hs,s=new It(505),r=ae=>Kt(Math.round(ae)),o=(ae,B,_)=>new T(ae,B,_),a=new he(329743),l=i.add(us({top:1319996,bottom:197898,glow:3485788})),c=i.add(cs({count:e?140:300,radius:16,seed:5})),u=i.add(ls({radius:17,count:e?40:90,color:6979496,seed:5}));u.group.position.set(0,0,-9),t.add(l.group,c.group,u.group),ri(t,{keyColor:15135487,rimColor:16757898,ambientColor:7315416,ambient:.75});const h=new Oi(12574975,14,14,2);h.position.set(.5,2.5,4),t.add(h);const d=i.add(lr({max:e?300:600,size:.1}));t.add(d.group);const f=new rt,g=new rt;g.visible=!1,t.add(f,g);const v=o(-2.6,0,0),m=o(2.9,0,0),p=2.55,M=i.add(fn({kind:"healthy",radius:1.5,seed:5,detail:2}));M.group.position.copy(v),f.add(M.group);const b=new rt;b.position.copy(v),f.add(b);const y=[],R=(ae,B,_=p)=>{const w=Math.PI/2-ae*Rt;return B.set(v.x+Math.cos(w)*_,v.y+Math.sin(w)*_,v.z)};for(const ae of Ur){const _=(ae.to-ae.from)*Rt-.05,w=new Go({color:ae.color,emissive:ae.color,emissiveIntensity:.25,roughness:.5,metalness:.1}),N=new dt(new ki(p,.045,8,Math.max(12,Math.round(_*20)),_),w);N.rotation.z=Math.PI/2-ae.to*Rt+.05/2,N.raycast=()=>{},b.add(N),y.push(w)}const C=new dt(new Tn(.1,16,12),new on({color:16777215})),L=new rr(new Is({map:or(),color:16777215,blending:cn,depthWrite:!1,transparent:!0,opacity:.8}));L.scale.setScalar(.9),C.add(L),C.raycast=()=>{},L.raycast=()=>{},f.add(C);const A=new rt,S=new Go({color:15922943,emissive:10475775,emissiveIntensity:.5,roughness:.3,metalness:.2,flatShading:!0}),x=new Vo(.17,0),P=[ts,ws,ws+(1-ws)*.48];for(const ae of P){const B=new dt(x,S);R(ae,B.position,p+.02),B.scale.set(.8,1.5,.8),B.rotation.z=-ae*Rt,A.add(B)}f.add(A);const O=new rt;O.position.copy(m),f.add(O);const V=new dt(new ki(2.55,.02,6,96),new on({color:9425128,transparent:!0,opacity:.35}));V.raycast=()=>{},O.add(V);const F=new rt,W=i.add(Us({radius:.3,length:4.1,seed:3})),$=i.add(Us({radius:.3,length:4.1,seed:3}));F.add(W.group,$.group),F.rotation.z=.18;const Z=i.add(tx({radius:1.55,chromosomes:8,seed:2}));O.add(F,Z.group);const k=i.add(lr({max:160,size:.085}));O.add(k.group);const q=new dt(new Tn(.55,10,8),new on({visible:!1}));W.group.add(q);const U={p:.04,hold:"run",speed:1/18,stage:"cycling",t:0,drug:null,apo:0,dis:0,divisions:0,feed:0,adducts:0,adductClock:0},ee=new Set,ne={dna:0,spindle:0,gates:0};let Ce=!1,H=null;const Q=ae=>Ur.find(B=>ae<B.to)??Ur[3],j=[7319183,13072994,13216090,6262724],ie=new T,pe=new T;function we(){U.p=.04,U.stage="cycling",U.t=0,U.drug=null,U.apo=0,U.dis=0,U.adducts=0,U.adductClock=0,W.clearMarks(),H?.remove(),H=null}const Le=ae=>U.stage==="cycling"&&!U.drug&&(!ee.has(ae)||ee.size===3);function je(ae){if(!Le(ae))return;U.drug=ae;const B=Zd[U.drug];n.audio.sfx("inject"),n.caption(B.caption,9),d.emit(ie.set(v.x,4.2,.5),e?30:60,{attract:v,speed:.8,life:3.2,color:B.color,size:.11}),d.emit(ie.set(m.x,4.2,.5),e?30:60,{attract:m,speed:.8,life:3.2,color:B.color,size:.11})}function ze(ae){const B=U.drug?Zd[U.drug]:null;if(U.stage==="cycling"){let at=U.speed;if(B){const ct=(B.arrest-U.p+1)%1;ct>.1&&(at*=5),ct<at*ae+1e-4&&(U.p=B.arrest,U.stage="arrest",U.t=0,at=0,n.audio.sfx("warning"),H?.remove(),H=n.label(B.label,()=>R(U.p,pe,p+.55),{tone:"bad"}))}else if(U.hold!=="run"){const ct=Ur.find(At=>At.id===U.hold),et=ct.from+(ct.to-ct.from)*(ct.id==="m"?.42:.7);U.p>=et&&U.p<ct.to?at=0:(U.p<ct.from||U.p>=ct.to)&&(at*=5)}U.p+=at*ae,U.p>=1&&(U.p-=1,U.divisions++,n.audio.sfx("divide"))}else U.stage==="arrest"?(U.t+=ae,U.drug==="mitotic"&&(U.dis=Sn(U.dis,1,1.6,ae)),U.t>2.6&&(U.stage="dying",U.t=0,n.audio.sfx("apoptosis"))):U.stage==="dying"?(U.apo=Math.min(1,U.apo+ae/3.2),U.apo>=1&&(U.stage="dead",U.t=0,U.drug&&!ee.has(U.drug)&&(ee.add(U.drug),n.toast("m5.ui.toast_tried","good")))):(U.t+=ae,U.t>3&&Ce&&we());U.drug==="alkyl"&&U.adducts<5&&U.apo<.3&&(U.adductClock+=ae)>.45&&(U.adductClock=0,W.adduct([.5,.22,.78,.36,.64][U.adducts++]),n.audio.sfx("bind",{gain:.6}));const _=U.p,w=_>=ws,N=w?(_-ws)/(1-ws):0,z=_<ts?0:_<ko?(_-ts)/(ko-ts):1,X=gt(Wt(U.apo,.35,.9));M.state.dividing=w?.1+.9*N:0,M.state.apoptosis=U.apo,M.state.active=U.stage==="arrest"?.6:0,R(_,C.position);const ge=Q(_);Ur.forEach((at,ct)=>{y[ct].emissiveIntensity=Sn(y[ct].emissiveIntensity,at===ge?1.5:.22,8,ae)}),C.material.color.set(U.stage==="cycling"?16777215:16739197),L.material.color.copy(C.material.color);const Ae=(1-gt(Wt(N,0,.1)))*(1-X);F.visible=Ae>.01,F.scale.setScalar(Math.max(.001,Ae)*(1+.05*ne.dna)),F.rotation.y+=ae*.35,W.group.position.x=-.55*gt(z),$.group.position.x=.55*gt(z),$.group.visible=z>.02,$.group.scale.set(1,Math.max(.02,z),1);const We=gt(Wt(N,.02,.14))*(1-X);if(Z.group.visible=We>.01,Z.group.scale.setScalar(Math.max(.001,We)*(1+.05*ne.spindle)),Z.setPhase(N),Z.setDisrupted(U.dis),S.emissiveIntensity=.5+1.6*ne.gates+(U.stage==="arrest"?.6+.6*Math.sin(U.t*9):0),S.emissive.set(U.stage==="arrest"?16734826:10475775),_>=ts&&_<ko&&U.stage==="cycling"&&U.drug!=="antimet"&&f.visible&&(U.feed+=ae)>.11){U.feed=0;const at=s.range(0,Rt),ct=s.range(-1.9,1.9);k.emit(ie.set(Math.cos(at)*2.3,ct,Math.sin(at)*1.2),2,{attract:pe.set(.3,ct*.8,0),speed:.4,life:1.3,color:s.pick(j),size:.09})}}const _e=o(-5.5,-.5,0),K=o(0,-.7,0),ot=o(5.5,-.5,0),it=i.add(bl({curve:new xi([o(-11,3.9,-.6),o(-5.5,3.5,-.3),o(0,3.85,-.6),o(5.5,3.5,-.3),o(11,3.9,-.6)]),radius:.78,cells:e?30:64,exterior:!0,seed:4,segments:72}));g.add(it.group);const Pe=new Fo({kind:"cancer",count:e?44:84,cellRadius:.36,spread:1.95,seed:11}),Re=new Fo({kind:"stem",count:e?36:66,cellRadius:.37,spread:1.8,seed:12}),qe=new Fo({kind:"fibroblast",count:e?24:36,cellRadius:.42,spread:2,seed:13,layout:"fibres",baseTint:[1.35,.6,.55]});Pe.group.position.copy(_e),Re.group.position.copy(K),qe.group.position.copy(ot),g.add(Pe.group,Re.group,qe.group),i.add(Pe),i.add(Re),i.add(qe);const $e=[{t:Pe,at:_e,cycling:.8,u:.25},{t:Re,at:K,cycling:.55,u:.5},{t:qe,at:ot,cycling:.04,u:.75}],I=$e.map(ae=>new Float32Array(ae.t.n).fill(1/0)),E=(ae,B)=>{let _=Pe.order[ae];for(let w=ae;w<Math.min(B,Pe.n);w++){const N=Pe.order[w];Pe.pos[N*3+2]>Pe.pos[_*3+2]&&(_=N)}return _},te=E(0,6),oe=E(Math.floor(Pe.n*.22),Math.floor(Pe.n*.45)),re=new Set([te]),ce=new Set([oe]);for(let ae=0;ae<6&&re.size<5;ae++)re.add(Pe.order[ae]);for(const ae of[.3,.52,.7]){const B=Pe.order[Math.floor(Pe.n*ae)];!re.has(B)&&ce.size<3&&ce.add(B)}const Te=i.add(fn({kind:"cancer",radius:.4,seed:21,detail:2})),be=i.add(fn({kind:"cancer",radius:.4,seed:22,detail:2}));Te.state.health=.72,be.state.markers=1,be.state.active=.35,Pe.position(te,Te.group.position).add(_e),Pe.position(oe,be.group.position).add(_e),Te.group.visible=be.group.visible=!1,g.add(Te.group,be.group);const Ue=new Uint8Array(Pe.n),st=new Float32Array(Pe.n);{const ae=new T,B=new T,_=(w,N)=>{let z=1/0;Pe.position(w,ae);for(const X of N)z=Math.min(z,ae.distanceTo(Pe.position(X,B)));return z};for(let w=0;w<Pe.n;w++){const N=_(w,ce),z=_(w,re);Ue[w]=N*.8<z*1.5?1:0,st[w]=Ue[w]?lt(N/3.4)*.8:.35+lt(z/3.4)*.65}}function Me(){for(const[ae,B]of $e.entries())B.t.reset(),I[ae].fill(1/0);Te.group.visible=be.group.visible=!1}function Ie(ae){for(const B of $e)it.at(B.u,ie),d.emit(ie,e?22:45,{attract:B.at,speed:.9,life:2.6,color:ae,size:.12})}const Fe={t:-1,done:!1,crawl:0};let Oe=!1;function Ee(){Me(),Fe.t=-1,Fe.done=!1;const ae=new It(77);for(const B of $e)for(let _=0;_<B.t.n;_++){const w=ae.chance(B.cycling);B.t.flag[_]=w?1:0,w?B.t.setShade(_,1.3,1.3,1.3,!0):B.t.setShade(_,.42,.42,.55,!0)}}function Ke(ae){if(Fe.t<0||Fe.done)return;const B=Fe.t;if(Fe.t+=ae,Fe.t<1.6&&(Fe.crawl+=ae)>.08&&(Fe.crawl=0,it.at(lt(Fe.t/1.6),ie),d.emit(ie,4,{speed:.35,life:1.6,color:14082122,size:.13})),B<1.6&&Fe.t>=1.6&&Ie(14082122),B<3&&Fe.t>=3){const N=new It(91);$e.forEach((z,X)=>{for(let ge=0;ge<z.t.n;ge++)z.t.flag[ge]&&N.chance(.86)&&(I[X][ge]=3+N.range(0,2.6))}),n.caption("m5.ui.cap_systemic",8)}let _=!1,w=!1;$e.forEach((N,z)=>{const X=I[z];for(let ge=0;ge<N.t.n;ge++)X[ge]!==1/0&&(Fe.t>=X[ge]?(X[ge]=1/0,N.t.setGoal(ge,0),N.t.setShade(ge,.3,.3,.3),w=!0):_=!0)}),w&&Math.random()<.25&&n.audio.sfx("apoptosis",{gain:.35}),Fe.t>3.2&&!_&&(Fe.done=!0,n.audio.sfx("scan"))}const de={T:100,H:100,drug:0,time:0,advance:0,started:!1,infusions:0,safe:!0,crashed:!1,won:!1,shownT:-1,shownH:-1,sample:0,redraw:0},Qe=[],Y=ue("canvas"),Ne=ue("div");function se(){Ne.replaceChildren(),Ne.style.cssText="display:flex;flex-direction:column;gap:6px;font-size:12px;flex:none",Y.width=560,Y.height=260,Y.style.cssText="position:static;display:block;width:100%;height:128px;flex:none;border:1px solid rgba(140,190,220,0.25);border-radius:3px;background:rgba(4,8,14,0.6)";const ae=ue("div");ae.style.cssText="display:flex;flex-wrap:wrap;gap:4px 12px;opacity:0.9";for(const[B,_]of[["#e0558a","m5.ui.chart_tumour"],["#6fe3c5","m5.ui.chart_marrow"],["#ffc163","m5.ui.chart_safe"],["#9fb4c8","m5.ui.chart_target"]]){const w=ue("span"),N=ue("i");N.style.cssText=`display:inline-block;width:9px;height:9px;margin-right:5px;border-radius:2px;background:${B}`,w.append(N,n.t(_)),ae.append(w)}Ne.append(ue("strong","",n.t("m5.ui.chart_title")),Y,ae,ue("small","",n.t("m5.ui.chart_note")))}function xe(){const ae=Y.getContext("2d");if(!ae)return;const B=Y.width,_=Y.height,w=10,N=125,z=(Ae,We)=>w+Ae/We*(B-w*2),X=Ae=>_-w-qr(Ae,0,N)/N*(_-w*2),ge=Math.max(30,de.time*1.08);ae.clearRect(0,0,B,_),ae.lineWidth=1.5,ae.setLineDash([7,6]),ae.strokeStyle="#ffc163",ae.beginPath(),ae.moveTo(w,X(vn.safe)),ae.lineTo(B-w,X(vn.safe)),ae.stroke(),ae.strokeStyle="#9fb4c8",ae.beginPath(),ae.moveTo(w,X(vn.target)),ae.lineTo(B-w,X(vn.target)),ae.stroke(),ae.setLineDash([]),ae.lineWidth=3,ae.lineJoin="round";for(const[Ae,We]of[["#e0558a",Ge=>Ge.T],["#6fe3c5",Ge=>Ge.H]])ae.strokeStyle=Ae,ae.beginPath(),Qe.forEach((Ge,at)=>{at===0?ae.moveTo(z(Ge.t,ge),X(We(Ge))):ae.lineTo(z(Ge.t,ge),X(We(Ge)))}),ae.stroke()}function fe(ae=!1){const B=Math.round(Pe.n*lt(de.T/108)),_=Math.round(Re.n*lt(de.H/100));if(ae||B!==de.shownT){de.shownT=B;for(let w=0;w<Pe.n;w++)Pe.setGoal(w,Pe.rank[w]<B?1:0)}if(ae||_!==de.shownH){de.shownH=_;for(let w=0;w<Re.n;w++)Re.setGoal(w,Re.rank[w]<_?1:0)}}function J(){Object.assign(de,{T:100,H:100,drug:0,time:0,advance:0,started:!1,infusions:0,safe:!0,crashed:!1,won:!1,shownT:-1,shownH:-1,sample:0,redraw:0}),Qe.length=0,Qe.push({t:0,T:100,H:100}),Me(),fe(!0),xe()}const me=()=>de.advance>0;function Je(){de.crashed||de.won||me()||(de.started=!0,de.drug+=1,de.infusions++,de.advance=vn.infuseSpan,n.audio.sfx("inject"),Ie(14082122))}function ft(){de.won||me()||(de.started=!0,de.advance=vn.waitSpan,n.audio.sfx("pulse",{gain:.6}))}function Xe(ae){if(!me()||de.won)return;let B=Math.min(de.advance,ae*vn.playRate);for(de.advance=de.advance-B<1e-6?0:de.advance-B;B>1e-6;){const _=Math.min(B,.02);B-=_,de.T+=(vn.rT*de.T*(1-de.T/vn.capT)-vn.kT*de.drug*de.T)*_,de.H+=(vn.rH*(100-de.H)-vn.kH*de.drug*de.H)*_,de.drug*=Math.exp(-3*_),de.time+=_}de.safe&&de.H<vn.safe&&(de.safe=!1,n.toast("m5.ui.toast_unsafe","warn"),n.audio.sfx("warning",{gain:.6})),!de.crashed&&de.H<vn.crash&&(de.crashed=!0,n.caption("m5.ui.cap_crash",10),n.audio.sfx("warning"),n.camera.shake(.5)),de.crashed&&de.H>=vn.resume&&(de.crashed=!1,n.toast("m5.ui.toast_recovered","good")),!me()&&de.T<vn.target&&(de.won=!0,n.caption(de.safe?"m5.ui.cap_won_safe":"m5.ui.cap_won",10),de.safe&&n.achieve("m5_balance")),((de.sample+=ae)>.1||!me())&&(de.sample=0,Qe.push({t:de.time,T:de.T,H:de.H}),Qe.length>900&&Qe.splice(1,2)),((de.redraw+=ae)>.1||!me())&&(de.redraw=0,xe()),fe()}const Ye={k:1,regrow:-1,shown:0,resistant:0},Mt=ae=>re.has(ae)||ce.has(ae);function St(){let ae=0,B=0;for(let _=0;_<Pe.n;_++){if(_===te||_===oe){Pe.setGoal(_,0),ae++,_===oe&&B++;continue}let w;Mt(_)?w=!0:Ye.regrow>=0?w=Ye.regrow>=st[_]:w=Pe.rank[_]<(1-Ye.k)*Pe.n,Pe.setGoal(_,w?1:0),re.has(_)?Pe.setTint(_,.35,6,6):ce.has(_)||Ye.regrow>=0&&Ue[_]?Pe.setTint(_,1.5,12,.3):Pe.setTint(_,1,1,1),w&&(ae++,(ce.has(_)||Ye.regrow>=0&&Ue[_])&&B++)}Ye.shown=ae,Ye.resistant=B}const Se=[],Be=(ae,B,_)=>{Se.push(n.label(ae,typeof B=="function"?B:()=>B,_))};function wt(){for(const ae of Se)ae.remove();Se.length=0,H?.remove(),H=null,n.controls([]),n.readouts([]),n.compare(null),n.caption(null),n.panel(null)}function De(ae,B,_=1.8,w=0){n.camera.free=!1,n.camera.flyTo(ae,B,_,{arc:w}).then(()=>{n.camera.free=!0})}function yt(ae){f.visible=ae,g.visible=!ae,ae&&k.clear(),d.clear()}function _t(){for(const ae of Ur){const B=R((ae.from+ae.to)/2,new T,p+.5);Be(ae.key,B)}Be("m5.ui.lens",o(m.x,2.75,0),{evidence:"simplified"})}function Vt(){n.controls([{kind:"choice",id:"hold",label:"m5.ui.hold",value:U.hold,options:[{id:"run",label:"m5.ui.hold_run"},{id:"g1",label:"m5.ui.hold_g1"},{id:"s",label:"m5.ui.hold_s"},{id:"g2",label:"m5.ui.hold_g2"},{id:"m",label:"m5.ui.hold_m"}],onChange:ae=>{U.hold=ae,n.audio.sfx("select")}}])}const Nt=ae=>()=>{!Ce&&U.hold!==ae&&(U.hold=ae,Vt())};let rn=!1;function Xt(){rn||(rn=!0,n.inspect.add({id:"cycleCell",object:M.group,distance:5.2,enabled:()=>f.visible,anchor:()=>v.clone(),highlight:ae=>{M.state.highlight=ae}}),n.inspect.add({id:"replication",object:F,distance:5.5,enabled:()=>f.visible,anchor:()=>m.clone(),highlight:ae=>{ne.dna=ae},onInspect:Nt("s")}),n.inspect.add({id:"spindle",object:Z.group,distance:5.5,enabled:()=>f.visible,anchor:()=>m.clone(),highlight:ae=>{ne.spindle=ae},onInspect:Nt("m")}),n.inspect.add({id:"checkpoint",object:A,evidence:"simplified",distance:4.5,enabled:()=>f.visible,anchor:()=>R(P[1],new T),highlight:ae=>{ne.gates=ae}}))}return{group:t,steps:[{id:"cycle",enter:()=>{yt(!0),we(),Ce=!1,U.hold="run",Xt(),De(o(.2,2.3,13),o(.2,1.9,0),2.2,1.5),_t(),Vt(),n.readouts([{label:"m5.ui.r_phase",value:()=>n.t(Q(U.p).key)},{label:"m5.ui.r_divisions",value:()=>r(U.divisions)}]),n.caption("m5.ui.cap_cycle",9),n.audio.music("explore")},progress:()=>n.inspect.count(["replication","spindle","checkpoint"])/3,exit:wt},{id:"mechanisms",enter:()=>{yt(!0),we(),Ce=!0,U.hold="run",Xt(),n.inspect.add({id:"adduct",object:q,distance:3.2,enabled:()=>f.visible&&U.adducts>0&&F.visible,anchor:()=>q.getWorldPosition(new T)}),De(o(.2,2.3,13),o(.2,1.9,0),1.2),_t(),n.controls([{kind:"button",id:"alkyl",label:"m5.ui.apply_alkyl",primary:!0,enabled:()=>Le("alkyl"),onPress:()=>je("alkyl")},{kind:"button",id:"antimet",label:"m5.ui.apply_antimet",primary:!0,enabled:()=>Le("antimet"),onPress:()=>je("antimet")},{kind:"button",id:"mitotic",label:"m5.ui.apply_mitotic",primary:!0,enabled:()=>Le("mitotic"),onPress:()=>je("mitotic")}]),n.readouts([{label:"m5.ui.r_phase",value:()=>n.t(Q(U.p).key)},{label:"m5.ui.r_state",value:()=>n.t(U.stage==="cycling"?"m5.ui.state_cycling":U.stage==="arrest"?"m5.ui.state_arrest":"m5.ui.state_apoptosis"),tone:()=>U.stage==="cycling"?"good":U.stage==="arrest"?"warn":"bad"},{label:"m5.ui.r_tried",value:()=>n.t("m5.ui.of",{n:r(ee.size),total:r(3)})}]),n.audio.music("tension")},progress:()=>ee.size/3,exit:()=>{wt(),Ce=!1,we()}},{id:"systemic",enter:()=>{yt(!1),Ee(),n.inspect.add({id:"vessel",object:it.group,distance:5,anchor:()=>o(0,3.8,-.5)}),n.inspect.add({id:"marrow",object:Re.swarm.mesh,distance:6,anchor:()=>K.clone()}),n.inspect.add({id:"quietTissue",object:qe.swarm.mesh,distance:6,anchor:()=>ot.clone()}),De(o(-.8,2.8,19.5),o(-.8,2.6,0),2.4,2),Be("m5.ui.lbl_tumour",o(_e.x,1.9,0),{tone:"bad"}),Be("m5.ui.lbl_marrow",o(K.x,1.6,0)),Be("m5.ui.lbl_muscle",o(ot.x,1.3,0)),Be("m5.ui.lbl_vessel",o(-8.5,4.9,0)),n.controls([{kind:"button",id:"infuse",label:"m5.ui.infuse_once",primary:!0,enabled:()=>Fe.t<0,onPress:()=>{Fe.t=0,n.audio.sfx("inject")}},{kind:"button",id:"again",label:"m5.ui.reset_tissues",enabled:()=>Fe.done,onPress:()=>{const _=Fe.done;Ee(),Fe.done=!1,Oe=_}}]);const ae=_=>()=>n.t("m5.ui.of",{n:r($e[_].t.count()),total:r($e[_].t.n)}),B=_=>1-$e[_].t.count()/$e[_].t.n;n.readouts([{label:"m5.ui.r_tumour_cells",value:ae(0),tone:()=>B(0)>.3?"good":"neutral"},{label:"m5.ui.r_marrow_cells",value:ae(1),tone:()=>B(1)>.3?"warn":"neutral"},{label:"m5.ui.r_muscle_cells",value:ae(2),tone:()=>"neutral"}]),n.caption("m5.ui.cap_legend",10),n.audio.music("explore")},update:ae=>Ke(ae),progress:()=>Fe.done||Oe?1:Fe.t>=0?.5:0,exit:wt},{id:"cycles",evidence:"simplified",enter:()=>{yt(!1),J(),De(o(-3.2,2.4,18),o(-3.2,2.2,0),1.6),Be("m5.ui.lbl_tumour",o(_e.x,1.9,0),{tone:"bad"}),Be("m5.ui.lbl_marrow",o(K.x,1.6,0)),se(),xe(),n.panel(Ne),n.controls([{kind:"button",id:"infuse",label:"m5.ui.infuse",primary:!0,enabled:()=>!de.crashed&&!de.won&&!me(),onPress:Je},{kind:"button",id:"wait",label:"m5.ui.wait",enabled:()=>de.started&&!de.won&&!me(),onPress:ft},{kind:"button",id:"restart",label:"m5.ui.restart",enabled:()=>(de.won||!de.safe)&&!me(),onPress:()=>{J(),n.caption(null)}}]),n.readouts([{label:"m5.ui.r_tumour",value:()=>r(de.T),tone:()=>de.T<vn.target?"good":de.T>100?"bad":"neutral"},{label:"m5.ui.r_marrow",value:()=>r(de.H),tone:()=>de.H<vn.crash||de.crashed?"bad":de.H<vn.safe?"warn":"good"},{label:"m5.ui.r_status",value:()=>n.t(de.won?"m5.ui.status_won":de.crashed?"m5.ui.status_crash":me()?"m5.ui.status_busy":"m5.ui.status_ready"),tone:()=>de.crashed?"bad":"neutral"},{label:"m5.ui.r_infusions",value:()=>r(de.infusions)},{label:"m5.ui.r_time",value:()=>r(de.time)}]),n.caption("m5.ui.cap_cycles",10),n.audio.music("tension")},update:ae=>Xe(ae),progress:()=>de.won?1:qr((100-de.T)/90,0,.95),exit:wt},{id:"limits",enter:()=>{yt(!1),Me(),Ye.k=1,Ye.regrow=-1,Te.group.visible=be.group.visible=!0,St(),n.inspect.add({id:"quiescent",object:Te.group,distance:2.6,highlight:ae=>{Te.state.highlight=ae}}),n.inspect.add({id:"resistant",object:be.group,evidence:"simplified",distance:2.6,highlight:ae=>{be.state.highlight=ae}}),De(o(_e.x+.6,.3,8.2),o(_e.x,_e.y,0),2,1.5),Be("m5.ui.lbl_quiescent",()=>Te.group.getWorldPosition(pe).setY(Te.group.position.y+.6)),Be("m5.ui.lbl_resistant",()=>be.group.getWorldPosition(ie).setY(be.group.position.y+.6),{tone:"warn"}),n.compare({before:"m5.ui.cmp_before",after:"m5.ui.cmp_after",value:1,onChange:ae=>{Ye.regrow<0&&(Ye.k=ae,St())}}),n.controls([{kind:"button",id:"regrow",label:"m5.ui.regrow",primary:!0,enabled:()=>Ye.regrow<0,onPress:()=>{Ye.regrow=0,n.compare(null),n.caption("m5.ui.cap_regrow",10),n.audio.sfx("pulse")}}]),n.readouts([{label:"m5.ui.r_tumour_cells",value:()=>r(Ye.shown)},{label:"m5.ui.r_resistant",value:()=>r(Ye.resistant),tone:()=>Ye.regrow>=0?"warn":"neutral"}]),n.caption("m5.ui.cap_limits",9),n.audio.music("explore")},update:ae=>{if(Ye.regrow>=0&&Ye.regrow<1){const B=Ye.shown;Ye.regrow=Math.min(1,Ye.regrow+ae/8),St(),Ye.shown>B&&Math.random()<.3&&n.audio.sfx("divide",{gain:.3})}},progress:()=>(n.inspect.count(["quiescent","resistant"])+(Ye.regrow>=0?1:0))/3,exit:wt}],quiz:[{id:"dividing",options:3,correct:1},{id:"taxane",options:3,correct:0},{id:"pauses",options:3,correct:2},{id:"survivors",options:3,correct:1},{id:"antimetabolite",options:3,correct:2}],home:{pos:o(.2,1.4,15),look:o(.2,0,0)},bounds:12,minDist:1.2,maxDist:30,look:{exposure:1.08,bloomStrength:.7,bloomThreshold:.74},background:a,fog:new yi(329743,.019),update:(ae,B)=>{f.visible&&ze(ae),c.follow(n.camera.target),h.position.set(n.camera.target.x+.5,2.6,4.5),A.children.forEach((_,w)=>{_.rotation.y=B*.8+w}),be.state.active=.3+.12*Math.sin(B*2.2),i.update(ae,B)},dispose:()=>{H?.remove();for(const ae of Se)ae.remove();q.geometry.dispose(),q.material.dispose(),i.dispose(t)}}},mt={bodyRx:4.6,bodyRy:3.2,tumour:{x:.9,y:.2,r:.7},margin:.2,oar:{x:-1,y:.2,r:.45},flat:.8,edge:1,target:45,oarLimit:12,maxIntensity:30,pathFrom:2.2,pathWarn:40},Bx=[{angle:0,intensity:20},{angle:150,intensity:20},{angle:210,intensity:20}],Oo={Healthy:0,Tumour:1,Oar:2};function Vx(n){const e=[],t=[],i=[],s=n*.866;let r=0;for(let o=-3.2;o<=mt.bodyRy;o+=s,r++){const a=r%2?n*.5:0;for(let l=-4.6+a;l<=mt.bodyRx;l+=n){if(l*l/(mt.bodyRx*mt.bodyRx)+o*o/(mt.bodyRy*mt.bodyRy)>.97)continue;const u=Math.hypot(l-mt.tumour.x,o-mt.tumour.y)<=mt.tumour.r,h=Math.hypot(l-mt.oar.x,o-mt.oar.y)<=mt.oar.r;e.push(l),t.push(o),i.push(u?Oo.Tumour:h?Oo.Oar:Oo.Healthy)}}return{n:e.length,x:Float32Array.from(e),y:Float32Array.from(t),kind:Uint8Array.from(i),dose:new Float32Array(e.length)}}function Pp(n){const e=n*Math.PI/180;return{x:Math.sin(e),y:Math.cos(e)}}function Gx(n,e,t){if(t.intensity<=0)return 0;const i=Pp(t.angle),s=n-mt.tumour.x,r=e-mt.tumour.y,o=Math.abs(s*i.y-r*i.x);if(o>=mt.edge)return 0;const a=o<=mt.flat?1:1-(o-mt.flat)/(mt.edge-mt.flat),l=mt.bodyRx,c=mt.bodyRy,u=i.x*i.x/(l*l)+i.y*i.y/(c*c),h=2*(n*i.x/(l*l)+e*i.y/(c*c)),d=n*n/(l*l)+e*e/(c*c)-1,f=Math.max(0,h*h-4*u*d),g=Math.max(0,(-h+Math.sqrt(f))/(2*u));return t.intensity*a*a*(3-2*a)*Math.exp(-.05*g)}function Hx(n,e){let t=0,i=0,s=0,r=0,o=0,a=0;for(let c=0;c<n.n;c++){let u=0;for(const d of e)u+=Gx(n.x[c],n.y[c],d);n.dose[c]=u;const h=n.kind[c];h===Oo.Tumour?(t+=u,i++):h===Oo.Oar?u>s&&(s=u):(u>r&&Math.hypot(n.x[c]-mt.tumour.x,n.y[c]-mt.tumour.y)>mt.pathFrom&&(r=u),o+=u,a++)}const l=i?t/i:0;return{tumour:l,oar:s,healthyPeak:r,healthyMean:a?o/a:0,ok:l>=mt.target&&s<=mt.oarLimit}}const Qd=[new he(.1,.14,.19),new he(.36,.1,.22),new he(.3,.27,.08)],Oa=[[0,0,0,0],[.22,.04,.13,.5],[.5,.5,.1,.55],[.78,.9,.36,.08],[1,1,.82,.35]],Wx=[8377599,9433280,13150463],ef=6.7;function qx(n){const e=new rt,t=Vx(n?.27:.2),i=n?.27:.2,s=[{angle:90,intensity:20},{angle:270,intensity:0},{angle:180,intensity:0}],r={tumour:0,oar:0,healthyPeak:0,healthyMean:0,ok:!1},o=[],a=W=>(o.push(W),W),l=a(new Io(i*.56,6)),c=a(new on({color:16777215})),u=new ln(l,c,t.n),h=new Et,d=new he;for(let W=0;W<t.n;W++)u.setMatrixAt(W,h.makeRotationZ(Math.PI/6).setPosition(t.x[W],t.y[W],0)),u.setColorAt(W,Qd[0]);u.instanceMatrix.needsUpdate=!0,u.raycast=()=>{},e.add(u);const f=(W,$,Z)=>{const k=a(new on({color:$,transparent:!0,opacity:.9})),q=new dt(a(new ki(W,Z,6,64)),k);return q.raycast=()=>{},{mesh:q,mat:k}},g=new pl(0,0,mt.bodyRx+.08,mt.bodyRy+.08,0,Math.PI*2).getPoints(96).map(W=>new T(W.x,W.y,.02)),v=new Ay(a(new sn().setFromPoints(g)),a(new Xu({color:9417928,transparent:!0,opacity:.7})));v.raycast=()=>{};const m=f(mt.tumour.r+mt.margin,16743080,.022),p=f(mt.oar.r+.06,16765024,.022);m.mesh.position.set(mt.tumour.x,mt.tumour.y,.04),p.mesh.position.set(mt.oar.x,mt.oar.y,.04);const M=a(new on({visible:!1})),b=new dt(a(new Io(mt.tumour.r+mt.margin,24)),M),y=new dt(a(new Io(mt.oar.r+.1,20)),M);b.position.set(mt.tumour.x,mt.tumour.y,.06),y.position.set(mt.oar.x,mt.oar.y,.06),e.add(v,m.mesh,p.mesh,b,y);const R=a(new qo(mt.edge*2,13.6)),C=a(new Go({color:10135220,roughness:.35,metalness:.7,emissive:8377599,emissiveIntensity:.15})),L=a(new so(1.5,.5,.7)),A=a(new Zn(.5,.32,.4,16)),S=new rt,x=s.map((W,$)=>{const Z=a(new on({color:Wx[$],transparent:!0,opacity:.1,blending:cn,depthWrite:!1,side:gn})),k=new rt,q=new dt(R,Z),U=new rt;return q.raycast=()=>{},q.position.z=.08+$*.01,U.add(new dt(L,C),new dt(A,C)),U.children[1].position.y=-.42,S.add(U),k.position.set(mt.tumour.x,mt.tumour.y,0),k.add(q),e.add(k),{pivot:k,mat:Z,head:U,on:0}});e.add(S);let P=0,O=!1,V=null;const F={group:e,beams:s,score:r,targetPick:b,oarPick:y,heads:S,selected:0,highlight:{target:0,oar:0,heads:0},get delivering(){return O},headPosition:(W,$)=>{const Z=Pp(s[W].angle);return $.set(mt.tumour.x+Z.x*ef,mt.tumour.y+Z.y*ef,0)},refresh:()=>{Object.assign(r,Hx(t,s));for(let W=0;W<t.n;W++){const $=lt(t.dose[W]/60);let Z=1;for(;Z<Oa.length-1&&Oa[Z][0]<$;)Z++;const k=Oa[Z-1],q=Oa[Z],U=($-k[0])/Math.max(1e-6,q[0]-k[0]),ee=Qd[t.kind[W]],ne=1-.55*$;u.setColorAt(W,d.setRGB(ee.r*ne+k[1]+(q[1]-k[1])*U,ee.g*ne+k[2]+(q[2]-k[2])*U,ee.b*ne+k[3]+(q[3]-k[3])*U))}u.instanceColor&&(u.instanceColor.needsUpdate=!0),s.forEach((W,$)=>{const Z=-(W.angle*Math.PI)/180,k=x[$];k.pivot.rotation.z=Z,F.headPosition($,k.head.position),k.head.rotation.z=Z})},deliver:W=>{O||(O=!0,P=0,V=W)},update:(W,$)=>{if(O&&(P+=W/1.7,P>=1)){O=!1;const k=V;V=null,k?.()}const Z=O?1+2.2*Math.sin(Math.min(1,P)*Math.PI)*(.8+.2*Math.sin($*40)):1;s.forEach((k,q)=>{const U=x[q],ee=k.intensity/mt.maxIntensity;U.on=Sn(U.on,k.intensity>0?1:0,10,W),U.mat.opacity=Math.min(.5,(.02+.06*ee+(q===F.selected?.03:0))*U.on*Z),U.head.scale.setScalar(Math.max(.001,U.on)*(q===F.selected?1.1:1))}),C.emissiveIntensity=.15+.9*F.highlight.heads+(O?.8:0),m.mat.opacity=.75+.25*Math.sin($*2.4),m.mesh.scale.setScalar(1+.08*F.highlight.target),p.mat.opacity=.8,p.mesh.scale.setScalar(1+.12*F.highlight.oar)},dispose:()=>{e.removeFromParent(),u.dispose();for(const W of o)W.dispose()}};return F.refresh(),F}const wi={aT:.4,bT:.04,aH:.015,bH:.012,total:16,fractions:8,hypoxicFactor:3},za=2.4,Xx=[.5,.28,.72,.4,.15,.85,.6,.21,.79,.34,.66,.92,.08],tf=[{type:"single",direct:!1},{type:"single",direct:!1},{type:"double",direct:!1},{type:"single",direct:!0},{type:"single",direct:!1},{type:"double",direct:!0},{type:"single",direct:!1}],jx=n=>{const e=n.quality==="low",t=new rt,i=new hs,s=B=>Kt(Math.round(B)),r=(B,_,w)=>new T(B,_,w),o=new T,a=new T,l=[],c=new he(264205),u=i.add(us({top:797244,bottom:132618,glow:1724520})),h=i.add(cs({count:e?140:300,radius:16,seed:6})),d=i.add(ls({radius:17,count:e?40:80,color:6262696,seed:6}));d.group.position.set(0,0,-10),t.add(u.group,h.group,d.group),ri(t,{keyColor:14742783,rimColor:9425151,ambientColor:6269128,ambient:.8});const f=new Oi(12577023,12,16,2);f.position.set(1,3,5),t.add(f);const g=new rt,v=new rt,m=new rt,p=new rt;t.add(g,v,m,p);const M=i.add(lr({max:e?250:500,size:.1}));t.add(M.group);const b=i.add(ix({length:19,width:1.5,color:10474751}));b.group.rotation.y=Math.PI/2,t.add(b.group);const y={idle:0,level:0};function R(B,_,w){b.group.visible=!0,b.group.position.copy(B),b.setWidth(_),y.idle=w,y.level=w}const C=(B=1)=>{y.level=Math.max(y.level,B)},L=i.add(Us({radius:.5,length:6.6,seed:6}));L.group.rotation.z=.12,g.add(L.group);const A=[],S=(B,_,w)=>B.group.localToWorld(B.pointAt(_,w)),x=r(-1.35,.9,.7),P=new rt;P.position.copy(x);{const _=new It(61),w=new Et,N=new ln(new En(.13,2),qt({color:14243916,rimStrength:.5,roughness:.35,clearcoat:.6}),6),z=new ln(new En(.08,2),qt({color:15265525,rimStrength:.4,roughness:.35,clearcoat:.6}),6*2);for(let X=0;X<6;X++){const ge=r(_.range(-.55,.55),_.range(-.45,.45),_.range(-.4,.4)),Ae=_.range(0,Math.PI*2);N.setMatrixAt(X,w.makeTranslation(ge.x,ge.y,ge.z));for(let We=0;We<2;We++){const Ge=Ae+(We?.91:-.91);z.setMatrixAt(X*2+We,w.makeTranslation(ge.x+Math.cos(Ge)*.15,ge.y+Math.sin(Ge)*.15,ge.z))}}P.add(N,z)}g.add(P);const O=new rr(new Is({map:or(),color:10479871,blending:cn,depthWrite:!1,transparent:!0,opacity:0}));O.scale.setScalar(2.4),O.raycast=()=>{},P.add(O);const V=new dt(new Tn(.09,12,10),new on({color:16773280})),F=new rr(new Is({map:or(),color:16765024,blending:cn,depthWrite:!1,transparent:!0,opacity:.9}));F.scale.setScalar(.9),F.raycast=()=>{},V.add(F),V.raycast=()=>{},V.visible=!1,g.add(V);const W=new on({visible:!1}),$=new dt(new Zn(.8,.8,4.2,10),W);$.rotation.z=Math.PI/2,$.position.set(-5.4,.3,.2);const Z=new Tn(.8,10,8),k=new dt(Z,W),q=new dt(Z,W);k.visible=q.visible=!1,g.add($),L.group.add(k,q),l.push(W,$.geometry,Z);function U(){for(const[B,_]of[["single",k],["double",q]]){const w=[...A].reverse().find(N=>N.type===B);_.visible=!!w,w&&L.pointAt(w.f,_.position)}}const ee={prop:i.add(Eu({radius:.42,seed:8,color:6277018,lobes:6})),home:r(1.7,-2.3,.8),target:null};ee.prop.group.position.copy(ee.home),g.add(ee.prop.group);const ne={pulses:0,busy:!1,wait:0,f:0,type:"single",direct:!1,fly:0,saidDirect:!1,saidIndirect:!1},Ce=new T,H=new T;function Q(){if(ne.busy)return;const B=tf[ne.pulses%tf.length];ne.pulses++,ne.busy=!0,ne.type=B.type==="double"&&A.filter(w=>w.type==="double").length>=3?"single":B.type,ne.direct=B.direct;let _=Xx.find(w=>A.every(N=>Math.abs(N.f-w)>.05));if(_===void 0){const w=A.find(N=>N.type==="single"&&N!==ee.target)??A[0];L.repair(w.id,1),A.splice(A.indexOf(w),1),ee.target===w&&(ee.target=null),_=w.f}ne.f=_,C(1),n.audio.sfx("beam"),n.camera.shake(.12),ne.direct?(ne.wait=.18,ne.fly=-1):(ne.wait=.25,ne.fly=0,Ce.copy(x),S(L,ne.f,H),O.material.opacity=1,M.emit(x,e?10:20,{speed:1.1,life:.9,color:10479871,size:.09}))}function j(){const B=L.breakAt(ne.f,ne.type);A.push({id:B,f:ne.f,type:ne.type,k:0,state:"open"}),U(),n.audio.sfx("dnaBreak"),ne.type==="double"&&n.renderer.flash(16751200,.18),M.emit(S(L,ne.f,o),e?8:16,{speed:.9,life:1,color:ne.type==="double"?16747088:16765056,size:.09}),ne.direct&&!ne.saidDirect&&(ne.saidDirect=!0,n.caption("m6.ui.cap_direct",7)),!ne.direct&&!ne.saidIndirect&&(ne.saidIndirect=!0,n.caption("m6.ui.cap_indirect",8)),ne.busy=!1,V.visible=!1}function ie(B,_){O.material.opacity=Sn(O.material.opacity,0,3,B),P.rotation.y=Math.sin(_*.5)*.4,P.position.y=x.y+Math.sin(_*.9)*.06,ne.busy&&(ne.wait>0?ne.wait-=B:ne.fly<0?j():(ne.fly=Math.min(1,ne.fly+B/.95),V.visible=!0,V.position.lerpVectors(Ce,H,gt(ne.fly)),V.position.y+=Math.sin(ne.fly*Math.PI)*.5,ne.fly>=1&&j()));const w=ee;!w.target&&A.filter(z=>z.type==="single").length>=3&&(w.target=A.find(z=>z.type==="single")??null);const N=w.target?L.pointAt(w.target.f,o).applyEuler(L.group.rotation).add(a.set(.85,0,.45)):o.copy(w.home);w.prop.group.position.lerp(N,1-Math.exp(-2.6*B)),w.target&&w.prop.group.position.distanceTo(N)<.2&&(w.target.k+=B/1.5,L.repair(w.target.id,Math.min(1,w.target.k)),w.target.k>=1&&(A.splice(A.indexOf(w.target),1),w.target=null,U(),n.audio.sfx("release",{gain:.6})))}function pe(B,_,w,N){const z=new rt,X=new rt;z.position.set(B,-1.6,0);const ge=i.add(Us({radius:.42,length:5.2,seed:_}));z.add(ge.group,X);const Ae=[];for(let We=0;We<w;We++){const Ge=r(We%2?-1.25:1.25,-1.8+We*1.7,.6),at=i.add(Eu({radius:.36,seed:_*10+We,color:6277018,lobes:6}));at.group.position.copy(Ge),X.add(at.group),Ae.push({prop:at,home:Ge,target:null,t:0})}return v.add(z),{dna:ge,holder:z,enzymes:Ae,enzGroup:X,breaks:[],pending:[],good:N,clock:0}}const we=pe(-2.4,14,3,!0),Le=pe(2.4,15,1,!1),je=i.add(fn({kind:"healthy",radius:.95,seed:14,detail:2})),ze=i.add(fn({kind:"cancer",radius:.95,seed:15,detail:2}));je.group.position.set(-2.4,2.5,0),ze.group.position.set(2.4,2.5,0),v.add(je.group,ze.group);const _e={fired:!1,divide:-1,done:!1},K=[{f:.14,type:"single"},{f:.3,type:"double"},{f:.44,type:"single"},{f:.58,type:"single"},{f:.72,type:"double"},{f:.88,type:"single"}];function ot(B){B.dna.clearMarks(),B.breaks.length=0,B.pending.length=0,B.clock=0;for(const _ of B.enzymes)_.target=null,_.t=0}function it(){ot(we),ot(Le),_e.fired=!1,_e.divide=-1,_e.done=!1;for(const B of[je,ze])B.state.dividing=0,B.state.apoptosis=0,B.state.active=0;re()}const Pe=B=>B.pending.length===0&&B.breaks.every(_=>_.state==="failed"),Re=(B,_)=>B.breaks.filter(w=>!_||w.type===_).length;function qe(B,_){for(B.clock+=_;B.pending.length&&B.pending[0].at<=B.clock;){const w=B.pending.shift();B.breaks.push({id:B.dna.breakAt(w.f,w.type),f:w.f,type:w.type,k:0,state:"open"}),M.emit(S(B.dna,w.f,o),e?6:12,{speed:.8,life:.9,color:w.type==="double"?16747088:16765056,size:.09}),B===we&&n.audio.sfx("dnaBreak",{gain:.7})}for(const w of B.enzymes){w.target||(w.target=B.breaks.find(X=>X.state==="open")??null,w.target&&(w.target.state="fixing",w.t=0));const N=w.target?B.dna.pointAt(w.target.f,o).add(a.set(w.home.x>0?.75:-.75,0,.4)):o.copy(w.home);w.prop.group.position.lerp(N,1-Math.exp(-3*_));const z=w.target;!z||w.prop.group.position.distanceTo(N)>.2||(z.type==="double"&&!B.good?(w.t+=_,B.dna.repair(z.id,.42*Math.sin(Math.PI*Math.min(1,w.t/2.4))),w.t>=2.4&&(B.dna.repair(z.id,0),z.state="failed",w.target=null)):(z.k+=_/(z.type==="double"?2.6:B.good?1.2:1.4),B.dna.repair(z.id,Math.min(1,z.k)),z.k>=1&&(B.breaks.splice(B.breaks.indexOf(z),1),w.target=null,B===we&&n.audio.sfx("release",{gain:.5}))))}}function $e(){if(!_e.fired){_e.fired=!0,C(1),n.audio.sfx("beam"),n.camera.shake(.15);for(const B of[we,Le])B.clock=0,K.forEach((_,w)=>B.pending.push({at:.25+w*.16,f:_.f,type:_.type}));n.caption("m6.ui.cap_race",9)}}let I=null,E=null;const te=r(-2.4,3.85,0),oe=r(2.4,3.85,0);function re(){I?.remove(),E?.remove(),I=E=null,_e.divide>2.4&&(I=n.label("m6.ui.fate_ok",()=>te,{tone:"good"})),_e.divide>2.4&&(E=n.label("m6.ui.fate_dead",()=>oe,{tone:"bad"}))}function ce(B){if(qe(we,B),qe(Le,B),_e.divide<0)return;const _=_e.divide;_e.divide+=B,je.state.dividing=gt(lt(_e.divide/3.2)),ze.state.dividing=.56*gt(lt(_e.divide/1.8)),ze.state.active=gt(Wt(_e.divide,1.4,2.2)),ze.state.apoptosis=lt((_e.divide-2.2)/3),_<2.2&&_e.divide>=2.2&&n.audio.sfx("apoptosis"),_<2.4&&_e.divide>=2.4&&re(),_<3.2&&_e.divide>=3.2&&n.audio.sfx("divide"),_e.divide>5.4&&!_e.done&&(_e.done=!0,n.caption("m6.ui.cap_fate",9))}const Te=new Fo({kind:"cancer",count:e?50:90,cellRadius:.36,spread:2,seed:31}),be=new Fo({kind:"healthy",count:e?70:125,cellRadius:.4,spread:4.7,hollow:2.35,cutFront:.7,seed:32});m.add(Te.group,be.group),i.add(Te),i.add(be);const Ue=new Uint8Array(be.n);let st=0;for(let B=0;B<be.n;B++){const _=be.pos[B*3+1],w=be.pos[B*3+2];_*_+w*w<za*za&&(Ue[B]=1,st++)}const Me=1.5;let Ie=0;for(let B=0;B<Te.n;B++)Math.hypot(Te.pos[B*3],Te.pos[B*3+1],Te.pos[B*3+2])<Me&&(Te.flag[B]=1,Ie++);const Fe=Te.flag.slice(),Oe=new dt(new Tn(Me+.15,28,20),new on({color:5205247,transparent:!0,opacity:.1,blending:cn,depthWrite:!1}));Oe.visible=!1,m.add(Oe);const Ee={running:!1,i:0,n:1,d:16,t:0,hit:!1,hypoxic:!1,rng:new It(1),done:null},Ke=()=>{let B=0;for(let _=0;_<be.n;_++)Ue[_]&&be.goal[_]>0&&B++;return B};function de(B){Oe.visible=B;for(let _=0;_<Te.n;_++)Fe[_]&&Te.setTint(_,B?.3:1,B?5:1,B?6.5:1)}function Qe(B){Te.reset(),be.reset(),Te.flag.set(Fe),Ee.running=!1,Ee.i=0,Ee.hypoxic=B,de(B)}function Y(B,_,w,N,z){Qe(w),Object.assign(Ee,{running:!0,i:0,n:B,d:_,t:0,hit:!1,hypoxic:w,rng:new It(N),done:z})}function Ne(B){if(!Ee.running)return;const _=Ee,w=_.n===1;if(_.t===0&&(C(1),n.audio.sfx("beam",{gain:w?1:.7}),w&&(n.camera.shake(.4),n.renderer.flash(12574975,.25))),_.t+=B,!_.hit&&_.t>=.4){_.hit=!0;let N=0;for(let z=0;z<Te.n;z++){if(Te.goal[z]<=0)continue;const X=_.hypoxic&&Fe[z]?_.d/wi.hypoxicFactor:_.d;_.rng.chance(1-Math.exp(-(wi.aT*X+wi.bT*X*X)))&&(Te.setGoal(z,0),Te.setTint(z,.3,.3,.3),N++)}for(let z=0;z<be.n;z++)!Ue[z]||be.goal[z]<=0||(_.rng.chance(1-Math.exp(-(wi.aH*_.d+wi.bH*_.d*_.d)))?(be.setGoal(z,0),be.setTint(z,.3,.3,.3),N++):(be.setTint(z,1.7,1.2,.6,!0),be.setTint(z,1,1,1)));N&&n.audio.sfx("apoptosis",{gain:.4})}if(_.t>=(w?2.2:1.25)&&(_.i++,_.t=0,_.hit=!1,_.i>=_.n)){_.running=!1;const N=_.done;_.done=null,N?.()}}const se={single:null,fractions:null,oxic:null,hypoxic:null},xe={core:"oxic"},fe=qx(e);p.add(fe.group);const J={fails:0,deliveries:0,delivered:!1,usedSuggest:!1};function me(){const B=fe.beams[fe.selected];n.controls([{kind:"choice",id:"beam",label:"m6.ui.beam_pick",value:String(fe.selected),options:[{id:"0",label:"m6.ui.beam1"},{id:"1",label:"m6.ui.beam2"},{id:"2",label:"m6.ui.beam3"}],onChange:_=>{fe.selected=Number(_),me()}},{kind:"slider",id:"angle",label:"m6.ui.angle",min:0,max:355,step:5,value:B.angle,format:_=>n.t("m6.ui.deg",{n:s(_)}),onChange:_=>{B.angle=_,fe.refresh()}},{kind:"slider",id:"intensity",label:"m6.ui.intensity",min:0,max:mt.maxIntensity,step:1,value:B.intensity,format:_=>_>0?s(_):n.t("m6.ui.off"),onChange:_=>{B.intensity=_,fe.refresh()}},{kind:"button",id:"deliver",label:"m6.ui.deliver",primary:!0,enabled:()=>!fe.delivering,onPress:Je},{kind:"button",id:"suggest",label:"m6.ui.suggest",enabled:()=>J.fails>=3&&!fe.delivering&&!J.delivered,onPress:ft}])}function Je(){fe.delivering||(n.audio.sfx("beam"),fe.deliver(()=>{J.deliveries++;const B=fe.score;B.ok?(n.audio.sfx("objective"),n.caption(B.healthyPeak>mt.pathWarn?"m6.ui.cap_plan_ok_hot":"m6.ui.cap_plan_ok",10),!J.delivered&&!J.usedSuggest&&n.achieve("m6_planner"),J.delivered=!0):(J.fails++,n.audio.sfx("warning",{gain:.6}),n.toast(B.oar>mt.oarLimit?"m6.ui.toast_oar":"m6.ui.toast_low","warn"),J.fails===3&&n.caption("m6.ui.cap_hint",8))}))}function ft(){Bx.forEach((B,_)=>{fe.beams[_].angle=B.angle,fe.beams[_].intensity=B.intensity}),J.usedSuggest=!0,fe.refresh(),me(),n.toast("m6.ui.toast_suggest","neutral"),Je()}const Xe=[],Ye=(B,_,w)=>{const N=n.label(B,typeof _=="function"?_:()=>_,w);return Xe.push(N),N};function Mt(){for(const B of Xe)B.remove();Xe.length=0,I?.remove(),E?.remove(),I=E=null,n.controls([]),n.readouts([]),n.compare(null),n.caption(null),n.panel(null),b.group.visible=!1,y.idle=0,y.level=0,M.clear()}function St(B,_,w=1.8,N=0){n.camera.free=!1,n.camera.flyTo(B,_,w,{arc:N}).then(()=>{n.camera.free=!0})}function Se(B){for(const _ of[g,v,m,p])_.visible=_===B}Se(g);const Be={enz:0,core:0};let wt=!1;const De=[],yt=new T,_t=new T,Vt=new T;let Nt=null,rn=null,Xt=null;const tn=()=>n.t("m6.ui.none");return{group:t,steps:[{id:"photon",enter:()=>{Se(g),R(r(-9,.3,.2),1.5,.22),n.inspect.add({id:"beam",object:$,evidence:"simplified",distance:5,enabled:()=>g.visible}),n.inspect.add({id:"radical",object:P,distance:2.6,enabled:()=>g.visible,anchor:()=>x.clone(),highlight:B=>{O.material.opacity=Math.max(O.material.opacity,.7*B)}}),n.inspect.add({id:"ssb",object:k,distance:3,enabled:()=>g.visible&&k.visible,anchor:()=>k.getWorldPosition(new T)}),n.inspect.add({id:"dsb",object:q,distance:3,enabled:()=>g.visible&&q.visible,anchor:()=>q.getWorldPosition(new T)}),n.inspect.add({id:"repairEnzyme",object:ee.prop.group,distance:2.4,enabled:()=>g.visible,highlight:B=>{Be.enz=B}}),St(r(.6,.8,11),r(0,.2,0),2.2,1.5),Ye("m6.ui.lbl_beam",r(-5.4,1.35,.2),{evidence:"simplified"}),Ye("m6.ui.lbl_water",r(x.x,x.y+.75,x.z)),Ye("m6.ui.lbl_enzyme",()=>Vt.copy(ee.prop.group.position).setY(ee.prop.group.position.y+.6)),Nt=Ye("m6.ui.lbl_ssb",()=>(k.getWorldPosition(yt),yt.x-=1.1,yt.y+=.25,yt),{tone:"warn"}),rn=Ye("m6.ui.lbl_dsb",()=>(q.getWorldPosition(_t),_t.x+=1.1,_t.y+=.25,_t),{tone:"bad"}),n.controls([{kind:"button",id:"fire",label:"m6.ui.fire",primary:!0,enabled:()=>!ne.busy,onPress:Q}]),n.readouts([{label:"m6.ui.r_pulses",value:()=>s(ne.pulses)},{label:"m6.ui.r_ssb",value:()=>s(A.filter(B=>B.type==="single").length),tone:()=>"warn"},{label:"m6.ui.r_dsb",value:()=>s(A.filter(B=>B.type==="double").length),tone:()=>A.some(B=>B.type==="double")?"bad":"neutral"}]),n.caption("m6.ui.cap_photon",8),n.audio.music("explore")},update:(B,_)=>{ie(B,_),Nt?.setVisible(k.visible),rn?.setVisible(q.visible)},progress:()=>(Math.min(ne.pulses,3)/3+n.inspect.count(["beam","radical","ssb","dsb"]))/5,exit:()=>{Mt(),Nt=rn=null,V.visible=!1,ne.busy=!1}},{id:"repair",evidence:"simplified",enter:()=>{Se(v),it(),R(r(-10.5,-1.6,0),4.4,.1),n.inspect.add({id:"repairEnzyme",object:we.enzGroup,distance:4.5,enabled:()=>v.visible,anchor:()=>r(-2.4,-1.6,.5),highlight:B=>{Be.enz=B}}),St(r(-.9,1.4,17),r(-.9,1.4,0),2,1.2),Ye("m6.ui.lbl_healthy",r(-2.4,1.3,0),{tone:"good"}),Ye("m6.ui.lbl_tumourcell",r(2.4,1.3,0),{tone:"bad"}),Ye("m6.ui.lbl_repair_full",r(-2.4,-4.55,.6)),Ye("m6.ui.lbl_repair_poor",r(2.4,-4.55,.6),{evidence:"simplified"}),n.controls([{kind:"button",id:"fire",label:"m6.ui.fire_both",primary:!0,enabled:()=>!_e.fired,onPress:$e},{kind:"button",id:"divide",label:"m6.ui.divide",enabled:()=>_e.fired&&Pe(we)&&Pe(Le)&&_e.divide<0,onPress:()=>{_e.divide=0,n.audio.sfx("pulse")}},{kind:"button",id:"reset",label:"m6.ui.reset",enabled:()=>_e.done,onPress:()=>{const B=_e.done;it(),wt=wt||B}}]),n.readouts([{label:"m6.ui.r_healthy_breaks",value:()=>_e.fired?s(Re(we)):tn(),tone:()=>_e.fired&&Re(we)===0&&Pe(we)?"good":"neutral"},{label:"m6.ui.r_tumour_breaks",value:()=>_e.fired?s(Re(Le)):tn(),tone:()=>_e.fired&&Pe(Le)?"bad":"neutral"},{label:"m6.ui.r_tumour_dsb",value:()=>_e.fired?s(Re(Le,"double")):tn(),tone:()=>_e.fired?"bad":"neutral"}]),n.audio.music("tension")},update:B=>ce(B),progress:()=>wt||_e.done?1:(_e.fired?.35:0)+(_e.fired&&Pe(we)&&Pe(Le)?.3:0),exit:Mt},{id:"fractions",evidence:"simplified",enter:()=>{Se(m),Qe(!1),R(r(-9.5,0,0),za*2,.1),St(r(0,1.6,15.5),r(0,0,0),2,1.5),Ye("m6.ui.lbl_tumour",r(0,2.5,0),{tone:"bad"}),Ye("m6.ui.lbl_inbeam",r(3.9,-.2,.5)),Ye("m6.ui.lbl_outside",r(0,4.9,0),{tone:"good"}),Ye("m6.ui.lbl_beam",r(-7.2,2.9,0),{evidence:"simplified"});const B=N=>!Ee.running&&(!N||se.single!==null&&se.fractions!==null),_=N=>()=>{if(Ee.running)return;const z=N==="single"?1:wi.fractions;Y(z,wi.total/z,!1,N==="single"?611:612,()=>{se[N]={t:Te.count(),h:Ke()},n.audio.sfx("scan"),n.caption(se.single&&se.fractions?"m6.ui.cap_fractions_both":N==="single"?"m6.ui.cap_single_done":"m6.ui.cap_fractions_done",10)})};n.controls([{kind:"button",id:"single",label:"m6.ui.run_single",primary:!0,enabled:()=>B(se.single!==null),onPress:_("single")},{kind:"button",id:"fractions",label:"m6.ui.run_fractions",primary:!0,enabled:()=>B(se.fractions!==null),onPress:_("fractions")}]);const w=N=>N?n.t("m6.ui.result",{tumour:s(N.t),healthy:s(N.h)}):tn();n.readouts([{label:"m6.ui.r_fraction",value:()=>Ee.running?n.t("m6.ui.of",{n:s(Ee.i+1),total:s(Ee.n)}):tn()},{label:"m6.ui.r_tumour_left",value:()=>n.t("m6.ui.of",{n:s(Te.count()),total:s(Te.n)})},{label:"m6.ui.r_healthy_left",value:()=>n.t("m6.ui.of",{n:s(Ke()),total:s(st)})},{label:"m6.ui.r_res_single",value:()=>w(se.single)},{label:"m6.ui.r_res_fractions",value:()=>w(se.fractions),tone:()=>se.fractions?"good":"neutral"}]),n.audio.music("tension")},update:B=>Ne(B),progress:()=>(se.single?.5:0)+(se.fractions?.5:0),exit:()=>{Mt(),Ee.running=!1,Ee.done=null}},{id:"plan",evidence:"simplified",enter:()=>{Se(p),fe.refresh(),n.inspect.add({id:"target",object:fe.targetPick,distance:5,enabled:()=>p.visible,highlight:B=>{fe.highlight.target=B}}),n.inspect.add({id:"oar",object:fe.oarPick,distance:5,enabled:()=>p.visible,highlight:B=>{fe.highlight.oar=B}}),n.inspect.add({id:"linac",object:fe.heads,distance:5.5,enabled:()=>p.visible,anchor:()=>fe.headPosition(fe.selected,new T),highlight:B=>{fe.highlight.heads=B}}),St(r(-.7,.5,19),r(-.7,.5,0),2.2,1.5),Ye("m6.ui.lbl_target",r(mt.tumour.x+.9,mt.tumour.y-1,.1),{tone:"bad"}),Ye("m6.ui.lbl_oar",r(mt.oar.x-.6,mt.oar.y-.75,.1),{tone:"warn"}),["m6.ui.beam1","m6.ui.beam2","m6.ui.beam3"].forEach((B,_)=>{const w=new T,N=Ye(B,()=>fe.headPosition(_,w));De[_]=N}),me(),n.readouts([{label:"m6.ui.r_tumour_dose",value:()=>n.t("m6.ui.dose_min",{n:s(fe.score.tumour),target:s(mt.target)}),tone:()=>fe.score.tumour>=mt.target?"good":"bad"},{label:"m6.ui.r_oar_dose",value:()=>n.t("m6.ui.dose_max",{n:s(fe.score.oar),limit:s(mt.oarLimit)}),tone:()=>fe.score.oar<=mt.oarLimit?"good":"bad"},{label:"m6.ui.r_path_dose",value:()=>s(fe.score.healthyPeak),tone:()=>fe.score.healthyPeak>mt.pathWarn?"warn":"neutral"},{label:"m6.ui.r_deliveries",value:()=>s(J.deliveries)}]),n.caption("m6.ui.cap_plan",9),n.audio.music("explore")},update:()=>{fe.beams.forEach((B,_)=>De[_]?.setVisible(B.intensity>0))},progress:()=>J.delivered?1:(fe.score.tumour>=mt.target?.3:0)+(fe.score.oar<=mt.oarLimit?.3:0),exit:()=>{Mt(),De.length=0}},{id:"oxygen",evidence:"simplified",enter:()=>{Se(m),xe.core="oxic",Qe(!1),R(r(-9.5,0,0),za*2,.1),n.inspect.add({id:"hypoxic",object:Oe,distance:5,enabled:()=>m.visible&&Oe.visible,anchor:()=>r(0,0,0),highlight:N=>{Be.core=N}}),St(r(0,1.6,15.5),r(0,0,0),2,1.5),Ye("m6.ui.lbl_field",r(4,-.2,.5),{tone:"warn"}),Ye("m6.ui.lbl_outside",r(0,4.9,0),{tone:"good"}),Xt=Ye("m6.ui.lbl_core",r(0,1.9,.5)),Xt.setVisible(!1);const B=N=>!Ee.running&&(!N||se.oxic!==null&&se.hypoxic!==null),_=N=>()=>{Ee.running||(xe.core=N,Xt?.setVisible(N==="hypoxic"),Y(wi.fractions,wi.total/wi.fractions,N==="hypoxic",N==="hypoxic"?622:621,()=>{se[N]=Te.count(),n.audio.sfx("scan"),n.caption(N==="hypoxic"?"m6.ui.cap_hypoxic_done":"m6.ui.cap_oxic_done",10)}))};n.controls([{kind:"button",id:"oxic",label:"m6.ui.run_oxic",primary:!0,enabled:()=>B(se.oxic!==null),onPress:_("oxic")},{kind:"button",id:"hypoxic",label:"m6.ui.run_hypoxic",primary:!0,enabled:()=>B(se.hypoxic!==null),onPress:_("hypoxic")}]);const w=N=>N===null?tn():s(N);n.readouts([{label:"m6.ui.r_fraction",value:()=>Ee.running?n.t("m6.ui.of",{n:s(Ee.i+1),total:s(Ee.n)}):tn()},{label:"m6.ui.r_tumour_left",value:()=>n.t("m6.ui.of",{n:s(Te.count()),total:s(Te.n)})},{label:"m6.ui.r_core_cells",value:()=>xe.core==="hypoxic"?s(Ie):s(0)},{label:"m6.ui.r_res_oxic",value:()=>w(se.oxic),tone:()=>se.oxic!==null?"good":"neutral"},{label:"m6.ui.r_res_hypoxic",value:()=>w(se.hypoxic),tone:()=>se.hypoxic?"bad":"neutral"}]),n.caption("m6.ui.cap_oxygen",9),n.audio.music("tension")},update:B=>Ne(B),progress:()=>(se.oxic!==null?.5:0)+(se.hypoxic!==null?.5:0),exit:()=>{Mt(),Xt=null,Ee.running=!1,Ee.done=null}}],quiz:[{id:"indirect",options:3,correct:1},{id:"doublebreak",options:3,correct:0},{id:"fractions",options:3,correct:2},{id:"crossing",options:3,correct:1},{id:"oxygen",options:3,correct:0}],home:{pos:r(.6,1.6,15),look:r(0,.2,0)},bounds:10,minDist:1.2,maxDist:30,look:{exposure:1.06,bloomStrength:.8,bloomThreshold:.72},background:c,fog:new yi(264205,.018),update:(B,_)=>{y.level=Sn(y.level,y.idle,2.4,B),b.setIntensity(y.level),h.follow(n.camera.target),ee.prop.group.scale.setScalar(1+.12*Be.enz),we.enzGroup.children.forEach(w=>w.scale.setScalar(1+.12*Be.enz)),Oe.material.opacity=.1+.05*Math.sin(_*1.6)+.12*Be.core,p.visible&&fe.update(B,_),i.update(B,_)},dispose:()=>{for(const B of Xe)B.remove();I?.remove(),E?.remove(),fe.dispose();for(const B of l)B.dispose();i.dispose(t)}}},to={neutral:"var(--ink)",good:"var(--good)",warn:"var(--warn)",bad:"var(--bad)"};function an(n,e){return n.style.cssText=e,n}function Nr(...n){const e=an(ue("div"),"display:flex;flex-direction:column;gap:9px;font-size:12.5px;line-height:1.4");for(const t of n)t&&e.append(t);return e}function $x(n,e){const t=an(ue("div"),"display:flex;flex-direction:column;gap:3px");return t.append(ue("span","eyebrow",n),an(ue("b","",e),"font:600 16px/1.2 var(--display)")),t}function Si(n){return an(ue("div","",n),"font:500 10.5px/1.2 var(--mono);letter-spacing:0.16em;text-transform:uppercase;color:var(--cy);border-top:1px solid var(--line);padding-top:8px")}function $i(n,e,t="neutral"){const i=an(ue("div"),"display:flex;flex-direction:column;gap:1px");return i.append(an(ue("span","",n),"font:500 10.5px/1.3 var(--mono);letter-spacing:0.08em;text-transform:uppercase;color:var(--dim)"),an(ue("span","",e),`color:${to[t]}`)),i}function Ba(n,e,t,i){const s=an(ue("div"),`display:flex;flex-direction:column;gap:2px;padding-inline-start:8px;border-inline-start:2px solid ${t?to[i]:"var(--line)"}`);return s.append(an(ue("span","",n),"font:500 10.5px/1.3 var(--mono);letter-spacing:0.08em;text-transform:uppercase;color:var(--dim)")),s.append(an(ue("b","",e),`font-weight:600;color:${t?to[i]:"var(--dim)"}`)),t&&s.append(an(ue("span","",t),"color:#c9dce3")),s}function Ti(n,e=!1){return an(ue("p","",n),`margin:0;color:${e?"var(--dim)":"#c9dce3"}`)}function Yx(n){return an(ue("p","",n),"margin:0;font-size:11.5px;color:var(--warn);border-top:1px solid var(--line);padding-top:8px")}function nf(n,e,t){const i=an(ue("p"),"margin:0;color:#c9dce3");return i.append(an(ue("b","",n),`color:${to[t]};font:600 10.5px/1.3 var(--mono);letter-spacing:0.1em;text-transform:uppercase;margin-inline-end:6px`),ue("span","",e)),i}function _c(n,e,t,i){const s=an(ue("div"),"display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center");s.append(an(ue("span","",n),"color:var(--dim)"));const r=an(ue("span"),"display:flex;gap:3px;align-items:center");if(e===null)r.append(an(ue("span","",i),"font:500 10.5px/1 var(--mono);letter-spacing:0.08em;text-transform:uppercase;color:var(--warn)"));else for(let o=0;o<4;o++)r.append(an(ue("i"),`display:block;width:16px;height:6px;border-radius:2px;background:${o<e?to[t]:"rgba(255,255,255,0.12)"}`));return r.setAttribute("role","img"),r.setAttribute("aria-label",e===null?i:`${e}/4`),s.append(r),s}function Kx(n,e,t){const i=an(ue("span",`badge ev-${n}`,e),"align-self:flex-start");return i.title=t,i}function Jx(n){const e=an(ue("div"),"display:flex;flex-direction:column;gap:5px");for(const t of n){const i=an(ue("button",`btn small${t.selected?" on":""}`,t.label),`line-height:1.3;${t.visited?"border-inline-start:3px solid var(--good)":"border-inline-start:3px solid transparent"}`);i.type="button",i.setAttribute("aria-pressed",String(t.selected)),i.addEventListener("click",t.onPress),e.append(i)}return e}function sf(n,...e){const t=an(ue("div"),`display:flex;flex-direction:column;gap:7px;padding:9px 10px;border:1px solid var(--line);border-inline-start:2px solid ${n==="neutral"?"var(--cy)":to[n]};border-radius:4px;background:rgba(95,227,255,0.04)`);return t.append(...e),t}const Zx={A:{targeted:{kill:[.95,.9,0],stress:.25,engage:0,regrow:.3},immuno:{kill:[.08,.08,.08],stress:.28,engage:.5,regrow:0},chemo:{kill:[.55,.55,.5],stress:.8,engage:0,regrow:0},trial:{kill:[0,0,0],stress:0,engage:0,regrow:0,unknown:!0}},B:{targeted:{kill:[.03,.03,.03],stress:.25,engage:0,regrow:0},immuno:{kill:[.86,.86,.8],stress:.28,engage:1,regrow:0},chemo:{kill:[.5,.5,.5],stress:.8,engage:0,regrow:0},trial:{kill:[0,0,0],stress:0,engage:0,regrow:0,unknown:!0}}},yc=new he(Jn.cancer),ns=n=>{const e=new he(n);return e.setRGB(e.r/yc.r,e.g/yc.g,e.b/yc.b)},Qx={A:[new he(1,1,1),ns(14245946),ns(8015824)],B:[ns(12079674),ns(13204021),ns(11027558)]},eM=ns(11565610),tM=ns(9412808),nM=ns(5920096),iM=ns(7315640),sM=new he(1.25,.8,.42),rM=new he(.8,.85,.95),oM=new he(1.25,1.3,1.1),Va=0,bc=1,rf=2,of=3,af=4;function aM(n,e=7){const t=new It(e),i=new rt;i.name="specimen";const s=n?110:200,r=Math.cbrt(s/200),o=n?28:56,a=n?13:26,l=n?20:40,c=.3,u=[],h=2.5*r,d=2*r,f=2.2*r,g=.5*.5;for(let J=0;u.length<s&&J<s*400;J++){const me=new T(t.range(-1,1),t.range(-1,1),t.range(-1,1));if(me.lengthSq()>1)continue;me.set(me.x*h,me.y*d,me.z*f);let Je=!0;for(const ft of u)if(ft.distanceToSquared(me)<g){Je=!1;break}Je&&u.push(me)}const v=u.length,m=new T(1.45,.85,1.3).multiplyScalar(r),p=new T(-1.5,-.5,.9).multiplyScalar(r),M=u.map((J,me)=>({i:me,d:J.distanceToSquared(m)})).sort((J,me)=>J.d-me.d),b=new Uint8Array(v),y=Math.max(6,Math.round(v*.07));for(let J=0;J<y;J++)b[M[J].i]=2;const R=u.map((J,me)=>({i:me,d:J.distanceToSquared(p)})).filter(J=>b[J.i]!==2).sort((J,me)=>J.d-me.d),C=Math.round(v*.26);for(let J=0;J<C&&J<R.length;J++)b[R[J].i]=1;const L=m.clone().normalize(),A=[];for(let J=0;A.length<o&&J<o*600;J++){const me=new T(t.range(-1,1),t.range(-1,1),t.range(-1,1));if(me.lengthSq()>1||me.lengthSq()<.01||(me.normalize(),me.dot(L)<-.15))continue;const Je=m.clone().addScaledVector(me,t.range(.55,2.1)*r);let ft=!0;const Xe=J>o*300?.3*.3:.47*.47;for(const Ye of u)if(Ye.distanceToSquared(Je)<Xe){ft=!1;break}if(ft){for(const Ye of A)if(Ye.distanceToSquared(Je)<Xe){ft=!1;break}}ft&&A.push(Je)}A.sort((J,me)=>J.distanceToSquared(m)-me.distanceToSquared(m));const S=[],x=[];for(let J=0;J<v;J++)(b[J]===2?x:S).push(J);const P=S.length,O=x.length,V=A.length,F=P+O+V,W=new Float32Array(F*3),$=new Float32Array(F),Z=new Float32Array(F),k=new Float32Array(F),q=new Float32Array(F),U=new Uint8Array(F),ee=new Uint8Array(F),ne=new Uint8Array(F),Ce=new Uint8Array(F),H=new Float32Array(F),Q=new Float32Array(F),j=(J,me,Je)=>{W[J*3]=me.x,W[J*3+1]=me.y,W[J*3+2]=me.z,$[J]=t.range(.86,1.14),Z[J]=t.next(),k[J]=t.next(),q[J]=t.range(0,Math.PI*2),U[J]=Je,Ce[J]=t.chance(.1)?1:0};S.forEach((J,me)=>j(me,u[J],b[J])),x.forEach((J,me)=>j(P+me,u[J],2)),A.forEach((J,me)=>j(P+O+me,J,2));const ie=P+O,pe=si("cancer",P,{radius:c,seed:e+1}),we=si("cancer",O+V,{radius:c,seed:e+2});i.add(pe.group,we.group);const Le=si("healthy",l,{radius:.3,seed:e+3}),je=new T(-.74,-.27,-.61).normalize(),ze=4.7,_e=n?.42:.56,K=[],ot=new Float32Array(l),it=new Float32Array(l),Pe=new un().setFromUnitVectors(new T(0,1,0),je);for(let J=0;J<l;J++){const me=1-(J+.5)/l*(1-Math.cos(_e)),Je=Math.sqrt(1-me*me),ft=J*2.399963;K.push(new T(Math.cos(ft)*Je,me,Math.sin(ft)*Je).applyQuaternion(Pe).multiplyScalar(ze+t.range(-.12,.12))),ot[J]=t.next()}const Re=je.clone().multiplyScalar(ze);i.add(Le.group);const qe=si("tcell",a,{radius:.32,seed:e+4}),$e=[],I=new Float32Array(a),E=new Float32Array(a),te=new Int32Array(a).fill(-1),oe=new Float32Array(a);for(let J=0;J<a;J++){const me=new T(t.range(-1,1),t.range(-.5,1),t.range(-.4,1)).normalize();$e.push(me.multiplyScalar(t.range(3.3,4.1)*Math.max(r,.9))),oe[J]=t.range(0,Math.PI*2)}i.add(qe.group);let re="A",ce=null,Te=null,be=0,Ue=1,st=0,Me=1/0,Ie=0,Fe=0,Oe=0;const Ee={tumour:0,resistant:0,stressed:0,activeT:0},Ke={main:0,minor:0,healthy:0,tcells:0},de=4.2,Qe=new T,Y=new he,Ne=new T,se=()=>{for(let J=0;J<F;J++){const me=J>=ie;ee[J]=me?of:Va,H[J]=me?0:1,ne[J]=0}be=0,st=0,Me=1/0},xe=()=>{const J=Math.round(Oe*(Te?.engage??0));let me=0;for(let Je=0;Je<a;Je++){if(E[Je]=Je<J?1:0,Je>=J)continue;let ft=-1;for(let Xe=0;Xe<P&&ft<0;Xe++,me=(me+37)%P)ne[me]&&(ft=me);ft<0&&(ft=Je*53%P),me=(me+37)%P,te[Je]=ft}};se();const fe={group:i,main:pe,minor:we,healthy:Le,tcells:qe,minorCentre:m,cloneCentre:p,healthyCentre:Re,glow:Ke,counts:Ee,stainGoal:0,deaths:0,births:0,get unknown(){return!!Te?.unknown},setCase(J){re=J,Oe=J==="A"?Math.round(a*.4):a,fe.apply(null)},apply(J,me=!1){if(ce=J,Te=J?Zx[re][J]:null,se(),Fe=Te?.stress??0,Te){for(let Je=0;Je<ie;Je++)ne[Je]=Z[Je]<Te.kill[U[Je]]?1:0,Q[Je]=(J==="immuno"?1.6:.5)+k[Je]*(de-1.9);!me&&Te.regrow>0&&(st=Te.regrow,Me=de+.4)}xe()},advance(){(Me===1/0||st<1)&&(st=1,Me=Math.min(Me,be))},setCompare(J){Ue=lt(J)},responded(){return ce?lt(be/de):0},regrown(){if(V===0)return 1;let J=0;for(let me=ie;me<F;me++)ee[me]===Va&&J++;return J/V},update(J,me){be+=J,fe.deaths=0,fe.births=0,Ie+=(fe.stainGoal-Ie)*(1-Math.exp(-2.2*J));for(let De=0;De<F;De++){const yt=ee[De];if(yt===Va)ne[De]&&be>Q[De]&&(ee[De]=bc,fe.deaths++);else if(yt===bc)H[De]=H[De]-J*1.5,H[De]<=0&&(H[De]=0,ee[De]=rf);else if(yt===of){const _t=De-ie;_t<st*V&&be>Me+_t*.11&&(ee[De]=af,fe.births++)}else yt===af&&(H[De]=H[De]+J*1.1,H[De]>=1&&(H[De]=1,ee[De]=Va))}const Je=Qx[re],ft=!!Te?.unknown,Xe=Ue;let Ye=0,Mt=0;for(let De=0;De<F;De++){const yt=De>=P,_t=yt?we:pe,Vt=yt?De-P:De,Nt=De>=ie?0:1,rn=ft&&Nt?.74+.26*Math.sin(me*1.9+q[De]):H[De],Xt=ht(Nt,rn,Xe);if(Xt<=.02){_t.setTint(Vt,16777215,0);continue}Xt>.5&&(Ye++,U[De]===2&&Mt++),Y.copy(Je[U[De]]),Ie>.01&&Y.lerp(Ce[De]?eM:tM,Ie*(Ce[De]?.95:.55)),ft?Y.lerp(iM,.55*Xe):(ee[De]===bc||ee[De]===rf)&&Y.lerp(nM,lt((1-Xt)*1.4));const tn=yt?Ke.minor:Ke.main;tn>0&&Y.multiplyScalar(1+.7*tn),Qe.set(W[De*3],W[De*3+1],W[De*3+2]),_t.setTransform(Vt,Qe,$[De]*(.25+.75*Xt)),_t.setTint(Vt,Y,1)}Ee.tumour=Ye,Ee.resistant=re==="A"?Mt:0,pe.commit(),we.commit();let St=0;const Se=1-Math.exp(-.9*J);for(let De=0;De<l;De++){const yt=lt(Fe*(.45+1*ot[De]))*(be>.6?1:0);it[De]=it[De]+(yt-it[De])*Se;const _t=it[De]*Xe;_t>.3&&St++,Y.setRGB(1,1,1).lerp(sM,_t),Ke.healthy>0&&Y.multiplyScalar(1+.6*Ke.healthy),Le.setTransform(De,K[De],1-.22*_t),Le.setTint(De,Y,1)}Ee.stressed=St,Le.commit();let Be=0;const wt=1-Math.exp(-1.3*J);for(let De=0;De<a;De++){if(De>=Oe){qe.setTint(De,16777215,0);continue}I[De]=I[De]+(E[De]*Xe-I[De])*wt;const yt=I[De],_t=$e[De],Vt=oe[De];Qe.set(_t.x+Math.sin(me*.31+Vt)*.22,_t.y+Math.sin(me*.27+Vt*1.7)*.2,_t.z+Math.cos(me*.23+Vt)*.22);const Nt=te[De];if(yt>.001&&Nt>=0){Ne.set(W[Nt*3],W[Nt*3+1],W[Nt*3+2]);const rn=Ne.length()||1;Ne.multiplyScalar((rn+c+.2)/rn),Qe.lerp(Ne,yt*yt*(3-2*yt))}yt>.5&&Be++,Y.copy(rM).lerp(oM,yt),Ke.tcells>0&&Y.multiplyScalar(1+.6*Ke.tcells),qe.setTransform(De,Qe,1),qe.setTint(De,Y,1)}Ee.activeT=Be,qe.commit()},dispose(){pe.dispose(),we.dispose(),Le.dispose(),qe.dispose()}};return fe.setCase("A"),fe}const lf=["targeted","immuno","chemo","trial"],lM={targeted:"m7.ui.stratTargeted",immuno:"m7.ui.stratImmuno",chemo:"m7.ui.stratChemo",trial:"m7.ui.stratTrial"},cM={targeted:"established",immuno:"established",chemo:"established",trial:"experimental"},uM={A:{targeted:{fit:4,burden:2,tested:4},immuno:{fit:1,burden:2,tested:3},chemo:{fit:2,burden:3,tested:4},trial:{fit:null,burden:null,tested:1}},B:{targeted:{fit:0,burden:2,tested:4},immuno:{fit:4,burden:2,tested:4},chemo:{fit:2,burden:3,tested:4},trial:{fit:null,burden:null,tested:1}}},xc={A:"targeted",B:"immuno"},hM={A:{targeted:"m7.ui.capTargeted",immuno:"m7.ui.capImmuno",chemo:"m7.ui.capChemo",trial:"m7.ui.capTrial"},B:{targeted:"m7.ui.capTargetedB",immuno:"m7.ui.capImmunoB",chemo:"m7.ui.capChemo",trial:"m7.ui.capTrial"}},Ga=["egfr","alk","pdl1"],Mc={egfr:{button:"m7.ui.testEgfr",name:"m7.ui.nameEgfr",result:"m7.ui.resEgfr",meaning:"m7.ui.meanEgfr",caption:"m7.ui.capEgfr",tone:"good"},alk:{button:"m7.ui.testAlk",name:"m7.ui.nameAlk",result:"m7.ui.resAlk",meaning:"m7.ui.meanAlk",caption:"m7.ui.capAlk",tone:"neutral"},pdl1:{button:"m7.ui.testPdl1",name:"m7.ui.namePdl1",result:"m7.ui.resPdl1",meaning:"m7.ui.meanPdl1",caption:"m7.ui.capPdl1",tone:"warn"}},cf=2.4,dM=n=>{const e=n.t,t=n.quality==="low",i=new rt,s=new hs,r=(w,N,z)=>new T(w,N,z),o=new he(330258),a=new yi(397337,.028);ri(i,{key:2.3,rim:1.2,ambient:.75,keyColor:15005439,rimColor:16748456,ambientColor:6731992});const l=new Oi(6284287,14,16,2);l.position.set(0,-2.6,.5);const c=new Oi(10473727,0,7,2);c.position.set(4.4,.6,2.2),i.add(l,c);const u=s.add(us({top:662058,bottom:198155,glow:1194581})),h=s.add(cs({count:t?110:240,radius:16,color:9428213,size:.07})),d=s.add(ls({count:t?16:34,radius:13,color:4026250,seed:71}));i.add(u.group,h.group,d.group);const f=new xi([r(-7.5,2.4,-3.6),r(-3,3.3,-3),r(1.5,2.9,-2.9),r(7.5,3.7,-2.1)]),g=s.add(bl({curve:f,radius:.62,cells:t?20:44,seed:72,exterior:!0}));i.add(g.group);const v=new rt;v.position.y=-3.3;const m=new on({color:6284287,transparent:!0,opacity:.5,blending:cn,depthWrite:!1,side:gn,fog:!1}),p=[];for(const[w,N]of[[3.9,3.95],[3.3,3.32],[2.2,2.24],[4.6,4.61]]){const z=new dt(new rl(w,N,96),m);z.rotation.x=-Math.PI/2,z.raycast=()=>{},p.push(z),v.add(z)}const M=new dt(new rl(4.15,4.3,72,1,0,Math.PI*2),new on({color:6284287,transparent:!0,opacity:.16,blending:cn,depthWrite:!1,side:gn,wireframe:!0,fog:!1}));M.rotation.x=-Math.PI/2,M.raycast=()=>{},v.add(M);const b=new on({color:5228784,transparent:!0,opacity:.035,blending:cn,depthWrite:!1,side:gn,fog:!1}),y=new dt(new Zn(3.9,3.9,7.4,64,1,!0),b);y.position.y=3.7,y.raycast=()=>{},v.add(y);const R=new on({color:10481919,transparent:!0,opacity:0,blending:cn,depthWrite:!1,side:gn,fog:!1}),C=new dt(new ki(3.6,.025,6,96),R);C.rotation.x=Math.PI/2,C.raycast=()=>{},v.add(C);const L=new rr(new Is({map:or(),color:2795736,transparent:!0,opacity:.35,blending:cn,depthWrite:!1,fog:!1}));L.scale.set(11,3.2,1),L.position.y=-.1,L.raycast=()=>{},v.add(L),i.add(v);const A=s.add(aM(t,7));i.add(A.group);const S=s.add(fn({kind:"cancer",radius:.52,seed:11,detail:2}));S.group.position.set(-.5,.5,t?2.2:2.6);const x=s.add(fn({kind:"cancer",radius:.46,seed:23,detail:1}));x.group.position.copy(A.minorCentre).multiplyScalar(1.5);const P=new _n(0,2.5),O=s.add(fn({kind:"tcell",radius:.62,seed:5,detail:2}));O.group.position.set(2.7,2.5,.8),i.add(S.group,x.group,O.group);const V=new rt;V.position.set(-3.9,.7,1.4),V.rotation.set(.25,.3,1.05);const F=qt({color:14256800,rim:13627391,rimStrength:.9,inner:16751280,innerStrength:.1,opacity:.32,transparent:!0,depthWrite:!1,roughness:.2,clearcoat:.8,seed:31}),W=new dt(new ks(.24,2.3,6,20),F);W.renderOrder=3;const $=qt({color:11544666,rim:16736154,rimStrength:.7,inner:16726618,innerStrength:.25,wobble:.02,wobbleScale:5,seed:32}),Z=new ln(new En(.12,2),$,14);{const w=new Et,N=new un,z=new T,X=new T;for(let ge=0;ge<14;ge++){const Ae=ge*2.4;X.set(Math.cos(Ae)*.09,-1.1+ge/13*2.2,Math.sin(Ae)*.09),z.setScalar(.85+ge*7%5*.08),Z.setMatrixAt(ge,w.compose(X,N,z))}Z.instanceMatrix.needsUpdate=!0}V.add(Z,W),i.add(V);let k=0;const q=s.add(Us({radius:.27,length:3.9,seed:9}));q.group.position.set(4,.3,1),q.group.rotation.set(.15,0,-.32);const U=new _n(0,3);let ee=0;q.group.scale.setScalar(.001),q.group.visible=!1,i.add(q.group);const ne=.56,Ce=()=>q.group.localToWorld(q.pointAt(ne,new T)),H=t?10:18,Q=new on({color:13213951,transparent:!0,opacity:0,blending:cn,depthWrite:!1}),j=new ln(new ki(.07,.018,5,12,Math.PI*1.3),Q,H);j.frustumCulled=!1,j.renderOrder=4,j.raycast=()=>{};const ie=new _n(0,2),pe=new Float32Array(H),we=new Float32Array(H*2);for(let w=0;w<H;w++)pe[w]=w*.618%1,we[w*2]=Math.sin(w*12.9)*.32,we[w*2+1]=Math.cos(w*7.3)*.32;const Le=new dt(new Tn(.7,12,8),new on({visible:!1}));Le.position.copy(f.getPointAt(.52)),i.add(j,Le);let je=0;const ze=s.add(lr({max:t?200:420,size:.1}));i.add(ze.group);let _e="meet",K="A",ot=null;const it=new Set;let Pe=!1;const Re={egfr:"idle",alk:"idle",pdl1:"idle"};let qe=null,$e=0,I=-1;const E={A:null,B:null},te={A:new Set,B:new Set};let oe=!1;const re={liquid:"idle",rebiopsy:"idle"};let ce=0,Te=0,be=0;const Ue=["meet","biomarkers","compare","fit","second","progression"],st=[],Me=[],Ie=(w,N)=>{Me.push({at:Te+w,fn:N})},Fe=()=>{for(const w of st)w.remove();st.length=0},Oe=(w,N,z=1.6,X=0)=>{n.camera.free=!1,n.camera.flyTo(w,N,z,{arc:X}).then(()=>{n.camera.free=!0})},Ee=(w,N=0)=>()=>{const z=i.localToWorld(w.clone());return z.y+=N,z},Ke=()=>{n.controls([]),n.readouts([]),n.compare(null),n.caption(null),n.panel(null),Fe(),Me.length=0,qe=null,I=-1},de=()=>K==="A"?"m7.ui.patientA":"m7.ui.patientB",Qe=()=>$x(e("m7.ui.fictional"),e(de())),Y=w=>{const N=K,z=[$i(e("m7.ui.rowType"),e(`m7.ui.type${N}`)),$i(e("m7.ui.rowStage"),e(`m7.ui.stage${N}`))];return w&&z.push($i(e("m7.ui.rowGoal"),e(`m7.ui.goal${N}`))),z},Ne=w=>{const N=Mc[w],z=Re[w];return Ba(e(N.name),e(z==="done"?N.result:z==="running"?"m7.ui.running":"m7.ui.pending"),z==="done"?e(N.meaning):null,N.tone)},se=w=>{const N=uM[K][w],z=cM[w],X=e("m7.ui.barUnknown");return sf(z==="experimental"?"warn":"neutral",Kx(z,e(`evidence.${z}`),e(`evidence.${z}Hint`)),_c(e("m7.ui.barBenefit"),N.fit,"good",X),_c(e("m7.ui.barBurden"),N.burden,"warn",X),_c(e("m7.ui.barEvidence"),N.tested,"neutral",X),nf(e("m7.ui.forLabel"),e(`m7.ui.${K}_${w}_for`),"good"),nf(e("m7.ui.limitsLabel"),e(`m7.ui.${K}_${w}_limits`),"warn"))},xe=(w,N)=>Jx(lf.map(z=>({label:e(lM[z]),selected:ot===z,visited:w.has(z),onPress:()=>N(z)}))),fe=w=>sf(w===xc[K]?"good":"neutral",Si(e("m7.ui.boardWeighs")),Ti(e(`m7.ui.${K}_${w}_fb`))),J=()=>{const w=Yx(e("m7.ui.notAdvice"));if(_e==="meet")n.panel(Nr(Qe(),...Y(!0),Si(e("m7.ui.tnmTitle")),Ti(e("m7.ui.tnmT")),Ti(e("m7.ui.tnmN")),Ti(e("m7.ui.tnmM")),Ti(e("m7.ui.tnmStage"),!0),w));else if(_e==="biomarkers")n.panel(Nr(Qe(),...Y(!1),Si(e("m7.ui.reportTitle")),...Ga.map(Ne),w));else if(_e==="compare")n.panel(Nr(Qe(),Si(e("m7.ui.strategiesTitle")),xe(it,ft),ot?se(ot):Ti(e("m7.ui.selectPrompt"),!0),Ti(e("m7.ui.triedCount",{n:Kt(it.size),total:Kt(lf.length)}),!0),Ti(e("m7.ui.barsNote"),!0),w));else if(_e==="fit")n.panel(Nr(Qe(),Si(e("m7.ui.factorsTitle")),$i(e("m7.ui.factorFitness"),e("m7.ui.factorFitnessA")),$i(e("m7.ui.factorIllness"),e("m7.ui.factorIllnessA")),$i(e("m7.ui.factorAge"),e("m7.ui.factorAgeA")),$i(e("m7.ui.factorWishes"),e("m7.ui.factorWishesA")),Si(e("m7.ui.pickTitle")),Ti(e("m7.ui.pickPrompt"),!0),xe(te.A,Xe),ot?fe(ot):null,w));else if(_e==="second")n.panel(Nr(Qe(),...Y(!0),Si(e("m7.ui.reportTitle")),Ba(e("m7.ui.nameMsi"),e("m7.ui.resMsi"),e("m7.ui.meanMsi"),"good"),Ba(e("m7.ui.nameKras"),e("m7.ui.resKras"),e("m7.ui.meanKras"),"warn"),Si(e("m7.ui.factorsTitle")),$i(e("m7.ui.factorFitness"),e("m7.ui.factorFitnessB")),$i(e("m7.ui.factorWishes"),e("m7.ui.factorWishesB")),Si(e("m7.ui.pickTitle")),Ti(e("m7.ui.pickPrompt"),!0),xe(te.B,Xe),ot?fe(ot):null,w));else{const N=(z,X,ge,Ae)=>Ba(e(X),re[z]==="done"?e(ge):e(re[z]==="running"?"m7.ui.running":"m7.ui.pending"),re[z]==="done"?e(Ae):null,"warn");n.panel(Nr(Qe(),...Y(!1),Si(e("m7.ui.progressTitle")),N("liquid","m7.ui.nameLiquid","m7.ui.resLiquid","m7.ui.meanLiquid"),N("rebiopsy","m7.ui.nameRebiopsy","m7.ui.resRebiopsy","m7.ui.meanRebiopsy"),w))}},me=()=>{const w=[{label:"m7.ui.readTumour",value:()=>A.unknown?e("m7.ui.unknown"):Kt(A.counts.tumour),tone:()=>A.unknown?"warn":"neutral"},{label:"m7.ui.readStress",value:()=>A.unknown?e("m7.ui.unknown"):Kt(A.counts.stressed),tone:()=>A.unknown||A.counts.stressed>(t?6:12)?"warn":"neutral"},{label:"m7.ui.readTcells",value:()=>Kt(A.counts.activeT),tone:()=>A.counts.activeT>0?"good":"neutral"}];return K==="A"&&w.splice(1,0,{label:"m7.ui.readResistant",value:()=>A.unknown?e("m7.ui.unknown"):Kt(A.counts.resistant),tone:()=>A.unknown?"warn":A.counts.resistant>(t?10:20)?"bad":"neutral"}),w},Je=w=>{ot=w,A.apply(w),A.setCompare(1),n.caption(hM[K][w],7),n.audio.sfx(w==="immuno"?"pulse":"inject"),n.compare({before:"m7.ui.compareBefore",after:"m7.ui.compareAfter",value:1,onChange:N=>{A.setCompare(N),N<.6&&(Pe=!0)}})};function ft(w){const N=!it.has(w);it.add(w),Je(w),N&&it.size===3&&(n.toast("m7.ui.toastThree","good"),n.audio.sfx("objective")),J()}function Xe(w){const N=w===xc[K];E[K]===null&&(E[K]=w,K==="A"&&N&&n.achieve("m7_tumorBoard")),te[K].has(w)||(n.toast(N?K==="B"?"m7.ui.toastSecond":"m7.ui.toastMatched":"m7.ui.toastOther",N?"good":"warn"),N&&n.audio.sfx("objective")),te[K].add(w),Je(w),J()}const Ye=w=>te[w].has(xc[w])?1:E[w]?.5:0,Mt=()=>{n.controls(Ga.map(w=>({kind:"button",id:w,label:Mc[w].button,primary:Re[w]==="idle",enabled:()=>qe===null&&Re[w]==="idle",onPress:()=>St(w)})))};function St(w){qe||Re[w]!=="idle"||(qe=w,$e=0,I=0,Re[w]="running",n.audio.sfx("scan"),Fe(),w==="egfr"?Oe(r(4.9,.9,5.6),r(4,.3,1),1.5,.6):w==="alk"?Oe(r(3.2,1.2,8.2),r(2.2,.3,.8),1.5):(Oe(r(-.6,.9,7.6),r(-.3,.3,1.2),1.5),A.stainGoal=1),J())}const Se=w=>{Re[w]="done",qe=null,n.caption(Mc[w].caption,6),n.toast("m7.ui.toastTestDone","good"),n.audio.sfx("objective"),w==="egfr"?(q.mutate(ne,16734830),n.audio.sfx("zap",{gain:.6}),ze.emit(i.worldToLocal(Ce()),26,{speed:.7,spread:1,life:1.3,color:16743050,size:.1}),st.push(n.label("m7.ui.labelMutation",Ce,{tone:"bad"}))):w==="pdl1"&&st.push(n.label("m7.ui.labelPdl1",S.group,{tone:"warn",evidence:"simplified"})),Mt(),J()},Be=()=>{n.controls([{kind:"button",id:"advance",label:"m7.ui.advance",primary:!oe,enabled:()=>!oe&&A.responded()>=1,onPress:wt},{kind:"button",id:"liquid",label:"m7.ui.liquid",primary:oe&&re.liquid==="idle",enabled:()=>qe===null&&re.liquid==="idle",onPress:()=>De("liquid")},{kind:"button",id:"rebiopsy",label:"m7.ui.rebiopsy",primary:oe&&re.rebiopsy==="idle",enabled:()=>qe===null&&re.rebiopsy==="idle",onPress:()=>De("rebiopsy")}])};function wt(){oe||(oe=!0,A.advance(),P.goal=1,ie.goal=1,n.caption("m7.ui.capRegrow",7),n.audio.sfx("warning"),n.audio.music("tension"),st.push(n.label("m7.ui.labelResistant",x.group,{tone:"bad",evidence:"simplified"})),Oe(r(4.6,2.6,8.4),r(1.6,.9,1.2),2.2,.8),Be())}function De(w){if(!(qe||re[w]!=="idle")){if(!oe||A.regrown()<.5){n.toast("m7.ui.needTime","warn");return}qe=w,$e=0,I=0,re[w]="running",n.audio.sfx("scan"),w==="liquid"?Oe(r(1.2,3.6,4.4),Le.position.clone(),1.8,.5):Oe(r(3.9,2.2,5.6),x.group.position.clone(),1.8,.5),Be(),J()}}const yt=w=>{re[w]="done",qe=null,n.toast("m7.ui.toastTestDone","good"),n.audio.sfx("objective"),w==="liquid"?(n.caption("m7.ui.capLiquid",6),st.push(n.label("m7.ui.labelCtdna",Le,{tone:"warn"}))):(n.caption("m7.ui.capRebiopsy",6),n.audio.sfx("bind",{gain:.7})),Be(),J()},_t=w=>Ue.indexOf(_e)>=Ue.indexOf(w);n.inspect.add({id:"biopsy",object:W,distance:4.2,highlight:w=>{k=w}}),n.inspect.add({id:"pathology",object:S.group,distance:2.4,highlight:w=>{S.state.highlight=w}}),n.inspect.add({id:"subclone",object:A.minor.mesh,evidence:"simplified",distance:4.2,anchor:Ee(A.minorCentre),enabled:()=>_e!=="progression"&&_e!=="second",highlight:w=>{A.glow.minor=w}}),n.inspect.add({id:"resistant",object:A.minor.mesh,distance:4.4,anchor:Ee(A.minorCentre.clone().multiplyScalar(1.25)),enabled:()=>_e==="progression"&&oe,highlight:w=>{A.glow.minor=w,x.state.highlight=w}}),n.inspect.add({id:"vessel",object:g.group,distance:5,anchor:()=>i.localToWorld(f.getPointAt(.42)),highlight:w=>{be=w}}),n.inspect.add({id:"tcell",object:O.group,distance:2.2,highlight:w=>{O.state.highlight=w,A.glow.tcells=w*.6}}),n.inspect.add({id:"dna",object:q.group,distance:4.6,enabled:()=>Re.egfr==="done"&&_e!=="second",highlight:w=>{ee=w}}),n.inspect.add({id:"pdl1",object:A.main.mesh,distance:4.4,enabled:()=>Re.pdl1==="done"&&_e==="biomarkers",highlight:w=>{A.glow.main=w*.5}}),n.inspect.add({id:"healthy",object:A.healthy.mesh,evidence:"simplified",distance:4.5,enabled:()=>_t("compare"),highlight:w=>{A.glow.healthy=w}}),n.inspect.add({id:"ctdna",object:Le,distance:3.2,enabled:()=>re.liquid==="done",highlight:w=>{je=w}});const Vt=new Et,Nt=new un,rn=new T,Xt=new T,tn=new T,ae=new Vn,B=(w,N)=>{Te+=w;for(let Ae=Me.length-1;Ae>=0;Ae--)if(Me[Ae].at<=Te){const We=Me[Ae].fn;Me.splice(Ae,1),We()}if(qe&&($e+=w,$e>=cf)){const Ae=qe;Ae==="liquid"||Ae==="rebiopsy"?yt(Ae):Se(Ae)}if(I>=0){I+=w/cf;const Ae=Math.min(1,I);C.position.y=.4+Ae*6.2,R.opacity=.75*Math.sin(Ae*Math.PI),I>=1&&(I=-1,R.opacity=0)}p[1].rotation.z=N*.05,M.rotation.z=-N*.035,m.opacity=.42+.08*Math.sin(N*.9),b.opacity=.03+.012*Math.sin(N*.6)+(qe?.02:0),S.state.markers+=((Re.pdl1==="done"&&_e==="biomarkers"?.28:0)-S.state.markers)*Math.min(1,w*2);const z=P.step(w);x.group.visible=z>.01,x.group.scale.setScalar(Math.max(.001,z)),x.state.markers+=((re.rebiopsy==="done"?1:0)-x.state.markers)*Math.min(1,w*1.5),x.state.active=re.rebiopsy==="done"?.5+.2*Math.sin(N*2):0,O.state.active+=((A.counts.activeT>0?.8:0)-O.state.active)*Math.min(1,w*2),O.group.position.y=2.5+Math.sin(N*.5)*.12,F.organic.uRimStrength.value=.9+k*1.4,V.rotation.y=.3+Math.sin(N*.2)*.08;const X=U.step(w);q.group.visible=X>.01,q.group.scale.setScalar(Math.max(.001,X*(1+.05*ee))),q.group.rotation.y=N*.22,c.intensity=X*(5+ee*6+(qe==="egfr"||qe==="alk"?5+3*Math.sin(N*9):0));const ge=ie.step(w);if(j.visible=ge>.01,j.visible){Q.opacity=ge*(.55+.4*je+(qe==="liquid"||re.liquid==="done"?.3:0));for(let Ae=0;Ae<H;Ae++){const We=(pe[Ae]+N*.035)%1;f.getPointAt(We,Xt),f.getTangentAt(We,tn),Xt.x+=tn.z*we[Ae*2],Xt.y+=we[Ae*2+1],Xt.z-=tn.x*we[Ae*2],Nt.setFromEuler(ae.set(N*.7+Ae,N*.5+Ae*2,Ae)),j.setMatrixAt(Ae,Vt.compose(Xt,Nt,rn.setScalar(Math.sin(We*Math.PI)>.08?1:0)))}j.instanceMatrix.needsUpdate=!0}s.update(w,N),ce-=w,ce<=0&&(A.deaths>0||A.births>0)&&(n.audio.sfx(A.deaths>0?"apoptosis":"divide",{gain:.35,pitch:.9+Math.random()*.3}),ce=.4),g.setPulse(58+be*30)},_=["biopsy","pathology","subclone"];return{group:i,background:o,fog:a,home:{pos:r(0,1.4,11.5),look:r(0,.1,0)},bounds:9,minDist:1.2,maxDist:22,look:{exposure:1.08,bloomStrength:.7,bloomThreshold:.74,bloomRadius:.65,vignette:.6},steps:[{id:"meet",enter:()=>{_e="meet",K="A",ot=null,n.audio.music("explore"),Oe(r(-1.6,1.3,10.4),r(-.4,.2,0),2.4,.8),st.push(n.label("m7.ui.labelBiopsy",V),n.label("m7.ui.labelSubclone",Ee(A.minorCentre,.7),{evidence:"simplified"})),J()},progress:()=>n.inspect.count(_)/_.length,exit:Ke},{id:"biomarkers",enter:()=>{_e="biomarkers",U.goal=1,Oe(r(2,1.1,10.6),r(1.3,.2,.4),2,.5),Mt(),J()},progress:()=>Ga.filter(w=>Re[w]==="done").length/Ga.length,exit:()=>{Ke(),A.stainGoal=0}},{id:"compare",evidence:"simplified",enter:()=>{_e="compare",ot=null,A.stainGoal=0,A.apply(null),A.setCompare(1),Oe(r(-.6,1.7,11.8),r(-.4,0,0),2,.5),st.push(n.label("m7.ui.labelHealthy",Ee(A.healthyCentre,.9),{evidence:"simplified"})),n.readouts(me()),J()},progress:()=>Math.min(it.size,3)/3*.8+(Pe?.2:0),exit:Ke},{id:"fit",evidence:"simplified",enter:()=>{_e="fit",ot=null,A.apply(null),A.setCompare(1),Oe(r(.4,1.5,11.4),r(0,.1,0),1.8),n.readouts(me()),J()},progress:()=>Ye("A"),exit:Ke},{id:"second",evidence:"simplified",enter:()=>{_e="second",K="B",ot=null,U.goal=0,A.setCase("B"),A.setCompare(1),n.renderer.flash(6284287,.35),n.audio.sfx("whoosh"),Oe(r(-1.4,2.2,11.2),r(0,.2,0),2.2,1.2),n.readouts(me()),J()},progress:()=>Ye("B"),exit:Ke},{id:"progression",evidence:"simplified",enter:()=>{_e="progression",K="A",ot=null,U.goal=1,A.setCase("A"),A.apply("targeted",!0),A.setCompare(1),n.renderer.flash(6284287,.35),n.audio.sfx("whoosh"),Oe(r(2.4,1.9,10.6),r(.6,.3,.4),2.2,.8),n.caption("m7.ui.capResponse",6),Ie(.4,()=>n.audio.sfx("inject")),n.readouts([{label:"m7.ui.readTumour",value:()=>Kt(A.counts.tumour)},{label:"m7.ui.readResistant",value:()=>Kt(A.counts.resistant),tone:()=>A.counts.resistant>20?"bad":"neutral"}]),Be(),J()},progress:()=>.25*(oe?Math.min(1,A.regrown()/.9):0)+.25*(re.liquid==="done"?1:0)+.25*(re.rebiopsy==="done"?1:0)+.25*(n.inspect.seen("resistant")?1:0),exit:()=>{Ke(),n.audio.music("hope")}}],quiz:[{id:"q1",options:3,correct:1},{id:"q2",options:3,correct:0},{id:"q3",options:3,correct:2},{id:"q4",options:3,correct:1},{id:"q5",options:3,correct:0}],update:B,dispose:()=>{Fe(),Me.length=0,n.panel(null),n.compare(null),s.dispose(i)}}},fM={m1:yx,m2:Ex,m3:Ix,m4:Ox,m5:zx,m6:jx,m7:dM},Ao=[0,9,14.5,24,34,44];function pM(n){const e=new rt,t=new hs,i=new It(21),s=n.save.settings.quality==="low",r=n.renderer,o=n.rig;o.bounds=1e9;const a=t.add(us({top:728112,bottom:197897,glow:1458266,radius:300}));e.add(a.group);const l=new yi(329999,.02),c=new rt;e.add(c),ri(c,{key:1.6,rim:1.2,ambient:.5,rimColor:5818623});const u=t.add(Bb());c.add(u.group);const h=new rt;h.position.set(200,0,0),e.add(h),ri(h,{key:2.2,rim:1,ambient:.7,keyColor:16769744,rimColor:16747120});const d=t.add(Vb());h.add(d.group);const f=new rt;f.position.set(400,0,0),e.add(f);const g=new xi([new T(0,0,30),new T(2,1,18),new T(-2,-1,6),new T(1,1.5,-6),new T(-1,0,-18),new T(0,-1,-30)]),v=t.add(bl({curve:g,radius:3.2,cells:s?120:260,seed:4}));f.add(v.group);const m=new Oi(16756896,60,26,1.6);f.add(m,new ap(16747146,3147792,.9));const p=new rt;p.position.set(600,0,0),e.add(p),ri(p,{key:2.3,rim:1.4,ambient:.7});const M=t.add(fn({kind:"healthy",radius:2.4,seed:5,detail:2}));p.add(M.group);for(let H=0;H<7;H++){const Q=t.add(fn({kind:"healthy",radius:i.range(1.6,2.1),seed:60+H,detail:1})),j=H/7*Math.PI*2;Q.group.position.set(Math.cos(j)*5.4,i.range(-1.5,1.5),Math.sin(j)*5.4-2),p.add(Q.group)}const b=t.add(Us({length:7,turns:5,radius:.45}));b.group.position.set(0,40,0),b.group.rotation.z=Math.PI/2,p.add(b.group);const y=new Oi(8378623,30,16,1.5);y.position.set(0,41.5,3),p.add(y);const R=new rt;R.position.set(800,0,0),e.add(R),ri(R,{key:2,rim:1.8,ambient:.55,rimColor:16726620});const C=s?220:520,L=s?160:360,A=t.add(si("cancer",C,{radius:.5,seed:9,nuclei:!s}));R.add(A.group);const S=t.add(si("healthy",L,{radius:.5,seed:10}));R.add(S.group);const x=new T;for(let H=0;H<C;H++){const Q=Math.cbrt(i.next())*5.2,j=i.range(0,Math.PI*2),ie=Math.acos(i.range(-1,1));x.set(Math.sin(ie)*Math.cos(j)*Q*1.15,Math.cos(ie)*Q*.9,Math.sin(ie)*Math.sin(j)*Q),A.setTransform(H,x,i.range(.8,1.5));const pe=1-Q/5.2;A.setTint(H,new he().setHSL(.95,.5,.62-pe*.3))}for(let H=0;H<L;H++){const Q=i.range(0,Math.PI*2),j=i.range(6.4,15);x.set(Math.cos(Q)*j,-3.2-i.next()*3.5-(j-6.4)*.12,Math.sin(Q)*j),S.setTransform(H,x,i.range(.7,.95))}A.commit(),S.commit(),R.add(t.add(ls({radius:10,count:s?60:140,color:5916248,seed:8})).group);const P=t.add(cs({count:s?200:500,radius:18,color:12577023,size:.05,seed:2}));e.add(P.group);const O=[c,h,f,p,R];let V=0,F=-1,W=!1,$=!1;const Z=new T,k=new T,q=new T,U=new T,ee=[[1.2,8,"film.c1"],[9.8,14,"film.c2"],[24.8,29.5,"film.c3"],[30.2,34,"film.c4"],[36.5,43,"film.c5"]];let ne="";const Ce=H=>{F=H,O.forEach((Q,j)=>{Q.visible=j===H}),r.flash(0,1),n.audio.sfx(H===0?"scan":H===4?"pulse":"dive"),n.audio.heartbeat(H===0?0:H===2?72:60),H===2?a.setColors(3803666,1180422,8000544):H===4?a.setColors(1707036,328970,6950960):a.setColors(728112,197897,1458266),l.color.setHex(H===2?2753801:H===4?787984:329999),l.density=H===2?.045:H===0?.004:.02,H===4&&n.audio.music("tension")};return{group:e,background:new he(197897),fog:l,get finished(){return W},skip(){V=Ao[5]},update(H,Q){if(W)return;if(V+=H,V>=Ao[5]){W=!0,n.ui.filmCaption(null),r.dof=!1,r.aperture=1,n.audio.heartbeat(0);return}let j=0;for(;j<4&&V>=Ao[j+1];)j++;j!==F&&Ce(j);const ie=Wt(V,Ao[j],Ao[j+1]),pe=O[j].position;let we=44,Le=6;if(j===0){const ze=-.5+ie*.9,_e=kr(Wt(ie,.72,1));u.setScan(V*.22%1),u.target.getWorldPosition(U),Z.set(Math.sin(ze)*3.6,1.15,Math.cos(ze)*3.6).lerp(U.clone().add(new T(0,0,.12)),_e),k.set(0,1,0).lerp(U,gt(Wt(ie,.5,.9))),we=ht(40,22,_e),Le=Z.distanceTo(k)}else if(j===1)d.setPass(kr(ie)),Z.set(pe.x+Math.sin(ie*2)*.15,.1,ht(4.2,-2.6,kr(ie))),k.set(pe.x,0,Z.z-3),we=52,Le=2.2;else if(j===2){const ze=ht(.06,.9,ie);v.at(ze,Z,q),v.at(Math.min(.99,ze+.05),k),Z.add(pe),k.add(pe),Z.y+=Math.sin(Q*.9)*.25,m.position.copy(Z).sub(pe).addScaledVector(q,3),v.setFlow(1.2),v.setPulse(72),we=62,Le=5}else if(j===3)if(ie<.5){const ze=kr(ie/.5);Z.set(pe.x+ht(9,2.6,ze),ht(2.5,.4,ze),ht(11,4.2,ze)),k.copy(pe),Le=Z.distanceTo(k),we=42}else{const ze=(ie-.5)/.5;ze>.45&&!$&&($=!0,b.mutate(.5,16724048),n.audio.sfx("dnaBreak"),r.flash(16719936,.25),o.shake(.5));const _e=ze*1.1-.4;k.set(pe.x,40,0),Z.set(pe.x+Math.sin(_e)*ht(5,2.6,ze),40+.6,Math.cos(_e)*ht(5,2.6,ze)),Le=Z.distanceTo(k),we=38,b.group.rotation.x+=H*.25}else{const ze=kr(ie),_e=.6-ze*.9;Z.set(pe.x+Math.sin(_e)*ht(26,13,ze),ht(7,2.5,ze),Math.cos(_e)*ht(26,13,ze)),k.set(pe.x,0,0),Le=Z.distanceTo(k)-3,we=44,r.desatTarget=0}o.set(Z,k,we),r.dof=!0,r.focusDistance=Le,r.aperture=j===3?2:1.2,P.follow(Z),t.update(H,Q);let je="";for(const ze of ee)V>=ze[0]&&V<ze[1]&&(je=ze[2]);je!==ne&&(ne=je,n.ui.filmCaption(je?tt(je):null))},dispose(){r.dof=!1,r.aperture=1,r.desatTarget=0,t.dispose(e)}}}function mM(n){const e=new rt,t=new hs,i=new It(7),s=n.save.settings.quality==="low";ri(e,{key:2.4,rim:1.6,ambient:.6,rimColor:16734840}),e.add(t.add(us({top:662060,bottom:329485,glow:8001584,radius:140})).group);const r=t.add(cs({count:s?250:600,radius:22,color:10479359,size:.06,seed:3})),o=t.add(ls({radius:9,count:s?40:80,color:3495530,seed:5}));o.group.position.set(2,0,-9),e.add(r.group,o.group);const a=t.add(Gb({color:7327999,length:30,count:5}));a.group.position.set(6,16,-8),a.group.rotation.z=Math.PI*.92,e.add(a.group);const l=[],c=(g,v,m,p)=>(g.group.position.set(v,m,p),e.add(g.group),t.add(g),l.push({cell:g,spin:i.range(-.08,.08),bob:i.range(0,6),base:g.group.position.clone()}),g),u=c(fn({kind:"cancer",radius:2.2,seed:11,detail:2}),3.4,.1,0);u.state.markers=1;for(let g=0;g<(s?5:9);g++){const v=i.range(0,Math.PI*2),m=i.range(5.5,11);c(fn({kind:"healthy",radius:i.range(1.2,1.6),seed:20+g,detail:1}),3.4+Math.cos(v)*m,i.range(-3.5,3.5),Math.sin(v)*m-3)}const h=[];for(let g=0;g<4;g++){const v=fn({kind:"tcell",radius:.62,seed:40+g,detail:1});v.state.markers=1,v.state.active=.6,e.add(v.group),t.add(v),h.push({cell:v,a:i.range(0,Math.PI*2),r:i.range(3.4,4.6),y:i.range(-1.4,1.6),sp:i.range(.12,.22)*(g%2?1:-1)})}const d=new T(.4,.1,0),f=new T;return{group:e,background:new he(263948),fog:new yi(396052,.028),update(g,v){for(const p of l)p.cell.group.rotation.y+=p.spin*g,p.cell.group.position.y=p.base.y+Math.sin(v*.3+p.bob)*.18;for(const p of h)p.a+=p.sp*g,p.cell.group.position.set(u.group.position.x+Math.cos(p.a)*p.r,p.y+Math.sin(v*.5+p.a)*.3,Math.sin(p.a)*p.r),p.cell.group.lookAt(u.group.position);t.update(g,v);const m=Math.sin(v*.07)*.22;f.set(Math.sin(m)*11,.9+Math.sin(v*.11)*.4,Math.cos(m)*11),r.follow(f),n.rig.set(f,d,46),n.renderer.dof=!0,n.renderer.focusDistance=f.distanceTo(u.group.position),n.renderer.aperture=1.4},dispose(){n.renderer.dof=!1,n.renderer.aperture=1,t.dispose(e)}}}const gM=[{id:"nciWhat",url:"https://www.cancer.gov/about-cancer/understanding/what-is-cancer"},{id:"nciTypes",url:"https://www.cancer.gov/about-cancer/treatment/types"},{id:"nciImmuno",url:"https://www.cancer.gov/about-cancer/treatment/types/immunotherapy/checkpoint-inhibitors"},{id:"nciTargeted",url:"https://www.cancer.gov/about-cancer/treatment/types/targeted-therapies"},{id:"nciChemo",url:"https://www.cancer.gov/about-cancer/treatment/types/chemotherapy"},{id:"nciRadiation",url:"https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy"},{id:"nciBiomarker",url:"https://www.cancer.gov/about-cancer/treatment/types/biomarker-testing-cancer-treatment"},{id:"nciMetastasis",url:"https://www.cancer.gov/types/metastatic-cancer"},{id:"whoCancer",url:"https://www.who.int/news-room/fact-sheets/detail/cancer"},{id:"hallmarks",url:"https://pubmed.ncbi.nlm.nih.gov/21376230/"}];class vM{constructor(e,t){this.app=t,e.append(this.labelLayer,this.hud,this.filmLayer,this.screen,this.sheet,this.toasts),this.buildHud(),Pu(()=>this.relabel()),window.addEventListener("keydown",i=>{i.code==="Escape"&&(this.app.film?this.app.film.skip():this.app.current?this.app.closeInfo():this.app.mission?this.togglePause():this.current!=="title"&&this.title()),(i.code==="Enter"||i.code==="Space")&&this.app.film&&this.app.film.skip()})}screen=ue("div","screen");hud=ue("div","hud hidden");labelLayer=ue("div","labels");toasts=ue("div","toasts");filmLayer=ue("div","film hidden");sheet=ue("div","sheet hidden");current="title";unsubSwitcher=null;missionTag=ue("div","tag");stepCount=ue("div","step-count");stepTitle=ue("h2","step-title");stepText=ue("p","step-text");stepGoal=ue("div","goal");stepBadge=ue("span","badge");bar=ue("i");nextBtn=ue("button","btn primary next");controlsBox=ue("div","controls");readoutBox=ue("div","readouts");infoBox=ue("aside","info hidden");hoverTip=ue("div","hover-tip hidden");captionBox=ue("div","caption hidden");compareBox=ue("div","compare hidden");panelBox=ue("div","custom hidden");readouts=[];controls=[];stepKey="";stepTotal=0;stepIndex=0;stepEvidence;info=null;v=new T;click(){this.app.audio.unlock(),this.app.audio.sfx("uiClick")}button(e,t,i){const s=ue("button",`btn ${t}`,tt(e));return s.addEventListener("click",()=>{this.click(),i()}),s}badge(e,t){const i=e??"established";t.className=`badge ev-${i}`,t.textContent=tt(`evidence.${i}`),t.title=tt(`evidence.${i}Hint`)}show(e,t){this.current=e,this.unsubSwitcher?.(),this.unsubSwitcher=null,this.screen.replaceChildren(),this.screen.className=`screen s-${e}`,e!=="none"&&t(this.screen)}relabel(){if(this.app.mission){this.paintStep(),this.setControls(this.controls.map(e=>e.c)),this.setReadouts(this.readouts.map(e=>e.r)),this.showInfo(this.info);for(const e of this.app.labels)e.el&&this.paintLabel(e)}else this.current==="title"?this.title():this.current==="missions"?this.missions():this.current==="achievements"?this.achievements():this.current==="settings"?this.settings():this.current==="about"&&this.about()}title(){this.app.toMenu(),this.hud.classList.add("hidden"),this.sheet.classList.add("hidden"),this.show("title",e=>{const t=es.filter(a=>this.app.save.missions[a]?.done).length,i=ue("header","brand");i.append(ue("div","eyebrow",tt("menu.eyebrow")),ue("h1","logo",tt("app.name")),ue("p","tagline",tt("app.tagline")));const s=ue("nav","menu");s.append(this.button(t>0||this.app.save.introSeen?"menu.continue":"menu.begin","primary big",()=>{this.app.save.introSeen?this.missions():this.playFilm()}),this.button("menu.missions","ghost",()=>this.missions()),this.button("menu.intro","ghost",()=>this.playFilm()),this.button("menu.achievements","ghost",()=>this.achievements()),this.button("menu.settings","ghost",()=>this.settings()),this.button("menu.about","ghost",()=>this.about()));const r=ue("footer","disclaimer",tt("app.disclaimer")),o=ue("div","progress-line",tt("menu.progress",{done:Kt(t),total:Kt(es.length)}));e.append(i,s,o,r)})}playFilm(){this.hud.classList.add("hidden"),this.sheet.classList.add("hidden"),this.show("none",()=>{}),this.filmLayer.classList.remove("hidden"),this.filmLayer.replaceChildren(ue("div","film-caption"),this.button("film.skip","ghost skip",()=>this.app.film?.skip())),this.app.playFilm()}filmCaption(e){const t=this.filmLayer.querySelector(".film-caption");t&&(t.classList.toggle("on",!!e),e&&(t.textContent=e))}filmEnded(){this.filmLayer.classList.add("hidden"),this.filmLayer.replaceChildren(),this.app.toMenu(),this.missions()}header(e,t){const i=ue("header","page-head");i.append(this.button("menu.back","ghost small",()=>this.title()),ue("h2","",tt(t))),e.append(i)}missions(){this.app.mission&&this.app.toMenu(),this.hud.classList.add("hidden"),this.sheet.classList.add("hidden"),this.show("missions",e=>{this.header(e,"menu.missions");const t=ue("div","mission-grid");es.forEach((i,s)=>{const r=this.app.save.missions[i],o=this.app.unlocked(i),a=ue("button",`mission-card${o?"":" locked"}${r?.done?" done":""}`);a.disabled=!o;const l=ue("span","num",Kt(s+1,{minimumIntegerDigits:2})),c=ue("span","status",r?.done?tt("menu.scoreLine",{score:Kt(Math.round(r.best*100))}):tt(o?"menu.ready":"menu.locked"));a.append(l,ue("h3","",tt(`missions.${i}.name`)),ue("p","",tt(`missions.${i}.tagline`)),c),a.addEventListener("click",()=>{this.click(),this.startMission(i)}),t.append(a)}),e.append(t,ue("p","hint",tt("menu.unlockHint")))})}startMission(e){this.show("none",()=>{}),this.sheet.classList.add("hidden"),this.app.startMission(e),this.app.audio.music(e==="m2"?"tension":"explore")}achievements(){this.show("achievements",e=>{this.header(e,"menu.achievements");const t=ue("div","ach-grid");for(const i of dp){const s=this.app.save.achievements.includes(i),r=ue("div",`ach${s?" got":""}`);r.append(ue("span","ach-icon",s?"◆":"◇"),ue("h3","",tt(`ach.${i}.name`)),ue("p","",tt(`ach.${i}.desc`))),t.append(r)}e.append(t)})}settingsBody(e){const t=this.app.save.settings,i=(a,l)=>{const c=ue("label","set-row");c.append(ue("span","",tt(a)),l),e.append(c)},s=ue("div","seg");for(const a of["low","medium","high"]){const l=ue("button",`btn small${t.quality===a?" on":""}`,tt(`settings.quality_${a}`));l.addEventListener("click",()=>{this.click(),t.quality=a,this.app.applySettings(),this.app.persist(),s.querySelectorAll("button").forEach(c=>c.classList.toggle("on",c===l))}),s.append(l)}i("settings.quality",s);const r=(a,l)=>{const c=ue("input");c.type="range",c.min="0",c.max="1",c.step="0.05",c.value=String(t[l]),c.addEventListener("input",()=>{this.app.audio.unlock(),t[l]=Number(c.value),this.app.applySettings(),this.app.persist()}),i(a,c)};r("settings.volume","volume"),r("settings.music","music"),r("settings.sfx","sfx");const o=ue("div","lang-host");i("settings.language",o),this.unsubSwitcher?.(),this.unsubSwitcher=Qp(o)}settings(){this.show("settings",e=>{this.header(e,"menu.settings");const t=ue("div","card-body");this.settingsBody(t);const i=this.button("settings.reset","ghost small danger",()=>{window.confirm(tt("settings.resetConfirm"))&&(this.app.resetProgress(),this.toast(tt("settings.resetDone")))});t.append(i),e.append(t)})}about(){this.show("about",e=>{this.header(e,"menu.about");const t=ue("div","card-body prose");t.append(ue("p","",tt("about.purpose")),ue("p","warn",tt("about.notAdvice")),ue("h3","",tt("about.evidenceTitle")));for(const s of["established","experimental","theoretical","simplified"]){const r=ue("div","ev-row"),o=ue("span");this.badge(s,o),r.append(o,ue("span","",tt(`evidence.${s}Hint`))),t.append(r)}t.append(ue("h3","",tt("about.sourcesTitle")),ue("p","",tt("about.sourcesIntro")));const i=ue("ul","sources");for(const s of gM){const r=ue("li"),o=ue("a","",tt(`sources.${s.id}`));o.href=s.url,o.target="_blank",o.rel="noopener noreferrer",r.append(o),i.append(r)}t.append(i,ue("h3","",tt("about.limitsTitle")),ue("p","",tt("about.limits")),ue("h3","",tt("about.controlsTitle")),ue("p","",tt("about.controls"))),e.append(t)})}buildHud(){const e=ue("div","hud-top"),t=this.button("hud.pause","ghost small",()=>this.togglePause());t.dataset.key="hud.pause",e.append(this.missionTag,this.stepCount,t);const i=ue("section","brief"),s=ue("div","bar");s.append(this.bar);const r=ue("div","brief-head");r.append(this.stepBadge),this.nextBtn.addEventListener("click",()=>{this.app.audio.unlock(),this.app.nextStep()}),i.append(r,this.stepTitle,this.stepText,this.stepGoal,s,this.nextBtn);const o=ue("section","instruments");o.append(this.readoutBox,this.controlsBox,this.panelBox),this.hud.append(e,i,o,this.infoBox,this.compareBox,this.captionBox,this.hoverTip)}missionStarted(e,t){this.hud.classList.remove("hidden"),this.stepTotal=t,this.missionTag.textContent=tt(`missions.${e}.name`),this.missionTag.dataset.id=e}stepChanged(e,t){this.stepIndex=e,this.stepKey=`${this.app.missionId}.steps.${t.id}`,this.stepEvidence=t.evidence,this.paintStep(),this.nextBtn.disabled=!0,this.nextBtn.classList.remove("ready"),this.stepGoal.classList.remove("done"),this.bar.style.width="0%";const i=this.hud.querySelector(".brief");i.classList.remove("flash"),i.offsetWidth,i.classList.add("flash")}paintStep(){const e=this.app.missionId;if(!e)return;this.missionTag.textContent=tt(`missions.${e}.name`),this.stepCount.textContent=tt("hud.step",{n:Kt(this.stepIndex+1),total:Kt(this.stepTotal)}),this.stepTitle.textContent=tt(`${this.stepKey}.title`),this.stepText.textContent=tt(`${this.stepKey}.text`),this.stepGoal.textContent=tt(`${this.stepKey}.goal`),this.badge(this.stepEvidence,this.stepBadge),this.nextBtn.textContent=tt(this.stepIndex+1>=this.stepTotal?"hud.toQuiz":"hud.next");const t=this.hud.querySelector('[data-key="hud.pause"]');t&&(t.textContent=tt("hud.pause"))}stepProgress(e){this.bar.style.width=`${Math.round(e*100)}%`;const t=e>=1;this.nextBtn.classList.contains("ready")!==t&&(this.nextBtn.classList.toggle("ready",t),this.nextBtn.disabled=!t,this.stepGoal.classList.toggle("done",t))}setControls(e){this.controlsBox.replaceChildren(),this.controls=[];for(const t of e){let i;if(t.kind==="button"){const s=ue("button",`btn${t.primary?" primary":""}`,tt(t.label));s.addEventListener("click",()=>{this.click(),t.onPress()}),i=s}else if(t.kind==="slider"){i=ue("label","slider");const s=ue("b","",t.format?t.format(t.value):Kt(t.value)),r=ue("input");r.type="range",r.min=String(t.min),r.max=String(t.max),r.step=String(t.step),r.value=String(t.value),r.addEventListener("input",()=>{const a=Number(r.value);t.value=a,s.textContent=t.format?t.format(a):Kt(a),t.onChange(a)});const o=ue("span");o.append(ue("span","",tt(t.label)),s),i.append(o,r)}else{i=ue("div","choice"),i.append(ue("span","choice-label",tt(t.label)));const s=ue("div","seg");for(const r of t.options){const o=ue("button",`btn small${r.id===t.value?" on":""}`,tt(r.label));o.addEventListener("click",()=>{this.click(),t.value=r.id,s.querySelectorAll("button").forEach(a=>a.classList.toggle("on",a===o)),t.onChange(r.id)}),s.append(o)}i.append(s)}this.controlsBox.append(i),this.controls.push({c:t,el:i})}this.controlsBox.classList.toggle("hidden",e.length===0)}setReadouts(e){this.readoutBox.replaceChildren(),this.readouts=[];for(const t of e){const i=ue("div","readout"),s=ue("b");i.append(ue("span","",tt(t.label)),s),this.readoutBox.append(i),this.readouts.push({r:t,v:s,row:i})}this.readoutBox.classList.toggle("hidden",e.length===0)}showInfo(e){if(this.info=e,this.infoBox.classList.toggle("hidden",!e),this.infoBox.replaceChildren(),!e)return;const t=`${this.app.missionId}.info.${e.id}`,i=ue("span");this.badge(e.evidence,i);const s=this.button("hud.closeInfo","ghost small",()=>this.app.closeInfo());this.infoBox.append(ue("div","eyebrow",tt("hud.specimen")),ue("h3","",tt(`${t}.name`)),i,ue("p","",tt(`${t}.body`)),s)}setHover(e){this.hoverTip.classList.toggle("hidden",!e),this.app.canvas.style.cursor=e?"pointer":"",e&&(this.hoverTip.textContent=tt("hud.inspect",{name:tt(`${this.app.missionId}.info.${e.id}.name`)}))}caption(e){this.captionBox.classList.toggle("hidden",!e),e&&(this.captionBox.textContent=e)}compare(e){if(this.compareBox.classList.toggle("hidden",!e),this.compareBox.replaceChildren(),!e)return;const t=ue("input");t.type="range",t.min="0",t.max="1",t.step="0.01",t.value=String(e.value??0),t.addEventListener("input",()=>e.onChange(Number(t.value))),this.compareBox.append(ue("span","",tt(e.before)),t,ue("span","",tt(e.after)))}panel(e){this.panelBox.replaceChildren(),this.panelBox.classList.toggle("hidden",!e),e&&this.panelBox.append(e)}toast(e,t="neutral"){for(const s of[...this.toasts.children])s.textContent===e&&s.remove();for(;this.toasts.children.length>=3;)this.toasts.firstElementChild.remove();const i=ue("div",`toast tone-${t}`,e);this.toasts.append(i),window.setTimeout(()=>i.classList.add("out"),3200),window.setTimeout(()=>i.remove(),3800)}achievement(e){const t=ue("div","toast ach-toast");t.append(ue("span","eyebrow",tt("hud.achievement")),ue("b","",tt(`ach.${e}.name`)),ue("span","",tt(`ach.${e}.desc`))),this.toasts.append(t),window.setTimeout(()=>t.classList.add("out"),4600),window.setTimeout(()=>t.remove(),5200)}paintLabel(e){e.el&&(e.el.className=`label tone-${e.tone??"neutral"}${e.evidence?` ev-${e.evidence}`:""}`,e.el.textContent=tt(e.key))}labelAdded(e){e.el=ue("div"),this.paintLabel(e),this.labelLayer.append(e.el)}labelRemoved(e){e.el?.remove()}frame(){if(!this.app.mission)return;for(const s of this.readouts){const r=s.r.value();s.v.textContent!==r&&(s.v.textContent=r),s.r.tone&&(s.row.dataset.tone=s.r.tone())}for(const s of this.controls)s.c.kind==="button"&&s.c.enabled&&(s.el.disabled=!s.c.enabled());const e=this.app.renderer.camera,t=window.innerWidth,i=window.innerHeight;for(const s of this.app.labels){if(!s.el)continue;this.v.copy(s.anchor()).project(e);const r=s.visible&&this.v.z<1&&Math.abs(this.v.x)<1.05&&Math.abs(this.v.y)<1.05&&!this.app.paused;s.el.style.display=r?"":"none",r&&(s.el.style.transform=`translate(${(this.v.x+1)/2*t}px, ${(1-this.v.y)/2*i}px) translate(-50%, -140%)`)}}openSheet(e,t){this.sheet.className=`sheet ${e}`;const i=ue("div","sheet-card");t(i),this.sheet.replaceChildren(i)}togglePause(){if(!(!this.app.mission||this.sheet.classList.contains("quiz")&&!this.sheet.classList.contains("hidden"))){if(this.app.paused){this.app.paused=!1,this.app.audio.duck(0),this.sheet.classList.add("hidden"),this.unsubSwitcher?.(),this.unsubSwitcher=null;return}this.app.paused=!0,this.app.audio.duck(.7),this.openSheet("pause",e=>{e.append(ue("h2","",tt("pause.title")),ue("p","hint",tt("about.controls")));const t=ue("div","card-body");this.settingsBody(t);const i=ue("div","row");i.append(this.button("pause.resume","primary",()=>this.togglePause()),this.button("pause.restart","ghost",()=>{const s=this.app.missionId;this.sheet.classList.add("hidden"),this.app.audio.duck(0),this.startMission(s)}),this.button("pause.skip","ghost",()=>{this.togglePause(),this.app.skipStep()}),this.button("pause.quit","ghost",()=>{this.app.audio.duck(0),this.missions()})),e.append(t,i)})}}startQuiz(e){const t=this.app.missionId;let i=0,s=0;const r=()=>{const o=e.quiz[i];if(!o){this.complete(e.quiz.length?s/e.quiz.length:1);return}this.openSheet("quiz",a=>{const l=`${t}.quiz.${o.id}`;a.append(ue("div","eyebrow",tt("quiz.heading",{n:Kt(i+1),total:Kt(e.quiz.length)})),ue("h2","",tt(`${l}.q`)));const c=ue("div","options"),u=ue("p","why hidden"),h=this.button(i+1>=e.quiz.length?"quiz.finish":"quiz.next","primary hidden",()=>{i++,r()});let d=!1;for(let f=0;f<o.options;f++){const g=ue("button","btn option",tt(`${l}.a${f}`));g.addEventListener("click",()=>{if(d)return;d=!0,this.app.audio.unlock();const v=f===o.correct;v&&s++,this.app.audio.sfx(v?"quizRight":"quizWrong"),g.classList.add(v?"right":"wrong"),c.children[o.correct].classList.add("right"),u.textContent=`${tt(v?"quiz.correct":"quiz.incorrect")} ${tt(`${l}.why`)}`,u.classList.remove("hidden"),h.classList.remove("hidden")}),c.append(g)}a.append(c,u,h)})};r()}complete(e){const t=this.app.missionId;this.app.finishMission(e);const i=es.indexOf(t),s=es[i+1];this.openSheet("complete",r=>{r.append(ue("div","eyebrow",tt("complete.eyebrow")),ue("h2","",tt(`missions.${t}.name`)),ue("div","score",tt("complete.score",{score:Kt(Math.round(e*100))})),ue("p","",tt(`${t}.summary`)),ue("p","warn",tt("complete.reminder")));const o=ue("div","row");s?o.append(this.button("complete.next","primary",()=>this.startMission(s))):o.append(ue("p","finale",tt("complete.finale"))),o.append(this.button("complete.replay","ghost",()=>this.startMission(t)),this.button("complete.missions","ghost",()=>this.missions())),r.append(o)})}}async function _M(){const n=document.getElementById("loading");try{await $y(),Hp("meta.title"),Wp("description","meta.description");const e=new cb(document.getElementById("scene"),R0());e.factories=fM,e.makeMenu=mM,e.makeFilm=pM;const t=new vM(document.getElementById("ui"),e);e.ui=t,window.addEventListener("pointerdown",()=>e.audio.unlock(),{once:!0}),await new Promise(i=>{requestAnimationFrame(()=>requestAnimationFrame(()=>i())),setTimeout(i,400)}),t.title(),e.boot(),n.remove(),window.cc3d=e}catch(e){console.error(e),n.classList.add("failed"),n.textContent=tt("app.failed")}}_M();
