(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const kf="modulepreload",Of=function(n,t){return new URL(n,t).href},fc={},pe=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=Promise.allSettled(e.map(l=>{if(l=Of(l,i),l in fc)return;fc[l]=!0;const h=l.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!i)for(let g=o.length-1;g>=0;g--){const x=o[g];if(x.href===l&&(!h||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":kf,h||(d.as="script"),d.crossOrigin="",d.href=l,c&&d.setAttribute("nonce",c),document.head.appendChild(d),h)return new Promise((g,x)=>{d.addEventListener("load",g),d.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},gi=Object.freeze([{code:"hy",native:"Հայերեն",english:"Armenian",dir:"ltr",primary:!0},{code:"ru",native:"Русский",english:"Russian",dir:"ltr",primary:!0},{code:"en",native:"English",english:"English",dir:"ltr",primary:!0},{code:"es",native:"Español",english:"Spanish",dir:"ltr"},{code:"fr",native:"Français",english:"French",dir:"ltr"},{code:"de",native:"Deutsch",english:"German",dir:"ltr"},{code:"pt",native:"Português",english:"Portuguese",dir:"ltr"},{code:"it",native:"Italiano",english:"Italian",dir:"ltr"},{code:"tr",native:"Türkçe",english:"Turkish",dir:"ltr"},{code:"zh-CN",native:"简体中文",english:"Chinese (Simplified)",dir:"ltr"},{code:"ja",native:"日本語",english:"Japanese",dir:"ltr"},{code:"ko",native:"한국어",english:"Korean",dir:"ltr"},{code:"ar",native:"العربية",english:"Arabic",dir:"rtl"},{code:"hi",native:"हिन्दी",english:"Hindi",dir:"ltr"},{code:"uk",native:"Українська",english:"Ukrainian",dir:"ltr"}]),Jn="en",dc=Object.freeze(gi.map(n=>n.code)),nu="mw:lang";function ds(n){if(!n)return null;const t=String(n).trim(),e=dc.find(s=>s.toLowerCase()===t.toLowerCase());if(e)return e;const i=t.toLowerCase().split(/[-_]/)[0];return i==="zh"?/tw|hk|mo|hant/i.test(t)?null:"zh-CN":dc.find(s=>s.toLowerCase()===i)??null}function Bf(n){return gi.find(t=>t.code===n)??gi.find(t=>t.code===Jn)}const Hf=new Set(["zero","one","two","few","many","other"]),Ul=new Map,po=new Map,Pa=new Set,Da=new Set;let Fn=Jn,iu="common",pc=null;const mo=(n,t)=>`${n}|${t}`,Vf=n=>ds(n.split("/").pop().replace(/\.json$/,""));function La(n,t){const e=new Map;for(const[i,s]of Object.entries(t)){const r=Vf(i);r&&e.set(r,s)}Ul.set(n,e)}async function mc(n,t){if(po.has(mo(n,t)))return;const e=Ul.get(n)?.get(t);if(!e)return;const i=await e();po.set(mo(n,t),i.default??i)}const su=n=>Promise.all([...Ul.keys()].flatMap(t=>[mc(t,Jn),mc(t,n)]));function Gf(){try{const t=ds(new URLSearchParams(location.search).get("lang"));if(t)return t}catch{}try{const t=ds(localStorage.getItem(nu));if(t)return t}catch{}const n=typeof navigator<"u"?[...navigator.languages??[],navigator.language]:[];for(const t of n){const e=ds(t);if(e)return e}return Jn}function ru(n){if(typeof document>"u")return;const t=document.documentElement;t.lang=n,t.dir=Bf(n).dir,t.dataset.lang=n}function Wf(n={}){for(const[e,i]of Object.entries(n.namespaces??{}))La(e,i);n.defaultNamespace&&(iu=n.defaultNamespace);const t=ds(n.lang)??Gf();return pc=su(t).then(()=>{Fn=t,ru(t)}),pc}const zo=()=>Fn;async function ou(n){const t=ds(n);if(t){await su(t),Fn=t;try{localStorage.setItem(nu,t)}catch{}ru(t);for(const e of[...Pa])try{e(t)}catch(i){console.error(i)}}}function rr(n){return Pa.add(n),()=>Pa.delete(n)}function gc(n,t){if(!n)return;if(t in n)return n[t];let e=n;for(const i of t.split("."))if(e&&typeof e=="object"&&i in e)e=e[i];else return;return e}const Xf=n=>!!n&&typeof n=="object"&&"other"in n&&Object.keys(n).every(t=>Hf.has(t)),vc=new Map;function qf(n,t){let e=vc.get(n);return e||(e=new Intl.PluralRules(n),vc.set(n,e)),e.select(t)}function xc(n,t){return t?n.replace(/\{(\w+)\}/g,(e,i)=>{if(!(i in t))return e;const s=t[i];return typeof s=="number"?Qe(s,Math.abs(s)>=1e4?{}:{useGrouping:!1}):String(s)}):n}function _c(n,t,e){if(typeof t=="string")return xc(t,e);if(Xf(t)){const i=Number(e?.count??0),s=t[qf(n,i)]??t.other;return xc(s,e)}}function yc(n,t){const e=`${t}:${n}`;Da.has(e)||(Da.add(e),t===Jn&&console.warn(`[i18n] missing key "${n}"`))}function ei(n,t){const e=n.indexOf(":"),i=e>0?n.slice(0,e):iu,s=e>0?n.slice(e+1):n,r=_c(Fn,gc(po.get(mo(i,Fn)),s),t);if(r!==void 0)return r;Fn!==Jn&&yc(`${i}:${s}`,Fn);const o=_c(Jn,gc(po.get(mo(i,Jn)),s),t);return o!==void 0?o:(yc(`${i}:${s}`,Jn),s)}function Yf(n){return(t,e)=>ei(t.includes(":")?t:`${n}:${t}`,e)}const Mc=new Map;function Qe(n,t={}){const e=`${Fn}|${JSON.stringify(t)}`;let i=Mc.get(e);return i||(i=new Intl.NumberFormat(Fn,t),Mc.set(e,i)),i.format(n)}typeof window<"u"&&(window.__i18n={get lang(){return Fn},missing:Da,locales:gi,setLang:ou,t:ei});const Ia=new WeakMap,Ua=new Set,au=new Map;function zl(n){let t=Ia.get(n);return t||(t={},Ia.set(n,t),Ua.add(new WeakRef(n))),t}function To(n,t){if(t.text&&(n.textContent=ei(t.text.key,t.text.params)),t.html&&n instanceof Element&&(n.innerHTML=ei(t.html.key,t.html.params)),t.attrs&&n instanceof Element)for(const[e,i]of t.attrs)n.setAttribute(e,ei(i.key,i.params))}function lu(n,t,e){const i=zl(n);return i.text={key:t,params:e},i.html=void 0,To(n,i),n}function $f(n,t,e){const i=zl(n);return i.html={key:t,params:e},i.text=void 0,To(n,i),n}function cu(n,t,e,i){const s=zl(n);return(s.attrs??=new Map).set(t,{key:e,params:i}),To(n,s),n}function jf(n){const t=au.get(n);if(!t)return;const e=document.querySelector(`meta[name="${n}"], meta[property="${n}"]`);e&&(e.content=ei(t.key,t.params))}function Zf(n){const t=n.getAttribute("data-i18n-params");if(t)try{return JSON.parse(t)}catch{return}}function Kf(n=document){const t=n instanceof Element?[n,...n.querySelectorAll("*")]:[...n.querySelectorAll("*")];for(const e of t){const i=e.getAttribute("data-i18n"),s=e.getAttribute("data-i18n-html"),r=e.getAttribute("data-i18n-attr");if(!i&&!s&&!r)continue;const o=Zf(e);if(i&&lu(e,i,o),s&&$f(e,s,o),r)for(const a of r.split(";")){const c=a.indexOf(":");c>0&&cu(e,a.slice(0,c).trim(),a.slice(c+1).trim(),o)}}}function Jf(){for(const n of[...Ua]){const t=n.deref(),e=t&&Ia.get(t);if(!t||!e){Ua.delete(n);continue}To(t,e)}for(const n of au.keys())jf(n)}typeof window<"u"&&rr(Jf);const Yi=(n,t,e,i=-90)=>{const s=[];for(let r=0;r<10;r++){const o=(i+r*36)*Math.PI/180,a=r%2?e*.4:e;s.push(`${(n+a*Math.cos(o)).toFixed(2)},${(t+a*Math.sin(o)).toFixed(2)}`)}return`<polygon points="${s.join(" ")}"/>`},wr=(n,t,e)=>`<rect width="30" height="20" fill="${n}"/><rect y="6.67" width="30" height="6.67" fill="${t}"/><rect y="13.33" width="30" height="6.67" fill="${e}"/>`,wc=(n,t,e)=>`<rect width="30" height="20" fill="${t}"/><rect width="10" height="20" fill="${n}"/><rect x="20" width="10" height="20" fill="${e}"/>`,za={hy:wr("#D90012","#0033A0","#F2A800"),ru:wr("#FFFFFF","#0039A6","#D52B1E"),en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>',es:'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',fr:wc("#002395","#FFFFFF","#ED2939"),de:wr("#000000","#DD0000","#FFCE00"),pt:'<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>',it:wc("#009246","#FFFFFF","#CE2B37"),tr:`<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${Yi(17.6,10,2.4,180)}</g>`,"zh-CN":`<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${Yi(5,5,3)}${Yi(10,2,1,-60)}${Yi(12,4,1,-80)}${Yi(12,7,1,-100)}${Yi(10,9,1,-120)}</g>`,ja:'<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',ko:'<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>',ar:'<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>',hi:`${wr("#FF9933","#FFFFFF","#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,uk:'<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>'};function Sc(n,{width:t=21,height:e=14,title:i=""}={}){const s=za[n]??za.en,r=i?`<title>${i}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${t}" height="${e}" role="img" aria-hidden="${i?"false":"true"}">${r}<clipPath id="f-${n}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${n})">${s}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`}Object.freeze(Object.keys(za));const Qf=`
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
`,t0='<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',e0='<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let bc=!1,n0=0;function i0(){if(bc||typeof document>"u")return;bc=!0;const n=document.createElement("style");n.id="lsw-style",n.textContent=Qf,document.head.append(n)}function Ec(n,t={}){i0();const e=`lsw-${++n0}`,i=document.createElement("div");i.className=`lsw${t.className?` ${t.className}`:""}`,i.dataset.variant=t.variant??"pill",i.dataset.placement=t.placement??"down",i.dataset.align=t.align??"end",i.setAttribute("translate","no");const s=document.createElement("button");s.type="button",s.className="lsw-btn",s.setAttribute("aria-haspopup","listbox"),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",`${e}-list`);const r=document.createElement("ul");r.className="lsw-list",r.id=`${e}-list`,r.setAttribute("role","listbox"),r.tabIndex=-1;const o=gi.map((v,_)=>{const A=document.createElement("li");return A.className="lsw-opt",A.id=`${e}-${v.code}`,A.setAttribute("role","option"),A.setAttribute("lang",v.code),A.setAttribute("dir",v.dir),A.dataset.code=v.code,A.innerHTML=`${Sc(v.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${e0}`,A.querySelector(".lsw-native").textContent=v.native,A.querySelector(".lsw-english").textContent=v.english,A.addEventListener("click",()=>g(v.code)),A.addEventListener("pointermove",()=>u(_,!1)),A}),a=gi.filter(v=>v.primary).length;o.forEach((v,_)=>{if(r.append(v),_===a-1){const A=document.createElement("li");A.className="lsw-sep",A.setAttribute("role","presentation"),r.append(A)}}),i.append(s,r),n.append(i);let c=!1,l=0;function h(){const v=zo(),_=gi.find(y=>y.code===v),A=t.variant==="compact"?`<span class="lsw-code">${v.split("-")[0]}</span>`:`<span class="lsw-name" lang="${v}"></span>`;s.innerHTML=`${Sc(v)}${A}${t0}`,s.querySelector(".lsw-name")?.append(_.native),s.setAttribute("aria-label",`${ei("common:language.label")}: ${_.native}`),s.title=ei("common:language.change"),r.setAttribute("aria-label",ei("common:language.label"));for(const y of o)y.setAttribute("aria-selected",String(y.dataset.code===v))}function u(v,_=!0){l=(v+o.length)%o.length,o.forEach((A,y)=>y===l?A.setAttribute("data-focus",""):A.removeAttribute("data-focus")),r.setAttribute("aria-activedescendant",o[l].id),_&&o[l].scrollIntoView({block:"nearest"})}function f(v,_=!0){c!==v&&(c=v,s.setAttribute("aria-expanded",String(c)),c?(i.setAttribute("data-open",""),u(Math.max(0,o.findIndex(A=>A.dataset.code===zo()))),r.focus({preventScroll:!0}),document.addEventListener("pointerdown",d,!0)):(i.removeAttribute("data-open"),document.removeEventListener("pointerdown",d,!0),_&&s.focus({preventScroll:!0})))}function d(v){i.contains(v.target)||f(!1,!1)}function g(v){f(!1),v!==zo()&&ou(v)}const x=v=>v.stopPropagation();i.addEventListener("keyup",x),s.addEventListener("click",()=>f(!c)),s.addEventListener("keydown",v=>{v.stopPropagation(),(v.key==="ArrowDown"||v.key==="ArrowUp")&&(v.preventDefault(),f(!0))});let m="",p=0;r.addEventListener("keydown",v=>{switch(v.stopPropagation(),v.key){case"ArrowDown":v.preventDefault(),u(l+1);break;case"ArrowUp":v.preventDefault(),u(l-1);break;case"Home":v.preventDefault(),u(0);break;case"End":v.preventDefault(),u(o.length-1);break;case"Enter":case" ":v.preventDefault(),g(o[l].dataset.code);break;case"Escape":v.preventDefault(),f(!1);break;case"Tab":f(!1,!1);break;default:if(v.key.length===1&&!v.ctrlKey&&!v.metaKey&&!v.altKey){const _=performance.now();m=_-p>700?v.key.toLowerCase():m+v.key.toLowerCase(),p=_;const A=gi.findIndex(y=>y.native.toLowerCase().startsWith(m)||y.english.toLowerCase().startsWith(m)||y.code.toLowerCase().startsWith(m));A>=0&&u(A)}}}),h();const M=rr(h);return()=>{M(),document.removeEventListener("pointerdown",d,!0),i.remove()}}const s0=`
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
`;if(typeof document<"u"&&!document.getElementById("i18n-typography")){const n=document.createElement("style");n.id="i18n-typography",n.textContent=s0,document.head.prepend(n)}const r0=Object.assign({"../locales/common/ar.json":()=>pe(()=>import("./ar-zUXRTJsN.js"),[],import.meta.url),"../locales/common/de.json":()=>pe(()=>import("./de-BeP7f2kb.js"),[],import.meta.url),"../locales/common/en.json":()=>pe(()=>import("./en-BOwkj4Z-.js"),[],import.meta.url),"../locales/common/es.json":()=>pe(()=>import("./es-xAeaPNVF.js"),[],import.meta.url),"../locales/common/fr.json":()=>pe(()=>import("./fr-BA7svgP9.js"),[],import.meta.url),"../locales/common/hi.json":()=>pe(()=>import("./hi-CF1glos2.js"),[],import.meta.url),"../locales/common/hy.json":()=>pe(()=>import("./hy-Sk03C4kV.js"),[],import.meta.url),"../locales/common/it.json":()=>pe(()=>import("./it-BEHj9Pnh.js"),[],import.meta.url),"../locales/common/ja.json":()=>pe(()=>import("./ja-DZo6TSuj.js"),[],import.meta.url),"../locales/common/ko.json":()=>pe(()=>import("./ko-B4g5RuwU.js"),[],import.meta.url),"../locales/common/pt.json":()=>pe(()=>import("./pt-RqQvNGyl.js"),[],import.meta.url),"../locales/common/ru.json":()=>pe(()=>import("./ru-B5TwxW41.js"),[],import.meta.url),"../locales/common/tr.json":()=>pe(()=>import("./tr-CpcU-Yt3.js"),[],import.meta.url),"../locales/common/uk.json":()=>pe(()=>import("./uk-Cbae7HG-.js"),[],import.meta.url),"../locales/common/zh-CN.json":()=>pe(()=>import("./zh-CN-CSItBRcm.js"),[],import.meta.url)});async function o0(n){La("common",r0);for(const[e,i]of Object.entries(n.extra??{}))La(e,i);await Wf({namespaces:{[n.ns]:n.files},defaultNamespace:n.ns}),Kf(document);const t=document.getElementById("arcade-back");t&&(lu(t,"common:nav.arcadeShort"),cu(t,"aria-label","common:nav.backToArcade"))}const Q=Yf("saltcrown");function a0(){return o0({ns:"saltcrown",files:Object.assign({"../../../i18n/locales/saltcrown/ar.json":()=>pe(()=>import("./ar-pcZ8lP4Y.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/de.json":()=>pe(()=>import("./de-DbuDvHTz.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/en.json":()=>pe(()=>import("./en-DWZ4iErf.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/es.json":()=>pe(()=>import("./es-Zjzn9FHp.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/fr.json":()=>pe(()=>import("./fr-DPgBVrG8.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/hi.json":()=>pe(()=>import("./hi-DJuRQjQV.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/hy.json":()=>pe(()=>import("./hy-wpSJ7H-4.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/it.json":()=>pe(()=>import("./it-BkhvJvo6.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/ja.json":()=>pe(()=>import("./ja-DDIECjIL.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/ko.json":()=>pe(()=>import("./ko-BouRwxQE.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/pt.json":()=>pe(()=>import("./pt-BQ0s0iBi.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/ru.json":()=>pe(()=>import("./ru-D84xAWV3.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/tr.json":()=>pe(()=>import("./tr-BXwyb4lV.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/uk.json":()=>pe(()=>import("./uk-b4zTbTKo.js"),[],import.meta.url),"../../../i18n/locales/saltcrown/zh-CN.json":()=>pe(()=>import("./zh-CN-vvs2ZwXl.js"),[],import.meta.url)})})}class l0{held=new Set;pressed=[];dx=0;dy=0;wheel=0;spy=!1;drag=null;canvas;active=!1;onUnlock=()=>{};constructor(t){this.canvas=t,window.addEventListener("keydown",i=>{i.ctrlKey||i.metaKey||i.altKey||(this.active&&["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),i.repeat||this.pressed.push(i.code),this.held.add(i.code))}),window.addEventListener("keyup",i=>this.held.delete(i.code)),window.addEventListener("blur",()=>this.release()),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("pointerdown",i=>{if(this.active){if(i.button===2){this.spy=!0;return}if(document.pointerLockElement===t){this.pressed.push("Fire");return}t.setPointerCapture(i.pointerId),this.drag={id:i.pointerId,x:i.clientX,y:i.clientY,moved:0}}}),t.addEventListener("pointermove",i=>{document.pointerLockElement===t?(this.dx+=i.movementX,this.dy+=i.movementY):this.drag&&i.pointerId===this.drag.id&&(this.dx+=i.clientX-this.drag.x,this.dy+=i.clientY-this.drag.y,this.drag.moved+=Math.abs(i.clientX-this.drag.x)+Math.abs(i.clientY-this.drag.y),this.drag.x=i.clientX,this.drag.y=i.clientY)});const e=i=>{i.button===2&&(this.spy=!1),!(!this.drag||i.pointerId!==this.drag.id)&&(this.drag.moved<6&&i.pointerType==="mouse"&&this.active&&this.lock(),this.drag=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",i=>{this.wheel+=Math.sign(i.deltaY),i.preventDefault()},{passive:!1}),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement!==t&&this.onUnlock()})}get locked(){return document.pointerLockElement===this.canvas}lock(){try{Promise.resolve(this.canvas.requestPointerLock?.()).catch(()=>{})}catch{}}unlock(){this.locked&&document.exitPointerLock()}down(...t){return t.some(e=>this.held.has(e))}hold(t,e){e?this.held.add(t):this.held.delete(t)}press(t){this.pressed.push(t)}drain(){return this.pressed.splice(0)}release(){this.held.clear(),this.spy=!1,this.drag=null}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nl="170",c0=0,Tc=1,h0=2,Fl=1,hu=2,Kn=3,Si=0,en=1,ze=2,ni=0,Bi=1,vs=2,Ac=3,Cc=4,u0=5,Ii=100,f0=101,d0=102,p0=103,m0=104,g0=200,v0=201,x0=202,_0=203,Na=204,Fa=205,y0=206,M0=207,w0=208,S0=209,b0=210,E0=211,T0=212,A0=213,C0=214,ka=0,go=1,Oa=2,xs=3,Ba=4,Ha=5,Va=6,Ga=7,uu=0,R0=1,P0=2,yi=0,D0=1,L0=2,I0=3,U0=4,z0=5,N0=6,F0=7,fu=300,_s=301,ys=302,vo=303,Wa=304,Ao=306,Ms=1e3,vi=1001,Xa=1002,xn=1003,k0=1004,Sr=1005,Ln=1006,No=1007,xi=1008,si=1009,du=1010,pu=1011,hr=1012,kl=1013,Hi=1014,In=1015,Bn=1016,Ol=1017,Bl=1018,ws=1020,mu=35902,gu=1021,vu=1022,Un=1023,xu=1024,_u=1025,ps=1026,Ss=1027,Co=1028,Hl=1029,yu=1030,Vl=1031,Gl=1033,io=33776,so=33777,ro=33778,oo=33779,qa=35840,Ya=35841,$a=35842,ja=35843,Za=36196,Ka=37492,Ja=37496,Qa=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,ll=37817,cl=37818,hl=37819,ul=37820,fl=37821,ao=36492,dl=36494,pl=36495,Mu=36283,ml=36284,gl=36285,vl=36286,O0=3200,B0=3201,wu=0,H0=1,mi="",an="srgb",Rs="srgb-linear",Ro="linear",xe="srgb",$i=7680,Rc=519,V0=512,G0=513,W0=514,Su=515,X0=516,q0=517,Y0=518,$0=519,Pc=35044,j0=35048,Dc="300 es",Qn=2e3,xo=2001;class Ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fo=Math.PI/180,xl=180/Math.PI;function Ds(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Xe(n,t,e){return Math.max(t,Math.min(e,n))}function Z0(n,t){return(n%t+t)%t}function ko(n,t,e){return(1-e)*n+e*t}function Ws(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,i,s,r,o,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],M=s[1],v=s[4],_=s[7],A=s[2],y=s[5],w=s[8];return r[0]=o*x+a*M+c*A,r[3]=o*m+a*v+c*y,r[6]=o*p+a*_+c*w,r[1]=l*x+h*M+u*A,r[4]=l*m+h*v+u*y,r[7]=l*p+h*_+u*w,r[2]=f*x+d*M+g*A,r[5]=f*m+d*v+g*y,r[8]=f*p+d*_+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oo.makeScale(t,e)),this}rotate(t){return this.premultiply(Oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Oo=new ee;function bu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function K0(){const n=_o("canvas");return n.style.display="block",n}const Lc={};function er(n){n in Lc||(Lc[n]=!0,console.warn(n))}function J0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Q0(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function td(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const le={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(n.r=ii(n.r),n.g=ii(n.g),n.b=ii(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(n.r=ms(n.r),n.g=ms(n.g),n.b=ms(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mi?Ro:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Ic=[.64,.33,.3,.6,.15,.06],Uc=[.2126,.7152,.0722],zc=[.3127,.329],Nc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[Rs]:{primaries:Ic,whitePoint:zc,transfer:Ro,toXYZ:Nc,fromXYZ:Fc,luminanceCoefficients:Uc,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Ic,whitePoint:zc,transfer:xe,toXYZ:Nc,fromXYZ:Fc,luminanceCoefficients:Uc,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});let ji;class ed{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=_o("canvas")),ji.width=t.width,ji.height=t.height;const i=ji.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_o("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nd=0;class Eu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bo(s[o].image)):r.push(Bo(s[o]))}else r=Bo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Bo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ed.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let id=0;class je extends Ps{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,i=vi,s=vi,r=Ln,o=xi,a=Un,c=si,l=je.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Ds(),this.name="",this.source=new Eu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=fu;je.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,i=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(d+1)/2,A=(p+1)/2,y=(h+f)/4,w=(u+x)/4,C=(g+m)/4;return v>_&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=y/i,r=w/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=y/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=C/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sd extends Ps{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new je(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Eu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends sd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Tu extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rd extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const A=Math.sqrt(v),y=Math.atan2(A,p*M);m=Math.sin(m*y)/A,a=Math.sin(a*y)/A}const _=a*M;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ho.copy(this).projectOnVector(t),this.sub(Ho)}reflect(t){return this.sub(Ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ho=new P,kc=new bi;class Wi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),br.copy(i.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Er.subVectors(this.max,Xs),Zi.subVectors(t.a,Xs),Ki.subVectors(t.b,Xs),Ji.subVectors(t.c,Xs),ai.subVectors(Ki,Zi),li.subVectors(Ji,Ki),Ti.subVectors(Zi,Ji);let e=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Ti.z,Ti.y,ai.z,0,-ai.x,li.z,0,-li.x,Ti.z,0,-Ti.x,-ai.y,ai.x,0,-li.y,li.x,0,-Ti.y,Ti.x,0];return!Vo(e,Zi,Ki,Ji,Er)||(e=[1,0,0,0,1,0,0,0,1],!Vo(e,Zi,Ki,Ji,Er))?!1:(Tr.crossVectors(ai,li),e=[Tr.x,Tr.y,Tr.z],Vo(e,Zi,Ki,Ji,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xn=[new P,new P,new P,new P,new P,new P,new P,new P],An=new P,br=new Wi,Zi=new P,Ki=new P,Ji=new P,ai=new P,li=new P,Ti=new P,Xs=new P,Er=new P,Tr=new P,Ai=new P;function Vo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ai.fromArray(n,r);const a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),c=t.dot(Ai),l=e.dot(Ai),h=i.dot(Ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const od=new Wi,qs=new P,Go=new P;class Ls{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):od.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);const e=qs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(Go)),this.expandByPoint(qs.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qn=new P,Wo=new P,Ar=new P,ci=new P,Xo=new P,Cr=new P,qo=new P;class Au{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wo.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(Wo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ar),a=ci.dot(this.direction),c=-ci.dot(Ar),l=ci.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wo).addScaledVector(Ar,f),d}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){Xo.subVectors(e,t),Cr.subVectors(i,t),qo.crossVectors(Xo,Cr);let o=this.direction.dot(qo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);const c=a*this.direction.dot(Cr.crossVectors(ci,Cr));if(c<0)return null;const l=a*this.direction.dot(Xo.cross(ci));if(l<0||c+l>o)return null;const h=-a*ci.dot(qo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),o=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,ld)}lookAt(t,e,i){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),hi.crossVectors(i,pn),hi.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),hi.crossVectors(i,pn)),hi.normalize(),Rr.crossVectors(pn,hi),s[0]=hi.x,s[4]=Rr.x,s[8]=pn.x,s[1]=hi.y,s[5]=Rr.y,s[9]=pn.y,s[2]=hi.z,s[6]=Rr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],v=i[7],_=i[11],A=i[15],y=s[0],w=s[4],C=s[8],T=s[12],E=s[1],D=s[5],F=s[9],B=s[13],Z=s[2],G=s[6],I=s[10],W=s[14],O=s[3],Y=s[7],ht=s[11],ut=s[15];return r[0]=o*y+a*E+c*Z+l*O,r[4]=o*w+a*D+c*G+l*Y,r[8]=o*C+a*F+c*I+l*ht,r[12]=o*T+a*B+c*W+l*ut,r[1]=h*y+u*E+f*Z+d*O,r[5]=h*w+u*D+f*G+d*Y,r[9]=h*C+u*F+f*I+d*ht,r[13]=h*T+u*B+f*W+d*ut,r[2]=g*y+x*E+m*Z+p*O,r[6]=g*w+x*D+m*G+p*Y,r[10]=g*C+x*F+m*I+p*ht,r[14]=g*T+x*B+m*W+p*ut,r[3]=M*y+v*E+_*Z+A*O,r[7]=M*w+v*D+_*G+A*Y,r[11]=M*C+v*F+_*I+A*ht,r[15]=M*T+v*B+_*W+A*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,A=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,y=e*M+i*v+s*_+r*A;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/y;return t[0]=M*w,t[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*w,t[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*w,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*w,t[4]=v*w,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=_*w,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*w,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*w,t[12]=A*w,t[13]=(h*x*s-g*u*s+g*i*f-e*x*f-h*i*m+e*u*m)*w,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=c*l,v=c*h,_=c*u,A=i.x,y=i.y,w=i.z;return s[0]=(1-(x+p))*A,s[1]=(d+_)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(d-_)*y,s[5]=(1-(f+p))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(g+v)*w,s[9]=(m-M)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Qi.set(s[0],s[1],s[2]).length();const o=Qi.set(s[4],s[5],s[6]).length(),a=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const l=1/r,h=1/o,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Qn){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let d,g;if(a===Qn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===xo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Qn){const c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*l,d=(i+s)*h;let g,x;if(a===Qn)g=(o+r)*u,x=-2*u;else if(a===xo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Qi=new P,Cn=new oe,ad=new P(0,0,0),ld=new P(1,1,1),hi=new P,Rr=new P,pn=new P,Oc=new oe,Bc=new bi;class hn{constructor(t=0,e=0,i=0,s=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class Cu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cd=0;const Hc=new P,ts=new bi,Yn=new oe,Pr=new P,Ys=new P,hd=new P,ud=new bi,Vc=new P(1,0,0),Gc=new P(0,1,0),Wc=new P(0,0,1),Xc={type:"added"},fd={type:"removed"},es={type:"childadded",child:null},Yo={type:"childremoved",child:null};class De extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new P,e=new hn,i=new bi,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ee}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Vc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Wc,t)}translateOnAxis(t,e){return Hc.copy(t).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pr.copy(t):Pr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Ys,Pr,this.up):Yn.lookAt(Pr,Ys,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Yn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xc),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fd),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xc),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}De.DEFAULT_UP=new P(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new P,$n=new P,$o=new P,jn=new P,ns=new P,is=new P,qc=new P,jo=new P,Zo=new P,Ko=new P,Jo=new ue,Qo=new ue,ta=new ue;class Dn{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),$n.subVectors(i,e),$o.subVectors(t,e);const o=Rn.dot(Rn),a=Rn.dot($n),c=Rn.dot($o),l=$n.dot($n),h=$n.dot($o),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(o,jn.y),c.addScaledVector(a,jn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Jo.setScalar(0),Qo.setScalar(0),ta.setScalar(0),Jo.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,i),ta.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jo,r.x),o.addScaledVector(Qo,r.y),o.addScaledVector(ta,r.z),o}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),$n.subVectors(t,e),Rn.cross($n).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Dn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;ns.subVectors(s,i),is.subVectors(r,i),jo.subVectors(t,i);const c=ns.dot(jo),l=is.dot(jo);if(c<=0&&l<=0)return e.copy(i);Zo.subVectors(t,s);const h=ns.dot(Zo),u=is.dot(Zo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(ns,o);Ko.subVectors(t,r);const d=ns.dot(Ko),g=is.dot(Ko);if(g>=0&&d<=g)return e.copy(r);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(is,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return qc.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(qc,a);const p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(ns,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function ea(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Z0(t,1),e=Xe(e,0,1),i=Xe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ea(o,r,t+1/3),this.g=ea(o,r,t),this.b=ea(o,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const i=Ru[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return le.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Xe(Ye.r*255,0,255))*65536+Math.round(Xe(Ye.g*255,0,255))*256+Math.round(Xe(Ye.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Ye.copy(this),e);const i=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=an){le.fromWorkingColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,s=Ye.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Dr);const i=ko(ui.h,Dr.h,e),s=ko(ui.s,Dr.s,e),r=ko(ui.l,Dr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new zt;zt.NAMES=Ru;let dd=0;class Xi extends Ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Ds(),this.name="",this.blending=Bi,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Na,this.blendDst=Fa,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Na&&(i.blendSrc=this.blendSrc),this.blendDst!==Fa&&(i.blendDst=this.blendDst),this.blendEquation!==Ii&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Po extends Xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new P,Lr=new vt;class Ne{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ws(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}}class Pu extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Du extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Jt extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}}let pd=0;const wn=new oe,na=new De,ss=new P,mn=new Wi,$s=new Wi,Ve=new P;class Me extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bu(t)?Du:Pu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,i){return wn.makeTranslation(t,e,i),this.applyMatrix4(wn),this}scale(t,e,i){return wn.makeScale(t,e,i),this.applyMatrix4(wn),this}lookAt(t){return na.lookAt(t),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(mn.min,$s.min),mn.expandByPoint(Ve),Ve.addVectors(mn.max,$s.max),mn.expandByPoint(Ve)):(mn.expandByPoint($s.min),mn.expandByPoint($s.max))}mn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ve.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(t,l),Ve.add(ss)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new P,c[C]=new P;const l=new P,h=new P,u=new P,f=new vt,d=new vt,g=new vt,x=new P,m=new P;function p(C,T,E){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,E),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[C].add(x),a[T].add(x),a[E].add(x),c[C].add(m),c[T].add(m),c[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,T=M.length;C<T;++C){const E=M[C],D=E.start,F=E.count;for(let B=D,Z=D+F;B<Z;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new P,_=new P,A=new P,y=new P;function w(C){A.fromBufferAttribute(s,C),y.copy(A);const T=a[C];v.copy(T),v.sub(A.multiplyScalar(A.dot(T))).normalize(),_.crossVectors(y,T);const D=_.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,T=M.length;C<T;++C){const E=M[C],D=E.start,F=E.count;for(let B=D,Z=D+F;B<Z;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ne(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yc=new oe,Ci=new Au,Ir=new Ls,$c=new P,Ur=new P,zr=new P,Nr=new P,ia=new P,Fr=new P,jc=new P,kr=new P;class Se extends De{constructor(t=new Me,e=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ia.fromBufferAttribute(u,t),o?Fr.addScaledVector(ia,h):Fr.addScaledVector(ia.sub(e),h))}e.add(Fr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere),Ir.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Ir.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Ir,$c)===null||Ci.origin.distanceToSquared($c)>(t.far-t.near)**2))&&(Yc.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(Yc),!(i.boundingBox!==null&&Ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=v;_<A;_+=3){const y=a.getX(_),w=a.getX(_+1),C=a.getX(_+2);s=Or(this,p,t,i,l,h,u,y,w,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Or(this,o,t,i,l,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,A=v;_<A;_+=3){const y=_,w=_+1,C=_+2;s=Or(this,p,t,i,l,h,u,y,w,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const M=m,v=m+1,_=m+2;s=Or(this,o,t,i,l,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function md(n,t,e,i,s,r,o,a){let c;if(t.side===en?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Si,a),c===null)return null;kr.copy(a),kr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(kr);return l<e.near||l>e.far?null:{distance:l,point:kr.clone(),object:n}}function Or(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ur),n.getVertexPosition(c,zr),n.getVertexPosition(l,Nr);const h=md(n,t,e,i,Ur,zr,Nr,jc);if(h){const u=new P;Dn.getBarycoord(jc,Ur,zr,Nr,u),s&&(h.uv=Dn.getInterpolatedAttribute(s,a,c,l,u,new vt)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,a,c,l,u,new vt)),o&&(h.normal=Dn.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new P,materialIndex:0};Dn.getNormal(Ur,zr,Nr,f.normal),h.face=f,h.barycoord=u}return h}class Hn extends Me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function g(x,m,p,M,v,_,A,y,w,C,T){const E=_/w,D=A/C,F=_/2,B=A/2,Z=y/2,G=w+1,I=C+1;let W=0,O=0;const Y=new P;for(let ht=0;ht<I;ht++){const ut=ht*D-B;for(let X=0;X<G;X++){const tt=X*E-F;Y[x]=tt*M,Y[m]=ut*v,Y[p]=Z,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[p]=y>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(X/w),u.push(1-ht/C),W+=1}}for(let ht=0;ht<C;ht++)for(let ut=0;ut<w;ut++){const X=f+ut+G*ht,tt=f+ut+G*(ht+1),U=f+(ut+1)+G*(ht+1),K=f+(ut+1)+G*ht;c.push(X,tt,K),c.push(tt,U,K),O+=6}a.addGroup(d,O,T),d+=O,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Je(n){const t={};for(let e=0;e<n.length;e++){const i=bs(n[e]);for(const s in i)t[s]=i[s]}return t}function gd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Lu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const vd={clone:bs,merge:Je};var xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends Xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Iu extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new P,Zc=new vt,Kc=new vt;class ln extends Iu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=xl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Zc,Kc),e.subVectors(Kc,Zc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rs=-90,os=1;class yd extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(rs,os,t,e);s.layers=this.layers,this.add(s);const r=new ln(rs,os,t,e);r.layers=this.layers,this.add(r);const o=new ln(rs,os,t,e);o.layers=this.layers,this.add(o);const a=new ln(rs,os,t,e);a.layers=this.layers,this.add(a);const c=new ln(rs,os,t,e);c.layers=this.layers,this.add(c);const l=new ln(rs,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Uu extends je{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Md extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Uu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:ni});r.uniforms.tEquirect.value=e;const o=new Se(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=Ln),new yd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const sa=new P,wd=new P,Sd=new ee;class pi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=sa.subVectors(i,e).cross(wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(sa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Sd.getNormalMatrix(t),s=this.coplanarPoint(sa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Ls,Br=new P;class Wl{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],v=s[14],_=s[15];if(i[0].setComponents(c-r,f-l,m-d,_-p).normalize(),i[1].setComponents(c+r,f+l,m+d,_+p).normalize(),i[2].setComponents(c+o,f+h,m+g,_+M).normalize(),i[3].setComponents(c-o,f-h,m-g,_-M).normalize(),i[4].setComponents(c-a,f-u,m-x,_-v).normalize(),e===Qn)i[5].setComponents(c+a,f+u,m+x,_+v).normalize();else if(e===xo)i[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Br.x=s.normal.x>0?t.max.x:t.min.x,Br.y=s.normal.y>0?t.max.y:t.min.y,Br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function bd(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class sn extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const M=p*f-o;for(let v=0;v<l;v++){const _=v*u-r;g.push(_,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const v=M+l*p,_=M+l*(p+1),A=M+1+l*(p+1),y=M+1+l*p;d.push(v,_,y),d.push(_,A,y)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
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
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Od=`#ifdef USE_BUMPMAP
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$d=`#define PI 3.141592653589793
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
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Sp=`struct PhysicalMaterial {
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
}`,bp=`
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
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
}`,Dm=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,Hm=`#define LAMBERT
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define NORMAL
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
}`,qm=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,$m=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Km=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Ed,alphahash_pars_fragment:Td,alphamap_fragment:Ad,alphamap_pars_fragment:Cd,alphatest_fragment:Rd,alphatest_pars_fragment:Pd,aomap_fragment:Dd,aomap_pars_fragment:Ld,batching_pars_vertex:Id,batching_vertex:Ud,begin_vertex:zd,beginnormal_vertex:Nd,bsdfs:Fd,iridescence_fragment:kd,bumpmap_pars_fragment:Od,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Gd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:qd,color_vertex:Yd,common:$d,cube_uv_reflection_fragment:jd,defaultnormal_vertex:Zd,displacementmap_pars_vertex:Kd,displacementmap_vertex:Jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:op,envmap_physical_pars_fragment:vp,envmap_vertex:ap,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:fp,lightmap_pars_fragment:dp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:xp,lights_toon_pars_fragment:_p,lights_phong_fragment:yp,lights_phong_pars_fragment:Mp,lights_physical_fragment:wp,lights_physical_pars_fragment:Sp,lights_fragment_begin:bp,lights_fragment_maps:Ep,lights_fragment_end:Tp,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Pp,map_fragment:Dp,map_pars_fragment:Lp,map_particle_fragment:Ip,map_particle_pars_fragment:Up,metalnessmap_fragment:zp,metalnessmap_pars_fragment:Np,morphinstance_vertex:Fp,morphcolor_vertex:kp,morphnormal_vertex:Op,morphtarget_pars_vertex:Bp,morphtarget_vertex:Hp,normal_fragment_begin:Vp,normal_fragment_maps:Gp,normal_pars_fragment:Wp,normal_pars_vertex:Xp,normal_vertex:qp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:Kp,opaque_fragment:Jp,packing:Qp,premultiplied_alpha_fragment:tm,project_vertex:em,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:sm,roughnessmap_pars_fragment:rm,shadowmap_pars_fragment:om,shadowmap_pars_vertex:am,shadowmap_vertex:lm,shadowmask_pars_fragment:cm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:fm,skinnormal_vertex:dm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:vm,transmission_fragment:xm,transmission_pars_fragment:_m,uv_pars_fragment:ym,uv_pars_vertex:Mm,uv_vertex:wm,worldpos_vertex:Sm,background_vert:bm,background_frag:Em,backgroundCube_vert:Tm,backgroundCube_frag:Am,cube_vert:Cm,cube_frag:Rm,depth_vert:Pm,depth_frag:Dm,distanceRGBA_vert:Lm,distanceRGBA_frag:Im,equirect_vert:Um,equirect_frag:zm,linedashed_vert:Nm,linedashed_frag:Fm,meshbasic_vert:km,meshbasic_frag:Om,meshlambert_vert:Bm,meshlambert_frag:Hm,meshmatcap_vert:Vm,meshmatcap_frag:Gm,meshnormal_vert:Wm,meshnormal_frag:Xm,meshphong_vert:qm,meshphong_frag:Ym,meshphysical_vert:$m,meshphysical_frag:jm,meshtoon_vert:Zm,meshtoon_frag:Km,points_vert:Jm,points_frag:Qm,shadow_vert:tg,shadow_frag:eg,sprite_vert:ng,sprite_frag:ig},St={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Nn={basic:{uniforms:Je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new zt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Je([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Je([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new zt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Je([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Je([St.points,St.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Je([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Je([St.common,St.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Je([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Je([St.sprite,St.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Je([St.common,St.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Je([St.lights,St.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Nn.physical={uniforms:Je([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const Hr={r:0,b:0,g:0},Pi=new hn,sg=new oe;function rg(n,t,e,i,s,r,o){const a=new zt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1;const _=g(M);_===null?p(a,c):_&&_.isColor&&(p(_,1),v=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){const _=g(v);_&&(_.isCubeTexture||_.mapping===Ao)?(h===void 0&&(h=new Se(new Hn(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:bs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,y,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Pi.copy(v.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Pi)),h.material.toneMapped=le.getTransfer(_.colorSpace)!==xe,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Se(new sn(2,2),new Ze({name:"BackgroundMaterial",uniforms:bs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=le.getTransfer(_.colorSpace)!==xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(Hr,Lu(n)),i.buffers.color.setClear(Hr.r,Hr.g,Hr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m}}function og(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(E,D,F,B,Z){let G=!1;const I=u(B,F,D);r!==I&&(r=I,l(r.object)),G=d(E,B,F,Z),G&&g(E,B,F,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(E,D,F,B),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,D,F){const B=F.wireframe===!0;let Z=i[E.id];Z===void 0&&(Z={},i[E.id]=Z);let G=Z[D.id];G===void 0&&(G={},Z[D.id]=G);let I=G[B];return I===void 0&&(I=f(c()),G[B]=I),I}function f(E){const D=[],F=[],B=[];for(let Z=0;Z<e;Z++)D[Z]=0,F[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:B,object:E,attributes:{},index:null}}function d(E,D,F,B){const Z=r.attributes,G=D.attributes;let I=0;const W=F.getAttributes();for(const O in W)if(W[O].location>=0){const ht=Z[O];let ut=G[O];if(ut===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(ut=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(ut=E.instanceColor)),ht===void 0||ht.attribute!==ut||ut&&ht.data!==ut.data)return!0;I++}return r.attributesNum!==I||r.index!==B}function g(E,D,F,B){const Z={},G=D.attributes;let I=0;const W=F.getAttributes();for(const O in W)if(W[O].location>=0){let ht=G[O];ht===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(ht=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(ht=E.instanceColor));const ut={};ut.attribute=ht,ht&&ht.data&&(ut.data=ht.data),Z[O]=ut,I++}r.attributes=Z,r.attributesNum=I,r.index=B}function x(){const E=r.newAttributes;for(let D=0,F=E.length;D<F;D++)E[D]=0}function m(E){p(E,0)}function p(E,D){const F=r.newAttributes,B=r.enabledAttributes,Z=r.attributeDivisors;F[E]=1,B[E]===0&&(n.enableVertexAttribArray(E),B[E]=1),Z[E]!==D&&(n.vertexAttribDivisor(E,D),Z[E]=D)}function M(){const E=r.newAttributes,D=r.enabledAttributes;for(let F=0,B=D.length;F<B;F++)D[F]!==E[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function v(E,D,F,B,Z,G,I){I===!0?n.vertexAttribIPointer(E,D,F,Z,G):n.vertexAttribPointer(E,D,F,B,Z,G)}function _(E,D,F,B){x();const Z=B.attributes,G=F.getAttributes(),I=D.defaultAttributeValues;for(const W in G){const O=G[W];if(O.location>=0){let Y=Z[W];if(Y===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor)),Y!==void 0){const ht=Y.normalized,ut=Y.itemSize,X=t.get(Y);if(X===void 0)continue;const tt=X.buffer,U=X.type,K=X.bytesPerElement,ct=U===n.INT||U===n.UNSIGNED_INT||Y.gpuType===kl;if(Y.isInterleavedBufferAttribute){const st=Y.data,wt=st.stride,_t=Y.offset;if(st.isInstancedInterleavedBuffer){for(let Pt=0;Pt<O.locationSize;Pt++)p(O.location+Pt,st.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Pt=0;Pt<O.locationSize;Pt++)m(O.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Pt=0;Pt<O.locationSize;Pt++)v(O.location+Pt,ut/O.locationSize,U,ht,wt*K,(_t+ut/O.locationSize*Pt)*K,ct)}else{if(Y.isInstancedBufferAttribute){for(let st=0;st<O.locationSize;st++)p(O.location+st,Y.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let st=0;st<O.locationSize;st++)m(O.location+st);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let st=0;st<O.locationSize;st++)v(O.location+st,ut/O.locationSize,U,ht,ut*K,ut/O.locationSize*st*K,ct)}}else if(I!==void 0){const ht=I[W];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(O.location,ht);break;case 3:n.vertexAttrib3fv(O.location,ht);break;case 4:n.vertexAttrib4fv(O.location,ht);break;default:n.vertexAttrib1fv(O.location,ht)}}}}M()}function A(){C();for(const E in i){const D=i[E];for(const F in D){const B=D[F];for(const Z in B)h(B[Z].object),delete B[Z];delete D[F]}delete i[E]}}function y(E){if(i[E.id]===void 0)return;const D=i[E.id];for(const F in D){const B=D[F];for(const Z in B)h(B[Z].object),delete B[Z];delete D[F]}delete i[E.id]}function w(E){for(const D in i){const F=i[D];if(F[E.id]===void 0)continue;const B=F[E.id];for(const Z in B)h(B[Z].object),delete B[Z];delete F[E.id]}}function C(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function ag(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Un&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==si&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==In&&!C)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:y}}function cg(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new pi,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:i,v=M*4;let _=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let A=0;A!==v;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function hg(n){let t=new WeakMap;function e(o,a){return a===vo?o.mapping=_s:a===Wa&&(o.mapping=ys),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===vo||a===Wa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Md(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Is extends Iu{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const us=4,Jc=[.125,.215,.35,.446,.526,.582],Ui=20,ra=new Is,Qc=new zt;let oa=null,aa=0,la=0,ca=!1;const Li=(1+Math.sqrt(5))/2,as=1/Li,th=[new P(-Li,as,0),new P(Li,as,0),new P(-as,0,Li),new P(as,0,Li),new P(0,Li,-as),new P(0,Li,as),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class _l{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){oa=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oa,aa,la),this._renderer.xr.enabled=ca,t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oa=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Bn,format:Un,colorSpace:Rs,depthBuffer:!1},s=eh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(r)),this._blurMaterial=fg(r,t,e)}return s}_compileMaterial(t){const e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,ra)}_sceneToCubeUV(t,e,i,s){const a=new ln(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Qc),h.toneMapping=yi,h.autoClear=!1;const d=new Po({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new Se(new Hn,d);let x=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Qc),x=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const v=this._cubeSize;Vr(s,M*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===_s||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Vr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ra)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=th[(s-r-1)%th.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Se(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const p=[];let M=0;for(let w=0;w<Ui;++w){const C=w/x,T=Math.exp(-C*C/2);p.push(T),w===0?M+=T:w<m&&(M+=2*T)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const _=this._sizeLods[s],A=3*_*(s>v-us?s-v+us:0),y=4*(this._cubeSize-_);Vr(e,A,y,3*_,2*_),c.setRenderTarget(e),c.render(u,ra)}}function ug(n){const t=[],e=[],i=[];let s=n;const r=n-us+1+Jc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-us?c=Jc[o-n+us-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let y=0;y<d;y++){const w=y%3*2/3-1,C=y>2?0:-1,T=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(T,x*g*y),v.set(f,m*g*y);const E=[y,y,y,y,y,y];_.set(E,p*g*y)}const A=new Me;A.setAttribute("position",new Ne(M,x)),A.setAttribute("uv",new Ne(v,m)),A.setAttribute("faceIndex",new Ne(_,p)),t.push(A),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function eh(n,t,e){const i=new cn(n,t,e);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function fg(n,t,e){const i=new Float32Array(Ui),s=new P(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function nh(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function ih(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function dg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===vo||c===Wa,h=c===_s||c===ys;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new _l(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new _l(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function pg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&er("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function mg(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let v=0,_=M.length;v<_;v+=3){const A=M[v+0],y=M[v+1],w=M[v+2];f.push(A,y,y,w,w,A)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const A=v+0,y=v+1,w=v+2;f.push(A,y,y,w,w,A)}}else return;const m=new(bu(f)?Du:Pu)(f,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function gg(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function xg(n,t,e){const i=new WeakMap,s=new ue;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let T=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const y=new Float32Array(_*A*4*u),w=new Tu(y,_,A,u);w.type=In,w.needsUpdate=!0;const C=v*4;for(let E=0;E<u;E++){const D=m[E],F=p[E],B=M[E],Z=_*A*4*E;for(let G=0;G<D.count;G++){const I=G*C;d===!0&&(s.fromBufferAttribute(D,G),y[Z+I+0]=s.x,y[Z+I+1]=s.y,y[Z+I+2]=s.z,y[Z+I+3]=0),g===!0&&(s.fromBufferAttribute(F,G),y[Z+I+4]=s.x,y[Z+I+5]=s.y,y[Z+I+6]=s.z,y[Z+I+7]=0),x===!0&&(s.fromBufferAttribute(B,G),y[Z+I+8]=s.x,y[Z+I+9]=s.y,y[Z+I+10]=s.z,y[Z+I+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new vt(_,A)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function _g(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class ql extends je{constructor(t,e,i,s,r,o,a,c,l,h=ps){if(h!==ps&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ps&&(i=Hi),i===void 0&&h===Ss&&(i=ws),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=c!==void 0?c:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Nu=new je,sh=new ql(1,1),Fu=new Tu,ku=new rd,Ou=new Uu,rh=[],oh=[],ah=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function Us(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=rh[s];if(r===void 0&&(r=new Float32Array(s),rh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Do(n,t){let e=oh[t];e===void 0&&(e=new Int32Array(t),oh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function yg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function Sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function bg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Be(e,i))return;ch.set(i),n.uniformMatrix2fv(this.addr,!1,ch),He(e,i)}}function Eg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Be(e,i))return;lh.set(i),n.uniformMatrix3fv(this.addr,!1,lh),He(e,i)}}function Tg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Be(e,i))return;ah.set(i),n.uniformMatrix4fv(this.addr,!1,ah),He(e,i)}}function Ag(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function Pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function Dg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Ig(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function zg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sh.compareFunction=Su,r=sh):r=Nu,e.setTexture2D(t||r,s)}function Ng(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ku,s)}function Fg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ou,s)}function kg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Fu,s)}function Og(n){switch(n){case 5126:return yg;case 35664:return Mg;case 35665:return wg;case 35666:return Sg;case 35674:return bg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Cg;case 35668:case 35672:return Rg;case 35669:case 35673:return Pg;case 5125:return Dg;case 36294:return Lg;case 36295:return Ig;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return kg}}function Bg(n,t){n.uniform1fv(this.addr,t)}function Hg(n,t){const e=Us(t,this.size,2);n.uniform2fv(this.addr,e)}function Vg(n,t){const e=Us(t,this.size,3);n.uniform3fv(this.addr,e)}function Gg(n,t){const e=Us(t,this.size,4);n.uniform4fv(this.addr,e)}function Wg(n,t){const e=Us(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Xg(n,t){const e=Us(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function qg(n,t){const e=Us(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Yg(n,t){n.uniform1iv(this.addr,t)}function $g(n,t){n.uniform2iv(this.addr,t)}function jg(n,t){n.uniform3iv(this.addr,t)}function Zg(n,t){n.uniform4iv(this.addr,t)}function Kg(n,t){n.uniform1uiv(this.addr,t)}function Jg(n,t){n.uniform2uiv(this.addr,t)}function Qg(n,t){n.uniform3uiv(this.addr,t)}function t1(n,t){n.uniform4uiv(this.addr,t)}function e1(n,t,e){const i=this.cache,s=t.length,r=Do(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nu,r[o])}function n1(n,t,e){const i=this.cache,s=t.length,r=Do(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ku,r[o])}function i1(n,t,e){const i=this.cache,s=t.length,r=Do(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ou,r[o])}function s1(n,t,e){const i=this.cache,s=t.length,r=Do(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fu,r[o])}function r1(n){switch(n){case 5126:return Bg;case 35664:return Hg;case 35665:return Vg;case 35666:return Gg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return $g;case 35668:case 35672:return jg;case 35669:case 35673:return Zg;case 5125:return Kg;case 36294:return Jg;case 36295:return Qg;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}class o1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}}class a1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r1(e.type)}}class l1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const ha=/(\w+)(\])?(\[|\.)?/g;function hh(n,t){n.seq.push(t),n.map[t.id]=t}function c1(n,t,e){const i=n.name,s=i.length;for(ha.lastIndex=0;;){const r=ha.exec(i),o=ha.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hh(e,l===void 0?new o1(a,n,t):new a1(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new l1(a),hh(e,u)),e=u}}}class lo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);c1(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function uh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const h1=37297;let u1=0;function f1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const fh=new ee;function d1(n){le._getMatrix(fh,le.workingColorSpace,n);const t=`mat3( ${fh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case Ro:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+f1(n.getShaderSource(t),o)}else return s}function p1(n,t){const e=d1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function m1(n,t){let e;switch(t){case D0:e="Linear";break;case L0:e="Reinhard";break;case I0:e="Cineon";break;case U0:e="ACESFilmic";break;case N0:e="AgX";break;case F0:e="Neutral";break;case z0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Gr=new P;function g1(){le.getLuminanceCoefficients(Gr);const n=Gr.x.toFixed(4),t=Gr.y.toFixed(4),e=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function x1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function nr(n){return n!==""}function ph(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(n){return n.replace(y1,w1)}const M1=new Map;function w1(n,t){let e=ne[t];if(e===void 0){const i=M1.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}const S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(n){return n.replace(S1,b1)}function b1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vh(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function E1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function T1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case ys:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function A1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ys:t="ENVMAP_MODE_REFRACTION";break}return t}function C1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case uu:t="ENVMAP_BLENDING_MULTIPLY";break;case R0:t="ENVMAP_BLENDING_MIX";break;case P0:t="ENVMAP_BLENDING_ADD";break}return t}function R1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function P1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=E1(e),l=T1(e),h=A1(e),u=C1(e),f=R1(e),d=v1(e),g=x1(r),x=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(m=[vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ne.tonemapping_pars_fragment:"",e.toneMapping!==yi?m1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,p1("linearToOutputTexel",e.outputColorSpace),g1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=yl(o),o=ph(o,e),o=mh(o,e),a=yl(a),a=ph(a,e),a=mh(a,e),o=gh(o),a=gh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+o,_=M+p+a,A=uh(s,s.VERTEX_SHADER,v),y=uh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,y),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(D){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(A).trim(),Z=s.getShaderInfoLog(y).trim();let G=!0,I=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,y);else{const W=dh(s,A,"vertex"),O=dh(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+W+`
`+O)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||Z==="")&&(I=!1);I&&(D.diagnostics={runnable:G,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(A),s.deleteShader(y),C=new lo(s,x),T=_1(s,x)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,h1)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=y,this}let D1=0;class L1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new I1(t),e.set(t,i)),i}}class I1{constructor(t){this.id=D1++,this.code=t,this.usedTimes=0}}function U1(n,t,e,i,s,r,o){const a=new Cu,c=new L1,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,E,D,F,B){const Z=F.fog,G=B.geometry,I=T.isMeshStandardMaterial?F.environment:null,W=(T.isMeshStandardMaterial?e:t).get(T.envMap||I),O=W&&W.mapping===Ao?W.image.height:null,Y=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const ht=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ut=ht!==void 0?ht.length:0;let X=0;G.morphAttributes.position!==void 0&&(X=1),G.morphAttributes.normal!==void 0&&(X=2),G.morphAttributes.color!==void 0&&(X=3);let tt,U,K,ct;if(Y){const Zt=Nn[Y];tt=Zt.vertexShader,U=Zt.fragmentShader}else tt=T.vertexShader,U=T.fragmentShader,c.update(T),K=c.getVertexShaderID(T),ct=c.getFragmentShaderID(T);const st=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),_t=B.isInstancedMesh===!0,Pt=B.isBatchedMesh===!0,Gt=!!T.map,qt=!!T.matcap,it=!!W,L=!!T.aoMap,Lt=!!T.lightMap,Et=!!T.bumpMap,Ot=!!T.normalMap,Rt=!!T.displacementMap,Wt=!!T.emissiveMap,Ut=!!T.metalnessMap,b=!!T.roughnessMap,S=T.anisotropy>0,N=T.clearcoat>0,j=T.dispersion>0,ot=T.iridescence>0,J=T.sheen>0,dt=T.transmission>0,pt=S&&!!T.anisotropyMap,xt=N&&!!T.clearcoatMap,Bt=N&&!!T.clearcoatNormalMap,mt=N&&!!T.clearcoatRoughnessMap,bt=ot&&!!T.iridescenceMap,Ct=ot&&!!T.iridescenceThicknessMap,Xt=J&&!!T.sheenColorMap,At=J&&!!T.sheenRoughnessMap,ie=!!T.specularMap,Yt=!!T.specularColorMap,he=!!T.specularIntensityMap,k=dt&&!!T.transmissionMap,at=dt&&!!T.thicknessMap,q=!!T.gradientMap,z=!!T.alphaMap,$=T.alphaTest>0,ft=!!T.alphaHash,Mt=!!T.extensions;let It=yi;T.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(It=n.toneMapping);const Vt={shaderID:Y,shaderType:T.type,shaderName:T.name,vertexShader:tt,fragmentShader:U,defines:T.defines,customVertexShaderID:K,customFragmentShaderID:ct,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&B._colorsTexture!==null,instancing:_t,instancingColor:_t&&B.instanceColor!==null,instancingMorph:_t&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Rs,alphaToCoverage:!!T.alphaToCoverage,map:Gt,matcap:qt,envMap:it,envMapMode:it&&W.mapping,envMapCubeUVHeight:O,aoMap:L,lightMap:Lt,bumpMap:Et,normalMap:Ot,displacementMap:f&&Rt,emissiveMap:Wt,normalMapObjectSpace:Ot&&T.normalMapType===H0,normalMapTangentSpace:Ot&&T.normalMapType===wu,metalnessMap:Ut,roughnessMap:b,anisotropy:S,anisotropyMap:pt,clearcoat:N,clearcoatMap:xt,clearcoatNormalMap:Bt,clearcoatRoughnessMap:mt,dispersion:j,iridescence:ot,iridescenceMap:bt,iridescenceThicknessMap:Ct,sheen:J,sheenColorMap:Xt,sheenRoughnessMap:At,specularMap:ie,specularColorMap:Yt,specularIntensityMap:he,transmission:dt,transmissionMap:k,thicknessMap:at,gradientMap:q,opaque:T.transparent===!1&&T.blending===Bi&&T.alphaToCoverage===!1,alphaMap:z,alphaTest:$,alphaHash:ft,combine:T.combine,mapUv:Gt&&x(T.map.channel),aoMapUv:L&&x(T.aoMap.channel),lightMapUv:Lt&&x(T.lightMap.channel),bumpMapUv:Et&&x(T.bumpMap.channel),normalMapUv:Ot&&x(T.normalMap.channel),displacementMapUv:Rt&&x(T.displacementMap.channel),emissiveMapUv:Wt&&x(T.emissiveMap.channel),metalnessMapUv:Ut&&x(T.metalnessMap.channel),roughnessMapUv:b&&x(T.roughnessMap.channel),anisotropyMapUv:pt&&x(T.anisotropyMap.channel),clearcoatMapUv:xt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(T.sheenRoughnessMap.channel),specularMapUv:ie&&x(T.specularMap.channel),specularColorMapUv:Yt&&x(T.specularColorMap.channel),specularIntensityMapUv:he&&x(T.specularIntensityMap.channel),transmissionMapUv:k&&x(T.transmissionMap.channel),thicknessMapUv:at&&x(T.thicknessMap.channel),alphaMapUv:z&&x(T.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ot||S),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(Gt||z),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:X,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,decodeVideoTexture:Gt&&T.map.isVideoTexture===!0&&le.getTransfer(T.map.colorSpace)===xe,decodeVideoTextureEmissive:Wt&&T.emissiveMap.isVideoTexture===!0&&le.getTransfer(T.emissiveMap.colorSpace)===xe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ze,flipSided:T.side===en,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Mt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&T.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function p(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const D in T.defines)E.push(D),E.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(M(E,T),v(E,T),E.push(n.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function M(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function v(T,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){const E=g[T.type];let D;if(E){const F=Nn[E];D=vd.clone(F.uniforms)}else D=T.uniforms;return D}function A(T,E){let D;for(let F=0,B=h.length;F<B;F++){const Z=h[F];if(Z.cacheKey===E){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new P1(n,E,T,r),h.push(D)),D}function y(T){if(--T.usedTimes===0){const E=h.indexOf(T);h[E]=h[h.length-1],h.pop(),T.destroy()}}function w(T){c.remove(T)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:y,releaseShaderCache:w,programs:h,dispose:C}}function z1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function N1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _h(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){const p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||N1),i.length>1&&i.sort(f||xh),s.length>1&&s.sort(f||xh)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function F1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new _h,n.set(i,[o])):s>=r.length?(o=new _h,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function k1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new zt};break;case"SpotLight":e={position:new P,direction:new P,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function O1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let B1=0;function H1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function V1(n){const t=new k1,e=O1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const s=new P,r=new oe,o=new oe;function a(l){let h=0,u=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,v=0,_=0,A=0,y=0,w=0;l.sort(H1);for(let T=0,E=l.length;T<E;T++){const D=l[T],F=D.color,B=D.intensity,Z=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*B,u+=F.g*B,f+=F.b*B;else if(D.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(D.sh.coefficients[I],B);w++}else if(D.isDirectionalLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,O=e.get(D);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=D.shadow.matrix,M++}i.directional[d]=I,d++}else if(D.isSpotLight){const I=t.get(D);I.position.setFromMatrixPosition(D.matrixWorld),I.color.copy(F).multiplyScalar(B),I.distance=Z,I.coneCos=Math.cos(D.angle),I.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),I.decay=D.decay,i.spot[x]=I;const W=D.shadow;if(D.map&&(i.spotLightMap[A]=D.map,A++,W.updateMatrices(D),D.castShadow&&y++),i.spotLightMatrix[x]=W.matrix,D.castShadow){const O=e.get(D);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=G,_++}x++}else if(D.isRectAreaLight){const I=t.get(D);I.color.copy(F).multiplyScalar(B),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=I,m++}else if(D.isPointLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),I.distance=D.distance,I.decay=D.decay,D.castShadow){const W=D.shadow,O=e.get(D);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,O.shadowCameraNear=W.camera.near,O.shadowCameraFar=W.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=D.shadow.matrix,v++}i.point[g]=I,g++}else if(D.isHemisphereLight){const I=t.get(D);I.skyColor.copy(D.color).multiplyScalar(B),I.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[p]=I,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==_||C.numSpotMaps!==A||C.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+A-y,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=w,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=_,C.numSpotMaps=A,C.numLightProbes=w,i.version=B1++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const v=l[p];if(v.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function yh(n){const t=new V1(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function G1(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new yh(n),t.set(s,[a])):r>=o.length?(a=new yh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class W1 extends Xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class X1 extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y1=`uniform sampler2D shadow_pass;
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
}`;function $1(n,t,e){let i=new Wl;const s=new vt,r=new vt,o=new ue,a=new W1({depthPacking:B0}),c=new X1,l={},h=e.maxTextureSize,u={[Si]:en,[en]:Si,[ze]:ze},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:q1,fragmentShader:Y1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Me;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Se(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fl;let p=this.type;this.render=function(y,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const T=n.getRenderTarget(),E=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ni),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=p!==Kn&&this.type===Kn,Z=p===Kn&&this.type!==Kn;for(let G=0,I=y.length;G<I;G++){const W=y[G],O=W.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const Y=O.getFrameExtents();if(s.multiply(Y),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,O.mapSize.y=r.y)),O.map===null||B===!0||Z===!0){const ut=this.type!==Kn?{minFilter:xn,magFilter:xn}:{};O.map!==null&&O.map.dispose(),O.map=new cn(s.x,s.y,ut),O.map.texture.name=W.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const ht=O.getViewportCount();for(let ut=0;ut<ht;ut++){const X=O.getViewport(ut);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),F.viewport(o),O.updateMatrices(W,ut),i=O.getFrustum(),_(w,C,O.camera,W,this.type)}O.isPointLightShadow!==!0&&this.type===Kn&&M(O,C),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,E,D)};function M(y,w){const C=t.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new cn(s.x,s.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(w,null,C,f,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(w,null,C,d,x,null)}function v(y,w,C,T){let E=null;const D=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)E=D;else if(E=C.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const F=E.uuid,B=w.uuid;let Z=l[F];Z===void 0&&(Z={},l[F]=Z);let G=Z[B];G===void 0&&(G=E.clone(),Z[B]=G,w.addEventListener("dispose",A)),E=G}if(E.visible=w.visible,E.wireframe=w.wireframe,T===Kn?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:u[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const F=n.properties.get(E);F.light=C}return E}function _(y,w,C,T,E){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&E===Kn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);const B=t.update(y),Z=y.material;if(Array.isArray(Z)){const G=B.groups;for(let I=0,W=G.length;I<W;I++){const O=G[I],Y=Z[O.materialIndex];if(Y&&Y.visible){const ht=v(y,Y,T,E);y.onBeforeShadow(n,y,w,C,B,ht,O),n.renderBufferDirect(C,null,B,ht,y,O),y.onAfterShadow(n,y,w,C,B,ht,O)}}}else if(Z.visible){const G=v(y,Z,T,E);y.onBeforeShadow(n,y,w,C,B,G,null),n.renderBufferDirect(C,null,B,G,y,null),y.onAfterShadow(n,y,w,C,B,G,null)}}const F=y.children;for(let B=0,Z=F.length;B<Z;B++)_(F[B],w,C,T,E)}function A(y){y.target.removeEventListener("dispose",A);for(const C in l){const T=l[C],E=y.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const j1={[ka]:go,[Oa]:Va,[Ba]:Ga,[xs]:Ha,[go]:ka,[Va]:Oa,[Ga]:Ba,[Ha]:xs};function Z1(n,t){function e(){let k=!1;const at=new ue;let q=null;const z=new ue(0,0,0,0);return{setMask:function($){q!==$&&!k&&(n.colorMask($,$,$,$),q=$)},setLocked:function($){k=$},setClear:function($,ft,Mt,It,Vt){Vt===!0&&($*=It,ft*=It,Mt*=It),at.set($,ft,Mt,It),z.equals(at)===!1&&(n.clearColor($,ft,Mt,It),z.copy(at))},reset:function(){k=!1,q=null,z.set(-1,0,0,0)}}}function i(){let k=!1,at=!1,q=null,z=null,$=null;return{setReversed:function(ft){if(at!==ft){const Mt=t.get("EXT_clip_control");at?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT);const It=$;$=null,this.setClear(It)}at=ft},getReversed:function(){return at},setTest:function(ft){ft?st(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(ft){q!==ft&&!k&&(n.depthMask(ft),q=ft)},setFunc:function(ft){if(at&&(ft=j1[ft]),z!==ft){switch(ft){case ka:n.depthFunc(n.NEVER);break;case go:n.depthFunc(n.ALWAYS);break;case Oa:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case Ba:n.depthFunc(n.EQUAL);break;case Ha:n.depthFunc(n.GEQUAL);break;case Va:n.depthFunc(n.GREATER);break;case Ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}z=ft}},setLocked:function(ft){k=ft},setClear:function(ft){$!==ft&&(at&&(ft=1-ft),n.clearDepth(ft),$=ft)},reset:function(){k=!1,q=null,z=null,$=null,at=!1}}}function s(){let k=!1,at=null,q=null,z=null,$=null,ft=null,Mt=null,It=null,Vt=null;return{setTest:function(Zt){k||(Zt?st(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(Zt){at!==Zt&&!k&&(n.stencilMask(Zt),at=Zt)},setFunc:function(Zt,re,Ie){(q!==Zt||z!==re||$!==Ie)&&(n.stencilFunc(Zt,re,Ie),q=Zt,z=re,$=Ie)},setOp:function(Zt,re,Ie){(ft!==Zt||Mt!==re||It!==Ie)&&(n.stencilOp(Zt,re,Ie),ft=Zt,Mt=re,It=Ie)},setLocked:function(Zt){k=Zt},setClear:function(Zt){Vt!==Zt&&(n.clearStencil(Zt),Vt=Zt)},reset:function(){k=!1,at=null,q=null,z=null,$=null,ft=null,Mt=null,It=null,Vt=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,A=null,y=null,w=new zt(0,0,0),C=0,T=!1,E=null,D=null,F=null,B=null,Z=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,W=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),I=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),I=W>=2);let Y=null,ht={};const ut=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),tt=new ue().fromArray(ut),U=new ue().fromArray(X);function K(k,at,q,z){const $=new Uint8Array(4),ft=n.createTexture();n.bindTexture(k,ft),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Mt=0;Mt<q;Mt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,z,0,n.RGBA,n.UNSIGNED_BYTE,$):n.texImage2D(at+Mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$);return ft}const ct={};ct[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ct[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ct[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(n.DEPTH_TEST),o.setFunc(xs),Et(!1),Ot(Tc),st(n.CULL_FACE),L(ni);function st(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function wt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function _t(k,at){return u[k]!==at?(n.bindFramebuffer(k,at),u[k]=at,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Pt(k,at){let q=d,z=!1;if(k){q=f.get(at),q===void 0&&(q=[],f.set(at,q));const $=k.textures;if(q.length!==$.length||q[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Mt=$.length;ft<Mt;ft++)q[ft]=n.COLOR_ATTACHMENT0+ft;q.length=$.length,z=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,z=!0);z&&n.drawBuffers(q)}function Gt(k){return g!==k?(n.useProgram(k),g=k,!0):!1}const qt={[Ii]:n.FUNC_ADD,[f0]:n.FUNC_SUBTRACT,[d0]:n.FUNC_REVERSE_SUBTRACT};qt[p0]=n.MIN,qt[m0]=n.MAX;const it={[g0]:n.ZERO,[v0]:n.ONE,[x0]:n.SRC_COLOR,[Na]:n.SRC_ALPHA,[b0]:n.SRC_ALPHA_SATURATE,[w0]:n.DST_COLOR,[y0]:n.DST_ALPHA,[_0]:n.ONE_MINUS_SRC_COLOR,[Fa]:n.ONE_MINUS_SRC_ALPHA,[S0]:n.ONE_MINUS_DST_COLOR,[M0]:n.ONE_MINUS_DST_ALPHA,[E0]:n.CONSTANT_COLOR,[T0]:n.ONE_MINUS_CONSTANT_COLOR,[A0]:n.CONSTANT_ALPHA,[C0]:n.ONE_MINUS_CONSTANT_ALPHA};function L(k,at,q,z,$,ft,Mt,It,Vt,Zt){if(k===ni){x===!0&&(wt(n.BLEND),x=!1);return}if(x===!1&&(st(n.BLEND),x=!0),k!==u0){if(k!==m||Zt!==T){if((p!==Ii||_!==Ii)&&(n.blendEquation(n.FUNC_ADD),p=Ii,_=Ii),Zt)switch(k){case Bi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vs:n.blendFunc(n.ONE,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Bi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,v=null,A=null,y=null,w.set(0,0,0),C=0,m=k,T=Zt}return}$=$||at,ft=ft||q,Mt=Mt||z,(at!==p||$!==_)&&(n.blendEquationSeparate(qt[at],qt[$]),p=at,_=$),(q!==M||z!==v||ft!==A||Mt!==y)&&(n.blendFuncSeparate(it[q],it[z],it[ft],it[Mt]),M=q,v=z,A=ft,y=Mt),(It.equals(w)===!1||Vt!==C)&&(n.blendColor(It.r,It.g,It.b,Vt),w.copy(It),C=Vt),m=k,T=!1}function Lt(k,at){k.side===ze?wt(n.CULL_FACE):st(n.CULL_FACE);let q=k.side===en;at&&(q=!q),Et(q),k.blending===Bi&&k.transparent===!1?L(ni):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const z=k.stencilWrite;a.setTest(z),z&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Wt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(k){E!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),E=k)}function Ot(k){k!==c0?(st(n.CULL_FACE),k!==D&&(k===Tc?n.cullFace(n.BACK):k===h0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),D=k}function Rt(k){k!==F&&(I&&n.lineWidth(k),F=k)}function Wt(k,at,q){k?(st(n.POLYGON_OFFSET_FILL),(B!==at||Z!==q)&&(n.polygonOffset(at,q),B=at,Z=q)):wt(n.POLYGON_OFFSET_FILL)}function Ut(k){k?st(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function b(k){k===void 0&&(k=n.TEXTURE0+G-1),Y!==k&&(n.activeTexture(k),Y=k)}function S(k,at,q){q===void 0&&(Y===null?q=n.TEXTURE0+G-1:q=Y);let z=ht[q];z===void 0&&(z={type:void 0,texture:void 0},ht[q]=z),(z.type!==k||z.texture!==at)&&(Y!==q&&(n.activeTexture(q),Y=q),n.bindTexture(k,at||ct[k]),z.type=k,z.texture=at)}function N(){const k=ht[Y];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(k){tt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),tt.copy(k))}function At(k){U.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),U.copy(k))}function ie(k,at){let q=l.get(at);q===void 0&&(q=new WeakMap,l.set(at,q));let z=q.get(k);z===void 0&&(z=n.getUniformBlockIndex(at,k.name),q.set(k,z))}function Yt(k,at){const z=l.get(at).get(k);c.get(at)!==z&&(n.uniformBlockBinding(at,z,k.__bindingPointIndex),c.set(at,z))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Y=null,ht={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,A=null,y=null,w=new zt(0,0,0),C=0,T=!1,E=null,D=null,F=null,B=null,Z=null,tt.set(0,0,n.canvas.width,n.canvas.height),U.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:wt,bindFramebuffer:_t,drawBuffers:Pt,useProgram:Gt,setBlending:L,setMaterial:Lt,setFlipSided:Et,setCullFace:Ot,setLineWidth:Rt,setPolygonOffset:Wt,setScissorTest:Ut,activeTexture:b,bindTexture:S,unbindTexture:N,compressedTexImage2D:j,compressedTexImage3D:ot,texImage2D:bt,texImage3D:Ct,updateUBOMapping:ie,uniformBlockBinding:Yt,texStorage2D:Bt,texStorage3D:mt,texSubImage2D:J,texSubImage3D:dt,compressedTexSubImage2D:pt,compressedTexSubImage3D:xt,scissor:Xt,viewport:At,reset:he}}function Mh(n,t,e,i){const s=K1(i);switch(e){case gu:return n*t;case xu:return n*t;case _u:return n*t*2;case Co:return n*t/s.components*s.byteLength;case Hl:return n*t/s.components*s.byteLength;case yu:return n*t*2/s.components*s.byteLength;case Vl:return n*t*2/s.components*s.byteLength;case vu:return n*t*3/s.components*s.byteLength;case Un:return n*t*4/s.components*s.byteLength;case Gl:return n*t*4/s.components*s.byteLength;case io:case so:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ro:case oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ya:case ja:return Math.max(n,16)*Math.max(t,8)/4;case qa:case $a:return Math.max(n,8)*Math.max(t,8)/2;case Za:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ao:case dl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Mu:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gl:case vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K1(n){switch(n){case si:case du:return{byteLength:1,components:1};case hr:case pu:case Bn:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Hi:case kl:case In:return{byteLength:4,components:1};case mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function J1(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,S){return d?new OffscreenCanvas(b,S):_o("canvas")}function x(b,S,N){let j=1;const ot=Ut(b);if((ot.width>N||ot.height>N)&&(j=N/Math.max(ot.width,ot.height)),j<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const J=Math.floor(j*ot.width),dt=Math.floor(j*ot.height);u===void 0&&(u=g(J,dt));const pt=S?g(J,dt):u;return pt.width=J,pt.height=dt,pt.getContext("2d").drawImage(b,0,0,J,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+J+"x"+dt+")."),pt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){n.generateMipmap(b)}function M(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(b,S,N,j,ot=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let J=S;if(S===n.RED&&(N===n.FLOAT&&(J=n.R32F),N===n.HALF_FLOAT&&(J=n.R16F),N===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(J=n.R8UI),N===n.UNSIGNED_SHORT&&(J=n.R16UI),N===n.UNSIGNED_INT&&(J=n.R32UI),N===n.BYTE&&(J=n.R8I),N===n.SHORT&&(J=n.R16I),N===n.INT&&(J=n.R32I)),S===n.RG&&(N===n.FLOAT&&(J=n.RG32F),N===n.HALF_FLOAT&&(J=n.RG16F),N===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(J=n.RG8UI),N===n.UNSIGNED_SHORT&&(J=n.RG16UI),N===n.UNSIGNED_INT&&(J=n.RG32UI),N===n.BYTE&&(J=n.RG8I),N===n.SHORT&&(J=n.RG16I),N===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(J=n.RGB8UI),N===n.UNSIGNED_SHORT&&(J=n.RGB16UI),N===n.UNSIGNED_INT&&(J=n.RGB32UI),N===n.BYTE&&(J=n.RGB8I),N===n.SHORT&&(J=n.RGB16I),N===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),N===n.UNSIGNED_INT&&(J=n.RGBA32UI),N===n.BYTE&&(J=n.RGBA8I),N===n.SHORT&&(J=n.RGBA16I),N===n.INT&&(J=n.RGBA32I)),S===n.RGB&&N===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),S===n.RGBA){const dt=ot?Ro:le.getTransfer(j);N===n.FLOAT&&(J=n.RGBA32F),N===n.HALF_FLOAT&&(J=n.RGBA16F),N===n.UNSIGNED_BYTE&&(J=dt===xe?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(b,S){let N;return b?S===null||S===Hi||S===ws?N=n.DEPTH24_STENCIL8:S===In?N=n.DEPTH32F_STENCIL8:S===hr&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hi||S===ws?N=n.DEPTH_COMPONENT24:S===In?N=n.DEPTH_COMPONENT32F:S===hr&&(N=n.DEPTH_COMPONENT16),N}function A(b,S){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==xn&&b.minFilter!==Ln?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function y(b){const S=b.target;S.removeEventListener("dispose",y),C(S),S.isVideoTexture&&h.delete(S)}function w(b){const S=b.target;S.removeEventListener("dispose",w),E(S)}function C(b){const S=i.get(b);if(S.__webglInit===void 0)return;const N=b.source,j=f.get(N);if(j){const ot=j[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&T(b),Object.keys(j).length===0&&f.delete(N)}i.remove(b)}function T(b){const S=i.get(b);n.deleteTexture(S.__webglTexture);const N=b.source,j=f.get(N);delete j[S.__cacheKey],o.memory.textures--}function E(b){const S=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ot=0;ot<S.__webglFramebuffer[j].length;ot++)n.deleteFramebuffer(S.__webglFramebuffer[j][ot]);else n.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)n.deleteFramebuffer(S.__webglFramebuffer[j]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const N=b.textures;for(let j=0,ot=N.length;j<ot;j++){const J=i.get(N[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(N[j])}i.remove(b)}let D=0;function F(){D=0}function B(){const b=D;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),D+=1,b}function Z(b){const S=[];return S.push(b.wrapS),S.push(b.wrapT),S.push(b.wrapR||0),S.push(b.magFilter),S.push(b.minFilter),S.push(b.anisotropy),S.push(b.internalFormat),S.push(b.format),S.push(b.type),S.push(b.generateMipmaps),S.push(b.premultiplyAlpha),S.push(b.flipY),S.push(b.unpackAlignment),S.push(b.colorSpace),S.join()}function G(b,S){const N=i.get(b);if(b.isVideoTexture&&Rt(b),b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){const j=b.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(N,b,S);return}}e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+S)}function I(b,S){const N=i.get(b);if(b.version>0&&N.__version!==b.version){U(N,b,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+S)}function W(b,S){const N=i.get(b);if(b.version>0&&N.__version!==b.version){U(N,b,S);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+S)}function O(b,S){const N=i.get(b);if(b.version>0&&N.__version!==b.version){K(N,b,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+S)}const Y={[Ms]:n.REPEAT,[vi]:n.CLAMP_TO_EDGE,[Xa]:n.MIRRORED_REPEAT},ht={[xn]:n.NEAREST,[k0]:n.NEAREST_MIPMAP_NEAREST,[Sr]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[No]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},ut={[V0]:n.NEVER,[$0]:n.ALWAYS,[G0]:n.LESS,[Su]:n.LEQUAL,[W0]:n.EQUAL,[Y0]:n.GEQUAL,[X0]:n.GREATER,[q0]:n.NOTEQUAL};function X(b,S){if(S.type===In&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ln||S.magFilter===No||S.magFilter===Sr||S.magFilter===xi||S.minFilter===Ln||S.minFilter===No||S.minFilter===Sr||S.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,Y[S.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Y[S.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Y[S.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,ht[S.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==Sr&&S.minFilter!==xi||S.type===In&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function tt(b,S){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",y));const j=S.source;let ot=f.get(j);ot===void 0&&(ot={},f.set(j,ot));const J=Z(S);if(J!==b.__cacheKey){ot[J]===void 0&&(ot[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,N=!0),ot[J].usedTimes++;const dt=ot[b.__cacheKey];dt!==void 0&&(ot[b.__cacheKey].usedTimes--,dt.usedTimes===0&&T(S)),b.__cacheKey=J,b.__webglTexture=ot[J].texture}return N}function U(b,S,N){let j=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=n.TEXTURE_3D);const ot=tt(b,S),J=S.source;e.bindTexture(j,b.__webglTexture,n.TEXTURE0+N);const dt=i.get(J);if(J.version!==dt.__version||ot===!0){e.activeTexture(n.TEXTURE0+N);const pt=le.getPrimaries(le.workingColorSpace),xt=S.colorSpace===mi?null:le.getPrimaries(S.colorSpace),Bt=S.colorSpace===mi||pt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let mt=x(S.image,!1,s.maxTextureSize);mt=Wt(S,mt);const bt=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type);let Xt=v(S.internalFormat,bt,Ct,S.colorSpace,S.isVideoTexture);X(j,S);let At;const ie=S.mipmaps,Yt=S.isVideoTexture!==!0,he=dt.__version===void 0||ot===!0,k=J.dataReady,at=A(S,mt);if(S.isDepthTexture)Xt=_(S.format===Ss,S.type),he&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,Xt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Xt,mt.width,mt.height,0,bt,Ct,null));else if(S.isDataTexture)if(ie.length>0){Yt&&he&&e.texStorage2D(n.TEXTURE_2D,at,Xt,ie[0].width,ie[0].height);for(let q=0,z=ie.length;q<z;q++)At=ie[q],Yt?k&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,At.width,At.height,bt,Ct,At.data):e.texImage2D(n.TEXTURE_2D,q,Xt,At.width,At.height,0,bt,Ct,At.data);S.generateMipmaps=!1}else Yt?(he&&e.texStorage2D(n.TEXTURE_2D,at,Xt,mt.width,mt.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt.width,mt.height,bt,Ct,mt.data)):e.texImage2D(n.TEXTURE_2D,0,Xt,mt.width,mt.height,0,bt,Ct,mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Yt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,Xt,ie[0].width,ie[0].height,mt.depth);for(let q=0,z=ie.length;q<z;q++)if(At=ie[q],S.format!==Un)if(bt!==null)if(Yt){if(k)if(S.layerUpdates.size>0){const $=Mh(At.width,At.height,S.format,S.type);for(const ft of S.layerUpdates){const Mt=At.data.subarray(ft*$/At.data.BYTES_PER_ELEMENT,(ft+1)*$/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,ft,At.width,At.height,1,bt,Mt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,At.width,At.height,mt.depth,bt,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Xt,At.width,At.height,mt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,At.width,At.height,mt.depth,bt,Ct,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,Xt,At.width,At.height,mt.depth,0,bt,Ct,At.data)}else{Yt&&he&&e.texStorage2D(n.TEXTURE_2D,at,Xt,ie[0].width,ie[0].height);for(let q=0,z=ie.length;q<z;q++)At=ie[q],S.format!==Un?bt!==null?Yt?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,At.width,At.height,bt,At.data):e.compressedTexImage2D(n.TEXTURE_2D,q,Xt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?k&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,At.width,At.height,bt,Ct,At.data):e.texImage2D(n.TEXTURE_2D,q,Xt,At.width,At.height,0,bt,Ct,At.data)}else if(S.isDataArrayTexture)if(Yt){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,Xt,mt.width,mt.height,mt.depth),k)if(S.layerUpdates.size>0){const q=Mh(mt.width,mt.height,S.format,S.type);for(const z of S.layerUpdates){const $=mt.data.subarray(z*q/mt.data.BYTES_PER_ELEMENT,(z+1)*q/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,z,mt.width,mt.height,1,bt,Ct,$)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,bt,Ct,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Xt,mt.width,mt.height,mt.depth,0,bt,Ct,mt.data);else if(S.isData3DTexture)Yt?(he&&e.texStorage3D(n.TEXTURE_3D,at,Xt,mt.width,mt.height,mt.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,bt,Ct,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Xt,mt.width,mt.height,mt.depth,0,bt,Ct,mt.data);else if(S.isFramebufferTexture){if(he)if(Yt)e.texStorage2D(n.TEXTURE_2D,at,Xt,mt.width,mt.height);else{let q=mt.width,z=mt.height;for(let $=0;$<at;$++)e.texImage2D(n.TEXTURE_2D,$,Xt,q,z,0,bt,Ct,null),q>>=1,z>>=1}}else if(ie.length>0){if(Yt&&he){const q=Ut(ie[0]);e.texStorage2D(n.TEXTURE_2D,at,Xt,q.width,q.height)}for(let q=0,z=ie.length;q<z;q++)At=ie[q],Yt?k&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,bt,Ct,At):e.texImage2D(n.TEXTURE_2D,q,Xt,bt,Ct,At);S.generateMipmaps=!1}else if(Yt){if(he){const q=Ut(mt);e.texStorage2D(n.TEXTURE_2D,at,Xt,q.width,q.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Ct,mt)}else e.texImage2D(n.TEXTURE_2D,0,Xt,bt,Ct,mt);m(S)&&p(j),dt.__version=J.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function K(b,S,N){if(S.image.length!==6)return;const j=tt(b,S),ot=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+N);const J=i.get(ot);if(ot.version!==J.__version||j===!0){e.activeTexture(n.TEXTURE0+N);const dt=le.getPrimaries(le.workingColorSpace),pt=S.colorSpace===mi?null:le.getPrimaries(S.colorSpace),xt=S.colorSpace===mi||dt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Bt=S.isCompressedTexture||S.image[0].isCompressedTexture,mt=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let z=0;z<6;z++)!Bt&&!mt?bt[z]=x(S.image[z],!0,s.maxCubemapSize):bt[z]=mt?S.image[z].image:S.image[z],bt[z]=Wt(S,bt[z]);const Ct=bt[0],Xt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),ie=v(S.internalFormat,Xt,At,S.colorSpace),Yt=S.isVideoTexture!==!0,he=J.__version===void 0||j===!0,k=ot.dataReady;let at=A(S,Ct);X(n.TEXTURE_CUBE_MAP,S);let q;if(Bt){Yt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,ie,Ct.width,Ct.height);for(let z=0;z<6;z++){q=bt[z].mipmaps;for(let $=0;$<q.length;$++){const ft=q[$];S.format!==Un?Xt!==null?Yt?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,$,0,0,ft.width,ft.height,Xt,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,$,ie,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,$,0,0,ft.width,ft.height,Xt,At,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,$,ie,ft.width,ft.height,0,Xt,At,ft.data)}}}else{if(q=S.mipmaps,Yt&&he){q.length>0&&at++;const z=Ut(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,ie,z.width,z.height)}for(let z=0;z<6;z++)if(mt){Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,bt[z].width,bt[z].height,Xt,At,bt[z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ie,bt[z].width,bt[z].height,0,Xt,At,bt[z].data);for(let $=0;$<q.length;$++){const Mt=q[$].image[z].image;Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,$+1,0,0,Mt.width,Mt.height,Xt,At,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,$+1,ie,Mt.width,Mt.height,0,Xt,At,Mt.data)}}else{Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Xt,At,bt[z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ie,Xt,At,bt[z]);for(let $=0;$<q.length;$++){const ft=q[$];Yt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,$+1,0,0,Xt,At,ft.image[z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,$+1,ie,Xt,At,ft.image[z])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),J.__version=ot.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function ct(b,S,N,j,ot,J){const dt=r.convert(N.format,N.colorSpace),pt=r.convert(N.type),xt=v(N.internalFormat,dt,pt,N.colorSpace),Bt=i.get(S),mt=i.get(N);if(mt.__renderTarget=S,!Bt.__hasExternalTextures){const bt=Math.max(1,S.width>>J),Ct=Math.max(1,S.height>>J);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,J,xt,bt,Ct,S.depth,0,dt,pt,null):e.texImage2D(ot,J,xt,bt,Ct,0,dt,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),Ot(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ot,mt.__webglTexture,0,Et(S)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ot,mt.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(b,S,N){if(n.bindRenderbuffer(n.RENDERBUFFER,b),S.depthBuffer){const j=S.depthTexture,ot=j&&j.isDepthTexture?j.type:null,J=_(S.stencilBuffer,ot),dt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=Et(S);Ot(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,J,S.width,S.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,b)}else{const j=S.textures;for(let ot=0;ot<j.length;ot++){const J=j[ot],dt=r.convert(J.format,J.colorSpace),pt=r.convert(J.type),xt=v(J.internalFormat,dt,pt,J.colorSpace),Bt=Et(S);N&&Ot(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,xt,S.width,S.height):Ot(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,xt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,xt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(b,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);const ot=j.__webglTexture,J=Et(S);if(S.depthTexture.format===ps)Ot(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(S.depthTexture.format===Ss)Ot(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function _t(b){const S=i.get(b),N=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){const j=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const ot=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",ot)};j.addEventListener("dispose",ot),S.__depthDisposeCallback=ot}S.__boundDepthTexture=j}if(b.depthTexture&&!S.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");wt(S.__webglFramebuffer,b)}else if(N){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=n.createRenderbuffer(),st(S.__webglDepthbuffer[j],b,!1);else{const ot=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),st(S.__webglDepthbuffer,b,!1);else{const j=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(b,S,N){const j=i.get(b);S!==void 0&&ct(j.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&_t(b)}function Gt(b){const S=b.texture,N=i.get(b),j=i.get(S);b.addEventListener("dispose",w);const ot=b.textures,J=b.isWebGLCubeRenderTarget===!0,dt=ot.length>1;if(dt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=S.version,o.memory.textures++),J){N.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer[pt]=[];for(let xt=0;xt<S.mipmaps.length;xt++)N.__webglFramebuffer[pt][xt]=n.createFramebuffer()}else N.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)N.__webglFramebuffer[pt]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(dt)for(let pt=0,xt=ot.length;pt<xt;pt++){const Bt=i.get(ot[pt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&Ot(b)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let pt=0;pt<ot.length;pt++){const xt=ot[pt];N.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[pt]);const Bt=r.convert(xt.format,xt.colorSpace),mt=r.convert(xt.type),bt=v(xt.internalFormat,Bt,mt,xt.colorSpace,b.isXRRenderTarget===!0),Ct=Et(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,bt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,N.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),st(N.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),X(n.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)ct(N.__webglFramebuffer[pt][xt],b,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,xt);else ct(N.__webglFramebuffer[pt],b,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let pt=0,xt=ot.length;pt<xt;pt++){const Bt=ot[pt],mt=i.get(Bt);e.bindTexture(n.TEXTURE_2D,mt.__webglTexture),X(n.TEXTURE_2D,Bt),ct(N.__webglFramebuffer,b,Bt,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),m(Bt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(pt=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,j.__webglTexture),X(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)ct(N.__webglFramebuffer[xt],b,S,n.COLOR_ATTACHMENT0,pt,xt);else ct(N.__webglFramebuffer,b,S,n.COLOR_ATTACHMENT0,pt,0);m(S)&&p(pt),e.unbindTexture()}b.depthBuffer&&_t(b)}function qt(b){const S=b.textures;for(let N=0,j=S.length;N<j;N++){const ot=S[N];if(m(ot)){const J=M(b),dt=i.get(ot).__webglTexture;e.bindTexture(J,dt),p(J),e.unbindTexture()}}}const it=[],L=[];function Lt(b){if(b.samples>0){if(Ot(b)===!1){const S=b.textures,N=b.width,j=b.height;let ot=n.COLOR_BUFFER_BIT;const J=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(b),pt=S.length>1;if(pt)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[xt]);const Bt=i.get(S[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,N,j,0,0,N,j,ot,n.NEAREST),c===!0&&(it.length=0,L.length=0,it.push(n.COLOR_ATTACHMENT0+xt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(it.push(J),L.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,dt.__webglColorRenderbuffer[xt]);const Bt=i.get(S[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const S=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Et(b){return Math.min(s.maxSamples,b.samples)}function Ot(b){const S=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Rt(b){const S=o.render.frame;h.get(b)!==S&&(h.set(b,S),b.update())}function Wt(b,S){const N=b.colorSpace,j=b.format,ot=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Rs&&N!==mi&&(le.getTransfer(N)===xe?(j!==Un||ot!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),S}function Ut(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=I,this.setTexture3D=W,this.setTextureCube=O,this.rebindTextures=Pt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Ot}function Q1(n,t){function e(i,s=mi){let r;const o=le.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===du)return n.BYTE;if(i===pu)return n.SHORT;if(i===hr)return n.UNSIGNED_SHORT;if(i===kl)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===In)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===gu)return n.ALPHA;if(i===vu)return n.RGB;if(i===Un)return n.RGBA;if(i===xu)return n.LUMINANCE;if(i===_u)return n.LUMINANCE_ALPHA;if(i===ps)return n.DEPTH_COMPONENT;if(i===Ss)return n.DEPTH_STENCIL;if(i===Co)return n.RED;if(i===Hl)return n.RED_INTEGER;if(i===yu)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===io||i===so||i===ro||i===oo)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qa||i===Ya||i===$a||i===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Za||i===Ka||i===Ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Za||i===Ka)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ja)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===el)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===il)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ll)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ul)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ao||i===dl||i===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ao)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mu||i===ml||i===gl||i===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class tv extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class tn extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ev={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ev)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`;class sv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ze({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rv extends Ps{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=new sv,m=e.getContextAttributes();let p=null,M=null;const v=[],_=[],A=new vt;let y=null;const w=new ln;w.viewport=new ue;const C=new ln;C.viewport=new ue;const T=[w,C],E=new tv;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let K=v[U];return K===void 0&&(K=new ua,v[U]=K),K.getTargetRaySpace()},this.getControllerGrip=function(U){let K=v[U];return K===void 0&&(K=new ua,v[U]=K),K.getGripSpace()},this.getHand=function(U){let K=v[U];return K===void 0&&(K=new ua,v[U]=K),K.getHandSpace()};function B(U){const K=_.indexOf(U.inputSource);if(K===-1)return;const ct=v[K];ct!==void 0&&(ct.update(U.inputSource,U.frame,l||o),ct.dispatchEvent({type:U.type,data:U.inputSource}))}function Z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",G);for(let U=0;U<v.length;U++){const K=_[U];K!==null&&(_[U]=null,v[U].disconnect(K))}D=null,F=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,tt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new cn(d.framebufferWidth,d.framebufferHeight,{format:Un,type:si,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,ct=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=m.stencil?Ss:ps,ct=m.stencil?ws:Hi);const wt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new cn(f.textureWidth,f.textureHeight,{format:Un,type:si,depthTexture:new ql(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(U){for(let K=0;K<U.removed.length;K++){const ct=U.removed[K],st=_.indexOf(ct);st>=0&&(_[st]=null,v[st].disconnect(ct))}for(let K=0;K<U.added.length;K++){const ct=U.added[K];let st=_.indexOf(ct);if(st===-1){for(let _t=0;_t<v.length;_t++)if(_t>=_.length){_.push(ct),st=_t;break}else if(_[_t]===null){_[_t]=ct,st=_t;break}if(st===-1)break}const wt=v[st];wt&&wt.connect(ct)}}const I=new P,W=new P;function O(U,K,ct){I.setFromMatrixPosition(K.matrixWorld),W.setFromMatrixPosition(ct.matrixWorld);const st=I.distanceTo(W),wt=K.projectionMatrix.elements,_t=ct.projectionMatrix.elements,Pt=wt[14]/(wt[10]-1),Gt=wt[14]/(wt[10]+1),qt=(wt[9]+1)/wt[5],it=(wt[9]-1)/wt[5],L=(wt[8]-1)/wt[0],Lt=(_t[8]+1)/_t[0],Et=Pt*L,Ot=Pt*Lt,Rt=st/(-L+Lt),Wt=Rt*-L;if(K.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Wt),U.translateZ(Rt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),wt[10]===-1)U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Ut=Pt+Rt,b=Gt+Rt,S=Et-Wt,N=Ot+(st-Wt),j=qt*Gt/b*Ut,ot=it*Gt/b*Ut;U.projectionMatrix.makePerspective(S,N,j,ot,Ut,b),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function Y(U,K){K===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(K.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let K=U.near,ct=U.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(ct=x.depthFar)),E.near=C.near=w.near=K,E.far=C.far=w.far=ct,(D!==E.near||F!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,F=E.far),w.layers.mask=U.layers.mask|2,C.layers.mask=U.layers.mask|4,E.layers.mask=w.layers.mask|C.layers.mask;const st=U.parent,wt=E.cameras;Y(E,st);for(let _t=0;_t<wt.length;_t++)Y(wt[_t],st);wt.length===2?O(E,w,C):E.projectionMatrix.copy(w.projectionMatrix),ht(U,E,st)};function ht(U,K,ct){ct===null?U.matrix.copy(K.matrixWorld):(U.matrix.copy(ct.matrixWorld),U.matrix.invert(),U.matrix.multiply(K.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=xl*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(U){c=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let ut=null;function X(U,K){if(h=K.getViewerPose(l||o),g=K,h!==null){const ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let st=!1;ct.length!==E.cameras.length&&(E.cameras.length=0,st=!0);for(let _t=0;_t<ct.length;_t++){const Pt=ct[_t];let Gt=null;if(d!==null)Gt=d.getViewport(Pt);else{const it=u.getViewSubImage(f,Pt);Gt=it.viewport,_t===0&&(t.setRenderTargetTextures(M,it.colorTexture,f.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(M))}let qt=T[_t];qt===void 0&&(qt=new ln,qt.layers.enable(_t),qt.viewport=new ue,T[_t]=qt),qt.matrix.fromArray(Pt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Pt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),_t===0&&(E.matrix.copy(qt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),st===!0&&E.cameras.push(qt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const _t=u.getDepthInformation(ct[0]);_t&&_t.isValid&&_t.texture&&x.init(t,_t,s.renderState)}}for(let ct=0;ct<v.length;ct++){const st=_[ct],wt=v[ct];st!==null&&wt!==void 0&&wt.update(st,K,l||o)}ut&&ut(U,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const tt=new zu;tt.setAnimationLoop(X),this.setAnimationLoop=function(U){ut=U},this.dispose=function(){}}}const Di=new hn,ov=new oe;function av(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Lu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,Di.copy(_),Di.x*=-1,Di.y*=-1,Di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(Di)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lv(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;i.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const A=v.program;i.updateUBOMapping(M,A);const y=t.render.frame;r[M.id]!==y&&(f(M),r[M.id]=y)}function h(M){const v=u();M.__bindingPointIndex=v;const _=n.createBuffer(),A=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=s[M.id],_=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let y=0,w=_.length;y<w;y++){const C=Array.isArray(_[y])?_[y]:[_[y]];for(let T=0,E=C.length;T<E;T++){const D=C[T];if(d(D,y,T,A)===!0){const F=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let Z=0;for(let G=0;G<B.length;G++){const I=B[G],W=x(I);typeof I=="number"||typeof I=="boolean"?(D.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,F+Z,D.__data)):I.isMatrix3?(D.__data[0]=I.elements[0],D.__data[1]=I.elements[1],D.__data[2]=I.elements[2],D.__data[3]=0,D.__data[4]=I.elements[3],D.__data[5]=I.elements[4],D.__data[6]=I.elements[5],D.__data[7]=0,D.__data[8]=I.elements[6],D.__data[9]=I.elements[7],D.__data[10]=I.elements[8],D.__data[11]=0):(I.toArray(D.__data,Z),Z+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,v,_,A){const y=M.value,w=v+"_"+_;if(A[w]===void 0)return typeof y=="number"||typeof y=="boolean"?A[w]=y:A[w]=y.clone(),!0;{const C=A[w];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return A[w]=y,!0}else if(C.equals(y)===!1)return C.copy(y),!0}return!1}function g(M){const v=M.uniforms;let _=0;const A=16;for(let w=0,C=v.length;w<C;w++){const T=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,D=T.length;E<D;E++){const F=T[E],B=Array.isArray(F.value)?F.value:[F.value];for(let Z=0,G=B.length;Z<G;Z++){const I=B[Z],W=x(I),O=_%A,Y=O%W.boundary,ht=O+Y;_+=Y,ht!==0&&A-ht<W.storage&&(_+=A-ht),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=W.storage}}}const y=_%A;return y>0&&(_+=A-y),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class cv{constructor(t={}){const{canvas:e=K0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=yi,this.toneMappingExposure=1;const _=this;let A=!1,y=0,w=0,C=null,T=-1,E=null;const D=new ue,F=new ue;let B=null;const Z=new zt(0);let G=0,I=e.width,W=e.height,O=1,Y=null,ht=null;const ut=new ue(0,0,I,W),X=new ue(0,0,I,W);let tt=!1;const U=new Wl;let K=!1,ct=!1;const st=new oe,wt=new oe,_t=new P,Pt=new ue,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function it(){return C===null?O:1}let L=i;function Lt(R,H){return e.getContext(R,H)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nl}`),e.addEventListener("webglcontextlost",z,!1),e.addEventListener("webglcontextrestored",$,!1),e.addEventListener("webglcontextcreationerror",ft,!1),L===null){const H="webgl2";if(L=Lt(H,R),L===null)throw Lt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Et,Ot,Rt,Wt,Ut,b,S,N,j,ot,J,dt,pt,xt,Bt,mt,bt,Ct,Xt,At,ie,Yt,he,k;function at(){Et=new pg(L),Et.init(),Yt=new Q1(L,Et),Ot=new lg(L,Et,t,Yt),Rt=new Z1(L,Et),Ot.reverseDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),Wt=new vg(L),Ut=new z1,b=new J1(L,Et,Rt,Ut,Ot,Yt,Wt),S=new hg(_),N=new dg(_),j=new bd(L),he=new og(L,j),ot=new mg(L,j,Wt,he),J=new _g(L,ot,j,Wt),Xt=new xg(L,Ot,b),mt=new cg(Ut),dt=new U1(_,S,N,Et,Ot,he,mt),pt=new av(_,Ut),xt=new F1,Bt=new G1(Et),Ct=new rg(_,S,N,Rt,J,d,c),bt=new $1(_,J,Ot),k=new lv(L,Wt,Ot,Rt),At=new ag(L,Et,Wt),ie=new gg(L,Et,Wt),Wt.programs=dt.programs,_.capabilities=Ot,_.extensions=Et,_.properties=Ut,_.renderLists=xt,_.shadowMap=bt,_.state=Rt,_.info=Wt}at();const q=new rv(_,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=Et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(I,W,!1))},this.getSize=function(R){return R.set(I,W)},this.setSize=function(R,H,et=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=R,W=H,e.width=Math.floor(R*O),e.height=Math.floor(H*O),et===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(I*O,W*O).floor()},this.setDrawingBufferSize=function(R,H,et){I=R,W=H,O=et,e.width=Math.floor(R*et),e.height=Math.floor(H*et),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(ut)},this.setViewport=function(R,H,et,nt){R.isVector4?ut.set(R.x,R.y,R.z,R.w):ut.set(R,H,et,nt),Rt.viewport(D.copy(ut).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(X)},this.setScissor=function(R,H,et,nt){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,H,et,nt),Rt.scissor(F.copy(X).multiplyScalar(O).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(R){Rt.setScissorTest(tt=R)},this.setOpaqueSort=function(R){Y=R},this.setTransparentSort=function(R){ht=R},this.getClearColor=function(R){return R.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(R=!0,H=!0,et=!0){let nt=0;if(R){let V=!1;if(C!==null){const yt=C.texture.format;V=yt===Gl||yt===Vl||yt===Hl}if(V){const yt=C.texture.type,Tt=yt===si||yt===Hi||yt===hr||yt===ws||yt===Ol||yt===Bl,Nt=Ct.getClearColor(),Ft=Ct.getClearAlpha(),Kt=Nt.r,Qt=Nt.g,kt=Nt.b;Tt?(g[0]=Kt,g[1]=Qt,g[2]=kt,g[3]=Ft,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Kt,x[1]=Qt,x[2]=kt,x[3]=Ft,L.clearBufferiv(L.COLOR,0,x))}else nt|=L.COLOR_BUFFER_BIT}H&&(nt|=L.DEPTH_BUFFER_BIT),et&&(nt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",z,!1),e.removeEventListener("webglcontextrestored",$,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),xt.dispose(),Bt.dispose(),Ut.dispose(),S.dispose(),N.dispose(),J.dispose(),he.dispose(),k.dispose(),dt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ke),q.removeEventListener("sessionend",fn),Gn.stop()};function z(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function $(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const R=Wt.autoReset,H=bt.enabled,et=bt.autoUpdate,nt=bt.needsUpdate,V=bt.type;at(),Wt.autoReset=R,bt.enabled=H,bt.autoUpdate=et,bt.needsUpdate=nt,bt.type=V}function ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Mt(R){const H=R.target;H.removeEventListener("dispose",Mt),It(H)}function It(R){Vt(R),Ut.remove(R)}function Vt(R){const H=Ut.get(R).programs;H!==void 0&&(H.forEach(function(et){dt.releaseProgram(et)}),R.isShaderMaterial&&dt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,et,nt,V,yt){H===null&&(H=Gt);const Tt=V.isMesh&&V.matrixWorld.determinant()<0,Nt=zf(R,H,et,nt,V);Rt.setMaterial(nt,Tt);let Ft=et.index,Kt=1;if(nt.wireframe===!0){if(Ft=ot.getWireframeAttribute(et),Ft===void 0)return;Kt=2}const Qt=et.drawRange,kt=et.attributes.position;let ce=Qt.start*Kt,be=(Qt.start+Qt.count)*Kt;yt!==null&&(ce=Math.max(ce,yt.start*Kt),be=Math.min(be,(yt.start+yt.count)*Kt)),Ft!==null?(ce=Math.max(ce,0),be=Math.min(be,Ft.count)):kt!=null&&(ce=Math.max(ce,0),be=Math.min(be,kt.count));const Ae=be-ce;if(Ae<0||Ae===1/0)return;he.setup(V,nt,Nt,et,Ft);let rn,fe=At;if(Ft!==null&&(rn=j.get(Ft),fe=ie,fe.setIndex(rn)),V.isMesh)nt.wireframe===!0?(Rt.setLineWidth(nt.wireframeLinewidth*it()),fe.setMode(L.LINES)):fe.setMode(L.TRIANGLES);else if(V.isLine){let Ht=nt.linewidth;Ht===void 0&&(Ht=1),Rt.setLineWidth(Ht*it()),V.isLineSegments?fe.setMode(L.LINES):V.isLineLoop?fe.setMode(L.LINE_LOOP):fe.setMode(L.LINE_STRIP)}else V.isPoints?fe.setMode(L.POINTS):V.isSprite&&fe.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)fe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ht=V._multiDrawStarts,Wn=V._multiDrawCounts,de=V._multiDrawCount,Tn=Ft?j.get(Ft).bytesPerElement:1,qi=Ut.get(nt).currentProgram.getUniforms();for(let dn=0;dn<de;dn++)qi.setValue(L,"_gl_DrawID",dn),fe.render(Ht[dn]/Tn,Wn[dn])}else if(V.isInstancedMesh)fe.renderInstances(ce,Ae,V.count);else if(et.isInstancedBufferGeometry){const Ht=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Wn=Math.min(et.instanceCount,Ht);fe.renderInstances(ce,Ae,Wn)}else fe.render(ce,Ae)};function Zt(R,H,et){R.transparent===!0&&R.side===ze&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,Mr(R,H,et),R.side=Si,R.needsUpdate=!0,Mr(R,H,et),R.side=ze):Mr(R,H,et)}this.compile=function(R,H,et=null){et===null&&(et=R),p=Bt.get(et),p.init(H),v.push(p),et.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),R!==et&&R.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const nt=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const yt=V.material;if(yt)if(Array.isArray(yt))for(let Tt=0;Tt<yt.length;Tt++){const Nt=yt[Tt];Zt(Nt,et,V),nt.add(Nt)}else Zt(yt,et,V),nt.add(yt)}),v.pop(),p=null,nt},this.compileAsync=function(R,H,et=null){const nt=this.compile(R,H,et);return new Promise(V=>{function yt(){if(nt.forEach(function(Tt){Ut.get(Tt).currentProgram.isReady()&&nt.delete(Tt)}),nt.size===0){V(R);return}setTimeout(yt,10)}Et.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let re=null;function Ie(R){re&&re(R)}function Ke(){Gn.stop()}function fn(){Gn.start()}const Gn=new zu;Gn.setAnimationLoop(Ie),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(R){re=R,q.setAnimationLoop(R),R===null?Gn.stop():Gn.start()},q.addEventListener("sessionstart",Ke),q.addEventListener("sessionend",fn),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(H),H=q.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,H,C),p=Bt.get(R,v.length),p.init(H),v.push(p),wt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),U.setFromProjectionMatrix(wt),ct=this.localClippingEnabled,K=mt.init(this.clippingPlanes,ct),m=xt.get(R,M.length),m.init(),M.push(m),q.enabled===!0&&q.isPresenting===!0){const yt=_.xr.getDepthSensingMesh();yt!==null&&Hs(yt,H,-1/0,_.sortObjects)}Hs(R,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Y,ht),qt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,qt&&Ct.addToRenderList(m,R),this.info.render.frame++,K===!0&&mt.beginShadows();const et=p.state.shadowsArray;bt.render(et,R,H),K===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=m.opaque,V=m.transmissive;if(p.setupLights(),H.isArrayCamera){const yt=H.cameras;if(V.length>0)for(let Tt=0,Nt=yt.length;Tt<Nt;Tt++){const Ft=yt[Tt];_r(nt,V,R,Ft)}qt&&Ct.render(R);for(let Tt=0,Nt=yt.length;Tt<Nt;Tt++){const Ft=yt[Tt];xr(m,R,Ft,Ft.viewport)}}else V.length>0&&_r(nt,V,R,H),qt&&Ct.render(R),xr(m,R,H);C!==null&&(b.updateMultisampleRenderTarget(C),b.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(_,R,H),he.resetDefaultState(),T=-1,E=null,v.pop(),v.length>0?(p=v[v.length-1],K===!0&&mt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Hs(R,H,et,nt){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||U.intersectsSprite(R)){nt&&Pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(wt);const Tt=J.update(R),Nt=R.material;Nt.visible&&m.push(R,Tt,Nt,et,Pt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||U.intersectsObject(R))){const Tt=J.update(R),Nt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pt.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Pt.copy(Tt.boundingSphere.center)),Pt.applyMatrix4(R.matrixWorld).applyMatrix4(wt)),Array.isArray(Nt)){const Ft=Tt.groups;for(let Kt=0,Qt=Ft.length;Kt<Qt;Kt++){const kt=Ft[Kt],ce=Nt[kt.materialIndex];ce&&ce.visible&&m.push(R,Tt,ce,et,Pt.z,kt)}}else Nt.visible&&m.push(R,Tt,Nt,et,Pt.z,null)}}const yt=R.children;for(let Tt=0,Nt=yt.length;Tt<Nt;Tt++)Hs(yt[Tt],H,et,nt)}function xr(R,H,et,nt){const V=R.opaque,yt=R.transmissive,Tt=R.transparent;p.setupLightsView(et),K===!0&&mt.setGlobalState(_.clippingPlanes,et),nt&&Rt.viewport(D.copy(nt)),V.length>0&&yr(V,H,et),yt.length>0&&yr(yt,H,et),Tt.length>0&&yr(Tt,H,et),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function _r(R,H,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new cn(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?Bn:si,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const yt=p.state.transmissionRenderTarget[nt.id],Tt=nt.viewport||D;yt.setSize(Tt.z,Tt.w);const Nt=_.getRenderTarget();_.setRenderTarget(yt),_.getClearColor(Z),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),qt&&Ct.render(et);const Ft=_.toneMapping;_.toneMapping=yi;const Kt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),K===!0&&mt.setGlobalState(_.clippingPlanes,nt),yr(R,et,nt),b.updateMultisampleRenderTarget(yt),b.updateRenderTargetMipmap(yt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let kt=0,ce=H.length;kt<ce;kt++){const be=H[kt],Ae=be.object,rn=be.geometry,fe=be.material,Ht=be.group;if(fe.side===ze&&Ae.layers.test(nt.layers)){const Wn=fe.side;fe.side=en,fe.needsUpdate=!0,lc(Ae,et,nt,rn,fe,Ht),fe.side=Wn,fe.needsUpdate=!0,Qt=!0}}Qt===!0&&(b.updateMultisampleRenderTarget(yt),b.updateRenderTargetMipmap(yt))}_.setRenderTarget(Nt),_.setClearColor(Z,G),Kt!==void 0&&(nt.viewport=Kt),_.toneMapping=Ft}function yr(R,H,et){const nt=H.isScene===!0?H.overrideMaterial:null;for(let V=0,yt=R.length;V<yt;V++){const Tt=R[V],Nt=Tt.object,Ft=Tt.geometry,Kt=nt===null?Tt.material:nt,Qt=Tt.group;Nt.layers.test(et.layers)&&lc(Nt,H,et,Ft,Kt,Qt)}}function lc(R,H,et,nt,V,yt){R.onBeforeRender(_,H,et,nt,V,yt),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(_,H,et,nt,R,yt),V.transparent===!0&&V.side===ze&&V.forceSinglePass===!1?(V.side=en,V.needsUpdate=!0,_.renderBufferDirect(et,H,nt,V,R,yt),V.side=Si,V.needsUpdate=!0,_.renderBufferDirect(et,H,nt,V,R,yt),V.side=ze):_.renderBufferDirect(et,H,nt,V,R,yt),R.onAfterRender(_,H,et,nt,V,yt)}function Mr(R,H,et){H.isScene!==!0&&(H=Gt);const nt=Ut.get(R),V=p.state.lights,yt=p.state.shadowsArray,Tt=V.state.version,Nt=dt.getParameters(R,V.state,yt,H,et),Ft=dt.getProgramCacheKey(Nt);let Kt=nt.programs;nt.environment=R.isMeshStandardMaterial?H.environment:null,nt.fog=H.fog,nt.envMap=(R.isMeshStandardMaterial?N:S).get(R.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Kt===void 0&&(R.addEventListener("dispose",Mt),Kt=new Map,nt.programs=Kt);let Qt=Kt.get(Ft);if(Qt!==void 0){if(nt.currentProgram===Qt&&nt.lightsStateVersion===Tt)return hc(R,Nt),Qt}else Nt.uniforms=dt.getUniforms(R),R.onBeforeCompile(Nt,_),Qt=dt.acquireProgram(Nt,Ft),Kt.set(Ft,Qt),nt.uniforms=Nt.uniforms;const kt=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=mt.uniform),hc(R,Nt),nt.needsLights=Ff(R),nt.lightsStateVersion=Tt,nt.needsLights&&(kt.ambientLightColor.value=V.state.ambient,kt.lightProbe.value=V.state.probe,kt.directionalLights.value=V.state.directional,kt.directionalLightShadows.value=V.state.directionalShadow,kt.spotLights.value=V.state.spot,kt.spotLightShadows.value=V.state.spotShadow,kt.rectAreaLights.value=V.state.rectArea,kt.ltc_1.value=V.state.rectAreaLTC1,kt.ltc_2.value=V.state.rectAreaLTC2,kt.pointLights.value=V.state.point,kt.pointLightShadows.value=V.state.pointShadow,kt.hemisphereLights.value=V.state.hemi,kt.directionalShadowMap.value=V.state.directionalShadowMap,kt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,kt.spotShadowMap.value=V.state.spotShadowMap,kt.spotLightMatrix.value=V.state.spotLightMatrix,kt.spotLightMap.value=V.state.spotLightMap,kt.pointShadowMap.value=V.state.pointShadowMap,kt.pointShadowMatrix.value=V.state.pointShadowMatrix),nt.currentProgram=Qt,nt.uniformsList=null,Qt}function cc(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=lo.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function hc(R,H){const et=Ut.get(R);et.outputColorSpace=H.outputColorSpace,et.batching=H.batching,et.batchingColor=H.batchingColor,et.instancing=H.instancing,et.instancingColor=H.instancingColor,et.instancingMorph=H.instancingMorph,et.skinning=H.skinning,et.morphTargets=H.morphTargets,et.morphNormals=H.morphNormals,et.morphColors=H.morphColors,et.morphTargetsCount=H.morphTargetsCount,et.numClippingPlanes=H.numClippingPlanes,et.numIntersection=H.numClipIntersection,et.vertexAlphas=H.vertexAlphas,et.vertexTangents=H.vertexTangents,et.toneMapping=H.toneMapping}function zf(R,H,et,nt,V){H.isScene!==!0&&(H=Gt),b.resetTextureUnits();const yt=H.fog,Tt=nt.isMeshStandardMaterial?H.environment:null,Nt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Rs,Ft=(nt.isMeshStandardMaterial?N:S).get(nt.envMap||Tt),Kt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Qt=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),kt=!!et.morphAttributes.position,ce=!!et.morphAttributes.normal,be=!!et.morphAttributes.color;let Ae=yi;nt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ae=_.toneMapping);const rn=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,fe=rn!==void 0?rn.length:0,Ht=Ut.get(nt),Wn=p.state.lights;if(K===!0&&(ct===!0||R!==E)){const Mn=R===E&&nt.id===T;mt.setState(nt,R,Mn)}let de=!1;nt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Wn.state.version||Ht.outputColorSpace!==Nt||V.isBatchedMesh&&Ht.batching===!1||!V.isBatchedMesh&&Ht.batching===!0||V.isBatchedMesh&&Ht.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ht.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ht.instancing===!1||!V.isInstancedMesh&&Ht.instancing===!0||V.isSkinnedMesh&&Ht.skinning===!1||!V.isSkinnedMesh&&Ht.skinning===!0||V.isInstancedMesh&&Ht.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ht.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ht.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ht.instancingMorph===!1&&V.morphTexture!==null||Ht.envMap!==Ft||nt.fog===!0&&Ht.fog!==yt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==mt.numPlanes||Ht.numIntersection!==mt.numIntersection)||Ht.vertexAlphas!==Kt||Ht.vertexTangents!==Qt||Ht.morphTargets!==kt||Ht.morphNormals!==ce||Ht.morphColors!==be||Ht.toneMapping!==Ae||Ht.morphTargetsCount!==fe)&&(de=!0):(de=!0,Ht.__version=nt.version);let Tn=Ht.currentProgram;de===!0&&(Tn=Mr(nt,H,V));let qi=!1,dn=!1,Vs=!1;const Ce=Tn.getUniforms(),zn=Ht.uniforms;if(Rt.useProgram(Tn.program)&&(qi=!0,dn=!0,Vs=!0),nt.id!==T&&(T=nt.id,dn=!0),qi||E!==R){Rt.buffers.depth.getReversed()?(st.copy(R.projectionMatrix),Q0(st),td(st),Ce.setValue(L,"projectionMatrix",st)):Ce.setValue(L,"projectionMatrix",R.projectionMatrix),Ce.setValue(L,"viewMatrix",R.matrixWorldInverse);const ri=Ce.map.cameraPosition;ri!==void 0&&ri.setValue(L,_t.setFromMatrixPosition(R.matrixWorld)),Ot.logarithmicDepthBuffer&&Ce.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Ce.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,dn=!0,Vs=!0)}if(V.isSkinnedMesh){Ce.setOptional(L,V,"bindMatrix"),Ce.setOptional(L,V,"bindMatrixInverse");const Mn=V.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ce.setValue(L,"boneTexture",Mn.boneTexture,b))}V.isBatchedMesh&&(Ce.setOptional(L,V,"batchingTexture"),Ce.setValue(L,"batchingTexture",V._matricesTexture,b),Ce.setOptional(L,V,"batchingIdTexture"),Ce.setValue(L,"batchingIdTexture",V._indirectTexture,b),Ce.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&Ce.setValue(L,"batchingColorTexture",V._colorsTexture,b));const Gs=et.morphAttributes;if((Gs.position!==void 0||Gs.normal!==void 0||Gs.color!==void 0)&&Xt.update(V,et,Tn),(dn||Ht.receiveShadow!==V.receiveShadow)&&(Ht.receiveShadow=V.receiveShadow,Ce.setValue(L,"receiveShadow",V.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(zn.envMap.value=Ft,zn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&H.environment!==null&&(zn.envMapIntensity.value=H.environmentIntensity),dn&&(Ce.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ht.needsLights&&Nf(zn,Vs),yt&&nt.fog===!0&&pt.refreshFogUniforms(zn,yt),pt.refreshMaterialUniforms(zn,nt,O,W,p.state.transmissionRenderTarget[R.id]),lo.upload(L,cc(Ht),zn,b)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(lo.upload(L,cc(Ht),zn,b),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Ce.setValue(L,"center",V.center),Ce.setValue(L,"modelViewMatrix",V.modelViewMatrix),Ce.setValue(L,"normalMatrix",V.normalMatrix),Ce.setValue(L,"modelMatrix",V.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const Mn=nt.uniformsGroups;for(let ri=0,oi=Mn.length;ri<oi;ri++){const uc=Mn[ri];k.update(uc,Tn),k.bind(uc,Tn)}}return Tn}function Nf(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Ff(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,H,et){Ut.get(R.texture).__webglTexture=H,Ut.get(R.depthTexture).__webglTexture=et;const nt=Ut.get(R);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){const et=Ut.get(R);et.__webglFramebuffer=H,et.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,et=0){C=R,y=H,w=et;let nt=!0,V=null,yt=!1,Tt=!1;if(R){const Ft=Ut.get(R);if(Ft.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(L.FRAMEBUFFER,null),nt=!1;else if(Ft.__webglFramebuffer===void 0)b.setupRenderTarget(R);else if(Ft.__hasExternalTextures)b.rebindTextures(R,Ut.get(R.texture).__webglTexture,Ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const kt=R.depthTexture;if(Ft.__boundDepthTexture!==kt){if(kt!==null&&Ut.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(R)}}const Kt=R.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Tt=!0);const Qt=Ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[H])?V=Qt[H][et]:V=Qt[H],yt=!0):R.samples>0&&b.useMultisampledRTT(R)===!1?V=Ut.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?V=Qt[et]:V=Qt,D.copy(R.viewport),F.copy(R.scissor),B=R.scissorTest}else D.copy(ut).multiplyScalar(O).floor(),F.copy(X).multiplyScalar(O).floor(),B=tt;if(Rt.bindFramebuffer(L.FRAMEBUFFER,V)&&nt&&Rt.drawBuffers(R,V),Rt.viewport(D),Rt.scissor(F),Rt.setScissorTest(B),yt){const Ft=Ut.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ft.__webglTexture,et)}else if(Tt){const Ft=Ut.get(R.texture),Kt=H||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ft.__webglTexture,et||0,Kt)}T=-1},this.readRenderTargetPixels=function(R,H,et,nt,V,yt,Tt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Nt=Nt[Tt]),Nt){Rt.bindFramebuffer(L.FRAMEBUFFER,Nt);try{const Ft=R.texture,Kt=Ft.format,Qt=Ft.type;if(!Ot.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-nt&&et>=0&&et<=R.height-V&&L.readPixels(H,et,nt,V,Yt.convert(Kt),Yt.convert(Qt),yt)}finally{const Ft=C!==null?Ut.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(L.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(R,H,et,nt,V,yt,Tt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Nt=Nt[Tt]),Nt){const Ft=R.texture,Kt=Ft.format,Qt=Ft.type;if(!Ot.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-nt&&et>=0&&et<=R.height-V){Rt.bindFramebuffer(L.FRAMEBUFFER,Nt);const kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,kt),L.bufferData(L.PIXEL_PACK_BUFFER,yt.byteLength,L.STREAM_READ),L.readPixels(H,et,nt,V,Yt.convert(Kt),Yt.convert(Qt),0);const ce=C!==null?Ut.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(L.FRAMEBUFFER,ce);const be=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await J0(L,be,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,yt),L.deleteBuffer(kt),L.deleteSync(be),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,et=0){R.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);const nt=Math.pow(2,-et),V=Math.floor(R.image.width*nt),yt=Math.floor(R.image.height*nt),Tt=H!==null?H.x:0,Nt=H!==null?H.y:0;b.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,et,0,0,Tt,Nt,V,yt),Rt.unbindTexture()},this.copyTextureToTexture=function(R,H,et=null,nt=null,V=0){R.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,R=arguments[1],H=arguments[2],V=arguments[3]||0,et=null);let yt,Tt,Nt,Ft,Kt,Qt,kt,ce,be;const Ae=R.isCompressedTexture?R.mipmaps[V]:R.image;et!==null?(yt=et.max.x-et.min.x,Tt=et.max.y-et.min.y,Nt=et.isBox3?et.max.z-et.min.z:1,Ft=et.min.x,Kt=et.min.y,Qt=et.isBox3?et.min.z:0):(yt=Ae.width,Tt=Ae.height,Nt=Ae.depth||1,Ft=0,Kt=0,Qt=0),nt!==null?(kt=nt.x,ce=nt.y,be=nt.z):(kt=0,ce=0,be=0);const rn=Yt.convert(H.format),fe=Yt.convert(H.type);let Ht;H.isData3DTexture?(b.setTexture3D(H,0),Ht=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(b.setTexture2DArray(H,0),Ht=L.TEXTURE_2D_ARRAY):(b.setTexture2D(H,0),Ht=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);const Wn=L.getParameter(L.UNPACK_ROW_LENGTH),de=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Tn=L.getParameter(L.UNPACK_SKIP_PIXELS),qi=L.getParameter(L.UNPACK_SKIP_ROWS),dn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ae.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ae.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ft),L.pixelStorei(L.UNPACK_SKIP_ROWS,Kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qt);const Vs=R.isDataArrayTexture||R.isData3DTexture,Ce=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const zn=Ut.get(R),Gs=Ut.get(H),Mn=Ut.get(zn.__renderTarget),ri=Ut.get(Gs.__renderTarget);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let oi=0;oi<Nt;oi++)Vs&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(R).__webglTexture,V,Qt+oi),R.isDepthTexture?(Ce&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(H).__webglTexture,V,be+oi),L.blitFramebuffer(Ft,Kt,yt,Tt,kt,ce,yt,Tt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Ce?L.copyTexSubImage3D(Ht,V,kt,ce,be+oi,Ft,Kt,yt,Tt):L.copyTexSubImage2D(Ht,V,kt,ce,be+oi,Ft,Kt,yt,Tt);Rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ce?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Ht,V,kt,ce,be,yt,Tt,Nt,rn,fe,Ae.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Ht,V,kt,ce,be,yt,Tt,Nt,rn,Ae.data):L.texSubImage3D(Ht,V,kt,ce,be,yt,Tt,Nt,rn,fe,Ae):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,V,kt,ce,yt,Tt,rn,fe,Ae.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,V,kt,ce,Ae.width,Ae.height,rn,Ae.data):L.texSubImage2D(L.TEXTURE_2D,V,kt,ce,yt,Tt,rn,fe,Ae);L.pixelStorei(L.UNPACK_ROW_LENGTH,Wn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Tn),L.pixelStorei(L.UNPACK_SKIP_ROWS,qi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,dn),V===0&&H.generateMipmaps&&L.generateMipmap(Ht),Rt.unbindTexture()},this.copyTextureToTexture3D=function(R,H,et=null,nt=null,V=0){return R.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,nt=arguments[1]||null,R=arguments[2],H=arguments[3],V=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,et,nt,V)},this.initRenderTarget=function(R){Ut.get(R).__webglFramebuffer===void 0&&b.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?b.setTextureCube(R,0):R.isData3DTexture?b.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?b.setTexture2DArray(R,0):b.setTexture2D(R,0),Rt.unbindTexture()},this.resetState=function(){y=0,w=0,C=null,Rt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}class Yl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new Yl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ur extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Wr=new P,wh=new P;class hv extends De{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let i=0,s=e.length;i<s;i++){const r=e[i];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,i=0){e=Math.abs(e);const s=this.levels;let r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){const s=e.splice(i,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let i,s;for(i=1,s=e.length;i<s;i++){let r=e[i].distance;if(e[i].object.visible&&(r-=r*e[i].hysteresis),t<r)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){Wr.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(Wr);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Wr.setFromMatrixPosition(t.matrixWorld),wh.setFromMatrixPosition(this.matrixWorld);const i=Wr.distanceTo(wh)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&(o-=o*e[s].hysteresis),i>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const i=this.levels;for(let s=0,r=i.length;s<r;s++){const o=i[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}}class Bu extends je{constructor(t=null,e=1,i=1,s,r,o,a,c,l=xn,h=xn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zi extends Ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new oe,Sh=new oe,Xr=[],bh=new Wi,uv=new oe,js=new Se,Zs=new Ls;class bn extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,uv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),bh.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(bh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ls),Zs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(i),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),Sh.multiplyMatrices(i,ls),js.matrixWorld=Sh,js.raycast(t,Xr);for(let o=0,a=Xr.length;o<a;o++){const c=Xr[o];c.instanceId=r,c.object=this,e.push(c)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bu(new Float32Array(s*this.count),s,this.count,Co,In));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class yo extends Xi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Mo=new P,wo=new P,Eh=new oe,Ks=new Au,qr=new Ls,fa=new P,Th=new P;class fv extends De{constructor(t=new Me,e=new yo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Mo.fromBufferAttribute(e,s-1),wo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Mo.distanceTo(wo);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;Eh.copy(s).invert(),Ks.copy(t.ray).applyMatrix4(Eh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=h.getX(x),M=h.getX(x+1),v=Yr(this,t,Ks,c,p,M);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(d),p=Yr(this,t,Ks,c,x,m);p&&e.push(p)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){const p=Yr(this,t,Ks,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=Yr(this,t,Ks,c,g-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Yr(n,t,e,i,s,r){const o=n.geometry.attributes.position;if(Mo.fromBufferAttribute(o,s),wo.fromBufferAttribute(o,r),e.distanceSqToSegment(Mo,wo,fa,Th)>i)return;fa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(fa);if(!(c<t.near||c>t.far))return{distance:c,point:Th.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Ah=new P,Ch=new P;class Ni extends fv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ah.fromBufferAttribute(e,s),Ch.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ah.distanceTo(Ch);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hu extends je{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new vt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new P,s=[],r=[],o=[],a=new P,c=new oe;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class $l extends Vn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dv extends $l{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function jl(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const $r=new P,da=new jl,pa=new jl,ma=new jl;class pv extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),l=$r);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),da.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),pa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),ma.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(da.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),pa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ma.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(da.calc(c),pa.calc(c),ma.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Rh(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function mv(n,t){const e=1-n;return e*e*t}function gv(n,t){return 2*(1-n)*n*t}function vv(n,t){return n*n*t}function or(n,t,e,i){return mv(n,t)+gv(n,e)+vv(n,i)}function xv(n,t){const e=1-n;return e*e*e*t}function _v(n,t){const e=1-n;return 3*e*e*n*t}function yv(n,t){return 3*(1-n)*n*n*t}function Mv(n,t){return n*n*n*t}function ar(n,t,e,i,s){return xv(n,t)+_v(n,e)+yv(n,i)+Mv(n,s)}class Vu extends Vn{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wv extends Vn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y),ar(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gu extends Vn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sv extends Vn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wu extends Vn{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bv extends Vn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y),or(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xu extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Rh(a,c.x,l.x,h.x,u.x),Rh(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new vt().fromArray(s))}return this}}var Ph=Object.freeze({__proto__:null,ArcCurve:dv,CatmullRomCurve3:pv,CubicBezierCurve:Vu,CubicBezierCurve3:wv,EllipseCurve:$l,LineCurve:Gu,LineCurve3:Sv,QuadraticBezierCurve:Wu,QuadraticBezierCurve3:bv,SplineCurve:Xu});class Ev extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ph[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Ph[s.type]().fromJSON(s))}return this}}class Dh extends Ev{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Gu(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Wu(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Vu(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Xu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new $l(t,e,i,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zl extends Me{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Xe(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new P,f=new vt,d=new P,g=new P,x=new P;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=e;M++){const v=i+M*h*s,_=Math.sin(v),A=Math.cos(v);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*_,u.y=t[y].y,u.z=t[y].x*A,o.push(u.x,u.y,u.z),f.x=M/e,f.y=y/(t.length-1),a.push(f.x,f.y);const w=c[3*y+0]*_,C=c[3*y+1],T=c[3*y+0]*A;l.push(w,C,T)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const _=v+M*t.length,A=_,y=_+t.length,w=_+t.length+1,C=_+1;r.push(A,y,C),r.push(w,C,y)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zl(t.points,t.segments,t.phiStart,t.phiLength)}}class zs extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new P,h=new vt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class _e extends Me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=i/2;let p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function M(){const _=new P,A=new P;let y=0;const w=(e-t)/i;for(let C=0;C<=r;C++){const T=[],E=C/r,D=E*(e-t)+t;for(let F=0;F<=s;F++){const B=F/s,Z=B*c+a,G=Math.sin(Z),I=Math.cos(Z);A.x=D*G,A.y=-E*i+m,A.z=D*I,u.push(A.x,A.y,A.z),_.set(G,w,I).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-E),T.push(g++)}x.push(T)}for(let C=0;C<s;C++)for(let T=0;T<r;T++){const E=x[T][C],D=x[T+1][C],F=x[T+1][C+1],B=x[T][C+1];(t>0||T!==0)&&(h.push(E,D,B),y+=3),(e>0||T!==r-1)&&(h.push(D,F,B),y+=3)}l.addGroup(p,y,0),p+=y}function v(_){const A=g,y=new vt,w=new P;let C=0;const T=_===!0?t:e,E=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),g++;const D=g;for(let F=0;F<=s;F++){const Z=F/s*c+a,G=Math.cos(Z),I=Math.sin(Z);w.x=T*I,w.y=m*E,w.z=T*G,u.push(w.x,w.y,w.z),f.push(0,E,0),y.x=G*.5+.5,y.y=I*.5*E+.5,d.push(y.x,y.y),g++}for(let F=0;F<s;F++){const B=A+F,Z=D+F;_===!0?h.push(Z,Z+1,B):h.push(Z+1,Z,B),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vi extends _e{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Vi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kl extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new P,_=new P,A=new P;for(let y=0;y<e.length;y+=3)d(e[y+0],v),d(e[y+1],_),d(e[y+2],A),c(v,_,A,M)}function c(M,v,_,A){const y=A+1,w=[];for(let C=0;C<=y;C++){w[C]=[];const T=M.clone().lerp(_,C/y),E=v.clone().lerp(_,C/y),D=y-C;for(let F=0;F<=D;F++)F===0&&C===y?w[C][F]=T:w[C][F]=T.clone().lerp(E,F/D)}for(let C=0;C<y;C++)for(let T=0;T<2*(y-C)-1;T++){const E=Math.floor(T/2);T%2===0?(f(w[C][E+1]),f(w[C+1][E]),f(w[C][E])):(f(w[C][E+1]),f(w[C+1][E+1]),f(w[C+1][E]))}}function l(M){const v=new P;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new P;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(_,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const v=o[M+0],_=o[M+2],A=o[M+4],y=Math.max(v,_,A),w=Math.min(v,_,A);y>.9&&w<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const M=new P,v=new P,_=new P,A=new P,y=new vt,w=new vt,C=new vt;for(let T=0,E=0;T<r.length;T+=9,E+=6){M.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),y.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),C.set(o[E+4],o[E+5]),A.copy(M).add(v).add(_).divideScalar(3);const D=m(A);x(y,E+0,M,D),x(w,E+2,v,D),x(C,E+4,_,D)}}function x(M,v,_,A){A<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kl(t.vertices,t.indices,t.radius,t.details)}}class vr extends Dh{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Dh().fromJSON(s))}return this}}const Tv={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=qu(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(i&&(r=Dv(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return fr(r,o,e,a,c,d,0),o}};function qu(n,t,e,i,s){let r,o;if(s===Vv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Lh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Lh(r,n[r],n[r+1],o);return o&&Lo(o,o.next)&&(pr(o),o=o.next),o}function Gi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Lo(e,e.next)||Re(e.prev,e,e.next)===0)){if(pr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Nv(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Cv(n,i,s,r):Av(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),pr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Rv(Gi(n),t,e),fr(n,t,e,i,s,r,2)):o===2&&Pv(n,t,e,i,s,r):fr(Gi(n),t,e,i,s,r,1);break}}}function Av(n){const t=n.prev,e=n,i=n.next;if(Re(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&fs(s,a,r,c,o,l,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cv(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Re(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Ml(d,g,t,e,i),M=Ml(x,m,t,e,i);let v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&fs(a,h,c,u,l,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&fs(a,h,c,u,l,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&fs(a,h,c,u,l,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&fs(a,h,c,u,l,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rv(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Lo(s,r)&&Yu(s,i,i.next,r)&&dr(s,r)&&dr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),pr(i),pr(i.next),i=n=r),i=i.next}while(i!==n);return Gi(i)}function Pv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ov(o,a)){let c=$u(o,a);o=Gi(o,o.next),c=Gi(c,c.next),fr(o,t,e,i,s,r,0),fr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Dv(n,t,e,i){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=qu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(kv(l));for(s.sort(Lv),r=0;r<s.length;r++)e=Iv(s[r],e);return e}function Lv(n,t){return n.x-t.x}function Iv(n,t){const e=Uv(n,t);if(!e)return t;const i=$u(e,n);return Gi(i,i.next),Gi(e,e.next)}function Uv(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&fs(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),dr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&zv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function zv(n,t){return Re(n.prev,n,t.prev)<0&&Re(t.next,n,n.next)<0}function Nv(n,t,e,i){let s=n;do s.z===0&&(s.z=Ml(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Fv(s)}function Fv(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Ml(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function kv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function fs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ov(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Bv(n,t)&&(dr(n,t)&&dr(t,n)&&Hv(n,t)&&(Re(n.prev,n,t.prev)||Re(n,t.prev,t))||Lo(n,t)&&Re(n.prev,n,n.next)>0&&Re(t.prev,t,t.next)>0)}function Re(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Lo(n,t){return n.x===t.x&&n.y===t.y}function Yu(n,t,e,i){const s=Zr(Re(n,t,e)),r=Zr(Re(n,t,i)),o=Zr(Re(e,i,n)),a=Zr(Re(e,i,t));return!!(s!==r&&o!==a||s===0&&jr(n,e,t)||r===0&&jr(n,i,t)||o===0&&jr(e,n,i)||a===0&&jr(e,t,i))}function jr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Zr(n){return n>0?1:n<0?-1:0}function Bv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Yu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function dr(n,t){return Re(n.prev,n,n.next)<0?Re(n,t,n.next)>=0&&Re(n,n.prev,t)>=0:Re(n,t,n.prev)<0||Re(n,n.next,t)<0}function Hv(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $u(n,t){const e=new wl(n.i,n.x,n.y),i=new wl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Lh(n,t,e,i){const s=new wl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wl(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Vv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class lr{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return lr.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Ih(t),Uh(i,t);let o=t.length;e.forEach(Ih);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Uh(i,e[c]);const a=Tv.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ih(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Uh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Es extends Kl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Es(t.radius,t.detail)}}class Ns extends Me{constructor(t=new vr([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function l(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;lr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];lr.isClockWise(M)===!0&&(g[m]=M.reverse())}const x=lr.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){const M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){const M=x[m],v=M[0]+u,_=M[1]+u,A=M[2]+u;i.push(v,_,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Gv(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new Ns(i,t.curveSegments)}}function Gv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Te extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new P,f=new P,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const M=[],v=p/i;let _=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const y=A/e;u.x=-t*Math.cos(s+y*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+y*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(y+_,1-v),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const v=h[p][M+1],_=h[p][M],A=h[p+1][M],y=h[p+1][M+1];(p!==0||o>0)&&d.push(v,_,y),(p!==i-1||c<Math.PI)&&d.push(_,A,y)}this.setIndex(d),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ye extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const x=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class me extends Xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jl extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wv extends Jl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new oe,zh=new P,Nh=new P;class ju{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wl,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(zh),Nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nh),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fh=new oe,Js=new P,va=new P;class Xv extends ju{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Js.setFromMatrixPosition(t.matrixWorld),i.position.copy(Js),va.copy(i.position),va.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(va),i.updateMatrixWorld(),s.makeTranslation(-Js.x,-Js.y,-Js.z),Fh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh)}}class qv extends Jl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Yv extends ju{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $v extends Jl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Yv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jv extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);const co=Math.PI*2,Io=9.81,lt=(n,t,e)=>n<t?t:n>e?e:n,we=(n,t,e)=>n+(t-n)*e,vn=(n,t,e)=>{const i=lt((e-n)/(t-n),0,1);return i*i*(3-2*i)},Pe=n=>{let t=n%co;return t>Math.PI&&(t-=co),t<=-Math.PI&&(t+=co),t},se=(n,t,e,i)=>Math.hypot(n-e,t-i);class Ge{state;constructor(t){this.state=t>>>0}next(){this.state=this.state+1831565813>>>0;let t=this.state;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}chance(t){return this.next()<t}}function Kr(n,t){let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Zv(n,t){const e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return we(we(Kr(e,i),Kr(e+1,i),o),we(Kr(e,i+1),Kr(e+1,i+1),o),a)}function Mi(n,t,e=4){let i=0,s=.5,r=0;for(let o=0;o<e;o++)i+=Zv(n,t)*s,r+=s,n=n*2.03+17.1,t=t*2.03+9.7,s*=.5;return i/r}const $t={sloop:{id:"sloop",length:22,beam:6.6,free:2.1,draft:2.1,hull:420,speed:13.5,inertia:6,turn:.36,guns:4,reload:6,crew:30,cargo:140,price:0,castle:1.1,masts:[{at:.04,height:23,squares:0}]},brigantine:{id:"brigantine",length:30,beam:8.4,free:2.6,draft:2.7,hull:720,speed:13,inertia:9,turn:.28,guns:7,reload:7,crew:60,cargo:200,price:2400,castle:1.7,masts:[{at:.17,height:27,squares:3},{at:-.19,height:29,squares:0}]},merchant:{id:"merchant",length:32,beam:10,free:3.2,draft:3.3,hull:760,speed:9,inertia:14,turn:.18,guns:3,reload:10,crew:32,cargo:420,price:3e3,castle:2.6,masts:[{at:.21,height:24,squares:2},{at:-.05,height:27,squares:2},{at:-.31,height:18,squares:0}]},frigate:{id:"frigate",length:42,beam:11,free:3.5,draft:3.6,hull:1300,speed:14,inertia:13,turn:.22,guns:13,reload:8,crew:140,cargo:320,price:7500,castle:1.9,masts:[{at:.26,height:34,squares:3},{at:0,height:39,squares:3},{at:-.27,height:29,squares:2}]},galleon:{id:"galleon",length:48,beam:13.6,free:4.4,draft:4.2,hull:2100,speed:10.5,inertia:18,turn:.15,guns:16,reload:10,crew:190,cargo:500,price:14e3,castle:4.2,masts:[{at:.27,height:35,squares:3},{at:.02,height:42,squares:3},{at:-.26,height:30,squares:2}]},warship:{id:"warship",length:58,beam:15.4,free:5.4,draft:5,hull:3200,speed:11.5,inertia:22,turn:.13,guns:22,reload:11,crew:320,cargo:480,price:28e3,castle:3,masts:[{at:.27,height:43,squares:4},{at:.02,height:50,squares:4},{at:-.26,height:37,squares:3}]}},Kv=["sloop","brigantine","merchant","frigate","galleon","warship"];function mr(n){if(n>=.5||n<=-.5)return n>=.5?.02:.62;if(n>.12){const t=(n-.12)/.38;return Math.max(.02,Math.pow(Math.max(0,1-Math.pow(t,2.1)),.62))}if(n<-.2){const t=(-.2-n)/.3;return 1-.38*t*t}return 1}const cr=5200,ho=-34,nn=[{id:"gallows",kind:"haven",x:0,z:0,r:230,peak:62,danger:0,seed:11},{id:"ambergate",kind:"port",x:1750,z:-850,r:250,peak:48,danger:0,seed:23},{id:"mangrove",kind:"tropical",x:-900,z:1150,r:200,peak:55,danger:0,seed:31},{id:"teeth",kind:"rocky",x:950,z:1500,r:170,peak:88,danger:1,seed:47},{id:"bastion",kind:"fort",x:2700,z:850,r:190,peak:40,danger:2,seed:53},{id:"palmreach",kind:"tropical",x:-2150,z:-500,r:260,peak:70,danger:1,seed:61},{id:"hollow",kind:"cave",x:-650,z:-1900,r:210,peak:96,danger:1,seed:71},{id:"saltmere",kind:"ruins",x:1100,z:-2600,r:220,peak:52,danger:2,seed:83},{id:"graveyard",kind:"wreck",x:-2500,z:1900,r:150,peak:20,danger:2,seed:97},{id:"blackreef",kind:"hideout",x:-3300,z:-2300,r:240,peak:104,danger:3,seed:101},{id:"crownwatch",kind:"fort",x:3200,z:-2700,r:210,peak:58,danger:3,seed:113},{id:"widow",kind:"rocky",x:600,z:3300,r:190,peak:110,danger:3,seed:127}],En=n=>nn.find(t=>t.id===n);function Oe(n,t,e){const i=t-n.x,s=e-n.z,r=Math.hypot(i,s);if(r>n.r*1.7)return ho;const o=Math.atan2(s,i),a=.72+.55*Mi(Math.cos(o)*1.7+n.seed,Math.sin(o)*1.7-n.seed,3),c=r/(n.r*a),l=ho+(ho*-1+2.2)*(1-vn(.92,1.45,c)),h=n.kind==="rocky"||n.kind==="cave"||n.kind==="hideout",u=1-vn(h?.45:.25,.9,c),f=Mi(t*.016+n.seed,e*.016,4),d=h?1-Math.abs(Mi(t*.028,e*.028+n.seed,4)*2-1):f,g=u*n.peak*lt(.15+(h?d*d:f*f*1.9),0,1.1);return l+g}function Pn(n,t){let e=ho;for(const i of nn)e=Math.max(e,Oe(i,n,t));return e}function So(n,t,e=90){let i=n.r*.7;const s=Math.cos(t),r=Math.sin(t);for(;i<n.r*2&&Oe(n,n.x+s*i,n.z+r*i)>-9;)i+=8;return{x:n.x+s*(i+e),z:n.z+r*(i+e)}}const Zu=[{id:"fort-bastion",islandId:"bastion",angle:Math.PI*.85,guns:5,hp:700},{id:"fort-crownwatch",islandId:"crownwatch",angle:Math.PI*.75,guns:7,hp:1100}];function Ku(n){const t=En(n.islandId),e=Math.cos(n.angle),i=Math.sin(n.angle);let s=t.r*1.5;for(;s>20&&Oe(t,t.x+e*s,t.z+i*s)<4;)s-=4;const r=t.x+e*s,o=t.z+i*s;return{x:r,y:Math.max(4,Oe(t,r,o)),z:o}}const Sl=[{length:173,amp:.95,dir:0,steep:.55},{length:101,amp:.55,dir:.42,steep:.6},{length:63,amp:.34,dir:-.55,steep:.65},{length:39,amp:.21,dir:.78,steep:.7},{length:24,amp:.13,dir:-.25,steep:.72},{length:15,amp:.082,dir:1.15,steep:.72},{length:9.2,amp:.05,dir:-1.05,steep:.7},{length:5.7,amp:.03,dir:.2,steep:.65}],bl=.7;function Ql(n){return Sl.map((t,e)=>{const i=co/t.length,s=e<3?n:.45+n*.55,r=t.amp*s,o=Math.min(t.steep/(i*Math.max(r,.001)*Sl.length),1.6)*lt(.45+n*.3,0,1);return{dx:Math.sin(bl+t.dir),dz:Math.cos(bl+t.dir),k:i,w:Math.sqrt(Io*i),amp:r,q:o}})}function Jv(n,t){let e=1;for(const i of nn){const s=Math.hypot(n-i.x,t-i.z),r=lt((s-i.r*.95)/(i.r*1.1),0,1);e=Math.min(e,.18+.82*r*r*(3-2*r))}return e}function ke(n,t,e,i){const s=Jv(t,e);let r=t,o=e,a=0;for(let c=0;c<3;c++){let l=0,h=0;a=0;for(const u of n){const f=u.k*(u.dx*r+u.dz*o)-u.w*i,d=u.amp*s,g=Math.cos(f);l+=u.q*d*u.dx*g,h+=u.q*d*u.dz*g,a+=d*Math.sin(f)}r=t-l,o=e-h}return a}const kh=[0,.42,.72,1],Qv=[-.4,-.2,0,.2,.4],tx=[-.42,0,.42],Ts=(n,t,e)=>t===n.player?n.profile.upgrades[e]:0;function ex(n){const t=Math.abs(n);return t>2.62?.06:t>2.1?we(.62,.06,(t-2.1)/.52):t>1?we(1,.62,(t-1)/1.1):we(.82,1,t)}const Ju=n=>lt(n*.5,-1.05,1.05);function nx(n){const t=$t[n.cls];let e=0,i=0;return t.masts.forEach((s,r)=>{i+=s.height,e+=s.height*((n.masts[r]??0)>0?1:0)}),e/i*we(.2,1,n.sails)}function Qu(n){return n.vx*Math.sin(n.heading)+n.vz*Math.cos(n.heading)}function ix(n,t,e){const i=$t[t.cls],s=Math.sin(t.heading),r=Math.cos(t.heading);let o=t.vx*s+t.vz*r,a=t.vx*r-t.vz*s;const c=t.sinking===0,l=Pe(n.weather.windHeading-t.heading),h=Ju(l),u=t.controls.trim??h,f=.5*lt(t.crew/i.crew,.35,1);t.yard+=lt(u-t.yard,-f*e,f*e),t.trimEfficiency=lt(1-Math.abs(t.yard-h)*.9,.25,1),t.sailSet+=lt((c?t.controls.sail:0)-t.sailSet,-e*.9,e*.9);const d=we(kh[Math.floor(t.sailSet)]??1,kh[Math.ceil(t.sailSet)]??1,t.sailSet%1),g=lt(n.weather.windSpeed/11,.35,1.45),x=1+Ts(n,t,"sails")*.07,m=1-lt(t.water,0,1)*.55;let p=i.speed*x*m*g*ex(l)*t.trimEfficiency*d*nx(t);(t.controls.anchor||t.aground||!c)&&(p=0);const M=p>o?1/i.inertia:1/(i.inertia*(t.controls.anchor?.22:1.5));o+=(p-o)*M*e,a+=-a*lt(e*(t.controls.anchor?2:.9),0,1),a+=Math.sin(l)*d*n.weather.windSpeed*.006*e*(t.controls.anchor?0:1);const v=c?t.controls.helm:0;t.rudder+=lt(v-t.rudder,-e*1.4,e*1.4);const _=lt(Math.abs(o)/(i.speed*.45),.16,1)*we(.25,1,t.rudderHp),A=1+Ts(n,t,"rudder")*.1,y=-t.rudder*i.turn*A*_*(o<-.3?-1:1)*(t.aground?.3:1);t.yawRate+=(y-t.yawRate)*lt(e*(3/Math.sqrt(i.inertia)),0,1),t.heading=Pe(t.heading+t.yawRate*e);const w=Math.sin(t.heading),C=Math.cos(t.heading);t.vx=o*w+a*C,t.vz=o*C-a*w;const T=t.x+t.vx*e,E=t.z+t.vz*e,D=T+w*i.length*.46,F=E+C*i.length*.46,B=o<0?-1:1,Z=B>0?D:T-w*i.length*.46,G=B>0?F:E-C*i.length*.46;if(Pn(Z,G)>-i.draft||Pn(T,E)>-i.draft){const I=Math.abs(o);!t.aground&&I>2.5&&(t.hp-=I*I*.9,t.leaks+=1,n.events.push({kind:"aground",x:Z,y:0,z:G,size:I,ship:t.id})),t.aground=!0,t.vx*=-.25,t.vz*=-.25;const W=Pn(t.x+25,t.z)-Pn(t.x-25,t.z),O=Pn(t.x,t.z+25)-Pn(t.x,t.z-25),Y=Math.hypot(W,O)||1;t.x-=W/Y*e*3,t.z-=O/Y*e*3}else t.x=T,t.z=E,t.aground=!1;tf(n,t,l,d,e)}function tf(n,t,e,i,s){const r=$t[t.cls],o=Math.sin(t.heading),a=Math.cos(t.heading);let c=0,l=0,h=0,u=0,f=0,d=0;for(const C of Qv){const T=r.beam/2*mr(C),E=C*r.length;for(const D of tx){const F=D*2*T,B=mr(C),Z=t.x+E*o+F*a,G=t.z+E*a-F*o,I=ke(n.waves,Z,G,n.time),W=t.y+E*Math.sin(t.pitch)+F*Math.sin(t.roll),O=lt(I-W,-r.draft,r.free);c+=O*B,l+=O*B*E,h+=O*B*F,u+=B,f+=B*E*E,d+=B*F*F}}const g=Io/(r.draft*.55),x=t.sinking>0?t.sinking*.09:0,m=t.water*r.free*.8+x*r.free,p=(c/u-m)*g;t.vy+=(p-t.vy*1.5)*s,t.y+=t.vy*s;const M=l/f*g*.75;t.pitchRate+=(M-t.pitchRate*1.5)*s,t.pitch=lt(t.pitch+t.pitchRate*s,-.5,.5);const v=Math.sin(e)*i*lt(n.weather.windSpeed/14,0,1.6)*.16,_=t.yawRate*Qu(t)*.012,A=t.sinking>0?Math.min(.9,t.sinking*.05)*(t.id%2?1:-1):t.water*.18,y=(t.recoil.port<1?-(1-t.recoil.port):0)+(t.recoil.starboard<1?1-t.recoil.starboard:0),w=h/d*g*.55+(v+_+A+y*.05-t.roll*.15)*2.2;t.rollRate+=(w-t.rollRate*1.1)*s,t.roll=lt(t.roll+t.rollRate*s,-.9,.9)}const Fs={round:{speed:112,drag:7e-4,damage:27,pellets:1,spread:.011},chain:{speed:88,drag:.0012,damage:8,pellets:1,spread:.018},grape:{speed:84,drag:.0028,damage:3.2,pellets:6,spread:.055},shell:{speed:98,drag:9e-4,damage:34,pellets:1,spread:.016}},sx=.27,tc=.62,ec=n=>Math.max(1,$t[n.cls].guns-Math.floor(n.gunsLost/2)),ef=(n,t)=>$t[t.cls].reload*(1-Ts(n,t,"reload")*.09)*(1+1.4*lt(1-t.crew/($t[t.cls].crew*.7),0,1));function nf(n,t,e){const i=$t[n.cls],s=-.3+.6*(e+.5)/i.guns,o=(t==="port"?1:-1)*(i.beam/2)*mr(s),a=s*i.length,c=Math.sin(n.heading),l=Math.cos(n.heading);return{x:n.x+a*c+o*l,y:n.y+i.free*.72+a*Math.sin(n.pitch)+o*Math.sin(n.roll),z:n.z+a*l-o*c}}function As(n,t,e){const i=Math.atan2(t-n.x,e-n.z),s=Pe(i-n.heading);return{side:s>0?"port":"starboard",off:Math.abs(Math.abs(s)-Math.PI/2),angle:i}}function rx(n,t,e){const i=Fs[n];let s=0,r=0,o=Math.cos(t)*i.speed,a=Math.sin(t)*i.speed;const c=1/30;for(let l=0;l<300&&s<e;l++){const h=Math.hypot(o,a);if(o-=i.drag*h*o*c,a-=(i.drag*h*a+Io)*c,s+=o*c,r+=a*c,r<-60)break}return s>=e?r:-1e3}function sf(n,t,e){let i=-.12,s=sx;for(let r=0;r<16;r++){const o=(i+s)/2;rx(n,o,t)<e?i=o:s=o}return(i+s)/2}function rf(n,t,e,i,s,r){if(t.sinking>0||t.boarding!==null)return!1;const o=As(t,i,r);if(o.off>tc||t.reload[o.side]>0)return!1;let a=ec(t);if(t===n.player){if(a=Math.min(a,n.profile.ammo[e]),a<=0)return n.events.push({kind:"empty",x:t.x,y:t.y,z:t.z,size:1,ship:t.id}),!1;n.profile.ammo[e]-=a}t.reload[o.side]=ef(n,t),t.recoil[o.side]=0;for(let c=0;c<a;c++)n.pending.push({delay:c*.05+n.rng.range(0,.08),ship:t.id,side:o.side,gun:c,ammo:e,tx:i,ty:s,tz:r});return!0}function ox(n,t){for(const e of n.pending){if(e.delay-=t,e.delay>0)continue;const i=n.ships.find(f=>f.id===e.ship);if(!i||i.sinking>0)continue;const s=Fs[e.ammo],r=nf(i,e.side,e.gun),o=se(r.x,r.z,e.tx,e.tz),a=As(i,e.tx,e.tz),c=o>1?Math.atan2(e.tx-r.x,e.tz-r.z):a.angle,l=(e.side==="port"?1:-1)*i.rollRate*.09,h=sf(e.ammo,o,e.ty-r.y)+l,u=s.damage*(1+Ts(n,i,"guns")*.12);for(let f=0;f<s.pellets;f++){const d=c+n.rng.range(-s.spread,s.spread),g=h+n.rng.range(-s.spread,s.spread)*.45,x=s.speed*n.rng.range(.97,1.03);n.balls.push({id:n.nextId++,ammo:e.ammo,owner:i.id,faction:i.faction,x:r.x,y:r.y,z:r.z,vx:Math.sin(d)*Math.cos(g)*x+i.vx,vy:Math.sin(g)*x,vz:Math.cos(d)*Math.cos(g)*x+i.vz,life:12,damage:u,hitSails:[]})}n.events.push({kind:"fire",x:r.x,y:r.y,z:r.z,size:Math.atan2(Math.sin(c),Math.cos(c)),ship:i.id})}n.pending=n.pending.filter(e=>e.delay>0)}function uo(n,t,e){t.crew=Math.max(0,t.crew-e),t===n.player&&(n.profile.morale=lt(n.profile.morale-e*.4,0,100))}function El(n,t,e,i){t.fires.length>=4||!n.rng.chance(i)||(t.fires.push({at:lt(e,-.45,.45),heat:.35}),n.events.push({kind:"ignite",x:t.x,y:t.y,z:t.z,size:1,ship:t.id}))}function Fi(n,t,e){const i=1-Ts(n,t,"hull")*.1;t.hp=Math.max(0,t.hp-e*i)}function xa(n,t,e){if(!(e!==n.player.id||t===n.player)){t.byPlayer=!0;for(const i of n.ships)(i===t||i.faction===t.faction&&se(i.x,i.z,t.x,t.z)<700)&&(i.ai.hostile=!0)}}function ax(n,t,e,i,s,r,o,a){const c=$t[e.cls],l=Math.sin(e.heading),h=Math.cos(e.heading),u=(i-e.x)*l+(r-e.z)*h,f=(i-e.x)*h-(r-e.z)*l;if(Math.abs(u)>c.length*.62||Math.abs(f)>c.beam*1.2)return!1;const d=s-(e.y+u*Math.sin(e.pitch)+f*Math.sin(e.roll)),g=u/c.length,x=(v,_=1)=>{n.events.push({kind:v,x:i,y:s,z:r,size:_,ship:e.id})};for(let v=0;v<c.masts.length;v++){const _=c.masts[v],A=_.at*c.length,y=e.masts[v]??0;if(y<=0||d<c.free||d>c.free+_.height)continue;const w=t.ammo==="chain"?2.2:.75;if(Math.hypot(f,u-A)<w)return e.masts[v]=y-(t.ammo==="chain"?.3:t.ammo==="grape"?.01:.34),e.sails=Math.max(0,e.sails-.02),xa(n,e,t.owner),(e.masts[v]??0)<=0?(e.masts[v]=0,e.sails=Math.max(0,e.sails-.12),n.events.push({kind:"mastFall",x:i,y:s,z:r,size:v,ship:e.id}),uo(n,e,n.rng.int(1,5))):x("hitMast"),!0;if(t.hitSails.includes(e.id*8+v)||d<c.free+4)continue;const C=o-e.x,T=a-e.z;if(_.squares>0?(C*l+T*h-A)*(u-A)<=0&&Math.abs(f)<c.beam*.75:(C*h-T*l)*f<=0&&Math.abs(u-A)<c.length*.22){t.hitSails.push(e.id*8+v);const D=t.ammo==="chain"?.085:t.ammo==="grape"?.006:.018;e.sails=Math.max(0,e.sails-D*(30/c.length)),xa(n,e,t.owner),x("hitSail",D*20)}}const m=g<-.24?c.castle:0;if(Math.abs(u)>c.length/2||Math.abs(f)>c.beam/2*mr(g)+.35||d<-1.3||d>c.free+m+.9)return!1;if(xa(n,e,t.owner),g<-.45&&d<1.2)return e.rudderHp=Math.max(0,e.rudderHp-(t.ammo==="grape"?.01:.25)),Fi(n,e,t.damage*.5),x("hitRudder"),!0;if(t.ammo==="grape")return Fi(n,e,t.damage*.35),d>c.free*.5&&n.rng.chance(.2)&&uo(n,e,1),x("hitHull",.25),!0;const M=Math.abs(t.vx*l+t.vz*h)/(Math.hypot(t.vx,t.vz)||1)>.8?1.6:1;return Fi(n,e,t.damage*M),d<.7&&t.ammo!=="chain"&&n.rng.chance(.3)?e.leaks=Math.min(8,e.leaks+1):d>c.free*.45&&d<c.free*1.1&&n.rng.chance(.14)&&(e.gunsLost+=1,x("hitGun")),n.rng.chance(.28*M)&&uo(n,e,n.rng.int(1,3)),t.ammo==="shell"?(x("explode",1.4),El(n,e,g,.45)):(x("hitHull",1),El(n,e,g,.015)),e.hp<e.maxHp*.3&&n.rng.chance(.012)&&(Fi(n,e,e.maxHp*.3),n.events.push({kind:"explode",x:e.x,y:e.y+c.free,z:e.z,size:5,ship:e.id})),!0}function lx(n,t){for(const e of n.balls){const i=Fs[e.ammo],s=Math.hypot(e.vx,e.vy,e.vz);e.vx-=i.drag*s*e.vx*t,e.vy-=(i.drag*s*e.vy+Io)*t,e.vz-=i.drag*s*e.vz*t,e.life-=t;const r=Math.max(1,Math.ceil(s*t/.9)),o=t/r;for(let a=0;a<r&&e.life>0;a++){const c=e.x,l=e.z;e.x+=e.vx*o,e.y+=e.vy*o,e.z+=e.vz*o;for(const h of n.ships)if(h.id!==e.owner&&!h.sunk&&ax(n,e,h,e.x,e.y,e.z,c,l)){e.life=0;break}if(e.life<=0)break;for(const h of n.forts)e.faction==="player"&&h.hp>0&&se(e.x,e.z,h.x,h.z)<17&&e.y>h.y-3&&e.y<h.y+13&&(h.hp=Math.max(0,h.hp-e.damage*(e.ammo==="grape"||e.ammo==="chain"?.2:1)),n.events.push({kind:h.hp>0?"hitLand":"fortDown",x:e.x,y:e.y,z:e.z,size:2,ship:0}),e.life=0);if(e.life<=0)break;e.y<6&&e.y<ke(n.waves,e.x,e.z,n.time)?(n.events.push({kind:"splash",x:e.x,y:e.y,z:e.z,size:e.ammo==="grape"?.25:1,ship:0}),e.life=0):e.y>-1&&e.y<Pn(e.x,e.z)&&(n.events.push({kind:"hitLand",x:e.x,y:e.y,z:e.z,size:e.ammo==="grape"?.25:1,ship:0}),e.life=0)}}n.balls=n.balls.filter(e=>e.life>0)}function cx(n,t,e){if(t.reload.port=Math.max(0,t.reload.port-e),t.reload.starboard=Math.max(0,t.reload.starboard-e),t.recoil.port+=e,t.recoil.starboard+=e,t.sinking>0){t.sinking+=e,t.sinking>34&&(t.sunk=!0);return}const i=$t[t.cls],s=lt(t.crew/i.crew,0,1),r=n.weather.rain;let o=!1;for(const c of t.fires)Fi(n,t,c.heat*4.2*e),t.sails=Math.max(0,t.sails-c.heat*.006*e),c.heat=Math.min(1,c.heat+(.05-s*.11-r*.08)*e),c.heat>.8&&n.rng.chance(e*.05)&&(o=!0);o&&El(n,t,(t.fires[0]?.at??0)+n.rng.range(-.3,.3),1),t.fires=t.fires.filter(c=>c.heat>0);const a=(.012+Ts(n,t,"pumps")*.007)*s;t.water=lt(t.water+(t.leaks*.0035-a*(t.leaks>0?.6:1))*e,0,1),t.leaks>0&&n.rng.chance(e*.05*s)&&(t.leaks-=1),(t.hp<=0||t.water>=1)&&(t.sinking=e,t.hp=0,t.boarding=null,n.events.push({kind:"sink",x:t.x,y:t.y,z:t.z,size:i.length,ship:t.id}))}function hx(n){for(let t=0;t<n.ships.length;t++)for(let e=t+1;e<n.ships.length;e++){const i=n.ships[t],s=n.ships[e];if(i.sunk||s.sunk||i.boarding!==null||s.boarding!==null)continue;const r=$t[i.cls],o=$t[s.cls];if(se(i.x,i.z,s.x,s.z)>(r.length+o.length)/2)continue;let a=0,c=0,l=0;for(const x of[-.32,0,.32])for(const m of[-.32,0,.32]){const p=i.x+Math.sin(i.heading)*x*r.length,M=i.z+Math.cos(i.heading)*x*r.length,v=s.x+Math.sin(s.heading)*m*o.length,_=s.z+Math.cos(s.heading)*m*o.length,A=Math.hypot(v-p,_-M)||1,y=(r.beam+o.beam)/2-A;y>a&&(a=y,c=(v-p)/A,l=(_-M)/A)}if(a<=0)continue;const h=r.hull,u=o.hull,f=u/(h+u),d=h/(h+u);i.x-=c*a*f,i.z-=l*a*f,s.x+=c*a*d,s.z+=l*a*d;const g=(i.vx-s.vx)*c+(i.vz-s.vz)*l;g<=0||(i.vx-=c*g*f,i.vz-=l*g*f,s.vx+=c*g*d,s.vz+=l*g*d,g>2&&(i===n.player&&(s.byPlayer=!0),s===n.player&&(i.byPlayer=!0),Fi(n,i,g*g*1.6*f),Fi(n,s,g*g*1.6*d),i.rollRate+=.05*g*f,s.rollRate-=.05*g*d,n.events.push({kind:"collide",x:(i.x+s.x)/2,y:1,z:(i.z+s.z)/2,size:g,ship:i.id})))}}function nc(n){const t=n.player;for(const e of n.ships){if(e===t||e.sinking>0||e.captured)continue;const i=($t[t.cls].beam+$t[e.cls].beam)/2+12,s=Math.hypot(t.vx-e.vx,t.vz-e.vz),r=se(t.x,t.z,e.x,e.z);if(s<5&&r<i+Math.min($t[t.cls].length,$t[e.cls].length)*.3)return e}return null}const te=(n,t,e)=>new P(n,t,e);function of(n,t,e,i){const s=n.index?n.toNonIndexed():n;s!==n&&n.dispose();const r=s.getAttribute("position").count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([t,e,i],a*3);return s.setAttribute("color",new Ne(o,3)),s}function _n(n,t){return new Zl(n.map(([e,i])=>new vt(e,i)),t)}function gs(n,t,e=.36,i=.95,s=.8){const r=l=>e*(.8+.2*Math.sin(l*Math.PI)),o=[];for(let l=0;l<=7;l++)o.push([r(l/7),l/7*i]);const a=_n(o,14),c=a.getAttribute("uv");for(let l=0;l<c.count;l++)c.setXY(l,c.getY(l)*i/5+e,c.getX(l)*14/8);n.add(t.wood,a,s);for(const l of[.05,i-.05]){const h=new zs(e*.78,14);h.rotateX(l>i/2?-Math.PI/2:Math.PI/2),h.translate(0,l,0),n.add(t.wood,h,s*.72)}for(const l of[.07,.27,.73,.93]){const h=new ye(r(l)+.008,.017,4,14);h.rotateX(Math.PI/2),h.translate(0,l*i,0),n.add(t.iron,h)}}function ti(n,t,e=.85,i=.7,s=.9,r=1){n.box(t.wood,e,i,s,0,i/2,0,0,r);const o=.07,a=.015;for(const c of[-1,1]){for(const l of[-1,1])n.box(t.wood,o,i+a*2,o,c*(e-o)/2+c*a,i/2,l*(s-o)/2+l*a,0,r*.72);for(const l of[o/2,i-o/2])n.box(t.wood,o,o,s,c*(e-o)/2+c*a,l,0,0,r*.78);n.box(t.wood,.02,.06,Math.hypot(i,s)-.2,c*(e/2+a),i/2,0,0,r*.7,Math.atan2(i,s))}for(const c of[-1,1])for(const l of[o/2,i-o/2])n.box(t.wood,e,o,o,0,l,c*(s-o)/2+c*a,0,r*.78);for(const c of[-s*.22,s*.22])n.box(t.wood,e+a,.02,.05,0,i+.008,c,0,r*.7)}function bo(n,t,e=.36,i=2){for(let s=0;s<i;s++)for(let r=0;r<4-s;r++){const o=new ye(e-r*.075-s*.03,.036,5,16);o.rotateX(Math.PI/2),o.rotateY(r*.9+s),o.translate(0,.036+s*.066,0),n.add(t.rope,o,.85+(r+s)%3*.1)}}function Oh(n,t,e=.6){for(let i=0;i<3;i++){const s=new ye(.13,.024,4,12);s.scale(1-i*.12,e/.26,1),s.rotateY(i*.5-.5),s.translate(0,-e/2,0),n.add(t.rope,s,.82+i*.1)}n.rod(t.rope,te(0,-.02,0),te(0,-.14,0),.05,.05,6,.75)}function Tl(n,t,e=1){n.add(t.brass,_n([[0,0],[.19*e,0],[.2*e,.04*e],[.15*e,.08*e]],6));const i=new _e(.17*e,.14*e,.42*e,6,1,!0);i.translate(0,.29*e,0),n.add(t.glass,i);for(let r=0;r<6;r++){const o=r/6*Math.PI*2+Math.PI/6;n.rod(t.brass,te(Math.sin(o)*.145*e,.08*e,Math.cos(o)*.145*e),te(Math.sin(o)*.175*e,.5*e,Math.cos(o)*.175*e),.014*e,.014*e,4)}n.add(t.brass,_n([[.21*e,.5*e],[.2*e,.53*e],[.07*e,.68*e],[.05*e,.76*e],[.07*e,.78*e],[0,.8*e]],6));const s=new ye(.05*e,.012*e,4,8);s.translate(0,.84*e,0),n.add(t.brass,s)}function Al(n,t){const e=new _e(.17,.13,.3,10,1,!0);e.translate(0,.15,0),n.add(t.wood,e,.7);const i=new _e(.12,.16,.28,10,1,!0);i.scale(-1,1,1),i.translate(0,.16,0),n.add(t.wood,i,.4);const s=new zs(.13,10);s.rotateX(-Math.PI/2),s.translate(0,.03,0),n.add(t.wood,s,.35);for(const o of[.06,.25]){const a=new ye(.135+o*.14,.01,4,10);a.rotateX(Math.PI/2),a.translate(0,o,0),n.add(t.iron,a)}const r=new ye(.16,.012,4,10,Math.PI);r.translate(0,.29,0),n.add(t.rope,r)}function Cl(n,t,e,i=3){for(let s=0;s<i;s++){const r=new Te(.34,8,6);r.scale(1,.5,.68),r.rotateY(e.range(0,3)),r.translate(s<2?(s-.5)*.62:e.range(-.15,.15),s<2?.17:.48,e.range(-.08,.08));const o=e.range(.14,.22);n.add(t.cloth,of(r,o,o*.78,o*.5)),n.push(s<2?(s-.5)*.62+.3:.28,s<2?.2:.5,0),n.box(t.rope,.09,.07,.07,0,0,0),n.pop()}}function ux(n,t,e=.085){n.box(t.dark,e*7,.04,e*7,0,.02,0);for(let i=0;i<3;i++){const s=3-i;for(let r=0;r<s;r++)for(let o=0;o<s;o++){const a=new Te(e,7,5);a.translate((r-(s-1)/2)*e*2,.04+e+i*e*1.42,(o-(s-1)/2)*e*2),n.add(t.iron,a)}}}function fx(n,t){for(const i of[-.25,.25])n.box(t.dark,1.25,.24,.09,.05,.36,i),n.box(t.dark,.72,.2,.09,.3,.56,i),n.box(t.dark,.3,.14,.09,.5,.7,i),n.box(t.iron,.16,.025,.1,.42,.78,i);n.box(t.dark,1.1,.07,.5,.02,.27,0),n.box(t.dark,.5,.1,.2,-.42,.42,0,0,.8,0,.2);for(const i of[-.42,.46]){const s=i>0?.19:.15;n.box(t.dark,.15,.13,.84,i,s,0,0,.85);for(const r of[-.39,.39]){const o=new _e(s,s,.1,12);o.rotateX(Math.PI/2),o.translate(i,s,r),n.add(t.wood,o,.55);const a=new _e(.035,.035,.14,6);a.rotateX(Math.PI/2),a.translate(i,s,r),n.add(t.iron,a)}}const e=_n([[0,-1.04],[.05,-1.02],[.065,-.97],[.04,-.92],[.13,-.88],[.165,-.82],[.16,-.78],[.155,-.32],[.172,-.3],[.172,-.25],[.146,-.23],[.126,.45],[.142,.47],[.142,.51],[.12,.53],[.106,.84],[.138,.9],[.145,.96],[.122,.99],[.066,.99],[.066,.7]],12);e.rotateZ(-Math.PI/2),e.translate(.42,.74,0),n.add(t.iron,e),n.rod(t.iron,te(.42,.74,-.31),te(.42,.74,.31),.055,.055,8);for(const i of[-1,1]){n.rope(t.rope,te(-.56,.74,i*.07),te(.95,.5,i*.72),.03,.16);const s=new ye(.05,.014,4,8);s.translate(1,.5,i*.72),n.add(t.iron,s)}}function dx(n,t){n.rod(t.iron,te(0,0,0),te(0,.22,0),.03,.03,6);for(const i of[-.07,.07])n.rod(t.iron,te(0,.2,0),te(0,.34,i),.018,.018,4);const e=_n([[0,-.4],[.03,-.38],[.05,-.3],[.05,0],[.04,.02],[.034,.36],[.046,.4],[.046,.44],[.02,.44]],8);e.rotateZ(-Math.PI/2+.12),e.translate(.05,.34,0),n.add(t.iron,e),n.rod(t.wood,te(-.34,.3,0),te(-.62,.2,0),.022,.03,6,.6)}function px(n,t,e=1){n.rod(t.iron,te(0,0,0),te(0,-2*e,0),.055*e,.075*e,6);const i=new ye(.17*e,.03*e,5,12);i.rotateY(Math.PI/2),i.translate(0,.16*e,0),n.add(t.iron,i),n.box(t.wood,.17*e,.17*e,1.7*e,0,-.16*e,0,0,.5);for(const r of[-.5,.5])n.box(t.iron,.19*e,.05*e,.05*e,0,-.16*e,r*e);const s=new ye(.72*e,.065*e,5,14,Math.PI*.78);s.rotateZ(Math.PI+Math.PI*.11),s.translate(0,-1.3*e,0),n.add(t.iron,s);for(const r of[-1,1]){const o=new Vi(.2*e,.4*e,3);o.scale(1,1,.3),o.rotateZ(r*-.5),o.translate(r*.68*e,-1.52*e,0),n.add(t.iron,o)}}function Rl(n,t,e=4.6,i=1.55,s=!0){const r=i*.36,o=14,a=8,c=h=>i/2*Math.pow(Math.max(0,1-Math.pow(Math.abs(h),h>0?2.2:3.4)),.55)*(h<0?.55+.45*Math.min(1,(h+1)*5):1),l=(h,u)=>{const f=[],d=[],g=[];for(let m=0;m<=o;m++){const p=m/o*2-1,M=Math.max(.02,c(p)-h),v=p*p*r*.42;for(let _=0;_<=a;_++){const A=_/a*Math.PI;f.push(Math.cos(A)*M,r+v-Math.pow(Math.sin(A),.7)*(r-h)*(1-Math.pow(Math.abs(p),5)*.5),p*e/2),d.push(p*e/5,_/3.5)}}for(let m=0;m<o;m++)for(let p=0;p<a;p++){const M=m*(a+1)+p,v=M+a+1;u?g.push(M,M+1,v,M+1,v+1,v):g.push(M,v,M+1,M+1,v,v+1)}const x=new Me;return x.setAttribute("position",new Jt(f,3)),x.setAttribute("uv",new Jt(d,2)),x.setIndex(g),x.computeVertexNormals(),x};n.add(t.dark,l(0,!1),1.15),n.add(t.wood,l(.04,!0),.6);for(const h of[-1,1])for(let u=0;u<o;u++){const f=u/o*2-1,d=(u+1)/o*2-1;n.rod(t.wood,te(h*c(f),r+f*f*r*.42,f*e/2),te(h*c(d),r+d*d*r*.42,d*e/2),.035,.035,5,.55)}n.box(t.dark,.06,.1,e*.9,0,.02,0);for(const h of[-.5,-.1,.3,.62])n.box(t.wood,c(h)*2-.06,.04,.22,0,r*.72,h*e/2,0,.8);if(s)for(const h of[-1,1])n.rod(t.wood,te(h*.2,r*.76+.04,-e*.36),te(h*.26,r*.76+.06,e*.3),.024,.022,5,.9),n.box(t.wood,.14,.02,.6,h*.27,r*.76+.07,e*.36,0,.9)}function Pl(n,t,e,i="stand"){const s=[[.82,.78,.68],[.5,.2,.17],[.22,.3,.42],[.62,.55,.4],[.3,.28,.26],[.74,.7,.5],[.36,.42,.3]],r=[[.2,.2,.24],[.42,.34,.24],[.66,.62,.52],[.16,.14,.12]],o=[[1,1,1],[.8,.74,.7],[.55,.45,.4],[1.12,1.02,.96]],a=e.pick(s),c=e.pick(r),l=e.pick(o),h=i==="sit",u=h?.42:.84,f=(w,C,T=1)=>of(w,C[0]*T,C[1]*T,C[2]*T),d=(w,C,T,E,D,F,B=1)=>{const Z=new P().subVectors(T,C),G=new _e(D,E,Z.length(),6);G.applyMatrix4(new oe().compose(C.clone().add(T).multiplyScalar(.5),new bi().setFromUnitVectors(te(0,1,0),Z.normalize()),te(1,1,1))),n.add(w,f(G,F,B))},g=i==="haul"?.22:i==="lean"?.1:.03;for(const w of[-1,1]){const C=h?te(w*.1,u,.4):te(w*.1,u*.5,w*g*.6),T=h?te(w*.1,.06,.44):te(w*.11,.05,w*g);d(t.cloth,te(w*.09,u,0),C,.095,.075,c),d(t.cloth,C,T,.075,.06,e.chance(.5)?c:[.72,.7,.64]);const E=new Hn(.1,.07,.24);E.translate(T.x,.035,T.z+.05),n.add(t.black,E,2.4)}const x=i==="haul"?.32:i==="lean"?.2:0,m=te(0,u+.5*Math.cos(x),.5*Math.sin(x)),p=new _e(.2,.155,.56,8);p.scale(1,1,.66),p.rotateX(x),p.translate(0,u+.27*Math.cos(x),.27*Math.sin(x)),n.add(t.cloth,f(p,a));const M=new _e(.165,.165,.09,8);M.scale(1,1,.7),M.translate(0,u+.03,0),n.add(t.cloth,f(M,e.chance(.4)?[.5,.12,.1]:[.14,.11,.09]));const v=i==="haul"?[te(-.12,m.y+.1,m.z+.48),te(.12,m.y-.12,m.z+.42)]:i==="lean"?[te(-.3,m.y-.32,m.z+.3),te(.3,m.y-.32,m.z+.3)]:i==="point"?[te(-.27,m.y-.52,.03),te(.42,m.y+.16,.5)]:h?[te(-.2,u+.06,.3),te(.2,u+.06,.3)]:[te(-.28,m.y-.54,.04),te(.28,m.y-.54,e.range(-.05,.12))];for(const w of[-1,1]){const C=te(w*.22,m.y,m.z),T=v[w<0?0:1],E=C.clone().lerp(T,.5).add(te(w*.06,-.08,-.07));d(t.cloth,C,E,.062,.05,a,.92),d(t.skin,E,T,.045,.036,l);const D=new Te(.045,6,4);D.translate(T.x,T.y,T.z),n.add(t.skin,f(D,l))}const _=te(0,m.y+.21,m.z+x*.06);d(t.skin,m,_,.05,.045,l);const A=new Te(.115,9,7);A.scale(.92,1.08,1),A.translate(_.x,_.y+.07,_.z),n.add(t.skin,f(A,l));const y=e.int(0,3);if(y===0){const w=new Te(.122,9,5,0,Math.PI*2,0,Math.PI*.46);w.translate(_.x,_.y+.08,_.z-.005),n.add(t.cloth,f(w,e.chance(.5)?[.55,.14,.12]:[.2,.26,.36]));const C=new Te(.035,5,4);C.translate(_.x,_.y+.07,_.z-.125),n.add(t.cloth,f(C,[.4,.12,.1]))}else if(y===1){const w=new _e(.21,.23,.025,3);w.translate(_.x,_.y+.15,_.z),n.add(t.black,w,2.2);const C=new _e(.1,.12,.1,8);C.translate(_.x,_.y+.2,_.z),n.add(t.black,C,2.2)}else if(y===2){const w=new _e(.2,.22,.015,10);w.translate(_.x,_.y+.15,_.z),n.add(t.cloth,f(w,[.72,.62,.36]));const C=new _e(.095,.115,.09,8);C.translate(_.x,_.y+.19,_.z),n.add(t.cloth,f(C,[.68,.58,.33]))}else{const w=new Te(.119,8,5,0,Math.PI*2,0,Math.PI*.52);w.rotateX(-.35),w.translate(_.x,_.y+.078,_.z-.008),n.add(t.black,w,e.range(1.5,6))}}function Ei(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Me;let l=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Bh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const g=Bh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Bh(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ne(o,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ae=(n,t)=>n.free+Math.max(0,t-.25)*n.free*.9+Math.max(0,-t-.25)*n.free*.3,gr=(n,t)=>t<-.24?n.castle:0,ir=(n,t)=>-n.draft*(1-vn(.3,.52,t)*.75-vn(-.35,-.52,t)*.35),$e=(n,t)=>ae(n,t)+gr(n,t);function ge(n,t,e){const i=ae(n,t)+gr(n,t)+.95,s=ir(n,t);let r;return e<0?r=.1+.83*Math.pow(lt((e-s)/-s,0,1),.42):e<n.free*.55?r=.93+.07*(e/(n.free*.55)):r=1-.13*lt((e-n.free*.55)/Math.max(1,i-n.free*.55),0,1),n.beam/2*mr(t)*r}const mx={wood:"deck",dark:"trim",iron:"iron",rope:"hemp",glass:"window",brass:"gilt",cloth:"cloth",skin:"skin",black:"dark"},Ue=mx,Dt=(n,t,e)=>new P(n,t,e);function gx(n,t,e){for(const r of[-1,1])n.box("trim",.13,.32,e+.13,r*t/2,.16,0,0,1.25);for(const r of[-1,1])n.box("trim",t+.13,.32,.13,0,.16,r*e/2,0,1.25);n.box("dark",t,.04,e,0,.1,0);const i=Math.round(t/.2),s=Math.round(e/.2);for(let r=1;r<i;r++)n.box("deck",.07,.05,e,-t/2+r*t/i,.28,0,0,.6);for(let r=1;r<s;r++)n.box("deck",t,.05,.07,0,.255,-e/2+r*e/s,0,.5)}function vx(n){n.add("trim",_n([[.66,0],[.66,.07],[.5,.1],[.3,.1]],16),1.2),n.add("deck",_n([[.3,.1],[.25,.3],[.23,.55],[.3,.86]],12),.55);for(let t=0;t<6;t++){const e=t/6*Math.PI*2;n.box("deck",.09,.72,.13,Math.sin(e)*.3,.48,Math.cos(e)*.3,e,.7)}n.add("deck",_n([[.3,.86],[.5,.9],[.5,1.08],[.22,1.13],[0,1.13]],16),.62);for(const t of[.9,1.08]){const e=new ye(.505,.018,4,16);e.rotateX(Math.PI/2),e.translate(0,t,0),n.add("iron",e)}for(let t=0;t<8;t++){const e=t/8*Math.PI*2;n.box("dark",.1,.09,.06,Math.sin(e)*.5,.99,Math.cos(e)*.5,e)}for(const t of[.5,.5+Math.PI])n.rod("deck",Dt(Math.sin(t)*.45,.99,Math.cos(t)*.45),Dt(Math.sin(t)*1.75,.99,Math.cos(t)*1.75),.05,.035,6,.75);for(let t=0;t<4;t++)n.box("iron",.05,.05,.2,Math.sin(t*1.57+.4)*.58,.12,Math.cos(t*1.57+.4)*.58,t*1.57+.4)}function xx(n){for(const s of[-.2,.2])n.box("trim",.2,1,.1,0,.5,s,0,1.2),n.box("trim",.46,.08,.16,0,.04,s,0,1.1);n.rod("deck",Dt(0,1,-.2),Dt(0,1,.2),.13,.13,10,.5),n.rod("iron",Dt(0,1,-.42),Dt(0,1,.24),.035,.035,6);for(let s=0;s<5;s++){const r=new ye(.14,.02,4,10);r.translate(0,1,-.14+s*.07),n.add("hemp",r)}for(const s of[-.13,.13])n.rope("hemp",Dt(s,1,0),Dt(s*2.2,0,.1),.02);for(const s of[-.36,-.44]){const r=new ye(.62,.04,6,28);r.translate(0,1,s),n.add("deck",r,.5)}const t=new _e(.11,.11,.16,10);t.rotateX(Math.PI/2),t.translate(0,1,-.4),n.add("deck",t,.45);const e=new Te(.06,8,5);e.translate(0,1,-.5),n.add("gilt",e);for(let s=0;s<8;s++){const r=s/8*Math.PI*2,o=Math.cos(r),a=Math.sin(r);n.rod("deck",Dt(o*.1,1+a*.1,-.4),Dt(o*.64,1+a*.64,-.4),.034,.028,6,.55),n.rod("deck",Dt(o*.64,1+a*.64,-.4),Dt(o*.9,1+a*.9,-.4),.034,.02,6,.6)}n.box("trim",.55,.85,.42,0,.425,1.15,0,1.3),n.box("trim",.63,.05,.5,0,.87,1.15,0,1);for(const s of[-.14,.14])n.box("window",.2,.2,.02,s,.62,.935);const i=new Te(.15,10,5,0,Math.PI*2,0,Math.PI/2);i.translate(0,.9,1.15),n.add("gilt",i)}function _x(n){for(const t of[-.26,.26])n.box("trim",.09,.72,.09,t,.36,0,0,1.3);n.box("trim",.74,.08,.2,0,.74,0,0,1.3);for(const t of[-1,1])n.box("trim",.46,.04,.3,t*.19,.86,0,0,1.1,0,-t*.42);n.add("gilt",_n([[.03,.66],[.07,.64],[.1,.56],[.12,.42],[.17,.32],[.2,.3],[.19,.29],[.1,.4]],10)),n.rope("hemp",Dt(0,.44,0),Dt(0,.12,0),.014)}function yx(n){n.add("gilt",_n([[.08,-.5],[.13,-.2],[.2,.18],[.25,.5],[.22,.62],[.1,.7],[.08,.78]],9));const t=new Te(.15,10,8);t.scale(.9,1.1,1),t.translate(0,.92,.02),n.add("gilt",t);const e=new Te(.17,8,6,0,Math.PI*2,0,Math.PI*.6);e.rotateX(-.6),e.translate(0,.93,-.03),n.add("gilt",e,.7);for(let i=0;i<6;i++){const s=i/6*Math.PI*2;n.rod("gilt",Dt(Math.sin(s)*.11,1.04,Math.cos(s)*.11),Dt(Math.sin(s)*.13,1.18,Math.cos(s)*.13),.02,.006,4)}for(const i of[-1,1])n.rod("gilt",Dt(i*.23,.56,0),Dt(i*.24,.3,.14),.065,.055,6),n.rod("gilt",Dt(i*.24,.3,.14),Dt(-i*.08,.36,.24),.055,.045,6),n.rod("gilt",Dt(i*.16,.5,-.1),Dt(i*.3,-.1,-.6),.1,.03,5,.8)}function Mx(n,t,e,i){const s=t.length,r=.55+s/90,o=-s/2,a=(X,tt=.6)=>ge(t,X/s,$e(t,X/s)+tt),c=-.24*s,l=t.masts.map(X=>[X.at*s-1.5,X.at*s+.9]);l.push([c-.3,c+1.5]);const h=(X,tt)=>{for(let U=.37*s-X/2;U-X/2>c;U-=.25){const K=U-X/2,ct=U+X/2;if(!(l.some(([st,wt])=>K<wt&&ct>st)||a(ct)<tt/2+.8))return l.push([K-.3,ct+.3]),U}return null},u=lt(s/36,.75,1.3),f=h(1.5,1.4);f!==null&&(n.push(0,$e(t,f/s),f,0,lt(u,.75,1.1)),vx(n),n.pop());let d=null;for(const[X,tt]of[[2.6,2.2],[2.2,1.8]]){const U=h(X*u,tt*u);U!==null&&(d??=U,n.push(0,$e(t,U/s),U),gx(n,tt*u,X*u),n.pop())}if(s>28&&i){const X=lt(s*.14,4,6.2),tt=h(X+.4,1.7);if(tt!==null){const U=$e(t,tt/s);for(const K of[-X*.28,X*.28]){n.box("trim",1.5,.34,.2,0,U+.17,tt+K,0,1.2);const ct=new ye(.72,.022,4,12,Math.PI);ct.translate(0,U+.42,tt+K*.8),n.add("hemp",ct)}n.push(0,U+.3,tt),Rl(n,Ue,X,1.5),n.pop()}}const g=lt(Math.round(t.guns/3),1,6),x=[];for(let X=0;X<g;X++){const tt=we(-.17,.3,(X+.5)/g);if(t.masts.some(ct=>Math.abs((ct.at-.05-tt)*s)<1.5))continue;const U=tt*s;x.push(U);const K=$e(t,tt);for(const ct of[-1,1]){const st=ge(t,tt,K+.74*r);n.box("dark",.2,.46*r,.6*r,ct*st,K+.74*r,U),n.push(ct*(st-1.02*r),K,U,ct>0?0:Math.PI,r),fx(n,Ue),n.pop(),n.push(ct*(st-.42),K,U+.95*r,0,1),ux(n,Ue,.07*r),n.pop(),n.rod("deck",Dt(ct*(st-.2),K+.02,U-.75*r),Dt(ct*(st-.1),K+.9,U-.9*r),.025,.025,5,.6),n.rod("cloth",Dt(ct*(st-.1),K+.9,U-.9*r),Dt(ct*(st-.085),K+1.08,U-.925*r),.06,.06,6,.4),(X+(ct>0?1:0))%2===0&&(n.push(ct*(st-.5),K,U-1.05*r,X),Al(n,Ue),n.pop())}}const m=$e(t,-.36);for(const X of s>28?[-.31,-.43]:[-.36])for(const tt of[-1,1])n.push(tt*(ge(t,X,m+.95)+.02),ae(t,X)+t.castle+1.08,X*s,tt>0?0:Math.PI),dx(n,Ue),n.pop();const p=(X,tt)=>Math.abs(X)<1.5&&l.some(([U,K])=>tt>U-.5&&tt<K+.5)?!1:!x.some(U=>Math.abs(tt-U)<1.5*r&&Math.abs(X)>a(tt)-2.4*r);for(let X=0,tt=0;X<Math.round(s/2.6)&&tt<200;tt++){const U=e.range(-.2,.36)*s,K=a(U)-.95;if(K<.9)continue;const ct=(e.chance(.5)?-1:1)*e.range(.35,1)*K;if(!p(ct,U))continue;const st=$e(t,U/s),wt=e.range(0,6.3),_t=e.int(0,7);if(X++,n.push(ct,st,U,wt),_t<=1)gs(n,Ue,e.range(.3,.38),e.range(.82,1),e.range(.6,.85)),_t===1&&Math.abs(ct)<K-.5&&(n.push(.74,0,.1,1),gs(n,Ue,.3,.8,.7),n.pop());else if(_t===2){for(const Pt of[-.25,.25])n.box("trim",.7,.1,.1,0,.05,Pt,0,1.2);n.push(0,.42,-.45,0,1,Math.PI/2),gs(n,Ue,.34,.9,.7),n.pop()}else _t===3?ti(n,Ue,e.range(.7,1),e.range(.55,.8),e.range(.7,1),e.range(.75,1.05)):_t===4?(ti(n,Ue,.95,.7,.95,.9),n.push(.05,.71,-.04,.4),ti(n,Ue,.66,.5,.7,1),n.pop()):_t===5?Cl(n,Ue,e,e.int(2,3)):_t===6?bo(n,Ue,e.range(.3,.42),e.int(1,3)):(Al(n,Ue),n.push(.5,0,.2),bo(n,Ue,.3,1),n.pop());n.pop()}const M=-.36*s;n.push(0,m,M,0,lt(.85+s/200,.9,1.15)),xx(n),n.pop(),n.push(0,t.free+t.castle+.98,c,0,.9),_x(n),n.pop();const v=ae(t,-.5)+t.castle+.95,_=ge(t,-.5,t.free)*2,A=1.1+s/70;for(const X of s>44?[-_*.38,0,_*.38]:[-_*.38,_*.38]){const tt=X===0?1.5:.9;n.rod("iron",Dt(X,v-.3,o),Dt(X,v+tt*.6,o-.42),.05,.04,5),n.rod("iron",Dt(X,v+tt*.6,o-.42),Dt(X,v+tt,o-.45),.04,.04,5),n.push(X,v+tt,o-.45,0,X===0?A*1.25:A),Tl(n,Ue),n.pop()}if(t.castle>=1.6)for(const X of[-.95,.95])n.rod("iron",Dt(X,t.free+t.castle*.8,c+.1),Dt(X,t.free+t.castle*.8,c+.36),.02,.02,4),n.push(X,t.free+t.castle*.8-.42,c+.36,0,.5),Tl(n,Ue),n.pop();const y=Math.min(1.7,t.castle);n.box("trim",1,y-.06,.05,0,t.free+y/2,c+.15,0,.75);for(const X of[-.56,.56])n.box("trim",.1,y+.06,.1,X,t.free+y/2,c+.15,0,1.5);n.box("trim",1.24,.1,.12,0,t.free+y+.03,c+.15,0,1.5);for(const X of[-.24,.24])for(const tt of[.28,.72])n.box("trim",.36,y*.34,.03,X,t.free+y*tt,c+.185,0,1.05);for(const X of[.2,.8])n.box("iron",.3,.05,.02,-.36,t.free+y*X,c+.2);const w=new ye(.05,.012,4,8);w.translate(.38,t.free+y*.5,c+.2),n.add("gilt",w);const C=ge(t,-.24,t.free+1)*2-.3,T=Math.ceil(t.castle/.35)*.33;for(const X of[-1,1]){const tt=X*(C*.42-.6),U=Dt(tt,t.free+.9,c+T+.1),K=Dt(tt,t.free+t.castle+.95,c+.15);n.rod("trim",U,K,.045,.045,6,1.3),n.rod("trim",Dt(tt,t.free,c+T+.1),U,.055,.045,6,1.3),n.rod("trim",Dt(tt,t.free+t.castle*.5,c+T*.5+.1),U.clone().lerp(K,.5),.035,.035,5,1.3);for(const ct of[-.56,.56])n.box("trim",.05,.22,Math.hypot(T,t.castle),X*C*.42+ct,t.free+t.castle/2,c+T/2+.16,0,1.1,Math.atan2(t.castle,T))}const E=t.castle>2?2:1,D=ae(t,-.5)+t.castle-.85,F=Math.max(2,Math.floor(_/1.25));for(let X=0;X<=F;X++){const tt=-_*.4-_*.4/(F-1)+_*.8*X/(F-1);if(Math.abs(tt)>_*.47)continue;n.rod("gilt",Dt(tt,D-(E-1)*1.7-.6,o-.12),Dt(tt,D+.6,o-.12),.05,.04,6);const U=new Te(.07,6,5);U.translate(tt,D+.66,o-.12),n.add("gilt",U)}const B=new ye(_*.42,.07,5,18,Math.PI);B.scale(1,.32,1),B.translate(0,D+.62,o-.1),n.add("gilt",B),n.box("band",_*.5,.3,.06,0,D-(E-1)*1.7-1.12,o-.1);for(const X of[-.17,.17])n.box("gilt",_*.52,.04,.08,0,D-(E-1)*1.7-1.12+X,o-.1);if(n.rod("spar",Dt(0,v-.4,o+.1),Dt(0,v+1.6+s*.06,o-.7),.06,.035,6),t.castle>=2.5)for(const X of[-1,1]){const U=ae(t,-.445)+t.castle-.75,K=X*(ge(t,-.445,U)+.2),ct=s*.085;n.box("trim",.62,1.5,ct,K,U,-.445*s,0,1.2);for(let _t=0;_t<3;_t++)n.box("window",.06,.8,ct*.22,K+X*.31,U+.1,-.445*s+(_t-1)*ct*.3);for(const _t of[-.78,.6,.78])n.box("gilt",.74,.07,ct+.12,K,U+_t,-.445*s);const st=new Te(.5,8,4,0,Math.PI*2,0,Math.PI/2);st.scale(.7,.9,ct/.95),st.translate(K,U+.8,-.445*s),n.add("trim",st,.9);const wt=new Vi(.34,1.1,6);wt.scale(1,-1,ct/.8),wt.translate(K,U-1.3,-.445*s),n.add("trim",wt,1.1)}for(const X of[.15,.5,.85])n.box("iron",.36,.09,1.5,0,we(-t.draft*.8,t.free*.45,X),o-.55);const Z=.5+s/60;for(const X of[-1,1]){const U=$e(t,.375),K=ge(t,.375,U+.8);n.rod("trim",Dt(X*(K-.5),U+.7,.375*s-.25),Dt(X*(K+1),U+.95,.375*s+.15),.15,.13,4,1.3),n.box("iron",.08,.3,.3,X*(K+1.02),U+.95,.375*s+.15),n.rope("hemp",Dt(X*(K+.95),U+.85,.375*s+.15),Dt(X*(K+.95),U+.32,.375*s+.15),.035),n.push(X*(K+.95),U+.14,.375*s+.15,Math.PI/2,Z,0,X*.12),px(n,Ue),n.pop();const ct=X*(ge(t,.445,U-.35)+.02),st=new ye(.15,.04,5,10);st.rotateY(Math.PI/2-X*.7),st.translate(ct,U-.35,.445*s),n.add("iron",st),n.rope("hemp",Dt(X*(K+.95),U+.3,.375*s+.15),Dt(ct,U-.35,.445*s),.06,.5,.8)}const G=Dt(0,ae(t,.42)+.4,s*.4),I=Dt(0,ae(t,.5)+s*.17,s*.74),W=X=>G.clone().lerp(I,X),O=Math.atan2(I.y-G.y,I.z-G.z),Y=s*.0085;n.push(0,ae(t,.5)+.1,s*.535,0,.75+s/80,.75),yx(n),n.pop();for(let X=0;X<7;X++){const tt=W(.3+X*.011),U=new ye(Y*.86+.03,.03,4,10);if(U.rotateX(-O),U.translate(tt.x,tt.y,tt.z),n.add("hemp",U,.8+X%2*.15),X%3===0)for(const K of[-1,1])n.rope("hemp",Dt(K*Y,tt.y,tt.z),Dt(K*.12,ae(t,.5)-.5,s*.505),.03,0,.8)}for(const X of[.55,.97]){const tt=W(X),U=new ye(Y*(1-X*.45)+.02,.025,4,10);U.rotateX(-O),U.translate(tt.x,tt.y,tt.z),n.add("iron",U)}n.rope("tar",Dt(0,.5,s*.497),W(.72),.045),n.rope("tar",Dt(0,t.free*.5,s*.505),W(.45),.04);for(const X of[-1,1]){n.rope("tar",Dt(X*ge(t,.43,ae(t,.43)),ae(t,.43)+.2,s*.43),W(.8),.035);for(const[tt,U,K]of[[.75,.55,.3],[.1,.05,.22]])n.rope("trim",Dt(X*(ge(t,.43,ae(t,.43))+.05),ae(t,.43)+tt,s*.43),Dt(X*.2,ae(t,.5)+U,s*.535),.055,K,1.4)}if(a(.405*s)>1.1){for(const X of[-.42,.42])n.box("trim",.2,1.05,.2,X,$e(t,.405)+.5,.405*s,0,1.3),n.box("iron",.22,.04,.22,X,$e(t,.405)+1.04,.405*s);n.box("trim",1.3,.16,.16,0,$e(t,.405)+.62,.405*s-.18,0,1.2)}for(const X of t.masts){const tt=X.at-.05,U=$e(t,X.at),K=s*.085;for(const st of[-1,1]){const wt=st*(ge(t,tt,U+.8)-.14);n.box("trim",.16,.07,K,wt,U+.82,tt*s,0,1.3);for(let Gt=0;Gt<6;Gt++){const qt=tt*s+((Gt+.5)/6-.5)*K;n.rod("deck",Dt(wt,U+.68,qt),Dt(wt,U+.99,qt),.018,.026,5,.6),Gt%2===0&&(n.push(wt-st*.1,U+.8,qt,st*1.57),Oh(n,Ue,e.range(.45,.7)),n.pop())}const _t=U+.25,Pt=st*(ge(t,tt,_t)+.3);for(let Gt=0;Gt<5;Gt++){const qt=X.at*s-Gt*s*.019-.2;for(const it of[.28,.66]){const L=new _e(.1,.1,.07,8);L.rotateZ(Math.PI/2),L.translate(Pt,_t+it,qt),n.add("tar",L,1.3)}for(const it of[-.045,0,.045])n.rope("hemp",Dt(Pt,_t+.3,qt+it),Dt(Pt,_t+.64,qt+it),.012);n.rod("iron",Dt(Pt,_t,qt),Dt(st*(ge(t,tt,_t-1)+.03),_t-1,qt+.12),.025,.025,4)}}const ct=X.at*s-.95;for(const st of[-.5,.5])n.box("trim",.12,.86,.12,st,U+.43,ct,0,1.3);n.box("trim",1.2,.08,.18,0,U+.8,ct,0,1.3);for(let st=0;st<5;st++){const wt=(st-2)*.2;n.rod("deck",Dt(wt,U+.66,ct),Dt(wt,U+.98,ct),.018,.026,5,.6),st%2===1&&(n.push(wt,U+.78,ct-.1),Oh(n,Ue,e.range(.45,.6)),n.pop())}}for(const X of[-1,1]){for(let tt=-.2*s;tt<.38*s;tt+=2.7){const U=ae(t,tt/s)+.06,K=X*(ge(t,tt/s,U)+.012);n.box("dark",.05,.08,.28,K,U,tt),n.box("dark",.03,.6,.12,X*(ge(t,tt/s,U-.34)+.004),U-.34,tt,0,2.5)}for(let tt=0;tt<6;tt++){const U=we(.45,t.free+.75,tt/5);n.box("trim",.12,.05,.55,X*(ge(t,-.1,U)+.06),U,-.1*s,0,1.4)}}if(!i)return;const ht=(X,tt,U,K,ct)=>{n.push(X,tt,U,K,e.range(.93,1.06)),Pl(n,Ue,e,ct),n.pop()};ht(0,m,M-1.05,0,"haul"),ht(.35,$e(t,.4),.4*s-.6,.3,"point");const ut=lt(Math.round(t.crew/11),3,20);for(let X=0,tt=0;X<ut&&tt<200;tt++){const U=e.range(-.46,.36),K=U*s,ct=e.chance(.5)?-1:1,st=$e(t,U),wt=ge(t,U,st+.95)-.42,_t=e.chance(.5),Pt=ct*(_t?wt:e.range(.25,.7)*wt);!_t&&!p(Pt,K)||_t&&x.some(Gt=>Math.abs(K-Gt)<1.3*r)&&U>-.24||Math.abs(K-M)<1.8&&Math.abs(Pt)<1.2||(X++,_t?ht(Pt,st,K,ct*(Math.PI/2)+e.range(-.25,.25),"lean"):ht(Pt,st,K,e.range(0,6.3),e.chance(.3)?"haul":e.chance(.2)?"point":"stand"))}d!==null&&s>26&&ht(.3,$e(t,d/s)-.08,d-1.3*u-.1,Math.PI,"sit")}function yn(n,t,e,i){const s=(u,f)=>{let d=Math.imul((u%e+e)%e,374761393)+Math.imul((f%e+e)%e,668265263)+i;return d=Math.imul(d^d>>>13,1274126177),((d^d>>>16)>>>0)/4294967296},r=Math.floor(n),o=Math.floor(t),a=(n-r)*(n-r)*(3-2*(n-r)),c=(t-o)*(t-o)*(3-2*(t-o)),l=s(r,o)+(s(r+1,o)-s(r,o))*a,h=s(r,o+1)+(s(r+1,o+1)-s(r,o+1))*a;return l+(h-l)*c}const Le=(n,t,e,i,s=4)=>{let r=0,o=.5,a=0;for(let c=0;c<s;c++)r+=yn(n*(1<<c),t*(1<<c),e<<c,i+c*101)*o,a+=o,o*=.5;return r/a};function un(n,t,e){const i=new Uint8Array(n*n*4),s=[0,0,0,255];for(let o=0;o<n;o++)for(let a=0;a<n;a++){s[3]=255,t(a/n,o/n,s);for(let c=0;c<4;c++)i[(o*n+a)*4+c]=lt(s[c],0,255)}const r=new Bu(i,n,n);return r.wrapS=r.wrapT=Ms,r.magFilter=Ln,r.minFilter=xi,r.generateMipmaps=!0,r.anisotropy=8,e&&(r.colorSpace=an),r.needsUpdate=!0,r}function ks(n,t,e){const i=1/n;return un(n,(s,r,o)=>{const a=(t(s+i,r)-t(s-i,r))*e,c=(t(s,r+i)-t(s,r-i))*e,l=Math.hypot(a,c,1);o[0]=-a/l*127+128,o[1]=-c/l*127+128,o[2]=1/l*127+128},!1)}function wx(n,t,e){const i=(s,r)=>t[(r+n)%n*n+(s+n)%n];return un(n,(s,r,o)=>{const a=Math.round(s*n),c=Math.round(r*n),l=(i(a+1,c)-i(a-1,c))*e*(n/512),h=(i(a,c+1)-i(a,c-1))*e*(n/512),u=Math.hypot(l,h,1);o[0]=-l/u*127+128,o[1]=-h/u*127+128,o[2]=1/u*127+128},!1)}function Dl(n,t,e=8,i=1024){const s=new Ge(t),r=[],o=[],a=[],c=[];for(let d=0;d<e;d++)r.push(s.range(.72,1.18)),o.push(s.next()),a.push(s.next()),c.push(s.range(-.06,.06));const l=new Float32Array(i*i),h=new Float32Array(i*i),u=un(i,(d,g,x)=>{const m=(g%1+1)%1,p=Math.floor(m*e)%e,M=m*e-p,v=((d-o[p])%.5+.5)%.5,_=Math.min(M,1-M),A=_<.055||v<.005?1:0,y=lt(_/.16,0,1),w=((d-a[p])%1+1.5)%1-.5,C=Math.hypot(w*26,(M-.5)*2.4),T=Math.exp(-C*C*1.6),E=Le(d*6+yn(d*12,g*48,12,t)*.8,g*96+T*5*Math.sin(C*9),6,t+p,3),D=yn(d*40,g*512,40,t+31),F=Le(d*7,g*7,7,t+7,4),B=Math.hypot((v-.022)*40,(Math.abs(M-.5)-.25)*6)<.28?1:0,Z=yn(d*9,g*e*5,9,t+53)>.83&&D>.55?1:0,G=r[p]*(.62+E*.6+D*.14)*(A?.26:.82+y*.18)*(B?.4:1)*(1-T*.5)*(Z?.6:1),I=A?0:lt((F-.58)*2.4,0,.55),W=B?0:lt(1-Math.hypot((v-.022)*22,(Math.abs(M-.5)-.32)*5),0,1)*.3;x[0]=(n[0]*G*(1+c[p])+W*40)*(1-I)+150*I,x[1]=n[1]*G*(1-W*.3)*(1-I)+150*I,x[2]=n[2]*G*(1-c[p])*(1-W*.6)*(1-I)+150*I;const O=Math.round(g*i)*i+Math.round(d*i);l[O]=(A?0:.7+y*.3)+E*.4+D*.12+B*.3+T*.25-Z*.3,h[O]=150+F*100-E*40-B*60+(A?30:0)},!0),f=un(i/2,(d,g,x)=>{x[0]=x[1]=x[2]=h[Math.round(g*i)*i+Math.round(d*i)]},!1);return{map:u,normalMap:wx(i,l,2.2),roughnessMap:f}}function Sx(n,t){const e=new Ge(t),i=Array.from({length:5},()=>({u:e.range(.08,.8),v:e.range(.08,.8),w:e.range(.05,.11),h:e.range(.04,.09),k:e.range(.84,1.12)})),s=1024;return un(s,(r,o,a)=>{const c=.93+.07*Math.sin(r*s*1.2)*Math.sin(o*s*1.2),l=Math.floor(r*12),h=r*12-l,u=.94+yn(l*1.7,3,64,t)*.12,f=(y,w)=>Math.abs(y)<.0016&&w*240%1<.6?.62:1,d=(h<.07?.9:1)*f((h-.012)/12,o)*f((h-.058)/12,o+.002);let g=1;for(const y of[.46,.7]){const w=o-y;Math.abs(w)<.011&&(g*=.86*f(Math.abs(w)-.009,r)),w>-.038&&w<.012&&Math.abs(h-.5)<.035&&(g*=.55)}const x=Math.min(r,1-r,o,1-o),m=x<.022?.8*f(x-.019,r+o):1,p=x<.006?.5:1;let M=1;for(const y of i){const w=Math.abs(r-y.u)/y.w,C=Math.abs(o-y.v)/y.h;w<1&&C<1&&(M=y.k*(w>.9||C>.88?f(0,(r+o)*1.4)*.92:1))}const v=.72+Le(r*5,o*5,5,t,5)*.56,_=1-lt(yn(r*70,o*2.5,70,t+5)-.62,0,1)*.5*(1-o),A=c*u*d*g*m*p*M*v*_;a[0]=n[0]*A,a[1]=n[1]*A*(.985+_*.015),a[2]=n[2]*A*(.95+_*.05)},!0)}function af(){return un(64,(n,t,e)=>{const i=((n+t)*3%1+1)%1,s=Math.sin(i*Math.PI),r=.9+.1*Math.sin((n-t*2)*6.2831853*8);e[0]=e[1]=e[2]=(70+185*Math.pow(s,.7))*r},!0)}function bx(){const n=(e,i)=>{const s=((i*14+yn(e*6,i*3,6,61)*.7)%1+1)%1;return Math.pow(s,.5)*.8+Le(e*16,i*48,16,67,3)*.5};return{map:un(256,(e,i,s)=>{const r=.45+n(e,i)*.55,o=lt(Le(e*4,i*4,4,71,3)-.55,0,1)*1.2;s[0]=150*r*(1-o*.4),s[1]=128*r*(1+o*.15),s[2]=98*r*(1-o*.5)},!0),normalMap:ks(256,n,3)}}function Ex(){const n=(e,i)=>{const s=Math.floor(i*10),r=((e*9+s%2*.5)%1+1)%1,o=i*10-s;return Math.sin(r*Math.PI)*.7+o*.6+yn(e*60,i*60,60,43)*.12};return{map:un(256,(e,i,s)=>{const r=Math.floor(i*10),o=Math.floor(e*9+r%2*.5),a=.78+yn(o*1.3+.5,r*1.7+.5,32,47)*.44,c=i*10-r<.14?.5:1,l=lt(Le(e*6,i*6,6,59,4)-.6,0,1)*1.6,h=a*c*(.75+n(e,i)*.25);s[0]=255*h*(1-l*.35),s[1]=255*h*(1-l*.1),s[2]=255*h*(1-l*.4)},!0),normalMap:ks(256,n,2.4)}}function Tx(n){const t=(s,r)=>{const o=Math.floor((r%1+1)%1*10),a=((s*6+o%2*.5)%1+1)%1,c=(r*10%1+1)%1;return(a<.05||c<.08?0:1)+Le(s*12,r*12,12,n)*.8},e=un(256,(s,r,o)=>{const a=.45+t(s,r)*.34+Le(s*4,r*4,4,n+3)*.3;o[0]=122*a,o[1]=112*a,o[2]=98*a},!0),i=un(4,(s,r,o)=>{o[0]=o[1]=o[2]=235},!1);return{map:e,normalMap:ks(256,t,1.6),roughnessMap:i}}function Ax(n){const t=(i,s)=>Le(i*10,s*10,10,n,5);return{map:un(512,(i,s,r)=>{const o=.62+t(i,s)*.6+(yn(i*128,s*128,128,n+9)-.5)*.3;r[0]=r[1]=r[2]=215*o},!0),normalMap:ks(512,t,9)}}const Cx=()=>ks(512,(n,t)=>Le(n*8,t*8,8,5,5)+.35*Le(n*24,t*24,24,9,3),6),Rx=()=>un(512,(n,t,e)=>{const i=1-Math.abs(Le(n*9,t*9,9,21,4)*2-1),s=1-Math.abs(Le(n*23,t*23,23,33,3)*2-1);e[0]=e[1]=e[2]=Math.pow(i,5)*190+Math.pow(s,6)*120+yn(n*180,t*180,180,4)*30},!1);function Px(){const n=un(512,(t,e,i)=>{const s=(t<.5?0:1)+(e<.5?0:2),r=t*2%1,o=e*2%1,a=Math.hypot(r-.5,o-.5)*2,c=Le(r*6,o*6,6,77+s*13,4);let l;if(s===0)l=Math.pow(lt(1-a*(.75+c*.75),0,1),1.25)*1.3;else if(s===1){const h=1-Math.abs(Le(r*5,o*5,5,131,4)*2-1);l=Math.pow(lt(1-a*1.05,0,1),.8)*lt(h*1.9-.75+c*.5,0,1)*1.25}else if(s===2){const h=Le(r*22,o*22,22,211,2);l=Math.pow(lt(1-a*1.08,0,1),1.1)*(.22+lt((h-.42)*5,0,1)*.95+c*.25)}else{const h=(.16+.34*Math.pow(1-o,.7))*(.75+c*.5),u=Math.abs(r-.5+(yn(o*5,3,5,9)-.5)*.22*o);l=lt(1-u/h,0,1)*lt(o*9,0,1)*lt((1-o)*3,0,1)*(.6+c*.8)}i[0]=i[1]=i[2]=150+c*105,i[3]=l*255},!1);return n.wrapS=n.wrapT=vi,n}function Os(n,t){const e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]}const Bs=n=>{const t=new Hu(n);return t.colorSpace=an,t.anisotropy=4,t};function Dx(){const[n,t]=Os(512,256),e=new Ge(3);for(let i=14;i<500;i+=7){const s=124*Math.pow(Math.sin(i/512*Math.PI*.9+.2),.8);for(const r of[-1,1]){if(e.chance(.06))continue;const o=e.chance(.1),a=i+e.range(40,72),c=128+r*s*e.range(.82,1.05),l=e.range(4,7),h=t.createLinearGradient(i,128,a,c),u=o?e.range(38,56):e.range(74,112);h.addColorStop(0,`hsl(${u}, ${e.range(34,52)}%, ${e.range(13,20)}%)`),h.addColorStop(1,`hsl(${u-8}, ${e.range(36,56)}%, ${o?34:e.range(24,36)}%)`),t.fillStyle=h,t.beginPath(),t.moveTo(i-l,128),t.quadraticCurveTo(i+22,128+r*s*.5-r*l,a,c),t.quadraticCurveTo(i+30,128+r*s*.42+r*l,i+l,128),t.fill()}}return t.strokeStyle="#6b6130",t.lineWidth=7,t.lineCap="round",t.beginPath(),t.moveTo(4,128),t.lineTo(500,128),t.stroke(),t.strokeStyle="#8a8046",t.lineWidth=2,t.beginPath(),t.moveTo(4,126.5),t.lineTo(500,126.5),t.stroke(),Bs(n)}function Lx(){const[n,t]=Os(512,512),e=new Ge(17);for(let i=0;i<420;i++){const s=e.range(0,7),r=Math.pow(e.next(),.75)*232,o=256+Math.cos(s)*r,a=256+Math.sin(s)*r,c=e.range(22,46)*(1-r/520),l=c*e.range(.28,.42),h=s+e.range(-1.1,1.1),u=12+i/420*20+e.range(-4,6);t.save(),t.translate(o,a),t.rotate(h),t.fillStyle=`hsl(${e.range(76,124)}, ${e.range(30,54)}%, ${u}%)`,t.beginPath(),t.moveTo(-c,0),t.quadraticCurveTo(0,-l*1.5,c,0),t.quadraticCurveTo(0,l*1.5,-c,0),t.fill(),t.strokeStyle=`hsla(${e.range(70,100)}, 40%, ${u+12}%, 0.7)`,t.lineWidth=1.4,t.beginPath(),t.moveTo(-c*.9,0),t.lineTo(c*.9,0),t.stroke(),t.restore()}return Bs(n)}function Ix(n){const t=(i,s)=>{const r=Le(i*3,s*3,3,n+1,3),o=1-Math.abs(Le(i*4+r*.6,s*14+r*2.2,4,n,4)*2-1),a=Math.abs(Le(i*5+.3,s*5,5,n+9,3)*2-1);return o*.7+Le(i*24,s*24,24,n+3,3)*.45-Math.pow(lt(1-a*9,0,1),2)*.9};return{map:un(512,(i,s,r)=>{const o=.5+t(i,s)*.42+(yn(i*128,s*128,128,n+5)-.5)*.12,a=lt(Le(i*6,s*6,6,n+13,4)-.58,0,1)*2.2,c=lt(Le(i*3,s*9,3,n+17,3)-.6,0,1)*1.5;r[0]=150*o*(1-a*.25+c*.25)+a*30,r[1]=142*o*(1+a*.05-c*.05)+a*34,r[2]=130*o*(1-a*.45-c*.3)},!0),normalMap:ks(512,t,3.2)}}function Ux(n){const[t,e]=Os(256,160),i={player:"#4d0d10",crown:"#14233f",ledger:"#1d3b2a",choir:"#0c0b0d"}[n],s={player:"#d9b15e",crown:"#e8e2d0",ledger:"#d8c690",choir:"#cfc9bb"}[n];if(e.fillStyle=i,e.fillRect(0,0,256,160),e.strokeStyle=e.fillStyle=s,e.lineWidth=9,e.lineCap=e.lineJoin="round",e.beginPath(),n==="player"){e.moveTo(84,96);for(const[r,o]of[[76,46],[104,72],[128,34],[152,72],[180,46],[172,96]])e.lineTo(r,o);e.closePath(),e.fill(),e.beginPath();for(let r=62;r<=194;r+=4)e.lineTo(r,122+Math.sin(r/11)*7);e.stroke()}else if(n==="choir")e.moveTo(92,112),e.quadraticCurveTo(98,34,128,34),e.quadraticCurveTo(158,34,164,112),e.closePath(),e.fill(),e.fillRect(80,110,96,11),e.beginPath(),e.arc(128,134,9,0,7),e.fill();else if(n==="crown")e.fillRect(112,0,32,160),e.fillRect(0,64,256,32);else{e.moveTo(68,50),e.lineTo(188,50),e.moveTo(128,34),e.lineTo(128,126),e.stroke();for(const r of[72,184])e.beginPath(),e.arc(r,84,24,0,Math.PI),e.fill()}for(let r=0;r<900;r++)e.fillStyle=`rgba(0,0,0,${r%7/40})`,e.fillRect(r*97%256,r*57%160,3,3);return Bs(t)}function zx(){const[n,t]=Os(128,128),e=new Ge(29);t.lineCap="round";for(let i=0;i<46;i++){const s=e.range(14,114),r=e.range(-30,30),o=e.range(50,122);t.strokeStyle=`hsl(${e.range(58,104)}, ${e.range(28,52)}%, ${e.range(20,44)}%)`,t.lineWidth=e.range(2,4.5),t.beginPath(),t.moveTo(s,128),t.quadraticCurveTo(s+r*.2,128-o*.6,s+r,128-o),t.stroke()}return Bs(n)}function Nx(){const[n,t]=Os(128,256),e=new Ge(37);t.lineCap="round";for(let i=0;i<11;i++){let s=e.range(10,118);const r=e.range(110,250);t.strokeStyle=`hsl(${e.range(70,100)}, 30%, ${e.range(14,24)}%)`,t.lineWidth=e.range(1.5,3),t.beginPath(),t.moveTo(s,0);for(let o=0;o<r;o+=12)s+=e.range(-4,4),t.lineTo(s,o),e.chance(.75)&&(t.save(),t.fillStyle=`hsl(${e.range(80,122)}, ${e.range(34,52)}%, ${e.range(18,36)}%)`,t.beginPath(),t.ellipse(s+e.range(-7,7),o,e.range(4,8),e.range(2.5,4),e.range(0,3.1),0,7),t.fill(),t.restore());t.stroke()}return Bs(n)}function Fx(){const[n,t]=Os(128,128);t.strokeStyle="#9b8a66",t.lineWidth=2.2;for(let i=-128;i<256;i+=16)t.beginPath(),t.moveTo(i,0),t.lineTo(i+128,128),t.moveTo(i+128,0),t.lineTo(i,128),t.stroke();t.fillStyle="#5d5138";for(let i=0;i<=128;i+=8)for(let s=i/8%2?8:0;s<=128;s+=16)t.fillRect(i-2,s-2,4,4);const e=Bs(n);return e.wrapS=e.wrapT=Ms,e}function kx(n){if(n===0)return null;const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,256,256),e.fillStyle="#000";const i=new Ge(91);for(let s=0;s<n*14;s++){const r=i.range(10,246),o=i.range(20,246),a=i.range(3,6+n*5);e.beginPath();for(let c=0;c<7;c+=.5)e.lineTo(r+Math.cos(c)*a*i.range(.4,1.5),o+Math.sin(c)*a*i.range(.5,1.8));e.fill()}if(n===3)for(let s=0;s<9;s++)e.fillRect(i.range(0,250),i.range(100,220),i.range(3,14),160);return new Hu(t)}function _a(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vShipP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShipP = position;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vShipP;
        float sHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float sNoise(vec3 x) {
          vec3 i = floor(x), f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(sHash(i), sHash(i + vec3(1,0,0)), f.x), mix(sHash(i + vec3(0,1,0)), sHash(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(sHash(i + vec3(0,0,1)), sHash(i + vec3(1,0,1)), f.x), mix(sHash(i + vec3(0,1,1)), sHash(i + vec3(1,1,1)), f.x), f.y), f.z);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        float wetHull = 1.0 - smoothstep(0.1, 1.5, vShipP.y);
        float crust = 0.0;
        if (vShipP.y < 2.2) {
          float ragged = sNoise(vShipP * vec3(0.9, 2.5, 0.9));
          float line = 1.0 - smoothstep(0.0, 0.3 + ragged * 0.75, abs(vShipP.y - 0.1));
          float weed = line * smoothstep(0.3, 0.68, sNoise(vShipP * 3.7));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.075, 0.03) + sNoise(vShipP * 13.0) * vec3(0.03, 0.05, 0.01), weed * 0.8);
          crust = line * step(0.74, sNoise(vShipP * 19.0)) * step(0.4, sNoise(vShipP * 2.1 + 9.0));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.47, 0.4) * (0.6 + 0.4 * sNoise(vShipP * 60.0)), crust * 0.85);
          float salt = smoothstep(0.55, 0.85, sNoise(vShipP * vec3(5.0, 0.6, 5.0))) * (1.0 - smoothstep(0.6, 2.2, vShipP.y)) * (1.0 - line);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.55 + 0.2, salt * 0.3);
        }
        diffuseColor.rgb *= 1.0 - wetHull * 0.45;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor * (1.0 - wetHull * 0.66), 0.95, crust);`)},n.customProgramCacheKey=()=>"soak2",n}function Ox(n){return n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * max(dot(-normal, directionalLights[0].direction), 0.0) * 0.14;
      #endif`)},n.customProgramCacheKey=()=>"translucent",n}function Bx(){const n=Dl([104,70,44],4),t=af(),e=Dl([158,124,86],9,14),i=[...Object.values(n),...Object.values(e),t],s=p=>{const M=new me(p);return i.push(M),M},r=new Map,o=[],a={player:{hull:10125938,band:7216152,trim:4863270,sail:[196,180,148]},crown:{hull:5591116,band:12160316,trim:2301726,sail:[216,208,188]},ledger:{hull:13807754,band:3103298,trim:7031340,sail:[206,196,170]},choir:{hull:4866624,band:9275256,trim:1512207,sail:[78,70,66]}},c=[0,1,2,3].map(kx),l=new Map,h=new Map,u=new Map,f=new Map,d=new yo({color:1314828}),g=s({color:328707,roughness:1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),x=s({color:11832408,roughness:.85}),m=new vt(1.5,1.5);return{rope:d,scar:g,raw:x,get(p){let M=r.get(p);if(!M){const v=a[p],_={...n,roughness:1,vertexColors:!0};M={hull:_a(s({..._,color:v.hull,side:ze,normalScale:m})),deck:s({...e,color:16777215,roughness:1,vertexColors:!0,normalScale:m}),trim:_a(s({..._,color:v.trim,normalScale:m})),band:_a(s({color:v.band,roughness:.62,normalMap:n.normalMap,roughnessMap:n.roughnessMap,vertexColors:!0,normalScale:m})),cloth:s({color:16777215,roughness:.95,vertexColors:!0}),skin:s({color:11565654,roughness:.8,vertexColors:!0}),gilt:s({color:9071152,roughness:.42,metalness:.9,vertexColors:!0}),iron:s({color:1776670,roughness:.48,metalness:.85,vertexColors:!0}),spar:s({color:6966320,roughness:.74,normalMap:n.normalMap,roughnessMap:n.roughnessMap,vertexColors:!0}),window:s({color:1709064,roughness:.15,metalness:.4,emissive:16753479,emissiveIntensity:0,vertexColors:!0}),dark:s({color:657414,roughness:.95,vertexColors:!0}),hemp:s({map:t,bumpMap:t,bumpScale:2.5,color:12165230,roughness:.95,vertexColors:!0}),tar:s({map:t,bumpMap:t,bumpScale:2.5,color:3352607,roughness:.78,vertexColors:!0})},o.push(M.window),r.set(p,M)}return M},sail(p,M){const v=`${p}:${M}`;let _=l.get(v);if(!_){let A=h.get(p);A||(A=Sx(a[p].sail,13),h.set(p,A),i.push(A)),_=Ox(s({map:A,roughness:.93,side:ze,alphaMap:c[M]??null,alphaTest:M?.5:0,bumpMap:A,bumpScale:1.4,emissive:16777215,emissiveMap:A,emissiveIntensity:.03})),l.set(v,_)}return _},flag(p){let M=u.get(p);if(!M){const v=Ux(p);i.push(v),M=s({map:v,roughness:.9,side:ze}),u.set(p,M)}return M},pennant(p){let M=f.get(p);return M||(M=s({color:a[p].band,roughness:.9,side:ze}),f.set(p,M)),M},setNight(p){for(const M of o)M.emissiveIntensity=p*2.4;for(const M of l.values())M.emissiveIntensity=.03*(1-p*.8)},dispose(){for(const p of i)p.dispose();for(const p of c)p?.dispose();d.dispose()}}}class kn{parts=new Map;m=new oe;q=new bi;up=new P(0,1,0);frames=[];push(t,e,i,s=0,r=1,o=0,a=0){const c=new oe().compose(new P(t,e,i),new bi().setFromEuler(new hn(o,s,a,"YXZ")),new P(r,r,r)),l=this.frames[this.frames.length-1];this.frames.push(l?c.premultiply(l):c)}pop(){this.frames.pop()}add(t,e,i=1){const s=e.index?e.toNonIndexed():e;s!==e&&e.dispose();const r=this.frames[this.frames.length-1];r&&s.applyMatrix4(r);const o=s.getAttribute("position").count;s.getAttribute("uv")||s.setAttribute("uv",new Ne(new Float32Array(o*2),2)),s.getAttribute("color")||s.setAttribute("color",new Ne(new Float32Array(o*3).fill(i),3)),s.getAttribute("normal")||s.computeVertexNormals();for(const c of Object.keys(s.attributes))["position","normal","uv","color"].includes(c)||s.deleteAttribute(c);let a=this.parts.get(t);a||this.parts.set(t,a=[]),a.push(s)}box(t,e,i,s,r,o,a,c=0,l=1,h=0,u=0){const f=new Hn(e,i,s),d=f.getAttribute("uv"),g=[s,i,s,i,e,s,e,s,e,i,e,i];for(let x=0;x<d.count;x++){const m=Math.floor(x/4);d.setXY(x,d.getX(x)*g[m*2]/3,d.getY(x)*g[m*2+1]/3)}f.applyMatrix4(this.m.compose(new P(r,o,a),this.q.setFromEuler(new hn(h,c,u)),new P(1,1,1))),this.add(t,f,l)}rod(t,e,i,s,r,o=8,a=1){const c=new P().subVectors(i,e),l=c.length(),h=new _e(r,s,l,o,1);h.applyMatrix4(this.m.compose(new P().addVectors(e,i).multiplyScalar(.5),this.q.setFromUnitVectors(this.up,c.normalize()),new P(1,1,1))),this.add(t,h,a)}rope(t,e,i,s=.03,r=0,o=1){const a=r>0?6:1,c=new P,l=new P,h=new P;for(let u=0;u<a;u++){const f=u/a,d=(u+1)/a;c.lerpVectors(e,i,f).y-=r*4*f*(1-f),l.lerpVectors(e,i,d).y-=r*4*d*(1-d);const g=h.subVectors(l,c).length();if(g<1e-4)continue;const x=new _e(s,s,g,5,1,!0),m=x.getAttribute("uv");for(let p=0;p<m.count;p++)m.setY(p,m.getY(p)*g/(s*14));x.applyMatrix4(this.m.compose(new P().addVectors(c,l).multiplyScalar(.5),this.q.setFromUnitVectors(this.up,h.normalize()),new P(1,1,1))),this.add(t,x,o)}}get empty(){return this.parts.size===0}build(t,e=!0){const i=new tn;for(const[s,r]of this.parts){const o=Ei(r,!1);for(const c of r)c.dispose();if(!o)continue;const a=new Se(o,t[s]);a.castShadow=e,a.receiveShadow=e,i.add(a)}return this.parts.clear(),i}}const gt=(n,t,e)=>new P(n,t,e);function Jr(n,t,e,i,s,r,o,a,c){const l=Math.max(2,Math.round((i-e)*48)),h=[],u=[],f=[],d=[];for(let x=0;x<=l;x++){const m=we(e,i,x/l),p=s(m),M=r(m);for(let v=0;v<=a;v++){const _=we(p,M,v/a);h.push(t*(ge(n,m,_)+o),_,m*n.length),u.push(m*n.length/6,_/2.4),f.push(...c(_,m))}}for(let x=0;x<l;x++)for(let m=0;m<a;m++){const p=x*(a+1)+m,M=p+a+1;t>0?d.push(p,p+1,M,p+1,M+1,M):d.push(p,M,p+1,p+1,M,M+1)}const g=new Me;return g.setAttribute("position",new Jt(h,3)),g.setAttribute("uv",new Jt(u,2)),g.setAttribute("color",new Jt(f,3)),g.setIndex(d),g.computeVertexNormals(),g}function Hh(n,t,e,i){const s=Math.max(2,Math.round((e-t)*40)),r=[],o=[],a=[],c=[];for(let h=0;h<=s;h++){const u=we(t,e,h/s),f=ge(n,u,i(u))-.12;for(let d=0;d<=4;d++){const g=-f+d/4*2*f;r.push(g,i(u)+(1-Math.pow(d/2-1,2))*.12,u*n.length),o.push(u*n.length/7,g/3.5);const x=d===0||d===4?.55:1;a.push(x,x,x)}}for(let h=0;h<s;h++)for(let u=0;u<4;u++){const f=h*5+u;c.push(f,f+5,f+1,f+1,f+5,f+6)}const l=new Me;return l.setAttribute("position",new Jt(r,3)),l.setAttribute("uv",new Jt(o,2)),l.setAttribute("color",new Jt(a,3)),l.setIndex(c),l.computeVertexNormals(),l}function lf(n,t,e=!0){const i=new kn,s=n.length,r=new Ge(s*7),o=A=>{if(A<.15)return[.42,.52,.42];const w=(A<.7?.62:1)*(.88+r.next()*.2);return[w,w,w]},a=A=>ae(n,A)+gr(n,A)+.95;for(const A of[-1,1]){for(const[y,w]of[[-.5,-.2401],[-.24,.5]])i.add("hull",Jr(n,A,y,w,C=>ir(n,C),a,0,14,o)),i.add("trim",Jr(n,A,y,w,C=>a(C)-.08,C=>a(C)+.14,.1,1,()=>[1,1,1]));i.add("band",Jr(n,A,-.5,.49,()=>n.free*.36,()=>n.free*.92,.045,2,()=>[1,1,1]));for(const y of[.28,.98])i.add("trim",Jr(n,A,-.5,.49,()=>n.free*y,()=>n.free*y+.2,.13,1,()=>[.8,.8,.8]))}i.add("deck",Hh(n,-.24,.47,A=>ae(n,A))),i.add("deck",Hh(n,-.5,-.24,A=>ae(n,A)+n.castle));const c=-s/2,l=ae(n,-.5)+n.castle+.95,h=new vr,u=12;for(let A=0;A<=u;A++){const y=we(ir(n,-.5),l,A/u);A===0?h.moveTo(ge(n,-.5,y),y):h.lineTo(ge(n,-.5,y),y)}for(let A=u;A>=0;A--){const y=we(ir(n,-.5),l,A/u);h.lineTo(-ge(n,-.5,y),y)}const f=new Ns(h);f.translate(0,0,c);const d=f.getAttribute("uv");for(let A=0;A<d.count;A++)d.setXY(A,d.getX(A)/6,d.getY(A)/2.4);i.add("hull",f,.85);const g=ge(n,-.5,n.free)*2,x=n.castle>2?2:1;for(let A=0;A<x;A++){const y=ae(n,-.5)+n.castle-.85-A*1.7,w=Math.max(2,Math.floor(g/1.25));for(let C=0;C<w;C++){const T=-g*.4+g*.8*C/(w-1);i.box("window",.6,.85,.08,T,y,c-.06),i.box("gilt",.74,.09,.12,T,y+.5,c-.08),i.box("gilt",.74,.09,.12,T,y-.5,c-.08),i.box("gilt",.04,.85,.1,T,y,c-.1)}i.box("gilt",g*.94,.16,.24,0,y-.75,c-.08)}const m=ge(n,-.24,n.free+1)*2-.3;i.box("trim",m,n.castle,.2,0,n.free+n.castle/2,-.24*s),i.box("dark",1.1,Math.min(1.7,n.castle),.06,0,n.free+Math.min(1.7,n.castle)/2,-.24*s+.11);for(const A of[-m*.3,m*.3])i.box("window",.7,.55,.06,A,n.free+n.castle*.58,-.24*s+.11);const p=Math.ceil(n.castle/.35);for(let A=0;A<p;A++)for(const y of[-m*.42,m*.42])i.box("deck",1.1,.12,.34,y,n.free+.16+A*n.castle/p,-.24*s+(p-A)*.33);for(let A=-m/2;A<=m/2;A+=.9)i.rod("trim",gt(A,n.free+n.castle,-.24*s),gt(A,n.free+n.castle+.95,-.24*s),.06,.05,6);i.box("trim",m,.1,.14,0,n.free+n.castle+.95,-.24*s);for(const A of n.masts)for(const y of[-1,1]){const w=A.at-.04,C=ae(n,A.at)+gr(n,A.at)+.25;i.box("trim",.5,.1,s*.1,y*(ge(n,w,C)+.22),C,w*s)}for(const A of[-1,1]){const y=new ye(.42+s/140,.07,5,14,Math.PI*1.5);y.rotateY(Math.PI/2),y.translate(A*.22,ae(n,.5)+.15,s*.52),i.add("gilt",y)}i.box("trim",.28,n.draft+n.free*.5,1.3,0,(n.free*.5-n.draft)/2,c-.6),i.rod("trim",gt(0,ir(n,.46),s*.46),gt(0,ae(n,.5)+.9,s*.5),.34,.26,8),i.rod("spar",gt(0,ae(n,.42)+.4,s*.4),gt(0,ae(n,.5)+s*.17,s*.74),s*.0085,s*.004,14),i.rod("gilt",gt(0,n.free*.45,s*.49),gt(0,ae(n,.5)+.5,s*.545),.16,.34,8);const M=new kn;Mx(M,n,r,e);const v=i.build(t),_=M.build(t);return _.name="detail",v.add(_),v}function Vh(n,t,e){const i=new kn,s=new kn,r=.55+n.length/90;for(let o=0;o<n.guns;o++){const a=-.3+.6*(o+.5)/n.guns,c=a*n.length,l=n.free*.66,h=t*ge(n,a,l);i.box("dark",.16,.8*r,.9*r,h+t*.04,l,c),i.box("band",.1,.62*r,.92*r,h+t*.42,l+.7*r,c,0,1,0,t*.95),s.rod("iron",gt(h-t*.6,l,c),gt(h+t*r*.95,l,c),.2*r,.13*r,8),s.rod("iron",gt(h+t*r*.82,l,c),gt(h+t*r,l,c),.17*r,.17*r,8)}return{ports:i.build(e),guns:s.build(e)}}function cs(n,t,e,i,s=!1){const a=new sn(1,1,20,16),c=a.getAttribute("position"),l=new Float32Array(c.count),h=new P,u=new P;for(let d=0;d<c.count;d++){const g=c.getX(d)+.5,x=.5-c.getY(d);h.lerpVectors(n[0],n[1],g),u.lerpVectors(n[2],n[3],g),h.lerp(u,x),c.setXYZ(d,h.x,h.y,h.z),l[d]=Math.pow(Math.sin(g*Math.PI),.8)*Math.sin(Math.PI*Math.pow(x,.9)*.74)}a.computeVertexNormals();const f=new Se(a,t);return f.castShadow=!0,f.receiveShadow=!0,{mesh:f,fore:s,base:Float32Array.from(c.array),weight:l,belly:e,phase:i}}const Qr=36,cf=4;class Hx{root=new tn;cls;masts=[];guns;flags=[];details=[];detailed=!0;damageLevel=0;shadows=!0;holes;slivers;scars=0;dummy=new De;local=new P;rng=new Ge(77);mats;faction;spec;constructor(t,e,i){this.cls=t,this.mats=i,this.faction=e;const s=this.spec=$t[t],r=i.get(e);this.root.rotation.order="YXZ";const o=lf(s,r),a=o.getObjectByName("detail");a&&this.details.push(a),this.root.add(o);const c=Vh(s,1,r),l=Vh(s,-1,r);this.guns={port:c.guns,starboard:l.guns},this.root.add(c.ports,l.ports,c.guns,l.guns),s.masts.forEach((u,f)=>this.addMast(u,f,r));const h=new vr;for(let u=0;u<14;u++){const f=u/14*Math.PI*2,d=u%2?this.rng.range(.45,.7):this.rng.range(.85,1.25);u===0?h.moveTo(Math.cos(f)*d,Math.sin(f)*d*.7):h.lineTo(Math.cos(f)*d,Math.sin(f)*d*.7)}this.holes=new bn(new Ns(h),i.scar,Qr),this.slivers=new bn(new Hn(.07,.05,1),i.raw,Qr*4);for(const u of[this.holes,this.slivers])u.count=0,u.frustumCulled=!1,this.root.add(u);this.root.traverse(u=>u.layers.set(1));for(const u of this.details)u.traverse(f=>f.layers.set(cf))}addMast(t,e,i){const s=this.spec,r=s.length,o=new tn,a=new tn,c=t.at*r,l=$e(s,t.at);o.position.set(0,l,c),o.add(a);const h=t.height,u=r*.0085+.08,f=new kn,d=new kn,g=new kn,x=new kn,m=[],p=[],M=t.squares===0,v=this.mats.sail(this.faction,0),_=(I,W)=>{I.box("deck",.12,.2,.09,W.x,W.y,W.z,0,.5)};f.rod("spar",gt(0,-s.free,0),gt(0,h*.62,0),u,u*.78,16),f.rod("spar",gt(0,h*.57,.28),gt(0,h,.28),u*.6,u*.25,12);const A=h*.57;f.box("trim",u*7,.16,u*5,0,A,.1),f.box("trim",u*2.6,.22,u*3.6,0,h*.62,.14);for(const I of[.12,.28,.44])f.rod("iron",gt(0,h*I,0),gt(0,h*I+.14,0),u*1.08,u*1.08,16);const y=new Te(u*.5,8,6);y.scale(1,.6,1),y.translate(0,h+.04,.28),f.add("gilt",y),g.rod("trim",gt(0,0,0),gt(0,.3,0),u*1.7,u*1.15,12,1.2);for(const I of[-1,1])g.box("trim",.12,.26,u*6,I*u*1.2,A-.2,.1,0,1.2),g.box("trim",u*7.2,.07,.09,0,A+.1,.1+I*u*2.5,0,1.3),g.box("trim",.09,.07,u*5,I*u*3.5,A+.1,.1,0,1.3),g.box("trim",u*3.4,.08,.1,0,h*.8,.28+I*u*.9,0,1.2);for(let I=-2;I<=2;I++)g.rod("trim",gt(I*u*1.6,A+.08,.1-u*2.5),gt(I*u*1.6,A+.95,.1-u*2.5),.03,.03,5,1.3);g.box("trim",u*7,.06,.08,0,A+.95,.1-u*2.5,0,1.3);for(const I of[h*.59,h*.61])g.rod("iron",gt(0,I,.14),gt(0,I+.07,.14),u*1.45,u*1.45,10);if(t.squares>0){const I=s.beam*1.55*(.82+h/260);let W=h*.2;const O=h*.96-W;for(let Y=0;Y<t.squares;Y++){const ht=O/t.squares*(t.squares===4?[1.3,1.12,.92,.66][Y]:t.squares===3?[1.22,1.02,.76][Y]:[1.15,.85][Y]),ut=I*(1-Y*.17),X=I*(1-(Y+1)*.17)+.5,tt=W+ht,U=X/2+.6;d.rod("spar",gt(-U,tt,.62),gt(U,tt,.62),u*.2,u*.2,8),d.rod("spar",gt(0,tt,.62),gt(U,tt,.62),u*.3,u*.14,10),d.rod("spar",gt(0,tt,.62),gt(-U,tt,.62),u*.3,u*.14,10);for(const st of[-U*.45,-.12,.12,U*.45])x.rod("iron",gt(st-.04,tt,.62),gt(st+.04,tt,.62),u*.34,u*.34,8);const K=new ye(.32+u*.6,.035,4,12);K.rotateX(Math.PI/2),K.translate(0,tt,.3),x.add("hemp",K,.7);for(const st of[-1,1]){const wt=gt(st*(U-.1),tt,.62);p.push(wt.x,tt,.62,0,tt+ht*.42,.3),p.push(st*ut/2,W+.5,.75,st*(ut/2+.3),W-.1,.62),p.push(st*(X/2+.55),tt,.62,st*s.beam*.42,1.2-h*.02,-r*.2),x.rope("hemp",wt,gt(0,tt+ht*.42,.3),.02),x.rope("hemp",gt(st*ut/2,W+.5,.75),gt(st*(ut/2+.3),W-.1,.62),.022),x.rope("hemp",gt(st*(X/2+.55),tt,.62),gt(st*s.beam*.42,1.2-h*.02,-r*.2),.022,.6),_(x,gt(wt.x,tt-.16,.62)),_(x,gt(st*ut/2,W+.42,.78));const _t=.75+u;x.rope("tar",gt(st*.3,tt-.1,.5),gt(st*(U-.3),tt-.1,.5),.02,_t);for(const Pt of[.25,.5,.75]){const Gt=st*we(.3,U-.3,Pt);x.rope("tar",gt(Gt,tt,.52),gt(Gt,tt-.1-_t*4*Pt*(1-Pt),.5),.012)}for(const Pt of[.2,.4,.6,.8]){const Gt=new ye(u*.26+.02,.014,4,8);Gt.rotateY(Math.PI/2),Gt.translate(st*U*Pt,tt,.62),x.add("hemp",Gt,.85)}}const ct=cs([gt(-X/2,tt-.15,.75),gt(X/2,tt-.15,.75),gt(-ut/2,W+.5,.75),gt(ut/2,W+.5,.75)],v,ht*.24,e*1.7+Y);m.push(ct),a.add(ct.mesh),W=tt+.15}}else{const I=r*.34,W=2.6,O=h*.66,Y=h*.9;d.rod("spar",gt(0,W,-.2),gt(0,W+.3,-I),u*.45,u*.3,14),d.rod("spar",gt(0,O,-.2),gt(0,Y,-I*.7),u*.35,u*.2,12);for(const[ut,X]of[[W,"trim"],[O,"trim"]]){for(const U of[-1,1])x.box(X,.09,.2,u*2.6,U*u*.9,ut,0,0,1.3);const tt=new ye(u*1.2,.03,4,12);tt.rotateX(Math.PI/2),tt.translate(0,ut,0),x.add("hemp",tt,.7)}for(let ut=1;ut<9;ut++){const X=new ye(u*1.06,.022,4,12);X.rotateX(Math.PI/2),X.translate(0,we(W+.4,O-.3,ut/9),0),x.add("deck",X,.55)}for(const ut of[.35,.7,1])x.rod("iron",gt(0,W+.3*ut,-I*ut+.05),gt(0,W+.3*ut,-I*ut-.05),u*.5-ut*u*.14,u*.5-ut*u*.14,8);x.rope("hemp",gt(0,W+.3,-I),gt(0,h*.96,.2),.022,.5);for(const ut of[.45,.95])x.rope("hemp",gt(0,we(O,Y,ut),-I*.7*ut),gt(0,h*.94,.25),.02),_(x,gt(0,we(O,Y,ut)+.14,-I*.7*ut));_(x,gt(0,W+.1,-I*.92)),x.rope("hemp",gt(0,W+.1,-I*.92),gt(0,.6,-I*.92),.024),_(x,gt(0,.5,-I*.92));const ht=cs([gt(0,O-.2,-.5),gt(0,Y-.2,-I*.68),gt(0,W+.35,-.5),gt(0,W+.6,-I*.96)],v,r*.075,e*2.3,!0);m.push(ht),a.add(ht.mesh)}if(e===0){const I=r*.72-c,W=Y=>gt(0,we(ae(s,.42)+.4,ae(s,.5)+r*.17,Y)-l,we(r*.4,r*.74,Y)-c),O=cs([gt(0,h*.93,.4),gt(0,h*.92,.55),gt(0,3,1.4),gt(0,ae(s,.5)-l+r*.15,I)],v,r*.055,4,!0);if(m.push(O),o.add(O.mesh),!M){const Y=W(.55),ht=cs([gt(0,h*.6,.5),gt(0,h*.59,.62),gt(0,2.8,1.5),gt(0,Y.y+.3,Y.z)],v,r*.04,6,!0);m.push(ht),o.add(ht.mesh)}}const w=[],C=(I,W,O=.03)=>{w.push(I.x,I.y,I.z,W.x,W.y,W.z),g.rope("tar",I,W,O)},T=ge(s,t.at,ae(s,t.at))+.15;for(const I of[-1,1]){const W=[],O=gt(I*u*2.5,A,0);for(let ut=0;ut<5;ut++){const X=gt(I*T,.9,-ut*r*.019-.2);W.push(X),C(X,O)}for(let ut=.08;ut<.93;ut+=.055)C(W[0].clone().lerp(O,ut),W[4].clone().lerp(O,ut),.012);C(gt(I*T,.9,-r*.1),gt(0,h*.97,.28));const Y=gt(0,h*.95,.28),ht=[-.3,.1,.5].map(ut=>gt(I*u*3.4,A+.08,ut));for(const ut of ht)C(ut,Y,.022),g.rope("tar",ut,gt(I*u*.9,A-1.6-u*4,0),.02);for(let ut=.1;ut<.8;ut+=.1)g.rope("tar",ht[0].clone().lerp(Y,ut),ht[2].clone().lerp(Y,ut),.01);C(gt(I*T,.9,-r*.17),gt(0,h*.8,.2)),C(gt(I*T,.9,-r*.21),gt(0,h*.99,.28))}const E=e===0?gt(0,ae(s,.5)-l+r*.14,r*.72-c):gt(0,h*.2,(s.masts[e-1].at-t.at)*r);C(gt(0,h*.98,.28),E,.035),C(gt(0,A,0),E.clone().multiplyScalar(.75).setY(E.y*.75+.5),.04);const D=new Ni(new Me,this.mats.rope);D.geometry.setAttribute("position",new Jt(w,3));const F=g.build(i),B=x.build(i);if(this.details.push(F,B),o.add(f.build(i),D,F),a.add(d.build(i),B),p.length){const I=new Ni(new Me,this.mats.rope);I.geometry.setAttribute("position",new Jt(p,3)),a.add(I)}const G=e===(s.masts.length>1?1:0)?cs([gt(0,h+1.9,.2),gt(0,h+1.9,-3.4),gt(0,h+.1,.2),gt(0,h+.1,-3.4)],this.mats.flag(this.faction),0,0):cs([gt(0,h+.75,.2),gt(0,h+.45,-4.6),gt(0,h+.15,.2),gt(0,h+.4,-4.6)],this.mats.pennant(this.faction),0,0);G.mesh.position.z=.28,this.flags.push(G),o.add(G.mesh),this.root.add(o),this.masts.push({group:o,yardGroup:a,sails:m,square:t.squares>0,fall:0,top:h})}setDetail(t){if(t!==this.detailed){this.detailed=t;for(const e of this.details)e.visible=t}}setShadows(t){t!==this.shadows&&(this.shadows=t,this.root.traverse(e=>{e instanceof Se&&(e.castShadow=t)}))}update(t,e,i,s,r){this.root.position.set(t.x,t.y,t.z),this.root.rotation.set(-t.pitch,t.heading,t.roll);for(const f of["port","starboard"]){const d=t.recoil[f],g=d<.12?d/.12:Math.max(0,1-(d-.12)/2.2);this.guns[f].position.x=(f==="port"?-1:1)*g*.75}const o=t.sails>.85?0:t.sails>.6?1:t.sails>.3?2:3;if(o!==this.damageLevel){this.damageLevel=o;for(const f of this.masts)for(const d of f.sails)d.mesh.material=this.mats.sail(this.faction,o)}const a=Pe(i-t.heading),c=lt(t.sailSet/3,0,1),l=1+(Math.sin(e*.43+t.id)*Math.sin(e*.91+1.3)*.16+Math.sin(e*2.3+t.id*2)*.04)*lt(s/10,.4,1.6),h=lt(s*l/14,.25,1.3)*t.trimEfficiency,u=vn(2.1,2.9,Math.abs(a))+(1-t.trimEfficiency)*.8;this.masts.forEach((f,d)=>{const g=(t.masts[d]??0)<=0;f.fall=lt(f.fall+(g?r*(.15+f.fall*1.4):-r*3),0,1),f.group.rotation.z=f.fall*1.38*(d%2?-1:1),f.group.rotation.x=f.fall*-.22,f.yardGroup.rotation.y=f.square?t.yard*.85:lt(a*.42,-1.1,1.1)*(1-Math.abs(a)/3.6);for(const M of f.sails){const v=f.square&&!M.fore,_=v?lt(c*1.25-.02,.07,1):c>.05?lt(.35+c*.65,.35,1):.045,A=M.mesh.geometry.getAttribute("position"),y=A.array,w=v?Math.cos(a-t.yard*.85)>-.2?1:-.35:Math.sin(a)>0?1:-1;let C=-1/0,T=1/0;for(let F=1;F<M.base.length;F+=3)C=Math.max(C,M.base[F]),T=Math.min(T,M.base[F]);const E=v?C:T,D=(1-lt(h,0,1))*.5+(1-_)*.9;for(let F=0;F<A.count;F++){const B=M.base[F*3],Z=M.base[F*3+1],G=M.base[F*3+2],I=M.weight[F],W=Math.sin(e*9+Z*1.3+B*.9+G*.7+M.phase)*u*.45+Math.sin(e*1.7+M.phase+Z*.2)*.07+Math.sin(e*5.2-Z*.9+M.phase*3)*.035*lt(s/12,.2,1.5),O=Math.sin((v?B:G)*2.9+M.phase*5)*Math.sin(Z*.7+M.phase)*D*.16,Y=I*M.belly*_*Math.min(1,_*2.5)*(h*w+W)+O*Math.min(1,I*3+.25);y[F*3+1]=E+(Z-E)*_,v?y[F*3+2]=G+Y:y[F*3]=B+Y}A.needsUpdate=!0,M.mesh.geometry.computeVertexNormals()}const x=this.flags[d];if(!x.mesh.visible)return;x.mesh.rotation.y=a+Math.PI;const m=x.mesh.geometry.getAttribute("position"),p=m.array;for(let M=0;M<m.count;M++){const v=-(x.base[M*3+2]-.2)/3.6;p[M*3]=Math.sin(e*(4+s*.4)-v*6)*v*.5,p[M*3+1]=x.base[M*3+1]-v*v*lt(1-s/16,0,.8)}m.needsUpdate=!0,x.mesh.geometry.computeVertexNormals()})}event(t){if(t.kind!=="hitHull"&&t.kind!=="hitGun")return;const e=this.spec;this.root.updateMatrixWorld();const i=this.root.worldToLocal(this.local.set(t.x,t.y,t.z)),s=lt(i.z/e.length,-.47,.44),r=i.x>=0?1:-1,o=lt(i.y,.3,ae(e,s)+gr(e,s)+.4),a=this.scars%Qr,c=lt(t.size,.4,1.2)*this.rng.range(.4,.62),l=this.dummy;l.position.set(r*(ge(e,s,o)+.05),o,s*e.length),l.rotation.set(0,r*Math.PI/2,this.rng.range(-.5,.5)),l.scale.setScalar(c),l.updateMatrix(),this.holes.setMatrixAt(a,l.matrix);for(let h=0;h<4;h++){const u=this.rng.range(0,Math.PI*2);l.position.set(r*(ge(e,s,o)+.1),o+Math.sin(u)*c*.6,s*e.length+Math.cos(u)*c*.8),l.rotation.set(Math.sin(u)*.9,r*this.rng.range(.5,1.1),this.rng.range(0,3)),l.scale.set(1,1,c*this.rng.range(.5,1.1)),l.updateMatrix(),this.slivers.setMatrixAt(a*4+h,l.matrix)}this.scars++,this.holes.count=Math.min(this.scars,Qr),this.slivers.count=this.holes.count*4,this.holes.instanceMatrix.needsUpdate=this.slivers.instanceMatrix.needsUpdate=!0}deckEye(t){const e=this.spec;return this.root.localToWorld(t.set(e.beam*.2,ae(e,-.33)+e.castle+2.1,-.33*e.length))}dispose(){this.root.traverse(t=>{(t instanceof Se||t instanceof Ni)&&t.geometry.dispose()}),this.holes.dispose(),this.slivers.dispose(),this.root.removeFromParent()}}const Sn=0,gn=1,di=2,Zn=3,Vx=`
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
`,Gx=`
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
`;class ya{mesh;uniforms;list=[];pos;col;motion;extra;geometry=new jv;max;constructor(t,e,i){this.max=t;const s=new sn(2,2);this.geometry.index=s.index,this.geometry.setAttribute("position",s.getAttribute("position")),this.geometry.setAttribute("uv",s.getAttribute("uv")),this.pos=new zi(new Float32Array(t*4),4),this.col=new zi(new Float32Array(t*4),4),this.motion=new zi(new Float32Array(t*4),4),this.extra=new zi(new Float32Array(t*3),3);for(const r of[this.pos,this.col,this.motion,this.extra])r.setUsage(j0);this.geometry.setAttribute("iPos",this.pos),this.geometry.setAttribute("iColor",this.col),this.geometry.setAttribute("iMotion",this.motion),this.geometry.setAttribute("iExtra",this.extra),this.uniforms={uMap:{value:e},uDepth:{value:null},uResolution:{value:new vt(1,1)},uSun:{value:new zt},uAmbient:{value:new zt},uSunView:{value:new P(0,1,0)},uLit:{value:i?0:1},uNear:{value:.5},uFar:{value:2e4},uSoft:{value:0}},this.mesh=new Se(this.geometry,new Ze({uniforms:this.uniforms,vertexShader:Vx,fragmentShader:Gx,transparent:!0,depthWrite:!1,blending:i?vs:Bi})),this.mesh.frustumCulled=!1,this.mesh.layers.set(2)}add(t){this.list.length>=this.max&&this.list.shift(),this.list.push({vx:0,vy:0,vz:0,age:0,grow:0,r:1,g:1,b:1,a:1,gravity:0,drag:0,wind:0,spin:Math.random()*6.3,stretch:0,tile:Sn,floor:-1e4,delay:0,...t})}update(t,e,i){let s=0,r=0;for(let o=0;o<this.list.length;o++){const a=this.list[o];if(a.delay>0){a.delay-=t,this.list[s++]=a;continue}if(a.age+=t,a.age>=a.life)continue;const c=Math.max(0,1-a.drag*t);a.vx=a.vx*c+(e-a.vx)*Math.min(1,a.wind*t),a.vz=a.vz*c+(i-a.vz)*Math.min(1,a.wind*t),a.vy=a.vy*c-a.gravity*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.size+=a.grow*t,a.grow*=Math.max(0,1-t*.7),this.list[s++]=a;const l=a.age/a.life;this.pos.setXYZW(r,a.x,a.y,a.z,a.size),this.col.setXYZW(r,a.r,a.g,a.b,a.a*Math.min(1,l*14)*(1-l*l)),this.motion.setXYZW(r,a.vx,a.vy,a.vz,a.spin+a.age*.15),this.extra.setXYZ(r,a.stretch,a.tile,a.floor),r++}this.list.length=s,this.geometry.instanceCount=r,this.pos.needsUpdate=this.col.needsUpdate=this.motion.needsUpdate=this.extra.needsUpdate=!0}dispose(){this.geometry.dispose(),this.mesh.material.dispose()}}class Wx{target=new cn(1024,1024,{depthBuffer:!1});centre=new vt;size=700;list=[];scene=new ur;camera=new Is(-350,350,350,-350,0,10);mesh;dummy=new De;alpha;max=1600;constructor(t){const e=new sn(2,2);this.alpha=new zi(new Float32Array(this.max),1),e.setAttribute("iAlpha",this.alpha),this.mesh=new bn(e,new Ze({uniforms:{uMap:{value:t}},vertexShader:"attribute float iAlpha; varying vec2 vUv; varying float vA; void main(){ vUv = uv; vA = iAlpha; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D uMap; varying vec2 vUv; varying float vA; void main(){ gl_FragColor = vec4(vec3(texture2D(uMap, clamp(vUv, 0.02, 0.98) * 0.5).a * vA), 1.0); }",transparent:!0,depthTest:!1,depthWrite:!1,blending:vs,side:ze}),this.max),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.camera.position.set(0,-5,0),this.camera.up.set(0,0,1),this.camera.lookAt(0,0,0)}add(t,e,i,s,r,o){this.list.length>=this.max&&this.list.shift(),this.list.push({x:t,z:e,size:i,grow:o,age:0,life:r,strength:s})}render(t,e,i,s){this.centre.set(e,i);let r=0;for(const a of this.list)a.age+=s,!(a.age>=a.life)&&(a.size+=a.grow*s,this.list[r]=a,this.dummy.position.set(a.x-e,0,a.z-i),this.dummy.rotation.set(Math.PI/2,0,(a.x+a.z)%6.3),this.dummy.scale.setScalar(a.size),this.dummy.updateMatrix(),this.mesh.setMatrixAt(r,this.dummy.matrix),this.alpha.setX(r,a.strength*Math.pow(1-a.age/a.life,1.5)*Math.min(1,a.age*5)),r++);this.list.length=r,this.mesh.count=r,this.mesh.instanceMatrix.needsUpdate=!0,this.alpha.needsUpdate=!0;const o=t.getRenderTarget();t.setRenderTarget(this.target),t.setClearColor(0,0),t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(o)}dispose(){this.target.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Gh=320,Ma=40,Xx=16,Wh={wood:"a",iron:"a"};function Xh(n){const t=new kn;n(t);const i=t.build({a:new Xi},!1).children[0];return i.material.dispose(),i.geometry}function qx(){const n=new Te(.16,8,6);n.scale(.8,.75,2.6);const t=new Te(.1,7,5);t.translate(0,.05,.44);const e=new Vi(.035,.17,5);e.rotateX(Math.PI/2),e.translate(0,.03,.6);const i=new Vi(.13,.36,4);i.scale(1,.25,1),i.rotateX(-Math.PI/2),i.translate(0,.01,-.52);const s=[n,t,e,i].map(f=>{const d=f.toNonIndexed();return f.dispose(),d.deleteAttribute("uv"),d}),r=(f,d)=>{const g=f.getAttribute("position"),x=new Float32Array(g.count*3);for(let m=0;m<g.count;m++)x.fill(d(g.getX(m),g.getZ(m)),m*3,m*3+3);f.setAttribute("color",new Ne(x,3))};s.forEach((f,d)=>r(f,()=>d===2?.75:d===3?.55:1));const o=[],a=(f,d,g,x)=>{o.push(...f,...d,...g,...f,...g,...x)};for(const f of[-1,1])a([f*.08,.04,.26],[f*.72,.2,.2],[f*.72,.2,-.1],[f*.08,.04,-.2]),a([f*.72,.2,.2],[f*1.5,.08,-.06],[f*1.42,.08,-.26],[f*.72,.2,-.1]);const c=new Me;c.setAttribute("position",new Jt(o,3)),c.computeVertexNormals(),r(c,f=>Math.abs(f)>1.15?.12:Math.abs(f)>.3?.72:.9);const l=new Me,h=s.flatMap(f=>Array.from(f.getAttribute("position").array)),u=s.flatMap(f=>Array.from(f.getAttribute("color").array));l.setAttribute("position",new Jt(h,3)),l.setAttribute("color",new Jt(u,3)),l.computeVertexNormals();for(const f of s)f.dispose();return{body:l,wings:c}}const Yx=[-1,1],$x=[-.25,.05,.3];class jx{group=new tn;solids=new tn;wake;flash=0;shake=0;atlas=Px();smoke;glow;spray;balls;splinters;shards=[];crates;rain;rainUniforms={uTime:{value:0},uCentre:{value:new P},uSlant:{value:new vt},uColour:{value:new zt}};bolt;boltLife=0;lamps=[];lamp=0;gulls;gullWings;casks;planks;weed;flotsam=[];smokers=[];trail;markers;dummy=new De;rng=new Ge(5150);sunView=new P;wakeClock=0;density;constructor(t,e){this.density=t,this.smoke=new ya(Math.round(1800*t),this.atlas,!1),this.glow=new ya(Math.round(1100*t),this.atlas,!0),this.spray=new ya(Math.round(2600*t),this.atlas,!1);for(const d of[this.smoke,this.glow,this.spray])d.uniforms.uSoft.value=e?1:0;this.wake=new Wx(this.atlas),this.group.add(this.smoke.mesh,this.spray.mesh,this.glow.mesh),this.balls=new bn(new Te(.24,10,8),new me({color:1513242,roughness:.45,metalness:.8}),400),this.splinters=new bn(new Hn(1,1,1),new me({color:9071172,roughness:.9}),Gh);const i=new me({color:10123854,roughness:.85,vertexColors:!0});this.crates=new bn(Xh(d=>ti(d,Wh,1.2,1,1.2)),new me({color:10122308,roughness:.85,emissive:3811334,vertexColors:!0}),40),this.casks=new bn(Xh(d=>gs(d,Wh,.42,1.1,1)),i,6),this.planks=new bn(new Hn(1,1,1),new me({color:7624762,roughness:.95}),6);const s=new Te(1,9,5);s.scale(1,.05,.7),this.weed=new bn(s,new me({color:4868636,roughness:.5}),4);for(const d of[this.balls,this.splinters,this.crates,this.casks,this.planks,this.weed])d.frustumCulled=!1,d.count=0,d.castShadow=d!==this.balls,this.solids.add(d);const r=Math.round(3600*t),o=new Float32Array(r*6),a=new Float32Array(r*2);for(let d=0;d<r;d++){const g=this.rng.range(0,90),x=this.rng.range(0,50),m=this.rng.range(0,90);o.set([g,x,m,g,x,m],d*6),a[d*2+1]=1}const c=new Me;c.setAttribute("position",new Ne(o,3)),c.setAttribute("aTail",new Ne(a,1)),this.rain=new Ni(c,new Ze({uniforms:this.rainUniforms,vertexShader:`attribute float aTail; uniform float uTime; uniform vec3 uCentre; uniform vec2 uSlant; varying float vA;
        void main(){
          vec3 p = position + vec3(uSlant.x * uTime, -34.0 * uTime, uSlant.y * uTime);
          vec3 box = vec3(90.0, 50.0, 90.0);
          p = mod(p - uCentre + box * 0.5, box) + uCentre - box * 0.5;
          p -= aTail * vec3(uSlant.x, -34.0, uSlant.y) * 0.035;
          vec4 mv = viewMatrix * vec4(p, 1.0);
          // Near drops are bright streaks, far ones only a veil.
          vA = (1.0 - aTail * 0.8) * mix(1.0, 0.35, smoothstep(6.0, 45.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:"uniform vec3 uColour; varying float vA; void main(){ gl_FragColor = vec4(uColour, 0.3 * vA); }",transparent:!0,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.layers.set(2),this.group.add(this.rain),this.bolt=new Ni(new Me,new yo({color:new zt(14,16,24)})),this.bolt.geometry.setAttribute("position",new Ne(new Float32Array(600),3)),this.bolt.frustumCulled=!1,this.bolt.layers.set(2),this.bolt.visible=!1,this.group.add(this.bolt);for(let d=0;d<4;d++){const g=new qv(16756832,0,140,1.6);g.layers.enableAll(),this.lamps.push(g),this.group.add(g)}const l=qx(),h=new me({color:14999766,side:ze,roughness:.8,vertexColors:!0});this.gulls=new bn(l.body,h,Ma),this.gullWings=new bn(l.wings,h,Ma);for(const d of[this.gulls,this.gullWings])d.frustumCulled=!1,this.solids.add(d);this.trail=new Ni(new Me,new yo({color:16767370,transparent:!0,opacity:.75,depthWrite:!1})),this.trail.geometry.setAttribute("position",new Ne(new Float32Array(1200),3)),this.trail.frustumCulled=!1,this.trail.layers.set(2),this.group.add(this.trail),this.markers=new tn;const u=new _e(1.6,1.6,60,12,1,!0);u.translate(0,30,0);const f=new Po({color:new zt(1.6,1.1,.4),transparent:!0,opacity:.16,depthWrite:!1,side:ze,blending:vs});for(let d=0;d<3;d++){const g=new Se(u,f);g.layers.set(2),g.visible=!1,this.markers.add(g)}this.group.add(this.markers),this.solids.traverse(d=>d.layers.set(1))}setSmokers(t){this.smokers=t}setScene(t,e,i,s,r){for(const o of[this.smoke,this.glow,this.spray])o.uniforms.uDepth.value=t,o.uniforms.uResolution.value.set(e,i),o.uniforms.uNear.value=s,o.uniforms.uFar.value=r}light(t,e,i,s,r=16756832){const o=this.lamps[this.lamp++%this.lamps.length];o.position.set(t,e,i),o.color.setHex(r),o.intensity=s}shard(t,e,i,s,r){this.shards.length>=Gh&&this.shards.shift();const o=this.rng;this.shards.push({p:new P(t,e,i),v:new P(o.range(-1,1)*s,o.range(.3,1.4)*s,o.range(-1,1)*s),r:new hn(o.range(0,6),o.range(0,6),o.range(0,6)),spin:o.range(-11,11),age:0,sx:r?o.range(.14,.26):o.range(.04,.12),sy:r?o.range(.05,.09):o.range(.03,.07),sz:r?o.range(.6,1.5):o.range(.2,.7),afloat:0})}splash(t,e,i,s){const r=this.rng,o=Math.sqrt(s),a=Math.ceil(20*s*this.density);for(let l=0;l<a;l++){const h=r.range(9,24)*o;this.spray.add({x:t+r.range(-.5,.5)*s,y:i+.1,z:e+r.range(-.5,.5)*s,vx:r.range(-1.4,1.4),vy:h,vz:r.range(-1.4,1.4),gravity:17,drag:.5,wind:.15,life:r.range(.9,1.9),size:r.range(.35,.9)*s,grow:1.1*s,a:.95,tile:di,stretch:.11,floor:i,delay:r.range(0,.12)})}const c=Math.ceil(16*s*this.density);for(let l=0;l<c;l++){const h=r.range(0,6.283),u=r.range(3,8)*o;this.spray.add({x:t+Math.cos(h)*.6,y:i+.1,z:e+Math.sin(h)*.6,vx:Math.cos(h)*u,vy:r.range(4,10)*o,vz:Math.sin(h)*u,gravity:15,drag:.7,life:r.range(.6,1.3),size:r.range(.12,.3)*s,a:.9,tile:di,stretch:.16,floor:i})}for(let l=0;l<Math.ceil(5*s*this.density);l++)this.spray.add({x:t+r.range(-1,1),y:i+r.range(1,3)*o,z:e+r.range(-1,1),vy:r.range(1,4)*o,gravity:1.5,drag:1.2,wind:.5,life:r.range(2,4),size:1.2*s,grow:2.6*s,a:.32,tile:gn,floor:i,delay:.25});for(let l=0;l<Math.ceil(9*s*this.density);l++){const h=r.range(0,6.283),u=r.range(.8,2.6)*o;this.spray.add({x:t+Math.cos(h)*u,y:i+.05,z:e+Math.sin(h)*u,vx:Math.cos(h)*1.5,vy:r.range(1.5,4)*o,vz:Math.sin(h)*1.5,gravity:13,drag:.6,life:r.range(.35,.7),size:r.range(.1,.24)*s,grow:.6,a:.8,tile:di,stretch:.12,floor:i,delay:r.range(.7,1.3)*Math.min(o,1.6)})}this.spray.add({x:t,y:i+.25,z:e,life:1.6,size:1.1*s,grow:3.4*s,a:.38,tile:Sn,floor:i-.2,wind:.2}),this.wake.add(t,e,2*s,1.3,2.2,7*o),this.wake.add(t,e,3.2*s,.5,6.5,1.4),this.wake.add(t,e,1.2*s,.9,3.4,11*o)}event(t,e,i){const s=lt(1-i.position.distanceTo(this.dummy.position.set(t.x,t.y,t.z))/220,0,1),r=this.rng,o=this.density;switch(t.kind){case"fire":{const a=Math.sin(t.size),c=Math.cos(t.size);this.glow.add({x:t.x+a*.8,y:t.y,z:t.z+c*.8,life:.09,size:1.9,grow:10,r:14,g:9,b:4});for(let l=0;l<Math.ceil(5*o);l++){const h=r.range(22,46);this.glow.add({x:t.x+a*.6,y:t.y,z:t.z+c*.6,vx:a*h+r.range(-4,4),vy:r.range(-2,3),vz:c*h+r.range(-4,4),drag:9,life:r.range(.09,.2),size:r.range(.5,.9),grow:5,r:11,g:4.6,b:1.1,tile:Zn,stretch:.055})}for(let l=0;l<Math.ceil(9*o);l++){const h=r.range(12,40);this.glow.add({x:t.x+a,y:t.y,z:t.z+c,vx:a*h+r.range(-7,7),vy:r.range(-3,7),vz:c*h+r.range(-7,7),drag:2.6,gravity:9,life:r.range(.25,.8),size:r.range(.05,.11),r:9,g:3.6,b:.7,stretch:.05})}for(let l=0;l<Math.ceil(13*o);l++){const h=r.range(3,26),u=r.range(.62,.9);this.smoke.add({x:t.x+a*1.4,y:t.y,z:t.z+c*1.4,vx:a*h+r.range(-1.8,1.8),vy:r.range(-.4,2),vz:c*h+r.range(-1.8,1.8),drag:1.9,wind:.16,life:r.range(4,9),size:r.range(.6,1.1),grow:r.range(2.6,4.4),r:u,g:u,b:u*.97,a:.6,tile:l%3===0?gn:Sn})}for(let l=0;l<Math.ceil(3*o);l++){const h=r.range(8,20);this.glow.add({x:t.x+a*1.2,y:t.y,z:t.z+c*1.2,vx:a*h+r.range(-2,2),vy:r.range(-.5,1.5),vz:c*h+r.range(-2,2),drag:4,life:r.range(.18,.34),size:r.range(.7,1.1),grow:6,r:2.6,g:1,b:.28,tile:Sn,delay:.03})}this.glow.add({x:t.x-a*1.6,y:t.y+.3,z:t.z-c*1.6,vy:r.range(5,9),drag:6,life:.14,size:.3,grow:2,r:9,g:5,b:1.6,tile:Zn,stretch:.1}),this.smoke.add({x:t.x-a*1.6,y:t.y+.5,z:t.z-c*1.6,vy:r.range(1.5,3),drag:1.5,wind:.2,life:r.range(1.6,2.8),size:.25,grow:1.4,r:.8,g:.8,b:.78,a:.4,tile:gn}),this.glow.add({x:t.x+a*1.5,y:t.y,z:t.z+c*1.5,vx:a*r.range(14,24)+r.range(-3,3),vy:r.range(1,5),vz:c*r.range(14,24)+r.range(-3,3),drag:1.1,gravity:9,life:r.range(.9,1.5),size:.13,r:6,g:2.2,b:.4,stretch:.02});for(let l=0;l<Math.ceil(3*o);l++)this.smoke.add({x:t.x+a*1.1,y:t.y+.1,z:t.z+c*1.1,vx:a*.6,vy:r.range(.5,1.4),vz:c*.6,drag:.8,wind:.25,life:r.range(2.2,3.6),size:.22,grow:.9,r:.78,g:.78,b:.76,a:.34,tile:gn,delay:.5+l*.55});this.light(t.x+a*2,t.y+1,t.z+c*2,1300),this.wake.add(t.x+a*9,t.z+c*9,3.5,.5,1.6,5),this.shake=Math.max(this.shake,s*.5);break}case"splash":this.splash(t.x,t.z,ke(e.waves,t.x,t.z,e.time),t.size);break;case"hitHull":case"hitMast":case"hitGun":case"hitRudder":case"mastFall":case"collide":case"aground":case"hitLand":{const a=t.kind==="hitLand",c=t.kind==="mastFall"||t.kind==="collide"||t.kind==="aground",l=lt(t.size,.2,1.5),h=Math.ceil((c?46:20)*l*o);for(let u=0;u<h;u++)this.shard(t.x+r.range(-.5,.5),t.y+.5,t.z+r.range(-.5,.5),r.range(4,11),!a&&u%4===0);for(let u=0;u<Math.ceil(9*o);u++)this.smoke.add({x:t.x,y:t.y+.3,z:t.z,vx:r.range(-6,6),vy:r.range(0,5),vz:r.range(-6,6),drag:3,wind:.2,life:r.range(1.2,3),size:.5,grow:r.range(2.4,4),r:a?.56:.5,g:a?.5:.4,b:a?.4:.28,a:.55,tile:u%2?gn:Sn});for(let u=0;u<Math.ceil(10*l*o);u++)this.smoke.add({x:t.x,y:t.y+.4,z:t.z,vx:r.range(-7,7),vy:r.range(2,9),vz:r.range(-7,7),gravity:11,drag:1.1,wind:.15,life:r.range(.6,1.3),size:r.range(.04,.1),r:a?.5:.62,g:a?.44:.48,b:a?.36:.3,a:.95,tile:di,stretch:.06});if(t.kind==="hitGun"||t.kind==="hitHull")for(let u=0;u<Math.ceil(6*o);u++)this.glow.add({x:t.x,y:t.y+.4,z:t.z,vx:r.range(-9,9),vy:r.range(1,9),vz:r.range(-9,9),gravity:12,drag:1.5,life:r.range(.2,.6),size:.06,r:9,g:4,b:.9,stretch:.06});if((t.kind==="collide"||t.kind==="aground")&&this.splash(t.x,t.z,ke(e.waves,t.x,t.z,e.time),lt(t.size*.3,.6,2)),t.kind==="mastFall")for(let u=0;u<Math.ceil(14*o);u++)this.smoke.add({x:t.x+r.range(-2,2),y:t.y+r.range(0,9),z:t.z+r.range(-2,2),vx:r.range(-3,3),vy:r.range(-1,3),vz:r.range(-3,3),gravity:4,drag:1.4,wind:.5,life:r.range(1.5,3),size:r.range(.3,.7),r:.8,g:.75,b:.62,tile:gn});this.shake=Math.max(this.shake,s*(t.ship===e.player.id?1:.35));break}case"fortDown":case"explode":{const a=Math.min(5,t.size);this.glow.add({x:t.x,y:t.y+1,z:t.z,life:.16,size:3*a,grow:30*a,r:16,g:11,b:6});for(let c=0;c<Math.ceil(12*a*o);c++){const l=r.range(0,6.283),h=r.range(1,7)*a;this.glow.add({x:t.x+r.range(-a,a),y:t.y+r.range(0,a),z:t.z+r.range(-a,a),vx:Math.cos(l)*h,vy:r.range(2,9)*a*.6,vz:Math.sin(l)*h,drag:2.2,gravity:-2,life:r.range(.35,1.1),size:r.range(.6,1.1)*a,grow:3.5*a,r:9,g:3.2,b:.6,tile:c%3===0?Zn:Sn,delay:r.range(0,.12)}),this.smoke.add({x:t.x+r.range(-a,a),y:t.y+1,z:t.z+r.range(-a,a),vx:Math.cos(l)*h*.7,vy:r.range(2,8),vz:Math.sin(l)*h*.7,drag:1,gravity:-1.2,wind:.14,life:r.range(4,10),size:a*.9,grow:2.6*a,r:.1,g:.09,b:.085,a:.85,tile:c%2?gn:Sn,delay:r.range(.05,.4)})}for(let c=0;c<Math.ceil(26*a*o);c++){const l=r.range(0,6.283),h=r.range(4,22);this.glow.add({x:t.x,y:t.y+1,z:t.z,vx:Math.cos(l)*h,vy:r.range(6,26),vz:Math.sin(l)*h,gravity:11,drag:.5,wind:.2,life:r.range(1.2,3.4),size:r.range(.06,.14),r:9,g:3.4,b:.6,stretch:.05})}for(let c=0;c<Math.ceil(16*a*o);c++)this.shard(t.x+r.range(-a,a),t.y+1,t.z+r.range(-a,a),r.range(8,20),c%3===0);for(let c=0;c<3;c++){const l=t.x+r.range(-2,2)*a,h=t.z+r.range(-2,2)*a,u=.18+c*r.range(.16,.3);this.glow.add({x:l,y:t.y+r.range(1,3),z:h,life:.14,size:1.6*a,grow:16*a,r:13,g:8,b:3.4,delay:u});for(let f=0;f<Math.ceil(4*o);f++)this.glow.add({x:l,y:t.y+1.5,z:h,vx:r.range(-5,5)*a,vy:r.range(3,9),vz:r.range(-5,5)*a,drag:2.4,gravity:-1.5,life:r.range(.3,.8),size:r.range(.5,.9)*a,grow:3*a,r:8,g:2.8,b:.5,tile:f%2?Zn:Sn,delay:u+r.range(0,.08)})}for(let c=0;c<Math.ceil(22*o);c++){const l=c/Math.ceil(22*o)*6.283+r.range(-.1,.1),h=r.range(16,26)*Math.sqrt(a);this.spray.add({x:t.x+Math.cos(l)*a,y:.5,z:t.z+Math.sin(l)*a,vx:Math.cos(l)*h,vy:r.range(.5,2),vz:Math.sin(l)*h,drag:2.6,gravity:2,life:r.range(.7,1.2),size:.8*a,grow:4*a,a:.42,tile:gn,floor:-.3})}for(let c=0;c<Math.ceil(7*a*o);c++){const l=r.range(0,6.283),h=r.range(6,16);for(let u=0;u<5;u++)this.glow.add({x:t.x,y:t.y+1.5,z:t.z,vx:Math.cos(l)*h,vy:14+c%3*3,vz:Math.sin(l)*h,gravity:12,drag:.35,life:2.2-u*.12,size:.3-u*.04,r:8-u,g:2.8-u*.3,b:.5,tile:u?Sn:Zn,stretch:.06,delay:u*.035})}this.light(t.x,t.y+3,t.z,3600*a),this.wake.add(t.x,t.z,3*a,1.2,2.4,26),this.wake.add(t.x,t.z,4.5*a,.75,9,2),this.flash=Math.max(this.flash,s*.25),this.shake=Math.max(this.shake,s*1.2);break}case"ignite":for(let a=0;a<Math.ceil(8*o);a++)this.glow.add({x:t.x+r.range(-1,1),y:t.y+2.5,z:t.z+r.range(-1,1),vy:r.range(3,8),life:r.range(.3,.7),size:r.range(.6,1.2),r:9,g:3.5,b:.7,tile:Zn,stretch:.1});break;case"sink":{const a=ke(e.waves,t.x,t.z,e.time);for(let c=0;c<5;c++){const l=r.range(0,6.283),h=r.range(0,t.size*.35);this.splash(t.x+Math.cos(l)*h,t.z+Math.sin(l)*h,a,r.range(.8,1.6)),this.wake.add(t.x+Math.cos(l)*h,t.z+Math.sin(l)*h,t.size*.25,1,20,1.5)}for(let c=0;c<Math.ceil(30*o);c++)this.shard(t.x+r.range(-.3,.3)*t.size,a+1.5,t.z+r.range(-.3,.3)*t.size,r.range(3,9),c%2===0);this.shake=Math.max(this.shake,s*.6);break}case"hitSail":for(let a=0;a<Math.ceil(6*o);a++)this.smoke.add({x:t.x,y:t.y,z:t.z,vx:r.range(-5,5),vy:r.range(-1,4),vz:r.range(-5,5),gravity:5,drag:1.6,wind:.6,life:r.range(1,2.2),size:r.range(.14,.4),r:.8,g:.75,b:.62,tile:gn});break;case"thunder":{const a=this.bolt.geometry.getAttribute("position");let c=t.x,l=t.z,h=620;for(let u=0;u<a.count;u+=2){if(u===90||u===140){const f=u===90?20:44;c=a.getX(f),h=a.getY(f),l=a.getZ(f)}a.setXYZ(u,c,h,l),h>0&&(c+=r.range(-13,13),l+=r.range(-13,13),h-=r.range(u>=90?4:8,18)),a.setXYZ(u+1,c,Math.max(0,h),l)}a.needsUpdate=!0,this.boltLife=.22,this.flash=1,this.glow.add({x:t.x,y:6,z:t.z,life:.25,size:26,grow:60,r:9,g:10,b:14}),this.splash(t.x,t.z,ke(e.waves,t.x,t.z,e.time),2.5);break}}}update(t,e,i,s,r,o){const a=Math.sin(e.weather.windHeading)*e.weather.windSpeed,c=Math.cos(e.weather.windHeading)*e.weather.windSpeed,l=this.rng,h=this.density;this.flash=Math.max(0,this.flash-i*3.2),this.shake=Math.max(0,this.shake-i*1.8),this.boltLife-=i,this.bolt.visible=this.boltLife>0&&Math.sin(this.boltLife*90)>-.4;for(const y of this.lamps)y.intensity*=Math.pow(.001,i*2.5);this.wakeClock+=i;const u=this.wakeClock>.09;u&&(this.wakeClock=0);let f=!1;for(const y of e.ships){const w=$t[y.cls],C=Math.sin(y.heading),T=Math.cos(y.heading),E=Math.hypot(y.vx,y.vz),D=(G,I)=>y.x+I*C+G*T,F=(G,I)=>y.z+I*T-G*C;if(u){if(E>.8){this.wake.add(D(0,-w.length*.46),F(0,-w.length*.46),w.beam*.55,lt(E/7,.15,1)*.7,16,w.beam*.16);for(const G of Yx)this.wake.add(D(G*w.beam*.42,w.length*.26),F(G*w.beam*.42,w.length*.26),1.8,lt(E/12,.1,.8),6,1.9),this.wake.add(D(G*w.beam*.2,w.length*.45),F(G*w.beam*.2,w.length*.45),1.3,lt(E/9,.1,1),3.5,2.6)}for(const G of $x){const I=(l.next()<.5?-1:1)*w.beam*.46;this.wake.add(D(I,w.length*G),F(I,w.length*G),2.2,.08+E*.012+e.weather.sea*.04,2.4,.8)}}const B=Math.max(0,-y.pitchRate*9)+Math.max(0,E-5)*.12;if(l.next()<B*i*16*h&&y.sinking===0){const G=l.next()<.5?-1:1,I=D(G*w.beam*.22,w.length*.44),W=F(G*w.beam*.22,w.length*.44),O=y.y-.3;for(let Y=0;Y<6;Y++)this.spray.add({x:I,y:y.y+.5,z:W,vx:y.vx*.7+T*G*l.range(1,6),vy:l.range(2,7)+B*1.5,vz:y.vz*.7-C*G*l.range(1,6),gravity:12,wind:.25,drag:.4,life:l.range(.6,1.4),size:l.range(.25,.7),grow:1.4,a:.75,tile:di,stretch:.1,floor:O});B>.9&&this.spray.add({x:I,y:y.y+1.4,z:W,vx:y.vx*.5+a*.2,vy:l.range(1,3),vz:y.vz*.5+c*.2,gravity:1.5,drag:.8,wind:.5,life:l.range(1.6,2.8),size:1.3,grow:3,a:.3,tile:gn,floor:O})}for(const G of y.fires){const I=D(0,G.at*w.length),W=F(0,G.at*w.length),O=y.y+w.free+.4+G.at*w.length*Math.sin(y.pitch),Y=G.heat,ht=1.2+Y*1.6;if(l.next()<i*34*Y*h&&this.glow.add({x:I+l.range(-1,1)*ht,y:O+l.range(0,.6),z:W+l.range(-1,1)*ht,vx:y.vx+a*.12,vy:l.range(3,7)*(.6+Y),vz:y.vz+c*.12,wind:.4,life:l.range(.35,.85),size:l.range(.5,1.3)*(.5+Y),grow:-.5,r:5.2,g:1.9,b:.34,tile:Zn,stretch:.12}),l.next()<i*20*Y*h&&this.glow.add({x:I+l.range(-.6,.6)*ht,y:O+l.range(0,.3),z:W+l.range(-.6,.6)*ht,vx:y.vx+a*.08,vy:l.range(2,4.5)*(.6+Y),vz:y.vz+c*.08,wind:.3,life:l.range(.2,.45),size:l.range(.3,.7)*(.5+Y),grow:-.4,r:7.5,g:4.6,b:1.3,tile:Zn,stretch:.1}),l.next()<i*5*Y*h&&this.glow.add({x:I+l.range(-1,1)*ht,y:O+1.2+Y*1.5,z:W+l.range(-1,1)*ht,vx:y.vx+a*.2,vy:l.range(1.5,3),vz:y.vz+c*.2,wind:.4,life:l.range(.7,1.3),size:1.6+Y*1.4,grow:1.5,r:.55,g:.2,b:.05,a:.5,tile:Sn}),l.next()<i*10*Y*h&&this.glow.add({x:I+l.range(-1,1)*ht,y:O+1,z:W+l.range(-1,1)*ht,vx:y.vx+l.range(-2,2),vy:l.range(4,10),vz:y.vz+l.range(-2,2),wind:.5,gravity:2.5,drag:.3,life:l.range(1.2,3),size:l.range(.05,.1),r:9,g:3.2,b:.5,stretch:.05}),l.next()<i*11*Y*h){const ut=.2-Y*.12;this.smoke.add({x:I+l.range(-1,1),y:O+2,z:W+l.range(-1,1),vx:y.vx*.5,vy:l.range(3,7),vz:y.vz*.5,wind:.22,drag:.3,gravity:-.6,life:l.range(6,11),size:1.3,grow:2.8,r:ut,g:ut*.95,b:ut*.9,a:.8,tile:l.next()<.4?gn:Sn})}f||(f=!0,this.light(I,O+2,W,420*Y*l.range(.6,1.25),16747068))}const Z=1-y.hp/y.maxHp;if(Z>.2&&y.sinking===0&&l.next()<i*26*Z*h&&Math.hypot(y.x-s.position.x,y.z-s.position.z)<220){const G=l.next()<.5?-1:1,I=l.range(-.4,.38)*w.length,W=D(G*w.beam*.47,I),O=F(G*w.beam*.47,I);this.spray.add({x:W,y:y.y+w.free*l.range(.35,.95),z:O,vx:y.vx*.9+T*G*.5,vy:-.5,vz:y.vz*.9-C*G*.5,gravity:10,life:l.range(.35,.6),size:l.range(.05,.12),a:.75,tile:di,stretch:.22,floor:y.y-.4})}if(y.sinking>0&&y.sinking<30){if(l.next()<i*14*h){const G=l.range(-.4,.4)*w.beam,I=l.range(-.45,.45)*w.length,W=D(G,I),O=F(G,I),Y=ke(e.waves,W,O,e.time);this.spray.add({x:W,y:Y+.2,z:O,vx:l.range(-1.5,1.5),vy:l.range(2,7),vz:l.range(-1.5,1.5),gravity:9,life:l.range(.8,1.6),size:l.range(.5,1.2),grow:2.4,a:.7,tile:di,stretch:.08,floor:Y}),u&&this.wake.add(W,O,4,1,11,2.2)}l.next()<i*1.6*h&&this.shard(D(l.range(-2,2),l.range(-.4,.4)*w.length),y.y+w.free,F(l.range(-2,2),l.range(-.4,.4)*w.length),l.range(1,4),!0)}}for(const y of nn){if(Math.hypot(y.x-s.position.x,y.z-s.position.z)>y.r+450||l.next()>i*5*e.weather.sea)continue;const w=l.range(0,6.3);this.splash(y.x+Math.cos(w)*y.r*1.02,y.z+Math.sin(w)*y.r*1.02,0,lt(e.weather.sea*.45,.2,1))}const d=lt((e.weather.windSpeed-13)/8,0,1);if(d>0&&l.next()<i*22*d*h){const y=l.range(0,6.283),w=l.range(8,90),C=s.position.x+Math.cos(y)*w,T=s.position.z+Math.sin(y)*w,E=ke(e.waves,C,T,e.time);E>e.weather.sea*.25&&this.spray.add({x:C,y:E+.3,z:T,vx:a*.7,vy:l.range(.5,2.5),vz:c*.7,wind:.8,gravity:1.2,drag:.1,life:l.range(1.2,2.6),size:l.range(1,2.2),grow:3,a:.28*d,tile:gn,floor:E-.4})}let g=0;for(const y of e.balls){if(g>=400)break;this.dummy.position.set(y.x,y.y,y.z),this.dummy.rotation.set(0,0,0),this.dummy.scale.setScalar(y.ammo==="grape"?.45:y.ammo==="chain"?1.5:1),this.dummy.updateMatrix(),this.balls.setMatrixAt(g++,this.dummy.matrix),y.ammo==="shell"&&l.next()<i*40?this.glow.add({x:y.x,y:y.y,z:y.z,vx:y.vx*.2,vy:y.vy*.2,vz:y.vz*.2,life:.25,size:.4,r:8,g:3,b:.6,stretch:.03}):y.ammo!=="grape"&&y.life>11.45&&l.next()<i*26*h&&this.smoke.add({x:y.x,y:y.y,z:y.z,life:.9,size:.2,grow:.9,r:.7,g:.7,b:.7,a:.3,wind:.2})}this.balls.count=g,this.balls.instanceMatrix.needsUpdate=!0;for(let y=this.shards.length-1;y>=0;y--){const w=this.shards[y];if(w.age+=i,w.afloat>0){w.afloat-=i,w.p.x+=a*.012*i,w.p.z+=c*.012*i,w.p.y=ke(e.waves,w.p.x,w.p.z,e.time)+.02-Math.max(0,1.5-w.afloat)*.5,w.r.x=Math.sin(e.time*1.1+w.spin)*.12,w.r.z=Math.cos(e.time*.9+w.spin*2)*.12,w.afloat<=0&&this.shards.splice(y,1);continue}w.v.y-=9.8*i,w.p.addScaledVector(w.v,i),w.age>.25&&w.v.y<0&&w.p.y<ke(e.waves,w.p.x,w.p.z,e.time)?w.sz>.9?(this.wake.add(w.p.x,w.p.z,1,.8,3,1),this.spray.add({x:w.p.x,y:w.p.y+.2,z:w.p.z,vy:3,gravity:9,life:.6,size:.4,grow:1.5,a:.7,tile:di,floor:w.p.y}),w.afloat=l.range(14,30),w.r.set(0,w.r.y,0)):this.shards.splice(y,1):(w.r.x+=w.spin*i,w.r.z+=w.spin*.6*i)}for(let y=0;y<this.shards.length;y++){const w=this.shards[y];this.dummy.position.copy(w.p),this.dummy.rotation.copy(w.r),this.dummy.scale.set(w.sx,w.sy,w.sz),this.dummy.updateMatrix(),this.splinters.setMatrixAt(y,this.dummy.matrix)}this.splinters.count=this.shards.length,this.splinters.instanceMatrix.needsUpdate=!0;let x=0;for(const y of e.loot)for(let w=0;w<4&&x<40;w++){const C=y.x+Math.cos(w*2.4)*(2+w),T=y.z+Math.sin(w*2.4)*(2+w);this.dummy.position.set(C,ke(e.waves,C,T,e.time)+.15,T),this.dummy.rotation.set(Math.sin(e.time*1.3+w)*.25,w,Math.cos(e.time+w*2)*.2),this.dummy.scale.setScalar(1),this.dummy.updateMatrix(),this.crates.setMatrixAt(x++,this.dummy.matrix)}this.crates.count=x,this.crates.instanceMatrix.needsUpdate=!0;let m=nn[0];for(const y of nn)Math.hypot(y.x-s.position.x,y.z-s.position.z)<Math.hypot(m.x-s.position.x,m.z-s.position.z)&&(m=y);const p=r>.3&&e.weather.rain<.4?Ma:0;this.gulls.count=this.gullWings.count=p;const M=$t[e.player.cls].masts[0].height;for(let y=0;y<p;y++){const w=y%3?1:-1,C=this.dummy;let T;if(y<24){T=e.time*(.11+y%5*.014)*w+y*1.9;const D=m.r*(.5+y%7*.13);C.position.set(m.x+Math.cos(T)*D,24+y%9*5+Math.sin(e.time*.6+y)*3,m.z+Math.sin(T)*D)}else if(y<33){T=e.time*(.3+y%4*.05)*w+y*2.3;const D=14+y%5*7+Math.sin(e.time*.23+y)*5;C.position.set(e.player.x+Math.cos(T)*D,e.player.y+M*(.55+y%4*.17)+Math.sin(e.time*.5+y*1.7)*2.5,e.player.z+Math.sin(T)*D)}else{T=e.time*.05*w+y*.9;const D=260+y%4*120;C.position.set(s.position.x+Math.cos(T)*D,90+y%3*35,s.position.z+Math.sin(T)*D)}C.rotation.set(Math.sin(e.time*.5+y)*.08,-T+(w>0?0:Math.PI),w*(y<33?-.32:-.12),"YXZ"),C.scale.setScalar(1),C.updateMatrix(),this.gulls.setMatrixAt(y,C.matrix);const E=Math.max(0,Math.sin(e.time*.37+y*2.1));C.scale.set(1,1+Math.sin(e.time*(7+y%4)+y)*2.2*E+Math.sin(e.time*1.3+y)*.25,1),C.updateMatrix(),this.gullWings.setMatrixAt(y,C.matrix)}for(this.gulls.instanceMatrix.needsUpdate=this.gullWings.instanceMatrix.needsUpdate=!0;this.flotsam.length<Xx;)this.flotsam.push({x:s.position.x+l.range(-260,260),z:s.position.z+l.range(-260,260),ry:l.range(0,6.3),kind:this.flotsam.length%3,s:l.range(.7,1.3)});let v=0,_=0,A=0;for(let y=0;y<this.flotsam.length;y++){const w=this.flotsam[y];if(Math.hypot(w.x-s.position.x,w.z-s.position.z)>300){const D=l.range(0,6.283);w.x=s.position.x+Math.cos(D)*l.range(200,280),w.z=s.position.z+Math.sin(D)*l.range(200,280)}w.x+=a*.01*i,w.z+=c*.01*i;const C=ke(e.waves,w.x,w.z,e.time),T=ke(e.waves,w.x+1,w.z,e.time)-C,E=ke(e.waves,w.x,w.z+1,e.time)-C;this.dummy.position.set(w.x,C,w.z),this.dummy.rotation.set(E,w.ry,-T,"YXZ"),w.kind===0?(this.dummy.position.y=C-.12,this.dummy.rotation.set(Math.PI/2+E,w.ry,Math.sin(e.time*.7+y)*.3,"YXZ"),this.dummy.scale.setScalar(w.s),this.dummy.updateMatrix(),this.casks.setMatrixAt(v++,this.dummy.matrix)):w.kind===1?(this.dummy.scale.set(.24*w.s,.07,2.6*w.s),this.dummy.updateMatrix(),this.planks.setMatrixAt(_++,this.dummy.matrix)):(this.dummy.position.y=C+.02,this.dummy.scale.setScalar(1.6*w.s),this.dummy.updateMatrix(),this.weed.setMatrixAt(A++,this.dummy.matrix))}this.casks.count=v,this.planks.count=_,this.weed.count=A,this.casks.instanceMatrix.needsUpdate=this.planks.instanceMatrix.needsUpdate=this.weed.instanceMatrix.needsUpdate=!0;for(const y of this.smokers){const w=Math.hypot(y.p.x-s.position.x,y.p.z-s.position.z);if(w>1300||l.next()>i*(y.fire?4.5:2.6)*h)continue;const C=y.fire?l.range(.26,.4):l.range(.5,.66);this.smoke.add({x:y.p.x+l.range(-.2,.2),y:y.p.y,z:y.p.z+l.range(-.2,.2),vx:l.range(-.3,.3),vy:l.range(1.6,2.8),vz:l.range(-.3,.3),wind:.07,drag:.12,gravity:-.25,life:l.range(9,16),size:y.fire?.6:.4,grow:y.fire?1.5:1.1,r:C,g:C,b:C*1.03,a:y.fire?.5:.36,tile:l.next()<.5?gn:Sn}),y.fire&&w<500&&(this.glow.add({x:y.p.x+l.range(-.3,.3),y:y.p.y,z:y.p.z+l.range(-.3,.3),vy:l.range(1.5,3),life:l.range(.35,.7),size:l.range(.35,.7),grow:-.3,r:5.2,g:1.9,b:.34,tile:Zn,stretch:.14}),l.next()<.3&&this.glow.add({x:y.p.x,y:y.p.y+.5,z:y.p.z,vx:l.range(-.8,.8),vy:l.range(2,4),vz:l.range(-.8,.8),wind:.3,life:l.range(1,2.4),size:.05,r:9,g:3.2,b:.5,stretch:.05}))}this.markers.children.forEach((y,w)=>{const C=e.profile.maps[w];y.visible=!!C,C&&y.position.set(C.x,0,C.z)}),this.rainUniforms.uTime.value=e.time%600,this.rainUniforms.uCentre.value.copy(s.position),this.rainUniforms.uSlant.value.set(a*.55,c*.55),this.rainUniforms.uColour.value.copy(o.horizon).multiplyScalar(1.5).addScalar(this.flash*2),this.rain.visible=e.weather.rain>.03,this.rain.geometry.setDrawRange(0,Math.floor(this.rain.geometry.getAttribute("position").count/2*lt(e.weather.rain,0,1))*2),this.sunView.copy(o.lightDir).transformDirection(s.matrixWorldInverse);for(let y=0;y<2;y++){const w=y?this.spray:this.smoke;w.uniforms.uSun.value.copy(o.lightColor).multiplyScalar(o.lightPower/Math.PI),w.uniforms.uAmbient.value.copy(o.zenith).lerp(o.horizon,.5).multiplyScalar(.8).addScalar(this.flash*.6),w.uniforms.uSunView.value.copy(this.sunView)}this.smoke.update(i,a,c),this.glow.update(i,a,c),this.spray.update(i,a,c),this.wake.render(t,s.position.x,s.position.z,i)}setTrajectory(t){const e=this.trail.geometry.getAttribute("position"),i=Math.min(e.count,t.length/3);for(let s=0;s<i;s++)e.setXYZ(s,t[s*3],t[s*3+1],t[s*3+2]);e.needsUpdate=!0,this.trail.geometry.setDrawRange(0,i),this.trail.visible=i>1}dispose(){this.smoke.dispose(),this.glow.dispose(),this.spray.dispose(),this.wake.dispose(),this.atlas.dispose();for(const t of[this.group,this.solids])t.traverse(e=>{if(e instanceof Se||e instanceof Ni){e.geometry.dispose();for(const i of Array.isArray(e.material)?e.material:[e.material])i.dispose()}})}}const _i=["round","chain","grape","shell"],Zx=["hull","sails","guns","reload","rudder","pumps"],wi=[{islandId:"gallows",...So(En("gallows"),.15,75)},{islandId:"ambergate",...So(En("ambergate"),Math.PI*.95,75)}],Kx=110,hf={round:{each:2,lot:20},chain:{each:3,lot:10},grape:{each:3,lot:10},shell:{each:9,lot:10},timber:{each:4,lot:10},rum:{each:3,lot:10},crew:{each:15,lot:5}},uf=3,Ll=n=>[500,1100,2400][n]??0,Jx=n=>250*n*n,ff=n=>Math.floor(Math.sqrt(Math.max(0,n)/250)),df={sloop:0,brigantine:1,merchant:1,frigate:2,galleon:3,warship:4};function pf(){return{gold:450,ship:"sloop",owned:["sloop"],upgrades:{hull:0,sails:0,guns:0,reload:0,rudder:0,pumps:0},ammo:{round:120,chain:30,grape:30,shell:0},timber:30,rum:20,crew:30,morale:75,xp:0,reputation:{crown:0,ledger:10,choir:-20},quest:{step:0,count:0},maps:[],discovered:["gallows"],silenced:[],sunk:0,hp:1,day:1}}const mf=n=>Math.ceil(_i.reduce((t,e)=>t+n.ammo[e],0)/4+n.timber+n.rum);function Qx(n,t){const e=n.profile,{each:i,lot:s}=hf[t],r=$t[e.ship];let o=s;if(t==="crew")o=Math.min(s,r.crew-e.crew);else{const a=r.cargo-mf(e);o=Math.min(s,t==="timber"||t==="rum"?a:a*4)}return o=Math.min(o,Math.floor(e.gold/i)),o<=0?!1:(e.gold-=o*i,t==="crew"?(e.crew+=o,n.player.crew=e.crew):t==="timber"||t==="rum"?e[t]+=o:e.ammo[t]+=o,!0)}const gf=n=>{const t=n.player,e=t.maxHp-t.hp+(1-t.sails)*150+t.masts.reduce((i,s)=>i+(1-s)*140,0)+(1-t.rudderHp)*80+t.gunsLost*20+t.leaks*15;return Math.ceil(e*.45)};function ic(n){n.hp=n.maxHp,n.sails=1,n.masts=n.masts.map(()=>1),n.rudderHp=1,n.gunsLost=0,n.leaks=0,n.water=0,n.fires=[]}function t_(n){const t=gf(n);return t<=0||n.profile.gold<t?!1:(n.profile.gold-=t,ic(n.player),!0)}const Uo=(n,t)=>Math.round($t[t].hull*(1+n.upgrades.hull*.12));function e_(n,t){const e=n.profile,i=e.upgrades[t],s=Ll(i);if(i>=uf||e.gold<s)return!1;if(e.gold-=s,e.upgrades[t]=i+1,t==="hull"){const r=Uo(e,e.ship);n.player.hp+=r-n.player.maxHp,n.player.maxHp=r}return!0}function vf(n,t){return n.owned.includes(t)?"owned":ff(n.xp)<df[t]?"rank":n.gold>=$t[t].price?"ok":"gold"}function qh(n,t){const e=n.profile,i=vf(e,t);if(i!=="ok"&&i!=="owned")return!1;i==="ok"&&(e.gold-=$t[t].price,e.owned.push(t)),e.ship=t;const s=n.player,r=i==="owned"?{hp:s.hp/s.maxHp,sails:s.sails,rudder:s.rudderHp}:null;return s.cls=t,s.maxHp=Uo(e,t),s.masts=$t[t].masts.map(()=>1),ic(s),r&&(s.hp=s.maxHp*r.hp,s.sails=r.sails,s.rudderHp=r.rudder),e.crew=Math.min(e.crew,$t[t].crew),s.crew=e.crew,s.maxCrew=$t[t].crew,!0}function n_(n,t){const e=n.reputation;t==="choir"?(e.choir-=4,e.ledger+=3,e.crown+=2):t==="ledger"?(e.ledger-=10,e.crown-=5,e.choir+=4):t==="crown"&&(e.crown-=10,e.choir+=5);for(const i of["crown","ledger","choir"])e[i]=lt(e[i],-100,100)}const Eo=[{id:"firstBlood",goal:1,reward:300,islandId:"mangrove"},{id:"ledger",goal:1,reward:250,islandId:"ambergate"},{id:"treasure",goal:1,reward:500,islandId:null},{id:"bastion",goal:1,reward:1500,islandId:"bastion"},{id:"blackreef",goal:2,reward:2500,islandId:"blackreef"},{id:"sovereign",goal:1,reward:1e4,islandId:"crownwatch"}];function ki(n,t){const e=Eo[n.profile.quest.step];!e||e.id!==t||(n.profile.quest.count+=1,!(n.profile.quest.count<e.goal)&&(n.profile.gold+=e.reward,n.profile.xp+=e.reward,n.profile.quest={step:n.profile.quest.step+1,count:0},n.events.push({kind:"message",x:0,y:0,z:0,size:1,ship:0,key:"msg.questDone",params:{gold:e.reward}})))}const i_={wood:"wood",dark:"wood",iron:"iron",rope:"rope",glass:"glow",brass:"iron",cloth:"cloth",skin:"skin",black:"dark"},We=i_,jt=(n,t,e)=>new P(n,t,e);function s_(n,t=3.2,e=2.1){for(const o of[-t/2,t/2])n.rod("wood",jt(o,-.3,0),jt(o*1.03,e+.15,0),.07,.05,6,.6),n.rod("wood",jt(o,0,0),jt(o,e*.5,.9),.04,.04,5,.6);n.rope("rope",jt(-t/2,e,0),jt(t/2,e,0),.025,.14);const i=new sn(t,e*.82,10,5),s=i.getAttribute("position"),r=i.getAttribute("uv");for(let o=0;o<s.count;o++){const a=s.getX(o)/t+.5,c=.5-s.getY(o)/(e*.82);s.setXYZ(o,s.getX(o)*(1-c*.12),e*(1-c*.82)-.14*4*a*(1-a)*(1-c*.6),Math.sin(a*Math.PI)*.22*c+Math.sin(a*19)*.03),r.setXY(o,a*t*1.4,c*e*1.2)}i.computeVertexNormals(),n.add("net",i);for(let o=1;o<9;o++){const a=o/9,c=new Te(.055,6,4);c.scale(1,.7,1),c.translate((a-.5)*t,e-.14*4*a*(1-a)+.01,0),n.add("wood",c,.7)}}function r_(n,t=1){n.add("rope",_n([[.02,0],[.26*t,.02],[.32*t,.26*t],[.24*t,.46*t],[.12*t,.5*t],[.1*t,.4*t]],9),.75);for(const e of[.14,.34]){const i=new ye((e<.2?.3:.285)*t,.012,4,9);i.rotateX(Math.PI/2),i.translate(0,e*t,0),n.add("rope",i,.5)}}function wa(n,t){const e=t.int(0,5);if(e===0)for(let i=0;i<t.int(2,4);i++)n.push(i%2*.78-.3,0,Math.floor(i/2)*.76,t.range(0,3)),gs(n,We,t.range(.32,.4),t.range(.85,1.05),t.range(.6,.9)),n.pop();else if(e===1)ti(n,We,1.05,.8,1.05,.95),n.push(1.15,0,.1,.3),ti(n,We,.8,.6,.9,.8),n.pop(),n.push(.1,.81,0,.5),ti(n,We,.7,.5,.7,1.05),n.pop();else if(e===2)Cl(n,We,t,3),n.push(.9,0,.3,1),Cl(n,We,t,2),n.pop();else if(e===3)for(let i=0;i<3;i++)n.push(i*.62-.5,i===2?.5:0,i===2?-.02:0,i),r_(n,t.range(.9,1.15)),n.pop();else if(e===4)bo(n,We,.45,3),n.push(.8,0,.3),Al(n,We),n.pop();else{for(const i of[-.25,.25])n.box("wood",.7,.1,.1,0,.05,i,0,.6);n.push(0,.44,-.47,0,1,Math.PI/2),gs(n,We,.36,.95,.75),n.pop(),n.push(.95,0,0,.2),ti(n,We,.7,.55,.7,.9),n.pop()}}function Yh(n,t=2.7){n.box("wood",.14,t,.14,0,t/2,0,0,.55),n.box("wood",.1,.1,.7,0,t-.12,.3,0,.55),n.rod("wood",jt(0,t-.6,0),jt(0,t-.16,.5),.035,.035,4,.55),n.rod("iron",jt(0,t-.14,.58),jt(0,t-.34,.58),.012,.012,4),n.push(0,t-1.08,.58,0,.86),Tl(n,We),n.pop()}function o_(n,t,e,i,s){const r=Math.atan2(e.z-t.z,e.x-t.x);let o=t.r*1.5;for(;o>0&&Oe(t,t.x+Math.cos(r)*o,t.z+Math.sin(r)*o)<1.6;)o-=2;const a=o-4,c=Math.max(12,Math.hypot(e.x-t.x,e.z-t.z)-22-a),l=Math.atan2(Math.cos(r),Math.sin(r)),h=t.x+Math.cos(r)*a,u=t.z+Math.sin(r)*a,f=(v,_)=>[h+v*Math.cos(l)+_*Math.sin(l),u-v*Math.sin(l)+_*Math.cos(l)],d=(v,_)=>Oe(t,...f(v,_)),g=2.1;n.push(h,0,u,l);for(const v of[-2.2,0,2.2])n.box("wood",.26,.3,c,v,g-.3,c/2,0,.5);for(let v=1.5,_=0;v<c;v+=3,_++){n.box("wood",6.1,.24,.26,0,g-.57,v,0,.5);for(const A of[-2.78,2.78]){const y=i.range(-.03,.03),w=g+i.range(.25,.6);n.rod("wood",jt(A+y*8,-8,v),jt(A,w,v),.25,.2,9,i.range(.5,.7)),n.rod("wood",jt(A+y*.9,-.9,v),jt(A+y*.2,.5,v),.262,.248,9,.22);const C=new Vi(.21,.14,9);if(C.translate(A,w+.07,v),n.add("wood",C,.4),_%3===1)for(let T=0;T<4;T++){const E=new ye(.235,.028,4,10);E.rotateX(Math.PI/2),E.translate(A,g+.12+T*.052,v),n.add("rope",E,.8+T%2*.15)}}if(_%2===0&&v+3<c){for(const A of[-2.78,2.78])n.rod("wood",jt(A,g-.75,v),jt(A,-.2,v+3),.07,.07,5,.45),n.rod("wood",jt(A,-.2,v),jt(A,g-.75,v+3),.07,.07,5,.45);n.rod("wood",jt(-2.78,g-.8,v),jt(2.78,.1,v),.07,.07,5,.45)}}for(let v=.17;v<c;v+=.34)i.chance(.012)||n.box("wood",5.9+i.range(-.15,.15),.085,.3,i.range(-.06,.06),g-.045+i.range(0,.018),v,i.range(-.014,.014),i.chance(.06)?1.35:i.range(.68,1.05));for(const v of[-2.92,2.92])n.box("wood",.16,.13,c,v,g+.06,c/2,0,.55);const x=(v,_,A,y,w)=>{n.push(v,_,A,y,i.range(.93,1.06)),Pl(n,We,i,w),n.pop()};for(let v=4,_=0;v<c-1;v+=8,_++){const A=_%2?-1:1;if(n.add("wood",_n([[.2,g],[.2,g+.5],[.15,g+.56],[.15,g+.66],[.24,g+.72],[.24,g+.8],[0,g+.84]],9).translate(A*2.45,0,v),.45),_%2===0&&(n.push(A*1.95,g,v+.6,_),bo(n,We,.34,2),n.pop()),_%2===1&&(n.push(-A*2.55,g,v+1.5,-A*(Math.PI/2)),Yh(n),n.pop()),_%3===0&&v>14&&d(A*4.2,v)<-1.2){n.push(A*4.25,.02,v+1,i.range(-.12,.12),1,i.range(-.03,.03),i.range(-.05,.05)),Rl(n,We,i.range(4.2,5.2),1.6),n.pop(),n.rope("rope",jt(A*2.45,g+.6,v),jt(A*4.1,.75,v+3.2),.022,.35);for(let y=0;y<6;y++)n.box("wood",.5,.05,.07,A*3.02,g-.3-y*.36,v+2.2,0,.5);for(const y of[-.25,.25])n.box("wood",.06,2.4,.07,A*3.02,g-1.1,v+2.2+y,0,.5)}i.chance(.75)&&(n.push(-A*i.range(.9,1.9),g,v+i.range(3,5),i.range(0,6.3)),wa(n,i),n.pop())}for(let v=0;v<6;v++){const _=i.range(3,c-3),A=i.range(-.5,.5);x(A,g,_,i.range(0,6.3),v%3===0?"haul":v%3===1?"stand":"point")}x(.9,g-.38,c-.1,0,"sit"),n.rod("wood",jt(.9,g+.3,c+.35),jt(1.3,g+1.9,c+2.6),.018,.008,4,.5),n.rope("rope",jt(1.3,g+1.9,c+2.6),jt(1.34,.05,c+2.7),.006);const m=c-3;n.box("wood",.34,4.4,.34,-1.7,g+2.2,m,0,.5),n.box("wood",1.5,.2,1.5,-1.7,g+.1,m,0,.5);for(const v of[-1,1])n.rod("wood",jt(-1.7+v*.7,g+.15,m),jt(-1.7,g+2.1,m),.07,.07,5,.5);const p=jt(-5.1,g+5.3,m);n.rod("wood",jt(-1.7,g+3.3,m),p,.13,.08,7,.55),n.rope("rope",jt(-1.7,g+4.35,m),p,.025),n.rope("rope",p,jt(-5.1,g+1.9,m),.022),n.box("wood",.16,.26,.12,-5.1,g+5.18,m,0,.4);for(const[v,_]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])n.rope("rope",jt(-5.1,g+1.9,m),jt(-5.1+v,g+1.25,m+_),.014);n.push(-5.1,g+.5,m,.4),ti(n,We,.85,.75,.85,.9),n.pop();const M=new _e(.2,.2,.6,10);M.rotateX(Math.PI/2),M.translate(-1.35,g+1.1,m),n.add("wood",M,.45),n.rod("iron",jt(-1.35,g+1.1,m+.3),jt(-1.35,g+.85,m+.62),.02,.02,4);for(const v of[-1,1]){const _=v*i.range(8,12),A=i.range(-1,3),y=d(_,A);y>1&&y<8&&(n.push(_,y,A,i.range(-.5,.5)),s_(n),n.pop(),n.push(_+v*2.6,y,A+.6,i.range(0,3)),wa(n,i),n.pop());for(let w=0;w<2;w++){const C=v*(7+w*5+i.range(0,2)),T=i.range(5,9),E=d(C,T);E<.5||E>3.5||(n.push(C,E+.05,T,i.range(-.4,.4)+(w?Math.PI:0),1,0,i.range(.18,.3)*(i.chance(.5)?1:-1)),Rl(n,We,i.range(4,5),1.55,w===0),n.pop())}}for(const v of[1,-1]){let _=!1;for(let A=-9;A>-44&&!_;A-=3){const y=v*11,w=d(y,A);if(w<2||w>16||Math.abs(d(y+4,A)-w)>1.6||Math.abs(d(y,A-5)-w)>2)continue;_=!0;const C=9,T=13,E=5.2;n.push(y,w,A,v*.12),n.box("stone",C+.5,3,T+.5,0,-.9,0),n.box("wood",C,E,T,0,.6+E/2,0,0,.62);for(let Y=-C/2;Y<=C/2+.01;Y+=C/6)for(const ht of[-1,1])n.box("wood",.16,E,.1,Y,.6+E/2,ht*(T/2+.04),0,.42);for(let Y=-T/2;Y<=T/2+.01;Y+=T/8)for(const ht of[-1,1])n.box("wood",.1,E,.16,ht*(C/2+.04),.6+E/2,Y,0,.42);const D=C*.36,F=Math.atan2(D,C/2),B=Math.hypot(D,C/2)+.6;for(const Y of[-1,1])n.box("roof",B,.22,T+1.2,Y*C/4,.6+E+D/2,0,0,1,0,-Y*F);n.box("wood",.3,.3,T+1.3,0,.6+E+D+.1,0,0,.45);const Z=new vr([new vt(-C/2,0),new vt(C/2,0),new vt(0,D)]);for(const Y of[-1,1]){const ht=new Ns(Z);Y<0&&ht.rotateY(Math.PI),ht.translate(0,.6+E,Y*T/2),n.add("wood",ht,.55)}const G=T/2+.06;for(const Y of[-1,1]){n.box("wood",1.5,3.2,.1,Y*.78,2.2,G,0,.36);for(const ht of[.9,2.2,3.4])n.box("iron",1.4,.08,.03,Y*.78,ht,G+.06);n.box("wood",.07,3.6,.03,Y*.78,2.2,G+.06,0,.3,0,Y*.42)}n.box("wood",3.4,.2,.2,0,3.92,G,0,.4),n.box("dark",1.2,1.4,.08,0,.6+E+.2,G,0,3),n.box("wood",.22,.22,2.4,0,.6+E+D*.62,G+1,0,.45),n.rope("rope",jt(0,.6+E+D*.62-.1,G+1.9),jt(0,2.6,G+1.9),.022),n.rod("iron",jt(0,2.6,G+1.9),jt(0,2.38,G+1.9),.03,.01,5);for(const Y of[-3,3])n.box("glow",.8,.9,.08,Y,3.3,G);for(const Y of[-3,3])for(const ht of[-1,1])n.box("wood",.42,1,.05,Y+ht*.62,3.3,G+.02,0,.35);for(let Y=0;Y<4;Y++)n.push(i.range(-4,4),.6,G+i.range(1.4,4),i.range(0,6.3)),wa(n,i),n.pop();n.push(-2.2,.6,G+.6,Math.PI-.4,1),Pl(n,We,i,"lean"),n.pop(),n.push(v*-3.8,.6,G+1.2,0,1),Yh(n,3),n.pop(),n.pop();const[I,W]=f(y+v*5.5,A+9),O=Oe(t,I,W);O>1.5&&s.push({p:new P(I,O+.4,W),fire:!0})}if(_)break}n.pop()}function a_(n){for(let t=0;t<9;t++){const e=t/9*Math.PI*2,i=new Es(.2+t%3*.04,0);i.scale(1,.7,1.2),i.rotateY(e+t),i.translate(Math.cos(e)*.78,.08,Math.sin(e)*.78),n.add("stone",i,.8)}for(let t=0;t<5;t++){const e=t*1.26;n.rod("dark",jt(Math.cos(e)*.55,.08,Math.sin(e)*.55),jt(-Math.cos(e)*.12,.36,-Math.sin(e)*.12),.09,.07,6,3)}for(let t=0;t<3;t++){const e=t*2.094+.3;n.rod("wood",jt(Math.cos(e)*1,0,Math.sin(e)*1),jt(0,1.9,0),.04,.03,5,.5)}n.rod("iron",jt(0,1.85,0),jt(0,1.1,0),.01,.01,4),n.add("iron",_n([[0,.72],[.2,.76],[.26,.92],[.22,1.1],[.24,1.12]],9)),n.box("wood",1.7,.36,.4,.3,.18,1.7,.3,.45)}function l_(n,t){return n.onBeforeCompile=e=>{e.uniforms.uTime=t,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTerrP;
varying float vTerrUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTerrP = position;
vTerrUp = normal.y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        varying vec3 vTerrP;
        varying float vTerrUp;
        float tWet;
        float tHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float tNoise(vec3 x) {
          vec3 i = floor(x), f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(tHash(i), tHash(i + vec3(1,0,0)), f.x), mix(tHash(i + vec3(0,1,0)), tHash(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(tHash(i + vec3(0,0,1)), tHash(i + vec3(1,0,1)), f.x), mix(tHash(i + vec3(0,1,1)), tHash(i + vec3(1,1,1)), f.x), f.y), f.z);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        float steep = 1.0 - vTerrUp;
        float broad = tNoise(vTerrP * 0.07);
        float rockFace = smoothstep(0.2, 0.42, steep) * smoothstep(-1.0, 2.0, vTerrP.y);
        // Bedding planes, tilted and folded, with harder beds standing pale and soft ones eaten back.
        float beds = sin((vTerrP.y + vTerrP.x * 0.16) * 2.3 + broad * 9.0 + tNoise(vTerrP * vec3(0.3, 1.9, 0.3)) * 4.0);
        float fineBeds = tNoise(vec3(vTerrP.x * 0.4, vTerrP.y * 7.0, vTerrP.z * 0.4));
        float joints = tNoise(vTerrP * vec3(1.3, 0.22, 1.3));
        float crack = 1.0 - smoothstep(0.0, 0.035, abs(joints - 0.5));
        float runoff = smoothstep(0.55, 0.8, tNoise(vTerrP * vec3(0.9, 0.08, 0.9)));
        vec3 stoneCol = diffuseColor.rgb * (0.74 + 0.2 * beds + (fineBeds - 0.5) * 0.4 + (tNoise(vTerrP * 4.3) - 0.5) * 0.3);
        stoneCol *= 1.0 - crack * 0.6;
        stoneCol = mix(stoneCol, stoneCol * vec3(0.62, 0.6, 0.56), runoff * 0.6);
        stoneCol = mix(stoneCol, vec3(0.2, 0.24, 0.1) * (0.5 + broad), smoothstep(0.6, 0.8, tNoise(vTerrP * 0.9)) * (1.0 - smoothstep(0.3, 0.6, steep)) * 0.6);
        diffuseColor.rgb = mix(diffuseColor.rgb, stoneCol, rockFace);
        float beach = (1.0 - smoothstep(2.6, 4.6, vTerrP.y)) * (1.0 - rockFace) * smoothstep(-6.0, -1.0, vTerrP.y);
        float shingle = step(0.77, tNoise(vTerrP * 8.0)) * smoothstep(0.35, 0.6, tNoise(vTerrP * 0.31 + 4.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(0.42, 0.4, 0.4), vec3(0.95, 0.9, 0.84), tHash(floor(vTerrP * 8.0))), shingle * beach * 0.8);
        float ripples = sin((vTerrP.x * 0.8 + vTerrP.z * 0.6) * 5.5 + tNoise(vTerrP * 0.35) * 7.0);
        diffuseColor.rgb *= 1.0 + ripples * 0.05 * beach;
        diffuseColor.rgb *= 1.0 + (tNoise(vTerrP * 31.0) - 0.5) * 0.22;
        float tide = 1.25 + (tNoise(vTerrP * 0.21) - 0.5) * 0.7;
        float wrack = (1.0 - smoothstep(0.0, 0.14, abs(vTerrP.y - tide))) * step(0.42, tNoise(vTerrP * 2.7)) * (1.0 - rockFace);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.06, 0.055, 0.03), wrack * 0.85);
        // Weed and limpets where rock stands in the tide.
        float tidal = rockFace * (1.0 - smoothstep(0.4, 1.9, vTerrP.y)) * smoothstep(-2.5, -0.2, vTerrP.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.07, 0.03), tidal * 0.75);
        float swash = 0.28 + 0.3 * sin(uTime * 0.55 + broad * 12.0) + (tNoise(vTerrP * 0.6) - 0.5) * 0.25;
        tWet = (1.0 - smoothstep(swash, swash + 0.85, vTerrP.y)) * step(-3.0, vTerrP.y);
        diffuseColor.rgb *= 1.0 - tWet * 0.42;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.14, tWet * 0.88);`)},n.customProgramCacheKey=()=>"weathered",n}function $h(n,t,e){const i=n.r*3,s=new sn(i,i,t,t);s.rotateX(-Math.PI/2),s.translate(n.x,0,n.z);const r=s.getAttribute("position");for(let p=0;p<r.count;p++)r.setY(p,Oe(n,r.getX(p),r.getZ(p)));s.computeVertexNormals();const o=s.getAttribute("normal"),a=s.getAttribute("uv"),c=new Float32Array(r.count*3),l=new zt(11902060),h=new zt(6706232),u=new zt(4152140),f=new zt(n.kind==="ruins"?7039546:4872744),d=new zt(1913880),g=new zt(n.kind==="hideout"?3814708:6643026),x=new zt;for(let p=0;p<r.count;p++){const M=r.getX(p),v=r.getY(p),_=r.getZ(p),A=Mi(M*.045,_*.045,3);v<-2?x.copy(u).lerp(l,vn(-14,-2,v)):v<.9?x.copy(h).lerp(l,vn(.2,.9,v)):(x.copy(l).lerp(f,vn(2.2,5.5,v+(A-.5)*6)),x.lerp(d,vn(.45,.62,A)*vn(5,12,v)));const y=1-o.getY(p);x.lerp(g,vn(.18,.38,y+(A-.5)*.15)*vn(-1,2,v)),x.multiplyScalar(.82+Mi(M*.2,_*.2,2)*.36),c.set([x.r,x.g,x.b],p*3),a.setXY(p,M/14,_/14)}s.setAttribute("color",new Ne(c,3));const m=new Se(s,e);return m.receiveShadow=!0,m}function Sa(n,t,e){const i=new Ge(n),s=new _e(.17,.4,t,10,22);s.translate(0,t/2,0);const r=s.getAttribute("position"),o=s.getAttribute("uv"),a=x=>Math.pow(x/t,1.7)*e;for(let x=0;x<r.count;x++){const m=r.getY(x),p=1+.5*Math.exp(-m*1.6)+.09*Math.sin(m*9.5);r.setXYZ(x,r.getX(x)*p+a(m),m,r.getZ(x)*p),o.setXY(x,o.getX(x)*2,m/4)}s.computeVertexNormals();const c=[],l=a(t),h=15;for(let x=0;x<h;x++){const m=x<6,p=(m?4.6:6.4)*i.range(.85,1.1),M=new sn(p,2.3,10,4);M.translate(p/2,0,0),M.rotateX(-Math.PI/2);const v=M.getAttribute("position"),_=m?i.range(1.5,2.4):i.range(.3,1.2),A=m?i.range(2.2,3.2):i.range(3.4,5.2);for(let y=0;y<v.count;y++){const w=v.getX(y)/p,C=v.getZ(y);v.setY(y,(_*w-A*w*w)*(p/6)-Math.abs(C)*(.34+w*.5)),v.setZ(y,C*(1-w*.3))}M.rotateX(i.range(-.25,.25)),M.rotateY(x/h*Math.PI*2*2.4+i.range(-.2,.2)),M.translate(l,t-.15+(m?.3:0),0),M.computeVertexNormals(),c.push(M)}const u=Ei(c,!1);for(const x of c)x.dispose();const f=[s];for(let x=0;x<5;x++){const m=i.range(0,6.283),p=new Te(.17,7,5);p.scale(1,1.25,1),p.translate(l+Math.cos(m)*.3,t-.5-i.range(0,.25),Math.sin(m)*.3),f.push(p)}const d=new Te(.34,8,6);d.scale(1,1.5,1),d.translate(l,t-.1,0),f.push(d);const g=Ei(f.map(x=>x.index?x.toNonIndexed():x),!1);for(const x of f)x.dispose();return{trunk:g,crown:u}}function jh(n,t,e){const i=new Ge(e),s=new _e(t*.55,t,n,9,8);s.translate(0,n/2,0);const r=s.getAttribute("position");for(let c=0;c<r.count;c++){const l=r.getY(c),h=Math.atan2(r.getZ(c),r.getX(c)),u=1+Math.exp(-l*1.1)*(.9+.8*Math.max(0,Math.sin(h*2.5+e)))+Math.sin(l*1.7+h*3)*.06;r.setXYZ(c,r.getX(c)*u+Math.sin(l*.6+e)*.12,l,r.getZ(c)*u)}s.computeVertexNormals();const o=[s.toNonIndexed()];s.dispose();for(let c=0;c<3;c++){const l=i.range(0,6.283),h=new _e(t*.12,t*.3,n*.5,5);h.translate(0,n*.25,0),h.rotateZ(i.range(.5,.9)),h.rotateY(l),h.translate(0,n*i.range(.62,.85),0),o.push(h.toNonIndexed()),h.dispose()}const a=Ei(o,!1);for(const c of o)c.dispose();return a}function Zh(n,t,e,i=!1){const s=[];for(let o=0;o<e;o++){const a=new sn(n,t);a.translate(0,i?-t/2:t/2,0),a.rotateY(o/e*Math.PI+o*.3),i&&a.translate(Math.sin(o*2.4)*n*.35,0,Math.cos(o*2.4)*n*.35);const c=a.getAttribute("normal");for(let u=0;u<c.count;u++)c.setXYZ(u,0,1,0);const l=a.clone(),h=l.getIndex();for(let u=0;u<h.count;u+=3){const f=h.getX(u);h.setX(u,h.getX(u+2)),h.setX(u+2,f)}s.push(a,l)}const r=Ei(s,!1);for(const o of s)o.dispose();return r}function c_(){const n=new _e(.1,.19,3.6,7,8),t=n.getAttribute("position");for(let s=0;s<t.count;s++){const r=t.getY(s);t.setX(s,t.getX(s)+Math.sin(r*1.1)*.22),t.setZ(s,t.getZ(s)+Math.cos(r*.7)*.12)}const e=[n.toNonIndexed()];n.dispose();for(const[s,r,o]of[[-.9,.9,.9],[.5,-1.1,1.2],[1.3,.7,.6]]){const a=new _e(.02,.07,o,5);a.translate(0,o/2,0),a.rotateZ(r),a.translate(Math.sin(s*1.1)*.22,s,0),e.push(a.toNonIndexed()),a.dispose()}const i=Ei(e,!1);for(const s of e)s.dispose();return i.rotateZ(Math.PI/2),i.translate(0,.14,0),i.computeVertexNormals(),i}function ba(n){const t=new Ge(n*17+5),e=[];if(n===0){const s=(r,o,a,c,l,h,u)=>{const f=new _e(c*.07,c*.12,c,5);if(f.translate(0,c/2,0),f.rotateX(l),f.rotateZ(h),f.translate(r,o,a),e.push(f.toNonIndexed()),f.dispose(),u===0)return;const d=new P(0,c,0).applyEuler(new hn(l,0,h)).add(new P(r,o,a));for(let g=0;g<2;g++)s(d.x,d.y,d.z,c*.72,l+t.range(-.8,.8),h+t.range(-.8,.8),u-1)};for(let r=0;r<3;r++)s(t.range(-.2,.2),0,t.range(-.2,.2),.7,t.range(-.5,.5),t.range(-.5,.5),3)}else if(n===1){const s=new Te(.7,14,9,0,Math.PI*2,0,Math.PI*.6),r=s.getAttribute("position"),o=new P;for(let a=0;a<r.count;a++)o.fromBufferAttribute(r,a),o.multiplyScalar(1+.07*Math.sin(o.x*14+Math.sin(o.z*9)*2)+.05*Math.sin(o.z*11)),r.setXYZ(a,o.x,o.y*.75,o.z);s.computeVertexNormals(),e.push(s.toNonIndexed()),s.dispose()}else for(let s=0;s<3;s++){const r=new zs(t.range(.6,1),9,.25,Math.PI-.5),o=r.getAttribute("position");for(let a=0;a<o.count;a++)o.setZ(a,Math.sin(o.getX(a)*4)*.08);r.rotateY(s*1.1+.3),r.translate(s*.2-.2,0,0),r.computeVertexNormals(),e.push(r.toNonIndexed()),r.dispose()}const i=Ei(e,!1);for(const s of e)s.dispose();return i}function Ea(n,t,e,i,s){const r=new Ge(n),o=[];for(let c=0;c<t;c++){const l=r.range(2.2,4.2),h=new sn(l,l);h.rotateX(r.range(-1.4,.2)),h.rotateY(r.range(0,6.3));const u=r.next(),f=e*Math.sqrt(1-(u*1.25-.4)**2*.9)*Math.sqrt(r.next()),d=r.range(0,6.283),g=new P(Math.cos(d)*f,i+u*s,Math.sin(d)*f);h.translate(g.x,g.y,g.z);const x=h.getAttribute("normal"),m=g.clone().setY(g.y-i-s*.2+e*.55).normalize();for(let v=0;v<x.count;v++)x.setXYZ(v,m.x,m.y,m.z);const p=h.clone(),M=p.getIndex();for(let v=0;v<M.count;v+=3){const _=M.getX(v);M.setX(v,M.getX(v+2)),M.setX(v+2,_)}o.push(h,p)}const a=Ei(o,!1);for(const c of o)c.dispose();return a}function Ta(n,t){const e=new Es(1,t),i=e.getAttribute("position"),s=new P,r=new Ge(n*13+1),o=Array.from({length:4},()=>({n:new P(r.range(-1,1),r.range(-.3,1),r.range(-1,1)).normalize(),d:r.range(.55,.85)}));for(let a=0;a<i.count;a++){s.fromBufferAttribute(i,a);const c=.62+Mi(s.x*2.2+n,(s.z+s.y*1.3)*2.2,3)*.85,l=Math.round((s.y*c+Mi(s.x+n,s.z,2)*.3)*4.5)/4.5-s.y*c,h=(Mi(s.x*9+n,s.z*9+s.y*7,2)-.5)*.07;s.multiplyScalar(c+h),s.y+=l*.35;for(const u of o){const f=s.dot(u.n)-u.d;f>0&&s.addScaledVector(u.n,-f*.92)}i.setXYZ(a,s.x,s.y*.75,s.z)}return e.computeVertexNormals(),e}function h_(n,t){const e=new tn,i=Tx(2),s=Ax(8),r={value:0},o=l_(new me({map:s.map,normalMap:s.normalMap,roughness:.96,vertexColors:!0}),r),a=Dl([150,122,92],21,8,512),c=Ex(),l=af(),h=Fx(),u={stone:new me({...i,vertexColors:!0,roughness:1}),wood:new me({...a,roughness:1,vertexColors:!0}),roof:new me({...c,color:10637882,roughness:.82,vertexColors:!0}),plaster:new me({color:12759441,roughness:.92,vertexColors:!0,normalMap:i.normalMap,normalScale:new vt(.35,.35)}),glow:new me({color:2365192,emissive:16752704,emissiveIntensity:0,vertexColors:!0,roughness:.25}),iron:new me({color:1776670,roughness:.5,metalness:.8,vertexColors:!0}),dark:new me({color:328707,roughness:1,vertexColors:!0}),rope:new me({map:l,bumpMap:l,bumpScale:2.5,color:12165230,roughness:.95,vertexColors:!0}),cloth:new me({color:16777215,roughness:.95,vertexColors:!0}),skin:new me({color:11565654,roughness:.8,vertexColors:!0}),net:new me({map:h,alphaTest:.4,side:ze,roughness:1,vertexColors:!0})},f=Dx(),d=Lx(),g=bx(),x=zx(),m=Nx(),p=new me({map:f,alphaTest:.35,side:ze,roughness:.9,envMapIntensity:.12}),M=new me({map:d,alphaTest:.4,roughness:1,envMapIntensity:.12,shadowSide:ze}),v=new me({...g,color:12100746,roughness:.95}),_=Ix(6),A=new me({..._,color:12893360,roughness:.95}),y=new me({map:x,alphaTest:.45,roughness:1,envMapIntensity:.12}),w=new me({map:m,alphaTest:.4,roughness:1,envMapIntensity:.12}),C=new me({...g,color:14275268,roughness:1}),T=new me({color:16777215,roughness:.7,side:ze}),E=[Sa(1,9,1.8),Sa(2,11.5,3.4),Sa(3,7,.6)],D=Ea(5,38,3.1,3.9,4.4),F=Ea(9,34,2.3,4.2,6.2),B=Ea(13,14,2.2,.3,1.9),Z=jh(6,.4,2),G=jh(8.5,.46,5),I=t>=1?3:2,W=[Ta(3,I),Ta(8,I),Ta(14,I)],O=W[0],Y=new Es(1,1);Y.scale(1,.55,.8);const ht=Zh(1.5,1.1,3),ut=Zh(2.2,4.6,3,!0),X=c_(),tt=[ba(0),ba(1),ba(2)],U=[],K=[],ct=[];let st=0;const wt=(b,S,N,j,ot,J,dt,pt)=>{const Bt=Math.cos(ot),mt=Math.sin(ot),bt=(at,q)=>[S+at*Bt+q*mt,j-at*mt+q*Bt];if(b.box("stone",J+.4,2.4,dt+.4,S,N-.6,j,ot),pt){for(const[at,q,z,$,ft]of[[0,-dt/2,J,.4,2.6],[-J/2,0,.4,dt,1.7],[J/2,dt*.2,.4,dt*.5,3.1]]){const[Mt,It]=bt(at,q);b.box("plaster",z,ft,$,Mt,N+ft/2,It,ot,.6)}b.box("wood",.25,.25,dt*1.1,S,N+1.6,j,ot+.5,.6,.35);return}b.box("plaster",J,3.6,dt,S,N+3.6/2,j,ot);const Ct=J*.34,Xt=Math.atan2(Ct,J/2),At=Math.hypot(Ct,J/2)+.5;for(const at of[-1,1]){const[q,z]=bt(at*J/4,0);b.box("roof",At,.22,dt+.8,q,N+3.6+Ct/2,z,ot,1,0,-at*Xt)}const ie=new vr([new vt(-J/2,0),new vt(J/2,0),new vt(0,Ct)]);for(const at of[-1,1]){const q=new Ns(ie);at<0&&q.rotateY(Math.PI),q.translate(0,3.6,at*dt/2),q.rotateY(ot),q.translate(S,N,j),b.add("plaster",q)}for(const at of[-1,1])for(const q of[-J*.27,J*.27]){const[z,$]=bt(q,at*dt/2+at*.06);b.box("glow",.7,.9,.1,z,N+2,$,ot),b.box("wood",.9,.12,.2,z,N+2.55,$,ot)}const[Yt,he]=bt(0,dt/2+.07);b.box("wood",1.1,2.1,.12,Yt,N+1.05,he,ot,.5),b.push(S,N,j,ot);for(const at of[-1,1]){for(const q of[-J*.27,J*.27]){const z=at*(dt/2+.07);for(const $ of[-1,1])b.box("wood",.36,.96,.05,q+$*.55,2,z,$*at*.25,.42+((q+at)%2?.1:0));b.box("stone",.95,.09,.22,q,1.5,z,0,1.2),b.box("wood",.04,.9,.12,q,2,z,0,.35),b.box("wood",.7,.04,.12,q,2,z,0,.35)}for(let q=-dt/2-.2;q<=dt/2+.21;q+=(dt+.4)/5)b.box("wood",.5,.12,.12,at*(J/2+.22),3.6-.08,q,0,.4)}b.box("roof",.34,.2,dt+.9,0,3.6+Ct+.07,0,0,.8);for(const at of[-1,1])b.box("wood",.12,2.3,.16,at*.62,1.15,dt/2+.1,0,.4);b.box("wood",1.4,.14,.18,0,2.2,dt/2+.1,0,.4),b.box("stone",1.7,.18,.7,0,.02,dt/2+.42,0,1.1),b.box("iron",.06,.06,.06,.38,1.05,dt/2+.15);const k=J*.26;if(b.box("stone",.8,Ct*.5+1.5,.8,k,3.6+Ct*.5+.35,-dt*.22,0,1.05),b.box("stone",.96,.14,.96,k,3.6+Ct*.75+1.1,-dt*.22,0,.8),b.box("dark",.5,.06,.5,k,3.6+Ct*.75+1.18,-dt*.22),b.pop(),st++%3===0){const[at,q]=bt(k,-dt*.22);K.push({p:new P(at,N+3.6+Ct*.75+1.4,q),fire:!1})}},_t=(b,S,N,j)=>{for(let ot=0;ot<40;ot++){const J=S.range(0,6.283),dt=S.range(.05,1.05)*b.r,pt=b.x+Math.cos(J)*dt,xt=b.z+Math.sin(J)*dt,Bt=Oe(b,pt,xt);if(Bt>=N&&Bt<=j&&Math.abs(Oe(b,pt+3,xt)-Bt)<2.4)return new P(pt,Bt,xt)}return null},Pt=(b,S,N,j,ot,J)=>{let dt=0;for(let pt=0;pt<j*8&&dt<j;pt++){const xt=J+N.range(-1.1,1.1);let Bt=S.r*1.2;for(;Bt>0&&Oe(S,S.x+Math.cos(xt)*Bt,S.z+Math.sin(xt)*Bt)<2;)Bt-=4;Bt-=N.range(5,55);const mt=S.x+Math.cos(xt)*Bt,bt=S.z+Math.sin(xt)*Bt,Ct=Oe(S,mt,bt);Ct<1.4||Ct>26||(wt(b,mt,Ct,bt,N.range(0,6.3),N.range(5,8),N.range(6,10),ot),dt++)}},Gt=new De,qt=new zt,it=(b,S,N,j,ot,J=!1)=>{if(!j.length)return;const dt=new bn(S,N,j.length);j.forEach((pt,xt)=>{if(Gt.position.copy(pt.p),Gt.rotation.set(pt.tilt,pt.ry,pt.tilt*.5),Gt.scale.setScalar(pt.s),Gt.updateMatrix(),dt.setMatrixAt(xt,Gt.matrix),J){const Bt=(Math.sin(pt.ry*37.7+pt.s*91.3)+1)/2,mt=(Math.sin(pt.ry*13.1+pt.p.x*.37)+1)/2;dt.setColorAt(xt,qt.setRGB(.68+Bt*.36+mt*.2,.76+Bt*.32,.5+Bt*.3-mt*.12))}else pt.c!==void 0&&dt.setColorAt(xt,qt.setHex(pt.c))}),dt.castShadow=ot,dt.receiveShadow=!J,dt.computeBoundingSphere(),b.add(dt)};for(const b of nn){const S=new Ge(b.seed*991),N=new hv;N.position.set(b.x,0,b.z);const j=new tn;j.position.set(-b.x,0,-b.z);const ot=new tn;ot.position.copy(j.position),j.add($h(b,190,o)),ot.add($h(b,56,o));const J={haven:1,port:.6,fort:.45,tropical:1.5,rocky:.15,hideout:.45,ruins:.8,wreck:.25,cave:.6}[b.kind],dt=[],pt=[],xt=[],Bt=[],mt=[];for(let z=0;z<160*J*t;z++){const $=_t(b,S,1.2,9);$&&dt.push({p:$.setY($.y-.2),ry:S.range(0,6.3),s:S.range(.7,1.35),tilt:S.range(-.12,.12)})}for(let z=0;z<720*J*t;z++){const $=_t(b,S,6,b.peak);$&&(z%4===3?xt:pt).push({p:$.setY($.y-.8),ry:S.range(0,6.3),s:S.range(.7,1.5),tilt:S.range(-.08,.08)})}for(let z=0;z<520*(.25+J)*t;z++){const $=_t(b,S,2.4,b.peak*.8);$&&Bt.push({p:$.setY($.y-.25),ry:S.range(0,6.3),s:S.range(.45,1.25),tilt:S.range(-.15,.15)})}const bt=(b.kind==="rocky"||b.kind==="cave"||b.kind==="hideout"?130:45)*t;for(let z=0;z<bt;z++){const $=S.range(0,6.3);let ft=b.r*1.4;for(;ft>0&&Oe(b,b.x+Math.cos($)*ft,b.z+Math.sin($)*ft)<-3;)ft-=5;ft+=S.range(-14,6);const Mt=b.x+Math.cos($)*ft,It=b.z+Math.sin($)*ft;mt.push({p:new P(Mt,Oe(b,Mt,It),It),ry:S.range(0,6.3),s:S.range(1,S.chance(.08)?13:5),tilt:S.range(-.4,.4)})}E.forEach((z,$)=>{const ft=dt.filter((Mt,It)=>It%3===$);it(j,z.trunk,v,ft,!0),it(j,z.crown,p,ft,!0,!0)}),it(j,Z,v,pt,!1),it(j,D,M,pt,!0,!0),it(j,G,v,xt,!1),it(j,F,M,xt,!0,!0),it(j,B,M,Bt,!1,!0),W.forEach((z,$)=>it(j,z,A,mt.filter((ft,Mt)=>Mt%3===$),!0));const Ct=[];for(let z=0;z<10*J*t;z++){const $=_t(b,S,4,b.peak*.7);$&&Ct.push({p:$.setY($.y+.3),ry:S.range(0,6.3),s:S.range(.7,1.2),tilt:S.range(1.42,1.56),c:9411192})}it(j,Z,v,Ct,!0);const Xt=[];for(let z=0;z<26*t;z++){const $=_t(b,S,.5,2.1);$&&Xt.push({p:$,ry:S.range(0,6.3),s:S.range(.6,1.7),tilt:S.range(-.12,.12)})}it(j,X,C,Xt,!0);const At=[[],[],[]],ie=[14248014,14725722,12085916,8368288,15260864,13194543,9072560];for(let z=0;z<260*t*(.6+J*.4);z++){const $=S.range(0,6.283);let ft=b.r*1.6;for(;ft>0&&Oe(b,b.x+Math.cos($)*ft,b.z+Math.sin($)*ft)<-9;)ft-=3;ft-=S.range(0,14);const Mt=b.x+Math.cos($)*ft,It=b.z+Math.sin($)*ft,Vt=Oe(b,Mt,It);Vt>-2.4||Vt<-11||At[z%3].push({p:new P(Mt,Vt-.1,It),ry:S.range(0,6.3),s:S.range(.5,1.5),tilt:S.range(-.2,.2),c:S.pick(ie)})}tt.forEach((z,$)=>it(j,z,T,At[$],!1));const Yt=new tn,he=[];for(let z=0;z<2600*(.3+J)*t;z++){const $=_t(b,S,2.6,b.peak*.75);$&&he.push({p:$.setY($.y-.05),ry:S.range(0,6.3),s:S.range(.6,1.5),tilt:S.range(-.1,.1),c:S.pick([11055200,9412690,12761194,8164936])})}it(Yt,ht,y,he,!1);const k=[];for(let z=0;z<700*t;z++){const $=_t(b,S,-.6,2.4);$&&k.push({p:$,ry:S.range(0,6.3),s:S.range(.08,S.chance(.1)?.7:.3),tilt:S.range(-.3,.3),c:S.pick([10130570,7301732,12103324,5591116,13156528])})}it(Yt,Y,A,k,!1),it(Yt,ut,w,xt.filter((z,$)=>$%2===0).map(z=>({p:z.p.clone().setY(z.p.y+7.6*z.s),ry:z.ry,s:z.s*.9,tilt:0,c:11583616})),!1),j.add(Yt),ct.push({group:Yt,isle:b}),it(ot,D,M,pt.filter((z,$)=>$%3===0).map(z=>({...z,s:z.s*1.7})),!1,!0),it(ot,F,M,xt.filter((z,$)=>$%2===0).map(z=>({...z,s:z.s*1.5})),!1,!0),it(ot,O,A,mt.filter(z=>z.s>4),!1);const at=new kn,q=wi.find(z=>z.islandId===b.id);if(q){const z=Math.atan2(q.z-b.z,q.x-b.x);Pt(at,b,S,14,!1,z),o_(at,b,q,S,K);let $=b.r*1.4;const ft=z+.7;for(;$>0&&Oe(b,b.x+Math.cos(ft)*$,b.z+Math.sin(ft)*$)<3;)$-=4;const Mt=b.x+Math.cos(ft)*($-6),It=b.z+Math.sin(ft)*($-6),Vt=Oe(b,Mt,It);at.rod("plaster",new P(Mt,Vt-2,It),new P(Mt,Vt+19,It),3.4,2.1,12),at.rod("stone",new P(Mt,Vt+19,It),new P(Mt,Vt+19.6,It),3,3,12),at.rod("glow",new P(Mt,Vt+19.6,It),new P(Mt,Vt+22,It),1.5,1.5,10),at.rod("roof",new P(Mt,Vt+22,It),new P(Mt,Vt+24.4,It),2.2,.1,10),U.push(new P(Mt,Vt+21,It));const Zt=new ye(3.25,.07,5,20);Zt.rotateX(Math.PI/2),Zt.translate(Mt,Vt+20.6,It),at.add("iron",Zt);for(let Ke=0;Ke<12;Ke++){const fn=Ke/12*Math.PI*2;at.rod("iron",new P(Mt+Math.cos(fn)*3.25,Vt+19.6,It+Math.sin(fn)*3.25),new P(Mt+Math.cos(fn)*3.25,Vt+20.6,It+Math.sin(fn)*3.25),.035,.035,4),Ke%2===0&&at.rod("iron",new P(Mt+Math.cos(fn)*1.52,Vt+19.6,It+Math.sin(fn)*1.52),new P(Mt+Math.cos(fn)*1.52,Vt+22,It+Math.sin(fn)*1.52),.05,.05,4)}at.rod("roof",new P(Mt,Vt+10.2,It),new P(Mt,Vt+13.4,It),2.83,2.61,12);const re=new Te(.3,8,6);re.translate(Mt,Vt+24.6,It),at.add("iron",re);const Ie=Math.atan2(Math.cos(z),Math.sin(z));at.push(Mt,Vt,It,Ie),at.box("wood",1.2,2.3,.3,0,1,3.2,0,.4),at.box("stone",1.6,.25,.4,0,2.3,3.2,0,1.2);for(const Ke of[6,10.5,15])at.box("dark",.5,1.1,.4,0,Ke,3.26-Ke*.06,0,3);at.pop()}if(b.kind==="ruins"&&Pt(at,b,S,16,!0,1.6),b.kind==="hideout"){Pt(at,b,S,9,!1,.7);for(let z=0;z<4;z++){const $=_t(b,S,2,14);$&&(at.push($.x,$.y,$.z,S.range(0,6.3)),a_(at),at.pop(),K.push({p:$.clone().setY($.y+.5),fire:!0}),U.push($.setY($.y+.5)))}}for(const z of Zu.filter($=>$.islandId===b.id)){const $=Ku(z),ft=Math.atan2(Math.cos(z.angle),Math.sin(z.angle)),Mt=Math.cos(ft),It=Math.sin(ft),Vt=(re,Ie,Ke)=>[$.x+re*Mt+Ke*It,$.y+Ie,$.z-re*It+Ke*Mt],Zt=(re,Ie,Ke,fn,Gn,Hs,xr,_r=1)=>at.box(re,Ie,Ke,fn,...Vt(Gn,Hs,xr),ft,_r);Zt("stone",34,16,14,0,1,-4);for(let re=-16;re<=16;re+=4)Zt("stone",2.2,1.6,1.4,re,9.8,2.4);for(let re=0;re<z.guns;re++){const Ie=(re-(z.guns-1)/2)*4.2;Zt("dark",1.3,1.3,.3,Ie,6,3.05),at.rod("iron",new P(...Vt(Ie,9.3,.4)),new P(...Vt(Ie,9.3,4)),.34,.22,8)}for(const re of[-19,19]){at.rod("stone",new P(...Vt(re,-8,-2)),new P(...Vt(re,15,-2)),6,4.6,12),at.rod("roof",new P(...Vt(re,15,-2)),new P(...Vt(re,20,-2)),5.4,.2,12);for(const Ie of[5,10])Zt("glow",.8,1.2,.4,re,Ie,3.1)}Zt("wood",.3,12,.3,0,15,-8),Zt("roof",5,3,.1,2.7,19.4,-8)}if(b.kind==="cave"){let $=b.r*1.4;for(;$>0&&Oe(b,b.x+Math.cos(1.4)*$,b.z+Math.sin(1.4)*$)<1;)$-=4;const ft=b.x+Math.cos(1.4)*$,Mt=b.z+Math.sin(1.4)*$,It=[];for(let Zt=0;Zt<=14;Zt++){const re=Zt/14*Math.PI;It.push({p:new P(ft+Math.cos(re)*17*Math.sin(1.4),Math.sin(re)*19,Mt-Math.cos(re)*17*Math.cos(1.4)),ry:Zt*2.1,s:S.range(6,9),tilt:S.range(-.5,.5)})}it(j,O,A,It,!0);const Vt=new zs(15,24,0,Math.PI);Vt.rotateY(Math.atan2(Math.cos(1.4),Math.sin(1.4))),Vt.translate(ft-Math.cos(1.4)*3,-.5,Mt-Math.sin(1.4)*3),at.add("dark",Vt)}if(b.kind==="wreck")for(let z=0;z<4;z++){const $=z*1.7+.4,ft=b.r*S.range(.85,1.25),Mt=lf($t[z%2?"frigate":"brigantine"],n.get(z%2?"choir":"crown"),!1);Mt.position.set(b.x+Math.cos($)*ft,S.range(-1.8,.4),b.z+Math.sin($)*ft),Mt.rotation.set(S.range(-.25,.25),S.range(0,6.3),S.range(.25,.75)*(z%2?1:-1)),j.add(Mt);const It=new Se(new _e(.18,.42,22,10),C);It.position.copy(Mt.position).y+=8,It.rotation.set(S.range(-.5,.5),0,S.range(.3,.8)),j.add(It)}j.add(at.build(u)),N.addLevel(j,0),N.addLevel(ot,b.r+1500),e.add(N)}const L=new Ge(404),Lt=[];for(let b=0;b<26;b++){const S=b/26*6.283+L.range(-.1,.1),N=L.range(6400,8200);Lt.push({p:new P(Math.cos(S)*N,-20,Math.sin(S)*N),ry:L.range(0,6.3),s:L.range(90,300),tilt:0})}it(e,O,o.clone(),Lt,!1);const Et=e.children[e.children.length-1],Ot=new me({color:2898476,roughness:1});Et.material.dispose(),Et.material=Ot;const Rt=new Po({color:new zt(8,3.2,.7)}),Wt=new Es(.55,1),Ut=U.map(b=>{const S=new Se(Wt,Rt);return S.position.copy(b),e.add(S),S});return e.traverse(b=>b.layers.set(1)),{group:e,smokes:K,update(b,S,N){r.value=b,u.glow.emissiveIntensity=S*3;for(const j of ct)j.group.visible=Math.hypot(N.x-j.isle.x,N.z-j.isle.z)<j.isle.r+380*Math.min(1.4,.6+t*.4);Ut.forEach((j,ot)=>{j.visible=S>.2,j.scale.setScalar(we(.7,1.3,lt(.5+.5*Math.sin(b*11+ot*9)*Math.sin(b*7.3+ot),0,1)))})},dispose(){e.traverse(b=>{b instanceof Se&&b.geometry.dispose()});for(const b of[...Object.values(u),o,p,M,v,A,Ot,Rt,y,w,C,T])b.dispose();for(const b of[...Object.values(i),...Object.values(a),s.map,s.normalMap,_.map,_.normalMap,f,d,g.map,g.normalMap,c.map,c.normalMap,l,h,x,m])b.dispose()}}}const xf=`
  vec2 skyUv(vec3 d) {
    return vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  }
`,sc=`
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
`,_f=2.3,yf=2.4,Mf=.0045,hs=.78,wf=.42,f_=n=>`
  uniform vec3 uLightDir, uSun, uLight, uHorizon, uGround, uMoonDir;
  uniform float uCloud, uTime, uFog, uFlash, uGrey, uDim, uNight;
  varying vec2 vUv;
  ${sc}

  const vec3 BETA_R = vec3(5.804542996261093e-6, 1.3562911419845635e-5, 3.0265902468824876e-5);
  const vec3 MIE_K = vec3(1.8399918514433978e14, 2.7798023919660528e14, 4.0790479543861094e14);

  vec3 atmosphere(vec3 d) {
    float sunY = uSun.y;
    float sunE = 1000.0 * max(0.0, 1.0 - exp(-((1.6110731556870734 - acos(clamp(sunY, -1.0, 1.0))) / 1.5)));
    float fade = clamp(exp(sunY), 0.0, 1.0);
    vec3 betaR = BETA_R * (${yf.toFixed(2)} - (1.0 - fade));
    vec3 betaM = 0.434 * (0.2 * ${_f.toFixed(2)} * 1e-17) * MIE_K * ${Mf.toFixed(4)};
    float zenith = acos(max(0.0, d.y));
    float inv = 1.0 / (cos(zenith) + 0.15 * pow(93.885 - degrees(zenith), -1.253));
    vec3 fex = exp(-(betaR * 8400.0 * inv + betaM * 1250.0 * inv));
    float c = dot(d, uSun);
    float rPhase = 0.0596831 * (1.0 + pow(c * 0.5 + 0.5, 2.0));
    float g = ${hs.toFixed(2)};
    float mPhase = 0.0795775 * (1.0 - g * g) / pow(1.0 - 2.0 * g * c + g * g, 1.5);
    vec3 scatter = (betaR * rPhase + betaM * mPhase) / (betaR + betaM);
    vec3 lin = pow(sunE * scatter * (1.0 - fex), vec3(1.5));
    lin *= mix(vec3(1.0), pow(sunE * scatter * fex, vec3(0.5)), clamp(pow(1.0 - sunY, 5.0), 0.0, 1.0));
    vec3 col = (lin + vec3(0.1) * fex) * 0.04 + vec3(0.0, 0.0003, 0.00075);
    return pow(col, vec3(1.0 / (1.2 + 1.2 * fade))) * ${wf.toFixed(2)};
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
      float dt = min((t1 - t0) / ${n.toFixed(1)}, 330.0 * 15.0 / ${n.toFixed(1)});
      float t = t0 + dt * cHash(vec3(vUv * 911.0, 1.0));
      vec3 sum = vec3(0.0);
      // Forward scattering: the silver lining toward the sun, on top of an even glow.
      float phase = 0.55 + 1.9 * pow(sd, 7.0) + 0.3 * pow(sd, 2.0);
      vec3 amb = mix(sky, uHorizon, 0.5) * mix(1.15, 0.5, uCloud * uCloud) + vec3(0.012, 0.016, 0.026) * uNight;
      for (int i = 0; i < ${n}; i++) {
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
`,d_=`
  uniform sampler2D uPano;
  uniform vec3 uSunDir, uSunColor, uMoonDir;
  uniform float uNight;
  varying vec3 vDir;
  ${xf}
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
`,p_=[5804542996261093e-21,13562911419845635e-21,30265902468824876e-21],m_=[18399918514433978e-2,27798023919660528e-2,40790479543861094e-2],g_=[0,0,0],v_=[0,3e-4,75e-5];function Kh(n,t,e,i){const s=1e3*Math.max(0,1-Math.exp(-((1.6110731556870734-Math.acos(lt(e,-1,1)))/1.5))),r=lt(Math.exp(e),0,1),o=Math.acos(Math.max(0,n)),a=1/(Math.cos(o)+.15*Math.pow(93.885-o*180/Math.PI,-1.253)),c=.0596831*(1+Math.pow(t*.5+.5,2)),l=.0795775*(1-hs*hs)/Math.pow(1-2*hs*t+hs*hs,1.5),h=lt(Math.pow(1-e,5),0,1),u=g_;for(let f=0;f<3;f++){const d=p_[f]*(yf-(1-r)),g=.434*(.2*_f*1e-17)*m_[f]*Mf,x=Math.exp(-(d*8400*a+g*1250*a)),m=(d*c+g*l)/(d+g);let p=Math.pow(s*m*(1-x),1.5);p*=we(1,Math.pow(s*m*x,.5),h);const M=(p+.1*x)*.04+v_[f];u[f]=Math.pow(M,1/(1.2+1.2*r))*wf}return i.setRGB(u[0],u[1],u[2])}const to=[{e:-.3,sun:9414872,power:0},{e:-.06,sun:16734754,power:.1},{e:.07,sun:16747068,power:2.2},{e:.25,sun:16763274,power:3.5},{e:.7,sun:16773336,power:4},{e:1,sun:16774372,power:4.2}];class x_{dome;texture;sunDir=new P;moonDir=new P;lightDir=new P;lightColor=new zt;horizon=new zt;zenith=new zt;sunColor=new zt;night=0;lightPower=3;grey=0;target;quad;quadScene=new ur;quadCamera=new Is(-1,1,1,-1,0,1);uniforms;pmrem;env=null;strip=0;sinceEnv=99;strips=24;renderer;scratch=new zt;tint=new zt(.86,.95,1.05);light=new zt;constructor(t,e,i){this.renderer=t,this.pmrem=new _l(t),this.target=new cn(e,e/2,{type:Bn,depthBuffer:!1,wrapS:Ms}),this.texture=this.target.texture,this.texture.mapping=vo,this.uniforms={uLightDir:{value:this.lightDir},uSun:{value:this.sunDir},uMoonDir:{value:this.moonDir},uLight:{value:this.light},uHorizon:{value:this.horizon},uGround:{value:new zt(726299)},uCloud:{value:.2},uTime:{value:0},uFog:{value:0},uFlash:{value:0},uGrey:{value:0},uDim:{value:1},uNight:{value:0}},this.quad=new Se(new sn(2,2),new Ze({uniforms:this.uniforms,vertexShader:u_,fragmentShader:f_(i),depthTest:!1,depthWrite:!1})),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.dome=new Se(new Te(1,48,24),new Ze({uniforms:{uPano:{value:this.texture},uSunDir:{value:this.sunDir},uSunColor:{value:this.sunColor},uMoonDir:{value:this.moonDir},uNight:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:d_,side:en,depthWrite:!1})),this.dome.frustumCulled=!1,this.dome.renderOrder=-10}get environment(){return this.env?.texture??null}palette(t,e){const i=(t-6)/24*Math.PI*2,s=Math.sin(i)*.86;this.sunDir.set(Math.cos(i)*.92,s,Math.cos(i)*.3+.28).normalize(),this.moonDir.set(-Math.cos(i)*.7,Math.max(.25,-s),-.55).normalize(),this.night=vn(.08,-.14,this.sunDir.y);const r=this.sunDir.y;let o=0;for(;o<to.length-2&&r>to[o+1].e;)o++;const a=to[o],c=to[o+1],l=lt((r-a.e)/(c.e-a.e),0,1);this.sunColor.setHex(a.sun).lerp(this.scratch.setHex(c.sun),l);let h=we(a.power,c.power,l);const u=Math.hypot(this.sunDir.x,this.sunDir.z)||1;Kh(.05,-u*.35,r,this.horizon),Kh(.92,r*.92,r,this.zenith);const f=this.scratch.setRGB(.006,.01,.022).multiplyScalar(this.night);this.horizon.add(f),this.zenith.add(f);const d=this.grey=lt((e.cloud-.55)*2,0,1),g=1-lt((e.sea-1)*.3,0,.55);this.uniforms.uGrey.value=d,this.uniforms.uDim.value=g;const x=.32*(1-this.night*.96);for(let m=0;m<2;m++){const p=m?this.horizon:this.zenith,M=we(p.r*.25+p.g*.6+p.b*.15,x,.55)*g;p.lerp(this.scratch.copy(this.tint).multiplyScalar(M),d*.92)}h*=1-d*.86,this.lightPower=h,this.lightDir.copy(this.sunDir),this.lightColor.copy(this.sunColor),this.sunDir.y<-.03&&(this.lightDir.copy(this.moonDir),this.lightColor.setHex(9348829),this.lightPower=.5*(1-d*.7),this.sunColor.setHex(2504798).multiplyScalar(1-d*.7)),this.light.copy(this.lightColor).multiplyScalar(this.lightPower/Math.PI)}update(t,e,i,s,r){this.palette(t,e),this.uniforms.uCloud.value=e.cloud,this.uniforms.uTime.value=i,this.uniforms.uFog.value=lt(e.fog,0,1)*.95,this.uniforms.uFlash.value=r,this.uniforms.uNight.value=this.night,this.dome.material.uniforms.uNight.value=this.night;const o=this.env===null,a=this.target.height/this.strips;this.target.scissorTest=!o,this.target.scissor.set(0,this.strip*a,this.target.width,a),this.strip=(this.strip+1)%this.strips;const c=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.target),this.renderer.render(this.quadScene,this.quadCamera),this.renderer.setRenderTarget(c),this.sinceEnv+=s,(o||this.sinceEnv>4)&&(this.sinceEnv=0,this.target.scissorTest=!1,this.env=this.pmrem.fromEquirectangular(this.texture,this.env))}reset(){this.env?.dispose(),this.env=null}dispose(){this.reset(),this.pmrem.dispose(),this.target.dispose(),this.quad.geometry.dispose(),this.quad.material.dispose(),this.dome.geometry.dispose(),this.dome.material.dispose()}}const Cs=Sl.length,Jh=nn.length,Sf=`
  uniform vec4 uWaveA[${Cs}];
  uniform vec2 uWaveB[${Cs}];
  uniform vec3 uIsles[${Jh}];
  uniform float uTime;
  float shelter(vec2 p) {
    float f = 1.0;
    for (int i = 0; i < ${Jh}; i++) {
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
  ${Sf}
  void main() {
    vec2 p = position.xz + uCentre;
    float dist = length(position.xz);
    float damp = shelter(p);
    vec3 pos = vec3(p.x, 0.0, p.y);
    for (int i = 0; i < ${Cs}; i++) {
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
  ${Sf}
  ${xf}
  ${sc}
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
    for (int i = 0; i < ${Cs}; i++) {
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
    // The finest wrinkles, cat's-paws a hand's breadth across, only where the eye is close enough to read them.
    float micro = 1.0 - smoothstep(5.0, 38.0, dist);
    if (micro > 0.0) {
      vec2 n4 = texture2D(uRipple, (vSource + drift * 2.3) / 2.3).xy * 2.0 - 1.0;
      vec2 n5 = texture2D(uRipple, (vSource.yx - drift * 3.1) / 0.83).xy * 2.0 - 1.0;
      detail += (n4 * 0.5 + n5 * 0.28) * chop * micro;
    }
    if (uRain > 0.02 && dist < 110.0) detail += rainRipple(vSource) * uRain * 0.55 * (1.0 - dist / 110.0);
    // Wakes are water too: the foam map's own slope raises the bow wave and the furrows spreading astern.
    vec2 wuv = (vSource - uWakeCentre) / uWakeSize + 0.5;
    float wake = 0.0;
    if (wuv.x > 0.004 && wuv.x < 0.996 && wuv.y > 0.004 && wuv.y < 0.996) {
      float e = 1.6 / 1024.0;
      wake = clamp(texture2D(uWake, wuv).r, 0.0, 1.4);
      float wx0 = texture2D(uWake, wuv - vec2(e, 0.0)).r, wx1 = texture2D(uWake, wuv + vec2(e, 0.0)).r;
      float wy0 = texture2D(uWake, wuv - vec2(0.0, e)).r, wy1 = texture2D(uWake, wuv + vec2(0.0, e)).r;
      vec2 edge = vec2(wx1 - wx0, wy1 - wy0);
      detail += clamp(edge * 0.55, -0.5, 0.5) + n2 * min(wake, 1.0) * 0.3;
      // Transverse ripples riding inside the wake, spreading out and dying with it.
      detail += normalize(edge + 1e-4) * sin(wake * 26.0 - uTime * 5.0) * min(length(edge) * 3.0, 0.12) * (1.0 - smoothstep(30.0, 260.0, dist));
    }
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
    // Sunlight focused by the ripples plays across a shallow bed in a shifting net of bright lines.
    if (through > 0.15 && through < 26.0) {
      vec2 bed = vSource - V.xz / max(V.y, 0.2) * through * 0.75 + uSunDir.xz * through * 0.3;
      float c1 = texture2D(uRipple, bed / 7.3 + drift * 0.021).r;
      float c2 = texture2D(uRipple, bed.yx / 5.1 - drift * 0.027).g;
      float net = pow(clamp(1.0 - abs(c1 + c2 - 1.0) * 5.5, 0.0, 1.0), 3.0);
      seen *= 1.0 + net * 1.1 * lit * sunUp * exp(-through * 0.2) * smoothstep(0.15, 1.2, through);
    }

    vec3 light = uSunColor * uSunPower * 0.16 * sunUp * (0.38 + 0.62 * lit) + uAmbient * 0.62;
    // Heavy weather stirs the sea grey-green; a calm tropical sea stays clear and blue.
    float storm = clamp((uWind - 12.0) / 10.0, 0.0, 1.0);
    vec3 deep = mix(vec3(0.004, 0.034, 0.062), vec3(0.016, 0.042, 0.044), storm) * light * 1.7;
    vec3 absorb = exp(-through * vec3(0.42, 0.11, 0.085));
    vec3 shallow = mix(vec3(0.02, 0.21, 0.2), vec3(0.05, 0.13, 0.11), storm) * light;
    float murk = 1.0 - exp(-through * 0.11);
    // A bed moves under the eye as the surface does; a hull, a pile or a cliff stands still, however far the ray runs to reach it.
    // Measured up the screen only: across it, the round of a pile would pass for a bed.
    vec2 bedAt = vSource - V.xz * thick;
    float bedRun = length(dFdy(bedAt)) / (length(dFdy(vSource)) + 1e-4);
    float level = smoothstep(0.2, 0.6, bedRun);
    // Timber and weed under water stand in their own shade, where an open bed lies full in the light.
    seen *= mix(0.4, 1.0, max(level, 1.0 - smoothstep(0.3, 2.0, through)));
    vec3 body = seen * absorb * (1.0 - murk * 0.6) + mix(shallow, deep, clamp(through * 0.055, 0.0, 1.0)) * murk;
    // Over a pale bed the light comes back up through the water: the turquoise of the shallows.
    float sound = through * max(V.y, 0.12);
    // Only a pale bed does it: sand throws the light back, while weed, timber and dark rock swallow it.
    float pale = level * smoothstep(0.12, 0.42, dot(seen, vec3(0.3333)) / max(dot(light, vec3(0.3333)), 0.02));
    body += vec3(0.012, 0.21, 0.185) * light * exp(-sound * 0.16) * smoothstep(0.0, 1.2, sound) * (1.0 - storm * 0.6) * step(through, 400.0) * (0.12 + 0.88 * pale);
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
    // Up close the lace resolves into bubbles: a third, finer layer that slides over the others.
    float froth = texture2D(uFoam, (vSource + drift * 0.5) / 2.3).r;
    grain = mix(grain, grain * (0.55 + froth * 0.9) + froth * 0.12, 1.0 - smoothstep(10.0, 70.0, dist));
    float breaking = smoothstep(0.34, 0.62, pinch + (n3.x + n3.y) * 0.1) * smoothstep(6.0, 16.0, uWind);
    float caps = breaking * smoothstep(0.18, 0.75, grain + breaking * 0.25);
    // In a gale the wind drags spent foam into long streaks down the backs of the seas.
    vec2 across = vec2(-uWindDir.y, uWindDir.x);
    float streak = texture2D(uFoam, vec2(dot(vSource, across) / 19.0, dot(vSource - drift * 1.6, uWindDir) / 120.0)).r;
    caps = max(caps, smoothstep(0.6, 1.08, streak * (0.7 + n3.x * 0.5 + lace.r * 0.5)) * storm * 0.26 * vDamp * (1.0 - smoothstep(180.0, 700.0, dist)));
    float column = thick * max(V.y, 0.08);
    float surfBand = 0.5 + 0.5 * sin(column * 4.2 - uTime * 1.9 + n3.x * 3.0);
    float surf = (1.0 - smoothstep(0.0, 2.6, column)) * smoothstep(0.55, 1.0, surfBand * 0.6 + grain * 0.8);
    // Swash runs far up a shelving beach, but against a pile, a hull or a cliff it is only a ring at the waterline.
    float shelf = max(level, 1.0 - smoothstep(0.08, 0.3, thick));
    surf *= shelf;
    surf = max(surf, (1.0 - smoothstep(0.0, 0.5, column)) * clamp(grain * 1.1 - 0.12, 0.0, 0.75) * shelf);
    float wakeFoam = smoothstep(0.3, 1.3, wake * (0.1 + grain * 1.3));
    float foam = clamp(caps + surf + wakeFoam, 0.0, 1.0);
    vec3 foamColor = (uSunColor * uSunPower * 0.2 * sunUp * (0.2 + 0.8 * lit) + uAmbient * 0.85) * (0.72 + 0.28 * grain);
    // Aerated water under and around the foam is paler than the sea it floats on.
    col += vec3(0.03, 0.14, 0.13) * light * smoothstep(0.0, 0.7, caps + wakeFoam + surf * 0.6) * (1.0 - foam);
    // Thick foam is white; where it thins the green water shows through its holes.
    foamColor = mix(foamColor * vec3(0.62, 0.82, 0.8), foamColor, smoothstep(0.25, 0.85, foam));
    col = mix(col, foamColor, foam * 0.92);
    col += vec3(0.02, 0.09, 0.085) * light * clamp(wake, 0.0, 1.0) * (1.0 - foam);
    col += uFlash * vec3(0.16, 0.2, 0.27) * (F + 0.1);
    gl_FragColor = vec4(col, 0.0);
  }
`;function M_(n,t){const e=[0];let i=0;for(;i<14e3;)i+=Math.max(t,i*t*.032),e.push(i);const s=[0,0,0],r=[];for(let a=1;a<e.length;a++)for(let c=0;c<n;c++){const l=c/n*Math.PI*2;s.push(Math.cos(l)*e[a],0,Math.sin(l)*e[a])}for(let a=0;a<n;a++)r.push(0,1+(a+1)%n,1+a);for(let a=1;a<e.length-1;a++){const c=1+(a-1)*n,l=c+n;for(let h=0;h<n;h++){const u=(h+1)%n;r.push(c+h,c+u,l+h,c+u,l+u,l+h)}}const o=new Me;return o.setAttribute("position",new Jt(s,3)),o.setIndex(r),o}class w_{mesh;uniforms;constructor(t){const e=Array.from({length:Cs},()=>new ue),i=Array.from({length:Cs},()=>new vt);this.uniforms={uWaveA:{value:e},uWaveB:{value:i},uIsles:{value:nn.map(r=>new P(r.x,r.z,r.r))},uTime:{value:0},uCentre:{value:new vt},uScene:{value:null},uDepth:{value:null},uSky:{value:null},uRipple:{value:Cx()},uFoam:{value:Rx()},uWake:{value:null},uWakeCentre:{value:new vt},uWakeSize:{value:800},uRefl:{value:null},uReflMatrix:{value:new oe},uReflOn:{value:0},uResolution:{value:new vt},uNear:{value:.5},uFar:{value:2e4},uWind:{value:8},uWindDir:{value:new vt(0,1)},uRain:{value:0},uFlash:{value:0},uSunDir:{value:new P(0,1,0)},uSunColor:{value:new zt},uSunPower:{value:3},uAmbient:{value:new zt},uCloud:{value:0},uCloudTime:{value:0},uShadowOn:{value:0},uShadowTexel:{value:1/2048},uShadowMap:{value:null},uShadowMatrix:{value:new oe}};const s=t>=2?{radial:360,step:.75}:t===1?{radial:240,step:1.1}:{radial:160,step:1.7};this.mesh=new Se(M_(s.radial,s.step),new Ze({uniforms:this.uniforms,vertexShader:__,fragmentShader:y_,side:ze})),this.mesh.frustumCulled=!1}setWaves(t,e){t.forEach((i,s)=>{this.uniforms.uWaveA.value[s].set(i.dx,i.dz,i.k,i.w),this.uniforms.uWaveB.value[s].set(i.amp,lt(i.q,0,2))}),this.uniforms.uTime.value=e}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.uniforms.uRipple.value.dispose(),this.uniforms.uFoam.value.dispose()}}const S_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",b_=`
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
  ${sc}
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
`;class R_{scene=new ur;camera=new Is(-1,1,1,-1,0,1);quad=new Se(new sn(2,2));downMat;upMat;aoMat;rayMat;material;mips=[];aoTarget=null;rayTarget=null;sun=new P;look=new P;constructor(){const t=(e,i,s=!1)=>new Ze({vertexShader:S_,fragmentShader:e,uniforms:i,depthTest:!1,depthWrite:!1,blending:s?vs:ni,transparent:s});this.downMat=t(b_,{uTex:{value:null},uTexel:{value:new vt},uThreshold:{value:1}}),this.upMat=t(E_,{uTex:{value:null},uTexel:{value:new vt}},!0),this.aoMat=t(T_,{uDepth:{value:null},uProj:{value:new oe},uInvProj:{value:new oe},uTexel:{value:new vt}}),this.rayMat=t(A_,{uTex:{value:null},uDepth:{value:null},uSunUv:{value:new vt},uStrength:{value:0}}),this.material=t(C_,{uTex:{value:null},uDepth:{value:null},uBloom:{value:null},uAo:{value:null},uRays:{value:null},uInvProj:{value:new oe},uCamWorld:{value:new oe},uFogColor:{value:new zt},uSunColor:{value:new zt},uSunDir:{value:new P},uFogDensity:{value:0},uTime:{value:0},uRain:{value:0},uUnder:{value:0},uNight:{value:0},uHurt:{value:0},uExposure:{value:1},uAspect:{value:1.6},uTexel:{value:new vt},uAoOn:{value:0},uRaysOn:{value:0},uDof:{value:0},uFocus:{value:60},uCloud:{value:0},uCloudTime:{value:0},uShade:{value:0},uSpy:{value:0},uGrain:{value:1/200}}),this.quad.frustumCulled=!1,this.scene.add(this.quad)}setSize(t,e){for(const i of[...this.mips,this.aoTarget,this.rayTarget])i?.dispose();this.mips=[];for(let i=1;i<=5;i++)this.mips.push(new cn(Math.max(2,t>>i),Math.max(2,e>>i),{type:Bn,depthBuffer:!1}));this.aoTarget=new cn(Math.max(2,t>>1),Math.max(2,e>>1),{format:Co,depthBuffer:!1}),this.rayTarget=new cn(Math.max(2,t>>2),Math.max(2,e>>2),{type:Bn,depthBuffer:!1}),this.aoMat.uniforms.uTexel.value.set(2/t,2/e),this.material.uniforms.uTexel.value.set(1/t,1/e),this.material.uniforms.uAspect.value=t/e}pass(t,e,i){this.quad.material=e,t.setRenderTarget(i),t.render(this.scene,this.camera)}render(t,e,i,s,r,o){const a=this.material.uniforms;t.autoClear=!1;let c=e;const l=o.bloom?this.mips.length:1;for(let h=0;h<l;h++)this.downMat.uniforms.uTex.value=c.texture,this.downMat.uniforms.uTexel.value.set(.5/c.width,.5/c.height),this.downMat.uniforms.uThreshold.value=h===0?o.bloom?1.5:1e3:0,this.pass(t,this.downMat,this.mips[h]),c=this.mips[h];for(let h=l-2;h>=0;h--)this.upMat.uniforms.uTex.value=this.mips[h+1].texture,this.upMat.uniforms.uTexel.value.set(1/this.mips[h+1].width,1/this.mips[h+1].height),this.pass(t,this.upMat,this.mips[h]);if(a.uAoOn.value=0,o.ao&&this.aoTarget){const h=this.aoMat.uniforms;h.uDepth.value=e.depthTexture,h.uProj.value.copy(i.projectionMatrix),h.uInvProj.value.copy(i.projectionMatrixInverse),this.pass(t,this.aoMat,this.aoTarget),a.uAo.value=this.aoTarget.texture,a.uAoOn.value=1}if(a.uRaysOn.value=0,o.rays&&this.rayTarget&&r>.01){this.sun.copy(s).multiplyScalar(5e3).add(i.position).project(i);const h=i.getWorldDirection(this.look).dot(s);if(h>.05&&Math.abs(this.sun.x)<2.2&&Math.abs(this.sun.y)<2.2){const u=this.rayMat.uniforms;u.uTex.value=e.texture,u.uDepth.value=e.depthTexture,u.uSunUv.value.set(this.sun.x*.5+.5,this.sun.y*.5+.5),u.uStrength.value=r*Math.min(1,h*2.5)*.85,this.pass(t,this.rayMat,this.rayTarget),a.uRays.value=this.rayTarget.texture,a.uRaysOn.value=1}}a.uTex.value=e.texture,a.uDepth.value=e.depthTexture,a.uBloom.value=this.mips[0].texture,this.pass(t,this.material,null),t.autoClear=!0}dispose(){for(const t of[...this.mips,this.aoTarget,this.rayTarget])t?.dispose();for(const t of[this.downMat,this.upMat,this.aoMat,this.rayMat,this.material])t.dispose();this.quad.geometry.dispose()}}const bf={low:{tier:0,ratio:.75,shadow:0,reflect:0,bloom:!1,sky:512,density:.4,clouds:12,ao:!1,rays:!1,dof:!1},medium:{tier:1,ratio:1,shadow:1024,reflect:.35,bloom:!0,sky:768,density:.65,clouds:16,ao:!1,rays:!0,dof:!1},high:{tier:2,ratio:1.25,shadow:2048,reflect:.5,bloom:!0,sky:1024,density:1,clouds:22,ao:!0,rays:!0,dof:!0},ultra:{tier:2,ratio:2,shadow:4096,reflect:.75,bloom:!0,sky:1536,density:1.4,clouds:30,ao:!0,rays:!0,dof:!0}};class P_{gl;scene=new ur;camera=new ln(55,1,.5,2e4);mirror=new ln;quality;sky;ocean;islands;fx;mats=Bx();post=new R_;ships=new Map;sun=new $v(16777215,3);hemi=new Wv(12571903,2240568,.4);lightRight=new P;lightUp=new P;mirrorFog=new Yl(16777215,0);mirrorDensity=2e-4;clipPlane=new pi;clip=new ue;clipQ=new ue;waterUp=new P(0,1,0);followY=0;speedEase=0;punch=0;dof=0;focus=60;solid;main;reflection;copy;copyScene=new ur;copyCamera=new Is(-1,1,1,-1,0,1);eye=new P;target=new P;tmp=new P;tmp2=new P;shown=null;cine=0;hurt=0;lastHp=0;clock=0;dynamicScale=1;slow=0;fast=0;constructor(t,e){this.quality=bf[e],this.gl=new cv({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.gl.shadowMap.enabled=this.quality.shadow>0,this.gl.shadowMap.type=this.quality.tier===2?hu:Fl,this.gl.info.autoReset=!1,this.sky=new x_(this.gl,this.quality.sky,this.quality.clouds),this.ocean=new w_(this.quality.tier),this.islands=h_(this.mats,this.quality.density),this.fx=new jx(this.quality.density,this.quality.tier>0),this.fx.setSmokers(this.islands.smokes);const i=this.sun.shadow;this.sun.castShadow=this.quality.shadow>0,i.mapSize.setScalar(this.quality.shadow||512),i.camera.left=i.camera.bottom=-75,i.camera.right=i.camera.top=75,i.camera.near=10,i.camera.far=500,i.bias=-4e-4,i.normalBias=.45,i.radius=1.6,this.ocean.uniforms.uShadowTexel.value=1/(this.quality.shadow||512),this.sun.layers.enableAll(),this.hemi.layers.enableAll(),this.sky.dome.layers.set(0),this.ocean.mesh.layers.set(3),this.scene.add(this.sky.dome,this.sun,this.sun.target,this.hemi,this.islands.group,this.ocean.mesh,this.fx.group,this.fx.solids),this.copy=new Se(new sn(2,2),new Ze({uniforms:{uTex:{value:null},uDepth:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uTex, uDepth; varying vec2 vUv; void main(){ gl_FragColor = texture2D(uTex, vUv); gl_FragDepth = texture2D(uDepth, vUv).x; }",depthTest:!0,depthWrite:!0,depthFunc:go})),this.copy.frustumCulled=!1,this.copyScene.add(this.copy),this.resize()}resize(){const t=window.innerWidth,e=window.innerHeight,i=Math.min(window.devicePixelRatio||1,this.quality.ratio)*this.dynamicScale;this.gl.setPixelRatio(i),this.gl.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix();const s=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));for(const c of[this.solid,this.main,this.reflection])c?.dispose();const o=c=>new cn(s,r,{type:Bn,samples:c,depthTexture:new ql(s,r,In)});this.solid=o(this.quality.ratio>=2?4:this.quality.tier===2?2:0),this.main=o(0);const a=this.quality.reflect||.1;this.reflection=new cn(Math.max(2,Math.round(s*a)),Math.max(2,Math.round(r*a)),{type:Bn}),this.post.setSize(s,r),this.fx.setScene(this.solid.depthTexture,s,r,this.camera.near,this.camera.far),this.ocean.uniforms.uResolution.value.set(s,r)}adapt(t){this.slow=t>37?this.slow+1:Math.max(0,this.slow-2),this.fast=t<17.5?this.fast+1:0,this.slow>90&&this.dynamicScale>.55?(this.dynamicScale-=.15,this.slow=0,this.resize()):this.fast>900&&this.dynamicScale<1&&(this.dynamicScale+=.15,this.fast=0,this.resize())}reset(t){for(const e of this.ships.values())e.dispose();this.ships.clear(),this.sky.reset(),this.shown=null,this.lastHp=t.player.hp,this.hurt=0,this.followY=t.player.y,this.punch=0}event(t,e){this.fx.event(t,e,this.camera),this.ships.get(t.ship)?.event(t),t.ship===e.player.id&&(t.kind==="fire"?this.punch=Math.min(1,this.punch+.22):(t.kind==="hitHull"||t.kind==="collide"||t.kind==="aground"||t.kind==="mastFall")&&(this.punch=Math.min(1.4,this.punch+.5)))}syncShips(t,e){const i=new Set;for(const s of t.ships){i.add(s.id);let r=this.ships.get(s.id);r&&r.cls!==s.cls&&(r.dispose(),r=void 0),r||(r=new Hx(s.cls,s.faction,this.mats),this.scene.add(r.root),this.ships.set(s.id,r));const o=se(s.x,s.z,this.camera.position.x,this.camera.position.z);r.root.visible=s===t.player||o<2600,r.root.visible&&(r.setDetail(o<380*this.quality.density+$t[s.cls].length*2),r.update(s,t.time,t.weather.windHeading,t.weather.windSpeed,e),r.setShadows(se(s.x,s.z,t.player.x,t.player.z)<110))}for(const[s,r]of this.ships)i.has(s)||(r.dispose(),this.ships.delete(s))}placeCamera(t,e,i){const s=t.player,r=$t[s.cls],o=this.camera,a=this.shown!==e.mode;this.shown=e.mode;const c=lt(Math.hypot(s.vx,s.vz)/r.speed,0,1.2);this.speedEase+=(c-this.speedEase)*lt(i*.8,0,1),this.punch=Math.max(0,this.punch-i*2.4);const l=e.shake?1:0,h=e.spyglass?16:(e.mode==="deck"?68:52+this.speedEase*5*l)+this.punch*2.2*l;if(o.fov+=(h-o.fov)*lt(i*8,0,1),a&&(this.followY=s.y),this.followY+=(s.y-this.followY)*lt(i*.9,0,1),e.orbit||e.mode==="cinematic"){this.cine+=i;const u=e.orbit?0:Math.floor(this.cine/9)%4,f=this.cine%9,d=s.heading+(e.orbit?this.cine*.045+2.3:[.9+f*.06,2.6+f*.03,-1.45+f*.04,-2.7-f*.05][u]),g=r.length*(e.orbit?2.3:[1.5,2.6,1.15,2.1][u]),x=e.orbit?r.length*.42:[r.free+3,r.length*.9,r.free+1,r.length*.4][u];this.eye.set(s.x+Math.sin(d)*g,s.y+x,s.z+Math.cos(d)*g),this.target.set(s.x,s.y+r.masts[0].height*.32,s.z),o.position.copy(this.eye),this.focus=o.position.distanceTo(this.target)}else if(e.mode==="deck"){const u=this.ships.get(s.id);u&&(u.root.updateMatrixWorld(),u.deckEye(this.eye)),o.position.copy(this.eye);const f=e.yaw;this.target.set(this.eye.x+Math.sin(f)*Math.cos(e.pitch),this.eye.y-Math.sin(e.pitch),this.eye.z+Math.cos(f)*Math.cos(e.pitch))}else{const u=(r.length*1.9*e.zoom+8)*(1+this.speedEase*.1*l),f=this.followY+r.free+r.length*.2;this.eye.set(s.x-Math.sin(e.yaw)*Math.cos(e.pitch)*u,f+Math.sin(e.pitch)*u,s.z-Math.cos(e.yaw)*Math.cos(e.pitch)*u),a?o.position.copy(this.eye):o.position.lerp(this.eye,lt(i*9,0,1)),this.target.set(s.x+Math.sin(e.yaw)*r.length,f,s.z+Math.cos(e.yaw)*r.length)}if(e.mode!=="deck"||e.orbit){const u=Math.max(ke(t.waves,o.position.x,o.position.z,t.time)+1.4,Pn(o.position.x,o.position.z)+3);o.position.y=Math.max(o.position.y,u)}if(o.up.set(0,1,0),e.mode==="chase"&&e.shake&&!e.orbit){const u=Pe(e.yaw-s.heading),f=(s.roll*Math.cos(u)-s.pitch*Math.sin(u))*.14;o.up.set(Math.cos(e.yaw)*f,1,-Math.sin(e.yaw)*f).normalize()}if(e.mode==="deck"&&e.shake&&!e.orbit){const u=Pe(e.yaw-s.heading),f=s.roll*Math.cos(u)-s.pitch*Math.sin(u);o.up.set(Math.cos(e.yaw)*f*.6,1,-Math.sin(e.yaw)*f*.6).normalize()}if(o.lookAt(this.target),e.shake){const u=this.fx.shake*this.fx.shake*.016+t.weather.lightning*.001+lt(t.weather.sea-1.6,0,1.5)*.0012,f=this.clock;o.rotateX((Math.sin(f*61)+Math.sin(f*23.7+1.3)*.6)*u),o.rotateY((Math.sin(f*47)+Math.sin(f*31.1+4.1)*.6)*u),o.rotateZ((Math.sin(f*53)+Math.sin(f*17.3+2.2)*.5)*u*.6)}o.updateProjectionMatrix(),o.updateMatrixWorld()}aim(t,e,i){const s=t.player,r=this.camera.getWorldDirection(this.tmp),o=this.camera.position;let a=0,c=o.x,l=o.z;for(let M=8;M<900&&(c=o.x+r.x*M,l=o.z+r.z*M,!(o.y+r.y*M<=1));M+=4);a=se(s.x,s.z,c,l);let h=Math.atan2(c-s.x,l-s.z);(a<30||e.mode==="chase"&&se(o.x,o.z,c,l)<se(o.x,o.z,s.x,s.z))&&(h=Math.atan2(r.x,r.z),a=200);const u=i==="grape"?190:i==="chain"?320:480;a=lt(a,30,u);let f=1,d=.09,g=null;for(const M of t.ships){if(M===s||M.sinking>0)continue;const v=this.tmp2.set(M.x-o.x,M.y+$t[M.cls].free-o.y,M.z-o.z),_=Math.abs(Pe(Math.atan2(v.x,v.z)-Math.atan2(r.x,r.z))),A=se(s.x,s.z,M.x,M.z);_<d&&A<u&&(d=_,g=M)}if(g){a=se(s.x,s.z,g.x,g.z),h=Math.atan2(g.x-s.x,g.z-s.z)+lt(Pe(h-Math.atan2(g.x-s.x,g.z-s.z)),-.05,.05);const M=Math.atan2(r.y,Math.hypot(r.x,r.z));f=g.y+$t[g.cls].free*.55+lt((M+e.pitch*0)*a*.25+4,-2,i==="chain"?18:6)}for(const M of t.forts){if(M.hp<=0)continue;const v=Math.abs(Pe(Math.atan2(M.x-o.x,M.z-o.z)-Math.atan2(r.x,r.z))),_=se(s.x,s.z,M.x,M.z);v<d&&_<u&&(d=v,a=_,h=Math.atan2(M.x-s.x,M.z-s.z),f=M.y+5)}const x=s.x+Math.sin(h)*a,m=s.z+Math.cos(h)*a,p=As(s,x,m);return{x,y:f,z:m,range:a,side:p.side,bears:p.off<=tc}}trajectory(t,e,i){const s=[],r=t.player;if(e&&e.bears&&r.sinking===0){const o=Fs[i],a=ec(r);for(const c of[0,Math.floor(a/2),a-1]){const l=nf(r,e.side,c),h=se(l.x,l.z,e.x,e.z),u=Math.atan2(e.x-l.x,e.z-l.z),f=sf(i,h,e.y-l.y);let{x:d,y:g,z:x}=l,m=Math.sin(u)*Math.cos(f)*o.speed,p=Math.sin(f)*o.speed,M=Math.cos(u)*Math.cos(f)*o.speed;for(let v=0;v<160&&g>-.5&&Math.hypot(d-l.x,x-l.z)<h+8;v++){const _=Math.hypot(m,p,M);m-=o.drag*_*m*.05,p-=(o.drag*_*p+9.81)*.05,M-=o.drag*_*M*.05;const A=d+m*.05,y=g+p*.05,w=x+M*.05;v%2===0&&s.push(d,g,x,A,y,w),d=A,g=y,x=w}}}this.fx.setTrajectory(s)}reflect(){const t=this.camera,e=this.mirror;e.fov=t.fov,e.aspect=t.aspect,e.position.set(t.position.x,-t.position.y,t.position.z);const i=t.getWorldDirection(this.tmp);e.up.set(0,1,0).applyQuaternion(t.quaternion),e.up.y*=-1,e.lookAt(e.position.x+i.x,e.position.y-i.y,e.position.z+i.z),e.updateMatrixWorld(),e.projectionMatrix.copy(t.projectionMatrix);const s=this.ocean.uniforms.uReflMatrix.value;s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(e.projectionMatrix).multiply(e.matrixWorldInverse);const r=this.clipPlane.set(this.waterUp,.3).applyMatrix4(e.matrixWorldInverse),o=this.clip.set(r.normal.x,r.normal.y,r.normal.z,r.constant),a=e.projectionMatrix.elements,c=this.clipQ.set((Math.sign(o.x)+a[8])/a[0],(Math.sign(o.y)+a[9])/a[5],-1,(1+a[10])/a[14]);o.multiplyScalar(2/o.dot(c)),a[2]=o.x,a[6]=o.y,a[10]=o.z+1,a[14]=o.w,e.layers.set(1),this.gl.shadowMap.autoUpdate=!1,this.gl.setRenderTarget(this.reflection),this.gl.setClearColor(0,0),this.gl.clear(),this.scene.fog=this.mirrorFog,this.mirrorFog.density=this.mirrorDensity,this.gl.render(this.scene,e),this.mirrorFog.density=0,this.gl.shadowMap.autoUpdate=!0}render(t,e,i,s){this.clock+=s;const r=this.gl;r.info.reset(),this.placeCamera(t,e,s);const o=this.fx.flash*(.55+.45*Math.sin(this.clock*55));this.sky.update(t.hour,t.weather,t.time,s,o),this.syncShips(t,s);const a=this.sky,c=1-a.night;this.scene.environment=a.environment,this.scene.environmentIntensity=1+a.night*.6,this.sun.color.copy(a.lightColor),this.sun.intensity=a.lightPower+o*5;const l=150/(this.quality.shadow||512),h=this.lightRight.set(0,1,0).cross(a.lightDir).normalize(),u=this.lightUp.copy(a.lightDir).cross(h),f=this.sun.target.position.set(t.player.x,0,t.player.z),d=Math.round(f.dot(h)/l)*l,g=Math.round(f.dot(u)/l)*l,x=f.dot(a.lightDir);f.set(0,0,0).addScaledVector(h,d).addScaledVector(u,g).addScaledVector(a.lightDir,x),this.sun.position.copy(a.lightDir).multiplyScalar(220).add(f),this.hemi.color.copy(a.zenith).lerp(a.horizon,.5);const m=this.hemi.groundColor.copy(a.lightColor).multiplyScalar(.08*c);m.setRGB(m.r+.02,m.g+.05,m.b+.06),this.hemi.intensity=.22+a.night*.5+o*3,this.mats.setNight(a.night),this.islands.update(t.time,a.night,this.camera.position),this.fx.update(r,t,s,this.camera,c,a);const p=i?this.aim(t,e,i):null;this.trajectory(t,p&&e.mode!=="cinematic"?p:null,i??"round");const M=this.ocean.uniforms;this.ocean.setWaves(t.waves,t.time),M.uCentre.value.set(Math.round(this.camera.position.x*.5)*2,Math.round(this.camera.position.z*.5)*2),M.uSky.value=a.texture,M.uSunDir.value.copy(a.lightDir),M.uSunColor.value.copy(a.lightColor),M.uSunPower.value=a.lightPower,M.uAmbient.value.copy(a.zenith).lerp(a.horizon,.4).multiplyScalar(.9),M.uCloud.value=t.weather.cloud,M.uCloudTime.value=t.time;const v=this.sun.shadow;M.uShadowOn.value=this.quality.shadow>0&&v.map?1:0,M.uShadowMap.value=v.map?.texture??null,M.uShadowMatrix.value.copy(v.matrix),M.uWind.value=t.weather.windSpeed,M.uWindDir.value.set(Math.sin(t.weather.windHeading),Math.cos(t.weather.windHeading)),M.uWindDir.value.set(.644,.765),M.uRain.value=t.weather.rain,M.uFlash.value=o,M.uWake.value=this.fx.wake.target.texture,M.uWakeCentre.value.copy(this.fx.wake.centre),M.uWakeSize.value=this.fx.wake.size,M.uNear.value=this.camera.near,M.uFar.value=this.camera.far,this.mirrorFog.color.copy(a.horizon),this.mirrorDensity=(12e-5+Math.pow(lt(t.weather.fog,0,1),2)*.0036+t.weather.rain*4e-4)*1.5,M.uReflOn.value=this.quality.reflect>0?1:0,this.quality.reflect>0&&this.reflect(),M.uRefl.value=this.reflection.texture,this.camera.layers.set(0),this.camera.layers.enable(1),this.camera.layers.enable(cf),r.setRenderTarget(this.solid),r.setClearColor(0,1),r.clear(),r.render(this.scene,this.camera);const _=this.copy.material.uniforms;_.uTex.value=this.solid.texture,_.uDepth.value=this.solid.depthTexture,r.setRenderTarget(this.main),r.clear(),r.render(this.copyScene,this.copyCamera),r.autoClear=!1,r.shadowMap.autoUpdate=!1,M.uScene.value=this.solid.texture,M.uDepth.value=this.solid.depthTexture,this.camera.layers.set(3),r.render(this.scene,this.camera),this.camera.layers.set(2),r.render(this.scene,this.camera),r.shadowMap.autoUpdate=!0,r.autoClear=!0;const A=t.player.hp;A<this.lastHp-1&&(this.hurt=Math.min(1,this.hurt+(this.lastHp-A)/120)),this.lastHp=A,this.hurt=Math.max(0,this.hurt-s*.5);const y=this.post.material.uniforms;y.uInvProj.value.copy(this.camera.projectionMatrixInverse),y.uCamWorld.value.copy(this.camera.matrixWorld),y.uFogColor.value.copy(a.horizon).multiplyScalar(1+o),y.uSunColor.value.copy(a.lightColor).multiplyScalar(.7*c*(1-t.weather.cloud*.8)),y.uSunDir.value.copy(a.lightDir),y.uFogDensity.value=12e-5+Math.pow(lt(t.weather.fog,0,1),2)*.0036+t.weather.rain*4e-4,y.uTime.value=this.clock%1e3,y.uRain.value=t.weather.rain,y.uUnder.value=this.camera.position.y<ke(t.waves,this.camera.position.x,this.camera.position.z,t.time)?1:0,y.uNight.value=a.night,y.uHurt.value=this.hurt+(t.player.hp<t.player.maxHp*.25?.25:0),y.uExposure.value=.74+a.night*1.3+a.grey*.25*c,y.uCloud.value=t.weather.cloud,y.uCloudTime.value=t.time,y.uShade.value=.55*c*(1-a.grey*.75);const w=e.orbit||e.mode==="cinematic",C=this.quality.dof?w?.75:e.spyglass?.5:0:0;this.dof+=(C-this.dof)*lt(s*3,0,1),w||(this.focus=p?this.camera.position.distanceTo(this.tmp.set(p.x,p.y,p.z)):300),y.uDof.value=this.dof,y.uFocus.value=this.focus,y.uSpy.value+=((e.spyglass?1:0)-y.uSpy.value)*lt(s*9,0,1);const T=c*(1-a.grey)*lt(a.lightPower/3,0,1)*(1-lt(t.weather.fog,0,1)*.6);return this.post.render(r,this.main,this.camera,a.lightDir,T,this.quality),p}project(t,e,i){return this.tmp2.set(t,e,i).project(this.camera),this.tmp2.z>1?null:{x:(this.tmp2.x*.5+.5)*window.innerWidth,y:(-this.tmp2.y*.5+.5)*window.innerHeight}}dispose(){for(const t of this.ships.values())t.dispose();this.sky.dispose(),this.ocean.dispose(),this.islands.dispose(),this.fx.dispose(),this.mats.dispose(),this.post.dispose();for(const t of[this.solid,this.main,this.reflection])t.dispose();this.gl.dispose()}}class D_{ctx=null;master;muffle;noise;brown;loops;firePan;volume=.8;listener={x:0,y:0,z:0,fx:0,fz:1};next={creak:2,gull:4,bell:3,flap:0,chant:12,swell:0,crackle:0,drip:0,slam:0,gust:6,rope:3};gust=0;lastEcho=-10;voices=0;unlock(){if(this.ctx){this.ctx.resume();return}const t=this.ctx=new AudioContext;this.muffle=t.createBiquadFilter(),this.muffle.type="lowpass",this.muffle.frequency.value=18e3;const e=t.createDynamicsCompressor();e.threshold.value=-16,this.master=t.createGain(),this.master.gain.value=this.volume,this.master.connect(this.muffle).connect(e).connect(t.destination),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate),this.brown=t.createBuffer(1,t.sampleRate*5,t.sampleRate);const i=this.noise.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;const s=this.brown.getChannelData(0);let r=0;for(let a=0;a<s.length;a++)r=(r+.02*(Math.random()*2-1))/1.02,s[a]=r*3.4;this.firePan=t.createStereoPanner(),this.firePan.connect(this.master);const o=(a,c,l,h,u=this.master)=>{const f=t.createBufferSource();f.buffer=a,f.loop=!0;const d=t.createBiquadFilter();d.type=c,d.frequency.value=l,d.Q.value=h;const g=t.createGain();return g.gain.value=0,f.connect(d).connect(g).connect(u),f.start(0,Math.random()*2),{gain:g,filter:d}};this.loops={surf:o(this.brown,"lowpass",520,.4),wash:o(this.noise,"bandpass",1500,.5),wind:o(this.brown,"bandpass",420,.9),whistle:o(this.noise,"bandpass",900,9),rain:o(this.noise,"highpass",2600,.3),harbour:o(this.brown,"bandpass",330,2.5),deck:o(this.brown,"bandpass",240,.8),fire:o(this.noise,"bandpass",2100,.6,this.firePan),roar:o(this.brown,"lowpass",300,.5,this.firePan)}}quiet(){if(!this.ctx)return;const t=this.ctx.currentTime;this.loops.fire.gain.gain.setTargetAtTime(0,t,.2),this.loops.roar.gain.gain.setTargetAtTime(0,t,.2)}setVolume(t){this.volume=t,this.ctx&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}setListener(t){this.listener=t}place(t,e,i){const s=this.ctx,r=t-this.listener.x,o=e-this.listener.z,a=Math.hypot(r,o),c=1/(1+a/i);if(c<.04)return null;const l=s.createStereoPanner();l.pan.value=Math.max(-.9,Math.min(.9,(-r*this.listener.fz+o*this.listener.fx)/(a+20)));const h=s.createBiquadFilter();return h.type="lowpass",h.frequency.value=Math.max(500,16e3/(1+a/90)),h.connect(l).connect(this.master),{out:h,level:c,delay:Math.min(3,a/343)}}burst(t,e,i,s,r,o,a,c,l,h=.7){const u=this.ctx;if(this.voices>90)return;this.voices++;const f=u.createBufferSource();f.buffer=i,f.loop=!0;const d=u.createBiquadFilter();d.type=s,d.Q.value=h,d.frequency.setValueAtTime(r,e),d.frequency.exponentialRampToValueAtTime(Math.max(30,o),e+l);const g=u.createGain();g.gain.setValueAtTime(1e-4,e),g.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),e+c),g.gain.exponentialRampToValueAtTime(1e-4,e+l),f.connect(d).connect(g).connect(t),f.onended=()=>this.voices--,f.start(e,Math.random()*2),f.stop(e+l+.05)}tone(t,e,i,s,r,o,a,c,l){const h=this.ctx;if(this.voices>90)return;this.voices++;const u=h.createOscillator();u.type=i,u.frequency.setValueAtTime(s,e),u.frequency.exponentialRampToValueAtTime(Math.max(20,r),e+c);const f=h.createGain();if(f.gain.setValueAtTime(1e-4,e),f.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),e+a),f.gain.exponentialRampToValueAtTime(1e-4,e+c),l){const d=h.createBiquadFilter();d.type="bandpass",d.frequency.value=l,d.Q.value=3,u.connect(d).connect(f).connect(t)}else u.connect(f).connect(t);u.onended=()=>this.voices--,u.start(e),u.stop(e+c+.05)}cannon(t,e){if(!this.ctx)return;const i=this.place(t,e,90);if(!i)return;const s=this.ctx.currentTime+i.delay,r=.9+Math.random()*.25;this.burst(i.out,s,this.noise,"lowpass",5e3*r,300,i.level*.9,.004,.22),this.burst(i.out,s,this.brown,"lowpass",700*r,60,i.level*1.5,.008,1.7),this.tone(i.out,s,"sine",95*r,28,i.level*1.1,.005,.55),s-this.lastEcho>.5&&this.voices<50&&(this.lastEcho=s,this.burst(i.out,s+.32+Math.random()*.12,this.brown,"lowpass",420,70,i.level*.7,.2,2.6)),i.level>.45&&this.voices<45&&this.burst(i.out,s+.05,this.brown,"bandpass",150,90,i.level*.35,.03,.5,2)}rip(t,e){if(!this.ctx)return;const i=this.place(t,e,60);if(!i)return;const s=this.ctx.currentTime+i.delay;this.burst(i.out,s,this.noise,"bandpass",3800,1100,i.level*.4,.004,.32,1.2),this.burst(i.out,s+.02,this.brown,"lowpass",800,180,i.level*.35,.01,.2)}mastFall(t,e){if(!this.ctx)return;const i=this.place(t,e,110);if(!i)return;const s=this.ctx.currentTime+i.delay;this.burst(i.out,s,this.noise,"bandpass",1700,500,i.level*1.1,.002,.12,3),this.tone(i.out,s,"triangle",240,70,i.level*.6,.003,.25);for(let o=0;o<14;o++){const a=s+.15+Math.pow(Math.random(),.7)*1.9;this.burst(i.out,a,this.noise,"bandpass",700+Math.random()*2400,500,i.level*.4,.002,.04+Math.random()*.06,6)}const r=85+Math.random()*30;this.tone(i.out,s+.2,"sawtooth",r*1.5,r*.6,i.level*.25,.3,1.9,420),this.burst(i.out,s+2.2,this.brown,"lowpass",600,60,i.level*1.3,.02,1.4),this.burst(i.out,s+2.25,this.noise,"bandpass",900,2400,i.level*.45,.06,1.3,.6)}sinking(t,e){if(!this.ctx)return;const i=this.place(t,e,150);if(!i)return;const s=this.ctx.currentTime+i.delay;for(let r=0;r<5;r++){const o=48+Math.random()*55,a=s+.6+r*1.7+Math.random()*.8;this.tone(i.out,a,"sawtooth",o*(.9+Math.random()*.5),o*(.6+Math.random()*.5),i.level*.3,.5,1.6+Math.random()*1.2,260+Math.random()*260)}for(let r=0;r<26&&this.voices<60;r++){const o=s+1+Math.random()*9,a=180+Math.random()*500;this.tone(i.out,o,"sine",a,a*1.9,i.level*.09,.01,.07+Math.random()*.08)}this.burst(i.out,s+1,this.noise,"bandpass",500,1500,i.level*.3,2.5,9,.5)}impact(t,e,i){if(!this.ctx)return;const s=this.place(t,e,70);if(!s)return;const r=this.ctx.currentTime+s.delay;this.tone(s.out,r,"triangle",190,55,s.level*.55*i,.003,.3),this.burst(s.out,r,this.noise,"bandpass",2400,500,s.level*.7*i,.003,.35,1.4);for(let o=0;o<5;o++)this.burst(s.out,r+Math.random()*.28,this.noise,"bandpass",900+Math.random()*2600,700,s.level*.35*i,.002,.05,7)}splash(t,e){if(!this.ctx)return;const i=this.place(t,e,55);if(!i)return;const s=this.ctx.currentTime+i.delay;this.burst(i.out,s,this.noise,"bandpass",700,2600,i.level*.4,.05,1.1,.6),this.burst(i.out,s,this.brown,"lowpass",500,120,i.level*.5,.01,.4)}explosion(t,e){if(!this.ctx)return;const i=this.place(t,e,220);if(!i)return;const s=this.ctx.currentTime+i.delay;this.burst(i.out,s,this.noise,"lowpass",7e3,200,i.level,.004,.7),this.burst(i.out,s,this.brown,"lowpass",900,35,i.level*1.8,.01,3.2),this.tone(i.out,s,"sine",70,22,i.level*1.2,.008,1.3);for(let r=0;r<9;r++){const o=s+.9+Math.random()*2.2;this.burst(i.out,o,this.noise,"bandpass",600+Math.random()*500,2200,i.level*.14,.03,.5,.7),r%3===0&&this.tone(i.out,o,"triangle",150+Math.random()*90,60,i.level*.16,.003,.18)}}thunder(t,e){if(!this.ctx)return;const i=this.place(t,e,900);if(!i)return;const s=this.ctx.currentTime+i.delay;this.burst(i.out,s,this.noise,"bandpass",3e3,300,i.level*.7,.01,.6,.5);for(let r=0;r<4;r++)this.burst(i.out,s+r*.45+Math.random()*.3,this.brown,"lowpass",360,45,i.level*(1.4-r*.22),.09,2.4)}shout(t=.25,e=700){if(!this.ctx)return;const i=this.ctx.currentTime;for(let s=0;s<4;s++){const r=105+Math.random()*70;this.tone(this.master,i+Math.random()*.09,"sawtooth",r*1.15,r*.82,t*.5,.05,.45+Math.random()*.15,e+Math.random()*180)}}coin(){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[e,i]of[1760,2350,2790].entries())this.tone(this.master,t+e*.07,"sine",i,i*.995,.12,.004,.5)}click(){this.ctx&&this.burst(this.master,this.ctx.currentTime,this.noise,"bandpass",1900,900,.14,.002,.06,5)}update(t,e){const i=this.ctx;if(!i||i.state!=="running")return;const s=i.currentTime,r=(h,u,f)=>{h.gain.gain.setTargetAtTime(u,s,.3),f&&h.filter.frequency.setTargetAtTime(f,s,.4)};this.muffle.frequency.setTargetAtTime(t.muffled?450:18e3,s,.1),this.next.swell+=e;const o=.75+.25*Math.sin(this.next.swell*.7)*Math.sin(this.next.swell*.23+1),a=Math.min(1,t.wind/22);r(this.loops.surf,(.14+t.sea*.09+t.coast*.08)*o,420+t.sea*160),r(this.loops.wash,Math.min(.16,t.speed*.011)+t.coast*.03*o),this.next.gust-=e,this.next.gust<=0&&(this.next.gust=5+Math.random()*11,this.gust=.5+Math.random()*.5),this.gust=Math.max(0,this.gust-e*.22);const c=Math.min(1.25,a*(1+Math.sin(Math.min(1,this.gust)*Math.PI)*.45));r(this.loops.wind,.05+c*c*.55,260+c*420+Math.sin(this.next.swell*1.3)*90),r(this.loops.whistle,Math.max(0,c-.55)*.07,800+c*160+Math.sin(this.next.swell*.9)*240),r(this.loops.rain,t.rain*.16),r(this.loops.deck,t.rain*.11,200+t.rain*90);const l=.75+.25*Math.sin(this.next.swell*13.7)*Math.sin(this.next.swell*5.1);if(r(this.loops.fire,t.fire*.05*l,1700+t.fire*900),r(this.loops.roar,t.fire*t.fire*.3*l,220+t.fire*160),this.firePan.pan.setTargetAtTime(Math.max(-.8,Math.min(.8,t.firePan)),s,.2),t.fire>.03&&(this.next.crackle-=e,this.next.crackle<=0)){this.next.crackle=(.02+Math.random()*.16)/(.4+t.fire);const h=1200+Math.random()*4200;this.burst(this.firePan,s,this.noise,"bandpass",h,h*.6,t.fire*(.05+Math.random()*.16),.001,.012+Math.random()*.03,4),Math.random()<.06&&this.tone(this.firePan,s,"triangle",300+Math.random()*200,90,t.fire*.2,.002,.12)}if(t.rain>.05&&!t.muffled&&(this.next.drip-=e,this.next.drip<=0)){this.next.drip=(.03+Math.random()*.1)/t.rain;const h=1500+Math.random()*3500;this.burst(this.master,s,this.noise,"bandpass",h,h*.8,t.rain*(.01+Math.random()*.025),.001,.02,9)}if(this.next.slam-=e,t.plunge>.35&&this.next.slam<=0&&(this.next.slam=1.6+Math.random()*1.2,this.burst(this.master,s,this.brown,"lowpass",300,50,t.plunge*.5,.03,.7),this.burst(this.master,s+.08,this.noise,"bandpass",900,3200,t.plunge*.16,.12,1.5,.5)),this.next.rope-=e,this.next.rope<=0){this.next.rope=1.5+Math.random()*5/(.4+t.strain*2+a);const h=300+Math.random()*260;this.tone(this.master,s,"sawtooth",h,h*(1.05+Math.random()*.2),.008+t.strain*.02,.06,.2+Math.random()*.25,1300+Math.random()*900),Math.random()<.5&&this.burst(this.master,s+.1+Math.random()*.3,this.noise,"bandpass",520+Math.random()*300,400,.02+t.strain*.04,.002,.03,8)}if(r(this.loops.harbour,t.harbour*.12*(.7+.3*Math.sin(this.next.swell*5.3)*Math.sin(this.next.swell*2.1))),this.next.creak-=e,this.next.creak<=0){this.next.creak=1.2+Math.random()*4/(.5+t.strain*3);const h=70+Math.random()*120;this.tone(this.master,s,"sawtooth",h,h*(.7+Math.random()*.6),.03+t.strain*.05,.12,.35+Math.random()*.6,500+Math.random()*700),Math.random()<.3&&this.tone(this.master,s+.2,"triangle",640,910,.012,.1,.3,900)}if(this.next.flap-=e,t.luff>.3&&this.next.flap<=0&&(this.next.flap=.12+Math.random()*.3,this.burst(this.master,s,this.brown,"lowpass",900,200,.18*t.luff,.01,.14)),this.next.gull-=e,this.next.gull<=0&&(this.next.gull=2+Math.random()*7,t.coast>.15&&t.night<.5&&t.rain<.4)){const h=1300+Math.random()*500;for(let u=0;u<1+Math.floor(Math.random()*3);u++)this.tone(this.master,s+u*.28,"sawtooth",h*1.25,h*.8,.02*t.coast,.04,.24,h*1.4)}if(this.next.bell-=e,this.next.bell<=0&&(this.next.bell=9+Math.random()*14,t.harbour>.3))for(const[h,u]of[[1,.09],[2.76,.04],[5.4,.015]])this.tone(this.master,s,"sine",520*h,519*h,u*t.harbour,.005,2.6);this.next.chant-=e,this.next.chant<=0&&(this.next.chant=14+Math.random()*18,t.speed>2&&this.shout(.07,520))}}function Qs(n,t,e){const i=$t[t.cls];let s=e;const r=Pe(s-n.weather.windHeading);if(Math.abs(r)>2.15){const c=Pe(t.heading-n.weather.windHeading)>=0?1:-1;s=Pe(n.weather.windHeading+2.1*c)}const o=i.length*2+Math.max(0,Qu(t))*9,a=c=>{for(const l of[.35,.7,1])if(Pn(t.x+Math.sin(c)*o*l,t.z+Math.cos(c)*o*l)>-i.draft-2)return!0;return!1};if(a(s)){for(const c of[.5,-.5,1,-1,1.6,-1.6,2.4,-2.4])if(!a(s+c)){s+=c;break}}t.controls.helm=lt(-Pe(s-t.heading)*1.8,-1,1)}function L_(n,t,e,i){return i<90&&e.crew>12?"grape":e.sails>.55&&Math.hypot(e.vx,e.vz)>7&&i<260?"chain":(t.cls==="warship"||t.cls==="galleon")&&n.rng.chance(.25)?"shell":"round"}function I_(n,t,e){if(t===n.player||t.sinking>0)return;if(t.boarding!==null||t.captured){t.controls.sail=0,t.controls.helm=0;return}const i=$t[t.cls],s=n.player,r=se(t.x,t.z,s.x,s.z),o=t.ai;if(t.faction==="choir"&&r<620&&(o.hostile=!0),t.faction==="crown"&&n.profile.reputation.crown<-10&&r<620&&(o.hostile=!0),o.think-=e,o.think<=0){o.think=n.rng.range(1.5,3);const c=t.hp<t.maxHp*.3||t.crew<i.crew*.25||t.water>.55;o.hostile&&s.sinking===0?c||t.cls==="merchant"?o.mode="flee":t.crew>s.crew*1.6&&s.hp<s.maxHp*.45&&r<260?o.mode="board":o.mode="engage":o.mode=t.cls==="merchant"?"trade":"patrol",(o.mode==="patrol"||o.mode==="trade")&&se(t.x,t.z,o.goalX,o.goalZ)<90&&(o.goalX=t.x+n.rng.range(-800,800),o.goalZ=t.z+n.rng.range(-800,800))}const a=Math.atan2(s.x-t.x,s.z-t.z);if(t.controls.sail=2,o.mode==="flee"){const c=Pe(a+Math.PI);Qs(n,t,Pe(c+Pe(n.weather.windHeading-c)*.4)),t.controls.sail=3}else if(o.mode==="board")Qs(n,t,Math.atan2(s.x+s.vx*4-t.x,s.z+s.vz*4-t.z)),t.controls.sail=r>90?3:1;else if(o.mode==="engage"){const l=t.hp/t.maxHp>.6?150:250;if(r>l*2.2){const h=l*.9;Qs(n,t,Math.atan2(s.x+Math.sin(s.heading+o.flank)*h-t.x,s.z+Math.cos(s.heading+o.flank)*h-t.z)),t.controls.sail=3}else{const h=lt((r-l)/l,-.7,.9);let u=Math.sign(Pe(t.heading-a))||1;const f=u>0?"starboard":"port",d=u>0?"port":"starboard";t.reload[f]>4&&t.reload[d]<=0&&r>110&&(u=-u),Qs(n,t,Pe(a+u*(Math.PI/2-h)))}}else Qs(n,t,Math.atan2(o.goalX-t.x,o.goalZ-t.z)),t.controls.sail=o.mode==="trade"?2:1;if(o.hostile&&s.sinking===0&&s.boarding===null){const c=As(t,s.x,s.z);if(c.off<tc*.8&&t.reload[c.side]<=0){const l=L_(n,t,s,r);if(r<(l==="grape"?140:l==="chain"?260:340)){const u=r/(Fs[l].speed*.85),f=r*(t.cls==="sloop"?.05:.032),d=s.y+(l==="chain"?$t[s.cls].masts[0].height*.5:$t[s.cls].free*.5);rf(n,t,l,s.x+s.vx*u+n.rng.range(-f,f),d,s.z+s.vz*u+n.rng.range(-f,f)),t.reload[c.side]*=1.25}}}}const Il={clear:{windSpeed:9,sea:.75,cloud:.22,fog:.05,rain:0,lightning:0},cloudy:{windSpeed:11,sea:1,cloud:.62,fog:.12,rain:0,lightning:0},fog:{windSpeed:5,sea:.45,cloud:.55,fog:1,rain:0,lightning:0},rain:{windSpeed:12,sea:1.25,cloud:.86,fog:.35,rain:.65,lightning:0},storm:{windSpeed:18,sea:2.3,cloud:.97,fog:.42,rain:.9,lightning:.25},thunder:{windSpeed:21,sea:2.8,cloud:1,fog:.45,rain:1,lightning:1}},U_=1200;function Ef(n,t){let e=1,i=1/0;for(const s of nn){const r=Math.hypot(n-s.x,t-s.z);r<i&&(i=r,e=s.danger)}return e}function Tf(n){const t=Ef(n.player.x,n.player.z),e=["clear","clear","clear","cloudy","cloudy","fog","rain"],i=["clear","cloudy","fog","rain","rain","storm","thunder"];return n.rng.pick(t>=2?i:e)}function z_(n,t){Object.assign(n.weather,Il[t],{id:t}),n.forecast=t,n.waves=Ql(n.weather.sea),n.waveSea=n.weather.sea}function Af(n,t){n.forecastIn-=t,n.forecastIn<=0&&(n.forecast=Tf(n),n.forecastIn=n.rng.range(110,220));const e=n.weather,i=Il[n.forecast],s=lt(t/22,0,1);e.windSpeed+=(i.windSpeed-e.windSpeed)*s,e.sea+=(i.sea-e.sea)*s*.6,e.cloud+=(i.cloud-e.cloud)*s,e.fog+=(i.fog-e.fog)*s,e.rain+=(i.rain-e.rain)*s,e.lightning+=(i.lightning-e.lightning)*s,Math.abs(e.sea-Il[e.id].sea)>Math.abs(e.sea-i.sea)&&(e.id=n.forecast);const r=bl+Math.sin(n.time/140)*.7+Math.sin(n.time/53)*.2;if(e.windHeading=Pe(e.windHeading+Pe(r-e.windHeading)*lt(t*.2,0,1)),Math.abs(e.sea-n.waveSea)>.008&&(n.waves=Ql(e.sea),n.waveSea=e.sea),n.hour=(n.hour+t*24/U_)%24,e.lightning>.1&&(n.strikeIn-=t*e.lightning,n.strikeIn<=0)){n.strikeIn=n.rng.range(3,11);const o=n.rng.range(0,Math.PI*2),a=n.rng.range(200,1400);n.events.push({kind:"thunder",x:n.player.x+Math.cos(o)*a,y:260,z:n.player.z+Math.sin(o)*a,size:a,ship:0})}}const On=1/60,fo="Sovereign’s Grief",N_={player:["Saltcrown"],choir:["Drowned Hymn","Widow’s Tithe","Black Antiphon","Gull’s Debt","Red Vesper","The Low Note"],crown:["Resolute","Steadfast","Vigil","Magistrate","Iron Decree"],ledger:["Fair Margin","Patient Sum","Amber Weight","Good Account","Tally"]};function rc(n,t,e,i,s,r,o){const a=$t[t],c={id:n.nextId++,cls:t,faction:e,name:o??n.rng.pick(N_[e]),x:i,z:s,heading:r,vx:0,vz:0,yawRate:0,rudder:0,y:0,vy:0,pitch:0,pitchRate:0,roll:0,rollRate:0,yard:0,trimEfficiency:1,sailSet:2,controls:{helm:0,sail:2,anchor:!1,trim:null},hp:a.hull,maxHp:a.hull,sails:1,masts:a.masts.map(()=>1),rudderHp:1,gunsLost:0,crew:a.crew,maxCrew:a.crew,water:0,leaks:0,fires:[],reload:{port:2,starboard:2},recoil:{port:9,starboard:9},sinking:0,sunk:!1,captured:!1,byPlayer:!1,boarding:null,aground:!1,ai:{mode:"patrol",hostile:!1,goalX:i,goalZ:s,flank:n.rng.range(-2,2),think:0,fleet:0}};return n.ships.push(c),c}function F_(n,t){const i={rng:new Ge(t),time:0,hour:16.4,weather:{id:"clear",windHeading:.7,windSpeed:9,sea:.75,cloud:.3,fog:.05,rain:0,lightning:0},forecast:"clear",forecastIn:150,waves:Ql(.75),waveSea:.75,ships:[],player:null,profile:n,balls:[],pending:[],forts:[],loot:[],events:[],boarding:null,digging:null,nextId:1,spawnIn:6,strikeIn:5,over:null};z_(i,"clear");const s=wi[0];i.player=rc(i,n.ship,"player",s.x+60,s.z+20,1.5,"Saltcrown");const r=i.player;r.maxHp=Uo(n,n.ship),r.hp=Math.max(r.maxHp*.25,r.maxHp*n.hp),r.crew=n.crew,r.controls.sail=0,r.sailSet=0,r.y=ke(i.waves,r.x,r.z,0);for(const o of Zu){const a=Ku(o),c=n.silenced.includes(o.id)?0:o.hp;i.forts.push({id:o.id,...a,guns:o.guns,hp:c,maxHp:o.hp,reload:4})}return i}function k_(n,t,e){for(let i=0;i<12;i++){const s=n.rng.range(0,Math.PI*2),r=n.rng.range(t,e),o=n.player.x+Math.cos(s)*r,a=n.player.z+Math.sin(s)*r;if(Math.hypot(o,a)<cr&&Pn(o,a)<-20)return{x:o,z:a}}return null}function O_(n){const t=Ef(n.player.x,n.player.z),e=k_(n,560,900);if(!e)return;const i=n.rng.next();let s,r;if(i<.3)s="ledger",r=t>=2?["merchant","brigantine"]:["merchant"];else if(i<.42&&t>=1)s="crown",r=t>=3?["frigate","frigate"]:["brigantine"];else{s="choir";const c=[[["sloop"]],[["sloop"],["brigantine"],["sloop","sloop"]],[["brigantine"],["frigate"],["brigantine","sloop"]],[["frigate","sloop"],["galleon"],["frigate","brigantine","brigantine"]]];r=n.rng.pick(c[t])}const o=n.rng.range(0,Math.PI*2),a=n.nextId;r.forEach((c,l)=>{const h=rc(n,c,s,e.x+l*75,e.z+l*40,o);h.ai.fleet=a,h.ai.flank=l===0?1.4:l===1?-1.4:3,h.ai.goalX=e.x+n.rng.range(-600,600),h.ai.goalZ=e.z+n.rng.range(-600,600),h.y=ke(n.waves,h.x,h.z,n.time)})}function B_(n){const t=n.profile.quest.step,e=n.player,i=o=>se(e.x,e.z,En(o).x,En(o).z)<1100,s=o=>n.ships.some(a=>a.name===o),r=(o,a,c,l,h)=>{const u=So(En(c),l,160);if(se(u.x,u.z,e.x,e.z)<250)return;const f=rc(n,o,a,u.x,u.z,l+Math.PI/2,h);f.ai.goalX=u.x,f.ai.goalZ=u.z};if(t===0&&i("mangrove")&&!s("Little Psalm")){r("sloop","choir","mangrove",-1.2,"Little Psalm");const o=n.ships[n.ships.length-1];o.name==="Little Psalm"&&(o.hp=o.maxHp=260,o.crew=18,o.gunsLost=4)}if(t===5&&i("crownwatch")&&!s(fo)){r("warship","crown","crownwatch",2.6,fo),r("frigate","crown","crownwatch",3.3,"Iron Decree");for(const o of n.ships)(o.name===fo||o.name==="Iron Decree")&&(o.ai.hostile=!0)}}function H_(n,t){const e=n.player;for(const i of n.forts){if(i.hp<=0)continue;i.reload-=t;const s=se(e.x,e.z,i.x,i.z);if(i.reload>0||s>390||s<30||e.sinking>0)continue;i.reload=n.rng.range(8,11);const r=Fs.round,o=s/(r.speed*.85);for(let a=0;a<i.guns;a++){const c=e.x+e.vx*o+n.rng.range(-s,s)*.055,l=e.z+e.vz*o+n.rng.range(-s,s)*.055,h=Math.atan2(c-i.x,l-i.z),u=Math.hypot(c-i.x,l-i.z),f=Math.atan2(2-(i.y+9),u)+9.81*u/(2*(r.speed*.86)**2);n.balls.push({id:n.nextId++,ammo:"round",owner:-1,faction:"crown",x:i.x+(a-i.guns/2)*2.5,y:i.y+9,z:i.z,vx:Math.sin(h)*Math.cos(f)*r.speed,vy:Math.sin(f)*r.speed,vz:Math.cos(h)*Math.cos(f)*r.speed,life:12,damage:22,hitSails:[]}),n.events.push({kind:"fire",x:i.x+(a-i.guns/2)*2.5,y:i.y+9,z:i.z,size:h,ship:0})}}}function V_(n,t){const e=$t[t.cls].hull*(t.faction==="ledger"?.8:.45);n.loot.push({id:n.nextId++,x:t.x+n.rng.range(-18,18),z:t.z+n.rng.range(-18,18),gold:Math.round(e*n.rng.range(.7,1.3)),timber:n.rng.int(3,14),round:n.rng.int(8,30),life:180})}function Cf(n,t){const e=n.profile;if(e.sunk+=1,e.xp+=Math.round($t[t.cls].hull*.35),n_(e,t.faction),t.faction==="choir"){ki(n,"firstBlood");const i=En("blackreef");se(t.x,t.z,i.x,i.z)<1400&&ki(n,"blackreef")}t.name===fo&&(ki(n,"sovereign"),n.over="won"),t.faction!=="ledger"&&n.rng.chance(.4)&&oc(n)}function oc(n){if(n.profile.maps.length>=3)return;const t=nn.filter(s=>s.kind!=="haven"&&s.kind!=="port"&&s.kind!=="fort"),e=n.rng.pick(t),i=So(e,n.rng.range(0,Math.PI*2),14);n.profile.maps.push({islandId:e.id,x:i.x,z:i.z,gold:250+e.danger*250+n.rng.int(0,200)}),n.events.push({kind:"message",x:0,y:0,z:0,size:1,ship:0,key:"msg.newMap",params:{place:e.id}})}const sr=(n,t,e)=>{n.events.push({kind:"message",x:0,y:0,z:0,size:1,ship:0,key:t,params:e})};function G_(n){const t=nc(n);return!t||n.boarding||n.player.sinking>0?!1:(n.boarding={target:t.id,ours:n.player.crew,theirs:t.crew,timer:2,order:"charge"},t.boarding=n.player.id,t.byPlayer=!0,n.player.boarding=t.id,n.events.push({kind:"boardStart",x:t.x,y:t.y,z:t.z,size:1,ship:t.id}),!0)}function W_(n,t,e){const i=n.player,s=n.ships.find(u=>u.id===t.target);if(!s||s.sinking>0||i.sinking>0){Aa(n,s);return}for(const u of[i,s])u.vx*=.95,u.vz*=.95;if(t.timer-=e,t.timer>0)return;t.timer=1.6;const r=.6+n.profile.morale/150,o={charge:1.45,volley:1.1,hold:.6}[t.order];let a={charge:1.25,volley:.8,hold:.45}[t.order],c=o;t.order==="volley"&&(n.profile.ammo.grape>=2?n.profile.ammo.grape-=2:(c=.7,a=1));const l=Math.min(s.crew,Math.max(1,Math.round(i.crew*.075*c*r*n.rng.range(.6,1.4)))),h=Math.min(i.crew,Math.round(s.crew*.065*a*n.rng.range(.6,1.4)));if(s.crew-=l,uo(n,i,h),t.ours=i.crew,t.theirs=s.crew,s.crew<=$t[s.cls].crew*.18){s.captured=!0,s.ai.hostile=!1;const u=Math.round($t[s.cls].hull*.8);n.profile.gold+=u,n.profile.timber+=10,n.profile.ammo.round+=25,n.profile.morale=lt(n.profile.morale+12,0,100),sr(n,"msg.captured",{name:s.name,gold:u}),Cf(n,s),s.sinking=On,Aa(n,s)}else i.crew<=3&&(n.over="sunk",Aa(n,s))}function Aa(n,t){n.boarding=null,n.player.boarding=null,t&&(t.boarding=null),n.events.push({kind:"boardEnd",x:0,y:0,z:0,size:1,ship:t?.id??0})}function ac(n){return n.profile.maps.findIndex(t=>se(t.x,t.z,n.player.x,n.player.z)<70)}function X_(n){const t=n.profile.maps[ac(n)];return!t||n.digging||Math.hypot(n.player.vx,n.player.vz)>3?!1:(n.player.controls.anchor=!0,n.digging={map:t,progress:0},n.events.push({kind:"dig",x:t.x,y:0,z:t.z,size:1,ship:0}),!0)}function Rf(n){const t=n.player;return Math.hypot(t.vx,t.vz)>4.5||t.sinking>0||n.ships.some(e=>e!==t&&e.ai.hostile&&e.sinking===0&&se(e.x,e.z,t.x,t.z)<420)?null:wi.find(e=>se(e.x,e.z,t.x,t.z)<Kx)?.islandId??null}function q_(n){const t=n.player;return n.profile.timber<5||t.sinking>0||t.hp>=t.maxHp&&t.leaks===0&&t.sails>=1&&t.rudderHp>=1?!1:(n.profile.timber-=5,t.hp=Math.min(t.maxHp*.75>t.hp?t.maxHp*.75:t.hp,t.hp+t.maxHp*.08),t.leaks=Math.max(0,t.leaks-2),t.sails=Math.min(1,t.sails+.1),t.rudderHp=Math.min(1,t.rudderHp+.25),t.fires=t.fires.slice(1),!0)}function Y_(n){Pf(n.profile),ic(n.player)}function Pf(n){return n.gold=Math.floor(n.gold*.6),n.crew=Math.max(n.crew,Math.ceil($t[n.ship].crew*.5)),n.morale=55,n.ammo.round=Math.max(n.ammo.round,80),n.hp=1,n}function $_(n){n.time+=On,Af(n,On);for(const t of n.ships)tf(n,t,0,0,On)}function j_(n){const t=On;n.time+=t;const e=n.hour;if(Af(n,t),n.hour<e){n.profile.day+=1;const r=Math.ceil(n.profile.crew/12);n.profile.morale=lt(n.profile.morale+(n.profile.rum>=r?6:-14),0,100),n.profile.rum=Math.max(0,n.profile.rum-r)}n.forecastIn<=On&&(n.forecast=Tf(n));const i=n.player;n.spawnIn-=t,n.spawnIn<=0&&(n.spawnIn=n.rng.range(24,44),!wi.some(o=>se(o.x,o.z,i.x,i.z)<420)&&n.ships.length<6&&O_(n),B_(n));for(const r of n.ships){I_(n,r,t),ix(n,r,t);const o=r.sinking;cx(n,r,t),o===0&&r.sinking>0&&r!==i&&r.byPlayer&&(V_(n,r),Cf(n,r))}hx(n),H_(n,t),ox(n,t),lx(n,t),n.boarding&&W_(n,n.boarding,t);for(const r of n.forts)if(r.hp<=0&&!n.profile.silenced.includes(r.id)){n.profile.silenced.push(r.id);const o=Math.round(r.maxHp);n.profile.gold+=o,n.profile.xp+=o,sr(n,"msg.fortSilenced",{gold:o}),r.id==="fort-bastion"&&ki(n,"bastion")}n.profile.silenced.includes("fort-bastion")&&ki(n,"bastion");for(const r of n.loot)r.life-=t,se(r.x,r.z,i.x,i.z)<$t[i.cls].length*.5+12&&(r.life=0,n.profile.gold+=r.gold,n.profile.timber+=r.timber,n.profile.ammo.round+=r.round,n.events.push({kind:"loot",x:r.x,y:0,z:r.z,size:1,ship:0}),sr(n,"msg.loot",{gold:r.gold,timber:r.timber,shot:r.round}));if(n.loot=n.loot.filter(r=>r.life>0),n.digging){const r=n.digging;Math.hypot(i.vx,i.vz)>4||se(r.map.x,r.map.z,i.x,i.z)>110?n.digging=null:(r.progress+=t/9,r.progress>=1&&(n.profile.gold+=r.map.gold,n.profile.xp+=r.map.gold/2,n.profile.maps=n.profile.maps.filter(o=>o!==r.map),n.events.push({kind:"loot",x:r.map.x,y:0,z:r.map.z,size:2,ship:0}),sr(n,"msg.treasure",{gold:r.map.gold}),n.digging=null,ki(n,"treasure")))}n.profile.quest.step===2&&n.profile.maps.length===0&&oc(n);for(const r of nn)!n.profile.discovered.includes(r.id)&&se(i.x,i.z,r.x,r.z)<r.r+380&&(n.profile.discovered.push(r.id),n.profile.xp+=40,sr(n,"msg.discovered",{place:r.id}));se(i.x,i.z,En("ambergate").x,En("ambergate").z)<480&&ki(n,"ledger");const s=Math.hypot(i.x,i.z);s>cr&&(i.x*=cr/s,i.z*=cr/s),n.ships=n.ships.filter(r=>r===i||!r.sunk&&se(r.x,r.z,i.x,i.z)<1900),n.profile.crew=i.crew,n.profile.hp=i.hp/i.maxHp,i.sinking>6&&!n.over&&(n.over="sunk")}function Z_(n,t,e,i,s){return rf(n,n.player,t,e,i,s)}function Qh(n){const t=n.events;return n.events=[],t}const Df="saltcrown:save:v1",Lf="saltcrown:settings:v1";function If(n){try{const t=localStorage.getItem(n);return t?JSON.parse(t):null}catch{return null}}function Uf(n,t){try{localStorage.setItem(n,JSON.stringify(t))}catch{}}function K_(){const n=document.createElement("canvas").getContext("webgl2"),t=n?.getExtension("WEBGL_debug_renderer_info"),e=n&&t?String(n.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return n?.getExtension("WEBGL_lose_context")?.loseContext(),/nvidia|geforce|rtx|radeon rx|apple m\d/i.test(e)}function J_(){return{quality:matchMedia("(pointer: coarse)").matches?"low":K_()?"high":"medium",volume:.8,sensitivity:1,shake:!matchMedia("(prefers-reduced-motion: reduce)").matches,stats:!1}}const Oi=(n,t)=>typeof n=="number"&&Number.isFinite(n)?n:t;function tr(n,t){const e=t&&typeof t=="object"?t:{};return Object.fromEntries(Object.entries(n).map(([i,s])=>[i,typeof s=="number"?Oi(e[i],s):s]))}const tu=(n,t)=>Array.isArray(n)?n.filter(e=>typeof e=="string"):t;function Q_(){const n=J_(),t=If(Lf)??{};return{quality:t.quality&&Object.hasOwn(bf,t.quality)?t.quality:n.quality,volume:Oi(t.volume,n.volume),sensitivity:Oi(t.sensitivity,n.sensitivity),shake:typeof t.shake=="boolean"?t.shake:n.shake,stats:typeof t.stats=="boolean"?t.stats:n.stats}}const eu=n=>Uf(Lf,n);function Ca(){const n=If(Df);if(!n?.profile||typeof n.profile!="object")return null;const t=pf(),e=n.profile,i=a=>typeof a=="string"&&Object.hasOwn($t,a),s=Array.isArray(e.owned)?e.owned.filter(i):t.owned,r=i(e.ship)?e.ship:t.ship,o=a=>!!a&&typeof a.islandId=="string"&&nn.some(c=>c.id===a.islandId)&&[a.x,a.z,a.gold].every(Number.isFinite);return{x:Oi(n.x,60),z:Oi(n.z,0),heading:Oi(n.heading,1.5),hour:Oi(n.hour,16),profile:{...tr(t,e),ship:r,owned:s.includes(r)?s:[...s,r],upgrades:tr(t.upgrades,e.upgrades),ammo:tr(t.ammo,e.ammo),reputation:tr(t.reputation,e.reputation),quest:tr(t.quest,e.quest),maps:Array.isArray(e.maps)?e.maps.filter(o):t.maps,discovered:tu(e.discovered,t.discovered),silenced:tu(e.silenced,t.silenced)}}}const eo=n=>Uf(Df,n);function rt(n,t="",...e){const i=document.createElement(n);t&&(i.className=t);for(const s of e)s&&i.append(s);return i}function ve(n,t,e="btn",i=!1){const s=rt("button",e,n);return s.type="button",s.disabled=i,s.addEventListener("click",t),s}function Ee(n,t){n.textContent!==t&&(n.textContent=t)}const Ra=n=>((180-n*180/Math.PI)%360+360)%360;class t2{root=rt("div","hud");compass=rt("canvas","compass");windText=rt("div","wind-text");objective=rt("div","panel objective");objTitle=rt("strong");objBrief=rt("p");objDist=rt("small");purse=rt("div","panel purse");meters;alarms=rt("div","alarms");shipName=rt("strong");ammoButtons=new Map;guns;speed=rt("div","speed");sailText=rt("div");trimText=rt("div","dim");helm=rt("i");prompt=rt("div","prompt");toasts=rt("div","toasts");reticle=rt("div","reticle");rangeText=rt("span");labels=rt("div","labels");labelPool=[];stats=rt("div","stats");constructor(t){this.compass.width=720,this.compass.height=80,this.compass.setAttribute("role","img"),this.objective.append(rt("em"),this.objTitle,this.objBrief,this.objDist),this.meters=["hud.hull","hud.sails","hud.rudder","hud.crew","hud.morale","hud.water"].map(a=>{const c=rt("i"),l=rt("b"),h=rt("span");return{key:a,fill:c,value:l,label:h,row:rt("div","meter",h,rt("div","bar",c),l)}});const e=rt("div","panel condition",this.shipName,...this.meters.map(a=>a.row),this.alarms),i=rt("div","ammo-row");_i.forEach((a,c)=>{const l=rt("b"),h=rt("span"),u=ve("",()=>t(a),"ammo");u.append(rt("kbd","",String(c+1)),h,l),this.ammoButtons.set(a,{el:u,count:l,name:h}),i.append(u)});const s=()=>{const a=rt("i"),c=rt("span");return{fill:a,text:c,box:rt("div","battery",rt("div","bar",a),c)}};this.guns={port:s(),starboard:s()};const r=rt("div","gunnery",rt("div","batteries",this.guns.port.box,this.guns.starboard.box),i),o=rt("div","panel sailing",this.speed,this.sailText,this.trimText,rt("div","helm",this.helm));this.reticle.append(this.rangeText),this.root.append(rt("div","top",this.compass,this.windText),this.objective,this.purse,e,r,o,this.labels,this.reticle,this.prompt,this.toasts,this.stats)}toast(t,e=""){const i=rt("div",`toast ${e}`,t);for(this.toasts.append(i);this.toasts.children.length>4;)this.toasts.firstChild?.remove();setTimeout(()=>i.remove(),4600)}drawCompass(t){const e=this.compass.getContext("2d"),i=720;e.clearRect(0,0,i,80);const s=Ra(t.player.heading),r=4,o=l=>{const h=(l-s+540)%360-180;return Math.abs(h)>88?null:i/2+h*r};e.textAlign="center",e.strokeStyle="rgba(233,218,178,.55)",e.fillStyle="#e9dab2";for(let l=0;l<360;l+=15){const h=o(l);h!==null&&(e.beginPath(),e.moveTo(h,34),e.lineTo(h,l%45===0?48:41),e.stroke(),l%45===0&&(e.font=`${l%90===0?24:17}px Rye, Georgia, serif`,e.fillText(["N","NE","E","SE","S","SW","W","NW"][l/45],h,72)))}const a=(l,h,u)=>{const d=o(Ra(l))??((Ra(l)-s+540)%360-180<0?12:i-12);e.fillStyle=h,e.font="26px Georgia, serif",e.fillText(u,d,26)},c=Eo[t.profile.quest.step];if(c?.islandId){const l=En(c.islandId);a(Math.atan2(l.x-t.player.x,l.z-t.player.z),"#f0b449","◆")}for(const l of t.profile.maps)a(Math.atan2(l.x-t.player.x,l.z-t.player.z),"#e2604c","✕");a(t.weather.windHeading,"#9fd4e8","➤"),e.fillStyle="#fff3d0",e.fillRect(i/2-1.5,30,3,22)}update(t,e,i){const s=t.player,r=$t[s.cls];this.drawCompass(t),this.compass.setAttribute("aria-label",Q("a11y.compass"));const o=Math.round(t.weather.windSpeed*1.94);Ee(this.windText,`${Q("hud.wind")} ${Q("hud.knots",{speed:Qe(o)})} · ${Q(`weather.${t.weather.id}`)}`);const a=Eo[t.profile.quest.step],c=a?.id??"done";Ee(this.objective.firstElementChild,Q("quest.heading")),Ee(this.objTitle,Q(`quest.${c}.title`)),Ee(this.objBrief,Q(`quest.${c}.brief`));let l="";if(a?.islandId){const _=En(a.islandId);l=`${Q(`isle.${_.id}`)} · ${Q("hud.range",{range:Qe(Math.round(se(s.x,s.z,_.x,_.z)/10)*10)})}`}a&&a.goal>1&&(l+=` · ${Q("quest.count",{count:t.profile.quest.count,goal:a.goal})}`),Ee(this.objDist,l);const h=Math.floor(t.hour),u=Math.floor(t.hour%1*6)*10;Ee(this.purse,`${Q("hud.gold")} ${Qe(t.profile.gold)} · ${Q("hud.day",{day:t.profile.day})} · ${String(h).padStart(2,"0")}:${String(u).padStart(2,"0")}`),Ee(this.shipName,`${Q(`ship.${s.cls}`)} · ${s.name}`);const f=[s.hp/s.maxHp,s.sails*(s.masts.reduce((_,A)=>_+(A>0?1:0),0)/s.masts.length),s.rudderHp,s.crew/r.crew,t.profile.morale/100,s.water];this.meters.forEach((_,A)=>{const y=lt(f[A],0,1);Ee(_.label,Q(_.key)),_.fill.style.transform=`scaleX(${y.toFixed(3)})`,Ee(_.value,A===3?Qe(s.crew):`${Math.round(y*100)}%`),_.row.classList.toggle("bad",A===5?y>.3:y<.3),A===5&&(_.row.hidden=y<.01)});const d=[s.fires.length?Q("hud.fire"):"",s.leaks>0?Q("hud.leak"):"",s.aground?Q("hud.aground"):""].filter(Boolean).join(" · ");Ee(this.alarms,d);for(const[_,A]of this.ammoButtons)Ee(A.name,Q(`ammo.${_}`)),Ee(A.count,Qe(t.profile.ammo[_])),A.el.classList.toggle("on",_===e.ammo),A.el.setAttribute("aria-pressed",String(_===e.ammo)),A.el.title=Q(`ammoNote.${_}`);for(const _ of["port","starboard"]){const A=this.guns[_],y=s.reload[_];A.fill.style.transform=`scaleX(${(1-lt(y/ef(t,s),0,1)).toFixed(3)})`,Ee(A.text,`${Q(`hud.${_}`)} ×${ec(s)}${y<=0?` · ${Q("hud.ready")}`:""}`),A.box.classList.toggle("aimed",!!e.aim&&e.aim.bears&&e.aim.side===_),A.box.classList.toggle("ready",y<=0)}const g=Math.hypot(s.vx,s.vz)*1.94;Ee(this.speed,Q("hud.knots",{speed:Qe(Math.round(g*10)/10)}));const x=["hud.furled","hud.reefed","hud.battle","hud.full"][s.controls.sail];Ee(this.sailText,s.controls.anchor?Q("hud.anchored"):Q(x)),Ee(this.trimText,`${s.controls.trim===null?Q("hud.autoTrim"):Q("hud.handTrim")} · ${Q("hud.trim",{percent:Math.round(s.trimEfficiency*100)})}`),this.helm.style.insetInlineStart="auto",this.helm.style.left=`${50+s.rudder*46}%`;let m="";const p=Rf(t),M=nc(t);t.digging?m=Q("prompt.digging",{percent:Math.round(t.digging.progress*100)}):M&&!t.boarding?m=Q("prompt.board",{name:M.name}):p?m=Q("prompt.dock",{place:Q(`isle.${p}`)}):ac(t)>=0?m=Q("prompt.dig"):t.loot.some(_=>se(_.x,_.z,s.x,s.z)<180)?m=Q("prompt.loot"):e.aim&&!e.aim.bears?m=Q("hud.noBear"):!e.locked&&!e.touch&&(m=Q("hud.lockHint")),e.touch&&(m=m.replace(/^[FB] — /,"")),Ee(this.prompt,m);const v=e.aim?i.project(e.aim.x,e.aim.y,e.aim.z):null;this.reticle.hidden=!v,v&&e.aim&&(this.reticle.style.transform=`translate(${v.x}px, ${v.y}px)`,this.reticle.classList.toggle("bears",e.aim.bears),this.reticle.classList.toggle("ready",e.aim.bears&&s.reload[e.aim.side]<=0),Ee(this.rangeText,Q("hud.range",{range:Qe(Math.round(e.aim.range))}))),this.drawLabels(t,i),Ee(this.stats,e.fps)}drawLabels(t,e){const i=t.player,s=[];for(const o of t.ships){const a=se(i.x,i.z,o.x,o.z);o===i||o.sinking>0||a>900||s.push({x:o.x,y:o.y+$t[o.cls].masts[0].height+9,z:o.z,name:`${o.name} · ${Q(`faction.${o.faction}`)} · ${Q("hud.range",{range:Qe(Math.round(a/10)*10)})}`,frac:o.hp/o.maxHp,hostile:o.ai.hostile})}for(const o of t.forts)o.hp>0&&se(i.x,i.z,o.x,o.z)<900&&s.push({x:o.x,y:o.y+28,z:o.z,name:Q(`isle.${o.id.slice(5)}`),frac:o.hp/o.maxHp,hostile:!0});let r=0;for(const o of s){const a=e.project(o.x,o.y,o.z);if(!a)continue;let c=this.labelPool[r];if(!c){const l=rt("span"),h=rt("i");c={el:rt("div","label",l,rt("div","bar",h)),name:l,bar:h},this.labelPool.push(c),this.labels.append(c.el)}c.el.hidden=!1,c.el.style.transform=`translate(${a.x}px, ${a.y}px) translate(-50%, -100%)`,c.el.classList.toggle("hostile",o.hostile),Ee(c.name,o.name),c.bar.style.transform=`scaleX(${lt(o.frac,0,1)})`,r++}for(let o=r;o<this.labelPool.length;o++)this.labelPool[o].el.hidden=!0}}function e2(n,t){n.width=n.height=900;const i=n.getContext("2d"),s=(900/2-30)/(cr*.82),r=l=>900/2+l*s,o=l=>900/2+l*s;i.fillStyle="#cdb98c",i.fillRect(0,0,900,900);for(let l=0;l<2600;l++)i.fillStyle=`rgba(90,62,30,${l%9/130})`,i.fillRect(l*373%900,l*719%900,2+l%4,2);i.strokeStyle="rgba(80,55,28,.22)";for(let l=0;l<=900;l+=90)i.beginPath(),i.moveTo(l,0),i.lineTo(l,900),i.moveTo(0,l),i.lineTo(900,l),i.stroke();i.textAlign="center";for(const l of nn){const h=t.profile.discovered.includes(l.id);i.beginPath();for(let u=0;u<=40;u++){const f=u/40*Math.PI*2;let d=l.r*1.5;for(;d>0&&Oe(l,l.x+Math.cos(f)*d,l.z+Math.sin(f)*d)<0;)d-=12;i.lineTo(r(l.x+Math.cos(f)*d),o(l.z+Math.sin(f)*d))}i.fillStyle=h?"#8d7a4a":"rgba(141,122,74,.35)",i.fill(),i.strokeStyle="#4a3418",i.lineWidth=2,i.stroke(),i.fillStyle="#2e1f0d",i.font="17px Rye, Georgia, serif",i.fillText(h?Q(`isle.${l.id}`):"?",r(l.x),o(l.z)-l.r*s-8)}i.fillStyle="#6e1c18",i.font="22px Georgia, serif";for(const l of wi)i.fillText("⚓︎",r(l.x),o(l.z)+7);const a=Eo[t.profile.quest.step];if(a?.islandId){const l=En(a.islandId);i.strokeStyle="#a0231b",i.setLineDash([10,8]),i.lineWidth=3,i.beginPath(),i.arc(r(l.x),o(l.z),l.r*s*1.7+6,0,7),i.stroke(),i.setLineDash([]),i.fillStyle="#a0231b",i.font="17px Rye, Georgia, serif",i.fillText(Q("chart.objective"),r(l.x),o(l.z)+l.r*s*1.7+26)}i.fillStyle="#a0231b",i.font="bold 30px Georgia, serif";for(const l of t.profile.maps)i.fillText("✕",r(l.x),o(l.z)+10);const c=(l,h,u,f,d)=>{i.save(),i.translate(r(l),o(h)),i.rotate(Math.atan2(Math.cos(u),Math.sin(u))),i.fillStyle=f,i.beginPath(),i.moveTo(d,0),i.lineTo(-d*.7,d*.6),i.lineTo(-d*.7,-d*.6),i.fill(),i.restore()};for(const l of t.ships)l!==t.player&&l.sinking===0&&se(l.x,l.z,t.player.x,t.player.z)<1500&&c(l.x,l.z,l.heading,l.ai.hostile?"#8a1c14":"#3d4a5c",9);c(t.player.x,t.player.z,t.player.heading,"#10261f",16),i.fillStyle="#10261f",i.font="17px Rye, Georgia, serif",i.fillText(Q("chart.you"),r(t.player.x),o(t.player.z)+34),i.save(),i.translate(820,820),i.strokeStyle=i.fillStyle="#2e1f0d",i.beginPath(),i.arc(0,0,40,0,7),i.stroke(),i.rotate(Math.atan2(Math.cos(t.weather.windHeading),Math.sin(t.weather.windHeading))),i.font="44px Georgia, serif",i.textBaseline="middle",i.fillText("➤",0,0),i.restore()}const no=180;class n2{root=rt("div","menus");screen=null;tab="supplies";back="title";confirmNew=!1;disposeSwitcher=null;host;constructor(t){this.host=t}open(t){(t==="settings"||t==="help")&&this.screen!=="settings"&&this.screen!=="help"&&(this.back=this.screen),t!=="title"&&(this.confirmNew=!1);const e=t!==this.screen;this.screen=t,this.render(e)}escape(){this.screen==="settings"||this.screen==="help"?this.goBack():(this.screen==="pause"||this.screen==="port"||this.screen==="log"||this.screen==="chart")&&this.host.resume()}goBack(){this.back?this.open(this.back):this.host.resume()}render(t=!1){this.disposeSwitcher?.(),this.disposeSwitcher=null;const e=this.root.querySelector(".scroll")?.scrollTop??0;if(this.root.replaceChildren(),document.body.dataset.screen=this.screen??"play",!this.screen)return;const i=this[this.screen]();i.setAttribute("role","dialog"),this.root.append(i);const s=this.root.querySelector(".scroll");s&&(s.scrollTop=e),t&&i.querySelector("button:not(:disabled)")?.focus({preventScroll:!0})}act(t,e="click"){return()=>{t()!==!1&&this.host.sound(e),this.render()}}title(){const t=()=>{if(this.host.hasSave()&&!this.confirmNew){this.confirmNew=!0,this.render();return}this.confirmNew=!1,this.host.newVoyage()},e=rt("div","language");return this.disposeSwitcher=Ec(e,{variant:"compact",align:"start"}),rt("section","title-screen",rt("h1","","SALTCROWN"),rt("p","tagline",Q("title.tagline")),rt("p","lore",Q("title.lore")),rt("nav","",this.host.hasSave()&&ve(Q("title.continue"),()=>this.host.continueVoyage(),"btn primary"),ve(Q("title.newGame"),t,this.host.hasSave()?"btn":"btn primary"),ve(Q("title.settings"),()=>this.open("settings")),ve(Q("title.help"),()=>this.open("help"))),this.confirmNew&&rt("p","warn",Q("title.confirmNew")),e)}pause(){return rt("section","panel dialog narrow",rt("h2","",Q("menu.paused")),ve(Q("menu.resume"),()=>this.host.resume(),"btn primary"),ve(Q("title.settings"),()=>this.open("settings")),ve(Q("title.help"),()=>this.open("help")),ve(Q("menu.quit"),()=>this.host.toTitle()))}settings(){const t=this.host.settings,e=rt("div","choices",...["low","medium","high","ultra"].map(o=>ve(Q(`settings.${o}`),()=>this.host.quality(o),`btn small${t.quality===o?" on":""}`))),i=(o,a,c,l,h)=>{const u=rt("input");return u.type="range",u.min=String(c),u.max=String(l),u.step="0.05",u.value=String(a),u.addEventListener("input",()=>{h(Number(u.value)),this.host.apply()}),rt("label","row",rt("span","",o),u)},s=(o,a,c)=>{const l=rt("input");return l.type="checkbox",l.checked=a,l.addEventListener("change",()=>{c(l.checked),this.host.apply()}),rt("label","row",rt("span","",o),l)},r=rt("div","language");return this.disposeSwitcher=Ec(r,{variant:"compact",align:"start"}),rt("section","panel dialog narrow scroll",rt("h2","",Q("title.settings")),rt("div","row",rt("span","",Q("settings.quality"))),e,rt("p","dim",Q("settings.qualityNote")),i(Q("settings.volume"),t.volume,0,1,o=>t.volume=o),i(Q("settings.sensitivity"),t.sensitivity,.3,2.5,o=>t.sensitivity=o),s(Q("settings.shake"),t.shake,o=>t.shake=o),s(Q("settings.stats"),t.stats,o=>t.stats=o),rt("div","row",rt("span","",Q("settings.language")),r),ve(Q("menu.back"),()=>this.goBack(),"btn primary"))}help(){const t=i=>Q(`help.keys.${i}`),e=[[["A","D"],"helm"],[["W","S"],"sail"],[["Q","E","T"],"trim"],[["X"],"anchor"],[[t("mouse")],"look"],[[t("space"),t("leftClick")],"fire"],[[t("rightClick")],"spyglass"],[["1","2","3","4"],"ammo"],[["C"],"camera"],[["F"],"interact"],[["B"],"board"],[["R"],"repair"],[["M"],"chart"],[["Tab"],"log"],[["Esc","P"],"pause"]];return rt("section","panel dialog scroll",rt("h2","",Q("title.help")),rt("dl","",...e.flatMap(([i,s])=>[rt("dt","",...i.map(r=>rt("kbd","",r))),rt("dd","",Q(`help.${s}`))])),rt("p","dim",Q("help.tip")),ve(Q("menu.back"),()=>this.goBack(),"btn primary"))}port(){const t=this.host.game(),e=t.profile,i=rt("div","tabs",...["supplies","shipyard","vessels","tavern"].map(a=>ve(Q(`port.${a}`),()=>{this.tab=a,this.render()},`btn small${this.tab===a?" on":""}`))),s=(a,c,l,h)=>rt("article","card",rt("div","",rt("strong","",a),rt("p","dim",c),rt("small","",l)),h),r=(a,c,l,h)=>{const u=hf[a];return s(c,l,Q("port.stock",{count:Qe(h)}),ve(Q("port.buy",{count:u.lot,price:u.each*u.lot}),this.act(()=>Qx(t,a),"coin"),"btn small",e.gold<u.each))};let o;if(this.tab==="supplies")o=[rt("p","dim",Q("port.hold",{used:mf(e),room:$t[e.ship].cargo})),..._i.map(a=>r(a,Q(`ammo.${a}`),Q(`ammoNote.${a}`),e.ammo[a])),r("timber",Q("port.timber"),Q("help.repair"),e.timber),r("rum",Q("port.rum"),Q("hud.morale"),e.rum)];else if(this.tab==="shipyard"){const a=gf(t);o=[ve(a>0?Q("port.repair",{price:a}):Q("port.sound"),this.act(()=>t_(t),"coin"),"btn primary",a<=0||e.gold<a),...Zx.map(c=>{const l=e.upgrades[c];return s(Q(`upgrade.${c}`),Q(`upgradeNote.${c}`),Q("port.upgradeLevel",{level:l}),l>=uf?rt("em","",Q("port.maxed")):ve(Q("port.upgradeBuy",{price:Ll(l)}),this.act(()=>e_(t,c),"coin"),"btn small",e.gold<Ll(l)))})]}else if(this.tab==="vessels")o=Kv.map(a=>{const c=$t[a],l=vf(e,a),h=Q("port.shipStats",{hull:Uo(e,a),guns:c.guns,crew:c.crew,speed:Math.round(c.speed*1.94)}),u=e.ship===a?rt("em","",Q("port.current")):l==="owned"?ve(Q("port.command"),this.act(()=>qh(t,a)),"btn small"):l==="rank"?rt("em","",Q("port.needRank",{rank:df[a]})):ve(Q("port.buyShip",{price:Qe(c.price)}),this.act(()=>qh(t,a),"coin"),"btn small",l!=="ok");return s(Q(`ship.${a}`),h,"",u)});else{const a=["rumourWind","rumourRake","rumourFort","rumourStorm"][e.day%4];o=[r("crew",Q("port.hire"),`${Q("hud.crew")} ${e.crew} / ${$t[e.ship].crew}`,e.crew),s(Q("port.mapOffer"),e.maps.length>=3?Q("port.noMaps"):Q("prompt.dig").replace(/^F — /,""),"",ve(Q("port.buyMap",{price:no}),this.act(()=>e.maps.length>=3||e.gold<no?!1:(e.gold-=no,oc(t),!0),"coin"),"btn small",e.maps.length>=3||e.gold<no)),rt("blockquote","",rt("small","",Q("port.rumours")),rt("p","",Q(`port.${a}`)))]}return rt("section","panel dialog wide",rt("header","",rt("h2","",Q("port.welcome",{place:Q(`isle.${this.host.portName()}`)})),rt("span","gold",`${Q("hud.gold")} ${Qe(e.gold)}`)),i,rt("div","scroll cards",...o),ve(Q("port.sail"),()=>this.host.resume(),"btn primary"))}log(){const e=this.host.game().profile,i=ff(e.xp);return rt("section","panel dialog scroll",rt("h2","",Q("log.title")),rt("p","",`${Q("log.renown",{rank:i})} · ${Q("log.nextRenown",{xp:Qe(Math.ceil(Jx(i+1)-e.xp))})}`),rt("p","",Q("log.sunk",{count:e.sunk})),rt("h3","",Q("log.standing")),rt("ul","",...["crown","ledger","choir"].map(s=>rt("li","",`${Q(`faction.${s}`)}: ${Qe(Math.round(e.reputation[s]))}`))),rt("h3","",Q("log.shot")),rt("ul","",..._i.map(s=>rt("li","",`${Q(`ammo.${s}`)}: ${Qe(e.ammo[s])}`)),rt("li","",`${Q("hud.timber")}: ${e.timber}`),rt("li","",`${Q("port.rum")}: ${e.rum}`)),rt("h3","",Q("log.charts")),e.maps.length?rt("ul","",...e.maps.map(s=>rt("li","",Q("log.chartAt",{place:Q(`isle.${s.islandId}`)})))):rt("p","dim",Q("log.noCharts")),ve(Q("menu.close"),()=>this.host.resume(),"btn primary"))}chart(){const t=rt("canvas","chart");return e2(t,this.host.game()),rt("section","panel dialog chart-panel",rt("h2","",Q("chart.title")),t,ve(Q("menu.close"),()=>this.host.resume(),"btn primary"))}sunk(){return rt("section","panel dialog narrow",rt("h2","",Q("over.sunkTitle")),rt("p","",Q("over.sunkBody")),ve(Q("over.rise"),()=>this.host.rise(),"btn primary"),ve(Q("menu.quit"),()=>this.host.toTitle()))}won(){return rt("section","panel dialog narrow",rt("h2","",Q("over.wonTitle")),rt("p","",Q("over.wonBody")),ve(Q("over.keepSailing"),()=>this.host.resume(),"btn primary"),ve(Q("menu.quit"),()=>this.host.toTitle()))}}async function i2(){await a0();const n=document.getElementById("scene"),t=document.getElementById("ui"),e=document.getElementById("loading"),i=Q_(),s=new D_;s.setVolume(i.volume);const r=new l0(n),o=()=>n.setAttribute("aria-label",Q("a11y.view"));o(),rr(o);let a;try{a=new P_(n,i.quality)}catch(it){console.error(it),e.textContent=Q("title.failed");return}const c={mode:"chase",yaw:1.5,pitch:.2,zoom:1,spyglass:!1,shake:i.shake,orbit:!0};let l,h="round",u="gallows",f=!1,d=null,g=matchMedia("(pointer: coarse)").matches,x=0,m=!1;const p=new t2(it=>h=it),M=()=>({profile:l.profile,x:l.player.x,z:l.player.z,heading:l.player.heading,hour:l.hour}),v=()=>{f&&(l.player.sinking===0&&l.over!=="sunk"?eo(M()):eo(_()))},_=()=>({profile:Pf(structuredClone(l.profile)),...A()}),A=()=>({x:wi[0].x+60,z:wi[0].z+20,heading:1.5,hour:8}),y=it=>{l=F_(it?.profile??pf(),Math.random()*2**31|0),it&&Pn(it.x,it.z)<-$t[it.profile.ship].draft&&(l.player.x=it.x,l.player.z=it.z,l.player.heading=it.heading,l.player.y=ke(l.waves,it.x,it.z,0)),it&&(l.hour=it.hour),c.yaw=l.player.heading+.5,c.pitch=.2,m=!1,a.reset(l)},w=new n2({game:()=>l,settings:i,hasSave:()=>Ca()!==null,portName:()=>u,newVoyage:()=>{y(null),eo(M()),E(),w.open("help")},continueVoyage:()=>{y(Ca()),E()},resume:()=>T(),toTitle:()=>{v(),f=!1,c.orbit=!0,w.open("title")},apply:()=>{c.shake=i.shake,s.setVolume(i.volume),eu(i)},quality:it=>{it!==i.quality&&(i.quality=it,eu(i),v(),location.reload())},rise:()=>{Y_(l);const it=l.profile;y({profile:it,...A()}),E(),eo(M())},sound:it=>s[it]()}),C=()=>f&&w.screen===null,T=()=>{w.open(null),r.active=!0,n.focus()},E=()=>{f=!0,c.orbit=!1,s.unlock(),T()},D=it=>{r.active=!1,r.release(),w.open(it),s.quiet(),r.unlock(),v()};r.onUnlock=()=>{C()&&!l.boarding&&D("pause")},window.addEventListener("pointerdown",it=>{s.unlock();const L=it.pointerType==="touch";L!==g&&(L||it.pointerType==="mouse")&&(g=L,document.body.classList.toggle("touch",g))}),document.body.classList.toggle("touch",g),window.addEventListener("resize",()=>a.resize()),document.addEventListener("visibilitychange",()=>{s.suspend(document.hidden),document.hidden&&C()&&D("pause")}),window.addEventListener("pagehide",v),n.addEventListener("webglcontextlost",it=>{it.preventDefault(),v(),location.reload()}),rr(()=>w.render());const F=rt("section","panel boarding"),B=rt("h2"),Z=rt("span"),G=rt("span"),I=["charge","volley","hold"].map(it=>{const L=rt("strong"),Lt=rt("small"),Et=ve("",()=>{l.boarding&&(l.boarding.order=it)},"btn");return Et.append(L,Lt),{id:it,el:Et,name:L,note:Lt}});F.append(B,rt("div","tally",Z,G),rt("div","orders",...I.map(it=>it.el))),F.hidden=!0;const W=(it,L,Lt,Et="")=>{const Ot=ve("",()=>{},`pad ${Et}`);Ot.dataset.label=it,Ot.addEventListener("pointerdown",Rt=>{Rt.preventDefault(),Lt?r.hold(L,!0):r.press(L)});for(const Rt of["pointerup","pointercancel","pointerleave"])Ot.addEventListener(Rt,()=>Lt&&r.hold(L,!1));return Ot},O=[W("left","KeyA",!0),W("right","KeyD",!0),W("more","KeyW",!1),W("less","KeyS",!1),W("fire","Fire",!1,"big"),W("shot","NextAmmo",!1),W("act","Act",!1),W("camera","KeyC",!1),W("menu","KeyP",!1)],Y=rt("div","touch-controls",rt("div","pads-left",...O.slice(0,4)),rt("div","pads-right",...O.slice(4)));t.append(p.root,F,Y,w.root);const ht=()=>{for(const it of O)Ee(it,Q(`touch.${it.dataset.label}`))};ht(),rr(ht);const ut=()=>{const it=Rf(l);it?(u=it,l.player.controls.sail=0,l.player.controls.anchor=!0,l.ships=l.ships.filter(L=>L===l.player||!L.ai.hostile),w.tab="supplies",D("port")):ac(l)>=0&&X_(l)},X=it=>{const L=l.player,Lt=L.controls;switch(it){case"KeyW":case"ArrowUp":Lt.anchor=!1,Lt.sail=Math.min(3,Lt.sail+1);break;case"KeyS":case"ArrowDown":Lt.sail=Math.max(0,Lt.sail-1);break;case"KeyX":Lt.anchor=!Lt.anchor;break;case"KeyT":Lt.trim=null;break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":h=_i[Number(it.slice(5))-1];break;case"NextAmmo":h=_i[(_i.indexOf(h)+1)%_i.length];break;case"KeyC":{const Et=["chase","deck","cinematic"];c.mode=Et[(Et.indexOf(c.mode)+1)%Et.length],c.yaw=L.heading+(c.mode==="deck"?0:.3),c.pitch=c.mode==="deck"?.08:.2;break}case"Space":case"Fire":{let Et=d;if(g||c.mode==="cinematic"){const Ot=b=>As(L,b.x,b.z).off<.6&&se(b.x,b.z,L.x,L.z)<420,Rt=b=>se(b.x,b.z,L.x,L.z),Wt=[...l.ships.filter(b=>b!==L&&b.sinking===0&&Ot(b)).map(b=>({x:b.x,y:b.y+2,z:b.z,threat:b.ai.hostile})),...l.forts.filter(b=>b.hp>0&&Ot(b)).map(b=>({x:b.x,y:b.y+5,z:b.z,threat:!0}))];Wt.sort((b,S)=>Number(S.threat)-Number(b.threat)||Rt(b)-Rt(S));const Ut=Wt[0];Ut&&(Et={x:Ut.x,y:Ut.y,z:Ut.z,range:0,side:As(L,Ut.x,Ut.z).side,bears:!0})}if(!Et)break;l.profile.ammo[h]<=0?p.toast(Q("hud.noShot",{ammo:Q(`ammo.${h}`)}),"bad"):Z_(l,h,Et.x,Et.y,Et.z);break}case"KeyF":ut();break;case"KeyB":G_(l)?r.unlock():p.toast(Q("msg.noBoard"));break;case"Act":nc(l)?X("KeyB"):ut();break;case"KeyR":p.toast(Q(q_(l)?"msg.repaired":"msg.noRepair"));break;case"KeyM":D("chart");break;case"Tab":case"KeyI":D("log");break;case"KeyP":D("pause");break}},tt=it=>{a.event(it,l);const L=it.ship===l.player.id;switch(it.kind){case"fire":s.cannon(it.x,it.z);break;case"splash":(it.size>.5||Math.random()<.15)&&s.splash(it.x,it.z);break;case"hitHull":case"hitMast":case"hitGun":case"hitRudder":case"hitLand":(it.size>.5||Math.random()<.2)&&s.impact(it.x,it.z,lt(it.size,.4,1.4));break;case"collide":case"aground":s.impact(it.x,it.z,1.4);break;case"hitSail":Math.random()<.5&&s.rip(it.x,it.z);break;case"mastFall":{s.mastFall(it.x,it.z);const Lt=l.ships.find(Et=>Et.id===it.ship)?.name??"";p.toast(L?Q("msg.ourMast"):Q("msg.mastFell",{name:Lt}),L?"bad":"good");break}case"explode":case"fortDown":s.explosion(it.x,it.z);break;case"thunder":s.thunder(it.x,it.z);break;case"ignite":L&&(p.toast(Q("msg.ourFire"),"bad"),s.shout(.2,850));break;case"sink":{s.sinking(it.x,it.z);const Lt=l.ships.find(Et=>Et.id===it.ship)?.name??"";L||(p.toast(Q("msg.enemySunk",{name:Lt}),"good"),s.shout(.22,620));break}case"loot":case"dig":s.coin();break;case"boardStart":s.shout(.35,750);break;case"message":{const Lt={...it.params};typeof Lt.place=="string"&&(Lt.place=Q(`isle.${Lt.place}`)),p.toast(Q(it.key,Lt),"good");break}}},U=it=>{const L=l.player.controls,Lt=(r.down("KeyD","ArrowRight")?1:0)-(r.down("KeyA","ArrowLeft")?1:0);L.helm=Lt;const Et=(r.down("KeyE")?1:0)-(r.down("KeyQ")?1:0);Et&&(L.trim=lt((L.trim??Ju(Pe(l.weather.windHeading-l.player.heading)))+Et*it*.7,-1.05,1.05))},K=()=>{const it=.0026*i.sensitivity*(r.spy?.3:1);c.yaw=Pe(c.yaw-r.dx*it),c.pitch=lt(c.pitch+r.dy*it,c.mode==="deck"?-.7:-.06,c.mode==="deck"?.7:1.15),c.zoom=lt(c.zoom+r.wheel*.1,.5,2.6),c.spyglass=r.spy,r.dx=r.dy=r.wheel=0},ct=it=>{const L=l.player,Lt=a.camera,Et=Lt.getWorldDirection(Lt.userData.dir??(Lt.userData.dir=Lt.position.clone())),Ot=Math.hypot(Et.x,Et.z)||1;s.setListener({x:Lt.position.x,y:Lt.position.y,z:Lt.position.z,fx:Et.x/Ot,fz:Et.z/Ot});let Rt=0;for(const N of nn)Rt=Math.max(Rt,lt(1-(se(L.x,L.z,N.x,N.z)-N.r)/300,0,1));let Wt=0;for(const N of wi)Wt=Math.max(Wt,lt(1-(se(L.x,L.z,N.x,N.z)-60)/250,0,1));const Ut=Math.abs(Pe(l.weather.windHeading-L.heading));let b=0,S=0;for(const N of l.ships){if(!N.fires.length)continue;let j=0;for(const xt of N.fires)j+=xt.heat;const ot=N.x-Lt.position.x,J=N.z-Lt.position.z,dt=Math.hypot(ot,J),pt=lt(j*.6,0,1)/(1+dt/45);pt>b&&(b=pt,S=(-ot*Et.z+J*Et.x)/Ot/(dt+20))}s.update({wind:l.weather.windSpeed,sea:l.weather.sea,speed:Math.hypot(L.vx,L.vz),rain:l.weather.rain,strain:lt(Math.abs(L.rollRate)*5+Math.abs(L.pitchRate)*6,0,1),luff:L.sailSet>.5?lt((Ut-2.1)*2+(1-L.trimEfficiency),0,1):0,harbour:Wt,coast:Rt,night:l.hour<6||l.hour>19?1:0,muffled:Lt.position.y<ke(l.waves,Lt.position.x,Lt.position.z,l.time),fire:b,firePan:S,plunge:lt(-L.pitchRate*4+(l.weather.sea-1)*.15,0,1)},it)};y(Ca()),l.hour=17.3,w.open("title");let st=performance.now(),wt=0,_t=0,Pt=0,Gt="";const qt=it=>{requestAnimationFrame(qt);const L=Math.min(100,it-st);st=it;const Lt=L/1e3;if(_t++,Pt+=Lt,Pt>=.5){const Wt=a.gl.info.render;Gt=i.stats?`${Math.round(_t/Pt)} fps · ${Wt.calls} draws · ${Math.round(Wt.triangles/1e3)}k tris`:"",_t=0,Pt=0}const Et=r.drain();if(C()&&Et.includes("Escape"))D("pause");else if(Et.includes("Escape")||Et.includes("KeyP")&&!C()&&f)w.escape();else if(C())for(const Wt of Et)X(Wt);else f&&(Et.includes("KeyM")&&w.screen==="chart"||Et.includes("Tab")&&w.screen==="log")&&T();if(C()){for(U(Lt),K(),wt+=Lt;wt>=On;){j_(l);for(const Wt of Qh(l))tt(Wt);wt-=On}x+=Lt,x>15&&(x=0,v()),l.over==="sunk"?D("sunk"):l.over==="won"&&!m&&(m=!0,D("won"),l.over=null)}else if(r.dx=r.dy=r.wheel=0,w.screen==="title"){for(wt+=Lt;wt>=On;wt-=On)$_(l);Qh(l)}else wt=0;const Ot=l.boarding;if(F.hidden=!Ot||!C(),Ot){Ee(B,Q("board.title",{name:l.ships.find(Wt=>Wt.id===Ot.target)?.name??""})),Ee(Z,Q("board.ours",{count:Ot.ours})),Ee(G,Q("board.theirs",{count:Ot.theirs}));for(const Wt of I)Ee(Wt.name,Q(`board.${Wt.id}`)),Ee(Wt.note,Q(`board.${Wt.id}Note`)),Wt.el.classList.toggle("on",Ot.order===Wt.id)}const Rt=C()||w.screen==="title";d=a.render(l,c,C()&&c.mode!=="cinematic"&&!g?h:null,Rt?Lt:0),f&&p.update(l,{ammo:h,aim:d,locked:r.locked,touch:g,fps:Gt},a),C()&&(a.adapt(L),ct(Lt))};requestAnimationFrame(it=>{st=it,qt(it),e.remove()})}i2();
