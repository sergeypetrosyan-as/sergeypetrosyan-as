var Yu=Object.defineProperty;var Ku=(i,t,e)=>t in i?Yu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var L=(i,t,e)=>Ku(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ju="modulepreload",Zu=function(i,t){return new URL(i,t).href},Ll={},se=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");s=Promise.allSettled(e.map(c=>{if(c=Zu(c,n),c in Ll)return;Ll[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let g=o.length-1;g>=0;g--){const _=o[g];if(_.href===c&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":ju,h||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((g,_)=>{f.addEventListener("load",g),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},ii=Object.freeze([{code:"hy",native:"Հայերեն",english:"Armenian",dir:"ltr",primary:!0},{code:"ru",native:"Русский",english:"Russian",dir:"ltr",primary:!0},{code:"en",native:"English",english:"English",dir:"ltr",primary:!0},{code:"es",native:"Español",english:"Spanish",dir:"ltr"},{code:"fr",native:"Français",english:"French",dir:"ltr"},{code:"de",native:"Deutsch",english:"German",dir:"ltr"},{code:"pt",native:"Português",english:"Portuguese",dir:"ltr"},{code:"it",native:"Italiano",english:"Italian",dir:"ltr"},{code:"tr",native:"Türkçe",english:"Turkish",dir:"ltr"},{code:"zh-CN",native:"简体中文",english:"Chinese (Simplified)",dir:"ltr"},{code:"ja",native:"日本語",english:"Japanese",dir:"ltr"},{code:"ko",native:"한국어",english:"Korean",dir:"ltr"},{code:"ar",native:"العربية",english:"Arabic",dir:"rtl"},{code:"hi",native:"हिन्दी",english:"Hindi",dir:"ltr"},{code:"uk",native:"Українська",english:"Ukrainian",dir:"ltr"}]),yn="en",Il=Object.freeze(ii.map(i=>i.code)),Uh="mw:lang";function es(i){if(!i)return null;const t=String(i).trim(),e=Il.find(s=>s.toLowerCase()===t.toLowerCase());if(e)return e;const n=t.toLowerCase().split(/[-_]/)[0];return n==="zh"?/tw|hk|mo|hant/i.test(t)?null:"zh-CN":Il.find(s=>s.toLowerCase()===n)??null}function Ju(i){return ii.find(t=>t.code===i)??ii.find(t=>t.code===yn)}const Qu=new Set(["zero","one","two","few","many","other"]),Ka=new Map,ss=new Map,$o=new Set,Yo=new Set;let ln=yn,ja="common",Dl=null;const rs=(i,t)=>`${i}|${t}`,td=i=>es(i.split("/").pop().replace(/\.json$/,""));function Ko(i,t){const e=new Map;for(const[n,s]of Object.entries(t)){const r=td(n);r&&e.set(r,s)}Ka.set(i,e)}async function Nl(i,t){if(ss.has(rs(i,t)))return;const e=Ka.get(i)?.get(t);if(!e)return;const n=await e();ss.set(rs(i,t),n.default??n)}const Fh=i=>Promise.all([...Ka.keys()].flatMap(t=>[Nl(t,yn),Nl(t,i)]));function ed(){try{const t=es(new URLSearchParams(location.search).get("lang"));if(t)return t}catch{}try{const t=es(localStorage.getItem(Uh));if(t)return t}catch{}const i=typeof navigator<"u"?[...navigator.languages??[],navigator.language]:[];for(const t of i){const e=es(t);if(e)return e}return yn}function Oh(i){if(typeof document>"u")return;const t=document.documentElement;t.lang=i,t.dir=Ju(i).dir,t.dataset.lang=i}function nd(i={}){for(const[e,n]of Object.entries(i.namespaces??{}))Ko(e,n);i.defaultNamespace&&(ja=i.defaultNamespace);const t=es(i.lang)??ed();return Dl=Fh(t).then(()=>{ln=t,Oh(t)}),Dl}const Si=()=>ln;async function Bh(i){const t=es(i);if(t){await Fh(t),ln=t;try{localStorage.setItem(Uh,t)}catch{}Oh(t);for(const e of[...$o])try{e(t)}catch(n){console.error(n)}}}function jr(i){return $o.add(i),()=>$o.delete(i)}function Vr(i,t){if(!i)return;if(t in i)return i[t];let e=i;for(const n of t.split("."))if(e&&typeof e=="object"&&n in e)e=e[n];else return;return e}const id=i=>!!i&&typeof i=="object"&&"other"in i&&Object.keys(i).every(t=>Qu.has(t)),Ul=new Map;function sd(i,t){let e=Ul.get(i);return e||(e=new Intl.PluralRules(i),Ul.set(i,e)),e.select(t)}function Fl(i,t){return t?i.replace(/\{(\w+)\}/g,(e,n)=>{if(!(n in t))return e;const s=t[n];return typeof s=="number"?os(s,Math.abs(s)>=1e4?{}:{useGrouping:!1}):String(s)}):i}function Ol(i,t,e){if(typeof t=="string")return Fl(t,e);if(id(t)){const n=Number(e?.count??0),s=t[sd(i,n)]??t.other;return Fl(s,e)}}function Bl(i,t){const e=`${t}:${i}`;Yo.has(e)||(Yo.add(e),t===yn&&console.warn(`[i18n] missing key "${i}"`))}function _n(i,t){const e=i.indexOf(":"),n=e>0?i.slice(0,e):ja,s=e>0?i.slice(e+1):i,r=Ol(ln,Vr(ss.get(rs(n,ln)),s),t);if(r!==void 0)return r;ln!==yn&&Bl(`${n}:${s}`,ln);const o=Ol(yn,Vr(ss.get(rs(n,yn)),s),t);return o!==void 0?o:(Bl(`${n}:${s}`,yn),s)}function Ys(i){return(t,e)=>_n(t.includes(":")?t:`${i}:${t}`,e)}function Zr(i){const t=i.indexOf(":"),e=t>0?i.slice(0,t):ja,n=t>0?i.slice(t+1):i;return Vr(ss.get(rs(e,ln)),n)??Vr(ss.get(rs(e,yn)),n)}const kl=new Map;function os(i,t={}){const e=`${ln}|${JSON.stringify(t)}`;let n=kl.get(e);return n||(n=new Intl.NumberFormat(ln,t),kl.set(e,n)),n.format(i)}const ni=(i,t=0)=>os(i,{style:"percent",maximumFractionDigits:t}),rd=(i,t="conjunction")=>new Intl.ListFormat(ln,{style:"long",type:t}).format(i);typeof window<"u"&&(window.__i18n={get lang(){return ln},missing:Yo,locales:ii,setLang:Bh,t:_n});const jo=new WeakMap,Zo=new Set;let Fr=null;const Za=new Map;function Ja(i){let t=jo.get(i);return t||(t={},jo.set(i,t),Zo.add(new WeakRef(i))),t}function Jr(i,t){if(t.text&&(i.textContent=_n(t.text.key,t.text.params)),t.html&&i instanceof Element&&(i.innerHTML=_n(t.html.key,t.html.params)),t.attrs&&i instanceof Element)for(const[e,n]of t.attrs)i.setAttribute(e,_n(n.key,n.params))}function Qa(i,t,e){const n=Ja(i);return n.text={key:t,params:e},n.html=void 0,Jr(i,n),i}function od(i,t,e){const n=Ja(i);return n.html={key:t,params:e},n.text=void 0,Jr(i,n),i}function kh(i,t,e,n){const s=Ja(i);return(s.attrs??(s.attrs=new Map)).set(t,{key:e,params:n}),Jr(i,s),i}function ad(i,t){Fr={key:i,params:t},document.title=_n(i,t)}function ld(i,t,e){Za.set(i,{key:t,params:e}),zh(i)}function zh(i){const t=Za.get(i);if(!t)return;const e=document.querySelector(`meta[name="${i}"], meta[property="${i}"]`);e&&(e.content=_n(t.key,t.params))}function cd(i){const t=i.getAttribute("data-i18n-params");if(t)try{return JSON.parse(t)}catch{return}}function hd(i=document){const t=i instanceof Element?[i,...i.querySelectorAll("*")]:[...i.querySelectorAll("*")];for(const e of t){const n=e.getAttribute("data-i18n"),s=e.getAttribute("data-i18n-html"),r=e.getAttribute("data-i18n-attr");if(!n&&!s&&!r)continue;const o=cd(e);if(n&&Qa(e,n,o),s&&od(e,s,o),r)for(const a of r.split(";")){const l=a.indexOf(":");l>0&&kh(e,a.slice(0,l).trim(),a.slice(l+1).trim(),o)}}}function ud(){for(const i of[...Zo]){const t=i.deref(),e=t&&jo.get(t);if(!t||!e){Zo.delete(i);continue}Jr(t,e)}Fr&&(document.title=_n(Fr.key,Fr.params));for(const i of Za.keys())zh(i)}typeof window<"u"&&jr(ud);const Ii=(i,t,e,n=-90)=>{const s=[];for(let r=0;r<10;r++){const o=(n+r*36)*Math.PI/180,a=r%2?e*.4:e;s.push(`${(i+a*Math.cos(o)).toFixed(2)},${(t+a*Math.sin(o)).toFixed(2)}`)}return`<polygon points="${s.join(" ")}"/>`},tr=(i,t,e)=>`<rect width="30" height="20" fill="${i}"/><rect y="6.67" width="30" height="6.67" fill="${t}"/><rect y="13.33" width="30" height="6.67" fill="${e}"/>`,zl=(i,t,e)=>`<rect width="30" height="20" fill="${t}"/><rect width="10" height="20" fill="${i}"/><rect x="20" width="10" height="20" fill="${e}"/>`,Jo={hy:tr("#D90012","#0033A0","#F2A800"),ru:tr("#FFFFFF","#0039A6","#D52B1E"),en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>',es:'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',fr:zl("#002395","#FFFFFF","#ED2939"),de:tr("#000000","#DD0000","#FFCE00"),pt:'<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>',it:zl("#009246","#FFFFFF","#CE2B37"),tr:`<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${Ii(17.6,10,2.4,180)}</g>`,"zh-CN":`<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${Ii(5,5,3)}${Ii(10,2,1,-60)}${Ii(12,4,1,-80)}${Ii(12,7,1,-100)}${Ii(10,9,1,-120)}</g>`,ja:'<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',ko:'<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>',ar:'<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>',hi:`${tr("#FF9933","#FFFFFF","#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,uk:'<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>'};function Hl(i,{width:t=21,height:e=14,title:n=""}={}){const s=Jo[i]??Jo.en,r=n?`<title>${n}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${t}" height="${e}" role="img" aria-hidden="${n?"false":"true"}">${r}<clipPath id="f-${i}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${i})">${s}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`}Object.freeze(Object.keys(Jo));const dd=`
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
`,fd='<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',pd='<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let Gl=!1,md=0;function gd(){if(Gl||typeof document>"u")return;Gl=!0;const i=document.createElement("style");i.id="lsw-style",i.textContent=dd,document.head.append(i)}function oo(i,t={}){gd();const e=`lsw-${++md}`,n=document.createElement("div");n.className=`lsw${t.className?` ${t.className}`:""}`,n.dataset.variant=t.variant??"pill",n.dataset.placement=t.placement??"down",n.dataset.align=t.align??"end",n.setAttribute("translate","no");const s=document.createElement("button");s.type="button",s.className="lsw-btn",s.setAttribute("aria-haspopup","listbox"),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",`${e}-list`);const r=document.createElement("ul");r.className="lsw-list",r.id=`${e}-list`,r.setAttribute("role","listbox"),r.tabIndex=-1;const o=ii.map((v,x)=>{const D=document.createElement("li");return D.className="lsw-opt",D.id=`${e}-${v.code}`,D.setAttribute("role","option"),D.setAttribute("lang",v.code),D.setAttribute("dir",v.dir),D.dataset.code=v.code,D.innerHTML=`${Hl(v.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${pd}`,D.querySelector(".lsw-native").textContent=v.native,D.querySelector(".lsw-english").textContent=v.english,D.addEventListener("click",()=>g(v.code)),D.addEventListener("pointermove",()=>u(x,!1)),D}),a=ii.filter(v=>v.primary).length;o.forEach((v,x)=>{if(r.append(v),x===a-1){const D=document.createElement("li");D.className="lsw-sep",D.setAttribute("role","presentation"),r.append(D)}}),n.append(s,r),i.append(n);let l=!1,c=0;function h(){const v=Si(),x=ii.find(T=>T.code===v),D=t.variant==="compact"?`<span class="lsw-code">${v.split("-")[0]}</span>`:`<span class="lsw-name" lang="${v}"></span>`;s.innerHTML=`${Hl(v)}${D}${fd}`,s.querySelector(".lsw-name")?.append(x.native),s.setAttribute("aria-label",`${_n("common:language.label")}: ${x.native}`),s.title=_n("common:language.change"),r.setAttribute("aria-label",_n("common:language.label"));for(const T of o)T.setAttribute("aria-selected",String(T.dataset.code===v))}function u(v,x=!0){c=(v+o.length)%o.length,o.forEach((D,T)=>T===c?D.setAttribute("data-focus",""):D.removeAttribute("data-focus")),r.setAttribute("aria-activedescendant",o[c].id),x&&o[c].scrollIntoView({block:"nearest"})}function d(v,x=!0){l!==v&&(l=v,s.setAttribute("aria-expanded",String(l)),l?(n.setAttribute("data-open",""),u(Math.max(0,o.findIndex(D=>D.dataset.code===Si()))),r.focus({preventScroll:!0}),document.addEventListener("pointerdown",f,!0)):(n.removeAttribute("data-open"),document.removeEventListener("pointerdown",f,!0),x&&s.focus({preventScroll:!0})))}function f(v){n.contains(v.target)||d(!1,!1)}function g(v){d(!1),v!==Si()&&Bh(v)}const _=v=>v.stopPropagation();n.addEventListener("keyup",_),s.addEventListener("click",()=>d(!l)),s.addEventListener("keydown",v=>{v.stopPropagation(),(v.key==="ArrowDown"||v.key==="ArrowUp")&&(v.preventDefault(),d(!0))});let m="",p=0;r.addEventListener("keydown",v=>{switch(v.stopPropagation(),v.key){case"ArrowDown":v.preventDefault(),u(c+1);break;case"ArrowUp":v.preventDefault(),u(c-1);break;case"Home":v.preventDefault(),u(0);break;case"End":v.preventDefault(),u(o.length-1);break;case"Enter":case" ":v.preventDefault(),g(o[c].dataset.code);break;case"Escape":v.preventDefault(),d(!1);break;case"Tab":d(!1,!1);break;default:if(v.key.length===1&&!v.ctrlKey&&!v.metaKey&&!v.altKey){const x=performance.now();m=x-p>700?v.key.toLowerCase():m+v.key.toLowerCase(),p=x;const D=ii.findIndex(T=>T.native.toLowerCase().startsWith(m)||T.english.toLowerCase().startsWith(m)||T.code.toLowerCase().startsWith(m));D>=0&&u(D)}}}),h();const E=jr(h);return()=>{E(),document.removeEventListener("pointerdown",f,!0),n.remove()}}const _d=`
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
`;if(typeof document<"u"&&!document.getElementById("i18n-typography")){const i=document.createElement("style");i.id="i18n-typography",i.textContent=_d,document.head.prepend(i)}function Ei(i){const t=typeof document<"u"?getComputedStyle(document.documentElement).getPropertyValue("--i18n-fallback").trim():"";return t?`${i}, ${t}`:i}const vd=Object.assign({"../locales/common/ar.json":()=>se(()=>import("./ar-zUXRTJsN.js"),[],import.meta.url),"../locales/common/de.json":()=>se(()=>import("./de-BeP7f2kb.js"),[],import.meta.url),"../locales/common/en.json":()=>se(()=>import("./en-BOwkj4Z-.js"),[],import.meta.url),"../locales/common/es.json":()=>se(()=>import("./es-xAeaPNVF.js"),[],import.meta.url),"../locales/common/fr.json":()=>se(()=>import("./fr-BA7svgP9.js"),[],import.meta.url),"../locales/common/hi.json":()=>se(()=>import("./hi-CF1glos2.js"),[],import.meta.url),"../locales/common/hy.json":()=>se(()=>import("./hy-Sk03C4kV.js"),[],import.meta.url),"../locales/common/it.json":()=>se(()=>import("./it-BEHj9Pnh.js"),[],import.meta.url),"../locales/common/ja.json":()=>se(()=>import("./ja-DZo6TSuj.js"),[],import.meta.url),"../locales/common/ko.json":()=>se(()=>import("./ko-B4g5RuwU.js"),[],import.meta.url),"../locales/common/pt.json":()=>se(()=>import("./pt-RqQvNGyl.js"),[],import.meta.url),"../locales/common/ru.json":()=>se(()=>import("./ru-B5TwxW41.js"),[],import.meta.url),"../locales/common/tr.json":()=>se(()=>import("./tr-CpcU-Yt3.js"),[],import.meta.url),"../locales/common/uk.json":()=>se(()=>import("./uk-Cbae7HG-.js"),[],import.meta.url),"../locales/common/zh-CN.json":()=>se(()=>import("./zh-CN-CSItBRcm.js"),[],import.meta.url)});async function xd(i){Ko("common",vd);for(const[e,n]of Object.entries(i.extra??{}))Ko(e,n);await nd({namespaces:{[i.ns]:i.files},defaultNamespace:i.ns}),hd(document);const t=document.getElementById("arcade-back");t&&(Qa(t,"common:nav.arcadeShort"),kh(t,"aria-label","common:nav.backToArcade"))}class Md{constructor(){L(this,"ctx",null);L(this,"master",null);L(this,"sfx",null);L(this,"musicGain",null);L(this,"noise",null);L(this,"engA",null);L(this,"engB",null);L(this,"engF",null);L(this,"engG",null);L(this,"windG",null);L(this,"windF",null);L(this,"timer",0);L(this,"nextStep",0);L(this,"step",0);L(this,"root",110);L(this,"musicOn",!0);L(this,"musicRunning",!1);L(this,"ducked",!1);L(this,"volume",.7);L(this,"muted",!1);L(this,"available",typeof window<"u"&&!!(window.AudioContext||window.webkitAudioContext))}ensure(){if(this.available)try{if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext,e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,this.master=e.createGain(),this.sfx=e.createGain(),this.musicGain=e.createGain(),this.sfx.connect(this.master),this.musicGain.connect(this.master),this.master.connect(n).connect(e.destination);const s=e.sampleRate,r=e.createBuffer(1,s,e.sampleRate),o=r.getChannelData(0);for(let a=0;a<s;a++)o[a]=Math.random()*2-1;this.noise=r,this.applyGains(),this.buildEngine()}this.ctx.state==="suspended"&&this.ctx.resume()}catch{this.available=!1}}applyGains(){if(!this.ctx||!this.master||!this.musicGain||!this.sfx)return;const t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume,t,.03),this.sfx.gain.value=1,this.musicGain.gain.setTargetAtTime(this.musicOn?this.ducked?.12:.38:0,t,.1)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.applyGains()}setMuted(t){this.muted=t,this.applyGains()}setMusic(t){this.musicOn=t,this.applyGains()}duck(t){this.ducked=t,this.applyGains()}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}buildEngine(){const t=this.ctx;if(!t||!this.sfx||!this.noise)return;this.engA=t.createOscillator(),this.engB=t.createOscillator(),this.engA.type="sawtooth",this.engB.type="square",this.engF=t.createBiquadFilter(),this.engF.type="lowpass",this.engF.frequency.value=500,this.engG=t.createGain(),this.engG.gain.value=0,this.engA.connect(this.engF),this.engB.connect(this.engF),this.engF.connect(this.engG).connect(this.sfx),this.engA.start(),this.engB.start();const e=t.createBufferSource();e.buffer=this.noise,e.loop=!0,this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=800,this.windF.Q.value=.6,this.windG=t.createGain(),this.windG.gain.value=0,e.connect(this.windF).connect(this.windG).connect(this.sfx),e.start()}engine(t,e,n,s){if(!this.ctx||!this.engA||!this.engB||!this.engF||!this.engG||!this.windG||!this.windF)return;const r=this.ctx.currentTime,o=Math.max(0,Math.min(1.5,t)),a=(55+o*210)*(n?1.2:1);this.engA.frequency.setTargetAtTime(a,r,.05),this.engB.frequency.setTargetAtTime(a*1.5,r,.05),this.engF.frequency.setTargetAtTime(500+o*2200,r,.08);const l=s?.04+(e?.05:0)+o*.03:0;this.engG.gain.setTargetAtTime(l,r,.06),this.windG.gain.setTargetAtTime(s?o*o*.1:0,r,.1),this.windF.frequency.setTargetAtTime(500+o*1800,r,.1)}tone(t,e,n,s,r=0,o){const a=this.ctx;if(!a||!this.sfx)return;const l=a.currentTime+r,c=a.createOscillator(),h=a.createGain();c.type=n,c.frequency.setValueAtTime(t,l),o&&c.frequency.exponentialRampToValueAtTime(o,l+e),h.gain.setValueAtTime(s,l),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(this.sfx),c.start(l),c.stop(l+e+.02)}burst(t,e,n,s,r,o=1){const a=this.ctx;if(!a||!this.sfx||!this.noise)return;const l=a.currentTime,c=a.createBufferSource();c.buffer=this.noise;const h=a.createBiquadFilter();h.type=r,h.Q.value=o,h.frequency.setValueAtTime(n,l),h.frequency.exponentialRampToValueAtTime(s,l+t);const u=a.createGain();u.gain.setValueAtTime(e,l),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h).connect(u).connect(this.sfx),c.start(l,Math.random()*.5),c.stop(l+t+.02)}blip(t){this.tone(t==="move"?660:t==="ok"?990:330,.06,"square",.05)}countdown(t){this.tone(t===0?880:440,t===0?.5:.18,"square",.09)}boost(){this.burst(.6,.35,400,3200,"bandpass",1.2),this.tone(180,.4,"sawtooth",.05,0,520)}thud(t){this.tone(140,.25,"sine",.25+t*.3,0,40),this.burst(.18+t*.12,.2+t*.25,1800,160,"lowpass")}scrape(t){this.burst(.09,.05+t*.06,3200,5200,"highpass")}chime(){this.tone(880,.25,"sine",.12),this.tone(1320,.3,"sine",.1,.07)}lap(){this.tone(660,.2,"triangle",.14),this.tone(990,.2,"triangle",.14,.1),this.tone(1320,.4,"triangle",.14,.2)}gateOpen(){this.tone(523,.18,"triangle",.12),this.tone(659,.18,"triangle",.12,.07),this.tone(784,.3,"triangle",.12,.14)}gateSealed(){this.tone(90,.45,"sawtooth",.2,0,50),this.tone(97,.45,"square",.1,0,55)}finish(t){(t?[523,659,784,1046]:[392,349,330,294]).forEach((n,s)=>this.tone(n,.3,"triangle",.14,s*.12))}startMusic(t){this.root=t,!(!this.ctx||this.musicRunning)&&(this.musicRunning=!0,this.step=0,this.nextStep=this.ctx.currentTime+.08,this.timer=window.setInterval(()=>this.schedule(),40))}stopMusic(){window.clearInterval(this.timer),this.musicRunning=!1}schedule(){const t=this.ctx;if(!t||t.state!=="running")return;const e=60/118/4;for(;this.nextStep<t.currentTime+.15;)this.note(this.step,this.nextStep),this.nextStep+=e,this.step=(this.step+1)%64}note(t,e){const n=this.ctx;if(!n||!this.musicGain||!this.noise)return;const s=Math.floor(t/16)%4,r=[0,3,5,7][s],o=t%16,a=h=>this.root*Math.pow(2,h/12),l=(h,u,d,f,g)=>{const _=n.createOscillator(),m=n.createGain(),p=n.createBiquadFilter();p.type="lowpass",p.frequency.value=g,_.type=u,_.frequency.value=h,m.gain.setValueAtTime(f,e),m.gain.exponentialRampToValueAtTime(1e-4,e+d),_.connect(p).connect(m).connect(this.musicGain),_.start(e),_.stop(e+d+.02)};o%2===0&&l(a(r-12),"sawtooth",.22,.2,700);const c=[0,7,12,15,12,7,10,7];if((o%2===1||o%4===0)&&l(a(r+c[o%8]),"triangle",.16,.1,3e3),o%4===0){const h=n.createOscillator(),u=n.createGain();h.frequency.setValueAtTime(130,e),h.frequency.exponentialRampToValueAtTime(40,e+.12),u.gain.setValueAtTime(.4,e),u.gain.exponentialRampToValueAtTime(1e-4,e+.16),h.connect(u).connect(this.musicGain),h.start(e),h.stop(e+.2)}if(o%4===2){const h=n.createBufferSource();h.buffer=this.noise;const u=n.createBiquadFilter();u.type="highpass",u.frequency.value=7e3;const d=n.createGain();d.gain.setValueAtTime(.06,e),d.gain.exponentialRampToValueAtTime(1e-4,e+.05),h.connect(u).connect(d).connect(this.musicGain),h.start(e,Math.random()*.5),h.stop(e+.07)}}}const rt={SEG_LEN:200,ROAD_W:2e3,CAM_H:1e3,FOV:100,FOV_BOOST:16,DRAW:240,PLAYER_Z:840,MAX_SPEED:12e3,KMH:.02667,ACCEL:2180,COAST:1330,BRAKE:7500,REV_ACCEL:1500,REV_MAX:.25,OVER_DECEL:3e3,OFFROAD_CAP:.3,OFFROAD_DECEL:5500,BOOST_MULT:1.3,BOOST_ACCEL:2,BOOST_DRAIN:24,BOOST_MIN:2,STEER:2.1,CENT:.5,GRIP:7,DRIFT_GRIP:2.2,DRIFT_STEER:1.3,DRIFT_CENT:.6,DRIFT_SCRUB:480,DRIFT_MIN_SPEED:.35,DRIFT_HOLD_SPEED:.3,DRIFT_GAIN:22,CLEAN_GAIN:2.4,CLEAN_AFTER_HIT:2,WALL_PENALTY:6,BUMP_PENALTY:3,RESERVE_START:30,OFFROAD_X:1,WALL_X:1.34,WALL_SCRAPE_X:1.24,WALL_SPEED_KEEP:.62,WALL_COOLDOWN:.35,SCRAPE_DECEL:2400,SPINE_HALF:.22,SPINE_RAIL:.26,SPINE_OUTER:.3,SPINE_INNER_CLAMP:.2,SPINE_SPEED_MULT:1.14,SPINE_ADVANCE:1.35,SPINE_DRAIN:5,SPINE_CRASH_KEEP:.3,SPINE_CRASH_X:.42,SPINE_GATE_COOLDOWN:.5,LAPS:3,CHECKPOINTS:4,COUNTDOWN:3.2,MAX_DT:.05,CAR_DS:260,CAR_DX:.3,CAR_WORLD_W:420},On=[{id:"cruise",name:"CRUISE",blurb:"Forgiving grip, fast reserve, gentle rivals.",ai:.84,grip:1.15,regen:1.25,threshold:35},{id:"velocity",name:"VELOCITY",blurb:"The intended race. Rivals push hard.",ai:.93,grip:1,regen:1,threshold:40},{id:"redline",name:"REDLINE",blurb:"Slippery grip, slow reserve, rivals at full speed.",ai:1,grip:.88,regen:.8,threshold:45}],yd=[{name:"ROOK",color:0,skill:1,lane:-.5,weaveAmp:.14,weaveHz:.31,start:{s:400,x:-.5},early:1.03,late:.98},{name:"SABLE",color:1,skill:.985,lane:.55,weaveAmp:.07,weaveHz:.23,start:{s:400,x:.5},early:1,late:1},{name:"CINDER",color:2,skill:.97,lane:-.15,weaveAmp:.1,weaveHz:.27,start:{s:0,x:-.5},early:.97,late:1.04}];function Sd(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const bd=(i,t,e)=>i+(t-i)*e*e,er=(i,t,e)=>i+(t-i)*(-Math.cos(e*Math.PI)/2+.5);function Ed(i){const t=[],e=()=>t.length?t[t.length-1].y2:0,n=(u,d)=>{const f=t.length;t.push({i:f,curve:u,y1:e(),y2:d,spine:!1,gate:0,cp:0,band:Math.floor(f/3)%2,sprites:[]})},s=(u,d,f,g,_)=>{const m=e(),p=m+_*rt.SEG_LEN,E=u+d+f;for(let v=0;v<u;v++)n(bd(0,g,v/u),er(m,p,v/E));for(let v=0;v<d;v++)n(g,er(m,p,(u+v)/E));for(let v=0;v<f;v++)n(er(g,0,v/f),er(m,p,(u+d+v)/E))};for(const u of i.sections)s(u[0],u[1],u[2],u[3],u[4]);s(30,30,30,0,-e()/rt.SEG_LEN),t[t.length-1].y2=0;const r=t.length,o=[],a=[];for(const u of i.spines){const d=Math.floor(u.at*r),f=Math.min(r-2,d+u.len);for(let g=d;g<f;g++)t[g].spine=!0;t[d].gate=1,t[f].gate=2,o.push(d),a.push(f)}[Math.floor(r/4),Math.floor(r/2),Math.floor(r*3/4),0].forEach((u,d)=>{t[u].cp=d+1});const c=Sd(i.seed);let h=6;for(;h<r-4;){for(const u of[-1,1]){if(c()<.2)continue;const d=c(),f=d<.45?"tower":d<.75?"sign":"pylon",g=f==="tower"?2.2+c()*4.2:f==="sign"?1.7+c()*1.4:1.35+c()*.3;t[h].sprites.push({kind:f,x:u*g,tex:Math.floor(c()*4)})}h+=4+Math.floor(c()*6)}return{def:i,segs:t,length:r*rt.SEG_LEN,spineStarts:o,spineEnds:a}}function wi(i,t){const e=i.segs.length,n=Math.floor(t/rt.SEG_LEN);return i.segs[(n%e+e)%e]}function wd(i,t){const e=wi(i,t),n=(t%rt.SEG_LEN+rt.SEG_LEN)%rt.SEG_LEN/rt.SEG_LEN;return e.y1+(e.y2-e.y1)*n}function Td(i,t){const e=i.length,n=(t%e+e)%e;let s=1/0;for(const r of i.spineStarts){let o=r*rt.SEG_LEN-n;o<0&&(o+=e),o<s&&(s=o)}return s}const ys=160;class Ad{constructor(){L(this,"pool",Array.from({length:ys},()=>({on:!1,x:0,y:0,vx:0,vy:0,life:0,max:1,size:2,color:"#ffffff",kind:0})));L(this,"cursor",0)}take(){for(let e=0;e<ys;e++){const n=this.pool[(this.cursor+e)%ys];if(!n.on)return this.cursor=(this.cursor+e+1)%ys,n}const t=this.pool[this.cursor];return this.cursor=(this.cursor+1)%ys,t}sparks(t,e,n,s,r){for(let o=0;o<s;o++){const a=this.take();a.on=!0,a.x=t,a.y=e,a.vx=(n*(.4+Math.random()*1.2)+(Math.random()-.5)*.9)*r*.9,a.vy=(-.3-Math.random()*1)*r*.8,a.max=a.life=.25+Math.random()*.4,a.size=1.5+Math.random()*2.2,a.color=Math.random()<.5?"#ec979a":"#eeb6b6",a.kind=0}}smoke(t,e,n,s){const r=this.take();r.on=!0,r.x=t+(Math.random()-.5)*n*.1,r.y=e,r.vx=(Math.random()-.5)*n*.25,r.vy=-n*(.1+Math.random()*.15),r.max=r.life=.5+Math.random()*.4,r.size=n*(.03+Math.random()*.03),r.color=s,r.kind=1}streak(t,e,n,s){const r=this.take();r.on=!0,r.x=t,r.y=e,r.vx=(Math.random()-.5)*n*.3,r.vy=n*(.9+Math.random()*.8),r.max=r.life=.22+Math.random()*.15,r.size=n*.012,r.color=s,r.kind=2}update(t){for(const e of this.pool)if(e.on){if(e.life-=t,e.life<=0){e.on=!1;continue}e.x+=e.vx*t,e.y+=e.vy*t,e.kind===0&&(e.vy+=900*t)}}clear(){for(const t of this.pool)t.on=!1}draw(t){for(const e of this.pool){if(!e.on)continue;const n=e.life/e.max;t.globalAlpha=n,t.fillStyle=e.color,e.kind===0?t.fillRect(e.x,e.y,e.size,e.size):e.kind===1?(t.beginPath(),t.arc(e.x,e.y,e.size*(2-n),0,6.283),t.fill()):t.fillRect(e.x,e.y,e.size,e.size*14*n)}t.globalAlpha=1}}const Hh=Object.freeze({red:"#E30016",wine:"#72151D",bone:"#F1EDE7",ink:"#030303",white:"#FFFFFF"});function Qo(i){let t=String(i).replace("#","").trim();(t.length===3||t.length===4)&&(t=[...t].map(n=>n+n).join(""));const e=parseInt(t.slice(0,6),16);return[e>>16&255,e>>8&255,e&255]}function Rd([i,t,e]){const n=s=>Math.max(0,Math.min(255,Math.round(s))).toString(16).padStart(2,"0");return`#${n(i)}${n(t)}${n(e)}`.toUpperCase()}function Bn(i,t,e){const n=Qo(i),s=Qo(t);return Rd(n.map((r,o)=>r+(s[o]-r)*e))}function Ze(i,t){const[e,n,s]=Qo(i);return`rgba(${e}, ${n}, ${s}, ${t})`}const{red:Cd,wine:Pd,bone:Ld,ink:Id,white:Dd}=Hh,Nd=Object.freeze({night:["ink","wine",.16],dusk:["ink","wine",.42],mesa:["wine","ink",.38],ember:["wine","red",.5],rose:["red","bone",.45],blush:["red","bone",.78],tan:["bone","wine",.24],saddle:["bone","wine",.52],umber:["wine","ink",.62],smoke:["bone","ink",.55],ash:["bone","ink",.32]}),Vl={red:Cd,wine:Pd,bone:Ld,ink:Id,white:Dd},Ud=Object.freeze(Object.fromEntries(Object.entries(Nd).map(([i,[t,e,n]])=>[i,Bn(Vl[t],Vl[e],n)]))),k=Object.freeze({...Hh,...Ud});Object.freeze({bg:k.night,bgDeep:k.ink,bgHorizon:k.dusk,surface:Bn(k.night,k.wine,.22),surfaceRaised:Bn(k.night,k.wine,.38),fg:k.bone,fgStrong:k.white,fgSecondary:k.ash,fgMuted:k.smoke,accent:k.red,accentDeep:k.wine,accentSoft:k.rose,line:k.ember,paper:k.bone,paperShade:k.tan,paperInk:Bn(k.ink,k.wine,.3),paperLine:k.saddle,player:k.bone,hostile:k.red,collectible:k.rose,world:k.tan,quiet:Bn(k.dusk,k.ash,.25)});Object.freeze({neutral:[k.ink,k.night,k.umber,k.smoke,k.tan,k.bone,k.white],red:[k.ink,k.wine,k.ember,k.red,k.rose,k.blush],moon:[k.ink,k.dusk,k.saddle,k.tan,k.bone,k.white],star:[k.ink,k.wine,k.red,k.rose,k.blush],earth:[k.ink,k.umber,k.mesa,k.saddle,k.tan,k.bone],wine:[k.ink,k.night,k.wine,k.ember,k.rose]});function Gh(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const $n=Math.PI*2;function Fd(i,t,e,n,s,{seed:r=7,density:o=.6,colors:a=[k.tan,k.ember],alpha:l=.08}={}){const c=Gh(r),h=Math.round(n*s*o/1e3);i.save();for(let u=0;u<h;u++){i.globalAlpha=l*(.4+c()*.6),i.fillStyle=a[c()*a.length|0];const d=c()<.9?1:2;i.fillRect(t+c()*n,e+c()*s,d,d)}i.restore()}function Vh(i,t,{angle:e=0,gap:n=4,color:s=k.ink,width:r=1,alpha:o=1,bounds:a}){const[l,c,h,u]=a;i.save(),i.beginPath(),t(i),i.clip(),i.globalAlpha=o,i.strokeStyle=s,i.lineWidth=r;const d=l+h/2,f=c+u/2,g=Math.hypot(h,u)/2+n;i.translate(d,f),i.rotate(e),i.beginPath();for(let _=-g;_<=g;_+=n)i.moveTo(-g,_),i.lineTo(g,_);i.stroke(),i.restore()}function Od(i,t,e,n,{face:s=k.bone,ink:r=k.wine,rim:o=k.ember,phase:a=0,shadow:l=k.night,rings:c=3,hatch:h=!0,glow:u=.18}={}){i.save();const d=(1+Math.cos((a%1+1)%1*$n))/2;if(u*=.15+.85*d,u>0){const g=i.createRadialGradient(t,e,n*.8,t,e,n*2.4);g.addColorStop(0,Ze(s,u)),g.addColorStop(1,Ze(s,0)),i.fillStyle=g,i.beginPath(),i.arc(t,e,n*2.4,0,$n),i.fill()}i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,$n),i.fill(),h&&Vh(i,g=>{g.arc(t,e,n,0,$n)},{angle:-.5,gap:Math.max(2.2,n/9),color:r,width:Math.max(.6,n/60),alpha:.22,bounds:[t-n,e-n*.1,n*2,n*1.1]}),i.strokeStyle=o;for(let g=0;g<c;g++)i.globalAlpha=.55-g*.12,i.lineWidth=Math.max(.8,n/40),i.beginPath(),i.arc(t,e,n*(1-.1*(g+1)),0,$n),i.stroke();i.globalAlpha=1,i.lineWidth=Math.max(1,n/26),i.beginPath(),i.arc(t,e,n,0,$n),i.stroke();const f=(a%1+1)%1;if(f>.001&&f<.999){i.save(),i.beginPath(),i.arc(t,e,n+.5,0,$n),i.clip(),i.fillStyle=l,i.globalAlpha=.9;const g=Math.cos(f*$n),_=f<.5;i.beginPath(),i.arc(t,e,n+1,_?-Math.PI/2:Math.PI/2,_?Math.PI/2:3*Math.PI/2,!1),i.ellipse(t,e,Math.abs(g)*(n+1),n+1,0,_?Math.PI/2:3*Math.PI/2,_?-Math.PI/2:Math.PI/2,g>0),i.fill(),i.restore()}i.restore()}function Wh(i,t,e,n,{seed:s=3,height:r=60,fill:o=k.mesa,strata:a=k.ember,bottom:l,plateaus:c=3,strataAlpha:h=.35}={}){const u=Gh(s),d=e-t,f=[[t,n-r*(.15+u()*.15)]],g=d/c;for(let m=0;m<c;m++){const p=t+m*g+g*(.1+u()*.15),E=t+(m+1)*g-g*(.1+u()*.15),v=n-r*(.65+u()*.35),x=g*(.06+u()*.06);f.push([p,n-r*(.15+u()*.2)]),f.push([p+x,v]),f.push([E-x,v+(u()-.5)*3]),f.push([E,n-r*(.15+u()*.2)])}f.push([e,n-r*(.12+u()*.15)]);const _=m=>{m.moveTo(t,l??n+2);for(const[p,E]of f)m.lineTo(p,E);m.lineTo(e,l??n+2),m.closePath()};return i.fillStyle=o,i.beginPath(),_(i),i.fill(),Vh(i,_,{angle:0,gap:Math.max(3,r/9),color:a,width:1,alpha:h,bounds:[t,n-r,d,(l??n)-n+r+2]}),f}function Xh(i,t,e,n,s,{color:r=k.ember,stitch:o=k.tan,radius:a=10,inset:l=6,corner:c=6,stitchAlpha:h=.6}={}){const u=(g,_,m,p,E,v)=>{g.beginPath(),g.moveTo(_+v,m),g.arcTo(_+p,m,_+p,m+E,v),g.arcTo(_+p,m+E,_,m+E,v),g.arcTo(_,m+E,_,m,v),g.arcTo(_,m,_+p,m,v),g.closePath()};i.save(),i.strokeStyle=r,i.lineWidth=2,u(i,t+1,e+1,n-2,s-2,a),i.stroke(),i.lineWidth=1,u(i,t+l,e+l,n-l*2,s-l*2,Math.max(2,a-l/2)),i.stroke(),i.globalAlpha=h,i.strokeStyle=o,i.setLineDash([3,4]);const d=l/2+1;u(i,t+d,e+d,n-d*2,s-d*2,Math.max(2,a-d/2)),i.stroke(),i.setLineDash([]),i.globalAlpha=1,i.fillStyle=r;const f=c;for(const[g,_]of[[t+l*2.2,e+l*2.2],[t+n-l*2.2,e+l*2.2],[t+l*2.2,e+s-l*2.2],[t+n-l*2.2,e+s-l*2.2]])i.beginPath(),i.moveTo(g,_-f),i.lineTo(g+f,_),i.lineTo(g,_+f),i.lineTo(g-f,_),i.closePath(),i.fill();i.restore()}function qh(i,t,e,n,{fill:s=k.ink,slit:r=k.red,telescopeAngle:o=-.9}={}){i.save(),i.fillStyle=s;const a=n*1.6,l=n*.8;i.fillRect(t-a/2,e-l,a,l),i.beginPath(),i.arc(t,e-l,a*.42,Math.PI,0),i.closePath(),i.fill(),i.save(),i.translate(t,e-l-a*.18),i.rotate(o),i.fillRect(0,-n*.07,n*.75,n*.14),i.restore(),i.strokeStyle=r,i.lineWidth=Math.max(1,n*.06),i.beginPath(),i.moveTo(t,e-l-a*.4),i.lineTo(t,e-l-1),i.stroke(),i.fillStyle=r,i.globalAlpha=.85,i.fillRect(t-n*.1,e-n*.36,n*.2,n*.36),i.restore()}const $h='"Rye", "Zilla Slab", Georgia, serif',Gs='"Zilla Slab", Georgia, serif',Bd=Ys("mystical-western-overdrive");function Ks(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("2d context unavailable");return[e,n]}function js(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Wl=["motel","diner","depot","oasis","assay","saloon","star","comet","orbit","mesa","fuel","inn"];function kd(i,t,e,n,s){const r=js(t),[o,a]=Ks(e,n),l=i.tints[Math.floor(r()*i.tints.length)],c=a.createLinearGradient(0,0,e,0);c.addColorStop(0,l),c.addColorStop(.5,k.mesa),c.addColorStop(1,l),a.fillStyle=c,a.globalAlpha=.75,a.fillRect(0,0,e,n),a.globalAlpha=1,a.fillStyle=k.umber,a.globalAlpha=.35;for(let f=4;f<n;f+=7)a.fillRect(0,f,e,1);a.globalAlpha=1;const h=Math.floor(e/14),u=Math.floor(n/18);for(let f=1;f<u;f++)for(let g=0;g<h;g++)if(r()<.45){const _=i.signs[Math.floor(r()*i.signs.length)];a.globalAlpha=.35+r()*.6,a.fillStyle=r()<.7?k.blush:_,a.fillRect(6+g*14,6+f*18,8,9)}a.globalAlpha=1;const d=i.signs[Math.floor(r()*2)];return a.fillStyle=d,a.fillRect(0,0,3,n),a.fillRect(e-3,0,3,n),a.fillRect(0,0,e,s?6:3),o}function zd(i,t,e){const n=js(t),[s,r]=Ks(220,320),o=i.signs[Math.floor(n()*i.signs.length)];return r.fillStyle=k.mesa,r.fillRect(104,120,12,200),r.fillStyle=k.umber,r.fillRect(6,6,208,118),Xh(r,6,6,208,118,{color:o,stitch:k.tan,radius:8,inset:7,corner:5}),e&&(r.lineWidth=6,r.strokeStyle=o,r.strokeRect(10,10,200,110)),r.fillStyle=o,r.font=`38px ${Ei($h)}`,r.textAlign="center",r.textBaseline="middle",r.fillText(Bd(`world.signWords.${Wl[Math.floor(n()*Wl.length)]}`),110,60,184),r.fillStyle=k.tan,r.font=`600 15px ${Ei(Gs)}`,r.fillText((Zr("mystical-western-overdrive:world.signLines")?.[0]??"").toLocaleUpperCase(Si()),110,96,184),s}function Hd(i,t){const e=js(t),[n,s]=Ks(48,320),r=i.signs[Math.floor(e()*i.signs.length)];return s.fillStyle=k.umber,s.fillRect(20,20,8,300),s.fillStyle=r,s.fillRect(12,4,24,26),s.fillRect(22,40,4,260),n}function Xl(i,t,e,n,s){const r=js(t),[o,a]=Ks(e,n);if(!s)return a.globalAlpha=.8,Wh(a,0,e,n,{seed:t*3+1,height:n*.7,fill:i.skyline,strata:k.ember,plateaus:5,strataAlpha:.25}),a.fillStyle=i.skyline,a.fillRect(0,n*.75,e,n*.25),a.globalAlpha=1,o;let l=Math.floor(e*.45),c=0;for(;c<e;){const h=28+Math.floor(r()*70),u=30+Math.floor(r()*80);a.fillStyle=i.skyline,a.globalAlpha=s?1:.7,a.fillRect(c,n-u,h,u),a.globalAlpha=s?.9:.5;for(let d=n-u+8;d<n-6;d+=11)for(let f=c+5;f<c+h-6;f+=9)r()<(s?.3:.2)&&(a.fillStyle=r()<.6?k.blush:i.signs[Math.floor(r()*i.signs.length)],a.fillRect(f,d,3,4));a.globalAlpha=1,s&&(a.fillStyle=i.signs[Math.floor(r()*i.signs.length)],a.globalAlpha=.85,a.fillRect(c,n-u,h,2)),c<=l&&l<c+h+6&&(a.globalAlpha=1,qh(a,c+h/2,n-u,40,{fill:i.skyline,slit:k.rose}),l=-1),a.globalAlpha=1,c+=h+Math.floor(r()*6)}return o}function Gd(i,t,e){const n=js(t*7+1),s=[[128,360],[160,520],[110,440],[180,300]],r=Array.from({length:90},()=>({x:n(),y:n()*.9,r:.5+n()*1.3,p:n()*6.28}));return{towers:s.map(([o,a],l)=>kd(i,t*31+l,o,a,e)),towerW:[1500,1800,1300,2e3],signs:[0,1,2,3].map(o=>zd(i,t*17+o,e)),pylons:[0,1,2,3].map(o=>Hd(i,t*13+o)),far:Xl(i,t*5+1,2048,260,!1),near:Xl(i,t*5+2,2048,300,!0),stars:r}}const Vd=[{body:k.bone,body2:k.tan,accent:k.white,glow:k.bone},{body:k.red,body2:k.ember,accent:k.rose,glow:k.red},{body:k.wine,body2:k.umber,accent:k.ember,glow:k.ember},{body:k.saddle,body2:k.mesa,accent:k.red,glow:k.red}];function Wd(i){const[t,e]=Ks(256,130),n=e.createRadialGradient(128,112,4,128,112,120);n.addColorStop(0,i.glow+"aa"),n.addColorStop(1,i.glow+"00"),e.fillStyle=n,e.fillRect(0,70,256,60),e.fillStyle=k.ink,e.fillRect(24,74,40,46),e.fillRect(192,74,40,46),e.fillStyle=k.umber,e.fillRect(28,78,6,38),e.fillRect(222,78,6,38);const s=e.createLinearGradient(0,56,0,108);s.addColorStop(0,i.body),s.addColorStop(1,i.body2),e.fillStyle=s,e.beginPath(),e.moveTo(18,104),e.lineTo(238,104),e.lineTo(232,72),e.lineTo(204,56),e.lineTo(52,56),e.lineTo(24,72),e.closePath(),e.fill();const r=e.createLinearGradient(0,22,0,58);r.addColorStop(0,k.mesa),r.addColorStop(1,k.ink),e.fillStyle=r,e.beginPath(),e.moveTo(70,58),e.lineTo(186,58),e.lineTo(166,24),e.lineTo(90,24),e.closePath(),e.fill(),e.fillStyle="rgba(255,255,255,0.18)",e.beginPath(),e.moveTo(96,28),e.lineTo(130,28),e.lineTo(112,54),e.lineTo(84,54),e.closePath(),e.fill(),e.fillStyle=i.body2,e.fillRect(52,36,8,24),e.fillRect(196,36,8,24),e.fillStyle=i.body,e.fillRect(34,28,188,10),e.fillStyle=i.accent,e.fillRect(34,28,188,2),e.shadowColor=k.red,e.shadowBlur=8,e.fillStyle=k.red,e.fillRect(40,70,176,9),e.fillStyle=k.blush,e.fillRect(60,72,136,3),e.shadowBlur=0,e.fillStyle="#060304",e.fillRect(62,90,132,20),e.fillStyle=i.body2;for(let o=0;o<6;o++)e.fillRect(70+o*21,92,4,16);return e.fillStyle="#f7f4f0",e.beginPath(),e.arc(96,100,6,0,7),e.arc(160,100,6,0,7),e.fill(),e.fillStyle="#060304",e.beginPath(),e.arc(96,100,3.5,0,7),e.arc(160,100,3.5,0,7),e.fill(),t}const ql=Ys("mystical-western-overdrive"),Di=(i,t)=>(i%t+t)%t,$l=6;class Xd{constructor(t){L(this,"kind","2d");L(this,"g");L(this,"fx",new Ad);L(this,"art",null);L(this,"artKey","");L(this,"cars",Vd.map(Wd));L(this,"skyFar",0);L(this,"skyNear",0);L(this,"lines",Array.from({length:44},(t,e)=>({ang:e/44*Math.PI*2+Math.sin(e*12.9)*.2,ph:e*.618%1,len:.12+e*7%5*.04})));L(this,"carX",0);L(this,"carY",0);L(this,"carW",0);L(this,"px1",[]);L(this,"py1",[]);L(this,"pw1",[]);L(this,"ps1",[]);L(this,"px2",[]);L(this,"py2",[]);L(this,"pw2",[]);L(this,"ps2",[]);L(this,"clip",[]);L(this,"vis",[]);L(this,"ok",[]);this.canvas=t;const e=t.getContext("2d",{alpha:!1});if(!e)throw new Error("Canvas 2D unavailable");this.g=e;for(const n of[this.px1,this.py1,this.pw1,this.ps1,this.px2,this.py2,this.pw2,this.ps2,this.clip])n.length=rt.DRAW+2}resize(t){const e=Math.min(window.devicePixelRatio||1,2);let n=window.innerWidth*e,s=window.innerHeight*e;const r=Math.sqrt(1920*1080/(n*s)),o=Math.min(1,r)*t;n=Math.max(320,Math.floor(n*o)),s=Math.max(240,Math.floor(s*o)),(this.canvas.width!==n||this.canvas.height!==s)&&(this.canvas.width=n,this.canvas.height=s)}clearFx(){this.fx.clear()}dispose(){this.art=null}getArt(t){const e=`${t.trackIdx}:${t.highContrast?1:0}:${Si()}`;return(!this.art||this.artKey!==e)&&(this.art=Gd(t.track.def.palette,t.track.def.seed,t.highContrast),this.artKey=e),this.art}quad(t,e,n,s,r,o,a,l,c){const h=this.g;h.fillStyle=c,h.beginPath(),h.moveTo(t,e),h.lineTo(n,s),h.lineTo(r,o),h.lineTo(a,l),h.closePath(),h.fill()}wall(t,e,n,s,r){const o=this.px1[t]+e*this.pw1[t],a=this.px2[t]+e*this.pw2[t],l=this.py1[t],c=this.py2[t],h=this.ps1[t]*n*(this.canvas.height/2),u=this.ps2[t]*n*(this.canvas.height/2);this.quad(o,l,a,c,a,c-u,o,l-h,s),this.quad(o,l-h*.86,a,c-u*.86,a,c-u,o,l-h,r)}render(t){const e=this.g,n=this.canvas.width,s=this.canvas.height,r=t.track.def.palette,o=this.getArt(t),a=t.highContrast,l=t.track.segs,c=l.length,h=rt.SEG_LEN,u=rt.FOV+rt.FOV_BOOST*t.boostAmt,d=1/Math.tan(u*Math.PI/360),f=rt.CAM_H+wd(t.track,t.s),g=t.s-rt.PLAYER_Z,_=Math.floor(g/h),m=(g-_*h)/h,p=l[Di(_,c)],E=l[Di(Math.floor(t.s/h),c)];this.skyFar+=E.curve*t.speedPct*t.dt*140,this.skyNear+=E.curve*t.speedPct*t.dt*260,this.fx.update(t.dt),e.save(),e.translate(t.shakeX,t.shakeY);const v=e.createLinearGradient(0,0,0,s/2);if(v.addColorStop(0,r.skyTop),v.addColorStop(.55,r.skyMid),v.addColorStop(1,r.skyBottom),e.fillStyle=v,e.fillRect(-40,-40,n+80,s/2+40),!a){for(const R of o.stars)e.globalAlpha=.2+.2*Math.sin(t.time*1.5+R.p),e.fillStyle=k.bone,e.fillRect(R.x*n,R.y*s*.42,R.r,R.r);e.globalAlpha=1}const x=s*.09,D=Di(n*.62-this.skyFar*.12*(n/1280),n+x*4)-x*2,T=s*.2;Od(e,D,T,x,{face:r.sun2,ink:k.wine,rim:k.ember,phase:.88,shadow:r.skyTop,rings:a?0:3,hatch:!a,glow:a?0:.14});const C=(R,q,st)=>{const K=s*st/R.height,pt=R.width*K;let Mt=-Di(q*K,pt);for(;Mt<n;Mt+=pt)e.drawImage(R,Mt,s/2-R.height*K+1,pt+1,R.height*K)};C(o.far,this.skyFar*.5,.2),C(o.near,this.skyNear,.26),e.fillStyle=r.ground0,e.fillRect(-40,s/2,n+80,s/2+40);const I=e.createLinearGradient(0,s/2-s*.09,0,s/2+2);I.addColorStop(0,r.fog+"00"),I.addColorStop(1,r.fog+(a?"66":"cc")),e.fillStyle=I,e.fillRect(-40,s/2-s*.09,n+80,s*.09+2);const S=t.gateOpen?r.accentA:k.red;let M=0,P=-(p.curve*m),F=s;const N=n/2,O=s/2;for(let R=0;R<rt.DRAW;R++){const q=_+R,st=l[Di(q,c)],K=q*h-g,pt=K+h,Mt=t.x*rt.ROAD_W-M,Ft=t.x*rt.ROAD_W-M-P;if(this.ok[R]=K>20,this.ok[R]){const J=d/K,ot=d/pt;this.ps1[R]=J,this.ps2[R]=ot,this.px1[R]=N+J*-Mt*N,this.px2[R]=N+ot*-Ft*N,this.py1[R]=O-J*(st.y1-f)*O,this.py2[R]=O-ot*(st.y2-f)*O,this.pw1[R]=J*rt.ROAD_W*N,this.pw2[R]=ot*rt.ROAD_W*N}if(M+=P,P+=st.curve,this.clip[R]=F,this.vis[R]=!1,!this.ok[R]||this.py2[R]>=this.py1[R]||this.py2[R]>=F)continue;this.vis[R]=!0;const Dt=this.px1[R],X=this.py1[R],Q=this.pw1[R],A=this.px2[R],dt=this.py2[R],tt=this.pw2[R],_t=st.band===0;e.fillStyle=_t?r.ground0:r.ground1,e.fillRect(-40,dt,n+80,X-dt+1);const at=Q/7,St=tt/7,gt=a?_t?k.white:k.rose:_t?r.rumble0:r.rumble1;this.quad(Dt-Q-at,X,A-tt-St,dt,A-tt,dt,Dt-Q,X,gt),this.quad(Dt+Q+at,X,A+tt+St,dt,A+tt,dt,Dt+Q,X,gt),this.quad(Dt-Q,X,A-tt,dt,A+tt,dt,Dt+Q,X,a?_t?k.ink:k.night:_t?r.road0:r.road1);const w=Q*.025,y=tt*.025;if(this.quad(Dt-Q+w,X,A-tt+y,dt,A-tt,dt,Dt-Q,X,r.edge),this.quad(Dt+Q-w,X,A+tt-y,dt,A+tt,dt,Dt+Q,X,r.edge),_t){const J=Q/(a?22:36),ot=tt/(a?22:36);for(let nt=1;nt<4;nt++){if(nt===2&&st.spine)continue;const Pt=-1+nt*2/4;this.quad(Dt+Pt*Q-J,X,A+Pt*tt-ot,dt,A+Pt*tt+ot,dt,Dt+Pt*Q+J,X,r.lane)}}if(st.spine){const J=rt.SPINE_HALF,ot=.5+.5*Math.sin(t.time*6-R*.35);e.globalAlpha=t.gateOpen?.2+.18*ot:.25,this.quad(Dt-J*Q,X,A-J*tt,dt,A+J*tt,dt,Dt+J*Q,X,S),e.globalAlpha=1;const nt=Q*.02,Pt=tt*.02;if(this.quad(Dt-J*Q-nt,X,A-J*tt-Pt,dt,A-J*tt+Pt,dt,Dt-J*Q+nt,X,S),this.quad(Dt+J*Q-nt,X,A+J*tt-Pt,dt,A+J*tt+Pt,dt,Dt+J*Q+nt,X,S),st.band===0&&t.gateOpen){const wt=Q*.16,Lt=tt*.16;e.globalAlpha=.55,this.quad(Dt-wt,X,A-Lt,dt,A,dt-(X-dt)*.2,Dt,X-(X-dt)*.2,S),this.quad(Dt+wt,X,A+Lt,dt,A,dt-(X-dt)*.2,Dt,X-(X-dt)*.2,S),e.globalAlpha=1}}const $=1-Math.exp(-Math.pow(R/rt.DRAW,2)*$l);$>.01&&(e.globalAlpha=a?$*.4:$,e.fillStyle=r.fog,e.fillRect(-40,dt,n+80,X-dt+1),e.globalAlpha=1),F=X}const Y=t.rivals.map(R=>Math.floor(R.s/h)-_);for(let R=rt.DRAW-1;R>0;R--){if(!this.ok[R])continue;const q=_+R,st=l[Di(q,c)],K=1-(1-Math.exp(-Math.pow(R/rt.DRAW,2)*$l))*(a?.4:.92);if(this.vis[R]){const X=st.band===0?k.umber:k.mesa;if(this.wall(R,rt.WALL_X,320,X,a?k.white:r.accentB),this.wall(R,-1.34,320,X,a?k.white:r.accentB),st.spine){const Q=t.gateOpen?r.accentA:k.red;e.globalAlpha=K,this.wall(R,rt.SPINE_RAIL,150,k.night,Q),this.wall(R,-.26,150,k.night,Q),e.globalAlpha=1}}const pt=this.px1[R],Mt=this.py1[R],Ft=this.ps1[R],Dt=this.clip[R];for(const X of st.sprites){let Q,A;X.kind==="tower"?(Q=o.towers[X.tex],A=o.towerW[X.tex]):X.kind==="sign"?(Q=o.signs[X.tex],A=1100):(Q=o.pylons[X.tex],A=150);const dt=A*Ft*N;if(dt<2)continue;const tt=dt*Q.height/Q.width,_t=pt+Ft*X.x*rt.ROAD_W*N-dt/2,at=Mt-tt,St=Math.max(0,at+tt-Dt);St>=tt||(e.globalAlpha=K,e.drawImage(Q,0,0,Q.width,Q.height*(1-St/tt),_t,at,dt,tt-St))}e.globalAlpha=1,st.cp>0&&this.vis[R]&&this.drawArch(R,st.cp,r.accentA,r.accentB,K,t.time),st.gate===1&&this.vis[R]?this.drawGate(R,t,K):st.gate===2&&this.vis[R]&&this.drawExit(R,r.accentB,K);for(let X=0;X<t.rivals.length;X++){if(Y[X]!==R)continue;const Q=t.rivals[X],A=(Q.s-q*h)/h,dt=this.ps1[R]+(this.ps2[R]-this.ps1[R])*A,tt=this.px1[R]+(this.px2[R]-this.px1[R])*A+dt*Q.x*rt.ROAD_W*N,_t=this.py1[R]+(this.py2[R]-this.py1[R])*A,at=rt.CAR_WORLD_W*dt*N;if(at<2)continue;const St=this.cars[1+Q.color%3],gt=at*St.height/St.width,w=Math.max(0,_t-Dt);e.globalAlpha=K,e.fillStyle="rgba(3, 3, 3,0.45)",e.beginPath(),e.ellipse(tt,_t,at*.5,at*.06,0,0,7),e.fill(),w<gt&&e.drawImage(St,0,0,St.width,St.height*(1-w/gt),tt-at/2,_t-gt,at,gt-w),e.globalAlpha=1}}const B=Math.min(n*.23,s*.46),W=this.cars[0],z=B*W.height/W.width,it=Math.sin(t.time*38)*(.5+t.speedPct*1.6)*(s/720),ht=N+t.steer*n*.012,ut=s*.945+it,mt=Math.max(-.22,Math.min(.22,t.steer*.04+t.vx*.03+(t.drifting?t.vx*.07:0)));if(this.carX=ht,this.carY=ut,this.carW=B,e.save(),e.translate(ht,ut),e.rotate(mt),e.fillStyle="rgba(3, 3, 3,0.5)",e.beginPath(),e.ellipse(0,-2,B*.52,B*.05,0,0,7),e.fill(),e.drawImage(W,-B/2,-z,B,z),t.boosting){e.globalCompositeOperation="lighter";for(const R of[-.125,.125]){const q=R*B,st=-z*.23,K=B*(.28+.06*Math.sin(t.time*90)),pt=e.createRadialGradient(q,st,0,q,st,K);pt.addColorStop(0,Ze(k.bone,.9)),pt.addColorStop(.35,Ze(k.rose,.7)),pt.addColorStop(1,Ze(k.red,0)),e.fillStyle=pt,e.fillRect(q-K,st-K,K*2,K*2)}e.globalCompositeOperation="source-over"}e.restore(),t.drifting&&t.speedPct>.3&&Math.random()<t.dt*60*.7&&(this.fx.smoke(ht-B*.32,ut-z*.08,B,Ze(k.tan,.5)),this.fx.smoke(ht+B*.32,ut-z*.08,B,Ze(k.tan,.5))),t.boosting&&Math.random()<t.dt*60*.9&&this.fx.streak(ht+(Math.random()<.5?-1:1)*B*.125,ut-z*.25,B,Math.random()<.5?k.bone:k.rose),this.fx.draw(e);const Et=t.speedLines?Math.max(0,t.speedPct-.45)*1.8+t.boostAmt*.6:0;if(Et>.02){const R=Math.min(1,Et)*(t.reducedMotion?.4:1),q=Math.hypot(n,s)*.55;e.lineWidth=Math.max(1,s/360),e.strokeStyle=t.boostAmt>.2?k.blush:k.bone;const st=s*.5;for(const K of this.lines){K.ph=(K.ph+t.dt*(.5+t.speedPct*1.7+t.boostAmt*1.4))%1;const pt=q*(.18+K.ph*.82),Mt=pt+q*K.len*(.3+K.ph)*(.6+t.boostAmt);e.globalAlpha=R*K.ph*.7,e.beginPath(),e.moveTo(N+Math.cos(K.ang)*pt,st+Math.sin(K.ang)*pt*.7),e.lineTo(N+Math.cos(K.ang)*Mt,st+Math.sin(K.ang)*Mt*.7),e.stroke()}e.globalAlpha=1}if(t.boostAmt>.02&&!a){const R=e.createRadialGradient(N,O,s*.3,N,O,s*1);R.addColorStop(0,Ze(k.rose,0)),R.addColorStop(1,Ze(k.ember,(t.reducedFlash?.14:.3)*t.boostAmt)),e.fillStyle=R,e.fillRect(-40,-40,n+80,s+80)}t.flash>.01&&!t.reducedFlash&&(e.globalAlpha=Math.min(1,t.flash)*.18,e.fillStyle=k.bone,e.fillRect(-40,-40,n+80,s+80),e.globalAlpha=1),e.restore()}sparks(t,e){this.fx.sparks(this.carX+t*this.carW*.5,this.carY-this.carW*.1,t,e,this.carW)}drawArch(t,e,n,s,r,o){const a=this.g,l=this.canvas.height,c=this.px1[t],h=this.py1[t],u=this.pw1[t],d=this.ps1[t]*900*(l/2),f=this.ps1[t]*130*(l/2);a.globalAlpha=r;const g=e===4?k.bone:n,_=Math.max(2,u*.05);if(a.fillStyle=g,a.fillRect(c-u*1.08-_,h-d,_*2,d),a.fillRect(c+u*1.08-_,h-d,_*2,d),e===4){const p=u*2.2/24;for(let E=0;E<24;E++)for(let v=0;v<2;v++)a.fillStyle=(E+v)%2===0?k.bone:k.ink,a.fillRect(c-u*1.1+E*p,h-d-f+v*f/2,p+.5,f/2+.5)}else a.fillStyle=s,a.fillRect(c-u*1.1,h-d-f,u*2.2,f),a.fillStyle=n,a.fillRect(c-u*1.1,h-d-f,u*2.2,Math.max(1,f*.12)),u>70&&(a.fillStyle=k.bone,a.font=`700 ${Math.max(10,Math.floor(f*.7))}px ${Ei(Gs)}`,a.textAlign="center",a.textBaseline="middle",a.fillText(ql("world.checkpoint",{n:e}).toLocaleUpperCase(Si()),c,h-d-f/2+Math.sin(o*3)*.5,u*2.1));a.globalAlpha=1}drawGate(t,e,n){const s=this.g,r=this.canvas.height,o=this.px1[t],a=this.py1[t],l=this.pw1[t],c=this.ps1[t]*620*(r/2),h=e.gateOpen,u=h?k.rose:k.red,d=h||e.reducedFlash?1:.7+.3*Math.sin(e.time*50);s.globalAlpha=n*d;const f=rt.SPINE_RAIL*l,g=Math.max(2,l*.035);if(h){const m=s.createLinearGradient(0,a-c,0,a);m.addColorStop(0,Ze(k.rose,0)),m.addColorStop(1,Ze(k.rose,.28)),s.fillStyle=m,s.fillRect(o-f,a-c,f*2,c)}else{s.fillStyle=Ze(k.red,.5),s.fillRect(o-f,a-c,f*2,c),s.save(),s.beginPath(),s.rect(o-f,a-c,f*2,c),s.clip(),s.fillStyle=Ze(k.ink,.8);const m=Math.max(8,c/6);for(let p=-c;p<f*2+c;p+=m*2)s.beginPath(),s.moveTo(o-f+p,a),s.lineTo(o-f+p+m,a),s.lineTo(o-f+p+m+c,a-c),s.lineTo(o-f+p+c,a-c),s.closePath(),s.fill();s.restore()}s.fillStyle=u,s.fillRect(o-f-g,a-c,g*2,c),s.fillRect(o+f-g,a-c,g*2,c);const _=Math.max(3,c*.16);s.fillRect(o-f-g,a-c-_*.4,f*2+g*2,_),s.lineWidth=g*1.4,s.strokeStyle=u,s.beginPath(),s.ellipse(o,a-c-_*.4,f+g,c*.32,0,Math.PI,0),s.stroke(),f>26&&(s.fillStyle=k.ink,s.font=`700 ${Math.max(9,Math.floor(_*.7))}px ${Ei(Gs)}`,s.textAlign="center",s.textBaseline="middle",s.fillText((h?ql("world.spineOpen"):e.gateText).toLocaleUpperCase(Si()),o,a-c+_*.1,(f+g)*2)),s.globalAlpha=1}drawExit(t,e,n){const s=this.g,r=this.canvas.height,o=this.px1[t],a=this.py1[t],l=this.pw1[t],c=this.ps1[t]*420*(r/2),h=rt.SPINE_RAIL*l,u=Math.max(2,l*.025);s.globalAlpha=n,s.fillStyle=e,s.fillRect(o-h-u,a-c,u*2,c),s.fillRect(o+h-u,a-c,u*2,c),s.fillRect(o-h-u,a-c,h*2+u*2,Math.max(2,c*.08)),s.globalAlpha=1}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tl="170",qd=0,Yl=1,$d=2,el=1,Yh=2,Un=3,ri=0,Ne=1,on=2,Hn=0,bi=1,Sn=2,Kl=3,jl=4,Yd=5,_i=100,Kd=101,jd=102,Zd=103,Jd=104,Qd=200,tf=201,ef=202,nf=203,ta=204,ea=205,sf=206,rf=207,of=208,af=209,lf=210,cf=211,hf=212,uf=213,df=214,na=0,ia=1,sa=2,as=3,ra=4,oa=5,aa=6,la=7,Kh=0,ff=1,pf=2,si=0,jh=1,Zh=2,Jh=3,nl=4,mf=5,Qh=6,tu=7,eu=300,ls=301,cs=302,ca=303,ha=304,Qr=306,Ti=1e3,Mi=1001,ua=1002,He=1003,gf=1004,nr=1005,bn=1006,ao=1007,yi=1008,Wn=1009,nu=1010,iu=1011,Vs=1012,il=1013,Ai=1014,En=1015,wn=1016,sl=1017,rl=1018,hs=1020,su=35902,ru=1021,ou=1022,gn=1023,au=1024,lu=1025,ns=1026,us=1027,ol=1028,al=1029,cu=1030,ll=1031,cl=1033,Or=33776,Br=33777,kr=33778,zr=33779,da=35840,fa=35841,pa=35842,ma=35843,ga=36196,_a=37492,va=37496,xa=37808,Ma=37809,ya=37810,Sa=37811,ba=37812,Ea=37813,wa=37814,Ta=37815,Aa=37816,Ra=37817,Ca=37818,Pa=37819,La=37820,Ia=37821,Hr=36492,Da=36494,Na=36495,hu=36283,Ua=36284,Fa=36285,Oa=36286,_f=3200,vf=3201,uu=0,xf=1,Fn="",qe="srgb",ms="srgb-linear",to="linear",ae="srgb",Ni=7680,Zl=519,Mf=512,yf=513,Sf=514,du=515,bf=516,Ef=517,wf=518,Tf=519,Ba=35044,ka=35048,Jl="300 es",kn=2e3,Wr=2001;class gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lo=Math.PI/180,Xr=180/Math.PI;function Gn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function Af(i,t){return(i%t+t)%t}function co(i,t,e){return(1-e)*i+e*t}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,s,r,o,a,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],E=s[1],v=s[4],x=s[7],D=s[2],T=s[5],C=s[8];return r[0]=o*_+a*E+l*D,r[3]=o*m+a*v+l*T,r[6]=o*p+a*x+l*C,r[1]=c*_+h*E+u*D,r[4]=c*m+h*v+u*T,r[7]=c*p+h*x+u*C,r[2]=d*_+f*E+g*D,r[5]=d*m+f*v+g*T,r[8]=d*p+f*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ho.makeScale(t,e)),this}rotate(t){return this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ho=new $t;function fu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){const i=qr("canvas");return i.style.display="block",i}const Ql={};function Us(i){i in Ql||(Ql[i]=!0,console.warn(i))}function Cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Pf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Lf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Qt={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=Vn(i.r),i.g=Vn(i.g),i.b=Vn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=is(i.r),i.g=is(i.g),i.b=is(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?to:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const tc=[.64,.33,.3,.6,.15,.06],ec=[.2126,.7152,.0722],nc=[.3127,.329],ic=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[ms]:{primaries:tc,whitePoint:nc,transfer:to,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:ec,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:tc,whitePoint:nc,transfer:ae,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:ec,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});let Ui;class If{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=qr("canvas")),Ui.width=t.width,Ui.height=t.height;const n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Df=0;class pu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uo(s[o].image)):r.push(uo(s[o]))}else r=uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?If.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nf=0;class Ue extends gs{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=Mi,s=Mi,r=bn,o=yi,a=gn,l=Wn,c=Ue.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Gn(),this.name="",this.source=new pu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ti:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ti:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=eu;Ue.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(f+1)/2,D=(p+1)/2,T=(h+d)/4,C=(u+_)/4,I=(g+m)/4;return v>x&&v>D?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=C/n):x>D?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=I/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=C/r,s=I/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uf extends gs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ue(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new pu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends Uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mu extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ff extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*_,E=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const D=Math.sqrt(v),T=Math.atan2(D,p*E);m=Math.sin(m*T)/D,a=Math.sin(a*T)/D}const x=a*E;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-a){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fo.copy(this).projectOnVector(t),this.sub(fo)}reflect(t){return this.sub(fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new U,rc=new Zs;class Ci{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),sr.subVectors(this.max,Ss),Fi.subVectors(t.a,Ss),Oi.subVectors(t.b,Ss),Bi.subVectors(t.c,Ss),Yn.subVectors(Oi,Fi),Kn.subVectors(Bi,Oi),li.subVectors(Fi,Bi);let e=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-li.z,li.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,li.z,0,-li.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-li.y,li.x,0];return!po(e,Fi,Oi,Bi,sr)||(e=[1,0,0,0,1,0,0,0,1],!po(e,Fi,Oi,Bi,sr))?!1:(rr.crossVectors(Yn,Kn),e=[rr.x,rr.y,rr.z],po(e,Fi,Oi,Bi,sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Pn=[new U,new U,new U,new U,new U,new U,new U,new U],dn=new U,ir=new Ci,Fi=new U,Oi=new U,Bi=new U,Yn=new U,Kn=new U,li=new U,Ss=new U,sr=new U,rr=new U,ci=new U;function po(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ci.fromArray(i,r);const a=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Of=new Ci,bs=new U,mo=new U;class Pi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Of.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);const e=bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(mo)),this.expandByPoint(bs.copy(t.center).sub(mo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new U,go=new U,or=new U,jn=new U,_o=new U,ar=new U,vo=new U;class hl{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){go.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(go);const r=t.distanceTo(e)*.5,o=-this.direction.dot(or),a=jn.dot(this.direction),l=-jn.dot(or),c=jn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(go).addScaledVector(or,d),f}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);const n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,s,r){_o.subVectors(e,t),ar.subVectors(n,t),vo.crossVectors(_o,ar);let o=this.direction.dot(vo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);const l=a*this.direction.dot(ar.crossVectors(jn,ar));if(l<0)return null;const c=a*this.direction.dot(_o.cross(jn));if(c<0||l+c>o)return null;const h=-a*jn.dot(vo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),o=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bf,t,kf)}lookAt(t,e,n){const s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Zn.crossVectors(n,Ke),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Zn.crossVectors(n,Ke)),Zn.normalize(),lr.crossVectors(Ke,Zn),s[0]=Zn.x,s[4]=lr.x,s[8]=Ke.x,s[1]=Zn.y,s[5]=lr.y,s[9]=Ke.y,s[2]=Zn.z,s[6]=lr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],E=n[3],v=n[7],x=n[11],D=n[15],T=s[0],C=s[4],I=s[8],S=s[12],M=s[1],P=s[5],F=s[9],N=s[13],O=s[2],Y=s[6],B=s[10],W=s[14],z=s[3],it=s[7],ht=s[11],ut=s[15];return r[0]=o*T+a*M+l*O+c*z,r[4]=o*C+a*P+l*Y+c*it,r[8]=o*I+a*F+l*B+c*ht,r[12]=o*S+a*N+l*W+c*ut,r[1]=h*T+u*M+d*O+f*z,r[5]=h*C+u*P+d*Y+f*it,r[9]=h*I+u*F+d*B+f*ht,r[13]=h*S+u*N+d*W+f*ut,r[2]=g*T+_*M+m*O+p*z,r[6]=g*C+_*P+m*Y+p*it,r[10]=g*I+_*F+m*B+p*ht,r[14]=g*S+_*N+m*W+p*ut,r[3]=E*T+v*M+x*O+D*z,r[7]=E*C+v*P+x*Y+D*it,r[11]=E*I+v*F+x*B+D*ht,r[15]=E*S+v*N+x*W+D*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,x=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,D=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,T=e*E+n*v+s*x+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=E*C,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*C,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*C,t[4]=v*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=x*C,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*C,t[12]=D*C,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,E=l*c,v=l*h,x=l*u,D=n.x,T=n.y,C=n.z;return s[0]=(1-(_+p))*D,s[1]=(f+x)*D,s[2]=(g-v)*D,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(d+p))*T,s[6]=(m+E)*T,s[7]=0,s[8]=(g+v)*C,s[9]=(m-E)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),a=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);const c=1/r,h=1/o,u=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=kn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===kn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Wr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h;let g,_;if(a===kn)g=(o+r)*u,_=-2*u;else if(a===Wr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ki=new U,fn=new re,Bf=new U(0,0,0),kf=new U(1,1,1),Zn=new U,lr=new U,Ke=new U,oc=new re,ac=new Zs;class Tn{constructor(t=0,e=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ac.setFromEuler(this),this.setFromQuaternion(ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class gu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zf=0;const lc=new U,zi=new Zs,In=new re,cr=new U,Es=new U,Hf=new U,Gf=new Zs,cc=new U(1,0,0),hc=new U(0,1,0),uc=new U(0,0,1),dc={type:"added"},Vf={type:"removed"},Hi={type:"childadded",child:null},xo={type:"childremoved",child:null};class pe extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pe.DEFAULT_UP.clone();const t=new U,e=new Tn,n=new Zs,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new $t}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(cc,t)}rotateY(t){return this.rotateOnAxis(hc,t)}rotateZ(t){return this.rotateOnAxis(uc,t)}translateOnAxis(t,e){return lc.copy(t).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cc,t)}translateY(t){return this.translateOnAxis(hc,t)}translateZ(t){return this.translateOnAxis(uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Es,cr,this.up):In.lookAt(cr,Es,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(In),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vf),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}pe.DEFAULT_UP=new U(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new U,Dn=new U,Mo=new U,Nn=new U,Gi=new U,Vi=new U,fc=new U,yo=new U,So=new U,bo=new U,Eo=new he,wo=new he,To=new he;class an{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pn.subVectors(t,e),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pn.subVectors(s,e),Dn.subVectors(n,e),Mo.subVectors(t,e);const o=pn.dot(pn),a=pn.dot(Dn),l=pn.dot(Mo),c=Dn.dot(Dn),h=Dn.dot(Mo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(o,Nn.y),l.addScaledVector(a,Nn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Eo.setScalar(0),wo.setScalar(0),To.setScalar(0),Eo.fromBufferAttribute(t,e),wo.fromBufferAttribute(t,n),To.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Eo,r.x),o.addScaledVector(wo,r.y),o.addScaledVector(To,r.z),o}static isFrontFacing(t,e,n,s){return pn.subVectors(n,e),Dn.subVectors(t,e),pn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),pn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return an.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Gi.subVectors(s,n),Vi.subVectors(r,n),yo.subVectors(t,n);const l=Gi.dot(yo),c=Vi.dot(yo);if(l<=0&&c<=0)return e.copy(n);So.subVectors(t,s);const h=Gi.dot(So),u=Vi.dot(So);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Gi,o);bo.subVectors(t,r);const f=Gi.dot(bo),g=Vi.dot(bo);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Vi,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return fc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(fc,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Gi,o).addScaledVector(Vi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Af(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ao(o,r,t+1/3),this.g=Ao(o,r,t),this.b=Ao(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=_u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Qt.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ce(Ie.r*255,0,255))*65536+Math.round(Ce(Ie.g*255,0,255))*256+Math.round(Ce(Ie.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=qe){Qt.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,s=Ie.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(hr);const n=co(Jn.h,hr.h,e),s=co(Jn.s,hr.s,e),r=co(Jn.l,hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new ft;ft.NAMES=_u;let Wf=0;class oi extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Gn(),this.name="",this.blending=bi,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ee extends oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new U,ur=new ct;class Fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ba,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ur.fromBufferAttribute(this,e),ur.applyMatrix3(t),this.setXY(e,ur.x,ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ba&&(t.usage=this.usage),t}}class vu extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xu extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xf=0;const en=new re,Ro=new pe,Wi=new U,je=new Ci,ws=new Ci,Te=new U;class ye extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fu(t)?xu:vu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(je.min,ws.min),je.expandByPoint(Te),Te.addVectors(je.max,ws.max),je.expandByPoint(Te)):(je.expandByPoint(ws.min),je.expandByPoint(ws.max))}je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Te.fromBufferAttribute(a,c),l&&(Wi.fromBufferAttribute(t,c),Te.add(Wi)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new U,l[I]=new U;const c=new U,h=new U,u=new U,d=new ct,f=new ct,g=new ct,_=new U,m=new U;function p(I,S,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(_),a[S].add(_),a[M].add(_),l[I].add(m),l[S].add(m),l[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,S=E.length;I<S;++I){const M=E[I],P=M.start,F=M.count;for(let N=P,O=P+F;N<O;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const v=new U,x=new U,D=new U,T=new U;function C(I){D.fromBufferAttribute(s,I),T.copy(D);const S=a[I];v.copy(S),v.sub(D.multiplyScalar(D.dot(S))).normalize(),x.crossVectors(T,S);const P=x.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,S=E.length;I<S;++I){const M=E[I],P=M.start,F=M.count;for(let N=P,O=P+F;N<O;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Fe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pc=new re,hi=new hl,dr=new Pi,mc=new U,fr=new U,pr=new U,mr=new U,Co=new U,gr=new U,gc=new U,_r=new U;class Ht extends pe{constructor(t=new ye,e=new ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Co.fromBufferAttribute(u,t),o?gr.addScaledVector(Co,h):gr.addScaledVector(Co.sub(e),h))}e.add(gr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(dr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(dr,mc)===null||hi.origin.distanceToSquared(mc)>(t.far-t.near)**2))&&(pc.copy(r).invert(),hi.copy(t.ray).applyMatrix4(pc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=E,D=v;x<D;x+=3){const T=a.getX(x),C=a.getX(x+1),I=a.getX(x+2);s=vr(this,p,t,n,c,h,u,T,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=vr(this,o,t,n,c,h,u,E,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=E,D=v;x<D;x+=3){const T=x,C=x+1,I=x+2;s=vr(this,p,t,n,c,h,u,T,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=m,v=m+1,x=m+2;s=vr(this,o,t,n,c,h,u,E,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function qf(i,t,e,n,s,r,o,a){let l;if(t.side===Ne?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ri,a),l===null)return null;_r.copy(a),_r.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:i}}function vr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fr),i.getVertexPosition(l,pr),i.getVertexPosition(c,mr);const h=qf(i,t,e,n,fr,pr,mr,gc);if(h){const u=new U;an.getBarycoord(gc,fr,pr,mr,u),s&&(h.uv=an.getInterpolatedAttribute(s,a,l,c,u,new ct)),r&&(h.uv1=an.getInterpolatedAttribute(r,a,l,c,u,new ct)),o&&(h.normal=an.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};an.getNormal(fr,pr,mr,d.normal),h.face=d,h.barycoord=u}return h}class fe extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(_,m,p,E,v,x,D,T,C,I,S){const M=x/C,P=D/I,F=x/2,N=D/2,O=T/2,Y=C+1,B=I+1;let W=0,z=0;const it=new U;for(let ht=0;ht<B;ht++){const ut=ht*P-N;for(let mt=0;mt<Y;mt++){const Et=mt*M-F;it[_]=Et*E,it[m]=ut*v,it[p]=O,c.push(it.x,it.y,it.z),it[_]=0,it[m]=0,it[p]=T>0?1:-1,h.push(it.x,it.y,it.z),u.push(mt/C),u.push(1-ht/I),W+=1}}for(let ht=0;ht<I;ht++)for(let ut=0;ut<C;ut++){const mt=d+ut+Y*ht,Et=d+ut+Y*(ht+1),R=d+(ut+1)+Y*(ht+1),q=d+(ut+1)+Y*ht;l.push(mt,Et,q),l.push(Et,R,q),z+=6}a.addGroup(f,z,S),f+=z,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=ds(i[e]);for(const s in n)t[s]=n[s]}return t}function $f(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Ws={clone:ds,merge:Be};var Yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class De extends oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=$f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yu extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new U,_c=new ct,vc=new ct;class $e extends yu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,_c,vc),e.subVectors(vc,_c)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,qi=1;class jf extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $e(Xi,qi,t,e);s.layers=this.layers,this.add(s);const r=new $e(Xi,qi,t,e);r.layers=this.layers,this.add(r);const o=new $e(Xi,qi,t,e);o.layers=this.layers,this.add(o);const a=new $e(Xi,qi,t,e);a.layers=this.layers,this.add(a);const l=new $e(Xi,qi,t,e);l.layers=this.layers,this.add(l);const c=new $e(Xi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Su extends Ue{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ls,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zf extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Su(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fe(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Hn});r.uniforms.tEquirect.value=e;const o=new Ht(s,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=bn),new jf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Po=new U,Jf=new U,Qf=new $t;class mi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Po.subVectors(n,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Qf.getNormalMatrix(t),s=this.coplanarPoint(Po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new Pi,xr=new U;class ul{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],E=s[13],v=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,m-f,x-p).normalize(),n[1].setComponents(l+r,d+c,m+f,x+p).normalize(),n[2].setComponents(l+o,d+h,m+g,x+E).normalize(),n[3].setComponents(l-o,d-h,m-g,x-E).normalize(),n[4].setComponents(l-a,d-u,m-_,x-v).normalize(),e===kn)n[5].setComponents(l+a,d+u,m+_,x+v).normalize();else if(e===Wr)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Je extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const E=p*d-o;for(let v=0;v<c;v++){const x=v*u-r;g.push(x,-E,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){const v=E+c*p,x=E+c*(p+1),D=E+1+c*(p+1),T=E+1+c*p;f.push(v,x,T),f.push(x,D,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.width,t.height,t.widthSegments,t.heightSegments)}}var ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,wp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,Qp=`struct PhysicalMaterial {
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
}`,tm=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e0=`uniform sampler2D t2D;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`#include <common>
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
}`,a0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,_0=`#define LAMBERT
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
}`,v0=`#define MATCAP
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
}`,x0=`#define MATCAP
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
}`,M0=`#define NORMAL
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
}`,y0=`#define NORMAL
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
}`,S0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,w0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,A0=`#define TOON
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
}`,R0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,L0=`uniform vec3 color;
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
}`,I0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:ep,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:sp,alphatest_fragment:rp,alphatest_pars_fragment:op,aomap_fragment:ap,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:hp,begin_vertex:up,beginnormal_vertex:dp,bsdfs:fp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:vp,clipping_planes_vertex:xp,color_fragment:Mp,color_pars_fragment:yp,color_pars_vertex:Sp,color_vertex:bp,common:Ep,cube_uv_reflection_fragment:wp,defaultnormal_vertex:Tp,displacementmap_pars_vertex:Ap,displacementmap_vertex:Rp,emissivemap_fragment:Cp,emissivemap_pars_fragment:Pp,colorspace_fragment:Lp,colorspace_pars_fragment:Ip,envmap_fragment:Dp,envmap_common_pars_fragment:Np,envmap_pars_fragment:Up,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:$p,envmap_vertex:Op,fog_vertex:Bp,fog_pars_vertex:kp,fog_fragment:zp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:Xp,lights_pars_begin:qp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Kp,lights_phong_fragment:jp,lights_phong_pars_fragment:Zp,lights_physical_fragment:Jp,lights_physical_pars_fragment:Qp,lights_fragment_begin:tm,lights_fragment_maps:em,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:dm,morphinstance_vertex:fm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:_m,normal_fragment_begin:vm,normal_fragment_maps:xm,normal_pars_fragment:Mm,normal_pars_vertex:ym,normal_vertex:Sm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Pm,project_vertex:Lm,dithering_fragment:Im,dithering_pars_fragment:Dm,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:Om,shadowmap_vertex:Bm,shadowmask_pars_fragment:km,skinbase_vertex:zm,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Vm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:$m,transmission_fragment:Ym,transmission_pars_fragment:Km,uv_pars_fragment:jm,uv_pars_vertex:Zm,uv_vertex:Jm,worldpos_vertex:Qm,background_vert:t0,background_frag:e0,backgroundCube_vert:n0,backgroundCube_frag:i0,cube_vert:s0,cube_frag:r0,depth_vert:o0,depth_frag:a0,distanceRGBA_vert:l0,distanceRGBA_frag:c0,equirect_vert:h0,equirect_frag:u0,linedashed_vert:d0,linedashed_frag:f0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:_0,meshmatcap_vert:v0,meshmatcap_frag:x0,meshnormal_vert:M0,meshnormal_frag:y0,meshphong_vert:S0,meshphong_frag:b0,meshphysical_vert:E0,meshphysical_frag:w0,meshtoon_vert:T0,meshtoon_frag:A0,points_vert:R0,points_frag:C0,shadow_vert:P0,shadow_frag:L0,sprite_vert:I0,sprite_frag:D0},Tt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},xn={basic:{uniforms:Be([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Be([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Be([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Be([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Be([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Be([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Be([Tt.points,Tt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Be([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Be([Tt.common,Tt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Be([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Be([Tt.sprite,Tt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Be([Tt.common,Tt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Be([Tt.lights,Tt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};xn.physical={uniforms:Be([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Mr={r:0,b:0,g:0},di=new Tn,N0=new re;function U0(i,t,e,n,s,r,o){const a=new ft(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?e:t).get(v)),v}function _(E){let v=!1;const x=g(E);x===null?p(a,l):x&&x.isColor&&(p(x,1),v=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,v){const x=g(v);x&&(x.isCubeTexture||x.mapping===Qr)?(h===void 0&&(h=new Ht(new fe(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:ds(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),di.copy(v.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(di)),h.material.toneMapped=Qt.getTransfer(x.colorSpace)!==ae,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ht(new Je(2,2),new De({name:"BackgroundMaterial",uniforms:ds(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function p(E,v){E.getRGB(Mr,Mu(i)),n.buffers.color.setClear(Mr.r,Mr.g,Mr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,p(a,l)},render:_,addToRenderList:m}}function F0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,P,F,N,O){let Y=!1;const B=u(N,F,P);r!==B&&(r=B,c(r.object)),Y=f(M,N,F,O),Y&&g(M,N,F,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,x(M,P,F,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,F){const N=F.wireframe===!0;let O=n[M.id];O===void 0&&(O={},n[M.id]=O);let Y=O[P.id];Y===void 0&&(Y={},O[P.id]=Y);let B=Y[N];return B===void 0&&(B=d(l()),Y[N]=B),B}function d(M){const P=[],F=[],N=[];for(let O=0;O<e;O++)P[O]=0,F[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,P,F,N){const O=r.attributes,Y=P.attributes;let B=0;const W=F.getAttributes();for(const z in W)if(W[z].location>=0){const ht=O[z];let ut=Y[z];if(ut===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ht===void 0||ht.attribute!==ut||ut&&ht.data!==ut.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(M,P,F,N){const O={},Y=P.attributes;let B=0;const W=F.getAttributes();for(const z in W)if(W[z].location>=0){let ht=Y[z];ht===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor));const ut={};ut.attribute=ht,ht&&ht.data&&(ut.data=ht.data),O[z]=ut,B++}r.attributes=O,r.attributesNum=B,r.index=N}function _(){const M=r.newAttributes;for(let P=0,F=M.length;P<F;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const F=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;F[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),O[M]!==P&&(i.vertexAttribDivisor(M,P),O[M]=P)}function E(){const M=r.newAttributes,P=r.enabledAttributes;for(let F=0,N=P.length;F<N;F++)P[F]!==M[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function v(M,P,F,N,O,Y,B){B===!0?i.vertexAttribIPointer(M,P,F,O,Y):i.vertexAttribPointer(M,P,F,N,O,Y)}function x(M,P,F,N){_();const O=N.attributes,Y=F.getAttributes(),B=P.defaultAttributeValues;for(const W in Y){const z=Y[W];if(z.location>=0){let it=O[W];if(it===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),it!==void 0){const ht=it.normalized,ut=it.itemSize,mt=t.get(it);if(mt===void 0)continue;const Et=mt.buffer,R=mt.type,q=mt.bytesPerElement,st=R===i.INT||R===i.UNSIGNED_INT||it.gpuType===il;if(it.isInterleavedBufferAttribute){const K=it.data,pt=K.stride,Mt=it.offset;if(K.isInstancedInterleavedBuffer){for(let Ft=0;Ft<z.locationSize;Ft++)p(z.location+Ft,K.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ft=0;Ft<z.locationSize;Ft++)m(z.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let Ft=0;Ft<z.locationSize;Ft++)v(z.location+Ft,ut/z.locationSize,R,ht,pt*q,(Mt+ut/z.locationSize*Ft)*q,st)}else{if(it.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)p(z.location+K,it.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let K=0;K<z.locationSize;K++)v(z.location+K,ut/z.locationSize,R,ht,ut*q,ut/z.locationSize*K*q,st)}}else if(B!==void 0){const ht=B[W];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(z.location,ht);break;case 3:i.vertexAttrib3fv(z.location,ht);break;case 4:i.vertexAttrib4fv(z.location,ht);break;default:i.vertexAttrib1fv(z.location,ht)}}}}E()}function D(){I();for(const M in n){const P=n[M];for(const F in P){const N=P[F];for(const O in N)h(N[O].object),delete N[O];delete P[F]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const F in P){const N=P[F];for(const O in N)h(N[O].object),delete N[O];delete P[F]}delete n[M.id]}function C(M){for(const P in n){const F=n[P];if(F[M.id]===void 0)continue;const N=F[M.id];for(const O in N)h(N[O].object),delete N[O];delete F[M.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function O0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function B0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==En&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:D,maxSamples:T}}function k0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new mi,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const E=r?0:n,v=E*4;let x=p.clippingState||null;l.value=x,x=h(g,d,v,f);for(let D=0;D!==v;++D)x[D]=e[D];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(E,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function z0(i){let t=new WeakMap;function e(o,a){return a===ca?o.mapping=ls:a===ha&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ca||a===ha)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Zf(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class dl extends yu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Qi=4,xc=[.125,.215,.35,.446,.526,.582],vi=20,Lo=new dl,Mc=new ft;let Io=null,Do=0,No=0,Uo=!1;const gi=(1+Math.sqrt(5))/2,$i=1/gi,yc=[new U(-gi,$i,0),new U(gi,$i,0),new U(-$i,0,gi),new U($i,0,gi),new U(0,gi,-$i),new U(0,gi,$i),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class za{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Io=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Io,Do,No),this._renderer.xr.enabled=Uo,t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Io=this._renderer.getRenderTarget(),Do=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:wn,format:gn,colorSpace:ms,depthBuffer:!1},s=Sc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H0(r)),this._blurMaterial=G0(r,t,e)}return s}_compileMaterial(t){const e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,Lo)}_sceneToCubeUV(t,e,n,s){const a=new $e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Mc),h.toneMapping=si,h.autoClear=!1;const f=new ee({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new Ht(new fe,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Mc),_=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):E===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const v=this._cubeSize;yr(s,E*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Lo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yc[(s-r-1)%yc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ht(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let E=0;for(let C=0;C<vi;++C){const I=C/_,S=Math.exp(-I*I/2);p.push(S),C===0?E+=S:C<m&&(E+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const x=this._sizeLods[s],D=3*x*(s>v-Qi?s-v+Qi:0),T=4*(this._cubeSize-x);yr(e,D,T,3*x,2*x),l.setRenderTarget(e),l.render(u,Lo)}}function H0(i){const t=[],e=[],n=[];let s=i;const r=i-Qi+1+xc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Qi?l=xc[o-i+Qi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,I=T>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];E.set(S,_*g*T),v.set(d,m*g*T);const M=[T,T,T,T,T,T];x.set(M,p*g*T)}const D=new ye;D.setAttribute("position",new Fe(E,_)),D.setAttribute("uv",new Fe(v,m)),D.setAttribute("faceIndex",new Fe(x,p)),t.push(D),s>Qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sc(i,t,e){const n=new cn(i,t,e);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function G0(i,t,e){const n=new Float32Array(vi),s=new U(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fl(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function bc(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Ec(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function fl(){return`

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
	`}function V0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ca||l===ha,h=l===ls||l===cs;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new za(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new za(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function W0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function X0(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const E=f.array;_=f.version;for(let v=0,x=E.length;v<x;v+=3){const D=E[v+0],T=E[v+1],C=E[v+2];d.push(D,T,T,C,C,D)}}else if(g!==void 0){const E=g.array;_=g.version;for(let v=0,x=E.length/3-1;v<x;v+=3){const D=v+0,T=v+1,C=v+2;d.push(D,T,T,C,C,D)}}else return;const m=new(fu(d)?xu:vu)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function q0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y0(i,t,e){const n=new WeakMap,s=new he;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,D=1;x>t.maxTextureSize&&(D=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const T=new Float32Array(x*D*4*u),C=new mu(T,x,D,u);C.type=En,C.needsUpdate=!0;const I=v*4;for(let M=0;M<u;M++){const P=m[M],F=p[M],N=E[M],O=x*D*4*M;for(let Y=0;Y<P.count;Y++){const B=Y*I;f===!0&&(s.fromBufferAttribute(P,Y),T[O+B+0]=s.x,T[O+B+1]=s.y,T[O+B+2]=s.z,T[O+B+3]=0),g===!0&&(s.fromBufferAttribute(F,Y),T[O+B+4]=s.x,T[O+B+5]=s.y,T[O+B+6]=s.z,T[O+B+7]=0),_===!0&&(s.fromBufferAttribute(N,Y),T[O+B+8]=s.x,T[O+B+9]=s.y,T[O+B+10]=s.z,T[O+B+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new ct(x,D)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function K0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Eu extends Ue{constructor(t,e,n,s,r,o,a,l,c,h=ns){if(h!==ns&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Ai),n===void 0&&h===us&&(n=hs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const wu=new Ue,wc=new Eu(1,1),Tu=new mu,Au=new Ff,Ru=new Su,Tc=[],Ac=[],Rc=new Float32Array(16),Cc=new Float32Array(9),Pc=new Float32Array(4);function _s(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Tc[s];if(r===void 0&&(r=new Float32Array(s),Tc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eo(i,t){let e=Ac[t];e===void 0&&(e=new Int32Array(t),Ac[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function tg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Ee(e,n))return;Pc.set(n),i.uniformMatrix2fv(this.addr,!1,Pc),we(e,n)}}function eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Ee(e,n))return;Cc.set(n),i.uniformMatrix3fv(this.addr,!1,Cc),we(e,n)}}function ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Ee(e,n))return;Rc.set(n),i.uniformMatrix4fv(this.addr,!1,Rc),we(e,n)}}function ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wc.compareFunction=du,r=wc):r=wu,e.setTexture2D(t||r,s)}function dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Au,s)}function fg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ru,s)}function pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function mg(i){switch(i){case 5126:return j0;case 35664:return Z0;case 35665:return J0;case 35666:return Q0;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return ag;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,t){i.uniform1fv(this.addr,t)}function _g(i,t){const e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function vg(i,t){const e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function xg(i,t){const e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function Mg(i,t){const e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yg(i,t){const e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sg(i,t){const e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bg(i,t){i.uniform1iv(this.addr,t)}function Eg(i,t){i.uniform2iv(this.addr,t)}function wg(i,t){i.uniform3iv(this.addr,t)}function Tg(i,t){i.uniform4iv(this.addr,t)}function Ag(i,t){i.uniform1uiv(this.addr,t)}function Rg(i,t){i.uniform2uiv(this.addr,t)}function Cg(i,t){i.uniform3uiv(this.addr,t)}function Pg(i,t){i.uniform4uiv(this.addr,t)}function Lg(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wu,r[o])}function Ig(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Au,r[o])}function Dg(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ru,r[o])}function Ng(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tu,r[o])}function Ug(i){switch(i){case 5126:return gg;case 35664:return _g;case 35665:return vg;case 35666:return xg;case 35674:return Mg;case 35675:return yg;case 35676:return Sg;case 5124:case 35670:return bg;case 35667:case 35671:return Eg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}class Fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mg(e.type)}}class Og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ug(e.type)}}class Bg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Fo=/(\w+)(\])?(\[|\.)?/g;function Lc(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){const n=i.name,s=n.length;for(Fo.lastIndex=0;;){const r=Fo.exec(n),o=Fo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lc(e,c===void 0?new Fg(a,i,t):new Og(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Bg(a),Lc(e,u)),e=u}}}class Gr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ic(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const zg=37297;let Hg=0;function Gg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Dc=new $t;function Vg(i){Qt._getMatrix(Dc,Qt.workingColorSpace,i);const t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Gg(i.getShaderSource(t),o)}else return s}function Wg(i,t){const e=Vg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xg(i,t){let e;switch(t){case jh:e="Linear";break;case Zh:e="Reinhard";break;case Jh:e="Cineon";break;case nl:e="ACESFilmic";break;case Qh:e="AgX";break;case tu:e="Neutral";break;case mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sr=new U;function qg(){Qt.getLuminanceCoefficients(Sr);const i=Sr.x.toFixed(4),t=Sr.y.toFixed(4),e=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function Yg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fs(i){return i!==""}function Uc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(i){return i.replace(jg,Jg)}const Zg=new Map;function Jg(i,t){let e=Kt[t];if(e===void 0){const n=Zg.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ha(e)}const Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(i){return i.replace(Qg,t_)}function t_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function e_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===el?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function n_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case Qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function s_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kh:t="ENVMAP_BLENDING_MULTIPLY";break;case ff:t="ENVMAP_BLENDING_MIX";break;case pf:t="ENVMAP_BLENDING_ADD";break}return t}function r_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function o_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=e_(e),c=n_(e),h=i_(e),u=s_(e),d=r_(e),f=$g(e),g=Yg(r),_=s.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),p.length>0&&(p+=`
`)):(m=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),p=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Kt.tonemapping_pars_fragment:"",e.toneMapping!==si?Xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Wg("linearToOutputTexel",e.outputColorSpace),qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),o=Ha(o),o=Uc(o,e),o=Fc(o,e),a=Ha(a),a=Uc(a,e),a=Fc(a,e),o=Oc(o),a=Oc(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=E+m+o,x=E+p+a,D=Ic(s,s.VERTEX_SHADER,v),T=Ic(s,s.FRAGMENT_SHADER,x);s.attachShader(_,D),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(P){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(D).trim(),O=s.getShaderInfoLog(T).trim();let Y=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,T);else{const W=Nc(s,D,"vertex"),z=Nc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+W+`
`+z)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||O==="")&&(B=!1);B&&(P.diagnostics={runnable:Y,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(D),s.deleteShader(T),I=new Gr(s,_),S=Kg(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,zg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=T,this}let a_=0;class l_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new c_(t),e.set(t,n)),n}}class c_{constructor(t){this.id=a_++,this.code=t,this.usedTimes=0}}function h_(i,t,e,n,s,r,o){const a=new gu,l=new l_,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,F,N){const O=F.fog,Y=N.geometry,B=S.isMeshStandardMaterial?F.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),z=W&&W.mapping===Qr?W.image.height:null,it=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ht=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ut=ht!==void 0?ht.length:0;let mt=0;Y.morphAttributes.position!==void 0&&(mt=1),Y.morphAttributes.normal!==void 0&&(mt=2),Y.morphAttributes.color!==void 0&&(mt=3);let Et,R,q,st;if(it){const oe=xn[it];Et=oe.vertexShader,R=oe.fragmentShader}else Et=S.vertexShader,R=S.fragmentShader,l.update(S),q=l.getVertexShaderID(S),st=l.getFragmentShaderID(S);const K=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Mt=N.isInstancedMesh===!0,Ft=N.isBatchedMesh===!0,Dt=!!S.map,X=!!S.matcap,Q=!!W,A=!!S.aoMap,dt=!!S.lightMap,tt=!!S.bumpMap,_t=!!S.normalMap,at=!!S.displacementMap,St=!!S.emissiveMap,gt=!!S.metalnessMap,w=!!S.roughnessMap,y=S.anisotropy>0,$=S.clearcoat>0,J=S.dispersion>0,ot=S.iridescence>0,nt=S.sheen>0,Pt=S.transmission>0,wt=y&&!!S.anisotropyMap,Lt=$&&!!S.clearcoatMap,jt=$&&!!S.clearcoatNormalMap,vt=$&&!!S.clearcoatRoughnessMap,Nt=ot&&!!S.iridescenceMap,Gt=ot&&!!S.iridescenceThicknessMap,Vt=nt&&!!S.sheenColorMap,Ut=nt&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,Yt=!!S.specularColorMap,ue=!!S.specularIntensityMap,H=Pt&&!!S.transmissionMap,At=Pt&&!!S.thicknessMap,et=!!S.gradientMap,lt=!!S.alphaMap,It=S.alphaTest>0,Rt=!!S.alphaHash,Xt=!!S.extensions;let Me=si;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Me=i.toneMapping);const Pe={shaderID:it,shaderType:S.type,shaderName:S.name,vertexShader:Et,fragmentShader:R,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:st,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&N._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&N.instanceColor!==null,instancingMorph:Mt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ms,alphaToCoverage:!!S.alphaToCoverage,map:Dt,matcap:X,envMap:Q,envMapMode:Q&&W.mapping,envMapCubeUVHeight:z,aoMap:A,lightMap:dt,bumpMap:tt,normalMap:_t,displacementMap:d&&at,emissiveMap:St,normalMapObjectSpace:_t&&S.normalMapType===xf,normalMapTangentSpace:_t&&S.normalMapType===uu,metalnessMap:gt,roughnessMap:w,anisotropy:y,anisotropyMap:wt,clearcoat:$,clearcoatMap:Lt,clearcoatNormalMap:jt,clearcoatRoughnessMap:vt,dispersion:J,iridescence:ot,iridescenceMap:Nt,iridescenceThicknessMap:Gt,sheen:nt,sheenColorMap:Vt,sheenRoughnessMap:Ut,specularMap:Zt,specularColorMap:Yt,specularIntensityMap:ue,transmission:Pt,transmissionMap:H,thicknessMap:At,gradientMap:et,opaque:S.transparent===!1&&S.blending===bi&&S.alphaToCoverage===!1,alphaMap:lt,alphaTest:It,alphaHash:Rt,combine:S.combine,mapUv:Dt&&_(S.map.channel),aoMapUv:A&&_(S.aoMap.channel),lightMapUv:dt&&_(S.lightMap.channel),bumpMapUv:tt&&_(S.bumpMap.channel),normalMapUv:_t&&_(S.normalMap.channel),displacementMapUv:at&&_(S.displacementMap.channel),emissiveMapUv:St&&_(S.emissiveMap.channel),metalnessMapUv:gt&&_(S.metalnessMap.channel),roughnessMapUv:w&&_(S.roughnessMap.channel),anisotropyMapUv:wt&&_(S.anisotropyMap.channel),clearcoatMapUv:Lt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(S.sheenRoughnessMap.channel),specularMapUv:Zt&&_(S.specularMap.channel),specularColorMapUv:Yt&&_(S.specularColorMap.channel),specularIntensityMapUv:ue&&_(S.specularIntensityMap.channel),transmissionMapUv:H&&_(S.transmissionMap.channel),thicknessMapUv:At&&_(S.thicknessMap.channel),alphaMapUv:lt&&_(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(_t||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Y.attributes.uv&&(Dt||lt),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:mt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Dt&&S.map.isVideoTexture===!0&&Qt.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:St&&S.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===Ne,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&S.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(E(M,S),v(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function E(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=g[S.type];let P;if(M){const F=xn[M];P=Ws.clone(F.uniforms)}else P=S.uniforms;return P}function D(S,M){let P;for(let F=0,N=h.length;F<N;F++){const O=h[F];if(O.cacheKey===M){P=O,++P.usedTimes;break}}return P===void 0&&(P=new o_(i,M,S,r),h.push(P)),P}function T(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:D,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function u_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function d_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||d_),n.length>1&&n.sort(d||kc),s.length>1&&s.sort(d||kc)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function f_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new zc,i.set(n,[o])):s>=r.length?(o=new zc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new ft};break;case"SpotLight":e={position:new U,direction:new U,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function m_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let g_=0;function __(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v_(i){const t=new p_,e=m_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const s=new U,r=new re,o=new re;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,v=0,x=0,D=0,T=0,C=0;c.sort(__);for(let S=0,M=c.length;S<M;S++){const P=c[S],F=P.color,N=P.intensity,O=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],N);C++}else if(P.isDirectionalLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,z=e.get(P);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=P.shadow.matrix,E++}n.directional[f]=B,f++}else if(P.isSpotLight){const B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(F).multiplyScalar(N),B.distance=O,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[_]=B;const W=P.shadow;if(P.map&&(n.spotLightMap[D]=P.map,D++,W.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=W.matrix,P.castShadow){const z=e.get(P);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=Y,x++}_++}else if(P.isRectAreaLight){const B=t.get(P);B.color.copy(F).multiplyScalar(N),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=B,m++}else if(P.isPointLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){const W=P.shadow,z=e.get(P);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=B,g++}else if(P.isHemisphereLight){const B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(N),B.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==v||I.numSpotShadows!==x||I.numSpotMaps!==D||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=v,I.numSpotShadows=x,I.numSpotMaps=D,I.numLightProbes=C,n.version=g_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const v=c[p];if(v.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Hc(i){const t=new v_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function x_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Hc(i),t.set(s,[a])):r>=o.length?(a=new Hc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class M_ extends oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class y_ extends oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`;function E_(i,t,e){let n=new ul;const s=new ct,r=new ct,o=new he,a=new M_({depthPacking:vf}),l=new y_,c={},h=e.maxTextureSize,u={[ri]:Ne,[Ne]:ri,[on]:on},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:S_,fragmentShader:b_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let p=this.type;this.render=function(T,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Hn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=p!==Un&&this.type===Un,O=p===Un&&this.type!==Un;for(let Y=0,B=T.length;Y<B;Y++){const W=T[Y],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const it=z.getFrameExtents();if(s.multiply(it),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,z.mapSize.y=r.y)),z.map===null||N===!0||O===!0){const ut=this.type!==Un?{minFilter:He,magFilter:He}:{};z.map!==null&&z.map.dispose(),z.map=new cn(s.x,s.y,ut),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const ht=z.getViewportCount();for(let ut=0;ut<ht;ut++){const mt=z.getViewport(ut);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),F.viewport(o),z.updateMatrices(W,ut),n=z.getFrustum(),x(C,I,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===Un&&E(z,I),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,P)};function E(T,C){const I=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new cn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,I,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,I,f,_,null)}function v(T,C,I,S){let M=null;const P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const F=M.uuid,N=C.uuid;let O=c[F];O===void 0&&(O={},c[F]=O);let Y=O[N];Y===void 0&&(Y=M.clone(),O[N]=Y,C.addEventListener("dispose",D)),M=Y}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Un?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=i.properties.get(M);F.light=I}return M}function x(T,C,I,S,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Un)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const N=t.update(T),O=T.material;if(Array.isArray(O)){const Y=N.groups;for(let B=0,W=Y.length;B<W;B++){const z=Y[B],it=O[z.materialIndex];if(it&&it.visible){const ht=v(T,it,S,M);T.onBeforeShadow(i,T,C,I,N,ht,z),i.renderBufferDirect(I,null,N,ht,T,z),T.onAfterShadow(i,T,C,I,N,ht,z)}}}else if(O.visible){const Y=v(T,O,S,M);T.onBeforeShadow(i,T,C,I,N,Y,null),i.renderBufferDirect(I,null,N,Y,T,null),T.onAfterShadow(i,T,C,I,N,Y,null)}}const F=T.children;for(let N=0,O=F.length;N<O;N++)x(F[N],C,I,S,M)}function D(T){T.target.removeEventListener("dispose",D);for(const I in c){const S=c[I],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const w_={[na]:ia,[sa]:aa,[ra]:la,[as]:oa,[ia]:na,[aa]:sa,[la]:ra,[oa]:as};function T_(i,t){function e(){let H=!1;const At=new he;let et=null;const lt=new he(0,0,0,0);return{setMask:function(It){et!==It&&!H&&(i.colorMask(It,It,It,It),et=It)},setLocked:function(It){H=It},setClear:function(It,Rt,Xt,Me,Pe){Pe===!0&&(It*=Me,Rt*=Me,Xt*=Me),At.set(It,Rt,Xt,Me),lt.equals(At)===!1&&(i.clearColor(It,Rt,Xt,Me),lt.copy(At))},reset:function(){H=!1,et=null,lt.set(-1,0,0,0)}}}function n(){let H=!1,At=!1,et=null,lt=null,It=null;return{setReversed:function(Rt){if(At!==Rt){const Xt=t.get("EXT_clip_control");At?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const Me=It;It=null,this.setClear(Me)}At=Rt},getReversed:function(){return At},setTest:function(Rt){Rt?K(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(Rt){et!==Rt&&!H&&(i.depthMask(Rt),et=Rt)},setFunc:function(Rt){if(At&&(Rt=w_[Rt]),lt!==Rt){switch(Rt){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Rt}},setLocked:function(Rt){H=Rt},setClear:function(Rt){It!==Rt&&(At&&(Rt=1-Rt),i.clearDepth(Rt),It=Rt)},reset:function(){H=!1,et=null,lt=null,It=null,At=!1}}}function s(){let H=!1,At=null,et=null,lt=null,It=null,Rt=null,Xt=null,Me=null,Pe=null;return{setTest:function(oe){H||(oe?K(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(oe){At!==oe&&!H&&(i.stencilMask(oe),At=oe)},setFunc:function(oe,hn,Rn){(et!==oe||lt!==hn||It!==Rn)&&(i.stencilFunc(oe,hn,Rn),et=oe,lt=hn,It=Rn)},setOp:function(oe,hn,Rn){(Rt!==oe||Xt!==hn||Me!==Rn)&&(i.stencilOp(oe,hn,Rn),Rt=oe,Xt=hn,Me=Rn)},setLocked:function(oe){H=oe},setClear:function(oe){Pe!==oe&&(i.clearStencil(oe),Pe=oe)},reset:function(){H=!1,At=null,et=null,lt=null,It=null,Rt=null,Xt=null,Me=null,Pe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,v=null,x=null,D=null,T=null,C=new ft(0,0,0),I=0,S=!1,M=null,P=null,F=null,N=null,O=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=W>=2);let it=null,ht={};const ut=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),Et=new he().fromArray(ut),R=new he().fromArray(mt);function q(H,At,et,lt){const It=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(H,Rt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<et;Xt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(At+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Rt}const st={};st[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(as),tt(!1),_t(Yl),K(i.CULL_FACE),A(Hn);function K(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function pt(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Mt(H,At){return u[H]!==At?(i.bindFramebuffer(H,At),u[H]=At,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Ft(H,At){let et=f,lt=!1;if(H){et=d.get(At),et===void 0&&(et=[],d.set(At,et));const It=H.textures;if(et.length!==It.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Xt=It.length;Rt<Xt;Rt++)et[Rt]=i.COLOR_ATTACHMENT0+Rt;et.length=It.length,lt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,lt=!0);lt&&i.drawBuffers(et)}function Dt(H){return g!==H?(i.useProgram(H),g=H,!0):!1}const X={[_i]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[jd]:i.FUNC_REVERSE_SUBTRACT};X[Zd]=i.MIN,X[Jd]=i.MAX;const Q={[Qd]:i.ZERO,[tf]:i.ONE,[ef]:i.SRC_COLOR,[ta]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[sf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[cf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function A(H,At,et,lt,It,Rt,Xt,Me,Pe,oe){if(H===Hn){_===!0&&(pt(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),H!==Yd){if(H!==m||oe!==S){if((p!==_i||x!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,x=_i),oe)switch(H){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}E=null,v=null,D=null,T=null,C.set(0,0,0),I=0,m=H,S=oe}return}It=It||At,Rt=Rt||et,Xt=Xt||lt,(At!==p||It!==x)&&(i.blendEquationSeparate(X[At],X[It]),p=At,x=It),(et!==E||lt!==v||Rt!==D||Xt!==T)&&(i.blendFuncSeparate(Q[et],Q[lt],Q[Rt],Q[Xt]),E=et,v=lt,D=Rt,T=Xt),(Me.equals(C)===!1||Pe!==I)&&(i.blendColor(Me.r,Me.g,Me.b,Pe),C.copy(Me),I=Pe),m=H,S=!1}function dt(H,At){H.side===on?pt(i.CULL_FACE):K(i.CULL_FACE);let et=H.side===Ne;At&&(et=!et),tt(et),H.blending===bi&&H.transparent===!1?A(Hn):A(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const lt=H.stencilWrite;a.setTest(lt),lt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),St(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function _t(H){H!==qd?(K(i.CULL_FACE),H!==P&&(H===Yl?i.cullFace(i.BACK):H===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),P=H}function at(H){H!==F&&(B&&i.lineWidth(H),F=H)}function St(H,At,et){H?(K(i.POLYGON_OFFSET_FILL),(N!==At||O!==et)&&(i.polygonOffset(At,et),N=At,O=et)):pt(i.POLYGON_OFFSET_FILL)}function gt(H){H?K(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function w(H){H===void 0&&(H=i.TEXTURE0+Y-1),it!==H&&(i.activeTexture(H),it=H)}function y(H,At,et){et===void 0&&(it===null?et=i.TEXTURE0+Y-1:et=it);let lt=ht[et];lt===void 0&&(lt={type:void 0,texture:void 0},ht[et]=lt),(lt.type!==H||lt.texture!==At)&&(it!==et&&(i.activeTexture(et),it=et),i.bindTexture(H,At||st[H]),lt.type=H,lt.texture=At)}function $(){const H=ht[it];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(H){Et.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Et.copy(H))}function Ut(H){R.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),R.copy(H))}function Zt(H,At){let et=c.get(At);et===void 0&&(et=new WeakMap,c.set(At,et));let lt=et.get(H);lt===void 0&&(lt=i.getUniformBlockIndex(At,H.name),et.set(H,lt))}function Yt(H,At){const lt=c.get(At).get(H);l.get(At)!==lt&&(i.uniformBlockBinding(At,lt,H.__bindingPointIndex),l.set(At,lt))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,ht={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,v=null,x=null,D=null,T=null,C=new ft(0,0,0),I=0,S=!1,M=null,P=null,F=null,N=null,O=null,Et.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:pt,bindFramebuffer:Mt,drawBuffers:Ft,useProgram:Dt,setBlending:A,setMaterial:dt,setFlipSided:tt,setCullFace:_t,setLineWidth:at,setPolygonOffset:St,setScissorTest:gt,activeTexture:w,bindTexture:y,unbindTexture:$,compressedTexImage2D:J,compressedTexImage3D:ot,texImage2D:Nt,texImage3D:Gt,updateUBOMapping:Zt,uniformBlockBinding:Yt,texStorage2D:jt,texStorage3D:vt,texSubImage2D:nt,texSubImage3D:Pt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Lt,scissor:Vt,viewport:Ut,reset:ue}}function Gc(i,t,e,n){const s=A_(n);switch(e){case ru:return i*t;case au:return i*t;case lu:return i*t*2;case ol:return i*t/s.components*s.byteLength;case al:return i*t/s.components*s.byteLength;case cu:return i*t*2/s.components*s.byteLength;case ll:return i*t*2/s.components*s.byteLength;case ou:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case cl:return i*t*4/s.components*s.byteLength;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kr:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fa:case ma:return Math.max(i,16)*Math.max(t,8)/4;case da:case pa:return Math.max(i,8)*Math.max(t,8)/2;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hr:case Da:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hu:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fa:case Oa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A_(i){switch(i){case Wn:case nu:return{byteLength:1,components:1};case Vs:case iu:case wn:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Ai:case il:case En:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function R_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return f?new OffscreenCanvas(w,y):qr("canvas")}function _(w,y,$){let J=1;const ot=gt(w);if((ot.width>$||ot.height>$)&&(J=$/Math.max(ot.width,ot.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const nt=Math.floor(J*ot.width),Pt=Math.floor(J*ot.height);u===void 0&&(u=g(nt,Pt));const wt=y?g(nt,Pt):u;return wt.width=nt,wt.height=Pt,wt.getContext("2d").drawImage(w,0,0,nt,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+nt+"x"+Pt+")."),wt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(w,y,$,J,ot=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let nt=y;if(y===i.RED&&($===i.FLOAT&&(nt=i.R32F),$===i.HALF_FLOAT&&(nt=i.R16F),$===i.UNSIGNED_BYTE&&(nt=i.R8)),y===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.R8UI),$===i.UNSIGNED_SHORT&&(nt=i.R16UI),$===i.UNSIGNED_INT&&(nt=i.R32UI),$===i.BYTE&&(nt=i.R8I),$===i.SHORT&&(nt=i.R16I),$===i.INT&&(nt=i.R32I)),y===i.RG&&($===i.FLOAT&&(nt=i.RG32F),$===i.HALF_FLOAT&&(nt=i.RG16F),$===i.UNSIGNED_BYTE&&(nt=i.RG8)),y===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RG8UI),$===i.UNSIGNED_SHORT&&(nt=i.RG16UI),$===i.UNSIGNED_INT&&(nt=i.RG32UI),$===i.BYTE&&(nt=i.RG8I),$===i.SHORT&&(nt=i.RG16I),$===i.INT&&(nt=i.RG32I)),y===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),$===i.UNSIGNED_INT&&(nt=i.RGB32UI),$===i.BYTE&&(nt=i.RGB8I),$===i.SHORT&&(nt=i.RGB16I),$===i.INT&&(nt=i.RGB32I)),y===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),$===i.UNSIGNED_INT&&(nt=i.RGBA32UI),$===i.BYTE&&(nt=i.RGBA8I),$===i.SHORT&&(nt=i.RGBA16I),$===i.INT&&(nt=i.RGBA32I)),y===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),y===i.RGBA){const Pt=ot?to:Qt.getTransfer(J);$===i.FLOAT&&(nt=i.RGBA32F),$===i.HALF_FLOAT&&(nt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(nt=Pt===ae?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(w,y){let $;return w?y===null||y===Ai||y===hs?$=i.DEPTH24_STENCIL8:y===En?$=i.DEPTH32F_STENCIL8:y===Vs&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ai||y===hs?$=i.DEPTH_COMPONENT24:y===En?$=i.DEPTH_COMPONENT32F:y===Vs&&($=i.DEPTH_COMPONENT16),$}function D(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==He&&w.minFilter!==bn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function T(w){const y=w.target;y.removeEventListener("dispose",T),I(y),y.isVideoTexture&&h.delete(y)}function C(w){const y=w.target;y.removeEventListener("dispose",C),M(y)}function I(w){const y=n.get(w);if(y.__webglInit===void 0)return;const $=w.source,J=d.get($);if(J){const ot=J[y.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(w),Object.keys(J).length===0&&d.delete($)}n.remove(w)}function S(w){const y=n.get(w);i.deleteTexture(y.__webglTexture);const $=w.source,J=d.get($);delete J[y.__cacheKey],o.memory.textures--}function M(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let ot=0;ot<y.__webglFramebuffer[J].length;ot++)i.deleteFramebuffer(y.__webglFramebuffer[J][ot]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const $=w.textures;for(let J=0,ot=$.length;J<ot;J++){const nt=n.get($[J]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove($[J])}n.remove(w)}let P=0;function F(){P=0}function N(){const w=P;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function O(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Y(w,y){const $=n.get(w);if(w.isVideoTexture&&at(w),w.isRenderTargetTexture===!1&&w.version>0&&$.__version!==w.version){const J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R($,w,y);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+y)}function B(w,y){const $=n.get(w);if(w.version>0&&$.__version!==w.version){R($,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+y)}function W(w,y){const $=n.get(w);if(w.version>0&&$.__version!==w.version){R($,w,y);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+y)}function z(w,y){const $=n.get(w);if(w.version>0&&$.__version!==w.version){q($,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+y)}const it={[Ti]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},ht={[He]:i.NEAREST,[gf]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[ao]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},ut={[Mf]:i.NEVER,[Tf]:i.ALWAYS,[yf]:i.LESS,[du]:i.LEQUAL,[Sf]:i.EQUAL,[wf]:i.GEQUAL,[bf]:i.GREATER,[Ef]:i.NOTEQUAL};function mt(w,y){if(y.type===En&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===bn||y.magFilter===ao||y.magFilter===nr||y.magFilter===yi||y.minFilter===bn||y.minFilter===ao||y.minFilter===nr||y.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,it[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,it[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,it[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ht[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ht[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ut[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===He||y.minFilter!==nr&&y.minFilter!==yi||y.type===En&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Et(w,y){let $=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",T));const J=y.source;let ot=d.get(J);ot===void 0&&(ot={},d.set(J,ot));const nt=O(y);if(nt!==w.__cacheKey){ot[nt]===void 0&&(ot[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ot[nt].usedTimes++;const Pt=ot[w.__cacheKey];Pt!==void 0&&(ot[w.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(y)),w.__cacheKey=nt,w.__webglTexture=ot[nt].texture}return $}function R(w,y,$){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);const ot=Et(w,y),nt=y.source;e.bindTexture(J,w.__webglTexture,i.TEXTURE0+$);const Pt=n.get(nt);if(nt.version!==Pt.__version||ot===!0){e.activeTexture(i.TEXTURE0+$);const wt=Qt.getPrimaries(Qt.workingColorSpace),Lt=y.colorSpace===Fn?null:Qt.getPrimaries(y.colorSpace),jt=y.colorSpace===Fn||wt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let vt=_(y.image,!1,s.maxTextureSize);vt=St(y,vt);const Nt=r.convert(y.format,y.colorSpace),Gt=r.convert(y.type);let Vt=v(y.internalFormat,Nt,Gt,y.colorSpace,y.isVideoTexture);mt(J,y);let Ut;const Zt=y.mipmaps,Yt=y.isVideoTexture!==!0,ue=Pt.__version===void 0||ot===!0,H=nt.dataReady,At=D(y,vt);if(y.isDepthTexture)Vt=x(y.format===us,y.type),ue&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Vt,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,vt.width,vt.height,0,Nt,Gt,null));else if(y.isDataTexture)if(Zt.length>0){Yt&&ue&&e.texStorage2D(i.TEXTURE_2D,At,Vt,Zt[0].width,Zt[0].height);for(let et=0,lt=Zt.length;et<lt;et++)Ut=Zt[et],Yt?H&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ut.width,Ut.height,Nt,Gt,Ut.data):e.texImage2D(i.TEXTURE_2D,et,Vt,Ut.width,Ut.height,0,Nt,Gt,Ut.data);y.generateMipmaps=!1}else Yt?(ue&&e.texStorage2D(i.TEXTURE_2D,At,Vt,vt.width,vt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,Nt,Gt,vt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,vt.width,vt.height,0,Nt,Gt,vt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Yt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Vt,Zt[0].width,Zt[0].height,vt.depth);for(let et=0,lt=Zt.length;et<lt;et++)if(Ut=Zt[et],y.format!==gn)if(Nt!==null)if(Yt){if(H)if(y.layerUpdates.size>0){const It=Gc(Ut.width,Ut.height,y.format,y.type);for(const Rt of y.layerUpdates){const Xt=Ut.data.subarray(Rt*It/Ut.data.BYTES_PER_ELEMENT,(Rt+1)*It/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Rt,Ut.width,Ut.height,1,Nt,Xt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Ut.width,Ut.height,vt.depth,Nt,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Vt,Ut.width,Ut.height,vt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Ut.width,Ut.height,vt.depth,Nt,Gt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Vt,Ut.width,Ut.height,vt.depth,0,Nt,Gt,Ut.data)}else{Yt&&ue&&e.texStorage2D(i.TEXTURE_2D,At,Vt,Zt[0].width,Zt[0].height);for(let et=0,lt=Zt.length;et<lt;et++)Ut=Zt[et],y.format!==gn?Nt!==null?Yt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Ut.width,Ut.height,Nt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Vt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?H&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ut.width,Ut.height,Nt,Gt,Ut.data):e.texImage2D(i.TEXTURE_2D,et,Vt,Ut.width,Ut.height,0,Nt,Gt,Ut.data)}else if(y.isDataArrayTexture)if(Yt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Vt,vt.width,vt.height,vt.depth),H)if(y.layerUpdates.size>0){const et=Gc(vt.width,vt.height,y.format,y.type);for(const lt of y.layerUpdates){const It=vt.data.subarray(lt*et/vt.data.BYTES_PER_ELEMENT,(lt+1)*et/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,vt.width,vt.height,1,Nt,Gt,It)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Nt,Gt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,vt.width,vt.height,vt.depth,0,Nt,Gt,vt.data);else if(y.isData3DTexture)Yt?(ue&&e.texStorage3D(i.TEXTURE_3D,At,Vt,vt.width,vt.height,vt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Nt,Gt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,vt.width,vt.height,vt.depth,0,Nt,Gt,vt.data);else if(y.isFramebufferTexture){if(ue)if(Yt)e.texStorage2D(i.TEXTURE_2D,At,Vt,vt.width,vt.height);else{let et=vt.width,lt=vt.height;for(let It=0;It<At;It++)e.texImage2D(i.TEXTURE_2D,It,Vt,et,lt,0,Nt,Gt,null),et>>=1,lt>>=1}}else if(Zt.length>0){if(Yt&&ue){const et=gt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,At,Vt,et.width,et.height)}for(let et=0,lt=Zt.length;et<lt;et++)Ut=Zt[et],Yt?H&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Nt,Gt,Ut):e.texImage2D(i.TEXTURE_2D,et,Vt,Nt,Gt,Ut);y.generateMipmaps=!1}else if(Yt){if(ue){const et=gt(vt);e.texStorage2D(i.TEXTURE_2D,At,Vt,et.width,et.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Gt,vt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Nt,Gt,vt);m(y)&&p(J),Pt.__version=nt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function q(w,y,$){if(y.image.length!==6)return;const J=Et(w,y),ot=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+$);const nt=n.get(ot);if(ot.version!==nt.__version||J===!0){e.activeTexture(i.TEXTURE0+$);const Pt=Qt.getPrimaries(Qt.workingColorSpace),wt=y.colorSpace===Fn?null:Qt.getPrimaries(y.colorSpace),Lt=y.colorSpace===Fn||Pt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const jt=y.isCompressedTexture||y.image[0].isCompressedTexture,vt=y.image[0]&&y.image[0].isDataTexture,Nt=[];for(let lt=0;lt<6;lt++)!jt&&!vt?Nt[lt]=_(y.image[lt],!0,s.maxCubemapSize):Nt[lt]=vt?y.image[lt].image:y.image[lt],Nt[lt]=St(y,Nt[lt]);const Gt=Nt[0],Vt=r.convert(y.format,y.colorSpace),Ut=r.convert(y.type),Zt=v(y.internalFormat,Vt,Ut,y.colorSpace),Yt=y.isVideoTexture!==!0,ue=nt.__version===void 0||J===!0,H=ot.dataReady;let At=D(y,Gt);mt(i.TEXTURE_CUBE_MAP,y);let et;if(jt){Yt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Zt,Gt.width,Gt.height);for(let lt=0;lt<6;lt++){et=Nt[lt].mipmaps;for(let It=0;It<et.length;It++){const Rt=et[It];y.format!==gn?Vt!==null?Yt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,0,0,Rt.width,Rt.height,Vt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,Zt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,0,0,Rt.width,Rt.height,Vt,Ut,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It,Zt,Rt.width,Rt.height,0,Vt,Ut,Rt.data)}}}else{if(et=y.mipmaps,Yt&&ue){et.length>0&&At++;const lt=gt(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Zt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(vt){Yt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Nt[lt].width,Nt[lt].height,Vt,Ut,Nt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Zt,Nt[lt].width,Nt[lt].height,0,Vt,Ut,Nt[lt].data);for(let It=0;It<et.length;It++){const Xt=et[It].image[lt].image;Yt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,0,0,Xt.width,Xt.height,Vt,Ut,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,Zt,Xt.width,Xt.height,0,Vt,Ut,Xt.data)}}else{Yt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Vt,Ut,Nt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Zt,Vt,Ut,Nt[lt]);for(let It=0;It<et.length;It++){const Rt=et[It];Yt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,0,0,Vt,Ut,Rt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It+1,Zt,Vt,Ut,Rt.image[lt])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),nt.__version=ot.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function st(w,y,$,J,ot,nt){const Pt=r.convert($.format,$.colorSpace),wt=r.convert($.type),Lt=v($.internalFormat,Pt,wt,$.colorSpace),jt=n.get(y),vt=n.get($);if(vt.__renderTarget=y,!jt.__hasExternalTextures){const Nt=Math.max(1,y.width>>nt),Gt=Math.max(1,y.height>>nt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,nt,Lt,Nt,Gt,y.depth,0,Pt,wt,null):e.texImage2D(ot,nt,Lt,Nt,Gt,0,Pt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),_t(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ot,vt.__webglTexture,0,tt(y)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ot,vt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(w,y,$){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){const J=y.depthTexture,ot=J&&J.isDepthTexture?J.type:null,nt=x(y.stencilBuffer,ot),Pt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=tt(y);_t(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,nt,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,nt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,nt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,w)}else{const J=y.textures;for(let ot=0;ot<J.length;ot++){const nt=J[ot],Pt=r.convert(nt.format,nt.colorSpace),wt=r.convert(nt.type),Lt=v(nt.internalFormat,Pt,wt,nt.colorSpace),jt=tt(y);$&&_t(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Lt,y.width,y.height):_t(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,Lt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);const ot=J.__webglTexture,nt=tt(y);if(y.depthTexture.format===ns)_t(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(y.depthTexture.format===us)_t(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Mt(w){const y=n.get(w),$=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const J=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){const ot=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",ot)};J.addEventListener("dispose",ot),y.__depthDisposeCallback=ot}y.__boundDepthTexture=J}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");pt(y.__webglFramebuffer,w)}else if($){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),K(y.__webglDepthbuffer[J],w,!1);else{const ot=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),K(y.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(w,y,$){const J=n.get(w);y!==void 0&&st(J.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Mt(w)}function Dt(w){const y=w.texture,$=n.get(w),J=n.get(y);w.addEventListener("dispose",C);const ot=w.textures,nt=w.isWebGLCubeRenderTarget===!0,Pt=ot.length>1;if(Pt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,o.memory.textures++),nt){$.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(y.mipmaps&&y.mipmaps.length>0){$.__webglFramebuffer[wt]=[];for(let Lt=0;Lt<y.mipmaps.length;Lt++)$.__webglFramebuffer[wt][Lt]=i.createFramebuffer()}else $.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){$.__webglFramebuffer=[];for(let wt=0;wt<y.mipmaps.length;wt++)$.__webglFramebuffer[wt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let wt=0,Lt=ot.length;wt<Lt;wt++){const jt=n.get(ot[wt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&_t(w)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let wt=0;wt<ot.length;wt++){const Lt=ot[wt];$.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[wt]);const jt=r.convert(Lt.format,Lt.colorSpace),vt=r.convert(Lt.type),Nt=v(Lt.internalFormat,jt,vt,Lt.colorSpace,w.isXRRenderTarget===!0),Gt=tt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Nt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,$.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),K($.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),mt(i.TEXTURE_CUBE_MAP,y);for(let wt=0;wt<6;wt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Lt=0;Lt<y.mipmaps.length;Lt++)st($.__webglFramebuffer[wt][Lt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt);else st($.__webglFramebuffer[wt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let wt=0,Lt=ot.length;wt<Lt;wt++){const jt=ot[wt],vt=n.get(jt);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),mt(i.TEXTURE_2D,jt),st($.__webglFramebuffer,w,jt,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(wt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,J.__webglTexture),mt(wt,y),y.mipmaps&&y.mipmaps.length>0)for(let Lt=0;Lt<y.mipmaps.length;Lt++)st($.__webglFramebuffer[Lt],w,y,i.COLOR_ATTACHMENT0,wt,Lt);else st($.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,wt,0);m(y)&&p(wt),e.unbindTexture()}w.depthBuffer&&Mt(w)}function X(w){const y=w.textures;for(let $=0,J=y.length;$<J;$++){const ot=y[$];if(m(ot)){const nt=E(w),Pt=n.get(ot).__webglTexture;e.bindTexture(nt,Pt),p(nt),e.unbindTexture()}}}const Q=[],A=[];function dt(w){if(w.samples>0){if(_t(w)===!1){const y=w.textures,$=w.width,J=w.height;let ot=i.COLOR_BUFFER_BIT;const nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(w),wt=y.length>1;if(wt)for(let Lt=0;Lt<y.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Lt=0;Lt<y.length;Lt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Lt]);const jt=n.get(y[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,$,J,0,0,$,J,ot,i.NEAREST),l===!0&&(Q.length=0,A.length=0,Q.push(i.COLOR_ATTACHMENT0+Lt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Q.push(nt),A.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Lt=0;Lt<y.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Lt]);const jt=n.get(y[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function tt(w){return Math.min(s.maxSamples,w.samples)}function _t(w){const y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function at(w){const y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function St(w,y){const $=w.colorSpace,J=w.format,ot=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||$!==ms&&$!==Fn&&(Qt.getTransfer($)===ae?(J!==gn||ot!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),y}function gt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=Ft,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=_t}function C_(i,t){function e(n,s=Fn){let r;const o=Qt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===ou)return i.RGB;if(n===gn)return i.RGBA;if(n===au)return i.LUMINANCE;if(n===lu)return i.LUMINANCE_ALPHA;if(n===ns)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===al)return i.RED_INTEGER;if(n===cu)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===Or||n===Br||n===kr||n===zr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===da||n===fa||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ga||n===_a||n===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ga||n===_a)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xa||n===Ma||n===ya||n===Sa||n===ba||n===Ea||n===wa||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ya)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ta)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ca)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hr||n===Da||n===Na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hr)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===Ua||n===Fa||n===Oa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class P_ extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Qe extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const L_={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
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

}`;class N_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ue,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new De({vertexShader:I_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class U_ extends gs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new N_,m=e.getContextAttributes();let p=null,E=null;const v=[],x=[],D=new ct;let T=null;const C=new $e;C.viewport=new he;const I=new $e;I.viewport=new he;const S=[C,I],M=new P_;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let q=v[R];return q===void 0&&(q=new Oo,v[R]=q),q.getTargetRaySpace()},this.getControllerGrip=function(R){let q=v[R];return q===void 0&&(q=new Oo,v[R]=q),q.getGripSpace()},this.getHand=function(R){let q=v[R];return q===void 0&&(q=new Oo,v[R]=q),q.getHandSpace()};function N(R){const q=x.indexOf(R.inputSource);if(q===-1)return;const st=v[q];st!==void 0&&(st.update(R.inputSource,R.frame,c||o),st.dispatchEvent({type:R.type,data:R.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let R=0;R<v.length;R++){const q=x[R];q!==null&&(x[R]=null,v[R].disconnect(q))}P=null,F=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,E=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){r=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){a=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(R){c=R},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(R){if(s=R,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new cn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,st=null,K=null;m.depth&&(K=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=m.stencil?us:ns,st=m.stencil?hs:Ai);const pt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new cn(d.textureWidth,d.textureHeight,{format:gn,type:Wn,depthTexture:new Eu(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(R){for(let q=0;q<R.removed.length;q++){const st=R.removed[q],K=x.indexOf(st);K>=0&&(x[K]=null,v[K].disconnect(st))}for(let q=0;q<R.added.length;q++){const st=R.added[q];let K=x.indexOf(st);if(K===-1){for(let Mt=0;Mt<v.length;Mt++)if(Mt>=x.length){x.push(st),K=Mt;break}else if(x[Mt]===null){x[Mt]=st,K=Mt;break}if(K===-1)break}const pt=v[K];pt&&pt.connect(st)}}const B=new U,W=new U;function z(R,q,st){B.setFromMatrixPosition(q.matrixWorld),W.setFromMatrixPosition(st.matrixWorld);const K=B.distanceTo(W),pt=q.projectionMatrix.elements,Mt=st.projectionMatrix.elements,Ft=pt[14]/(pt[10]-1),Dt=pt[14]/(pt[10]+1),X=(pt[9]+1)/pt[5],Q=(pt[9]-1)/pt[5],A=(pt[8]-1)/pt[0],dt=(Mt[8]+1)/Mt[0],tt=Ft*A,_t=Ft*dt,at=K/(-A+dt),St=at*-A;if(q.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(St),R.translateZ(at),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),pt[10]===-1)R.projectionMatrix.copy(q.projectionMatrix),R.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const gt=Ft+at,w=Dt+at,y=tt-St,$=_t+(K-St),J=X*Dt/w*gt,ot=Q*Dt/w*gt;R.projectionMatrix.makePerspective(y,$,J,ot,gt,w),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function it(R,q){q===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(q.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(s===null)return;let q=R.near,st=R.far;_.texture!==null&&(_.depthNear>0&&(q=_.depthNear),_.depthFar>0&&(st=_.depthFar)),M.near=I.near=C.near=q,M.far=I.far=C.far=st,(P!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,F=M.far),C.layers.mask=R.layers.mask|2,I.layers.mask=R.layers.mask|4,M.layers.mask=C.layers.mask|I.layers.mask;const K=R.parent,pt=M.cameras;it(M,K);for(let Mt=0;Mt<pt.length;Mt++)it(pt[Mt],K);pt.length===2?z(M,C,I):M.projectionMatrix.copy(C.projectionMatrix),ht(R,M,K)};function ht(R,q,st){st===null?R.matrix.copy(q.matrixWorld):(R.matrix.copy(st.matrixWorld),R.matrix.invert(),R.matrix.multiply(q.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(q.projectionMatrix),R.projectionMatrixInverse.copy(q.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=Xr*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(R){l=R,d!==null&&(d.fixedFoveation=R),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=R)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ut=null;function mt(R,q){if(h=q.getViewerPose(c||o),g=q,h!==null){const st=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let K=!1;st.length!==M.cameras.length&&(M.cameras.length=0,K=!0);for(let Mt=0;Mt<st.length;Mt++){const Ft=st[Mt];let Dt=null;if(f!==null)Dt=f.getViewport(Ft);else{const Q=u.getViewSubImage(d,Ft);Dt=Q.viewport,Mt===0&&(t.setRenderTargetTextures(E,Q.colorTexture,d.ignoreDepthValues?void 0:Q.depthStencilTexture),t.setRenderTarget(E))}let X=S[Mt];X===void 0&&(X=new $e,X.layers.enable(Mt),X.viewport=new he,S[Mt]=X),X.matrix.fromArray(Ft.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(Ft.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Mt===0&&(M.matrix.copy(X.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),K===!0&&M.cameras.push(X)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){const Mt=u.getDepthInformation(st[0]);Mt&&Mt.isValid&&Mt.texture&&_.init(t,Mt,s.renderState)}}for(let st=0;st<v.length;st++){const K=x[st],pt=v[st];K!==null&&pt!==void 0&&pt.update(K,q,c||o)}ut&&ut(R,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}const Et=new bu;Et.setAnimationLoop(mt),this.setAnimationLoop=function(R){ut=R},this.dispose=function(){}}}const fi=new Tn,F_=new re;function O_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),v=E.envMap,x=E.envMapRotation;v&&(m.envMap.value=v,fi.copy(x),fi.x*=-1,fi.y*=-1,fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(fi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,v){const x=v.program;n.uniformBlockBinding(E,x)}function c(E,v){let x=s[E.id];x===void 0&&(g(E),x=h(E),s[E.id]=x,E.addEventListener("dispose",m));const D=v.program;n.updateUBOMapping(E,D);const T=t.render.frame;r[E.id]!==T&&(d(E),r[E.id]=T)}function h(E){const v=u();E.__bindingPointIndex=v;const x=i.createBuffer(),D=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const v=s[E.id],x=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,C=x.length;T<C;T++){const I=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,M=I.length;S<M;S++){const P=I[S];if(f(P,T,S,D)===!0){const F=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let O=0;for(let Y=0;Y<N.length;Y++){const B=N[Y],W=_(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,F+O,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,O),O+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,v,x,D){const T=E.value,C=v+"_"+x;if(D[C]===void 0)return typeof T=="number"||typeof T=="boolean"?D[C]=T:D[C]=T.clone(),!0;{const I=D[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return D[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(E){const v=E.uniforms;let x=0;const D=16;for(let C=0,I=v.length;C<I;C++){const S=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,P=S.length;M<P;M++){const F=S[M],N=Array.isArray(F.value)?F.value:[F.value];for(let O=0,Y=N.length;O<Y;O++){const B=N[O],W=_(B),z=x%D,it=z%W.boundary,ht=z+it;x+=it,ht!==0&&D-ht<W.storage&&(x+=D-ht),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=W.storage}}}const T=x%D;return T>0&&(x+=D-T),E.__size=x,E.__cache={},this}function _(E){const v={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(v.boundary=4,v.storage=4):E.isVector2?(v.boundary=8,v.storage=8):E.isVector3||E.isColor?(v.boundary=16,v.storage=12):E.isVector4?(v.boundary=16,v.storage=16):E.isMatrix3?(v.boundary=48,v.storage=48):E.isMatrix4?(v.boundary=64,v.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),v}function m(E){const v=E.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class k_{constructor(t={}){const{canvas:e=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=si,this.toneMappingExposure=1;const x=this;let D=!1,T=0,C=0,I=null,S=-1,M=null;const P=new he,F=new he;let N=null;const O=new ft(0);let Y=0,B=e.width,W=e.height,z=1,it=null,ht=null;const ut=new he(0,0,B,W),mt=new he(0,0,B,W);let Et=!1;const R=new ul;let q=!1,st=!1;const K=new re,pt=new re,Mt=new U,Ft=new he,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function Q(){return I===null?z:1}let A=n;function dt(b,G){return e.getContext(b,G)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${tl}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),A===null){const G="webgl2";if(A=dt(G,b),A===null)throw dt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let tt,_t,at,St,gt,w,y,$,J,ot,nt,Pt,wt,Lt,jt,vt,Nt,Gt,Vt,Ut,Zt,Yt,ue,H;function At(){tt=new W0(A),tt.init(),Yt=new C_(A,tt),_t=new B0(A,tt,t,Yt),at=new T_(A,tt),_t.reverseDepthBuffer&&d&&at.buffers.depth.setReversed(!0),St=new $0(A),gt=new u_,w=new R_(A,tt,at,gt,_t,Yt,St),y=new z0(x),$=new V0(x),J=new tp(A),ue=new F0(A,J),ot=new X0(A,J,St,ue),nt=new K0(A,ot,J,St),Vt=new Y0(A,_t,w),vt=new k0(gt),Pt=new h_(x,y,$,tt,_t,ue,vt),wt=new O_(x,gt),Lt=new f_,jt=new x_(tt),Gt=new U0(x,y,$,at,nt,f,l),Nt=new E_(x,nt,_t),H=new B_(A,St,_t,at),Ut=new O0(A,tt,St),Zt=new q0(A,tt,St),St.programs=Pt.programs,x.capabilities=_t,x.extensions=tt,x.properties=gt,x.renderLists=Lt,x.shadowMap=Nt,x.state=at,x.info=St}At();const et=new U_(x,A);this.xr=et,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const b=tt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=tt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(B,W,!1))},this.getSize=function(b){return b.set(B,W)},this.setSize=function(b,G,j=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=b,W=G,e.width=Math.floor(b*z),e.height=Math.floor(G*z),j===!0&&(e.style.width=b+"px",e.style.height=G+"px"),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(B*z,W*z).floor()},this.setDrawingBufferSize=function(b,G,j){B=b,W=G,z=j,e.width=Math.floor(b*j),e.height=Math.floor(G*j),this.setViewport(0,0,b,G)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(ut)},this.setViewport=function(b,G,j,Z){b.isVector4?ut.set(b.x,b.y,b.z,b.w):ut.set(b,G,j,Z),at.viewport(P.copy(ut).multiplyScalar(z).round())},this.getScissor=function(b){return b.copy(mt)},this.setScissor=function(b,G,j,Z){b.isVector4?mt.set(b.x,b.y,b.z,b.w):mt.set(b,G,j,Z),at.scissor(F.copy(mt).multiplyScalar(z).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(b){at.setScissorTest(Et=b)},this.setOpaqueSort=function(b){it=b},this.setTransparentSort=function(b){ht=b},this.getClearColor=function(b){return b.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(b=!0,G=!0,j=!0){let Z=0;if(b){let V=!1;if(I!==null){const xt=I.texture.format;V=xt===cl||xt===ll||xt===al}if(V){const xt=I.texture.type,Ct=xt===Wn||xt===Ai||xt===Vs||xt===hs||xt===sl||xt===rl,Ot=Gt.getClearColor(),Bt=Gt.getClearAlpha(),Wt=Ot.r,qt=Ot.g,kt=Ot.b;Ct?(g[0]=Wt,g[1]=qt,g[2]=kt,g[3]=Bt,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Wt,_[1]=qt,_[2]=kt,_[3]=Bt,A.clearBufferiv(A.COLOR,0,_))}else Z|=A.COLOR_BUFFER_BIT}G&&(Z|=A.DEPTH_BUFFER_BIT),j&&(Z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Lt.dispose(),jt.dispose(),gt.dispose(),y.dispose(),$.dispose(),nt.dispose(),ue.dispose(),H.dispose(),Pt.dispose(),et.dispose(),et.removeEventListener("sessionstart",bl),et.removeEventListener("sessionend",El),ai.stop()};function lt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const b=St.autoReset,G=Nt.enabled,j=Nt.autoUpdate,Z=Nt.needsUpdate,V=Nt.type;At(),St.autoReset=b,Nt.enabled=G,Nt.autoUpdate=j,Nt.needsUpdate=Z,Nt.type=V}function Rt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Xt(b){const G=b.target;G.removeEventListener("dispose",Xt),Me(G)}function Me(b){Pe(b),gt.remove(b)}function Pe(b){const G=gt.get(b).programs;G!==void 0&&(G.forEach(function(j){Pt.releaseProgram(j)}),b.isShaderMaterial&&Pt.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,j,Z,V,xt){G===null&&(G=Dt);const Ct=V.isMesh&&V.matrixWorld.determinant()<0,Ot=Xu(b,G,j,Z,V);at.setMaterial(Z,Ct);let Bt=j.index,Wt=1;if(Z.wireframe===!0){if(Bt=ot.getWireframeAttribute(j),Bt===void 0)return;Wt=2}const qt=j.drawRange,kt=j.attributes.position;let te=qt.start*Wt,de=(qt.start+qt.count)*Wt;xt!==null&&(te=Math.max(te,xt.start*Wt),de=Math.min(de,(xt.start+xt.count)*Wt)),Bt!==null?(te=Math.max(te,0),de=Math.min(de,Bt.count)):kt!=null&&(te=Math.max(te,0),de=Math.min(de,kt.count));const me=de-te;if(me<0||me===1/0)return;ue.setup(V,Z,Ot,j,Bt);let We,ne=Ut;if(Bt!==null&&(We=J.get(Bt),ne=Zt,ne.setIndex(We)),V.isMesh)Z.wireframe===!0?(at.setLineWidth(Z.wireframeLinewidth*Q()),ne.setMode(A.LINES)):ne.setMode(A.TRIANGLES);else if(V.isLine){let zt=Z.linewidth;zt===void 0&&(zt=1),at.setLineWidth(zt*Q()),V.isLineSegments?ne.setMode(A.LINES):V.isLineLoop?ne.setMode(A.LINE_LOOP):ne.setMode(A.LINE_STRIP)}else V.isPoints?ne.setMode(A.POINTS):V.isSprite&&ne.setMode(A.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ne.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const zt=V._multiDrawStarts,Cn=V._multiDrawCounts,ie=V._multiDrawCount,un=Bt?J.get(Bt).bytesPerElement:1,Li=gt.get(Z).currentProgram.getUniforms();for(let Ye=0;Ye<ie;Ye++)Li.setValue(A,"_gl_DrawID",Ye),ne.render(zt[Ye]/un,Cn[Ye])}else if(V.isInstancedMesh)ne.renderInstances(te,me,V.count);else if(j.isInstancedBufferGeometry){const zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Cn=Math.min(j.instanceCount,zt);ne.renderInstances(te,me,Cn)}else ne.render(te,me)};function oe(b,G,j){b.transparent===!0&&b.side===on&&b.forceSinglePass===!1?(b.side=Ne,b.needsUpdate=!0,Qs(b,G,j),b.side=ri,b.needsUpdate=!0,Qs(b,G,j),b.side=on):Qs(b,G,j)}this.compile=function(b,G,j=null){j===null&&(j=b),p=jt.get(j),p.init(G),v.push(p),j.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),b!==j&&b.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const Z=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const xt=V.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){const Ot=xt[Ct];oe(Ot,j,V),Z.add(Ot)}else oe(xt,j,V),Z.add(xt)}),v.pop(),p=null,Z},this.compileAsync=function(b,G,j=null){const Z=this.compile(b,G,j);return new Promise(V=>{function xt(){if(Z.forEach(function(Ct){gt.get(Ct).currentProgram.isReady()&&Z.delete(Ct)}),Z.size===0){V(b);return}setTimeout(xt,10)}tt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let hn=null;function Rn(b){hn&&hn(b)}function bl(){ai.stop()}function El(){ai.start()}const ai=new bu;ai.setAnimationLoop(Rn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(b){hn=b,et.setAnimationLoop(b),b===null?ai.stop():ai.start()},et.addEventListener("sessionstart",bl),et.addEventListener("sessionend",El),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(G),G=et.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,G,I),p=jt.get(b,v.length),p.init(G),v.push(p),pt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),R.setFromProjectionMatrix(pt),st=this.localClippingEnabled,q=vt.init(this.clippingPlanes,st),m=Lt.get(b,E.length),m.init(),E.push(m),et.enabled===!0&&et.isPresenting===!0){const xt=x.xr.getDepthSensingMesh();xt!==null&&ro(xt,G,-1/0,x.sortObjects)}ro(b,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(it,ht),X=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,X&&Gt.addToRenderList(m,b),this.info.render.frame++,q===!0&&vt.beginShadows();const j=p.state.shadowsArray;Nt.render(j,b,G),q===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,V=m.transmissive;if(p.setupLights(),G.isArrayCamera){const xt=G.cameras;if(V.length>0)for(let Ct=0,Ot=xt.length;Ct<Ot;Ct++){const Bt=xt[Ct];Tl(Z,V,b,Bt)}X&&Gt.render(b);for(let Ct=0,Ot=xt.length;Ct<Ot;Ct++){const Bt=xt[Ct];wl(m,b,Bt,Bt.viewport)}}else V.length>0&&Tl(Z,V,b,G),X&&Gt.render(b),wl(m,b,G);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,G),ue.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],q===!0&&vt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function ro(b,G,j,Z){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||R.intersectsSprite(b)){Z&&Ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pt);const Ct=nt.update(b),Ot=b.material;Ot.visible&&m.push(b,Ct,Ot,j,Ft.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||R.intersectsObject(b))){const Ct=nt.update(b),Ot=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ft.copy(b.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ft.copy(Ct.boundingSphere.center)),Ft.applyMatrix4(b.matrixWorld).applyMatrix4(pt)),Array.isArray(Ot)){const Bt=Ct.groups;for(let Wt=0,qt=Bt.length;Wt<qt;Wt++){const kt=Bt[Wt],te=Ot[kt.materialIndex];te&&te.visible&&m.push(b,Ct,te,j,Ft.z,kt)}}else Ot.visible&&m.push(b,Ct,Ot,j,Ft.z,null)}}const xt=b.children;for(let Ct=0,Ot=xt.length;Ct<Ot;Ct++)ro(xt[Ct],G,j,Z)}function wl(b,G,j,Z){const V=b.opaque,xt=b.transmissive,Ct=b.transparent;p.setupLightsView(j),q===!0&&vt.setGlobalState(x.clippingPlanes,j),Z&&at.viewport(P.copy(Z)),V.length>0&&Js(V,G,j),xt.length>0&&Js(xt,G,j),Ct.length>0&&Js(Ct,G,j),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Tl(b,G,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new cn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?wn:Wn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const xt=p.state.transmissionRenderTarget[Z.id],Ct=Z.viewport||P;xt.setSize(Ct.z,Ct.w);const Ot=x.getRenderTarget();x.setRenderTarget(xt),x.getClearColor(O),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),X&&Gt.render(j);const Bt=x.toneMapping;x.toneMapping=si;const Wt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),q===!0&&vt.setGlobalState(x.clippingPlanes,Z),Js(b,j,Z),w.updateMultisampleRenderTarget(xt),w.updateRenderTargetMipmap(xt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let kt=0,te=G.length;kt<te;kt++){const de=G[kt],me=de.object,We=de.geometry,ne=de.material,zt=de.group;if(ne.side===on&&me.layers.test(Z.layers)){const Cn=ne.side;ne.side=Ne,ne.needsUpdate=!0,Al(me,j,Z,We,ne,zt),ne.side=Cn,ne.needsUpdate=!0,qt=!0}}qt===!0&&(w.updateMultisampleRenderTarget(xt),w.updateRenderTargetMipmap(xt))}x.setRenderTarget(Ot),x.setClearColor(O,Y),Wt!==void 0&&(Z.viewport=Wt),x.toneMapping=Bt}function Js(b,G,j){const Z=G.isScene===!0?G.overrideMaterial:null;for(let V=0,xt=b.length;V<xt;V++){const Ct=b[V],Ot=Ct.object,Bt=Ct.geometry,Wt=Z===null?Ct.material:Z,qt=Ct.group;Ot.layers.test(j.layers)&&Al(Ot,G,j,Bt,Wt,qt)}}function Al(b,G,j,Z,V,xt){b.onBeforeRender(x,G,j,Z,V,xt),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(x,G,j,Z,b,xt),V.transparent===!0&&V.side===on&&V.forceSinglePass===!1?(V.side=Ne,V.needsUpdate=!0,x.renderBufferDirect(j,G,Z,V,b,xt),V.side=ri,V.needsUpdate=!0,x.renderBufferDirect(j,G,Z,V,b,xt),V.side=on):x.renderBufferDirect(j,G,Z,V,b,xt),b.onAfterRender(x,G,j,Z,V,xt)}function Qs(b,G,j){G.isScene!==!0&&(G=Dt);const Z=gt.get(b),V=p.state.lights,xt=p.state.shadowsArray,Ct=V.state.version,Ot=Pt.getParameters(b,V.state,xt,G,j),Bt=Pt.getProgramCacheKey(Ot);let Wt=Z.programs;Z.environment=b.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(b.isMeshStandardMaterial?$:y).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Wt===void 0&&(b.addEventListener("dispose",Xt),Wt=new Map,Z.programs=Wt);let qt=Wt.get(Bt);if(qt!==void 0){if(Z.currentProgram===qt&&Z.lightsStateVersion===Ct)return Cl(b,Ot),qt}else Ot.uniforms=Pt.getUniforms(b),b.onBeforeCompile(Ot,x),qt=Pt.acquireProgram(Ot,Bt),Wt.set(Bt,qt),Z.uniforms=Ot.uniforms;const kt=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(kt.clippingPlanes=vt.uniform),Cl(b,Ot),Z.needsLights=$u(b),Z.lightsStateVersion=Ct,Z.needsLights&&(kt.ambientLightColor.value=V.state.ambient,kt.lightProbe.value=V.state.probe,kt.directionalLights.value=V.state.directional,kt.directionalLightShadows.value=V.state.directionalShadow,kt.spotLights.value=V.state.spot,kt.spotLightShadows.value=V.state.spotShadow,kt.rectAreaLights.value=V.state.rectArea,kt.ltc_1.value=V.state.rectAreaLTC1,kt.ltc_2.value=V.state.rectAreaLTC2,kt.pointLights.value=V.state.point,kt.pointLightShadows.value=V.state.pointShadow,kt.hemisphereLights.value=V.state.hemi,kt.directionalShadowMap.value=V.state.directionalShadowMap,kt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,kt.spotShadowMap.value=V.state.spotShadowMap,kt.spotLightMatrix.value=V.state.spotLightMatrix,kt.spotLightMap.value=V.state.spotLightMap,kt.pointShadowMap.value=V.state.pointShadowMap,kt.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=qt,Z.uniformsList=null,qt}function Rl(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=Gr.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Cl(b,G){const j=gt.get(b);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Xu(b,G,j,Z,V){G.isScene!==!0&&(G=Dt),w.resetTextureUnits();const xt=G.fog,Ct=Z.isMeshStandardMaterial?G.environment:null,Ot=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ms,Bt=(Z.isMeshStandardMaterial?$:y).get(Z.envMap||Ct),Wt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),kt=!!j.morphAttributes.position,te=!!j.morphAttributes.normal,de=!!j.morphAttributes.color;let me=si;Z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(me=x.toneMapping);const We=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ne=We!==void 0?We.length:0,zt=gt.get(Z),Cn=p.state.lights;if(q===!0&&(st===!0||b!==M)){const tn=b===M&&Z.id===S;vt.setState(Z,b,tn)}let ie=!1;Z.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Cn.state.version||zt.outputColorSpace!==Ot||V.isBatchedMesh&&zt.batching===!1||!V.isBatchedMesh&&zt.batching===!0||V.isBatchedMesh&&zt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&zt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&zt.instancing===!1||!V.isInstancedMesh&&zt.instancing===!0||V.isSkinnedMesh&&zt.skinning===!1||!V.isSkinnedMesh&&zt.skinning===!0||V.isInstancedMesh&&zt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&zt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&zt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&zt.instancingMorph===!1&&V.morphTexture!==null||zt.envMap!==Bt||Z.fog===!0&&zt.fog!==xt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==vt.numPlanes||zt.numIntersection!==vt.numIntersection)||zt.vertexAlphas!==Wt||zt.vertexTangents!==qt||zt.morphTargets!==kt||zt.morphNormals!==te||zt.morphColors!==de||zt.toneMapping!==me||zt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,zt.__version=Z.version);let un=zt.currentProgram;ie===!0&&(un=Qs(Z,G,V));let Li=!1,Ye=!1,xs=!1;const ge=un.getUniforms(),vn=zt.uniforms;if(at.useProgram(un.program)&&(Li=!0,Ye=!0,xs=!0),Z.id!==S&&(S=Z.id,Ye=!0),Li||M!==b){at.buffers.depth.getReversed()?(K.copy(b.projectionMatrix),Pf(K),Lf(K),ge.setValue(A,"projectionMatrix",K)):ge.setValue(A,"projectionMatrix",b.projectionMatrix),ge.setValue(A,"viewMatrix",b.matrixWorldInverse);const Xn=ge.map.cameraPosition;Xn!==void 0&&Xn.setValue(A,Mt.setFromMatrixPosition(b.matrixWorld)),_t.logarithmicDepthBuffer&&ge.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ge.setValue(A,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Ye=!0,xs=!0)}if(V.isSkinnedMesh){ge.setOptional(A,V,"bindMatrix"),ge.setOptional(A,V,"bindMatrixInverse");const tn=V.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),ge.setValue(A,"boneTexture",tn.boneTexture,w))}V.isBatchedMesh&&(ge.setOptional(A,V,"batchingTexture"),ge.setValue(A,"batchingTexture",V._matricesTexture,w),ge.setOptional(A,V,"batchingIdTexture"),ge.setValue(A,"batchingIdTexture",V._indirectTexture,w),ge.setOptional(A,V,"batchingColorTexture"),V._colorsTexture!==null&&ge.setValue(A,"batchingColorTexture",V._colorsTexture,w));const Ms=j.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&Vt.update(V,j,un),(Ye||zt.receiveShadow!==V.receiveShadow)&&(zt.receiveShadow=V.receiveShadow,ge.setValue(A,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(vn.envMap.value=Bt,vn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(vn.envMapIntensity.value=G.environmentIntensity),Ye&&(ge.setValue(A,"toneMappingExposure",x.toneMappingExposure),zt.needsLights&&qu(vn,xs),xt&&Z.fog===!0&&wt.refreshFogUniforms(vn,xt),wt.refreshMaterialUniforms(vn,Z,z,W,p.state.transmissionRenderTarget[b.id]),Gr.upload(A,Rl(zt),vn,w)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Gr.upload(A,Rl(zt),vn,w),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ge.setValue(A,"center",V.center),ge.setValue(A,"modelViewMatrix",V.modelViewMatrix),ge.setValue(A,"normalMatrix",V.normalMatrix),ge.setValue(A,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const tn=Z.uniformsGroups;for(let Xn=0,qn=tn.length;Xn<qn;Xn++){const Pl=tn[Xn];H.update(Pl,un),H.bind(Pl,un)}}return un}function qu(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function $u(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,G,j){gt.get(b.texture).__webglTexture=G,gt.get(b.depthTexture).__webglTexture=j;const Z=gt.get(b);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,G){const j=gt.get(b);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,j=0){I=b,T=G,C=j;let Z=!0,V=null,xt=!1,Ct=!1;if(b){const Bt=gt.get(b);if(Bt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(A.FRAMEBUFFER,null),Z=!1;else if(Bt.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(Bt.__hasExternalTextures)w.rebindTextures(b,gt.get(b.texture).__webglTexture,gt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const kt=b.depthTexture;if(Bt.__boundDepthTexture!==kt){if(kt!==null&&gt.has(kt)&&(b.width!==kt.image.width||b.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const Wt=b.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ct=!0);const qt=gt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?V=qt[G][j]:V=qt[G],xt=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?V=gt.get(b).__webglMultisampledFramebuffer:Array.isArray(qt)?V=qt[j]:V=qt,P.copy(b.viewport),F.copy(b.scissor),N=b.scissorTest}else P.copy(ut).multiplyScalar(z).floor(),F.copy(mt).multiplyScalar(z).floor(),N=Et;if(at.bindFramebuffer(A.FRAMEBUFFER,V)&&Z&&at.drawBuffers(b,V),at.viewport(P),at.scissor(F),at.setScissorTest(N),xt){const Bt=gt.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+G,Bt.__webglTexture,j)}else if(Ct){const Bt=gt.get(b.texture),Wt=G||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Bt.__webglTexture,j||0,Wt)}S=-1},this.readRenderTargetPixels=function(b,G,j,Z,V,xt,Ct){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=gt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot){at.bindFramebuffer(A.FRAMEBUFFER,Ot);try{const Bt=b.texture,Wt=Bt.format,qt=Bt.type;if(!_t.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-Z&&j>=0&&j<=b.height-V&&A.readPixels(G,j,Z,V,Yt.convert(Wt),Yt.convert(qt),xt)}finally{const Bt=I!==null?gt.get(I).__webglFramebuffer:null;at.bindFramebuffer(A.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(b,G,j,Z,V,xt,Ct){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=gt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot){const Bt=b.texture,Wt=Bt.format,qt=Bt.type;if(!_t.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=b.width-Z&&j>=0&&j<=b.height-V){at.bindFramebuffer(A.FRAMEBUFFER,Ot);const kt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,kt),A.bufferData(A.PIXEL_PACK_BUFFER,xt.byteLength,A.STREAM_READ),A.readPixels(G,j,Z,V,Yt.convert(Wt),Yt.convert(qt),0);const te=I!==null?gt.get(I).__webglFramebuffer:null;at.bindFramebuffer(A.FRAMEBUFFER,te);const de=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Cf(A,de,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,kt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,xt),A.deleteBuffer(kt),A.deleteSync(de),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,G=null,j=0){b.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1]);const Z=Math.pow(2,-j),V=Math.floor(b.image.width*Z),xt=Math.floor(b.image.height*Z),Ct=G!==null?G.x:0,Ot=G!==null?G.y:0;w.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,j,0,0,Ct,Ot,V,xt),at.unbindTexture()},this.copyTextureToTexture=function(b,G,j=null,Z=null,V=0){b.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1],G=arguments[2],V=arguments[3]||0,j=null);let xt,Ct,Ot,Bt,Wt,qt,kt,te,de;const me=b.isCompressedTexture?b.mipmaps[V]:b.image;j!==null?(xt=j.max.x-j.min.x,Ct=j.max.y-j.min.y,Ot=j.isBox3?j.max.z-j.min.z:1,Bt=j.min.x,Wt=j.min.y,qt=j.isBox3?j.min.z:0):(xt=me.width,Ct=me.height,Ot=me.depth||1,Bt=0,Wt=0,qt=0),Z!==null?(kt=Z.x,te=Z.y,de=Z.z):(kt=0,te=0,de=0);const We=Yt.convert(G.format),ne=Yt.convert(G.type);let zt;G.isData3DTexture?(w.setTexture3D(G,0),zt=A.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(w.setTexture2DArray(G,0),zt=A.TEXTURE_2D_ARRAY):(w.setTexture2D(G,0),zt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,G.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,G.unpackAlignment);const Cn=A.getParameter(A.UNPACK_ROW_LENGTH),ie=A.getParameter(A.UNPACK_IMAGE_HEIGHT),un=A.getParameter(A.UNPACK_SKIP_PIXELS),Li=A.getParameter(A.UNPACK_SKIP_ROWS),Ye=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,me.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,me.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Bt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Wt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,qt);const xs=b.isDataArrayTexture||b.isData3DTexture,ge=G.isDataArrayTexture||G.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const vn=gt.get(b),Ms=gt.get(G),tn=gt.get(vn.__renderTarget),Xn=gt.get(Ms.__renderTarget);at.bindFramebuffer(A.READ_FRAMEBUFFER,tn.__webglFramebuffer),at.bindFramebuffer(A.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let qn=0;qn<Ot;qn++)xs&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gt.get(b).__webglTexture,V,qt+qn),b.isDepthTexture?(ge&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gt.get(G).__webglTexture,V,de+qn),A.blitFramebuffer(Bt,Wt,xt,Ct,kt,te,xt,Ct,A.DEPTH_BUFFER_BIT,A.NEAREST)):ge?A.copyTexSubImage3D(zt,V,kt,te,de+qn,Bt,Wt,xt,Ct):A.copyTexSubImage2D(zt,V,kt,te,de+qn,Bt,Wt,xt,Ct);at.bindFramebuffer(A.READ_FRAMEBUFFER,null),at.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ge?b.isDataTexture||b.isData3DTexture?A.texSubImage3D(zt,V,kt,te,de,xt,Ct,Ot,We,ne,me.data):G.isCompressedArrayTexture?A.compressedTexSubImage3D(zt,V,kt,te,de,xt,Ct,Ot,We,me.data):A.texSubImage3D(zt,V,kt,te,de,xt,Ct,Ot,We,ne,me):b.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,V,kt,te,xt,Ct,We,ne,me.data):b.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,V,kt,te,me.width,me.height,We,me.data):A.texSubImage2D(A.TEXTURE_2D,V,kt,te,xt,Ct,We,ne,me);A.pixelStorei(A.UNPACK_ROW_LENGTH,Cn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ie),A.pixelStorei(A.UNPACK_SKIP_PIXELS,un),A.pixelStorei(A.UNPACK_SKIP_ROWS,Li),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ye),V===0&&G.generateMipmaps&&A.generateMipmap(zt),at.unbindTexture()},this.copyTextureToTexture3D=function(b,G,j=null,Z=null,V=0){return b.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Z=arguments[1]||null,b=arguments[2],G=arguments[3],V=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,G,j,Z,V)},this.initRenderTarget=function(b){gt.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),at.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,at.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}class pl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ft(t),this.density=e}clone(){return new pl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vc extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class z_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ba,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new U;class $r{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new $r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Cu extends oi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yi;const Ts=new U,Ki=new U,ji=new U,Zi=new ct,As=new ct,Pu=new re,br=new U,Rs=new U,Er=new U,Wc=new ct,Bo=new ct,Xc=new ct;class H_ extends pe{constructor(t=new Cu){if(super(),this.isSprite=!0,this.type="Sprite",Yi===void 0){Yi=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new z_(e,5);Yi.setIndex([0,1,2,0,2,3]),Yi.setAttribute("position",new $r(n,3,0,!1)),Yi.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Yi,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),Pu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-ji.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;wr(br.set(-.5,-.5,0),ji,o,Ki,s,r),wr(Rs.set(.5,-.5,0),ji,o,Ki,s,r),wr(Er.set(.5,.5,0),ji,o,Ki,s,r),Wc.set(0,0),Bo.set(1,0),Xc.set(1,1);let a=t.ray.intersectTriangle(br,Rs,Er,!1,Ts);if(a===null&&(wr(Rs.set(-.5,.5,0),ji,o,Ki,s,r),Bo.set(0,1),a=t.ray.intersectTriangle(br,Er,Rs,!1,Ts),a===null))return;const l=t.ray.origin.distanceTo(Ts);l<t.near||l>t.far||e.push({distance:l,point:Ts.clone(),uv:an.getInterpolation(Ts,br,Rs,Er,Wc,Bo,Xc,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function wr(i,t,e,n,s,r){Zi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(As.x=r*Zi.x-s*Zi.y,As.y=s*Zi.x+r*Zi.y):As.copy(Zi),i.copy(t),i.x+=As.x,i.y+=As.y,i.applyMatrix4(Pu)}class G_ extends Ue{constructor(t=null,e=1,n=1,s,r,o,a,l,c=He,h=He,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qc extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new re,$c=new re,Tr=[],Yc=new Ci,V_=new re,Cs=new Ht,Ps=new Pi;class Ae extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,V_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Yc.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(Yc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Ps.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),$c.multiplyMatrices(n,Ji),Cs.matrixWorld=$c,Cs.raycast(t,Tr);for(let o=0,a=Tr.length;o<a;o++){const l=Tr[o];l.instanceId=r,l.object=this,e.push(l)}Tr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new G_(new Float32Array(s*this.count),s,this.count,ol,En));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Lu extends oi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Yr=new U,Kr=new U,Kc=new re,Ls=new hl,Ar=new Pi,ko=new U,jc=new U;class W_ extends pe{constructor(t=new ye,e=new Lu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Yr.fromBufferAttribute(e,s-1),Kr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Yr.distanceTo(Kr);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(s),Ar.radius+=r,t.ray.intersectsSphere(Ar)===!1)return;Kc.copy(s).invert(),Ls.copy(t.ray).applyMatrix4(Kc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),E=h.getX(_+1),v=Rr(this,t,Ls,l,p,E);v&&e.push(v)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Rr(this,t,Ls,l,_,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=Rr(this,t,Ls,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Rr(this,t,Ls,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Rr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Yr.fromBufferAttribute(o,s),Kr.fromBufferAttribute(o,r),e.distanceSqToSegment(Yr,Kr,ko,jc)>n)return;ko.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ko);if(!(l<t.near||l>t.far))return{distance:l,point:jc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Zc=new U,Jc=new U;class X_ extends W_{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Zc.fromBufferAttribute(e,s),Jc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zc.distanceTo(Jc);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ml extends oi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Qc=new re,Ga=new hl,Cr=new Pi,Pr=new U;class Iu extends pe{constructor(t=new ye,e=new ml){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,t.ray.intersectsSphere(Cr)===!1)return;Qc.copy(s).invert(),Ga.copy(t.ray).applyMatrix4(Qc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);Pr.fromBufferAttribute(u,m),th(Pr,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Pr.fromBufferAttribute(u,g),th(Pr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function th(i,t,e,n,s,r,o){const a=Ga.distanceSqToPoint(i);if(a<e){const l=new U;Ga.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class q_ extends Ue{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],r=[],o=[],a=new U,l=new re;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class gl extends An{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class $_ extends gl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function _l(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Lr=new U,zo=new _l,Ho=new _l,Go=new _l;class Y_ extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lr.subVectors(s[0],s[1]).add(s[0]),c=Lr);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),zo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Ho.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Go.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(zo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ho.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Go.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(zo.calc(l),Ho.calc(l),Go.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function eh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function K_(i,t){const e=1-i;return e*e*t}function j_(i,t){return 2*(1-i)*i*t}function Z_(i,t){return i*i*t}function Os(i,t,e,n){return K_(i,t)+j_(i,e)+Z_(i,n)}function J_(i,t){const e=1-i;return e*e*e*t}function Q_(i,t){const e=1-i;return 3*e*e*i*t}function tv(i,t){return 3*(1-i)*i*i*t}function ev(i,t){return i*i*i*t}function Bs(i,t,e,n,s){return J_(i,t)+Q_(i,e)+tv(i,n)+ev(i,s)}class Du extends An{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bs(t,s.x,r.x,o.x,a.x),Bs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nv extends An{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bs(t,s.x,r.x,o.x,a.x),Bs(t,s.y,r.y,o.y,a.y),Bs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nu extends An{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class iv extends An{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uu extends An{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,s.x,r.x,o.x),Os(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sv extends An{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,s.x,r.x,o.x),Os(t,s.y,r.y,o.y),Os(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(eh(a,l.x,c.x,h.x,u.x),eh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var Va=Object.freeze({__proto__:null,ArcCurve:$_,CatmullRomCurve3:Y_,CubicBezierCurve:Du,CubicBezierCurve3:nv,EllipseCurve:gl,LineCurve:Nu,LineCurve3:iv,QuadraticBezierCurve:Uu,QuadraticBezierCurve3:sv,SplineCurve:Fu});class rv extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Va[s.type]().fromJSON(s))}return this}}class Wa extends rv{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Nu(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Uu(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Du(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Fu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new gl(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class vl extends ye{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,d=new ct,f=new U,g=new U,_=new U;let m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let E=0;E<=e;E++){const v=n+E*h*s,x=Math.sin(v),D=Math.cos(v);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*x,u.y=t[T].y,u.z=t[T].x*D,o.push(u.x,u.y,u.z),d.x=E/e,d.y=T/(t.length-1),a.push(d.x,d.y);const C=l[3*T+0]*x,I=l[3*T+1],S=l[3*T+0]*D;c.push(C,I,S)}}for(let E=0;E<e;E++)for(let v=0;v<t.length-1;v++){const x=v+E*t.length,D=x,T=x+t.length,C=x+t.length+1,I=x+1;r.push(D,T,I),r.push(C,I,T)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.points,t.segments,t.phiStart,t.phiLength)}}class ke extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;E(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function E(){const x=new U,D=new U;let T=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const S=[],M=I/r,P=M*(e-t)+t;for(let F=0;F<=s;F++){const N=F/s,O=N*l+a,Y=Math.sin(O),B=Math.cos(O);D.x=P*Y,D.y=-M*n+m,D.z=P*B,u.push(D.x,D.y,D.z),x.set(Y,C,B).normalize(),d.push(x.x,x.y,x.z),f.push(N,1-M),S.push(g++)}_.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){const M=_[S][I],P=_[S+1][I],F=_[S+1][I+1],N=_[S][I+1];(t>0||S!==0)&&(h.push(M,P,N),T+=3),(e>0||S!==r-1)&&(h.push(P,F,N),T+=3)}c.addGroup(p,T,0),p+=T}function v(x){const D=g,T=new ct,C=new U;let I=0;const S=x===!0?t:e,M=x===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const P=g;for(let F=0;F<=s;F++){const O=F/s*l+a,Y=Math.cos(O),B=Math.sin(O);C.x=S*B,C.y=m*M,C.z=S*Y,u.push(C.x,C.y,C.z),d.push(0,M,0),T.x=Y*.5+.5,T.y=B*.5*M+.5,f.push(T.x,T.y),g++}for(let F=0;F<s;F++){const N=D+F,O=P+F;x===!0?h.push(O,O+1,N):h.push(O+1,O,N),I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xl extends Wa{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Wa().fromJSON(s))}return this}}const ov={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ou(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=uv(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Xs(r,o,e,a,l,f,0),o}};function Ou(i,t,e,n,s){let r,o;if(s===Sv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=nh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=nh(r,i[r],i[r+1],o);return o&&no(o,o.next)&&($s(o),o=o.next),o}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(no(e,e.next)||xe(e.prev,e,e.next)===0)){if($s(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&gv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?lv(i,n,s,r):av(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),$s(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=cv(Ri(i),t,e),Xs(i,t,e,n,s,r,2)):o===2&&hv(i,t,e,n,s,r):Xs(Ri(i),t,e,n,s,r,1);break}}}function av(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ts(s,a,r,l,o,c,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lv(i,t,e,n){const s=i.prev,r=i,o=i.next;if(xe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Xa(f,g,t,e,n),E=Xa(_,m,t,e,n);let v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=E;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ts(a,h,l,u,c,d,v.x,v.y)&&xe(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ts(a,h,l,u,c,d,x.x,x.y)&&xe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ts(a,h,l,u,c,d,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=E;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ts(a,h,l,u,c,d,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function cv(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!no(s,r)&&Bu(s,n,n.next,r)&&qs(s,r)&&qs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),$s(n),$s(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function hv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xv(o,a)){let l=ku(o,a);o=Ri(o,o.next),l=Ri(l,l.next),Xs(o,t,e,n,s,r,0),Xs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function uv(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ou(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(vv(c));for(s.sort(dv),r=0;r<s.length;r++)e=fv(s[r],e);return e}function dv(i,t){return i.x-t.x}function fv(i,t){const e=pv(i,t);if(!e)return t;const n=ku(e,i);return Ri(n,n.next),Ri(e,e.next)}function pv(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ts(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&mv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function mv(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function gv(i,t,e,n){let s=i;do s.z===0&&(s.z=Xa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_v(s)}function _v(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Xa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ts(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Mv(i,t)&&(qs(i,t)&&qs(t,i)&&yv(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||no(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function no(i,t){return i.x===t.x&&i.y===t.y}function Bu(i,t,e,n){const s=Dr(xe(i,t,e)),r=Dr(xe(i,t,n)),o=Dr(xe(e,n,i)),a=Dr(xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Ir(i,e,t)||r===0&&Ir(i,n,t)||o===0&&Ir(e,i,n)||a===0&&Ir(e,t,n))}function Ir(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Dr(i){return i>0?1:i<0?-1:0}function Mv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function yv(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ku(i,t){const e=new qa(i.i,i.x,i.y),n=new qa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nh(i,t,e,n){const s=new qa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class ks{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ks.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];ih(t),sh(n,t);let o=t.length;e.forEach(ih);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,sh(n,e[l]);const a=ov.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function ih(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class io extends ye{constructor(t=new xl([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:bv;let v,x=!1,D,T,C,I;p&&(v=p.getSpacedPoints(h),x=!0,d=!1,D=p.computeFrenetFrames(h,!1),T=new U,C=new U,I=new U),d||(m=0,f=0,g=0,_=0);const S=a.extractPoints(c);let M=S.shape;const P=S.holes;if(!ks.isClockWise(M)){M=M.reverse();for(let X=0,Q=P.length;X<Q;X++){const A=P[X];ks.isClockWise(A)&&(P[X]=A.reverse())}}const N=ks.triangulateShape(M,P),O=M;for(let X=0,Q=P.length;X<Q;X++){const A=P[X];M=M.concat(A)}function Y(X,Q,A){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(Q,A)}const B=M.length,W=N.length;function z(X,Q,A){let dt,tt,_t;const at=X.x-Q.x,St=X.y-Q.y,gt=A.x-X.x,w=A.y-X.y,y=at*at+St*St,$=at*w-St*gt;if(Math.abs($)>Number.EPSILON){const J=Math.sqrt(y),ot=Math.sqrt(gt*gt+w*w),nt=Q.x-St/J,Pt=Q.y+at/J,wt=A.x-w/ot,Lt=A.y+gt/ot,jt=((wt-nt)*w-(Lt-Pt)*gt)/(at*w-St*gt);dt=nt+at*jt-X.x,tt=Pt+St*jt-X.y;const vt=dt*dt+tt*tt;if(vt<=2)return new ct(dt,tt);_t=Math.sqrt(vt/2)}else{let J=!1;at>Number.EPSILON?gt>Number.EPSILON&&(J=!0):at<-Number.EPSILON?gt<-Number.EPSILON&&(J=!0):Math.sign(St)===Math.sign(w)&&(J=!0),J?(dt=-St,tt=at,_t=Math.sqrt(y)):(dt=at,tt=St,_t=Math.sqrt(y/2))}return new ct(dt/_t,tt/_t)}const it=[];for(let X=0,Q=O.length,A=Q-1,dt=X+1;X<Q;X++,A++,dt++)A===Q&&(A=0),dt===Q&&(dt=0),it[X]=z(O[X],O[A],O[dt]);const ht=[];let ut,mt=it.concat();for(let X=0,Q=P.length;X<Q;X++){const A=P[X];ut=[];for(let dt=0,tt=A.length,_t=tt-1,at=dt+1;dt<tt;dt++,_t++,at++)_t===tt&&(_t=0),at===tt&&(at=0),ut[dt]=z(A[dt],A[_t],A[at]);ht.push(ut),mt=mt.concat(ut)}for(let X=0;X<m;X++){const Q=X/m,A=f*Math.cos(Q*Math.PI/2),dt=g*Math.sin(Q*Math.PI/2)+_;for(let tt=0,_t=O.length;tt<_t;tt++){const at=Y(O[tt],it[tt],dt);K(at.x,at.y,-A)}for(let tt=0,_t=P.length;tt<_t;tt++){const at=P[tt];ut=ht[tt];for(let St=0,gt=at.length;St<gt;St++){const w=Y(at[St],ut[St],dt);K(w.x,w.y,-A)}}}const Et=g+_;for(let X=0;X<B;X++){const Q=d?Y(M[X],mt[X],Et):M[X];x?(C.copy(D.normals[0]).multiplyScalar(Q.x),T.copy(D.binormals[0]).multiplyScalar(Q.y),I.copy(v[0]).add(C).add(T),K(I.x,I.y,I.z)):K(Q.x,Q.y,0)}for(let X=1;X<=h;X++)for(let Q=0;Q<B;Q++){const A=d?Y(M[Q],mt[Q],Et):M[Q];x?(C.copy(D.normals[X]).multiplyScalar(A.x),T.copy(D.binormals[X]).multiplyScalar(A.y),I.copy(v[X]).add(C).add(T),K(I.x,I.y,I.z)):K(A.x,A.y,u/h*X)}for(let X=m-1;X>=0;X--){const Q=X/m,A=f*Math.cos(Q*Math.PI/2),dt=g*Math.sin(Q*Math.PI/2)+_;for(let tt=0,_t=O.length;tt<_t;tt++){const at=Y(O[tt],it[tt],dt);K(at.x,at.y,u+A)}for(let tt=0,_t=P.length;tt<_t;tt++){const at=P[tt];ut=ht[tt];for(let St=0,gt=at.length;St<gt;St++){const w=Y(at[St],ut[St],dt);x?K(w.x,w.y+v[h-1].y,v[h-1].x+A):K(w.x,w.y,u+A)}}}R(),q();function R(){const X=s.length/3;if(d){let Q=0,A=B*Q;for(let dt=0;dt<W;dt++){const tt=N[dt];pt(tt[2]+A,tt[1]+A,tt[0]+A)}Q=h+m*2,A=B*Q;for(let dt=0;dt<W;dt++){const tt=N[dt];pt(tt[0]+A,tt[1]+A,tt[2]+A)}}else{for(let Q=0;Q<W;Q++){const A=N[Q];pt(A[2],A[1],A[0])}for(let Q=0;Q<W;Q++){const A=N[Q];pt(A[0]+B*h,A[1]+B*h,A[2]+B*h)}}n.addGroup(X,s.length/3-X,0)}function q(){const X=s.length/3;let Q=0;st(O,Q),Q+=O.length;for(let A=0,dt=P.length;A<dt;A++){const tt=P[A];st(tt,Q),Q+=tt.length}n.addGroup(X,s.length/3-X,1)}function st(X,Q){let A=X.length;for(;--A>=0;){const dt=A;let tt=A-1;tt<0&&(tt=X.length-1);for(let _t=0,at=h+m*2;_t<at;_t++){const St=B*_t,gt=B*(_t+1),w=Q+dt+St,y=Q+tt+St,$=Q+tt+gt,J=Q+dt+gt;Mt(w,y,$,J)}}}function K(X,Q,A){l.push(X),l.push(Q),l.push(A)}function pt(X,Q,A){Ft(X),Ft(Q),Ft(A);const dt=s.length/3,tt=E.generateTopUV(n,s,dt-3,dt-2,dt-1);Dt(tt[0]),Dt(tt[1]),Dt(tt[2])}function Mt(X,Q,A,dt){Ft(X),Ft(Q),Ft(dt),Ft(Q),Ft(A),Ft(dt);const tt=s.length/3,_t=E.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);Dt(_t[0]),Dt(_t[1]),Dt(_t[3]),Dt(_t[1]),Dt(_t[2]),Dt(_t[3])}function Ft(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function Dt(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ev(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Va[s.type]().fromJSON(s)),new io(n,t.options)}}const bv={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-u),new ct(d,1-g),new ct(_,1-p)]:[new ct(a,1-l),new ct(h,1-u),new ct(f,1-g),new ct(m,1-p)]}};function Ev(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fs extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new U,d=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const E=[],v=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let D=0;D<=e;D++){const T=D/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+x,1-v),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){const v=h[p][E+1],x=h[p][E],D=h[p+1][E],T=h[p+1][E+1];(p!==0||o>0)&&f.push(v,x,T),(p!==n-1||l<Math.PI)&&f.push(x,D,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ml extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,E=(s+1)*f+g;o.push(_,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class wv extends De{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class ve extends oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zu extends ve{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class so extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Tv extends so{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vo=new re,rh=new U,oh=new U;class yl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ul,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oh),e.updateMatrixWorld(),Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Av extends yl{constructor(){super(new $e(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Xr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Rv extends so{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Av}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ah=new re,Is=new U,Wo=new U;class Cv extends yl{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Is.setFromMatrixPosition(t.matrixWorld),n.position.copy(Is),Wo.copy(n.position),Wo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wo),n.updateMatrixWorld(),s.makeTranslation(-Is.x,-Is.y,-Is.z),ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah)}}class Nr extends so{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Pv extends yl{constructor(){super(new dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lv extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new Pv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Iv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=lh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function lh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);const Hu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class vs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Dv=new dl(-1,1,1,-1,0,1);class Nv extends ye{constructor(){super(),this.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new le([0,2,0,0,2,0],2))}}const Uv=new Nv;class Sl{constructor(t){this._mesh=new Ht(Uv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Dv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Gu extends vs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ws.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Sl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ch extends vs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Fv extends vs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ov{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gu(Hu),this.copyPass.material.blending=Hn,this.clock=new Iv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ch!==void 0&&(o instanceof ch?n=!0:o instanceof Fv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Bv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class kv extends vs{constructor(){super();const t=Bv;this.uniforms=Ws.clone(t.uniforms),this.material=new wv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Sl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class zv extends vs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ft}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Hv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ps extends vs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new ft(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,o,{type:wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new cn(r,o,{type:wn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new cn(r,o,{type:wn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Hv;this.highPassUniforms=Ws.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ct(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Hu;this.copyUniforms=Ws.clone(h.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Sn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ft,this.oldClearAlpha=1,this.basic=new ee,this.fsQuad=new Sl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ps.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ps.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new De({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ps.BlurDirectionX=new ct(1,0);ps.BlurDirectionY=new ct(0,1);const hh=[{name:"Kestrel",paint:"#F1EDE7",accent:"#F1EDE7",length:4.5,width:1.96,wheelbase:2.72,track:1.68,wheelR:.35,top:[[-2.18,.4],[-2.3,.76],[-2,.88],[-1,.86],[.7,.74],[1.9,.56],[2.22,.4]],canopy:[[-1.78,.86],[-1,1.12],[-.15,1.15],[.72,.76]],canopyWidth:.7,wing:"low",flare:.02},{name:"Rook",paint:"#E30016",accent:"#E30016",length:4.4,width:1.94,wheelbase:2.68,track:1.66,wheelR:.34,top:[[-2.2,.46],[-2.22,.78],[-1.6,.84],[-.4,.82],[.6,.68],[2,.42],[2.2,.3]],canopy:[[-1.4,.82],[-.7,1.06],[0,1.07],[.6,.7]],canopyWidth:.6,wing:"tall",flare:0},{name:"Sable",paint:"#72151D",accent:"#AB0B1A",length:4.8,width:1.98,wheelbase:2.9,track:1.7,wheelR:.36,top:[[-2.4,.5],[-2.38,.86],[-1.6,.95],[-.4,.9],[.9,.78],[2.2,.6],[2.42,.44]],canopy:[[-2,.94],[-1.05,1.22],[.05,1.24],[.95,.8]],canopyWidth:.78,wing:"none",flare:0},{name:"Cinder",paint:"#AF7D7E",accent:"#E30016",length:4.2,width:2.04,wheelbase:2.56,track:1.76,wheelR:.37,top:[[-2.1,.48],[-2.12,.92],[-1.5,.98],[-.7,.96],[.5,.82],[1.8,.62],[2.1,.46]],canopy:[[-1.45,.96],[-.8,1.26],[.05,1.27],[.5,.84]],canopyWidth:.74,wing:"low",flare:.08}];function Gv(i){return{glass:new zu({color:590852,metalness:0,roughness:.04,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,reflectivity:.9}),rubber:new ve({color:787461,roughness:.88,metalness:0}),rim:new ve({color:14799309,roughness:.28,metalness:1}),disc:new ve({color:2623756,roughness:.45,metalness:.9}),trim:new ve({color:590852,roughness:.55,metalness:.2}),seam:new ee({color:328451}),headlight:new ve({color:656389,emissive:16513528,emissiveIntensity:6,roughness:.2}),shadow:new ee({map:i,color:197379,transparent:!0,opacity:.75,depthWrite:!1}),glow:i}}function uh(i,t,e){const n=new xl;n.moveTo(i[0][0],i[0][1]);for(let r=1;r<i.length;r++)n.lineTo(i[r][0],i[r][1]);n.closePath();const s=new io(n,{depth:t,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:4,curveSegments:6});return s.rotateY(Math.PI/2),s.translate(-t/2,0,0),s.computeVertexNormals(),s}function Vv(i){const t=[],e=i.wheelbase/2,n=i.wheelR+.07,s=i.wheelR+.02,r=.2,o=i.top[0][0],a=i.top[i.top.length-1][0];t.push([o+.03,r+.04]);for(const l of[-e,e]){t.push([l-n-.02,r]);for(let c=0;c<=10;c++){const h=Math.PI-c/10*Math.PI;t.push([l+Math.cos(h)*n,s+Math.sin(h)*n])}t.push([l+n+.02,r])}t.push([a-.08,r+.02]);for(let l=i.top.length-1;l>=0;l--)t.push(i.top[l]);return t}function dh(i,t,e,n){const s=i.attributes.position;for(let r=0;r<s.count;r++){const o=s.getY(r),a=Math.min(1,Math.max(0,(o-t)/(e-t)));s.setX(r,s.getX(r)*(1-(1-n)*a*a))}s.needsUpdate=!0,i.computeVertexNormals()}function Wv(i,t){const e=[],n=i*.72;e.push(new ct(n,-t/2));for(let r=0;r<=8;r++){const o=-Math.PI/2+r/8*Math.PI;e.push(new ct(i-.05+Math.cos(o)*.05,Math.sin(o)*(t/2)))}e.push(new ct(n,t/2));const s=new vl(e,28);return s.rotateZ(Math.PI/2),s}class Xv{constructor(t,e){L(this,"root",new Qe);L(this,"body",new Qe);L(this,"spec");L(this,"wheels",[]);L(this,"tail");L(this,"paint");L(this,"underMat");L(this,"exhaust",[]);L(this,"exhaustMat");L(this,"spinA",0);L(this,"geoms",[]);L(this,"mats",[]);L(this,"exhaustPos",new U);L(this,"halfLength");this.spec=t,this.halfLength=t.length/2,this.root.add(this.body),this.root.rotation.order="YXZ";const n=t.width,s=W=>(this.geoms.push(W),W),r=W=>(this.mats.push(W),W);this.paint=r(new zu({color:t.paint,metalness:.3,roughness:.36,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.2})),this.tail=r(new ve({color:394244,emissive:11798809,emissiveIntensity:2.2,roughness:.3}));const o=r(new ve({color:328451,emissive:new ft(t.accent),emissiveIntensity:2.2,roughness:.3}));this.underMat=r(new ve({color:197379,emissive:new ft(t.accent),emissiveIntensity:.9}));const a=(W,z,it=this.body,ht=!0)=>{const ut=new Ht(W,z);return ut.castShadow=ht,it.add(ut),ut},l=(W,z,it)=>s(new fe(W,z,it)),c=.07,h=s(uh(Vv(t),n-c*2-.04,c));if(dh(h,.45,.95,.8),a(h,this.paint),t.flare>0)for(const W of[-1,1])for(const z of[-t.wheelbase/2,t.wheelbase/2])a(l(t.flare+.06,.12,t.wheelR*2.5),this.paint).position.set(W*(n/2+t.flare/2-.02),t.wheelR*2+.06,-z);const u=n*t.canopyWidth,d=s(uh(t.canopy.concat([[t.canopy[t.canopy.length-1][0]-.1,t.canopy[0][1]-.04]]),u-.24,.12));dh(d,.8,1.28,.72),a(d,e.glass);const f=n/2-.005,g=[-t.canopy[t.canopy.length-1][0]+.05,-t.canopy[0][0]-.25];for(const W of[-1,1]){for(const ht of g)a(l(.006,.36,.012),e.seam,this.body,!1).position.set(W*f,.56,ht);a(l(.008,.012,t.wheelbase-t.wheelR*2.4),e.seam,this.body,!1).position.set(W*f,.36,0),a(l(.05,.07,t.wheelbase-t.wheelR*2.3),e.trim).position.set(W*(n/2-.02),.22,0)}const _=a(l(n*.7,.008,.01),e.seam,this.body,!1),m=t.top[t.top.length-2];_.position.set(0,m[1]+.035,-m[0]+.15),_.rotation.x=-.15;const p=t.top[t.top.length-1][0],E=t.top[0][0];a(l(n*.94,.04,.3),e.trim).position.set(0,.17,-p-.02),a(l(n*.8,.16,.3),e.trim).position.set(0,.26,-E+.12);for(let W=-2;W<=2;W++)a(l(.02,.14,.32),e.trim).position.set(W*.22,.24,-E+.14);a(l(n*.78,.035,.04),o,this.body,!1).position.set(0,t.top[t.top.length-1][1]+.03,-p-.05);for(const W of[-1,1])a(l(.34,.06,.06),e.headlight,this.body,!1).position.set(W*(n/2-.3),t.top[t.top.length-1][1]-.04,-p-.04);if(a(l(n*.86,.3,.03),e.trim,this.body,!1).position.set(0,t.top[0][1]+.2,-E+.16),a(l(n*.84,.05,.04),this.tail,this.body,!1).position.set(0,t.top[0][1]+.3,-E+.19),a(l(n*.75,.02,t.wheelbase*.9),this.underMat,this.body,!1).position.set(0,.17,0),t.wing!=="none"){const W=t.wing==="tall"?.42:.14,z=a(l(n*.92,.04,.34),this.paint);z.position.set(0,t.top[1][1]+W+.04,-E-.22),z.rotation.x=.12;for(const it of[-1,1])a(l(.03,W+.04,.12),e.trim).position.set(it*n*.32,t.top[1][1]+W/2,-E-.2)}this.exhaustMat=r(new Cu({map:e.glow,color:new ft("#fbfaf8"),transparent:!0,blending:Sn,depthWrite:!1,opacity:0}));const S=s(new ke(.07,.08,.16,14,1,!0));S.rotateX(Math.PI/2);for(const W of[-.38,.38]){a(S,e.disc,this.body,!1).position.set(W,.32,-E+.2);const it=new H_(this.exhaustMat);it.position.set(W,.32,-E+.36),it.renderOrder=5,this.body.add(it),this.exhaust.push(it)}this.exhaustPos.set(0,.32,-E+.4);const M=s(Wv(t.wheelR,.3)),P=s(new ke(t.wheelR*.68,t.wheelR*.68,.02,24));P.rotateZ(Math.PI/2);const F=l(.02,t.wheelR*1.25,.06),N=s(new ke(t.wheelR*.58,t.wheelR*.58,.03,24));N.rotateZ(Math.PI/2);const O=r(new ve({color:new ft(t.accent).multiplyScalar(.5),roughness:.4,metalness:.3})),Y=l(.07,.16,.12);for(const W of[1,-1])for(const z of[-1,1]){const it=new Qe;it.position.set(z*t.track/2,t.wheelR,-W*t.wheelbase/2),this.root.add(it);const ht=new Qe;it.add(ht);const ut=new Ht(M,e.rubber);ut.castShadow=!0,ht.add(ut);const mt=new Ht(P,e.rim);mt.position.x=z*.1,ht.add(mt);for(let q=0;q<5;q++){const st=new Ht(F,e.rim);st.position.x=z*.125,st.rotation.x=q/5*Math.PI,ht.add(st)}const Et=new Ht(N,e.disc);Et.position.x=-z*.02,ht.add(Et);const R=new Ht(Y,O);R.position.set(z*.04,t.wheelR*.4,W*.08),it.add(R),this.wheels.push({pivot:it,spin:ht,front:W===1})}const B=new Ht(s(new Je(n*1.5,t.length*1.25)),e.shadow);B.rotation.x=-Math.PI/2,B.position.y=.02,B.renderOrder=1,this.root.add(B)}animate(t,e,n,s,r){this.spinA-=t/this.spec.wheelR;for(const a of this.wheels)a.spin.rotation.x=this.spinA,a.pivot.rotation.y=a.front?-e*.38:0;this.tail.emissiveIntensity=n?9:2.2;const o=.85+.15*Math.sin(r*70);this.exhaustMat.opacity=Math.min(1,s*1.2)*o;for(const a of this.exhaust){const l=.25+s*.6*o;a.scale.set(l,l,l)}}dispose(){for(const t of this.geoms)t.dispose();for(const t of this.mats)t.dispose();this.root.removeFromParent()}}class fh{constructor(t,e,n,s,r,o,a){L(this,"points");L(this,"pos");L(this,"col");L(this,"vel");L(this,"life");L(this,"max");L(this,"base");L(this,"next",0);L(this,"live",0);this.size=t,this.gravity=r,this.drag=o,this.grow=a,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.base=new Float32Array(t*4);const l=new ye;l.setAttribute("position",new Fe(this.pos,3).setUsage(ka)),l.setAttribute("color",new Fe(this.col,4).setUsage(ka));const c=new ml({size:n,map:e,vertexColors:!0,transparent:!0,depthWrite:!1,sizeAttenuation:!0,blending:s?Sn:bi});this.points=new Iu(l,c),this.points.frustumCulled=!1,this.points.renderOrder=6}spawn(t,e,n,s,r,o,a,l,c,h,u){const d=this.next;this.next=(this.next+1)%this.size,this.pos[d*3]=t,this.pos[d*3+1]=e,this.pos[d*3+2]=n,this.vel[d*3]=s,this.vel[d*3+1]=r,this.vel[d*3+2]=o,this.life[d]=a,this.max[d]=a,this.base[d*4]=l,this.base[d*4+1]=c,this.base[d*4+2]=h,this.base[d*4+3]=u,this.live=this.size}update(t){if(!this.live)return;let e=0;const n=Math.exp(-this.drag*t);for(let r=0;r<this.size;r++){if(this.life[r]<=0){this.col[r*4+3]=0;continue}e++,this.life[r]-=t;const o=Math.max(0,this.life[r]/this.max[r]);this.vel[r*3]*=n,this.vel[r*3+1]=this.vel[r*3+1]*n-this.gravity*t,this.vel[r*3+2]*=n,this.pos[r*3]+=this.vel[r*3]*t,this.pos[r*3+1]+=this.vel[r*3+1]*t,this.pos[r*3+2]+=this.vel[r*3+2]*t,this.col[r*4]=this.base[r*4],this.col[r*4+1]=this.base[r*4+1],this.col[r*4+2]=this.base[r*4+2],this.col[r*4+3]=this.base[r*4+3]*(this.grow>0?o*(1-o)*4:o)}e||(this.live=0);const s=this.points.geometry;s.attributes.position.needsUpdate=!0,s.attributes.color.needsUpdate=!0}clear(){this.life.fill(0),this.col.fill(0),this.points.geometry.attributes.color.needsUpdate=!0,this.live=0}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.points.removeFromParent()}}class qv{constructor(t,e){L(this,"group",new Qe);L(this,"sparks");L(this,"mist");L(this,"streaks");L(this,"sp");L(this,"streakState",[]);L(this,"streakMat");this.sparks=new fh(220,t,.22,!0,9.8,1.2,0),this.mist=new fh(260,e,1.25,!1,-.4,1.6,1),this.group.add(this.sparks.points,this.mist.points);const n=70;this.sp=new Float32Array(n*6);const s=new ye;s.setAttribute("position",new Fe(this.sp,3).setUsage(ka)),this.streakMat=new Lu({color:16447991,transparent:!0,opacity:0,blending:Sn,depthWrite:!1,fog:!1}),this.streaks=new X_(s,this.streakMat),this.streaks.frustumCulled=!1,this.streaks.renderOrder=8;for(let r=0;r<n;r++)this.streakState.push(this.newStreak(!0))}newStreak(t){return{x:(Math.random()<.5?-1:1)*(3.2+Math.random()*5),y:-1.6+Math.random()*3.6,z:t?-Math.random()*60:-60-Math.random()*10,len:1.2+Math.random()*2.4}}updateStreaks(t,e,n,s){if(this.streakMat.opacity=Math.min(.2,n*.18),this.streakMat.color.setRGB(.95,.93-s*.45,.9-s*.43),this.streaks.visible=n>.02,!this.streaks.visible)return;const r=e*(1.6+s);for(let o=0;o<this.streakState.length;o++){const a=this.streakState[o];a.z+=r*t,a.z>2&&(this.streakState[o]=this.newStreak(!1));const l=this.streakState[o],c=l.len*(.3+n*.9)*(1+s*.6);this.sp[o*6]=l.x,this.sp[o*6+1]=l.y,this.sp[o*6+2]=l.z,this.sp[o*6+3]=l.x,this.sp[o*6+4]=l.y,this.sp[o*6+5]=l.z-c}this.streaks.geometry.attributes.position.needsUpdate=!0}update(t){this.sparks.update(t),this.mist.update(t)}clear(){this.sparks.clear(),this.mist.clear()}dispose(){this.sparks.dispose(),this.mist.dispose(),this.streaks.geometry.dispose(),this.streakMat.dispose(),this.streaks.removeFromParent(),this.group.removeFromParent()}}const Re=1/150,_e=7.5,ph=.006,$v=.022,ze=260,$a=520,Vu=()=>({x:0,y:0,z:0,head:0,bank:0,pitch:0}),Hs=class Hs{constructor(t){L(this,"n");L(this,"rows");L(this,"px");L(this,"py");L(this,"pz");L(this,"head");L(this,"bank");L(this,"curve");L(this,"grid",new Map);this.track=t;const e=t.segs,n=e.length;this.n=n,this.rows=ze+n+$a+1;const s=this.rows;this.px=new Float32Array(s),this.py=new Float32Array(s),this.pz=new Float32Array(s),this.head=new Float32Array(s),this.bank=new Float32Array(s),this.curve=new Float32Array(s);const r=a=>e[(a%n+n)%n],o=rt.SEG_LEN*Re;for(let a=ze;a<s;a++){const l=a-ze,c=r(l);if(this.curve[a]=c.curve,this.py[a]=c.y1*Re,a>ze){const h=this.head[a-1],u=h+r(l-1).curve*ph,d=(h+u)/2;this.head[a]=u,this.px[a]=this.px[a-1]+Math.sin(d)*o,this.pz[a]=this.pz[a-1]-Math.cos(d)*o}}for(let a=ze-1;a>=0;a--){const l=a-ze,c=r(l);this.curve[a]=c.curve,this.py[a]=c.y1*Re;const h=this.head[a+1],u=h-c.curve*ph,d=(u+h)/2;this.head[a]=u,this.px[a]=this.px[a+1]-Math.sin(d)*o,this.pz[a]=this.pz[a+1]+Math.cos(d)*o}for(let a=0;a<s;a++){let l=0,c=0;for(let h=-6;h<=6;h++){const u=a+h;u<0||u>=s||(l+=this.curve[u],c++)}this.bank[a]=l/c*$v}for(let a=0;a<s;a+=2)this.addGrid(a)}key(t,e){return(t+4096)*8192+(e+4096)}addGrid(t){const e=Hs.CELL,n=this.key(Math.floor(this.px[t]/e),Math.floor(this.pz[t]/e));let s=this.grid.get(n);s||this.grid.set(n,s=[]),s.push(t)}nearRoad(t,e,n,s=-1,r=-1){const o=Hs.CELL,a=Math.ceil(n/o),l=Math.floor(t/o),c=Math.floor(e/o),h=n*n;for(let u=-a;u<=a;u++)for(let d=-a;d<=a;d++){const f=this.grid.get(this.key(l+u,c+d));if(f)for(const g of f){if(g>=s&&g<=r)continue;const _=this.px[g]-t,m=this.pz[g]-e;if(_*_+m*m<h)return!0}}return!1}get length(){return this.n*rt.SEG_LEN}get minS(){return-ze*rt.SEG_LEN}get maxS(){return(this.n+$a)*rt.SEG_LEN}sample(t,e){const n=t/rt.SEG_LEN+ze;let s=Math.floor(n);s<0&&(s=0),s>this.rows-2&&(s=this.rows-2);const r=Math.min(1,Math.max(0,n-s)),o=s,a=s+1;return e.x=this.px[o]+(this.px[a]-this.px[o])*r,e.y=this.py[o]+(this.py[a]-this.py[o])*r,e.z=this.pz[o]+(this.pz[a]-this.pz[o])*r,e.head=this.head[o]+(this.head[a]-this.head[o])*r,e.bank=this.bank[o]+(this.bank[a]-this.bank[o])*r,e.pitch=Math.atan2(this.py[a]-this.py[o],rt.SEG_LEN*Re),e}point(t,e,n,s,r){this.sample(t,s);const o=Math.cos(s.head),a=Math.sin(s.head),l=Math.cos(s.bank),c=Math.sin(s.bank),h=e*_e,u=h*l+n*c,d=-h*c+n*l;r.x=s.x+o*u,r.y=s.y+d,r.z=s.z+a*u}static local(t,e,n){return n+(t-e)}};L(Hs,"CELL",40);let Ya=Hs;function mh(i){let t=0,e=0;for(const n of i.segs)n.y2>n.y1&&(t+=(n.y2-n.y1)*Re),e=Math.max(e,Math.abs(n.curve));return{lengthKm:i.length*Re/1e3,climbM:t,sharpest:e}}const Yv=Ys("mystical-western-overdrive");function zn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ge(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("2D canvas unavailable for texture generation");return[e,n]}function Ve(i,t,e=!1){const n=new q_(i);return n.colorSpace=t?qe:Fn,e&&(n.wrapS=n.wrapT=Ti),n.needsUpdate=!0,n}function zs(i,t,e,n){const s=Math.ceil(i/e),r=Math.ceil(t/e),o=new Float32Array(s*r).map(()=>n()),a=new Float32Array(i*t),l=c=>c*c*(3-2*c);for(let c=0;c<t;c++){const h=c/e,u=Math.floor(h),d=l(h-u);for(let f=0;f<i;f++){const g=f/e,_=Math.floor(g),m=l(g-_),p=o[u%r*s+_%s],E=o[u%r*s+(_+1)%s],v=o[(u+1)%r*s+_%s],x=o[(u+1)%r*s+(_+1)%s];a[c*i+f]=(p+(E-p)*m)*(1-d)+(v+(x-v)*m)*d}}return a}function gh(i,t,e){const r=zn(i),o=zs(512,1024,4,r),a=zs(512,1024,32,r),l=zs(512,1024,128,r),[c,h]=Ge(512,1024),[u,d]=Ge(512,1024),f=h.createImageData(512,1024),g=d.createImageData(512,1024),_=new Float32Array(512*1024),m=[-.75,-.25,.25,.75];for(let C=0;C<1024;C++)for(let I=0;I<512;I++){const S=C*512+I,M=I/512*2-1;let P=0;for(const it of m){const ht=Math.abs(M-it);P=Math.max(P,Math.max(0,1-Math.abs(ht-.07)/.05))}const F=o[S]>.82?.1:o[S]<.12?-.06:0;let N=.105+(a[S]-.5)*.04+F-P*.02+(l[S]-.5)*.03;N=Math.max(.02,N);const O=Math.max(0,(l[S]*.7+a[S]*.3-.56)*6),Y=Math.min(1,O)*.3,B=Math.round(N*255*(1-Y*.35));f.data[S*4]=B+4,f.data[S*4+1]=B+1,f.data[S*4+2]=B,f.data[S*4+3]=255;const W=.62-P*.17-Y*.42+(o[S]-.5)*.12,z=Math.round(Math.max(.06,Math.min(1,W))*255);g.data[S*4]=z,g.data[S*4+1]=z,g.data[S*4+2]=z,g.data[S*4+3]=255,_[S]=o[S]*.6+a[S]*.4-Y*.5}h.putImageData(f,0,0),d.putImageData(g,0,0);for(let C=0;C<7;C++){let I=r()*512,S=r()*1024;h.strokeStyle="rgba(6, 3, 4,0.85)",d.strokeStyle="rgba(20, 6, 7,1)",h.lineWidth=d.lineWidth=1.5+r()*2,h.beginPath(),d.beginPath(),h.moveTo(I,S),d.moveTo(I,S);for(let M=0;M<14;M++)I+=(r()-.5)*40,S+=10+r()*30,h.lineTo(I,S),d.lineTo(I,S);h.stroke(),d.stroke()}const p=(C,I,S,M)=>{h.fillStyle=e?"#ffffff":"rgba(243, 240, 235,0.92)",h.fillRect(C,I,S,M),d.fillStyle="#dac5c2",d.fillRect(C,I,S,M);for(let P=0;P<S*M/30;P++)h.fillStyle="rgba(16, 5, 6,0.5)",h.fillRect(C+r()*S,I+r()*M,1+r()*2,1+r()*2)},E=C=>(C+1)/2*512,v=e?9:6;for(const C of[-.5,0,.5])if(!(t&&C===0))for(const I of[0,1024/2])p(E(C)-v/2,I+20,v,1024/4);for(const C of[-.955,.955])p(E(C)-v/2-1,0,v+2,1024);const[x,D]=Ge(512,1024),T=D.createImageData(512,1024);for(let C=0;C<1024;C++)for(let I=0;I<512;I++){const S=C*512+I,M=_[C*512+(I+1)%512]-_[C*512+(I-1+512)%512],P=_[(C+1)%1024*512+I]-_[(C-1+1024)%1024*512+I],F=2.2;let N=-M*F,O=-P*F;const Y=1,B=Math.hypot(N,O,Y);N/=B,O/=B,T.data[S*4]=Math.round((N*.5+.5)*255),T.data[S*4+1]=Math.round((O*.5+.5)*255),T.data[S*4+2]=Math.round(Y/B*.5*255+127),T.data[S*4+3]=255}return D.putImageData(T,0,0),{map:Ve(c,!0,!0),rough:Ve(u,!1,!0),normal:Ve(x,!1,!0)}}function _h(i){const n=zn(i),s=zs(256,256,8,n),r=zs(256,256,64,n),[o,a]=Ge(256,256),[l,c]=Ge(256,256),h=a.createImageData(256,256),u=c.createImageData(256,256);for(let d=0;d<256*256;d++){const f=Math.floor(d/256),g=Math.max(0,r[d]-.5)*.25*(f/256),_=.3+(s[d]-.5)*.08+(r[d]-.5)*.1-g,m=Math.round(Math.max(0,_)*255);h.data[d*4]=m+4,h.data[d*4+1]=m+1,h.data[d*4+2]=m,h.data[d*4+3]=255;const p=Math.round((.78+(s[d]-.5)*.2)*255);u.data[d*4]=u.data[d*4+1]=u.data[d*4+2]=p,u.data[d*4+3]=255}return a.putImageData(h,0,0),c.putImageData(u,0,0),a.fillStyle="rgba(3, 3, 3,0.5)",a.fillRect(0,0,2,256),{map:Ve(o,!0,!0),rough:Ve(l,!1,!0)}}function Kv(i,t){const n=zn(i*7+3),[s,r]=Ge(128,128),o=r.createImageData(128,128),a=t.signs.map(h=>new ft(h)),l=[new ft(k.blush),new ft(k.bone),new ft(k.tan)];for(let h=0;h<128;h++){const u=n()<.18?-.3:n()<.12?.3:0;for(let d=0;d<128;d++){const f=(h*128+d)*4,g=n()<.22+u,_=n(),m=_<.03?a[Math.floor(n()*a.length)]:l[_<.55?0:_<.8?1:2];o.data[f]=Math.round(m.r*255),o.data[f+1]=Math.round(m.g*255),o.data[f+2]=Math.round(m.b*255),o.data[f+3]=Math.round(g?(.3+n()*.5)*255:n()*10)}}r.putImageData(o,0,0);const c=Ve(s,!0,!0);return c.magFilter=He,c.minFilter=He,c.generateMipmaps=!1,c}function jv(i,t,e){const r=zn(i+(e?91:17)),[o,a]=Ge(2048,256),l=new ft(t.skyline),h=`#${(e?l.clone().lerp(new ft(t.fog),.5):l.clone().multiplyScalar(.7)).getHexString()}`;if(e)Wh(a,0,2048,256,{seed:i*3+1,height:256*.62,fill:h,strata:k.ember,plateaus:5,strataAlpha:.22}),a.fillStyle=h,a.fillRect(0,256*.78,2048,256*.22);else{let d=0,f=Math.floor(2048*(.3+r()*.4));for(;d<2048;){const g=26+r()*60,_=256*(.12+r()*.22);a.fillStyle=h,a.fillRect(d,256-_,g,_),r()<.5&&a.fillRect(d+g*.2,256-_-6,g*.6,6);for(let p=0;p<3;p++)r()<.4&&a.fillRect(d+4+r()*(g-8),256-_+4,3,2);const m=Math.floor(g/9);for(let p=0;p<m;p++)r()>.28||(a.fillStyle=r()<.75?"rgba(238, 185, 185, 0.62)":"rgba(241, 237, 231, 0.55)",a.fillRect(d+4+p*9,256-_*(.4+r()*.3),3,4));d<=f&&f<d+g+6?(qh(a,d+g/2,256-_,34,{fill:h,slit:k.rose,telescopeAngle:-.8}),f=-1):r()<.06&&(a.fillStyle=h,a.fillRect(d+g/2-12,256-_-40,24,16),a.fillRect(d+g/2-10,256-_-24,2,24),a.fillRect(d+g/2+8,256-_-24,2,24)),d+=g+(r()<.25?r()*30:0)}}const u=Ve(o,!0);return u.wrapS=Ti,u}const vh=["motel","diner","depot","oasis","assay","livery","saloon","star","comet","orbit","mesa","fuel"];function Zv(i,t){const s=zn(i),[r,o]=Ge(512,256);o.fillStyle=k.umber,o.fillRect(0,0,512,256),Fd(o,0,0,512,256,{seed:i,density:2.2,colors:[k.tan,k.ember],alpha:.12}),Xh(o,8,8,496,240,{color:t,stitch:k.tan,radius:14,inset:10,corner:8,stitchAlpha:.55});const a=Yv(`world.signWords.${vh[Math.floor(s()*vh.length)]}`);o.fillStyle=t,o.textAlign="center",o.textBaseline="middle",o.font=`${256*.36}px ${Ei($h)}`,o.fillText(a,512/2,256*.45,448),o.fillStyle=k.tan,o.font=`600 ${256*.1}px ${Ei(Gs)}`;const l=Zr("mystical-western-overdrive:world.signLines")??[];return o.fillText(l[Math.floor(s()*5)]??"",512/2,256*.76,448),Ve(r,!0)}function Jv(){const[i,t]=Ge(128,128);t.fillStyle="#060304",t.fillRect(0,0,128,128),t.fillStyle="#c40618";for(let e=-128;e<256;e+=32)t.beginPath(),t.moveTo(e,128),t.lineTo(e+16,128),t.lineTo(e+16+128,0),t.lineTo(e+128,0),t.closePath(),t.fill();return Ve(i,!0,!0)}function Qv(){const[i,t]=Ge(256,128);t.clearRect(0,0,256,128),t.strokeStyle="#ffffff",t.lineWidth=12,t.lineJoin="miter";for(const e of[70,128,186])t.beginPath(),t.moveTo(e-30,100),t.lineTo(e,40),t.lineTo(e+30,100),t.stroke();return Ve(i,!0)}function tx(){const[i,t]=Ge(256,32);for(let e=0;e<16;e++)for(let n=0;n<2;n++)t.fillStyle=(e+n)%2?"#080404":"#fbfaf9",t.fillRect(e*16,n*16,16,16);return Ve(i,!0)}function Ds(i,t){const[e,n]=Ge(1024,96);return n.fillStyle=k.umber,n.fillRect(0,0,1024,96),n.fillStyle=t,n.fillRect(0,0,1024,6),n.fillRect(0,90,1024,6),n.strokeStyle=k.tan,n.globalAlpha=.5,n.setLineDash([6,7]),n.lineWidth=2,n.strokeRect(10,12,1004,72),n.setLineDash([]),n.globalAlpha=1,n.fillStyle=k.bone,n.font=`600 58px ${Ei(Gs)}`,n.textAlign="center",n.textBaseline="middle",n.fillText(i,512,50,980),Ve(e,!0)}function ex(){const[i,t]=Ge(128,128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,0.55)"),e.addColorStop(.5,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ve(i,!0)}function nx(){const[i,t]=Ge(64,256);for(let e=0;e<256;e++){const n=e/255,s=Math.pow(1-n,1.6)*Math.min(1,n*12),r=t.createLinearGradient(0,0,64,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,`rgba(255,255,255,${s})`),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,e,64,1)}return Ve(i,!0)}function ix(){const[i,t]=Ge(64,64),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,0.8)"),e.addColorStop(.6,"rgba(255,255,255,0.25)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ve(i,!0)}function sx(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ye;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=xh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const g=xh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function xh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Fe(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ns=Ys("mystical-western-overdrive"),Jt={KERB_IN:1,KERB_OUT:1.07,BARRIER:1.47,BARRIER_BACK:1.52,POLE:1.6,TUNNEL:1.62};class nn{constructor(){L(this,"pos",[]);L(this,"uv",[]);L(this,"idx",[])}get empty(){return this.idx.length===0}build(){const t=new ye;return t.setAttribute("position",new le(this.pos,3)),t.setAttribute("uv",new le(this.uv,2)),t.setIndex(this.idx),t.computeVertexNormals(),t.computeBoundingSphere(),t}}const Xo=i=>i.map(([t,e])=>[-t,e]).reverse(),Mh={halogen:[k.bone,k.blush,k.bone,k.tan],violet:[k.blush,k.rose,k.bone,k.blush],meridian:[k.rose,k.blush,k.bone,k.rose]},yh={halogen:[7,34],violet:[6,26],meridian:[22,120]};class rx{constructor(t,e,n,s){L(this,"group",new Qe);L(this,"lamps",[]);L(this,"disposables",[]);L(this,"pose",Vu());L(this,"pt",{x:0,y:0,z:0});L(this,"segs");L(this,"n");L(this,"tunnelRow");L(this,"spineField");L(this,"spineLine");L(this,"gateFrame");L(this,"curtainOpen");L(this,"curtainSealed");L(this,"bannerOpen");L(this,"bannerSealed");L(this,"beacon");L(this,"threshold",-1);L(this,"open",!0);L(this,"labels",[]);L(this,"skyline",new Qe);this.path=t,this.def=e,this.opts=n,this.shared=s,this.segs=t.track.segs,this.n=this.segs.length,this.tunnelRow=new Uint8Array(t.rows);for(const h of e.tunnels??[]){const u=Math.floor(h.at*this.n);for(const d of this.rowsFor(u))for(let f=d;f<=d+h.len&&f<t.rows;f++)this.tunnelRow[f]=1}const r=h=>(this.disposables.push(h),h),o=e.palette,a=new ft(o.accentA);this.spineField=r(new ee({color:a.clone().multiplyScalar(.5),transparent:!0,opacity:.22,blending:Sn,depthWrite:!1})),this.spineLine=r(new ee({color:a.clone().multiplyScalar(3)})),this.gateFrame=r(new ee({color:a.clone().multiplyScalar(4)}));const l=r(Qv());l.wrapT=Ti,l.repeat.set(1,2),this.curtainOpen=r(new ee({map:l,color:new ft(k.rose).multiplyScalar(1.1),transparent:!0,opacity:.55,blending:Sn,depthWrite:!1,side:on}));const c=r(Jv());c.repeat.set(2,2),this.curtainSealed=r(new ee({map:c,color:new ft(1.6,1.6,1.6),transparent:!0,opacity:.82,depthWrite:!1,side:on})),this.bannerOpen=r(this.label(()=>Ds(Ns("world.spineOpen"),k.rose),{color:new ft(1.15,1.15,1.15)})),this.bannerSealed=r(new ee({color:new ft(1.15,1.15,1.15)})),this.beacon=r(new ee({color:new ft(5,.2,.2)})),this.setThreshold(n.threshold),this.buildRibbons(r),this.buildGates(r),this.buildStreetLights(r),this.buildOverpasses(r),this.buildCity(r),this.buildSkyline(r),this.lamps.sort((h,u)=>h.s-u.s)}seg(t){const e=t-ze;return this.segs[(e%this.n+this.n)%this.n]}rowS(t){return(t-ze)*rt.SEG_LEN}rowsFor(t){const e=[];for(let n=ze+t-this.n*2;n<this.path.rows;n+=this.n)n>=0&&e.push(n);return e}at(t,e,n){return this.path.point(this.rowS(t),e,n,this.pose,this.pt),new U(this.pt.x,this.pt.y,this.pt.z)}orient(t,e,n=!1){this.path.sample(this.rowS(e),this.pose),t.rotation.order="YXZ",t.rotation.set(n?0:this.pose.pitch,-this.pose.head,n?0:-this.pose.bank)}ribbon(t,e,n,s,r,o,a){const l=t.pos.length/3,c=r.length,h=[0];for(let d=1;d<c;d++){const f=(r[d][0]-r[d-1][0])*_e,g=r[d][1]-r[d-1][1];h.push(h[d-1]+Math.hypot(f,g))}let u=0;for(let d=e;;d+=s){const f=Math.min(d,n);for(let g=0;g<c;g++){this.path.point(this.rowS(f),r[g][0],r[g][1],this.pose,this.pt),t.pos.push(this.pt.x,this.pt.y,this.pt.z);const _=o==="lat"?(r[g][0]+1)/2:h[g]/o;t.uv.push(_,(f-ze)*rt.SEG_LEN*Re/a)}if(u++,f>=n)break}for(let d=0;d<u-1;d++)for(let f=0;f<c-1;f++){const g=l+d*c+f,_=g+1,m=g+c,p=m+1;t.idx.push(g,_,m,_,p,m)}}buildRibbons(t){const e=this.opts.highContrast,n=this.shared.anisotropy,s=gh(this.def.seed,!1,e),r=gh(this.def.seed,!0,e);for(const mt of[s,r])for(const Et of[mt.map,mt.rough,mt.normal])Et.anisotropy=n,t(Et);const o=t(new ve({map:s.map,roughnessMap:s.rough,normalMap:s.normal,normalScale:new ct(.28,.28),roughness:1,metalness:0,envMapIntensity:.7})),a=t(new ve({map:r.map,roughnessMap:r.rough,normalMap:r.normal,normalScale:new ct(.28,.28),roughness:1,metalness:0,envMapIntensity:.7})),l=_h(this.def.seed+5);l.map.anisotropy=n,t(l.map),t(l.rough);const c=t(new ve({map:l.map,roughnessMap:l.rough,color:new ft(k.tan),roughness:1,envMapIntensity:.4})),h=t(new ve({map:l.map,roughnessMap:l.rough,color:11969441,roughness:.9,side:on,envMapIntensity:.3})),u=t(new ve({map:l.map,color:new ft(Bn(k.umber,k.saddle,.3)),roughness:.95,envMapIntensity:.25})),d=t(new ve({color:9800071,roughness:.7,metalness:0})),f=t(new ve({color:13612724,roughness:.32,metalness:.95,envMapIntensity:1.2})),g=new ft(e?"#ffffff":this.def.palette.edge),_=t(new ee({color:g.clone().multiplyScalar(e?1.5:1.3)})),m=t(new ee({color:new ft(this.def.palette.accentB).multiplyScalar(1.6)})),p=[[Jt.KERB_IN,0],[Jt.KERB_IN,.1],[Jt.KERB_OUT,.12]],E=[[Jt.KERB_OUT,.12],[Jt.BARRIER,.06]],v=[[Jt.BARRIER,0],[Jt.BARRIER,.2],[Jt.BARRIER+.02,.5],[Jt.BARRIER+.026,.92],[Jt.BARRIER_BACK,.92],[Jt.BARRIER_BACK,0]],x=[[Jt.BARRIER-.001,.12],[Jt.BARRIER-.001,.17]],D=[[Jt.BARRIER+.03,1],[Jt.BARRIER+.03,1.3],[Jt.BARRIER+.045,1.3],[Jt.BARRIER+.045,1]],T=[[Jt.BARRIER_BACK,.18],[3.2,.2],[6,-.2],[16,-1.2]],C=[[Jt.TUNNEL,0],[Jt.TUNNEL,7.2]],I=[[Jt.TUNNEL,7.2],[-1.62,7.2]],S=[[Jt.TUNNEL-.002,1],[Jt.TUNNEL-.002,1.12]],M=[[.245,.035],[.275,.035]],P=[[.24,0],[.24,.03],[.28,.03],[.28,0]],F=this.path.rows,N=120,O=2,Y=(mt,Et,R)=>{const q=[];let st=-1;for(let K=mt;K<=Et;K++){const pt=R(K);if(pt&&st<0&&(st=K),(!pt||K===Et)&&st>=0){const Mt=K;Mt>st&&q.push([st,Mt]),st=-1}}return q};for(let mt=0;mt<F-1;mt+=N){const Et=Math.min(F-1,mt+N),R=new nn,q=new nn,st=new nn,K=new nn,pt=new nn,Mt=new nn,Ft=new nn,Dt=new nn,X=new nn,Q=new nn,A=new nn,dt=new nn,tt=at=>this.seg(at).spine;for(const[at,St]of Y(mt,Et,gt=>!tt(gt)))this.ribbon(R,at,St,O,[[-1,0],[1,0]],"lat",16);for(const[at,St]of Y(mt,Et,tt)){this.ribbon(q,at,St,O,[[-1,0],[1,0]],"lat",16),this.ribbon(Q,at,St,O,[[-.24,.015],[.24,.015]],"lat",4);for(const gt of[M,Xo(M)])this.ribbon(A,at,St,O,gt,1,4);for(const gt of[P,Xo(P)])this.ribbon(dt,at,St,O,gt,1,4)}for(const at of[1,-1]){const St=gt=>at>0?gt:Xo(gt);this.ribbon(Mt,mt,Et,O,St(p),1,4),this.ribbon(pt,mt,Et,O,St(E),4,8),this.ribbon(st,mt,Et,O,St(v),1.5,3),this.ribbon(Dt,mt,Et,O,St(x),1,4),this.ribbon(pt,mt,Et,O,St(T),12,12);for(const[gt,w]of Y(mt,Et,y=>!this.tunnelRow[y]))this.ribbon(Ft,gt,w,O,St(D),1,4);for(const[gt,w]of Y(mt,Et,y=>!!this.tunnelRow[y]))this.ribbon(K,gt,w,O,St(C),4,4),this.ribbon(X,gt,w,O,St(S),1,4)}for(const[at,St]of Y(mt,Et,gt=>!!this.tunnelRow[gt]))this.ribbon(K,at,St,O,I,4,4);const _t=(at,St,gt=!0,w=0)=>{if(at.empty)return;const y=new Ht(t(at.build()),St);y.receiveShadow=gt,y.renderOrder=w,this.group.add(y)};_t(R,o),_t(q,a),_t(st,c),_t(K,h),_t(pt,u),_t(Mt,d),_t(Ft,f,!1),_t(Dt,_,!1),_t(X,m,!1),_t(Q,this.spineField,!1,2),_t(A,this.spineLine,!1),_t(dt,this.spineLine,!1)}const B=t(new fe(.12,1.3,.12)),W=[],z=[],it=new pe,ht=new ft("#faf9f7");for(let mt=0;mt<F;mt+=2){if(this.tunnelRow[mt]){if(mt%6===0){for(const Et of[-.55,.55])it.position.copy(this.at(mt,Et,7.1)),this.orient(it,mt,!0),it.scale.set(1,1,1),it.updateMatrix(),z.push(it.matrix.clone());if(mt%18===0){const Et=this.at(mt,0,6.6);this.lamps.push({s:this.rowS(mt),x:Et.x,y:Et.y,z:Et.z,color:ht,power:.6})}}continue}if(mt%2===0)for(const Et of[-1,1])it.position.copy(this.at(mt,Et*(Jt.BARRIER+.06),.65)),this.orient(it,mt,!0),it.updateMatrix(),W.push(it.matrix.clone())}const ut=new Ae(B,f,W.length);if(W.forEach((mt,Et)=>ut.setMatrixAt(Et,mt)),ut.frustumCulled=!1,this.group.add(ut),z.length){const mt=t(new fe(.5,.08,2.6)),Et=t(new ee({color:ht.clone().multiplyScalar(5)})),R=new Ae(mt,Et,z.length);z.forEach((q,st)=>R.setMatrixAt(st,q)),R.frustumCulled=!1,this.group.add(R);for(const q of this.def.tunnels??[])for(const st of this.rowsFor(Math.floor(q.at*this.n))){const K=new xl;K.moveTo(-22,-2),K.lineTo(22,-2),K.lineTo(22,16),K.lineTo(-22,16),K.closePath();const pt=new Wa,Mt=Jt.TUNNEL*_e;pt.moveTo(-Mt,0),pt.lineTo(-Mt,7.2),pt.lineTo(Mt,7.2),pt.lineTo(Mt,0),pt.closePath(),K.holes.push(pt);const Ft=t(new io(K,{depth:1.2,bevelEnabled:!1})),Dt=new Ht(Ft,c);Dt.position.copy(this.at(st,0,0)),this.orient(Dt,st,!0),this.group.add(Dt);const X=new Ht(t(new fe(Mt*2+1,.25,.1)),m);X.position.copy(this.at(st,0,7.6)),this.orient(X,st,!0),X.translateZ(.7),this.group.add(X)}}}gantry(t,e,n,s,r){const o=new Qe;o.position.copy(this.at(e,0,0)),this.orient(o,e,!0);const a=Jt.POLE*_e*2,l=t(new fe(.5,n,.5));for(const u of[-1,1]){const d=new Ht(l,r);d.position.set(u*a/2,n/2,0),d.castShadow=!1,o.add(d)}const c=new Ht(t(new fe(a+.5,.9,.7)),r);c.position.set(0,n,0),o.add(c);const h=new Ht(t(new fe(a,.06,.08)),s);return h.position.set(0,n-.47,.3),o.add(h),this.group.add(o),o}buildGates(t){const e=t(new ve({color:1508872,roughness:.45,metalness:.8})),n=t(new ee({color:new ft(k.rose).multiplyScalar(1.8)})),s=t(new ee({color:new ft(1.8,1.8,1.8)})),r=t(this.label(()=>Ds(Ns("world.spineExit"),k.rose),{color:new ft(1.15,1.15,1.15)})),o=t(tx());o.wrapS=Ti;const a=t(new ee({map:o,color:new ft(1.6,1.6,1.6)})),l=t(new ve({map:o,roughness:.5,transparent:!0,opacity:.85,polygonOffset:!0,polygonOffsetFactor:-2})),c=[1,2,3].map(m=>t(this.label(()=>Ds(Ns("world.checkpoint",{n:m}),this.def.palette.accentA),{color:new ft(1.15,1.15,1.15)}))),h=t(new Je(8,.75)),u=t(new Je(.5*_e,4.2)),d=t(new fe(.1,4.4,.1)),f=t(new Ml(.26*_e,.07,6,28,Math.PI)),g=t(new fe(.28,.28,.12)),_=Jt.POLE*_e*2;for(let m=0;m<this.n;m++){const p=this.segs[m];if(!(!p.gate&&!p.cp))for(const E of this.rowsFor(m)){if(p.gate===1){const v=this.gantry(t,E,6.6,this.gateFrame,e),x=new Ht(h,this.bannerOpen),D=new Ht(h,this.bannerSealed);for(const M of[x,D])M.position.set(0,6.6,.37),v.add(M);const T=new Ht(u,this.curtainOpen),C=new Ht(u,this.curtainSealed);for(const M of[T,C])M.position.set(0,2.1,0),M.renderOrder=3,v.add(M);for(const M of[-1,1]){const P=new Ht(d,this.gateFrame);P.position.set(M*.26*_e,4.4,0),v.add(P)}const I=new Ht(t(new fe(.52*_e,.1,.1)),this.gateFrame);I.position.set(0,4.25,0),v.add(I);const S=new Ht(f,this.gateFrame);S.position.set(0,4.3,0),v.add(S);for(const M of[-1,1]){const P=new Ht(g,this.gateFrame);P.position.set(M*.26*_e,4.95,0),P.rotation.z=Math.PI/4,v.add(P)}}else if(p.gate===2){const v=this.gantry(t,E,6,n,e),x=new Ht(h,r);x.position.set(0,6,.37),v.add(x)}if(p.cp){const v=p.cp===4,x=this.gantry(t,E,7.2,v?s:n,e),D=new Ht(t(new Je(_*.7,.85)),v?a:c[p.cp-1]);if(v&&o.repeat.set(6,1),D.position.set(0,7.2,.37),x.add(D),v){const T=new Ht(t(new Je(2*_e,1.4)),l);T.rotation.x=-Math.PI/2,T.position.y=.02,T.receiveShadow=!0,x.add(T)}}}}}setThreshold(t){t!==this.threshold&&(this.threshold=t,this.bannerSealed.map?.dispose(),this.bannerSealed.map=Ds(Ns("world.sealedBelow",{pct:ni(t/100)}),k.red),this.bannerSealed.needsUpdate=!0)}setGate(t,e,n){this.open=t;const s=t||n?1:.55+.45*(Math.sin(e*50)>0?1:0),r=t?new ft(k.rose):new ft(k.red);this.gateFrame.color.copy(r).multiplyScalar(2.4*s),this.spineLine.color.copy(r).multiplyScalar(t?1.9:1.6*s);const o=.4+.12*Math.sin(e*5);this.spineField.color.copy(r).multiplyScalar(t?o:.3),this.curtainOpen.visible=t,this.curtainSealed.visible=!t,this.curtainSealed.opacity=.82*s,this.bannerOpen.visible=t,this.bannerSealed.visible=!t,this.curtainOpen.map.offset.y=-e*1.2,this.beacon.color.setRGB(Math.sin(e*3)>.6?6:.3,.1,.1),this.open}buildStreetLights(t){const e=(Mh[this.def.id]??Mh.halogen).map(R=>new ft(R)),n=new pe,s=[],r=[],o=[],a=[],l=[],c=[],h=[],u=9.5,d=24;zn(this.def.seed*3+1);let f=0;for(let R=0;R<this.path.rows;R+=d/2){const q=f++%2===0?1:-1;if(this.tunnelRow[R]||this.tunnelRow[Math.min(this.path.rows-1,R+4)])continue;const st=((R-ze)%this.n+this.n)%this.n,K=e[(st*7+(q>0?1:0))%e.length];n.position.copy(this.at(R,q*Jt.POLE,0)),this.orient(n,R,!0),n.scale.set(1,u,1),n.updateMatrix(),s.push(n.matrix.clone());const pt=(Jt.POLE-.95)*_e;n.position.copy(this.at(R,q*(Jt.POLE-pt/2/_e),u-.1)),n.scale.set(pt,1,1),n.updateMatrix(),r.push(n.matrix.clone());const Mt=this.at(R,q*.97,u-.3);n.position.copy(Mt),n.scale.set(1,1,1),n.updateMatrix(),o.push(n.matrix.clone()),a.push(K.clone().multiplyScalar(this.def.id==="halogen"?3.2:3.6)),c.push(Mt.x,Mt.y-.2,Mt.z),h.push(K.r,K.g,K.b);const Ft=15;n.position.copy(this.at(R-Math.round(Ft/2/(rt.SEG_LEN*Re)),q*.97,.03)),this.orient(n,R),n.rotateX(-Math.PI/2),n.scale.set(1.5,Ft,1),n.updateMatrix(),l.push(n.matrix.clone()),this.lamps.push({s:this.rowS(R),x:Mt.x,y:Mt.y-.4,z:Mt.z,color:K,power:1})}const g=t(new ve({color:2099210,roughness:.5,metalness:.8})),_=t(new ke(.09,.14,1,10));_.translate(0,.5,0);const m=new Ae(_,g,s.length);s.forEach((R,q)=>m.setMatrixAt(q,R));const p=new Ae(t(new fe(1,.14,.18)),g,r.length);r.forEach((R,q)=>p.setMatrixAt(q,R));const E=t(new ee({color:16777215})),v=new Ae(t(new fe(1.1,.12,.42)),E,o.length);o.forEach((R,q)=>{v.setMatrixAt(q,R),v.setColorAt(q,a[q])});const x=t(new ee({map:this.shared.streak,transparent:!0,opacity:.42,blending:Sn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})),D=new Ae(t(new Je(1,1)),x,l.length);l.forEach((R,q)=>{D.setMatrixAt(q,R),D.setColorAt(q,e[q%e.length])}),D.renderOrder=2;const T=t(new ye);T.setAttribute("position",new le(c,3)),T.setAttribute("color",new le(h,3));const C=t(new ml({size:5.5,map:this.shared.glow,vertexColors:!0,transparent:!0,opacity:.18,blending:Sn,depthWrite:!1,sizeAttenuation:!0})),I=new Iu(T,C);for(const R of[m,p,v,D])R.frustumCulled=!1,this.group.add(R);I.frustumCulled=!1,I.renderOrder=4,this.group.add(I);const S=this.def.palette.signs.map((R,q)=>()=>Zv(this.def.seed*13+q,R)),M=S.map(()=>[]),P=[],F=[],N=[],O=[];for(let R=0;R<this.path.rows;R++)if(!this.tunnelRow[R])for(const q of this.seg(R).sprites){const st=Math.sign(q.x);if(q.kind==="sign"){const K=st*Math.max(2.15,Math.abs(q.x)+.4),pt=6+q.tex%3*1.5;n.position.copy(this.at(R,K,pt)),this.orient(n,R,!0),n.rotateY(-st*.32),n.scale.set(9,4.5,1),n.updateMatrix(),M[q.tex%M.length].push(n.matrix.clone()),n.translateZ(-.2),n.scale.set(9.4,4.9,.35),n.updateMatrix(),P.push(n.matrix.clone());for(const Mt of[-2.6,2.6]){const Ft=this.at(R,K,0);n.position.copy(Ft),this.orient(n,R,!0),n.rotateY(-st*.32),n.translateX(Mt),n.translateZ(-.25),n.scale.set(.3,pt-2.2,.3),n.updateMatrix(),F.push(n.matrix.clone())}}else q.kind==="pylon"&&(n.position.copy(this.at(R,st*1.58,.15)),this.orient(n,R,!0),n.scale.set(1,1,1),n.updateMatrix(),N.push(n.matrix.clone()),O.push(new ft(this.def.palette.signs[q.tex%this.def.palette.signs.length]).multiplyScalar(1.8)))}S.forEach((R,q)=>{if(!M[q].length)return;const st=t(this.label(R,{color:new ft(1.05,1.05,1.05)})),K=new Ae(t(new Je(1,1)),st,M[q].length);M[q].forEach((pt,Mt)=>K.setMatrixAt(Mt,pt)),K.frustumCulled=!1,this.group.add(K)});const Y=t(new fe(1,1,1)),B=new Ae(Y,g,P.length);P.forEach((R,q)=>B.setMatrixAt(q,R));const W=t(new fe(1,1,1));W.translate(0,.5,0);const z=new Ae(W,g,F.length);F.forEach((R,q)=>z.setMatrixAt(q,R));const it=t(new ke(.12,.12,1,10));it.translate(0,.5,0);const ht=new Ae(it,g,Math.max(1,N.length)),ut=t(new ke(.125,.125,.12,10));ut.translate(0,.92,0);const mt=t(new ee({color:16777215})),Et=new Ae(ut,mt,Math.max(1,N.length));N.forEach((R,q)=>{ht.setMatrixAt(q,R),Et.setMatrixAt(q,R),Et.setColorAt(q,O[q])}),ht.count=Et.count=N.length;for(const R of[B,z,ht,Et])R.frustumCulled=!1,this.group.add(R)}buildOverpasses(t){const e=this.def.overpasses??[];if(!e.length)return;const n=_h(this.def.seed+9);t(n.map),t(n.rough),n.map.repeat.set(6,1);const s=t(new ve({map:n.map,roughnessMap:n.rough,color:new ft(Bn(k.tan,k.saddle,.35)),roughness:1,envMapIntensity:.4})),r=t(new ee({color:new ft(this.def.palette.accentB).multiplyScalar(1.6)})),o=t(new ee({color:new ft(k.bone).multiplyScalar(2.6)})),a=t(this.label(()=>Ds(Ns("world.transitLine",{name:"Auralis"}),this.def.palette.accentB),{color:new ft(1.3,1.3,1.3)})),l=t(new fe(70,1.8,13)),c=t(new fe(70,1.1,.3)),h=t(new fe(1.6,1,2.4));h.translate(0,.5,0);const u=t(new fe(70,.12,.12)),d=t(new fe(.4,.06,6)),f=t(new Je(14,1.3));for(const g of e)for(const _ of this.rowsFor(Math.floor(g*this.n))){const m=new Qe;m.position.copy(this.at(_,0,0)),this.orient(m,_,!0);const p=7.6,E=new Ht(l,s);E.position.y=p+.9,E.receiveShadow=!0,m.add(E);for(const D of[-6.35,6.35]){const T=new Ht(c,s);T.position.set(0,p+2.35,D),m.add(T);const C=new Ht(u,r);C.position.set(0,p+1.2,D+Math.sign(D)*.06),m.add(C)}for(const D of[-1,1])for(const T of[-4,4]){const C=new Ht(h,s);C.position.set(D*(Jt.BARRIER_BACK*_e+1.4),-2,T),C.scale.y=p+2,m.add(C)}for(const D of[-.6,0,.6]){const T=new Ht(d,o);T.position.set(D*_e,p-.03,0),m.add(T)}const v=new Ht(f,a);v.position.set(0,p+1,6.62),m.add(v),this.group.add(m);const x=this.at(_,0,p-.5);this.lamps.push({s:this.rowS(_),x:x.x,y:x.y,z:x.z,color:new ft(k.bone),power:.7})}}buildCity(t){const e=this.def.palette,n=this.opts.density,[s,r]=yh[this.def.id]??yh.halogen,o=[],a=[],l=[],c=[],h=[],u=[],d=[],f=new pe,g=e.tints.map(F=>new ft(F)),_=[k.saddle,k.tan,Bn(k.saddle,k.mesa,.4),Bn(k.tan,k.saddle,.5)].map(F=>new ft(F).multiplyScalar(.55)),m=(F,N,O,Y,B,W,z)=>{const it=Math.hypot(Y,B)/2,ht=N*(O+it)/_e,ut=this.at(F,ht,0);if(this.path.nearRoad(ut.x,ut.z,Jt.BARRIER_BACK*_e+it+1.5))return;this.path.sample(this.rowS(F),this.pose);const mt=this.pose.y-2,Et=-this.pose.head+(z()-.5)*.12;f.position.set(ut.x,mt,ut.z),f.rotation.set(0,Et,0),f.scale.set(Y,W+2,B),f.updateMatrix(),o.push(f.matrix.clone());const R=_[Math.floor(z()*_.length)].clone().lerp(g[Math.floor(z()*g.length)],.35);a.push(R);const q=1+Math.floor(z()*3);for(let st=0;st<q;st++){const K=2+z()*3;f.position.set(0,0,0),f.rotation.set(0,Et,0),f.scale.set(K,1.4+z()*1.8,2+z()*3);const pt=(z()-.5)*(Y-K)*.8,Mt=(z()-.5)*(B-3)*.8;f.position.set(ut.x+Math.cos(-Et)*pt-Math.sin(-Et)*Mt,mt+W+2,ut.z+Math.sin(-Et)*pt+Math.cos(-Et)*Mt),f.updateMatrix(),l.push(f.matrix.clone())}if(W>40&&z()<.4){const st=8+z()*18;f.position.set(ut.x,mt+W+2,ut.z),f.rotation.set(0,0,0),f.scale.set(1,st,1),f.updateMatrix(),c.push(f.matrix.clone()),f.position.set(ut.x,mt+W+2+st,ut.z),f.scale.set(1,1,1),f.updateMatrix(),h.push(f.matrix.clone())}W>30&&z()<.28&&(f.position.set(ut.x,mt+W-1.2,ut.z),f.rotation.set(0,Et,0),f.scale.set(Y+.2,.5,B+.2),f.updateMatrix(),u.push(f.matrix.clone()),d.push(new ft(e.signs[Math.floor(z()*e.signs.length)]).multiplyScalar(1.4)))};for(let F=0;F<this.path.rows;F+=2){const N=((F-ze)%this.n+this.n)%this.n,O=this.segs[N];for(const Y of O.sprites){if(Y.kind!=="tower")continue;const B=zn(N*977+(Y.x>0?1:2)),W=12+B()*16,z=12+B()*16,it=s+Math.pow(B(),1.6)*(r-s);m(F,Math.sign(Y.x),14+(Math.abs(Y.x)-2.2)*3,W,z,it,B)}if(N%10===0)for(const Y of[-1,1])for(let B=0;B<3;B++){const W=zn(N*131+B*17+(Y>0?5:9));if(W()>n*(B===0?.55:.8))continue;const z=14+W()*22,it=14+W()*22,ht=(s+Math.pow(W(),1.4)*(r-s))*(B===2?1.3:1);m(F,Y,18+B*34+W()*14,z,it,ht,W)}}const p=t(Kv(this.def.seed,e)),E=t(new ve({color:16777215,roughness:.9,metalness:.02,envMapIntensity:.3}));E.onBeforeCompile=F=>{F.uniforms.uWin={value:p},F.uniforms.uWinGain={value:this.opts.highContrast?1:1.15},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBLocal;
varying vec3 vBNormal;
varying vec3 vBScale;
varying float vBSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  vBScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vBSeed = float(gl_InstanceID);
#else
  vBScale = vec3(1.0);
  vBSeed = 0.0;
#endif
  vBLocal = position * vBScale;
  vBNormal = normal;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uWin;
uniform float uWinGain;
varying vec3 vBLocal;
varying vec3 vBNormal;
varying vec3 vBScale;
varying float vBSeed;`).replace("#include <color_fragment>",`#include <color_fragment>
  bool bSideX = abs(vBNormal.x) > 0.5;
  bool bRoof = abs(vBNormal.y) > 0.5;
  float bH = (bSideX ? vBLocal.z + vBScale.z * 0.5 : vBLocal.x + vBScale.x * 0.5);
  float bShop = step(vBLocal.y, 4.6);
  vec2 bCell = vec2(bH / mix(1.9, 6.0, bShop), (vBLocal.y - 0.6) / 3.4);
  vec2 bId = floor(bCell);
  vec2 bF = fract(bCell);
  float bWin = bRoof ? 0.0 : step(0.16, bF.x) * step(bF.x, 0.84) * step(mix(0.3, 0.05, bShop), bF.y) * step(bF.y, 0.86);
  float bFace = bSideX ? (vBNormal.x > 0.0 ? 1.0 : 2.0) : (vBNormal.z > 0.0 ? 3.0 : 4.0);
  vec4 bLook = texture2D(uWin, (bId + vec2(vBSeed * 13.0 + bFace * 29.0, vBSeed * 5.0 + bFace * 3.0) + 0.5) / 128.0);
  float bLit = bWin * mix(bLook.a, 0.85, bShop * 0.7) * (0.55 + 0.45 * smoothstep(0.3, 0.8, bF.y));
  bLit *= 0.75 + 0.25 * sin(bF.x * 3.14159);
  diffuseColor.rgb *= mix(1.0, 0.1, bWin);
  // engraved strata in the adobe
  diffuseColor.rgb *= 0.92 + 0.08 * step(0.5, fract(vBLocal.y * 1.7 + vBSeed * 0.37));
  // spandrel bands between floors
  diffuseColor.rgb *= bRoof ? 0.6 : (1.0 - 0.18 * step(0.9, bF.y));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, 0.22, bWin);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += bLook.rgb * bLit * uWinGain;`)};const v=t(new fe(1,1,1));v.translate(0,.5,0);const x=new Ae(v,E,Math.max(1,o.length));o.forEach((F,N)=>{x.setMatrixAt(N,F),x.setColorAt(N,a[N])}),x.count=o.length,x.receiveShadow=!1;const D=t(new ve({color:new ft(k.mesa),roughness:.85,metalness:.1})),T=new Ae(v,D,Math.max(1,l.length));l.forEach((F,N)=>T.setMatrixAt(N,F)),T.count=l.length;const C=t(new ke(.12,.25,1,6));C.translate(0,.5,0);const I=new Ae(C,D,Math.max(1,c.length));c.forEach((F,N)=>I.setMatrixAt(N,F)),I.count=c.length;const S=new Ae(t(new fs(.45,8,6)),this.beacon,Math.max(1,h.length));h.forEach((F,N)=>S.setMatrixAt(N,F)),S.count=h.length;const M=t(new ee({color:16777215})),P=new Ae(v,M,Math.max(1,u.length));u.forEach((F,N)=>{P.setMatrixAt(N,F),P.setColorAt(N,d[N])}),P.count=u.length;for(const F of[x,T,I,S,P])F.frustumCulled=!1,this.group.add(F);this.buildCacti(t)}buildCacti(t){const e=new ke(.42,.5,6,8);e.translate(0,3,0);const n=new fs(.42,8,4,0,Math.PI*2,0,Math.PI/2);n.translate(0,6,0);const s=new ke(.28,.28,1.4,6);s.rotateZ(Math.PI/2),s.translate(-1,2.8,0);const r=new ke(.28,.3,2.2,6);r.translate(-1.6,3.9,0);const o=new ke(.26,.26,1.2,6);o.rotateZ(Math.PI/2),o.translate(.9,3.8,0);const a=new ke(.26,.28,1.6,6);a.translate(1.45,4.5,0);const l=[e,n,s,r,o,a],c=l.map(m=>m.toNonIndexed()),h=sx(c);for(const m of[...l,...c])m.dispose();if(!h)return;t(h);const u=t(new ve({color:new ft(k.umber),roughness:1,metalness:0})),d=new pe,f=[],g=zn(this.def.seed*41+7);for(let m=30;m<this.path.rows;m+=70){if(this.tunnelRow[m])continue;const p=g()<.5?-1:1,E=Jt.BARRIER_BACK*_e+7+g()*10,v=this.at(m,p*E/_e,0);if(this.path.nearRoad(v.x,v.z,Jt.BARRIER_BACK*_e+4))continue;this.path.sample(this.rowS(m),this.pose),d.position.set(v.x,this.pose.y-.3,v.z),d.rotation.set(0,g()*Math.PI*2,0);const x=.8+g()*.7;d.scale.set(x,x,x),d.updateMatrix(),f.push(d.matrix.clone())}if(!f.length)return;const _=new Ae(h,u,f.length);f.forEach((m,p)=>_.setMatrixAt(p,m)),_.frustumCulled=!1,this.group.add(_)}buildSkyline(t){for(const[e,n,s]of[[!0,2600,520],[!1,1700,330]]){const r=t(jv(this.def.seed,this.def.palette,e));r.repeat.set(e?5:4,1);const o=t(new ee({map:r,transparent:!0,alphaTest:.02,side:Ne,fog:!1,depthWrite:!1,color:new ft(e?.85:1,e?.82:1,e?.82:1)})),a=t(new ke(n,n,s,64,1,!0));a.translate(0,s/2-40,0);const l=new Ht(a,o);l.renderOrder=-5,l.frustumCulled=!1,this.skyline.add(l)}}label(t,e){const n=new ee({...e,map:t()});return this.labels.push({mat:n,make:t}),n}relabel(){for(const e of this.labels)e.mat.map?.dispose(),e.mat.map=e.make(),e.mat.needsUpdate=!0;const t=this.threshold;this.threshold=-1,this.setThreshold(t)}get extent(){return[-ze*rt.SEG_LEN,(this.n+$a)*rt.SEG_LEN]}dispose(){this.group.removeFromParent(),this.skyline.removeFromParent(),this.group.traverse(t=>{t instanceof Ae&&t.dispose()});for(const t of this.disposables)t.dispose();this.bannerSealed.map?.dispose();for(const t of this.labels)t.mat.map?.dispose();this.labels=[],this.disposables=[]}}const Sh={low:{pixelCap:1,maxPixels:1e6,bloom:!1,shadow:0,softShadow:!1,density:.45,lamps:4,msaa:0},medium:{pixelCap:1.25,maxPixels:21e5,bloom:!0,shadow:1024,softShadow:!1,density:.75,lamps:6,msaa:4},high:{pixelCap:2,maxPixels:38e5,bloom:!0,shadow:2048,softShadow:!0,density:1,lamps:10,msaa:4}},bh=10;function Eh(i){let t="";try{const n=i.getExtension("WEBGL_debug_renderer_info");t=String(n?i.getParameter(n.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER))}catch{t=""}if(/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i.test(t))return"low";let e=!1;try{e=window.matchMedia("(pointer: coarse)").matches&&Math.min(window.screen.width,window.screen.height)<820}catch{e=!1}return e?"low":/nvidia|geforce|quadro|rtx|gtx|radeon rx|radeon pro|apple m\d|apple gpu/i.test(t)?"high":"medium"}const ox={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:.03},uVig:{value:.55},uFlash:{value:0},uBoost:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uGrain, uVig, uFlash, uBoost; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = (vUv - 0.5) * vec2(1.0, 0.82);
      float v = smoothstep(0.78, 0.18, length(d));
      c.rgb *= mix(1.0, v, uVig);
      // boost: a warm rose-ember halo at the edges (no cold mystical western)
      c.rgb += vec3(0.42, 0.11, 0.13) * uBoost * (1.0 - v);
      float n = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 917.0, vec2(12.9898, 78.233))) * 43758.5453);
      c.rgb += (n - 0.5) * uGrain;
      c.rgb = mix(c.rgb, vec3(1.0), uFlash);
      gl_FragColor = c;
    }`};function wh(){return new De({uniforms:{uTop:{value:new ft},uMid:{value:new ft},uHor:{value:new ft},uMoon:{value:new U(.4,.32,-.85).normalize()},uStars:{value:1}},vertexShader:`varying vec3 vDir;
      void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`uniform vec3 uTop, uMid, uHor, uMoon; uniform float uStars; varying vec3 vDir;
      float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 c = mix(uHor, uMid, smoothstep(-0.02, 0.16, h));
        c = mix(c, uTop, smoothstep(0.12, 0.65, h));
        // quiet bone stars: small and low contrast, they never compete with the Spine
        vec3 q = floor(d * 380.0);
        float s = hash(q);
        c += vec3(0.95, 0.91, 0.87) * step(0.9975, s) * smoothstep(0.06, 0.4, h) * (0.18 + 0.4 * hash(q + 3.1)) * uStars;
        // the carved moon: bone face, engraved hatching, ember rings, a gibbous phase shadow
        vec3 mz = normalize(uMoon);
        vec3 mx = normalize(cross(vec3(0.0, 1.0, 0.0), mz));
        vec3 my = cross(mz, mx);
        const float R = 0.085;
        vec2 p = vec2(dot(d, mx), dot(d, my)) / R;
        float r = length(p);
        float disk = (1.0 - smoothstep(0.965, 1.0, r)) * step(0.0, dot(d, mz)) * uStars;
        vec3 mc = vec3(0.945, 0.929, 0.906);
        float hz = smoothstep(0.05, 0.7, -(p.x * 0.55 + p.y * 0.85));
        mc = mix(mc, vec3(0.447, 0.082, 0.114), hz * step(0.55, fract((p.x - p.y) * 6.5)) * 0.3);
        float ring = 0.0;
        for (int i = 1; i <= 3; i++) {
          float rr = 1.0 - 0.1 * float(i);
          ring = max(ring, (1.0 - smoothstep(0.0, 0.02, abs(r - rr))) * (0.55 - 0.12 * float(i)));
        }
        ring = max(ring, 1.0 - smoothstep(0.0, 0.035, abs(r - 0.97)));
        mc = mix(mc, vec3(0.671, 0.043, 0.102), ring);
        float term = -0.5 * sqrt(max(0.0, 1.0 - p.y * p.y));
        float shade = 1.0 - smoothstep(term - 0.03, term + 0.03, p.x);
        mc = mix(mc, uTop * 1.6 + vec3(0.03, 0.008, 0.01), shade * 0.9);
        c = mix(c, mc * 1.08, disk);
        float halo = 1.0 - smoothstep(0.0, R * 3.2, length(d - mz));
        c += vec3(0.42, 0.27, 0.25) * halo * halo * 0.2 * (1.0 - disk) * uStars;
        gl_FragColor = vec4(c, 1.0);
      }`,side:Ne,depthWrite:!1,fog:!1})}const be=new U,ti=new U,ax=(i,t)=>(i%t+t)%t;class lx{constructor(t,e){L(this,"kind","3d");L(this,"gl");L(this,"scene",new Vc);L(this,"camera",new $e(64,16/9,.1,3400));L(this,"composer");L(this,"bloom");L(this,"post");L(this,"level","medium");L(this,"requested","auto");L(this,"q",Sh.medium);L(this,"world",null);L(this,"worldKey","");L(this,"path",null);L(this,"env",null);L(this,"pmrem");L(this,"sky");L(this,"skyMat");L(this,"shared");L(this,"glow");L(this,"streak");L(this,"smoke");L(this,"cars",[]);L(this,"fx");L(this,"moon",new Lv(15656930,.35));L(this,"hemi",new Tv(7817804,394244,.35));L(this,"pool",[]);L(this,"heads",[]);L(this,"under");L(this,"tailLight");L(this,"boostLight");L(this,"pose",Vu());L(this,"pt",{x:0,y:0,z:0});L(this,"camOff",6.4);L(this,"camOffV",0);L(this,"camLat",0);L(this,"camH",2.1);L(this,"lookLat",0);L(this,"prevLocal",0);L(this,"prevSpeed",0);L(this,"accel",0);L(this,"fov",64);L(this,"rivalPrev",[]);L(this,"lost",!1);L(this,"frameAcc",0);L(this,"frameN",0);L(this,"lastDown",0);L(this,"now",0);L(this,"bodyRoll",0);L(this,"bodyPitch",0);L(this,"moonYaw",NaN);L(this,"orbit",Number(new URLSearchParams(location.search).get("orbit")??0)||0);L(this,"onLevelChange",()=>{});L(this,"onContext",()=>{});L(this,"offLang",jr(()=>this.world?.relabel()));L(this,"onLost",t=>{t.preventDefault(),this.lost=!0,this.onContext(!0)});L(this,"onRestored",()=>{this.lost=!1,this.disposeWorld(),this.buildComposer(),this.onContext(!1)});this.canvas=t,this.gl=new k_({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});const n=this.gl.getContext();this.gl.toneMapping=nl,this.gl.toneMappingExposure=1.05,this.gl.outputColorSpace=qe,this.gl.shadowMap.enabled=!0,this.pmrem=new za(this.gl),this.glow=ex(),this.streak=nx(),this.smoke=ix(),this.shared=Gv(this.glow),this.skyMat=wh(),this.sky=new Ht(new fs(3e3,32,16),this.skyMat),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky),this.scene.add(this.camera),this.scene.add(this.hemi),this.moon.castShadow=!0;const s=this.moon.shadow.camera;s.left=-14,s.right=14,s.top=14,s.bottom=-14,s.near=1,s.far=140,this.moon.shadow.bias=-4e-4,this.moon.shadow.normalBias=.03,this.scene.add(this.moon,this.moon.target);for(let o=0;o<bh;o++){const a=new Nr(16777215,0,48,2);this.pool.push(a)}hh.forEach(o=>{const a=new Xv(o,this.shared);this.cars.push(a),this.scene.add(a.root)}),this.rivalPrev=[0,1,2].map(()=>({x:0,s:0,speed:0,brake:0}));const r=this.cars[0];for(const o of[-.62,.62]){const a=new Rv(16447991,0,95,.46,.55,2);a.position.set(o,.62,-r.halfLength+.1),a.target.position.set(o*1.6,0,-r.halfLength-26),r.root.add(a,a.target),this.heads.push(a)}this.under=new Nr(new ft(hh[0].accent),5,5.5,2),this.under.position.set(0,.25,0),this.tailLight=new Nr(12126233,2,7,2),this.tailLight.position.set(0,.25,r.halfLength+2.4),this.boostLight=new Nr(16382197,0,9,2),this.boostLight.position.copy(r.exhaustPos).add(new U(0,.1,.6)),r.root.add(this.under,this.tailLight,this.boostLight),this.fx=new qv(this.glow,this.smoke),this.scene.add(this.fx.group),this.camera.add(this.fx.streaks),this.scene.fog=new pl(197379,.0024),this.requested=e,this.level=e==="auto"?Eh(n):e,this.applyLevel(this.level,!0),t.addEventListener("webglcontextlost",this.onLost,!1),t.addEventListener("webglcontextrestored",this.onRestored,!1),this.resize()}get activeLevel(){return this.level}setQuality(t){this.requested=t;const e=t==="auto"?Eh(this.gl.getContext()):t;e!==this.level&&this.applyLevel(e,!1)}applyLevel(t,e){this.level=t,this.q=Sh[t];const n=this.q;this.gl.shadowMap.enabled=n.shadow>0,this.gl.shadowMap.type=n.softShadow?Yh:el,this.moon.castShadow=n.shadow>0,n.shadow>0&&(this.moon.shadow.mapSize.set(n.shadow,n.shadow),this.moon.shadow.map?.dispose(),this.moon.shadow.map=null);for(let s=0;s<bh;s++){const r=this.pool[s];s<n.lamps&&!r.parent?this.scene.add(r):s>=n.lamps&&r.parent&&r.removeFromParent()}e||(this.disposeWorld(),this.scene.traverse(s=>{const r=s.material;Array.isArray(r)?r.forEach(o=>o.needsUpdate=!0):r&&(r.needsUpdate=!0)})),this.buildComposer(),this.resize(),this.onLevelChange(t)}buildComposer(){this.composer?.dispose(),this.bloom?.dispose();const t=this.gl.getDrawingBufferSize(new ct),e=new cn(Math.max(1,t.x),Math.max(1,t.y),{type:wn,samples:this.q.msaa});this.composer=new Ov(this.gl,e),this.composer.addPass(new zv(this.scene,this.camera)),this.bloom=new ps(new ct(t.x/2,t.y/2),.36,.45,.97),this.bloom.enabled=this.q.bloom,this.composer.addPass(this.bloom),this.composer.addPass(new kv),this.post=new Gu(ox),this.composer.addPass(this.post)}resize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),n=window.devicePixelRatio||1,s=Math.max(.5,Math.min(n,this.q.pixelCap,Math.sqrt(this.q.maxPixels/(t*e))));this.gl.setPixelRatio(s),this.gl.setSize(t,e,!1),this.composer.setPixelRatio(s),this.composer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}disposeWorld(){this.world?.dispose(),this.world=null,this.worldKey="",this.env?.dispose(),this.env=null,this.scene.environment=null}ensureWorld(t){const e=`${t.track.def.id}:${this.level}:${t.highContrast?1:0}`;if(this.world&&this.worldKey===e&&this.path)return this.world.setThreshold(t.threshold),this.world;this.disposeWorld(),(!this.path||this.path.track!==t.track)&&(this.path=new Ya(t.track));const n=Math.min(8,this.gl.capabilities.getMaxAnisotropy());return this.world=new rx(this.path,t.track.def,{density:this.q.density,highContrast:t.highContrast,threshold:t.threshold},{glow:this.glow,streak:this.streak,anisotropy:n}),this.scene.add(this.world.group,this.world.skyline),this.worldKey=e,this.applyPalette(t.track.def.palette),this.fx.clear(),this.world}applyPalette(t){const e=new ft(t.fog).lerp(new ft(t.skyBottom),.25).multiplyScalar(.5);this.scene.fog.color.copy(e),this.skyMat.uniforms.uTop.value.set(t.skyTop).multiplyScalar(.6),this.skyMat.uniforms.uMid.value.set(t.skyMid).multiplyScalar(.55),this.skyMat.uniforms.uHor.value.copy(e).lerp(new ft(t.skyBottom),.35).multiplyScalar(1.3),this.hemi.color.set(t.skyMid),this.env=this.buildEnv(t),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.55}buildEnv(t){const e=new Vc,n=[],s=wh();s.uniforms.uTop.value.set(t.skyTop).multiplyScalar(.5),s.uniforms.uMid.value.set(t.skyMid).multiplyScalar(.5),s.uniforms.uHor.value.set(t.skyBottom).multiplyScalar(.7),s.uniforms.uStars.value=0;const r=new fs(80,32,16);e.add(new Ht(r,s)),n.push(s,r);const o=new fe(1,1,1);n.push(o);const a=new ee({color:new ft("#eb8e93").multiplyScalar(1.6)}),l=new ee({color:new ft("#f8f7f4").multiplyScalar(1.4)}),c=new ee({color:new ft("#060404")}),h=t.signs.map(m=>new ee({color:new ft(m).multiplyScalar(1.6)}));n.push(a,l,c,...h);let u=7;const d=()=>(u=u*16807%2147483647,u/2147483647);for(let m=0;m<64;m++){const p=m/64*Math.PI*2,E=40+d()*25,v=6+d()*30,x=new Ht(o,c);x.position.set(Math.cos(p)*E,v/2-4,Math.sin(p)*E),x.scale.set(6+d()*8,v,6+d()*8),x.lookAt(0,x.position.y,0),e.add(x);for(let D=0;D<4;D++){const T=new Ht(o,d()<.7?a:l);T.position.copy(x.position).multiplyScalar(.96),T.position.y=d()*v-3,T.scale.set(1+d()*3,.4,.2),T.lookAt(0,T.position.y,0),e.add(T)}if(d()<.25){const D=new Ht(o,h[Math.floor(d()*h.length)]);D.position.copy(x.position).multiplyScalar(.94),D.position.y=4+d()*10,D.scale.set(5,2,.2),D.lookAt(0,D.position.y,0),e.add(D)}}const f=new ee({color:new ft("#eca0a2").multiplyScalar(6)});n.push(f);for(let m=0;m<6;m++){const p=new Ht(o,f);p.position.set(m%2?7:-7,9,-30+m*12),p.scale.set(1.2,.2,.5),e.add(p)}const g=new Ht(new Je(400,400),new ee({color:393988}));g.rotation.x=-Math.PI/2,g.position.y=-4,e.add(g),n.push(g.geometry,g.material);const _=this.pmrem.fromScene(e,.02,.1,400);for(const m of n)m.dispose();return _}render(t){if(this.lost)return;const e=performance.now();this.now=t.time;const n=this.ensureWorld(t),s=this.path,r=s.length,o=t.dt,a=ax(t.s,r);this.prevLocal-a>r/2?this.fx.clear():a-this.prevLocal>r/2&&this.fx.clear();const l=a-this.prevLocal,c=Math.abs(l)>r/2?l-Math.sign(l)*r:l;this.prevLocal=a;const h=t.speedPct*12e3*Re;if(o>0){const F=(h-this.prevSpeed)/o;this.accel+=(F-this.accel)*Math.min(1,o*4)}this.prevSpeed=h;const u=this.cars[0];s.point(a,t.x,0,this.pose,this.pt),u.root.position.set(this.pt.x,this.pt.y,this.pt.z);const d=this.pose.head,f=t.vx*.12+(t.drifting?t.vx*.1:0);u.root.rotation.set(this.pose.pitch,-(d+f),-this.pose.bank);const g=Math.max(-.07,Math.min(.07,-t.vx*.025-t.steer*t.speedPct*.025)),_=Math.max(-.04,Math.min(.04,this.accel*.0022)),m=Math.min(1,o*8);this.bodyRoll+=(g-this.bodyRoll)*m,this.bodyPitch+=(_-this.bodyPitch)*m,u.body.rotation.set(this.bodyPitch,0,this.bodyRoll),u.body.position.y=Math.sin(t.time*31)*.004*t.speedPct,u.animate(Math.max(-2,c*Re),t.steer,t.braking,t.boostAmt,t.time);for(const F of this.heads)F.intensity=1100;this.tailLight.intensity=t.braking?2.2:.5,this.boostLight.intensity=t.boostAmt*40,this.under.intensity=4;for(let F=0;F<3;F++){const N=this.cars[F+1],O=t.rivals[F];if(!O){N.root.visible=!1;continue}const Y=a+(O.s-t.s);if(Y<s.minS+2e3||Y>s.maxS-2e3||Math.abs(O.s-t.s)>9e4){N.root.visible=!1;continue}N.root.visible=!0;const B=this.rivalPrev[F],W=O.s-B.s,z=O.x-B.x,it=W>1?Math.atan2(z*_e,W*Re):0,ht=O.speed<B.speed-30*Math.max(o,.001)*60?1:0;B.brake+=(ht-B.brake)*Math.min(1,o*10),B.s=O.s,B.x=O.x,B.speed=O.speed,s.point(Y,O.x,0,this.pose,this.pt),N.root.position.set(this.pt.x,this.pt.y,this.pt.z),N.root.rotation.set(this.pose.pitch,-(this.pose.head+Math.max(-.3,Math.min(.3,it))),-this.pose.bank),N.body.rotation.z=Math.max(-.05,Math.min(.05,-it*.3)),N.animate(Math.max(0,Math.min(5,W*Re)),Math.max(-1,Math.min(1,it*4)),B.brake>.5,0,t.time);const ut=(O.s-t.s)*Re;ut>2&&ut<70&&O.speed>3e3&&Math.random()<o*40&&this.spray(N,O.speed*Re,.5)}n.setGate(t.gateOpen,t.time,t.reducedFlash);const p=this.camera;if(t.cinematic){const F=t.time*.11+this.orbit,N=8.4;u.root.updateMatrixWorld(),be.set(Math.sin(F)*N,1.25+Math.sin(t.time*.23)*.3,Math.cos(F)*N),be.applyMatrix4(u.root.matrixWorld),p.position.copy(be),ti.set(-.6,.6,0).applyMatrix4(u.root.matrixWorld),p.up.set(0,1,0),p.lookAt(ti),this.fov+=(36-this.fov)*Math.min(1,o*3);const O=this.canvas.width,Y=this.canvas.height,B=O>Y*1.2?-O*.17:0;(!p.view?.enabled||p.view.offsetX!==B)&&p.setViewOffset(O,Y,B,0,O,Y)}else{p.view?.enabled&&p.clearViewOffset();const F=6.4+t.speedPct*.9+t.boostAmt*1.3+Math.max(0,this.accel)*.02,N=9,O=N*N*(F-this.camOff)-2*N*this.camOffV;this.camOffV+=O*o,this.camOff+=this.camOffV*o;const Y=t.x*_e*.85;this.camLat+=(Y-this.camLat)*Math.min(1,o*5),this.lookLat+=(t.x*_e-this.lookLat)*Math.min(1,o*7),this.camH+=(2.05+t.speedPct*.1-this.camH)*Math.min(1,o*3);const B=a-this.camOff/Re;s.point(B,this.camLat/_e,0,this.pose,this.pt),p.position.set(this.pt.x,this.pt.y+this.camH,this.pt.z),s.point(a+9/Re,this.lookLat/_e,0,this.pose,this.pt),ti.set(this.pt.x,this.pt.y+.85,this.pt.z);const W=720/Math.max(1,this.canvas.height);p.position.x+=t.shakeX*W*.016,p.position.y+=t.shakeY*W*.012,p.up.set(0,1,0),p.lookAt(ti),s.sample(a,this.pose),p.rotateZ(-this.pose.bank*.45-t.vx*.006+t.shakeX*W*.0012);const z=64+t.speedPct*5+t.boostAmt*12;this.fov+=(z-this.fov)*Math.min(1,o*5)}Math.abs(p.fov-this.fov)>.01&&(p.fov=this.fov,p.updateProjectionMatrix()),this.sky.position.copy(p.position),p.getWorldDirection(be);const E=Math.atan2(be.x,-be.z)+.38;Number.isFinite(this.moonYaw)||(this.moonYaw=E);let v=E-this.moonYaw;v-=Math.round(v/(Math.PI*2))*Math.PI*2,this.moonYaw+=v*Math.min(1,o*.35),this.skyMat.uniforms.uMoon.value.set(Math.sin(this.moonYaw),.2,-Math.cos(this.moonYaw)).normalize(),n.skyline.position.set(p.position.x,p.position.y-30,p.position.z);const x=n.lamps,D=a-this.camOff/Re-15/Re;let T=0,C=x.length;for(;T<C;){const F=T+C>>1;x[F].s<D?T=F+1:C=F}const I=this.q.lamps,S=Math.max(1,(x[Math.min(x.length-1,T+I-1)]?.s??D)-D);for(let F=0;F<I;F++){const N=this.pool[F],O=x[T+F];if(!O){N.intensity=0;continue}N.position.set(O.x,O.y,O.z),N.color.copy(O.color);const Y=(O.s-D)/S,B=Y>.7?Math.max(0,1-(Y-.7)/.3):1;N.intensity=380*O.power*B}if(this.moon.position.set(u.root.position.x+18,u.root.position.y+60,u.root.position.z+24),this.moon.target.position.copy(u.root.position),!t.cinematic&&t.dt>0&&(h>14&&Math.random()<o*60*Math.min(1,t.speedPct*1.3)&&this.spray(u,h,1),t.drifting&&t.speedPct>.3))for(let F=0;F<2;F++)this.smokeAt(u,F?1:-1,h);this.fx.update(o);const M=t.speedLines&&!t.cinematic?Math.max(0,t.speedPct-.45)*1.8+t.boostAmt*.6:0;this.fx.updateStreaks(o,h,Math.min(1,M)*(t.reducedMotion?.4:1),t.boostAmt);const P=this.post.uniforms;P.uTime.value=t.time,P.uGrain.value=t.reducedFlash||t.highContrast?0:.028,P.uVig.value=t.highContrast?.2:.5,P.uFlash.value=t.reducedFlash?0:Math.min(1,t.flash)*.18,P.uBoost.value=t.highContrast?0:t.boostAmt*(t.reducedFlash?.25:.5),this.bloom.enabled=this.q.bloom,this.composer.render(o),this.autoLevel(performance.now()-e,o)}autoLevel(t,e){if(this.requested!=="auto"||e<=0||(this.frameAcc+=e,this.frameN++,this.frameN<120))return;const n=this.frameAcc/this.frameN*1e3;this.frameAcc=0,this.frameN=0,n>24&&this.level!=="low"&&this.now-this.lastDown>6&&(this.lastDown=this.now,this.applyLevel(this.level==="high"?"medium":"low",!1))}spray(t,e,n){t.root.updateMatrixWorld();const s=t.spec;for(const r of[-1,1]){if(Math.random()>n)continue;be.set(r*s.track/2+(Math.random()-.5)*.3,.15,s.wheelbase/2+s.wheelR),be.applyMatrix4(t.root.matrixWorld),ti.set((Math.random()-.5)*1.6+r*.6,.6+Math.random()*1.4,0).applyQuaternion(t.root.quaternion);const o=new U(0,0,-1).applyQuaternion(t.root.quaternion).multiplyScalar(e*.55);this.fx.mist.spawn(be.x,be.y,be.z,o.x+ti.x,ti.y,o.z+ti.z,.5+Math.random()*.4,.83,.73,.72,.16+Math.min(.14,e/600))}}smokeAt(t,e,n){t.root.updateMatrixWorld();const s=t.spec;be.set(e*s.track/2,.2,s.wheelbase/2),be.applyMatrix4(t.root.matrixWorld);const r=new U(0,0,-1).applyQuaternion(t.root.quaternion).multiplyScalar(n*.7);this.fx.mist.spawn(be.x,be.y,be.z,r.x+(Math.random()-.5)*2,.8+Math.random(),r.z+(Math.random()-.5)*2,.9+Math.random()*.5,.9,.84,.82,.3)}sparks(t,e){const n=this.cars[0];n.root.updateMatrixWorld();const s=new U(0,0,-1).applyQuaternion(n.root.quaternion),r=new U(1,0,0).applyQuaternion(n.root.quaternion),o=this.prevSpeed;for(let a=0;a<e;a++){be.set(t*n.spec.width/2,.3+Math.random()*.3,(Math.random()-.3)*n.spec.length*.6).applyMatrix4(n.root.matrixWorld);const l=s.clone().multiplyScalar(o*(.5+Math.random()*.4));l.addScaledVector(r,t*(1+Math.random()*4)),l.y+=1+Math.random()*4;const c=Math.random();this.fx.sparks.spawn(be.x,be.y,be.z,l.x,l.y,l.z,.25+Math.random()*.45,1.6,.5+c*.45,.48+c*.4,1)}}clearFx(){this.fx.clear()}get trackPath(){return this.path}dispose(){this.offLang(),this.canvas.removeEventListener("webglcontextlost",this.onLost),this.canvas.removeEventListener("webglcontextrestored",this.onRestored),this.disposeWorld();for(const e of this.cars)e.dispose();const t=this.shared;for(const e of[t.glass,t.rubber,t.rim,t.disc,t.trim,t.seam,t.headlight,t.shadow])e.dispose();this.fx.dispose(),this.glow.dispose(),this.streak.dispose(),this.smoke.dispose(),this.sky.geometry.dispose(),this.skyMat.dispose(),this.moon.shadow.map?.dispose();for(const e of this.pool)e.dispose();this.bloom.dispose(),this.composer.dispose(),this.pmrem.dispose(),this.gl.dispose()}}const cx=["auto","low","medium","high"],Th="mystical-western-overdrive:v1";function hx(){let i=!1,t=!1;try{i=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,t=!!window.matchMedia?.("(prefers-contrast: more)").matches}catch{}return{volume:.7,muted:!1,music:!0,shake:!i,reducedFlash:i,highContrast:t,speedLines:!0,tutorialSeen:!1,lastTrack:0,lastDiff:1,quality:"auto"}}function Ah(){return{bestTotal:null,bestLap:null,bestPos:null,bestSplits:[],races:0}}const Ur=(i,t,e,n)=>typeof i=="number"&&Number.isFinite(i)?Math.min(n,Math.max(e,i)):t,pi=(i,t)=>typeof i=="boolean"?i:t,Rh=i=>typeof i=="number"&&Number.isFinite(i)&&i>0&&i<36e3?i:null;function ux(i){const t=hx(),e={v:1,settings:t,records:{}};if(!i)return e;let n;try{n=JSON.parse(i)}catch{return e}if(!n||typeof n!="object")return e;const s=n;if(s.v!==1)return e;const r=s.settings&&typeof s.settings=="object"?s.settings:{};e.settings={volume:Ur(r.volume,t.volume,0,1),muted:pi(r.muted,t.muted),music:pi(r.music,t.music),shake:pi(r.shake,t.shake),reducedFlash:pi(r.reducedFlash,t.reducedFlash),highContrast:pi(r.highContrast,t.highContrast),speedLines:pi(r.speedLines,t.speedLines),tutorialSeen:pi(r.tutorialSeen,t.tutorialSeen),lastTrack:Math.round(Ur(r.lastTrack,0,0,2)),lastDiff:Math.round(Ur(r.lastDiff,1,0,2)),quality:cx.includes(r.quality)?r.quality:t.quality};const o=s.records;if(o&&typeof o=="object")for(const[a,l]of Object.entries(o)){if(!/^\d:\d$/.test(a)||!l||typeof l!="object")continue;const c=l,h=Array.isArray(c.bestSplits)?c.bestSplits.filter(d=>typeof d=="number"&&Number.isFinite(d)).slice(0,4):[],u=typeof c.bestPos=="number"&&c.bestPos>=1&&c.bestPos<=4?Math.round(c.bestPos):null;e.records[a]={bestTotal:Rh(c.bestTotal),bestLap:Rh(c.bestLap),bestPos:u,bestSplits:h.length===4?h:[],races:Math.round(Ur(c.races,0,0,1e6))}}return e}class dx{constructor(){L(this,"data");L(this,"timer",0);let t=null;try{t=localStorage.getItem(Th)}catch{t=null}this.data=ux(t)}get settings(){return this.data.settings}record(t,e){return this.data.records[`${t}:${e}`]??Ah()}submit(t,e,n,s,r,o){const a=`${t}:${e}`,l=this.data.records[a]??Ah(),c=Math.min(...s),h={total:l.bestTotal===null||n<l.bestTotal,lap:l.bestLap===null||c<l.bestLap,pos:l.bestPos===null||o<l.bestPos};return h.total&&(l.bestTotal=n),h.lap&&(l.bestLap=c,r.length===4&&(l.bestSplits=r)),h.pos&&(l.bestPos=o),l.races++,this.data.records[a]=l,this.save(),h}resetRecords(){this.data.records={},this.save()}save(){window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.flush(),150)}flush(){try{localStorage.setItem(Th,JSON.stringify(this.data))}catch{}}}const rn=[{id:"halogen",name:"HALOGEN RUN",tagline:"Waterfront warm-up",blurb:"Wide avenues, gentle sweepers and a long glowing quay. The Spine runs under the harbour lights.",rank:1,aiBonus:0,hz:110,seed:11,sections:[[25,40,25,0,0],[30,50,30,2,0],[25,40,25,0,12],[25,40,25,-2.5,-8],[40,80,40,0,0],[30,45,30,3,10],[30,45,30,-3,-10],[40,80,40,0,6],[25,40,25,2.5,0],[25,40,25,-2,-6],[30,100,30,0,0],[30,50,30,-3,8],[30,40,30,3,-8],[40,100,40,0,0]],spines:[{at:.1,len:160},{at:.46,len:190},{at:.8,len:150}],overpasses:[.035,.36,.71],palette:{skyTop:"#150607",skyMid:"#320B0E",skyBottom:"#6A3E40",sun1:"#D3B9B7",sun2:"#F1EDE7",ground0:"#2D0A0D",ground1:"#320B0E",road0:"#130606",road1:"#160607",rumble0:"#F1EDE7",rumble1:"#AB0B1A",lane:"#F1EDE7",edge:"#D3B9B7",accentA:"#E96B74",accentB:"#AB0B1A",fog:"#51282A",tints:["#D3B9B7","#AF7D7E","#886A6B","#825556"],signs:["#E96B74","#F1EDE7","#D3B9B7","#E30016"],skyline:"#480E13"}},{id:"violet",name:"VIOLET DESCENT",tagline:"Hill district drop",blurb:"The road climbs over the old terraces and falls away. Crests hide the next gate, so watch your reserve.",rank:2,aiBonus:.03,hz:73.4,seed:23,sections:[[25,40,25,0,0],[30,40,30,2.5,18],[30,40,30,-3,-6],[30,50,30,0,24],[35,40,35,3.5,0],[30,40,30,-4,-22],[25,60,25,0,-8],[30,40,30,4,14],[30,40,30,-4.5,8],[40,60,40,0,28],[30,40,30,3,-20],[30,40,30,-3.5,-12],[40,70,40,0,10],[30,40,30,4.5,-10],[30,40,30,-3,0],[40,80,40,0,0]],spines:[{at:.12,len:180},{at:.47,len:210},{at:.8,len:170}],overpasses:[.04,.62],palette:{skyTop:"#150607",skyMid:"#29090C",skyBottom:"#4F1A1E",sun1:"#AF7D7E",sun2:"#F1EDE7",ground0:"#2D0A0D",ground1:"#29090C",road0:"#0f0506",road1:"#110506",rumble0:"#E30016",rumble1:"#F1EDE7",lane:"#F1EDE7",edge:"#AB0B1A",accentA:"#E96B74",accentB:"#72151D",fog:"#310B0E",tints:["#672F33","#825556","#480E13","#AF7D7E"],signs:["#E96B74","#F1EDE7","#AF7D7E","#E30016"],skyline:"#320B0E"}},{id:"meridian",name:"REDLINE MERIDIAN",tagline:"Financial canyon sprint",blurb:"Long flat-out straights between glass cliffs, then violent esses. The Spine is the only honest shortcut.",rank:3,aiBonus:.05,hz:92.5,seed:37,sections:[[25,60,25,0,0],[25,35,25,4,6],[20,30,20,-4.5,-6],[20,30,20,5,0],[30,120,30,0,12],[25,40,25,-5.5,-12],[30,100,30,0,0],[25,40,25,4.5,14],[20,30,20,-5,-10],[20,30,20,5.5,8],[20,30,20,-4,-8],[40,140,40,0,0],[25,40,25,4,10],[25,40,25,-4.5,-10],[30,90,30,0,18],[25,40,25,5,-18],[30,100,30,0,0]],spines:[{at:.09,len:220},{at:.43,len:230},{at:.78,len:200}],overpasses:[.03,.66],tunnels:[{at:.3,len:200}],palette:{skyTop:"#150607",skyMid:"#320B0E",skyBottom:"#69282D",sun1:"#EEB9B9",sun2:"#F1EDE7",ground0:"#2D0A0D",ground1:"#320B0E",road0:"#100506",road1:"#140607",rumble0:"#E96B74",rumble1:"#72151D",lane:"#EEB9B9",edge:"#E96B74",accentA:"#E96B74",accentB:"#AB0B1A",fog:"#452022",tints:["#672F33","#480E13","#825556","#72151D"],signs:["#E96B74","#F1EDE7","#D3B9B7","#E30016"],skyline:"#2D0A0D"}}],bt=Ys("mystical-western-overdrive");function mn(i){if(i==null||!Number.isFinite(i))return"--:--.---";const t=Math.floor(i/60),e=i-t*60;return`${os(t)}:${os(e,{minimumIntegerDigits:2,minimumFractionDigits:3,maximumFractionDigits:3,useGrouping:!1})}`}const xi=(i,t)=>os(i,{minimumFractionDigits:t,maximumFractionDigits:t,useGrouping:!1}),Xe=i=>os(i,{useGrouping:!1}),yt=i=>{const t=document.getElementById(i);if(!t)throw new Error(`missing #${i}`);return t},ei=i=>i.toLowerCase().replace(/\b\w/g,t=>t.toUpperCase()),Wu="mystical-western-overdrive",fx=i=>(i?Zr(`${Wu}:ordinals`)?.[i-1]:void 0)??"-",px=["auto","low","medium","high"];function Ch(i,t,e,n=6){const s=i.segs,r=s.length;let o=1/0,a=-1/0;for(const d of s)o=Math.min(o,d.y1),a=Math.max(a,d.y1);const l=Math.max(1,a-o),c=[],h=Math.max(1,Math.floor(r/160));for(let d=0;d<=r;d+=h){const f=s[Math.min(r-1,d)],g=d/r*t,_=e-n-(f.y1-o)/l*(e-n*2);c.push(`${g.toFixed(1)},${_.toFixed(1)}`)}const u=`M${c.join(" L")}`;return{line:u,area:`${u} L${t},${e} L0,${e} Z`,zones:i.spineStarts.map((d,f)=>[d/r*t,(i.spineEnds[f]-d)/r*t])}}class mx{constructor(t,e){L(this,"current",null);L(this,"returnTo","title");L(this,"selTrack",0);L(this,"selDiff",1);L(this,"msgTimer",0);L(this,"noticeTimer",0);L(this,"last",{});L(this,"dotEls",[]);L(this,"towerEls",[]);L(this,"builtTrack","");L(this,"gfx",{kind:"3d",level:null});L(this,"lastHud",null);L(this,"lastResults",null);L(this,"noticeText",null);this.store=t,this.cb=e,this.buildSetup(),this.buildQuality(),this.buildTower(),this.bind(),this.syncSettings(),oo(yt("langTitle"),{placement:"up",align:"start"}),oo(yt("langPause"),{placement:"up",align:"start"}),oo(yt("langSettings"),{placement:"up",align:"start"}),jr(()=>this.relocalize())}relocalize(){this.last={},this.buildSetup(),this.refreshSetup(),this.buildQuality(),this.syncSettings(),this.renderRecords(),this.lastResults&&this.renderResults(this.lastResults),this.noticeText&&(yt("noticeText").textContent=this.noticeText()),this.lastHud&&this.hud(this.lastHud)}set(t,e){this.last[t]!==e&&(this.last[t]=e,yt(t).textContent=e)}setHtml(t,e){this.last[t]!==e&&(this.last[t]=e,yt(t).innerHTML=e)}show(t){for(const s of document.querySelectorAll(".screen"))s.hidden=!0;if(this.current=t,!t)return;const e=yt("s-"+t);e.hidden=!1,t==="setup"&&this.refreshSetup(),t==="records"&&this.buildRecords(),t==="settings"&&this.syncSettings();const n=t==="setup"?yt("startBtn"):e.querySelector(".primary, .btn, input, button");window.setTimeout(()=>n?.focus({preventScroll:!0}),0)}buildSetup(){const t=yt("trackList");t.innerHTML="",rn.forEach((n,s)=>{const r=this.cb.track(s),o=mh(r),a=Ch(r,200,26,3),l=document.createElement("button");l.className="track-row",l.type="button",l.setAttribute("role","radio");const c=bt("setup.trackMeta",{km:xi(o.lengthKm,1),tagline:bt(`tracks.tagline.${n.id}`)});l.innerHTML=`<span class="num">${Xe(s+1)}</span><span class="name">${ei(n.name)}</span><span class="meta">${c}</span><svg viewBox="0 0 200 26" preserveAspectRatio="none" aria-hidden="true"><path d="${a.line}"/></svg>`,l.addEventListener("click",()=>{this.selTrack=s,this.cb.onSound("move"),this.refreshSetup()}),t.appendChild(l)});const e=yt("diffRow");e.innerHTML="",On.forEach((n,s)=>{const r=document.createElement("button");r.type="button",r.setAttribute("role","radio"),r.textContent=bt(`difficulty.name.${n.id}`),r.addEventListener("click",()=>{this.selDiff=s,this.cb.onSound("move"),this.refreshSetup()}),e.appendChild(r)})}refreshSetup(){yt("trackList").querySelectorAll(".track-row").forEach((l,c)=>l.setAttribute("aria-checked",String(c===this.selTrack))),yt("diffRow").querySelectorAll("button").forEach((l,c)=>l.setAttribute("aria-checked",String(c===this.selDiff)));const t=rn[this.selTrack],e=this.cb.track(this.selTrack),n=mh(e);yt("tdName").textContent=ei(t.name),yt("tdBlurb").textContent=bt(`tracks.blurb.${t.id}`);const s=Ch(e,600,120);yt("tdProfile").innerHTML=`<defs><linearGradient id="profFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E96B74" stop-opacity="0.24"/><stop offset="1" stop-color="#E96B74" stop-opacity="0"/></linearGradient></defs>${s.zones.map(([l,c])=>`<rect class="zone" x="${l.toFixed(1)}" y="0" width="${c.toFixed(1)}" height="120"/><line class="zone-edge" x1="${l.toFixed(1)}" y1="0" x2="${l.toFixed(1)}" y2="120"/>`).join("")}<path class="area" d="${s.area}"/><path class="line" d="${s.line}"/>`;const r=n.sharpest>=5?bt("setup.bend.hairpin"):n.sharpest>=4?bt("setup.bend.tight"):n.sharpest>=3?bt("setup.bend.medium"):bt("setup.bend.open");yt("tdFacts").innerHTML=[[bt("setup.facts.lapLength"),`${xi(n.lengthKm,2)}<small>${bt("units.km")}</small>`],[bt("setup.facts.climb"),`${Xe(Math.round(n.climbM))}<small>${bt("units.m")}</small>`],[bt("setup.facts.gates"),Xe(e.spineStarts.length)],[bt("setup.facts.sharpest"),r]].map(([l,c])=>`<div><dt>${l}</dt><dd>${c}</dd></div>`).join("");const o=On[this.selDiff];yt("diffBlurb").textContent=`${bt(`difficulty.blurb.${o.id}`)} ${bt("setup.gateThreshold",{pct:ni(o.threshold/100)})}`;const a=this.store.record(this.selTrack,this.selDiff);yt("bestLine").textContent=a.bestTotal===null?bt("setup.noBest"):bt("setup.best",{race:mn(a.bestTotal),lap:mn(a.bestLap),place:fx(a.bestPos)}),yt("startBtn").textContent=bt("setup.startOn",{track:ei(t.name)})}buildRecords(){this.renderRecords(),yt("recConfirm").hidden=!0}renderRecords(){const t=rn.flatMap((e,n)=>On.map((s,r)=>{const o=this.store.record(n,r);return`<tr><td>${ei(e.name)}</td><td>${bt(`difficulty.name.${s.id}`)}</td><td class="num">${mn(o.bestTotal)}</td><td class="num">${mn(o.bestLap)}</td><td class="num">${o.bestPos?Xe(o.bestPos):"-"}</td><td class="num">${Xe(o.races)}</td></tr>`})).join("");yt("recTable").innerHTML=`<thead><tr><th scope="col">${bt("records.table.track")}</th><th scope="col">${bt("records.table.difficulty")}</th><th scope="col" class="num">${bt("records.table.bestRace")}</th><th scope="col" class="num">${bt("records.table.bestLap")}</th><th scope="col" class="num">${bt("records.table.bestPlace")}</th><th scope="col" class="num">${bt("records.table.races")}</th></tr></thead><tbody>${t}</tbody>`}buildQuality(){const t=yt("qRow");t.innerHTML="",px.forEach(e=>{const n=document.createElement("button");n.type="button",n.setAttribute("role","radio"),n.textContent=bt(`quality.name.${e}`),n.dataset.q=e,n.addEventListener("click",()=>{this.store.settings.quality=e,this.store.save(),this.cb.onSound("move"),this.cb.onSettings(),this.syncSettings()}),t.appendChild(n)})}setGraphics(t,e){this.gfx={kind:t,level:e},this.syncSettings()}bind(){document.querySelectorAll("[data-go]").forEach(n=>{n.addEventListener("click",()=>{this.cb.onSound(n.dataset.go==="title"?"back":"ok"),this.returnTo="title",this.show(n.dataset.go)})}),yt("startBtn").addEventListener("click",()=>{this.cb.onSound("ok"),this.cb.onStart(this.selTrack,this.selDiff)}),yt("guideBack").addEventListener("click",()=>{this.cb.onSound("back"),this.show(this.returnTo)}),yt("setBack").addEventListener("click",()=>{this.cb.onSound("back"),this.show(this.returnTo)}),yt("pResume").addEventListener("click",()=>this.cb.onResume()),yt("pRestart").addEventListener("click",()=>this.cb.onRestart()),yt("pQuit").addEventListener("click",()=>this.cb.onQuit()),yt("pGuide").addEventListener("click",()=>{this.returnTo="pause",this.show("guide")}),yt("pSettings").addEventListener("click",()=>{this.returnTo="pause",this.show("settings")}),yt("rAgain").addEventListener("click",()=>this.cb.onRestart()),yt("rNext").addEventListener("click",()=>this.cb.onNext()),yt("rMenu").addEventListener("click",()=>this.cb.onQuit()),yt("tutOk").addEventListener("click",()=>this.cb.onTutorialDone()),yt("noticeClose").addEventListener("click",()=>{yt("notice").hidden=!0}),yt("recReset").addEventListener("click",()=>{yt("recConfirm").hidden=!1,yt("recNo").focus()}),yt("recNo").addEventListener("click",()=>{yt("recConfirm").hidden=!0,yt("recReset").focus()}),yt("recYes").addEventListener("click",()=>{this.store.resetRecords(),this.buildRecords(),yt("recReset").focus()});const t=this.store.settings,e=(n,s)=>{yt(n).addEventListener("change",r=>{t[s]=r.target.checked,this.store.save(),this.cb.onSettings()})};e("optMute","muted"),e("optMusic","music"),e("optShake","shake"),e("optLines","speedLines"),e("optFlash","reducedFlash"),e("optHc","highContrast"),yt("optVol").addEventListener("input",n=>{t.volume=Number(n.target.value)/100,yt("volOut").textContent=ni(Math.round(t.volume*100)/100),this.store.save(),this.cb.onSettings()}),window.addEventListener("keydown",n=>{if(!this.current||this.current==="fatal")return;const s=n.target;if(s instanceof HTMLInputElement&&(s.type==="range"||s.type==="checkbox")&&(n.code==="ArrowLeft"||n.code==="ArrowRight"))return;const r=n.code==="ArrowDown"||n.code==="ArrowRight"?1:n.code==="ArrowUp"||n.code==="ArrowLeft"?-1:0;if(!r)return;const o=Array.from(yt("s-"+this.current).querySelectorAll("button, input")).filter(c=>c.offsetParent!==null);if(!o.length)return;n.preventDefault();const a=o.indexOf(document.activeElement);o[(a+r+o.length)%o.length].focus(),this.cb.onSound("move")})}syncSettings(){const t=this.store.settings;yt("optVol").value=String(Math.round(t.volume*100)),yt("volOut").textContent=ni(Math.round(t.volume*100)/100),yt("optMute").checked=t.muted,yt("optMusic").checked=t.music,yt("optShake").checked=t.shake,yt("optLines").checked=t.speedLines,yt("optFlash").checked=t.reducedFlash,yt("optHc").checked=t.highContrast,document.body.classList.toggle("hc",t.highContrast),document.body.classList.toggle("rf",t.reducedFlash),yt("qRow").querySelectorAll("button").forEach(n=>{n.setAttribute("aria-checked",String(n.dataset.q===t.quality)),n.disabled=this.gfx.kind==="2d"});const e=this.gfx.level;yt("gfxStatus").textContent=this.gfx.kind==="2d"?bt("quality.fallback2d"):t.quality==="auto"?bt("quality.autoChose",{level:e?bt(`quality.name.${e}`):""}):e?bt(`quality.status.${e}`):""}notice(t,e){const n=yt("notice");this.noticeText=t,yt("noticeText").textContent=t(),n.classList.toggle("ok",e),n.hidden=!1,window.clearTimeout(this.noticeTimer),e&&(this.noticeTimer=window.setTimeout(()=>n.hidden=!0,3e3))}showHud(t){yt("hud").classList.toggle("hidden",!t),document.body.classList.toggle("racing",t)}buildTower(){const t=yt("hTower");t.innerHTML="",this.towerEls=[];for(let e=0;e<4;e++){const n=document.createElement("li"),s=document.createElement("span");s.className="n",s.textContent=String(e+1);const r=document.createElement("span");r.className="code";const o=document.createElement("span");o.className="gap",n.append(s,r,o),t.appendChild(n),this.towerEls.push({li:n,n:s,code:r,gap:o})}}buildProgress(t){if(this.builtTrack===t.def.id)return;this.builtTrack=t.def.id;const e=yt("hProg");e.querySelectorAll(".zone, .dot, .cp").forEach(s=>s.remove());const n=t.segs.length;t.spineStarts.forEach((s,r)=>{const o=document.createElement("i");o.className="zone",o.style.left=`${s/n*100}%`,o.style.width=`${(t.spineEnds[r]-s)/n*100}%`,e.appendChild(o)});for(let s=1;s<rt.CHECKPOINTS;s++){const r=document.createElement("i");r.className="cp",r.style.left=`${s/rt.CHECKPOINTS*100}%`,e.appendChild(r)}this.dotEls=[];for(let s=0;s<4;s++){const r=document.createElement("i");r.className="dot",e.appendChild(r),this.dotEls.push(r)}}hud(t){this.lastHud=t,this.set("hPos",Xe(t.pos)),this.set("hPosOf",`/${Xe(4)}`),this.setHtml("hLapLine",bt("hud.lapOf",{lap:`<b>${Xe(t.lap)}</b>`,total:Xe(rt.LAPS)})),this.set("hTime",mn(t.time));const e=t.split;let n="";if(e?.kind==="split"){const h=e.delta===null?"":`  ${e.delta>=0?"+":"−"}${xi(Math.abs(e.delta),2)}`;n=`${bt("hud.split",{n:e.n})}  ${mn(e.time)}${h}`}else e?.kind==="lap"&&(n=`${bt("hud.lapTime",{n:e.n})}  ${mn(e.time)}`);this.set("hSplit",n),this.last.splitClass!==t.splitClass&&(this.last.splitClass=t.splitClass,yt("hSplit").className=`split ${t.splitClass}`),this.set("hSpeed",Xe(t.speed)),this.set("hRes",ni(Math.round(t.reserve)/100));const s=yt("hResBar"),r=`${t.reserve.toFixed(1)}%`;this.last.resW!==r&&(this.last.resW=r,s.style.width=r);const o=t.reserve>=t.threshold?"1":"0";this.last.ready!==o&&(this.last.ready=o,s.classList.toggle("ready",o==="1"));const a=`${t.threshold}%`;this.last.thr!==a&&(this.last.thr=a,yt("hThr").style.left=a);const l=t.boosting?"1":"0";this.last.bt!==l&&(this.last.bt=l,yt("hBoost").classList.toggle("on",t.boosting));const c=t.spine==="in"?bt("hud.spineIn"):t.spine==="open"?bt("hud.spineOpen"):bt("hud.spineSealedBelow",{pct:ni(t.threshold/100)});this.set("hSpineText",c),this.set("hSpineDist",t.spineDist!==null?bt("hud.nextGate",{dist:Xe(t.spineDist)}):""),this.last.spine!==t.spine&&(this.last.spine=t.spine,yt("hSpine").className=`spine ${t.spine}`),t.dots.forEach((h,u)=>{const d=this.dotEls[u];d&&(d.style.left=`${(h.p*100).toFixed(1)}%`,this.last["dot"+u]!==String(h.me)&&(this.last["dot"+u]=String(h.me),d.classList.toggle("me",h.me)))}),t.tower.forEach((h,u)=>{const d=this.towerEls[u];if(!d)return;const f=h.gap===null?bt("hud.leader"):`+${xi(h.gap,2)}`,g=`${h.code}|${f}|${h.me}`;this.last["tw"+u]!==g&&(this.last["tw"+u]=g,d.n.textContent=Xe(u+1),d.code.textContent=h.code,d.gap.textContent=f,d.li.classList.toggle("me",h.me))})}message(t,e=!1,n=1400,s=!1){const r=yt("hMsg");r.textContent=t,r.classList.toggle("bad",e),r.classList.toggle("hint",s),r.classList.add("show"),window.clearTimeout(this.msgTimer),this.msgTimer=window.setTimeout(()=>r.classList.remove("show"),n)}clearMessage(){yt("hMsg").classList.remove("show")}countdown(t){const e=yt("cd");e.textContent=t,e.classList.remove("pop"),t&&(e.offsetWidth,e.classList.add("pop"))}announce(t){yt("live").textContent=t}showResults(t){this.lastResults=t,this.renderResults(t),this.show("results")}renderResults(t){const e=rn[t.trackIdx];yt("resTrack").textContent=bt("results.trackLine",{track:ei(e.name),difficulty:bt(`difficulty.name.${On[this.selDiff].id}`),total:mn(t.total)}),yt("resPlace").textContent=bt("results.placeBadge",{place:t.place}),yt("resH").textContent=Zr(`${Wu}:results.finished`)?.[t.place-1]??bt("results.placeBadge",{place:t.place});const n=t.rows[0]?.time??0;yt("resTable").innerHTML=`<thead><tr><th scope="col">${bt("results.table.pos")}</th><th scope="col">${bt("results.table.driver")}</th><th scope="col" class="num">${bt("results.table.time")}</th><th scope="col" class="num">${bt("results.table.gap")}</th></tr></thead><tbody>${t.rows.map(l=>`<tr class="${l.player?"me":""}"><td>${Xe(l.place)}</td><td>${l.player?bt("results.you",{name:"Juno Vael"}):ei(l.name)}</td><td class="num">${mn(l.time)}</td><td class="num">${l.place===1?bt("results.winner"):Number.isFinite(l.time)?`+${xi(l.time-n,2)}`:"-"}</td></tr>`).join("")}</tbody>`;const s=Math.min(...t.laps),r=Math.max(...t.laps),o=s*.92;yt("resLaps").innerHTML=t.laps.map((l,c)=>`<li class="${l===s?"fastest":""}"><span>${bt("results.lap",{n:c+1})}</span><span class="bar"><i style="width:${((l-o)/Math.max(.001,r-o)*100).toFixed(1)}%"></i></span><span class="t">${mn(l)}</span></li>`).join("");const a=[t.newBest.total?bt("results.bestTags.race"):"",t.newBest.lap?bt("results.bestTags.lap"):"",t.newBest.pos?bt("results.bestTags.place"):""].filter(Boolean);yt("resBest").textContent=a.length?bt("results.newBest",{list:rd(a)}):bt("results.noNewBest"),yt("rNext").hidden=!t.hasNext,t.hasNext&&(yt("rNext").textContent=bt("results.nextTrack",{track:ei(rn[t.trackIdx+1].name)})),yt("rAgain").textContent=bt("results.raceAgain",{track:ei(e.name)})}setTouch(t){yt("touch").classList.toggle("hidden",!t)}}function Ph(i,t,e=.2){const n=i.player,s=wi(i.track,n.s),r=wi(i.track,n.s+2400),o=s.spine||r.spine?n.reserve>=i.diff.threshold?0:.6:e,a=Math.max(-1,Math.min(1,(o-n.x)*2.2+s.curve*.32*(n.speed/rt.MAX_SPEED))),l=Math.abs(r.curve)>4&&n.speed>rt.MAX_SPEED*.8;return{steer:a,throttle:!l,brake:!1,drift:Math.abs(s.curve)>2.4&&Math.abs(a)>.3,boost:n.reserve>t&&!s.spine}}const gx=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","Space","KeyB","Enter","KeyQ"]);class _x{constructor(){L(this,"down",new Set);L(this,"touch",{left:!1,right:!1,gas:!1,brake:!1,drift:!1,boost:!1});L(this,"steerSmooth",0);L(this,"captureGameKeys",!1);L(this,"onAction",()=>{});L(this,"onFirstGesture",()=>{});window.addEventListener("keydown",t=>this.key(t,!0)),window.addEventListener("keyup",t=>this.key(t,!1)),window.addEventListener("blur",()=>this.reset()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.reset()}),window.addEventListener("pointerdown",()=>this.onFirstGesture(),{passive:!0})}reset(){this.down.clear();for(const t of Object.keys(this.touch))this.touch[t]=!1;this.steerSmooth=0}key(t,e){e&&this.onFirstGesture(),this.captureGameKeys&&gx.has(t.code)&&t.preventDefault(),e&&!t.repeat&&(t.code==="KeyR"?this.onAction("restart"):t.code==="KeyP"||t.code==="Escape"?this.onAction("pause"):t.code==="KeyM"&&this.onAction("mute")),e?this.down.add(t.code):this.down.delete(t.code)}bindTouch(t){t.querySelectorAll("[data-touch]").forEach(e=>{const n=e.dataset.touch,s=r=>o=>{o.preventDefault(),this.touch[n]=r,e.classList.toggle("on",r)};e.addEventListener("pointerdown",s(!0));for(const r of["pointerup","pointercancel","pointerleave"])e.addEventListener(r,s(!1));e.addEventListener("contextmenu",r=>r.preventDefault())})}any(...t){return t.some(e=>this.down.has(e))}sample(t){const e=this.any("ArrowLeft","KeyA")||this.touch.left,s=(this.any("ArrowRight","KeyD")||this.touch.right?1:0)-(e?1:0),r=s===0?9:6,o=s-this.steerSmooth;return this.steerSmooth+=Math.sign(o)*Math.min(Math.abs(o),r*t),{steer:this.steerSmooth,throttle:this.any("ArrowUp","KeyW")||this.touch.gas,brake:this.any("ArrowDown","KeyS")||this.touch.brake,drift:this.any("ShiftLeft","ShiftRight","Space")||this.touch.drift,boost:this.any("KeyB","Enter","KeyQ")||this.touch.boost}}}const sn=(i,t,e)=>i<t?t:i>e?e:i;function vx(i,t){return{s:i,x:t,vx:0,speed:0,reserve:rt.RESERVE_START,boosting:!1,drifting:!1,spineMode:!1,wallCd:0,gateCd:0,cleanT:0,slip:0}}function xx(i,t,e,n,s,r){const o=rt.MAX_SPEED,a=wi(e,i.s),l=Math.abs(i.x)<=rt.OFFROAD_X,c=t.boost&&i.reserve>rt.BOOST_MIN&&i.speed>1e3;c&&!i.boosting&&r.push({type:"boostStart",value:1}),i.boosting=c,i.boosting&&(i.reserve-=rt.BOOST_DRAIN*s);let h=o*(i.boosting?rt.BOOST_MULT:1)*(i.spineMode?rt.SPINE_SPEED_MULT:1);if(l||(h=Math.min(h,o*rt.OFFROAD_CAP)),t.brake)i.speed>0?i.speed=Math.max(0,i.speed-rt.BRAKE*s):i.speed=Math.max(-o*rt.REV_MAX,i.speed-rt.REV_ACCEL*s);else if(t.throttle){if(i.speed<0)i.speed=Math.min(0,i.speed+rt.BRAKE*s);else if(i.speed<h){const S=rt.ACCEL*(i.boosting?rt.BOOST_ACCEL:1)*(1-.55*(i.speed/h));i.speed=Math.min(h,i.speed+S*s)}}else i.speed>0?i.speed=Math.max(0,i.speed-rt.COAST*s):i.speed<0&&(i.speed=Math.min(0,i.speed+rt.COAST*s));i.speed>h&&(i.speed=Math.max(h,i.speed-(l?rt.OVER_DECEL:rt.OFFROAD_DECEL)*s));const u=t.steer;i.drifting?(!t.drift||i.speed<rt.DRIFT_HOLD_SPEED*o)&&(i.drifting=!1):t.drift&&i.speed>rt.DRIFT_MIN_SPEED*o&&Math.abs(u)>.2&&(i.drifting=!0);const d=sn(Math.abs(i.speed)/o,0,1.6),f=sn(Math.abs(i.speed)/3600,0,1)*(i.speed<0?-1:1),g=(i.drifting?rt.DRIFT_GRIP:rt.GRIP)*n.grip,_=rt.STEER*(i.drifting?rt.DRIFT_STEER:1),m=i.speed>0?a.curve*d*d*rt.CENT*(i.drifting?rt.DRIFT_CENT:1):0,p=u*_*f-m;i.vx+=(p-i.vx)*Math.min(1,g*s),i.x+=i.vx*s,i.slip=i.vx,i.cleanT+=s,i.drifting&&(i.reserve+=rt.DRIFT_GAIN*sn(Math.abs(i.vx)/1.2,0,1)*n.regen*s,i.speed=Math.max(0,i.speed-rt.DRIFT_SCRUB*s)),i.cleanT>rt.CLEAN_AFTER_HIT&&d>.5&&l&&(i.reserve+=rt.CLEAN_GAIN*n.regen*s),i.spineMode&&(i.reserve-=rt.SPINE_DRAIN*s);const E=i.s;i.s+=i.speed*s*(i.spineMode?rt.SPINE_ADVANCE:1),i.s<0&&(i.s=0,i.speed=0),i.gateCd=Math.max(0,i.gateCd-s);const v=e.segs.length,x=Math.floor(E/rt.SEG_LEN)+1,D=Math.floor(i.s/rt.SEG_LEN);for(let S=x;S<=D;S++){const M=e.segs[(S%v+v)%v];if(M.gate===1)if(Math.abs(i.x)<rt.SPINE_RAIL)if(i.reserve>=n.threshold)i.spineMode=!0,r.push({type:"gateOpen",value:i.reserve});else{const P=i.x>=0?1:-1;i.speed*=rt.SPINE_CRASH_KEEP,i.x=P*rt.SPINE_CRASH_X,i.vx=P*.6,i.gateCd=rt.SPINE_GATE_COOLDOWN,i.cleanT=0,i.spineMode=!1,i.boosting=!1,r.push({type:"gateSealed",value:1})}else i.spineMode=!1;else M.gate===2&&(i.spineMode=!1)}if(wi(e,i.s).spine){const S=i.x>=0?1:-1,M=Math.abs(i.x);i.spineMode?M>rt.SPINE_INNER_CLAMP&&(Math.abs(i.vx)>.3&&(i.speed*=.985,r.push({type:"rail",value:sn(Math.abs(i.vx)/2,.1,1)})),i.x=S*rt.SPINE_INNER_CLAMP,i.vx=-S*Math.abs(i.vx)*.3):M<rt.SPINE_OUTER&&(Math.abs(i.vx)>.3&&(i.speed*=.99,r.push({type:"rail",value:sn(Math.abs(i.vx)/2,.1,1)})),i.x=S*rt.SPINE_OUTER,i.vx=S*Math.abs(i.vx)*.3)}else i.spineMode=!1;i.wallCd=Math.max(0,i.wallCd-s);const C=Math.abs(i.x),I=i.x>=0?1:-1;if(C>=rt.WALL_X){if(i.wallCd<=0){const S=sn(.3+Math.abs(i.vx)*.25+i.speed/o*.35,.2,1);i.speed*=rt.WALL_SPEED_KEEP,i.reserve-=rt.WALL_PENALTY,i.cleanT=0,i.wallCd=rt.WALL_COOLDOWN,r.push({type:"wall",value:S})}i.x=I*(rt.WALL_X-.03),i.vx=-I*Math.abs(i.vx)*.35}else C>rt.WALL_SCRAPE_X&&i.speed>2e3&&(i.speed=Math.max(0,i.speed-rt.SCRAPE_DECEL*s),i.cleanT=0,r.push({type:"scrape",value:sn((C-rt.WALL_SCRAPE_X)/.1,.2,1)}));i.reserve=sn(i.reserve,0,100),(!Number.isFinite(i.speed)||!Number.isFinite(i.x))&&(i.speed=0,i.x=0,i.vx=0)}function Mx(){return yd.map((i,t)=>({name:i.name,color:i.color,skill:i.skill,lane:i.lane,weaveAmp:i.weaveAmp,weaveHz:i.weaveHz,phase:t*2.1,s:i.start.s,x:i.start.x,speed:0,finish:null,early:i.early,late:i.late}))}function Lh(i,t,e,n,s,r,o,a){const l=wi(t,i.s),c=rt.LAPS*t.length,h=sn(i.s/c,0,1),u=i.early+(i.late-i.early)*h;let d=rt.MAX_SPEED*(e.ai+n)*i.skill*u;d*=1-.052*Math.abs(l.curve)*(1.05-i.skill*.5);const f=i.s-s;f>6e3?d*=.93:f<-5e3&&(d*=1.04);const g=3e3*a;i.speed+=sn(d-i.speed,-g*1.5,g),i.s+=i.speed*a;let _=i.lane+Math.sin(o*i.weaveHz*Math.PI*2+i.phase)*i.weaveAmp;const m=i.s-s;m>0&&m<700&&Math.abs(i.x-r)<.35&&(_+=(i.x>=r?1:-1)*.4);const p=wi(t,i.s+3e3);(l.spine||p.spine)&&Math.abs(_)<.45&&(_=(_>=0?1:-1)*.6),_=sn(_,-.9,.9),i.x+=sn(_-i.x,-1.2*a,1.2*a),i.finish===null&&i.s>=c&&(i.finish=o-(i.s-c)/Math.max(1,i.speed))}const Ih={steer:0,throttle:!1,brake:!1,drift:!1,boost:!1};class yx{constructor(t,e){L(this,"track");L(this,"diffIdx");L(this,"trackBonus");L(this,"player",vx(0,.5));L(this,"rivals",Mx());L(this,"phase","countdown");L(this,"time",0);L(this,"clock",0);L(this,"cdT",0);L(this,"cdShown",0);L(this,"events",[]);L(this,"maxS",0);L(this,"cpCount",0);L(this,"lapStart",0);L(this,"lapTimes",[]);L(this,"splits",[[]]);L(this,"finishTime",null);L(this,"rank",4);L(this,"bumpCd",0);L(this,"results",[]);L(this,"wrongSpine",0);L(this,"spinePasses",0);this.track=t,this.diffIdx=e,this.trackBonus=t.def.aiBonus,this.rank=this.computeRank()}get diff(){return On[this.diffIdx]}update(t,e){const n=Math.min(t,rt.MAX_DT);this.clock+=n;const s=this.events;if(this.phase==="countdown"){this.cdT+=n;const c=Math.floor((this.cdT-.2)/1),h=c>=0&&c<3?3-c:this.cdT>=rt.COUNTDOWN?0:this.cdShown;h!==this.cdShown&&h>0&&s.push({type:"countdown",value:h}),this.cdShown=h,this.cdT>=rt.COUNTDOWN&&(this.phase="racing",s.push({type:"go",value:0}));return}this.time+=n;const r=this.phase==="finished",o=r?{steer:0,throttle:!1,brake:this.player.speed>0&&this.time-(this.finishTime??0)>1.2,drift:!1,boost:!1}:e,a=s.length;xx(this.player,o,this.track,this.diff,n,s);for(let c=a;c<s.length;c++)s[c].type==="gateOpen"?this.spinePasses++:s[c].type==="gateSealed"&&this.wrongSpine++;for(const c of this.rivals)Lh(c,this.track,this.diff,this.trackBonus,this.player.s,this.player.x,this.time,n);this.collide(n),r||this.progress();const l=this.computeRank();l!==this.rank&&(this.rank=l,s.push({type:"position",value:l}))}collide(t){const e=this.player;this.bumpCd=Math.max(0,this.bumpCd-t);for(const n of this.rivals){const s=n.s-e.s,r=e.x-n.x;if(Math.abs(s)<rt.CAR_DS&&Math.abs(r)<rt.CAR_DX){const o=r>=0?1:-1,a=(rt.CAR_DX-Math.abs(r)+.02)*.5;e.x+=o*a,n.x-=o*a*.6,e.vx+=o*.6,s>0?e.speed>n.speed&&(e.speed=Math.max(n.speed*.94,e.speed*.92)):n.speed*=.93,this.bumpCd<=0&&(this.bumpCd=.4,e.reserve=Math.max(0,e.reserve-rt.BUMP_PENALTY),e.cleanT=0,this.events.push({type:"bump",value:Math.min(1,Math.abs(e.speed-n.speed)/4e3+.3)}))}}}progress(){const t=this.track.length;this.maxS=Math.max(this.maxS,this.player.s);const e=Math.floor(this.maxS/(t/rt.CHECKPOINTS));for(;this.cpCount<e&&this.phase!=="finished";){this.cpCount++;const n=this.cpCount,s=(n-1)%rt.CHECKPOINTS+1,r=Math.floor((n-1)/rt.CHECKPOINTS),o=this.time-this.lapStart;if(s<rt.CHECKPOINTS)this.splits[r][s-1]=o,this.events.push({type:"checkpoint",value:o,text:String(s)});else{this.lapTimes.push(o),this.splits[r][rt.CHECKPOINTS-1]=o,this.lapStart=this.time;const a=r+1;a>=rt.LAPS?(this.finishTime=this.time,this.phase="finished",this.events.push({type:"finish",value:this.time})):(this.splits.push([]),this.events.push({type:"lap",value:o,text:String(a+1)}))}}}computeRank(){const t=this.finishTime;let e=1;for(const n of this.rivals)n.finish!==null&&t===null?e++:n.finish!==null&&t!==null?n.finish<t&&e++:t===null&&n.s>this.player.s&&e++;return e}get lap(){return Math.min(rt.LAPS,Math.floor(this.maxS/this.track.length)+1)}settle(){if(this.finishTime===null)return;let t=0;for(;this.rivals.some(n=>n.finish===null)&&t++<6e3;){this.time+=1/30;for(const n of this.rivals)Lh(n,this.track,this.diff,this.trackBonus,n.s,this.player.x,this.time,1/30)}const e=[{name:"JUNO (YOU)",time:this.finishTime,player:!0,place:0},...this.rivals.map(n=>({name:n.name,time:n.finish??1/0,player:!1,place:0}))];e.sort((n,s)=>n.time-s.time),e.forEach((n,s)=>{n.place=s+1}),this.results=e,this.rank=e.find(n=>n.player)?.place??4}}const Sx=["ROK","SAB","CIN"],Dh=[1,.85,.7,.55];class bx{constructor(t,e){L(this,"store",new dx);L(this,"audio",new Md);L(this,"input",new _x);L(this,"renderer");L(this,"r3d",null);L(this,"ui");L(this,"tracks",[]);L(this,"race",null);L(this,"state","menu");L(this,"trackIdx",0);L(this,"diffIdx",1);L(this,"raf",0);L(this,"last",0);L(this,"clock",0);L(this,"boostAmt",0);L(this,"flash",0);L(this,"shake",0);L(this,"attractS",0);L(this,"finishT",0);L(this,"scrapeCd",0);L(this,"perfAcc",0);L(this,"perfN",0);L(this,"scaleIdx",0);L(this,"musicStarted",!1);L(this,"reduced",!1);L(this,"lastSplit",null);L(this,"lastSplitClass","");L(this,"disposed",!1);L(this,"pausedFrom","racing");L(this,"lastInput",Ih);L(this,"demo");L(this,"glLost",!1);L(this,"frameMs",16);L(this,"qualityLocked",!1);this.canvas=t,this.demo=e.demo,this.qualityLocked=e.quality!==null;try{this.reduced=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches}catch{this.reduced=!1}const n=this.store.settings;let s="";if(e.want3d)try{this.r3d=new lx(t,e.quality??n.quality)}catch(r){console.warn("3D renderer failed, using the 2D view",r),s="notice.no3d",this.r3d=null;const o=t.cloneNode(!1);t.replaceWith(o),this.canvas=o}else s="notice.noWebgl";if(this.renderer=this.r3d??new Xd(this.canvas),this.trackIdx=n.lastTrack,this.diffIdx=n.lastDiff,this.ui=new mx(this.store,{onStart:(r,o)=>this.startRace(r,o),onResume:()=>this.resume(),onRestart:()=>this.restart(),onQuit:()=>this.quit(),onNext:()=>this.next(),onSettings:()=>this.applySettings(),onSound:r=>this.audio.blip(r),onTutorialDone:()=>{this.store.settings.tutorialSeen=!0,this.store.save(),this.ui.show("title")},track:r=>this.track(r)}),this.ui.selTrack=this.trackIdx,this.ui.selDiff=this.diffIdx,this.r3d){const r=this.r3d;this.ui.setGraphics("3d",r.activeLevel),r.onLevelChange=o=>this.ui.setGraphics("3d",o),r.onContext=o=>{this.glLost=o,o?(this.pause(),this.ui.notice(()=>bt("notice.glLost"),!1)):this.ui.notice(()=>bt("notice.glRestored"),!0)}}else this.ui.setGraphics("2d",null),this.ui.notice(()=>bt("notice.fallback2d",{reason:bt(s)}),!1);if(this.input.bindTouch(document.getElementById("touch")),this.input.onAction=r=>this.action(r),this.input.onFirstGesture=()=>this.gesture(),this.applySettings(),window.addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>this.visibility()),window.addEventListener("blur",()=>{!this.demo&&(this.state==="racing"||this.state==="countdown")&&this.pause()}),this.resize(),this.demo){this.ui.show(null),this.startRace(Math.max(0,Math.min(rn.length-1,e.demoTrack)),1);const r=this.race;if(r){r.cdT=rt.COUNTDOWN;const o=Math.round(e.demoAt*60);for(let a=0;a<o;a++)r.update(1/60,Ph(r,55,.35)),r.events.length=0;this.ui.countdown(""),r.phase!=="countdown"&&(this.state=r.phase==="finished"?"finishing":"racing"),r.phase==="finished"&&this.showResults(r)}}else{const r=new URLSearchParams(location.search).get("screen"),o=["title","setup","guide","settings","records"].includes(r??"");this.ui.show(o?r:n.tutorialSeen?"title":"tutorial")}}start(){this.last=performance.now();const t=e=>{this.disposed||(this.raf=requestAnimationFrame(t),this.tick(e))};this.raf=requestAnimationFrame(t)}dispose(){this.disposed=!0,cancelAnimationFrame(this.raf),this.audio.stopMusic(),this.store.flush(),this.renderer.dispose()}track(t){var e;return(e=this.tracks)[t]??(e[t]=Ed(rn[t]))}gesture(){this.audio.ensure(),this.audio.setVolume(this.store.settings.volume),this.audio.setMuted(this.store.settings.muted),this.audio.setMusic(this.store.settings.music),this.musicStarted||(this.musicStarted=!0,this.audio.startMusic(rn[this.trackIdx].hz))}applySettings(){const t=this.store.settings;this.audio.setVolume(t.volume),this.audio.setMuted(t.muted),this.audio.setMusic(t.music),document.body.classList.toggle("hc",t.highContrast),document.body.classList.toggle("rf",t.reducedFlash),this.qualityLocked||this.r3d?.setQuality(t.quality),this.store.save()}resize(){this.renderer.resize(Dh[this.scaleIdx])}visibility(){document.hidden?(this.audio.suspend(),!this.demo&&(this.state==="racing"||this.state==="countdown")&&this.pause()):(this.audio.resume(),this.last=performance.now())}startRace(t,e){this.gesture(),this.trackIdx=t,this.diffIdx=e,this.ui.selTrack=t,this.ui.selDiff=e;const n=this.store.settings;this.demo||(n.lastTrack=t,n.lastDiff=e,this.store.save());const s=this.track(t);this.race=new yx(s,e),this.state="countdown",this.boostAmt=0,this.flash=0,this.shake=0,this.finishT=0,this.lastSplit=null,this.lastSplitClass="",this.renderer.clearFx(),this.ui.buildProgress(s),this.ui.show(null),this.ui.showHud(!0),this.ui.clearMessage(),this.ui.countdown(""),this.input.reset(),this.input.captureGameKeys=!0,document.activeElement?.blur(),this.audio.duck(!1),this.audio.stopMusic(),this.audio.startMusic(rn[t].hz),this.ui.announce(bt("announce.start",{track:rn[t].name,count:rt.LAPS}))}restart(){this.state==="menu"||!this.race||this.startRace(this.trackIdx,this.diffIdx)}next(){const t=Math.min(rn.length-1,this.trackIdx+1);this.startRace(t,this.diffIdx)}quit(){this.race=null,this.state="menu",this.input.captureGameKeys=!1,this.ui.showHud(!1),this.ui.countdown(""),this.audio.duck(!1),this.audio.stopMusic(),this.audio.startMusic(110),this.ui.returnTo="title",this.ui.show("title")}pause(){this.state!=="racing"&&this.state!=="countdown"||(this.pausedFrom=this.state,this.state="paused",this.input.reset(),this.audio.duck(!0),this.ui.returnTo="pause",this.ui.show("pause"))}resume(){this.state!=="paused"||this.glLost||(this.state=this.pausedFrom==="countdown"?"countdown":"racing",this.ui.show(null),this.audio.duck(!1),this.last=performance.now(),document.activeElement?.blur())}action(t){if(!this.demo){if(t==="mute"){const e=this.store.settings;e.muted=!e.muted,this.applySettings(),this.ui.syncSettings(),this.state!=="menu"&&this.ui.message(bt(e.muted?"common:sound.off":"common:sound.on"),!1,900);return}if(t==="restart"){(this.state==="racing"||this.state==="countdown"||this.state==="paused"||this.state==="finishing"||this.state==="results")&&this.restart();return}switch(this.state){case"racing":case"countdown":this.pause();break;case"paused":this.ui.current==="pause"?this.resume():this.ui.show("pause");break;case"menu":{const e=this.ui.current;e==="tutorial"?(this.store.settings.tutorialSeen=!0,this.store.save(),this.ui.show("title")):e&&e!=="title"&&this.ui.show("title");break}}}}tick(t){const e=Math.min(.25,(t-this.last)/1e3);this.last=t;const n=Math.min(e,rt.MAX_DT);if(this.frameMs+=(e*1e3-this.frameMs)*.05,window.__nodFrameMs=this.frameMs,this.clock+=n,this.perf(e),this.scrapeCd>0&&(this.scrapeCd-=n),this.state==="menu"||!this.race){this.attractS+=6800*n,this.audio.engine(0,!1,!1,!1),this.renderer.render(this.attractFrame(n));return}const s=this.race,r=this.state;if(r==="racing"||r==="countdown"||r==="finishing"){let a=r==="racing"?this.input.sample(n):Ih;this.demo&&r==="racing"&&(a=Ph(s,55,.35)),this.lastInput=a,s.update(n,a),this.handleEvents(s.events.splice(0)),this.boostAmt+=((s.player.boosting?1:0)-this.boostAmt)*Math.min(1,5*n),this.flash=Math.max(0,this.flash-n*11),this.shake*=Math.exp(-5*n),r==="countdown"&&s.phase==="racing"&&(this.state="racing"),r==="racing"&&s.phase==="finished"&&(this.state="finishing",this.finishT=0,this.input.captureGameKeys=!1),this.state==="finishing"&&(this.finishT+=n,this.finishT>3&&this.showResults(s)),this.audio.engine(Math.abs(s.player.speed)/rt.MAX_SPEED,a.throttle,s.player.boosting,!0)}else this.audio.engine(0,!1,!1,!1);const o=this.state==="paused"||this.state==="results";this.renderer.render(this.raceFrame(s,o?0:n)),(this.state==="racing"||this.state==="finishing"||this.state==="countdown")&&this.updateHud(s)}perf(t){if(this.renderer.kind!=="2d"||(this.perfAcc+=t,++this.perfN<40))return;const e=this.perfAcc/this.perfN*1e3;this.perfAcc=0,this.perfN=0,e>21&&this.scaleIdx<Dh.length-1?(this.scaleIdx++,this.resize()):e<12&&this.scaleIdx>0&&(this.scaleIdx--,this.resize())}shakeOffset(){if(!this.store.settings.shake||this.shake<.2)return[0,0];const e=this.renderer.kind==="2d"?this.canvas.height:720,n=(this.reduced?.4:1)*this.shake*(e/720);return[(Math.random()-.5)*2*n,(Math.random()-.5)*2*n]}baseFrame(t,e,n){const s=this.store.settings,[r,o]=this.shakeOffset(),a=On[this.diffIdx].threshold;return{track:t,trackIdx:e,boostAmt:this.boostAmt,time:this.clock,dt:n,gateText:bt("world.gateSealed",{pct:ni(a/100)}),threshold:a,flash:this.flash,shakeX:r,shakeY:o,highContrast:s.highContrast,reducedFlash:s.reducedFlash,speedLines:s.speedLines,reducedMotion:this.reduced}}attractFrame(t){const e=this.ui.current==="setup"?this.ui.selTrack:0,n=this.track(e),s=this.renderer.kind==="3d"?.25+Math.sin(this.clock*.21)*.2:Math.sin(this.clock*.5)*.45;return{...this.baseFrame(n,e,t),s:this.attractS,x:s,speedPct:.57,steer:Math.cos(this.clock*.21)*.1,vx:Math.cos(this.clock*.21)*.04,drifting:!1,boosting:!1,braking:!1,rivals:[],gateOpen:!0,boostAmt:0,cinematic:!0}}raceFrame(t,e){const n=t.player,s=On[t.diffIdx],r=this.lastInput;return{...this.baseFrame(t.track,this.trackIdx,e),s:n.s,x:n.x,speedPct:Math.max(0,n.speed)/rt.MAX_SPEED,steer:r.steer,vx:n.vx,drifting:n.drifting,boosting:n.boosting,braking:r.brake&&n.speed>0||t.phase==="finished",rivals:t.rivals,gateOpen:n.reserve>=s.threshold||n.spineMode,cinematic:!1}}updateHud(t){const e=t.player,n=On[t.diffIdx],s=t.track.length,r=Td(t.track,e.s)*.0074,o=e.spineMode?"in":e.reserve>=n.threshold?"open":"sealed",a=3*s,l=[{code:"JUN",s:Math.min(e.s,a),speed:e.speed,me:!0,fin:t.finishTime},...t.rivals.map((u,d)=>({code:Sx[d],s:Math.min(u.s,a),speed:u.speed,me:!1,fin:u.finish}))];l.sort((u,d)=>u.fin!==null&&d.fin!==null?u.fin-d.fin:u.fin!==null?-1:d.fin!==null?1:d.s-u.s);const c=l[0],h=l.map((u,d)=>{let f=null;if(d>0&&u.fin!==null&&c.fin!==null)f=u.fin-c.fin;else if(d>0){const g=Math.max(5e3,(u.speed+c.speed)/2);f=(c.s-u.s)/g}return{code:u.code,gap:f,me:u.me}});this.ui.hud({pos:t.rank,lap:t.lap,time:t.time,split:this.lastSplit,splitClass:this.lastSplitClass,speed:Math.round(Math.abs(e.speed)*(e.spineMode?rt.SPINE_ADVANCE:1)*rt.KMH),reserve:e.reserve,threshold:n.threshold,boosting:e.boosting,spine:o,spineDist:e.spineMode?null:r<700?Math.round(r/10)*10:null,dots:[{p:Math.min(e.s,a)%s/s,me:!0},...t.rivals.map(u=>({p:Math.min(u.s,a)%s/s,me:!1}))],tower:h})}handleEvents(t){const e=this.race;if(!e)return;const s=e.player.x>=0?1:-1;for(const r of t)switch(r.type){case"countdown":this.ui.countdown(Xe(r.value)),this.audio.countdown(r.value);break;case"go":this.ui.countdown(bt("hud.go")),this.audio.countdown(0),window.setTimeout(()=>this.state!=="menu"&&this.ui.countdown(""),800),this.ui.message(bt("messages.spineHint",{pct:ni(On[e.diffIdx].threshold/100)}),!1,4200,!0);break;case"checkpoint":{const o=Number(r.text),a=this.store.record(this.trackIdx,this.diffIdx).bestSplits[o-1];let l=null;if(this.lastSplitClass="",a!==void 0){const c=r.value-a;l=c,this.lastSplitClass=c>0?"up":"down"}this.lastSplit={kind:"split",n:o,time:r.value,delta:l},this.ui.message(bt("messages.checkpoint",{n:o}),!1,1400),this.ui.announce(bt("announce.checkpoint",{n:o,count:Math.round(r.value*10)/10,seconds:xi(r.value,1)})),this.audio.chime();break}case"lap":this.lastSplit={kind:"lap",n:Number(r.text)-1,time:r.value,delta:null},this.lastSplitClass="",this.ui.message(Number(r.text)===rt.LAPS?bt("messages.finalLap"):bt("messages.lap",{n:Number(r.text)}),!1,1600),this.ui.announce(bt("announce.lap",{done:Number(r.text)-1,next:Number(r.text),count:Math.round(r.value*10)/10,seconds:xi(r.value,1)})),this.audio.lap();break;case"finish":this.ui.message(bt("messages.finish"),!1,2400),this.audio.finish(e.computeRank()<=2),this.ui.announce(bt("announce.finish",{pos:e.computeRank()}));break;case"wall":this.audio.thud(r.value),this.shake=Math.max(this.shake,6+r.value*10),this.flash=1,this.renderer.sparks(s,18+Math.round(r.value*22));break;case"scrape":this.scrapeCd<=0&&(this.scrapeCd=.07,this.audio.scrape(r.value),this.renderer.sparks(s,4),this.shake=Math.max(this.shake,2.5));break;case"rail":this.audio.thud(.25),this.shake=Math.max(this.shake,3),this.renderer.sparks(s,6);break;case"bump":this.audio.thud(r.value*.7),this.shake=Math.max(this.shake,4+r.value*5),this.renderer.sparks(s,8);break;case"gateOpen":this.audio.gateOpen(),this.ui.message(bt("hud.spineOpen"),!1,1200),this.ui.announce(bt("announce.gateOpen"));break;case"gateSealed":this.audio.gateSealed(),this.audio.thud(1),this.shake=16,this.flash=1,this.renderer.sparks(s,30),this.ui.message(bt("messages.spineSealed"),!0,1800),this.ui.announce(bt("announce.gateSealed"));break;case"boostStart":this.audio.boost();break;case"position":this.ui.announce(bt("announce.position",{pos:r.value,total:4}));break}}showResults(t){t.settle(),this.state="results",this.input.captureGameKeys=!1;const e=t.results.find(o=>o.player)?.place??t.rank;let n=0;t.lapTimes.forEach((o,a)=>{o<t.lapTimes[n]&&(n=a)});const s=t.finishTime??t.time,r=this.demo?{total:!1,lap:!1,pos:!1}:this.store.submit(this.trackIdx,this.diffIdx,s,t.lapTimes,t.splits[n]??[],e);this.ui.showHud(!1),this.ui.showResults({trackIdx:this.trackIdx,rows:t.results,place:e,laps:t.lapTimes,total:s,newBest:r,hasNext:this.trackIdx<rn.length-1}),this.ui.announce(bt("announce.results",{pos:e,time:mn(s)}))}}function qo(i){document.querySelectorAll(".screen").forEach(n=>n.hidden=!0);const t=document.getElementById("fatalText");t&&Qa(t,`mystical-western-overdrive:${i}`);const e=document.getElementById("s-fatal");e&&(e.hidden=!1)}function Ex(){try{const t=document.createElement("canvas").getContext("webgl2");return t?(t.getExtension("WEBGL_lose_context")?.loseContext(),!0):!1}catch{return!1}}async function wx(){try{await xd({ns:"mystical-western-overdrive",files:Object.assign({"../../../i18n/locales/mystical-western-overdrive/ar.json":()=>se(()=>import("./ar-rxHeZJtJ.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/de.json":()=>se(()=>import("./de-DJUMBmR_.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/en.json":()=>se(()=>import("./en-BjSXp0Qc.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/es.json":()=>se(()=>import("./es-B5rc_yUs.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/fr.json":()=>se(()=>import("./fr-_5VrVEhu.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/hi.json":()=>se(()=>import("./hi-CTQ8IYvR.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/hy.json":()=>se(()=>import("./hy-MmJmBXAM.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/it.json":()=>se(()=>import("./it-B_dQToQC.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/ja.json":()=>se(()=>import("./ja-DPhupA_W.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/ko.json":()=>se(()=>import("./ko-CAeEWKfs.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/pt.json":()=>se(()=>import("./pt-BPyAElhR.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/ru.json":()=>se(()=>import("./ru-Pz61gkYw.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/tr.json":()=>se(()=>import("./tr-DggIPW5v.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/uk.json":()=>se(()=>import("./uk-BgS01HPh.js"),[],import.meta.url),"../../../i18n/locales/mystical-western-overdrive/zh-CN.json":()=>se(()=>import("./zh-CN-DtLsRPYm.js"),[],import.meta.url)}),switcher:"none"}),ad("meta.title"),ld("description","meta.description")}catch(s){console.error("i18n failed to load; continuing in English",s)}const i=document.getElementById("view");if(!i){qo("fatal.noView");return}const t=new URLSearchParams(location.search),e=t.get("renderer")!=="2d"&&Ex();if(!e&&!document.createElement("canvas").getContext("2d")){qo("fatal.noCanvas");return}let n;try{n=new bx(i,{want3d:e,demo:t.get("demo")==="1",demoTrack:Number(t.get("track")??0)||0,quality:["low","medium","high"].find(s=>s===t.get("quality"))??null,demoAt:Math.max(0,Math.min(600,Number(t.get("at")??9)||0))})}catch(s){console.error(s),qo("fatal.failed");return}n.start(),window.addEventListener("pagehide",()=>n.dispose(),{once:!0})}function Tx(){const i=document.fonts;if(!i?.load)return Promise.resolve();const t=Promise.all(['400 40px "Rye"','600 40px "Zilla Slab"','700 40px "Zilla Slab"'].map(e=>i.load(e).catch(()=>[])));return Promise.race([t,new Promise(e=>setTimeout(e,1500))])}const Nh=()=>void wx();Tx().then(Nh,Nh);
