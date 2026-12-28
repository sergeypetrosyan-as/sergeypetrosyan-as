var pf=Object.defineProperty;var mf=(i,t,e)=>t in i?pf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var $=(i,t,e)=>mf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const gf="modulepreload",vf=function(i,t){return new URL(i,t).href},pc={},oe=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=Promise.allSettled(e.map(c=>{if(c=vf(c,n),c in pc)return;pc[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let m=a.length-1;m>=0;m--){const _=a[m];if(_.href===c&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":gf,h||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((m,_)=>{f.addEventListener("load",m),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},mc=14;class _f{constructor(){$(this,"ctx",null);$(this,"master",null);$(this,"music",null);$(this,"noiseBuf",null);$(this,"voices",0);$(this,"volume",.6);$(this,"muted",!1);$(this,"musicOn",!1);$(this,"step",0);$(this,"nextTime",0);$(this,"timer",null);$(this,"wave",1);$(this,"duck",!1);$(this,"last",{})}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext??window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.music=this.ctx.createGain(),this.music.connect(this.master),this.applyGain();const e=this.ctx.sampleRate*.6;this.noiseBuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noiseBuf.getChannelData(0);let s=12345;for(let r=0;r<e;r++)s=s*1664525+1013904223>>>0,n[r]=s/4294967296*2-1}catch{this.ctx=null}}setVolume(t){this.volume=t,this.applyGain()}setMuted(t){this.muted=t,this.applyGain()}setDuck(t){this.duck=t,this.applyGain()}applyGain(){if(!this.master||!this.music||!this.ctx)return;const t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.muted?0:this.volume*.7,t,.02),this.music.gain.setTargetAtTime(this.duck?.12:.3,t,.1)}tone(t,e,n,s,r,a=0){const o=this.ctx;if(!o||!this.master||this.muted||this.voices>=mc)return;const l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=n,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(Math.max(20,r),l+e),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(s,l+.008),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h),h.connect(this.master),this.voices++,c.onended=()=>{this.voices--},c.start(l),c.stop(l+e+.02)}noise(t,e,n,s=0){const r=this.ctx;if(!r||!this.master||!this.noiseBuf||this.muted||this.voices>=mc)return;const a=r.currentTime+s,o=r.createBufferSource();o.buffer=this.noiseBuf;const l=r.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(n,a),l.frequency.exponentialRampToValueAtTime(Math.max(80,n*.2),a+t);const c=r.createGain();c.gain.setValueAtTime(e,a),c.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(c),c.connect(this.master),this.voices++,o.onended=()=>{this.voices--},o.start(a),o.stop(a+t+.02)}gate(t,e){const n=performance.now();return n-(this.last[t]??0)<e?!1:(this.last[t]=n,!0)}handle(t){if(!(!this.ctx||this.muted)){this.wave=t.wave;for(const e of t.events)switch(e.t){case"shot":this.gate("shot",90)&&this.tone(e.a===1?300:620,.07,"sawtooth",.05,e.a===1?160:260);break;case"hit":this.gate("hit",45)&&this.tone(180+Math.random()*40,.04,"square",.04);break;case"kill":this.gate("kill",40)&&this.tone(300+Math.min(900,t.chain*25),.09,"triangle",.07,120);break;case"mote":this.gate("mote",55)&&this.tone(880+Math.random()*200,.05,"sine",.035);break;case"shard":this.tone(1040,.08,"sine",.07),this.tone(1560,.12,"sine",.06,void 0,.07);break;case"chest":for(let n=0;n<4;n++)this.tone(520*Math.pow(1.26,n),.14,"triangle",.08,void 0,n*.06);break;case"hurt":this.noise(.18,.2,1800),this.tone(140,.2,"square",.1,60);break;case"levelup":for(let n=0;n<4;n++)this.tone(440*Math.pow(1.335,n),.22,"triangle",.09,void 0,n*.07);break;case"fieldUp":this.tone(300,.25,"sine",.07,700);break;case"absorb":this.gate("absorb",60)&&this.tone(900,.06,"sine",.05,500);break;case"fieldBreak":this.noise(.3,.16,3e3),this.tone(500,.3,"sawtooth",.07,100);break;case"detonate":this.noise(.6,.35,2600),this.tone(160,.55,"sawtooth",.14,35);break;case"beam":this.gate("beam",100)&&this.tone(1200,.14,"sawtooth",.05,300);break;case"arc":this.gate("arc",100)&&this.noise(.12,.08,6e3);break;case"shieldBlock":this.gate("block",80)&&this.tone(2e3,.04,"square",.03);break;case"telegraph":this.gate("tele",120)&&this.tone(500,.1,"sine",.03,700);break;case"bossWarn":for(let n=0;n<3;n++)this.tone(300,.4,"sawtooth",.08,700,n*.45);break;case"bossPhase":this.tone(120,.7,"sawtooth",.12,400);break;case"bossDown":case"win":for(let n=0;n<6;n++)this.tone(330*Math.pow(1.19,n),.3,"triangle",.09,void 0,n*.09);break;case"dead":this.noise(.8,.3,1400),this.tone(220,.9,"sawtooth",.12,40);break;case"wave":(e.a??1)>1&&this.tone(660,.16,"square",.05,880);break}}}click(){this.tone(700,.05,"square",.05,900)}startMusic(){!this.ctx||this.musicOn||(this.musicOn=!0,this.nextTime=this.ctx.currentTime+.1,this.step=0,this.timer=window.setInterval(()=>this.schedule(),100))}stopMusic(){this.musicOn=!1,this.timer!==null&&window.clearInterval(this.timer),this.timer=null}schedule(){const t=this.ctx;if(!t||!this.music||!this.musicOn)return;const n=60/(118+2*this.wave)/4,s=[55,55,65.4,49][Math.floor(this.step/16)%4];for(;this.nextTime<t.currentTime+.25;){const r=this.step%16,a=this.nextTime;(r%4===0||r===10)&&this.mTone(s*(r===10?1.5:1),n*3,"sawtooth",.22,a,700),r%2===0&&this.mTone(s*4*[1,1.5,1.2,1.8][r/2%4],n*1.5,"square",.05,a,2400),r%2===1&&this.mHat(a),this.nextTime+=n,this.step++}}mTone(t,e,n,s,r,a){const o=this.ctx;if(!o||!this.music)return;const l=o.createOscillator(),c=o.createBiquadFilter(),h=o.createGain();l.type=n,l.frequency.value=t,c.type="lowpass",c.frequency.value=a,h.gain.setValueAtTime(s,r),h.gain.exponentialRampToValueAtTime(1e-4,r+e),l.connect(c),c.connect(h),h.connect(this.music),l.start(r),l.stop(r+e+.02)}mHat(t){const e=this.ctx;if(!e||!this.music||!this.noiseBuf)return;const n=e.createBufferSource();n.buffer=this.noiseBuf;const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=7e3;const r=e.createGain();r.gain.setValueAtTime(.06,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.04),n.connect(s),s.connect(r),r.connect(this.music),n.start(t),n.stop(t+.05)}}function xf(i){return{s:i>>>0||2654435769}}function sn(i){i.s=i.s+1831565813>>>0;let t=i.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ws(i,t,e){return t+(e-t)*sn(i)}function Br(i,t){return sn(i)<t}function zr(i,t,e){let n=0;for(const r of t)n+=Math.max(0,e(r));if(n<=0)return null;let s=sn(i)*n;for(const r of t)if(s-=Math.max(0,e(r)),s<=0)return r;return t[t.length-1]??null}const gc=i=>Math.round(i*10)/10,ra=[{id:"pulse",name:"Pulse Amp",kind:"weapon",maxLevel:5,weight:7,tags:["weapon","auto-aim"],icon:"P",color:"#F1EDE7",desc:i=>({vars:{dmg:8+2.5*(i-1),count:i>=5?3:i>=3?2:1}})},{id:"orbit",name:"Orbit Blades",kind:"weapon",maxLevel:5,weight:10,tags:["weapon","melee"],icon:"O",color:"#D3B9B7",desc:i=>({vars:{count:i+1,dmg:6+2.5*i}})},{id:"homing",name:"Seeker Swarm",kind:"weapon",maxLevel:5,weight:9,rare:!0,tags:["weapon","homing"],icon:"H",color:"#E96B74",desc:i=>({vars:{count:1+Math.floor((i-1)/2),dmg:11+3*i}})},{id:"pierce",name:"Lance Beam",kind:"weapon",maxLevel:5,weight:9,rare:!0,tags:["weapon","piercing"],icon:"L",color:"#FFFFFF",desc:i=>({form:i>=4?"descTwin":"desc",vars:{dmg:16+6*i}})},{id:"chain",name:"Chain Arc",kind:"weapon",maxLevel:5,weight:9,rare:!0,tags:["weapon","lightning"],icon:"C",color:"#EEB9B9",desc:i=>({vars:{count:2+i,dmg:10+3.5*i}})},{id:"vitality",name:"Vitality",kind:"passive",maxLevel:5,weight:8,defensive:!0,tags:["defense"],icon:"+",color:"#E30016",desc:()=>({vars:{hp:20,heal:20}})},{id:"regen",name:"Regeneration",kind:"passive",maxLevel:5,weight:7,defensive:!0,tags:["defense"],icon:"R",color:"#D3B9B7",desc:i=>({vars:{hp:gc(.7*i)}})},{id:"swift",name:"Swift Thrusters",kind:"passive",maxLevel:5,weight:7,tags:["mobility"],icon:"S",color:"#F1EDE7",desc:i=>({vars:{pct:7*i}})},{id:"magnet",name:"Magnet Core",kind:"passive",maxLevel:5,weight:6,tags:["economy"],icon:"M",color:"#E96B74",desc:i=>({vars:{pct:30*i}})},{id:"overclock",name:"Overclock",kind:"passive",maxLevel:5,weight:8,tags:["cooldown"],icon:"X",color:"#E30016",desc:i=>({vars:{pct:Math.round((1-Math.pow(.93,i))*100)}})},{id:"fortune",name:"Fortune",kind:"passive",maxLevel:5,weight:5,tags:["luck"],icon:"$",color:"#E96B74",desc:i=>({vars:{luck:gc(.1*i)}})},{id:"plating",name:"Plating",kind:"passive",maxLevel:4,weight:6,defensive:!0,tags:["defense"],icon:"A",color:"#D3B9B7",desc:i=>({vars:{pct:Math.round((1-Math.pow(.94,i))*100)}})},{id:"siphon",name:"Siphon",kind:"signature",maxLevel:3,weight:9,rare:!0,tags:["essence","signature"],icon:"V",color:"#D3B9B7",desc:i=>({vars:{mul:[1,1.5,2][i-1],cap:[60,100,150][i-1]}})},{id:"bulwark",name:"Bulwark Field",kind:"signature",maxLevel:3,weight:9,rare:!0,requires:{siphon:1},tags:["essence","shield","signature"],icon:"B",color:"#F1EDE7",desc:i=>({vars:{pct:25*(i-1)}})},{id:"detonation",name:"Detonation",kind:"signature",maxLevel:3,weight:9,rare:!0,requires:{bulwark:1},tags:["essence","burst","signature"],icon:"D",color:"#E30016",desc:i=>({vars:{pct:30*(i-1)}})},{id:"overcharge",name:"Overcharge",kind:"filler",maxLevel:999,weight:1,tags:["damage"],icon:"^",color:"#E96B74",desc:()=>({vars:{pct:4}})},{id:"repair",name:"Repair Kit",kind:"filler",maxLevel:999,weight:1,defensive:!0,tags:["heal"],icon:"K",color:"#E30016",desc:()=>({vars:{pct:35}})},{id:"cache",name:"Shard Cache",kind:"filler",maxLevel:999,weight:1,tags:["shards"],icon:"*",color:"#E96B74",desc:()=>({vars:{count:8}})}],Xs=Object.fromEntries(ra.map(i=>[i.id,i]));function yf(){const i={};for(const t of ra)i[t.id]=0;return i.pulse=1,i}const aa=[{id:"seekerLance",name:"Seeker Lance",needs:["homing","pierce"],desc:"Missiles pierce 2 extra enemies; beam damage x1.25."},{id:"leechArc",name:"Leech Arc",needs:["siphon","chain"],desc:"Arc +2 jumps; every arc hit adds 1 Reserve."},{id:"bladedField",name:"Bladed Field",needs:["bulwark","orbit"],desc:"Blades ride the field edge for x1.6 damage; field burns x1.5."},{id:"clusterBurst",name:"Cluster Burst",needs:["detonation","homing"],desc:"Detonations also launch homing shards."},{id:"voidReactor",name:"Void Reactor",needs:["siphon","bulwark","detonation"],desc:"Detonations refund 25% of the Reserve spent."}],Mf=4,Eu=["pulse","orbit","homing","pierce","chain"];function Tu(i,t,e){return{maxHp:100+t.hp+20*i.vitality,speed:190*(1+t.speed+.07*i.swift),pickup:70*(1+.3*i.magnet),cdMul:Math.pow(.93,i.overclock),dmgMul:1+.04*e,luck:t.luck+.1*i.fortune,taken:Math.pow(.94,i.plating),regen:.7*i.regen}}function Ei(i,t){const e=aa.find(n=>n.id===t);return!!e&&e.needs.every(n=>i[n]>0)}const Sf=[0,60,100,150],bf=[0,1,1.5,2];function oa(i){return Sf[Math.min(3,i.siphon)]??0}function Ef(i,t,e){if(i.siphon<=0)return 0;const n=1+Math.min(.3,.01*e);return t*bf[Math.min(3,i.siphon)]*n}function vc(i,t){return Math.min(150,44+.5*i*(1+.2*(t-1)))}function Tf(i){return 1.2+.012*i}function wf(i){return 3+.3*i}function Af(i,t,e){return(5+.1*i)*(1+.25*(t-1))*(e?1.5:1)}const wu=8;function Cf(i,t,e){return(10+1.5*i)*(1+.3*(t-1))*e}function Rf(i){return Math.min(340,80+2.4*i)}function Pf(i){let t=0;for(const e of Eu)i[e]>0&&t++;return t}function Lf(i,t){const e=t.levels;if(e[i.id]>=i.maxLevel)return!1;if(i.kind==="filler")return!0;if(!t.unlocked.has(i.id))return!1;if(i.requires){for(const n of Object.keys(i.requires))if(e[n]<(i.requires[n]??0))return!1}return!(i.kind==="weapon"&&e[i.id]===0&&Pf(e)>=Mf)}function Df(i,t){return t[i.id]>0?!1:aa.some(e=>e.needs.includes(i.id)&&e.needs.every(n=>n===i.id||t[n]>0))}function Ea(i,t){const e=t.levels;let n=i.weight;return e[i.id]>0&&i.kind!=="filler"&&(n*=1.5),i.rare&&(n*=1+t.luck*(t.chest?3:1)),i.id==="bulwark"&&e.siphon>0&&e.bulwark===0&&(n*=2.5),i.id==="detonation"&&e.bulwark>0&&e.detonation===0&&(n*=2.5),Df(i,e)&&(n*=2),i.id==="repair"&&(n=t.hpFrac<.6?6*(1-t.hpFrac):.4),i.kind==="filler"&&i.id!=="repair"&&(n=.4),t.chest&&i.kind!=="filler"&&(n*=i.rare?2:1),n}function If(i,t){const e=ra.filter(c=>Lf(c,i)),n=e.filter(c=>!i.exclude.includes(c.id)),s=n.filter(c=>c.kind!=="filler").length>=3?n:e,r=[],a=c=>{c&&!r.includes(c)&&r.push(c)};if(!Eu.some(c=>c!=="pulse"&&i.levels[c]>0)&&i.levelUps<3){const c=s.filter(h=>h.kind==="weapon"&&h.id!=="pulse"&&i.levels[h.id]===0);a(zr(t,c,h=>Ea(h,i)))}if(i.hpFrac<.5||i.sinceDefensive>=4){const c=s.filter(h=>h.defensive&&!r.includes(h));a(zr(t,c,h=>h.id==="repair"?.5:Ea(h,i)))}let l=0;for(;r.length<3&&l++<40;){const c=s.filter(h=>!r.includes(h));if(a(zr(t,c,h=>Ea(h,i))),c.length===0)break}for(const c of["overcharge","repair","cache"]){if(r.length>=3)break;a(Xs[c])}return r.slice(0,3).map(c=>c.id)}function Uf(i,t){if(!Xs[i]||t[i]>0)return null;const e=aa.find(n=>n.needs.includes(i)&&n.needs.every(s=>s===i||t[s]>0));return e?e.id:null}class lr{constructor(t){$(this,"list",[]);$(this,"free",[]);$(this,"make");this.make=t}acquire(){const t=this.free.pop()??this.make();return this.list.push(t),t}removeAt(t){const e=this.list.length-1,n=this.list[t];this.list[t]=this.list[e],this.list.pop(),this.free.push(n)}clear(){for(const t of this.list)this.free.push(t);this.list.length=0}get count(){return this.list.length}}const Nf=96,Ff=1632,Ii=34;class kf{constructor(){$(this,"cells",[]);$(this,"used",[]);for(let t=0;t<Ii*Ii;t++)this.cells.push([])}idx(t){const e=Math.floor((t+Ff)/Nf);return e<0?0:e>=Ii?Ii-1:e}rebuild(t){for(const e of this.used)this.cells[e].length=0;this.used.length=0;for(const e of t){if(!e.alive)continue;const n=this.idx(e.y)*Ii+this.idx(e.x),s=this.cells[n];s.length===0&&this.used.push(n),s.push(e)}}query(t,e,n,s){s.length=0;const r=n+52,a=this.idx(t-r),o=this.idx(t+r),l=this.idx(e-r),c=this.idx(e+r);for(let h=l;h<=c;h++)for(let u=a;u<=o;u++){const d=this.cells[h*Ii+u];for(let f=0;f<d.length;f++)s.push(d[f])}return s}}const Au=1200,Cu=160,Of=120,Bf=160,zf=140,_c=300,xc=60,we=1200,wn=1300;function Qt(i,t){i.events.length<600&&i.events.push(t)}function Hf(i){return Math.min(20,Math.floor(i/60)+1)}function yc(i){const t=i-1;return 1+.16*t+.004*t*t}function qs(i){return 1+.03*(i-1)}function El(i){return 1+.012*(i-1)}function Ru(i){return 5+4*i+Math.floor(.45*i*i)}function la(i,t,e){if(i==="foundry"){const n=wn-e,s=Math.hypot(t.x,t.y);s>n&&(t.x*=n/s,t.y*=n/s)}else{const n=we-e;t.x>n?t.x=n:t.x<-n&&(t.x=-n),t.y>n?t.y=n:t.y<-n&&(t.y=-n)}}function Vf(i,t,e){return i==="foundry"?Math.hypot(t,e)>wn+40:Math.abs(t)>we+40||Math.abs(e)>we+40}function yo(i,t,e,n,s,r,a){if(i.eBullets>=Bf)return null;const o=i.bullets.acquire();return o.alive=!0,o.friendly=!1,o.x=t,o.y=e,o.vx=Math.cos(n)*s,o.vy=Math.sin(n)*s,o.r=a?7:5,o.dmg=r,o.life=4,o.kind=a?1:0,o.pierce=0,o.homing=!1,o.turn=0,o.hits.length=0,i.eBullets++,o}function Mo(i,t,e,n,s,r,a,o,l,c){if(i.pBullets>=zf)return null;const h=i.bullets.acquire();return h.alive=!0,h.friendly=!0,h.x=t,h.y=e,h.vx=Math.cos(n)*s,h.vy=Math.sin(n)*s,h.r=o===1?6:o===2?4:5,h.dmg=r,h.life=a,h.kind=o,h.pierce=l,h.homing=c,h.turn=4,h.hits.length=0,i.pBullets++,h}function So(i,t){const e=i.hazards.acquire();return e.alive=!0,e.kind=t.kind,e.x=t.x,e.y=t.y,e.x2=t.x2??t.x,e.y2=t.y2??t.y,e.r=t.r??44,e.width=t.width??40,e.t=0,e.tele=t.tele??1,e.life=t.life??6,e.dps=t.dps??14,e.tick=0,e.hit=!1,e}function Pu(i,t,e,n,s){n?So(i,{kind:"lane",x:t,y:e-1500,x2:t,y2:e+1500,width:44,tele:1.2,dps:s}):So(i,{kind:"lane",x:t-1500,y:e,x2:t+1500,y2:e,width:44,tele:1.2,dps:s}),Qt(i,{t:"lane",x:t,y:e})}function jn(i,t,e,n,s,r=18){if(t==="mote"&&i.pickups.list.length>=_c+xc+6){i.pendingXp+=s;return}if(t==="shard"&&i.pickups.list.length>=_c+xc+6){i.shardsCollected+=1;return}const a=i.pickups.acquire();a.alive=!0,a.kind=t;const o=sn(i.rng)*Math.PI*2,l=sn(i.rng)*r;a.x=e+Math.cos(o)*l,a.y=n+Math.sin(o)*l,a.vx=Math.cos(o)*l*3,a.vy=Math.sin(o)*l*3,a.v=s,a.t=0,a.pulled=!1}const Ti={swarm:{kind:"swarm",name:"Drifter",hp:6,speed:78,r:9,dmg:6,xp:1,ess:1,shard:.004,color:"#E30016"},spitter:{kind:"spitter",name:"Spitter",hp:14,speed:60,r:11,dmg:6,xp:3,ess:2,shard:.02,color:"#EEB9B9"},rammer:{kind:"rammer",name:"Rammer",hp:24,speed:70,r:13,dmg:12,xp:4,ess:3,shard:.025,color:"#C9061A"},cleaver:{kind:"cleaver",name:"Cleaver",hp:36,speed:52,r:16,dmg:9,xp:4,ess:3,shard:.025,color:"#E30016"},splitlet:{kind:"splitlet",name:"Splitlet",hp:5,speed:120,r:7,dmg:4,xp:1,ess:0,shard:0,color:"#AB0B1A"},aegis:{kind:"aegis",name:"Aegis",hp:44,speed:58,r:14,dmg:10,xp:7,ess:5,shard:.05,color:"#D3B9B7"},caster:{kind:"caster",name:"Voidcaster",hp:30,speed:50,r:12,dmg:8,xp:7,ess:5,shard:.05,color:"#AB0B1A"},warden:{kind:"warden",name:"Core Warden",hp:700,speed:45,r:40,dmg:14,xp:60,ess:40,shard:1,color:"#E30016"}};function Lu(i){return i.bossAlive?Of:Cu}function Gf(){return{id:0,alive:!1,kind:"swarm",x:0,y:0,vx:0,vy:0,r:9,hp:1,maxHp:1,speed:1,dmg:1,xp:1,ess:1,t:0,state:0,timer:0,act:0,ang:0,shield:0,shieldDir:1,tx:0,ty:0,elite:!1,tier:0,phase:0,flash:0,bladeCd:0,seed:0,noEss:!1,kx:0,ky:0}}function tr(i,t,e,n,s=!1,r=0){const a=Ti[t],o=i.enemies.acquire(),l=t==="warden"?1:yc(i.wave),c=s?3.5:1;return o.id=++i.nextId,o.alive=!0,o.kind=t,o.x=e,o.y=n,o.vx=0,o.vy=0,o.kx=0,o.ky=0,o.r=a.r*(s?1.35:1),o.hp=o.maxHp=t==="warden"?700*(1+.9*(r-1))*yc(i.wave):a.hp*l*c,o.speed=a.speed*El(i.wave),o.dmg=a.dmg*qs(i.wave)*(s?1.3:1),o.xp=a.xp*(s?3:1)*(t==="warden"?r:1),o.ess=a.ess*(s?3:1)*(t==="warden"?r:1),o.t=0,o.state=0,o.timer=t==="warden"?2.2:Ws(i.rng,.6,2.2),o.act=0,o.ang=0,o.shield=sn(i.rng)*Math.PI*2,o.shieldDir=sn(i.rng)<.5?1:-1,o.tx=0,o.ty=0,o.elite=s,o.tier=r,o.phase=0,o.flash=0,o.bladeCd=0,o.seed=sn(i.rng)*6.28,o.noEss=t==="splitlet",o}function Tl(i,t=560,e=640,n){const s=n??sn(i.rng)*Math.PI*2,r=Ws(i.rng,t,e),a={x:i.player.x+Math.cos(s)*r,y:i.player.y+Math.sin(s)*r};return la(i.arena,a,20),a}function tn(i,t,e,n){i.vx=t*n,i.vy=e*n}function Wf(i,t,e){const n=i.player;t.t+=e,t.flash>0&&(t.flash-=e),t.bladeCd>0&&(t.bladeCd-=e);const s=n.x-t.x,r=n.y-t.y,a=Math.hypot(s,r)||1,o=s/a,l=r/a;switch(t.kind){case"swarm":case"splitlet":{const h=Math.sin(t.t*3+t.seed)*.35;tn(t,o-l*h,l+o*h,t.speed);break}case"cleaver":tn(t,o,l,t.speed);break;case"aegis":t.shield+=t.shieldDir*1.4*e,tn(t,o,l,t.speed);break;case"spitter":{if(t.state===0){const h=t.seed>3.14?1:-1;a>300?tn(t,o,l,t.speed):a<240?tn(t,-o,-l,t.speed):tn(t,-l*h,o*h,t.speed*.6),t.timer-=e,t.timer<=0&&a<520&&(t.state=1,t.timer=.7,t.ang=Math.atan2(r,s),Qt(i,{t:"telegraph",x:t.x,y:t.y}))}else t.vx=t.vy=0,t.timer>.25&&(t.ang=Math.atan2(r,s)),t.timer-=e,t.timer<=0&&(yo(i,t.x,t.y,t.ang,230,8*qs(i.wave),!1),t.state=0,t.timer=2.8+sn(i.rng)*.6);break}case"rammer":{if(t.state===0)tn(t,o,l,t.speed),t.timer-=e,t.timer<=0&&a<340&&(t.state=1,t.timer=.8,t.ang=Math.atan2(r,s),Qt(i,{t:"telegraph",x:t.x,y:t.y}));else if(t.state===1)t.vx=t.vy=0,t.timer>.3&&(t.ang=Math.atan2(r,s)),t.timer-=e,t.timer<=0&&(t.state=2,t.timer=.55);else if(t.state===2){const h=480*El(i.wave);t.vx=Math.cos(t.ang)*h,t.vy=Math.sin(t.ang)*h,t.timer-=e,t.timer<=0&&(t.state=3,t.timer=.9)}else t.vx=t.vy=0,t.timer-=e,t.timer<=0&&(t.state=0,t.timer=1.5);break}case"caster":{t.state===0?(a>340?tn(t,o,l,t.speed):a<290?tn(t,-o,-l,t.speed):tn(t,-l,o,t.speed*.5),t.timer-=e,t.timer<=0&&a<600&&(t.state=1,t.timer=.5,t.tx=n.x,t.ty=n.y,Qt(i,{t:"telegraph",x:t.x,y:t.y}))):(t.vx=t.vy=0,t.timer-=e,t.timer<=0&&(So(i,{kind:"pool",x:t.tx,y:t.ty,r:44,tele:1,life:6,dps:14*qs(i.wave)}),Qt(i,{t:"pool",x:t.tx,y:t.ty}),t.state=0,t.timer=5.5));break}case"warden":Xf(i,t,e,o,l,a);break}t.x+=(t.vx+t.kx)*e,t.y+=(t.vy+t.ky)*e;const c=Math.max(0,1-6*e);t.kx*=c,t.ky*=c,la(i.arena,t,t.r)}function Xf(i,t,e,n,s,r){const a=i.player;t.phase===0&&t.hp<=t.maxHp*.5&&(t.phase=1,Qt(i,{t:"bossPhase",x:t.x,y:t.y}));const o=t.phase===1,l=(14+2*t.tier)*qs(i.wave);if(t.state===0){const c=t.speed*(o?1.3:1);if(r>230?tn(t,n,s,c):r<150?tn(t,-n,-s,c):tn(t,-s,n,c*.5),t.timer-=e,t.timer<=0){const h=o?4:3;t.tx=t.act%h,t.act++,t.state=1,t.timer=.8,t.ang=Math.atan2(a.y-t.y,a.x-t.x),Qt(i,{t:"telegraph",x:t.x,y:t.y})}}else if(t.state===1){if(t.vx=t.vy=0,t.tx===3&&t.timer>.3&&(t.ang=Math.atan2(a.y-t.y,a.x-t.x)),t.timer-=e,t.timer<=0){const c=t.tx;if(t.state=0,t.timer=o?2.3:3.2,c===0){const h=10+2*t.tier,u=t.t;for(let d=0;d<h;d++)yo(i,t.x,t.y,u+d/h*Math.PI*2,170,l*.6,!0);if(o)for(let d=0;d<h;d++)yo(i,t.x,t.y,-u+(d+.5)/h*Math.PI*2,130,l*.6,!0)}else if(c===1){const h=o?3:2;for(let u=0;u<h;u++){const d=u%2===0,f=u===0?0:Ws(i.rng,-160,160);Pu(i,a.x+(d?f:0),a.y+(d?0:f),d,(18+2*t.tier)*qs(i.wave))}}else if(c===2){const h=(o?6:4)+t.tier;for(let u=0;u<h&&!(i.enemies.count>=Cu);u++){const d=u/h*Math.PI*2,f=tr(i,"swarm",t.x+Math.cos(d)*60,t.y+Math.sin(d)*60);la(i.arena,f,f.r)}}else t.state=2,t.timer=.6}}else t.vx=Math.cos(t.ang)*520,t.vy=Math.sin(t.ang)*520,t.timer-=e,t.timer<=0&&(t.state=0,t.timer=1.5)}const Mc=["swarm","spitter","rammer","cleaver","aegis","caster"],Sc={swarm:1,spitter:3,rammer:4,cleaver:4,aegis:6,caster:6},qf={swarm:1,spitter:2,rammer:3,cleaver:4,aegis:6,caster:8},bc=[300,600,900,1140];function Yf(i){return 2.4+.8*(i-1)}const Du=[7,3,3,3,3,2],Ec=[5,4,4,4,4,3],$f=[[10,0,0,0,0,0],[10,2,0,0,0,0],[10,3,2,0,0,0],[9,3,3,2,0,0],[9,3,3,3,0,0],[8,3,3,3,2,0],[8,3,3,3,3,0],Du];function jf(i){if(i<=8)return $f[i-1];if(i>=14)return Ec;const t=(i-8)/6;return Du.map((e,n)=>e+(Ec[n]-e)*t)}function Kf(){return"warden"}function Zf(i){const e=i.bossesSpawned+1,n=Tl(i,380,440),s=tr(i,Kf(),n.x,n.y,!1,e);s.timer=2.4,i.bossesSpawned++,i.bossAlive=!0,Qt(i,{t:"bossWarn",x:s.x,y:s.y,a:e,s:e===4?"FINAL WARDEN":"CORE WARDEN"})}function Jf(i,t){const e=sn(i.rng)*Math.PI*2,n=5+t;for(let s=0;s<n&&!(i.enemies.count>=Lu(i));s++){const r=e+(s/n-.5)*(Math.PI/2),a=Tl(i,580,640,r);tr(i,"swarm",a.x,a.y)}}function Qf(i,t){const e=Hf(i.time);i.wave=e,e>i.packWave&&(i.packWave=e,Qt(i,{t:"wave",x:0,y:0,a:e}),Jf(i,e)),i.bossesSpawned<bc.length&&i.time>=bc[i.bossesSpawned]&&Zf(i),i.budget=Math.min(30,i.budget+Yf(e)*t*(i.bossAlive?.5:1));const n=jf(e),s=Lu(i);for(let r=0;r<6;r++){if(i.enemies.count>=s){i.budget=Math.min(i.budget,12);break}const a=zr(i.rng,Mc,c=>{const h=Mc.indexOf(c);return Sc[c]<=i.budget&&e>=qf[c]?n[h]:0});if(!a)break;const o=Tl(i),l=e>=5&&Br(i.rng,.03+.005*(e-5));tr(i,a,o.x,o.y,l),i.budget-=Sc[a]*(l?2:1)}}const Kr=1/60,tp=12;function Iu(){return{unlocked:["pulse","orbit","vitality","regen","swift","magnet","overclock","fortune","plating","siphon","bulwark","detonation"],hp:0,speed:0,luck:0,rerolls:1,startSiphon:!1,arena:"hollow"}}function Uu(){return{mx:0,my:0,aimX:0,aimY:0,hasAim:!1,release:!1,toggleHold:!1}}function Nu(i,t=Iu()){const e=yf();t.startSiphon&&(e.siphon=1);const n=Tu(e,t,0),s=t.arena;return{seed:i,rng:xf(i),arena:s,tick:0,time:0,state:"playing",player:{x:0,y:0,vx:0,vy:0,r:tp,hp:n.maxHp,maxHp:n.maxHp,iframes:0,flash:0,facing:0,level:1,xp:0,xpNext:Ru(1),reserve:0,fieldOn:!1,fieldR:0,fieldSpent:0,fieldTick:0,hold:!1,detCd:0,pulseCd:.3,homingCd:1,lanceCd:1,chainCd:1,orbitAngle:0,regenAcc:0,kvx:0,kvy:0},stats:n,levels:e,meta:t,enemies:new lr(Gf),bullets:new lr(()=>({alive:!1,friendly:!1,x:0,y:0,vx:0,vy:0,r:5,dmg:1,life:1,kind:0,pierce:0,homing:!1,turn:0,hits:[]})),hazards:new lr(()=>({alive:!1,kind:"pool",x:0,y:0,x2:0,y2:0,r:40,width:40,t:0,tele:1,life:1,dps:1,tick:0,hit:!1})),pickups:new lr(()=>({alive:!1,kind:"mote",x:0,y:0,vx:0,vy:0,v:1,t:0,pulled:!1})),grid:new kf,events:[],nextId:0,budget:0,wave:1,packWave:0,bossesSpawned:0,bossAlive:!1,laneTimer:10,pendingLevels:0,pendingChests:0,choice:null,rerolls:t.rerolls,picks:[],sinceDefensive:0,levelUps:0,kills:0,killsBy:{},damageDealt:0,shardsCollected:0,bossesKilled:0,chain:0,chainTimer:0,maxChain:0,detonations:0,deathTimer:0,winReason:"",scratch:[],eBullets:0,pBullets:0,pendingXp:0}}function as(i,t,e,n,s){let r=null,a=n*n;for(const o of i.enemies.list){if(!o.alive||s&&s.includes(o.id))continue;const l=(o.x-t)*(o.x-t)+(o.y-e)*(o.y-e);l<a&&(a=l,r=o)}return r}function ep(i,t){let e=i-t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return Math.abs(e)}function Fu(i,t,e){return i.kind!=="aegis"?!1:ep(i.shield,Math.atan2(e-i.y,t-i.x))<50*Math.PI/180}function wl(i,t){const e=oa(i.levels);i.player.reserve=Math.min(e,i.player.reserve+t)}function Al(i,t,e,n){const s=i.player;if(s.iframes>0||i.state!=="playing")return!1;const r=t*i.stats.taken;s.hp-=r,s.iframes=.7,s.flash=.25;const a=Math.hypot(s.x-e,s.y-n)||1;return s.kvx+=(s.x-e)/a*160,s.kvy+=(s.y-n)/a*160,Qt(i,{t:"hurt",x:s.x,y:s.y,a:r}),s.hp<=0&&(s.hp=0,i.state="dead",i.deathTimer=0,Qt(i,{t:"dead",x:s.x,y:s.y})),!0}function np(i,t){const e=i.player;i.state==="playing"&&(e.hp-=t*i.stats.taken,e.flash=Math.max(e.flash,.1),Qt(i,{t:"hurt",x:e.x,y:e.y,a:t*i.stats.taken,b:1}),e.hp<=0&&(e.hp=0,i.state="dead",Qt(i,{t:"dead",x:e.x,y:e.y})))}function ms(i,t,e,n=t.x,s=t.y){if(!t.alive||e<=0)return!1;const r=Math.min(e,t.hp);return i.damageDealt+=r,t.hp-=e,t.flash=.09,Qt(i,{t:"hit",x:n,y:s,a:e,s:t.kind}),t.hp<=0?(ip(i,t),!0):!1}function ku(i,t){const e=i.player;for(e.xp+=t;e.xp>=e.xpNext&&e.level<40;)e.xp-=e.xpNext,e.level++,e.xpNext=Ru(e.level),i.pendingLevels++,Qt(i,{t:"levelup",x:e.x,y:e.y,a:e.level});e.level>=40&&(e.xp=Math.min(e.xp,e.xpNext-1))}function ip(i,t){t.alive=!1,i.kills++,i.killsBy[t.kind]=(i.killsBy[t.kind]??0)+1,i.chain++,i.chainTimer=1.5,i.chain>i.maxChain&&(i.maxChain=i.chain),i.chain%10===0&&Qt(i,{t:"chain",x:i.player.x,y:i.player.y,a:i.chain});const e=i.stats.luck,n=Ti[t.kind];if(Qt(i,{t:"kill",x:t.x,y:t.y,a:t.r,b:t.elite?1:0,s:t.kind}),t.noEss||wl(i,Ef(i.levels,t.ess,i.chain)),jn(i,"mote",t.x,t.y,t.xp),t.kind==="warden"){i.bossesKilled++,i.bossAlive=!1,Qt(i,{t:"bossDown",x:t.x,y:t.y,a:t.tier});for(let a=0;a<6;a++)jn(i,"mote",t.x,t.y,t.xp/6,60);for(let a=0;a<15*t.tier;a++)jn(i,"shard",t.x,t.y,1,70);jn(i,"chest",t.x,t.y,1,20);for(const a of i.enemies.list)a.alive&&a.kind!=="warden"&&a.t<8&&a.kind==="swarm"&&(a.alive=!1,i.kills++,i.killsBy.swarm=(i.killsBy.swarm??0)+1,jn(i,"mote",a.x,a.y,a.xp),Qt(i,{t:"kill",x:a.x,y:a.y,a:a.r,b:0,s:"swarm"}));t.tier>=4&&(i.state="won",i.winReason="Final Warden destroyed",Qt(i,{t:"win",x:t.x,y:t.y}));return}if(t.kind==="cleaver")for(let a=0;a<2&&!(i.enemies.count>=160);a++){const o=sn(i.rng)*Math.PI*2,l=tr(i,"splitlet",t.x+Math.cos(o)*10,t.y+Math.sin(o)*10);l.kx=Math.cos(o)*160,l.ky=Math.sin(o)*160}const s=t.elite?1:n.shard*(1+e);Br(i.rng,s)&&jn(i,"shard",t.x,t.y,1),t.elite&&Br(i.rng,.5)&&jn(i,"shard",t.x,t.y,1);const r=t.elite?.08:.0035*(1+e);Br(i.rng,r)&&jn(i,"chest",t.x,t.y,1)}function Ta(i,t,e){const n=i.player;if(t.hasAim)return{x:t.aimX,y:t.aimY,e:as(i,t.aimX,t.aimY,120)};const s=as(i,n.x,n.y,e);return s?{x:s.x,y:s.y,e:s}:null}function sp(i,t,e){const n=i.player,s=i.levels,r=i.stats.cdMul,a=i.stats.dmgMul;if(n.pulseCd-=e,n.homingCd-=e,n.lanceCd-=e,n.chainCd-=e,n.pulseCd<=0){const o=Ta(i,t,560);if(o){const l=Math.atan2(o.y-n.y,o.x-n.x),c=s.pulse>=5?3:s.pulse>=3?2:1,h=(8+2.5*(s.pulse-1))*a;for(let u=0;u<c;u++)Mo(i,n.x+Math.cos(l)*14,n.y+Math.sin(l)*14,l+(u-(c-1)/2)*.14,520,h,1.1,0,0,!1);n.facing=l,Qt(i,{t:"shot",x:n.x,y:n.y,a:0}),n.pulseCd=.55*r}else n.pulseCd=.1}if(s.homing>0&&n.homingCd<=0){const o=Ta(i,t,560);if(o){const l=1+Math.floor((s.homing-1)/2),c=(11+3*s.homing)*a,h=Ei(s,"seekerLance")?2:0,u=Math.atan2(o.y-n.y,o.x-n.x);for(let d=0;d<l;d++)Mo(i,n.x,n.y,u+(d-(l-1)/2)*.7+(l===1?.5:0),300,c,2.5,1,h,!0);Qt(i,{t:"shot",x:n.x,y:n.y,a:1}),n.homingCd=1.6*r}else n.homingCd=.2}if(s.pierce>0&&n.lanceCd<=0){const o=Ta(i,t,520);if(o){const l=Math.atan2(o.y-n.y,o.x-n.x),c=s.pierce>=4?2:1,h=(16+6*s.pierce)*a*(Ei(s,"seekerLance")?1.25:1);for(let u=0;u<c;u++)rp(i,l+(c===2?u===0?-.12:.12:0),h);n.lanceCd=2*r}else n.lanceCd=.2}if(s.chain>0&&n.chainCd<=0){const o=t.hasAim?as(i,t.aimX,t.aimY,160):as(i,n.x,n.y,400);o?(ap(i,o),n.chainCd=1.7*r):n.chainCd=.2}}function rp(i,t,e){const n=i.player,s=520,r=Math.cos(t),a=Math.sin(t);for(const o of i.enemies.list){if(!o.alive)continue;const l=o.x-n.x,c=o.y-n.y,h=l*r+c*a;if(h<0||h>s+o.r)continue;Math.abs(l*-a+c*r)<=9+o.r&&ms(i,o,e)}Qt(i,{t:"beam",x:n.x,y:n.y,a:n.x+r*s,b:n.y+a*s})}function ap(i,t){const e=i.player,n=i.levels,s=Ei(n,"leechArc"),r=2+n.chain+(s?2:0),a=(10+3.5*n.chain)*i.stats.dmgMul,o=[],l=[e.x,e.y];let c=t;for(let h=0;h<=r&&c;h++){const u=c;l.push(u.x,u.y),o.push(u.id);const d=u.x,f=u.y;ms(i,u,a*Math.pow(.85,h)),s&&wl(i,1),c=as(i,d,f,150,o)}Qt(i,{t:"arc",x:e.x,y:e.y,pts:l})}function op(i,t){const e=i.player,n=i.levels;if(n.orbit<=0)return;e.orbitAngle+=3.2*t;const s=n.orbit+1,r=Ei(n,"bladedField")&&e.fieldOn,a=r?e.fieldR+10:64,o=(6+2.5*n.orbit)*i.stats.dmgMul*(r?1.6:1),l=i.scratch;for(let c=0;c<s;c++){const h=e.orbitAngle+c/s*Math.PI*2,u=e.x+Math.cos(h)*a,d=e.y+Math.sin(h)*a;i.grid.query(u,d,14,l);for(const f of l)if(!(!f.alive||f.bladeCd>0)&&!(Math.hypot(f.x-u,f.y-d)>f.r+10)){if(Fu(f,u,d)){Qt(i,{t:"shieldBlock",x:u,y:d}),f.bladeCd=.2;continue}f.bladeCd=.35,ms(i,f,o,u,d)}}}function lp(i,t){const e=i.player,n=i.scratch,s=i.bullets.list;i.eBullets=0,i.pBullets=0;for(let r=s.length-1;r>=0;r--){const a=s[r];if(!a.alive){i.bullets.removeAt(r);continue}if(a.life-=t,a.life<=0||Vf(i.arena,a.x,a.y)){a.alive=!1,i.bullets.removeAt(r);continue}if(a.friendly){if(a.homing){const l=as(i,a.x,a.y,420,a.hits);if(l){const c=Math.atan2(a.vy,a.vx);let u=Math.atan2(l.y-a.y,l.x-a.x)-c;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;const d=Math.max(-a.turn*t,Math.min(a.turn*t,u)),f=Math.hypot(a.vx,a.vy);a.vx=Math.cos(c+d)*f,a.vy=Math.sin(c+d)*f}}a.x+=a.vx*t,a.y+=a.vy*t,i.grid.query(a.x,a.y,a.r,n);let o=!1;for(const l of n)if(!(!l.alive||a.hits.includes(l.id))&&!(Math.hypot(l.x-a.x,l.y-a.y)>l.r+a.r)){if(Fu(l,a.x,a.y)){Qt(i,{t:"shieldBlock",x:a.x,y:a.y}),o=!0;break}if(ms(i,l,a.dmg,a.x,a.y),a.pierce>0)a.pierce--,a.hits.push(l.id),a.hits.length>8&&a.hits.shift();else{o=!0;break}}if(o){a.alive=!1,i.bullets.removeAt(r);continue}i.pBullets++}else{a.x+=a.vx*t,a.y+=a.vy*t;let o=!1;if(e.fieldOn&&Math.hypot(a.x-e.x,a.y-e.y)<e.fieldR+a.r){const c=wf(a.dmg);e.reserve-=c,e.fieldSpent+=c,Qt(i,{t:"absorb",x:a.x,y:a.y}),o=!0}if(o||Math.hypot(a.x-e.x,a.y-e.y)<a.r+e.r*.8&&e.iframes<=0&&(Al(i,a.dmg,a.x-a.vx,a.y-a.vy),o=!0),o){a.alive=!1,i.bullets.removeAt(r);continue}i.eBullets++}}}function Tc(i,t){const e=i.levels,n=i.player;if(t<wu||e.detonation<=0)return;const s=Cf(t,e.detonation,i.stats.dmgMul),r=Rf(t);for(const a of i.enemies.list){if(!a.alive)continue;const o=Math.hypot(a.x-n.x,a.y-n.y);if(o<=r+a.r){const l=o||1;a.kx+=(a.x-n.x)/l*220,a.ky+=(a.y-n.y)/l*220,ms(i,a,s)}}for(const a of i.bullets.list)a.alive&&!a.friendly&&Math.hypot(a.x-n.x,a.y-n.y)<=r&&(a.alive=!1);if(Ei(e,"clusterBurst")){const a=4+2*e.detonation;for(let o=0;o<a;o++)Mo(i,n.x,n.y,o/a*Math.PI*2,260,s*.25,2,2,0,!0)}Ei(e,"voidReactor")&&wl(i,t*.25),i.detonations++,Qt(i,{t:"detonate",x:n.x,y:n.y,a:r,b:s})}function cp(i,t,e){const n=i.player,s=i.levels;n.detCd=Math.max(0,n.detCd-e);const r=oa(i.levels);if(s.siphon<=0){n.reserve=0,n.fieldOn=!1;return}if(n.reserve>r&&(n.reserve=r),t.toggleHold&&s.bulwark>0&&(n.hold=!n.hold),t.release&&n.detCd<=0&&s.detonation>0){const l=n.fieldSpent+n.reserve;l>=wu&&(n.reserve=0,n.fieldOn=!1,n.fieldSpent=0,n.detCd=1,Tc(i,l))}if(s.bulwark<=0)return;if(!n.fieldOn){!n.hold&&n.reserve>=.15*r&&(n.fieldOn=!0,n.fieldR=vc(n.reserve,s.bulwark),Qt(i,{t:"fieldUp",x:n.x,y:n.y}));return}if(n.hold){n.fieldOn=!1;return}const a=vc(n.reserve,s.bulwark);n.fieldR=a;const o=Tf(a)*e;if(n.reserve-=o,n.fieldSpent=Math.min(400,n.fieldSpent+o),n.fieldTick-=e,n.fieldTick<=0){n.fieldTick=.25;const l=Ei(s,"bladedField"),c=Af(n.reserve,s.bulwark,l)*i.stats.dmgMul,h=i.scratch;i.grid.query(n.x,n.y,a,h);for(const u of h){if(!u.alive)continue;const d=Math.hypot(u.x-n.x,u.y-n.y);if(d<a+u.r){const f=d||1;u.kx+=(u.x-n.x)/f*140,u.ky+=(u.y-n.y)/f*140,ms(i,u,c)}}}if(n.reserve<=0){n.reserve=0,n.fieldOn=!1,Qt(i,{t:"fieldBreak",x:n.x,y:n.y,a});const l=n.fieldSpent;n.fieldSpent=0,Tc(i,l)}}function hp(i,t,e,n,s,r){const a=s-e,o=r-n,l=a*a+o*o||1;let c=((i-e)*a+(t-n)*o)/l;return c=Math.max(0,Math.min(1,c)),Math.hypot(i-(e+c*a),t-(n+c*o))}function up(i,t){const e=i.player,n=i.hazards.list;for(let s=n.length-1;s>=0;s--){const r=n[s];if(r.t+=t,r.kind==="pool"){const a=r.t-r.tele;if(a>=r.life){i.hazards.removeAt(s);continue}a>=0&&(r.r=44+34*Math.min(1,a/r.life),r.tick-=t,r.tick<=0&&(r.tick=.25,Math.hypot(e.x-r.x,e.y-r.y)<r.r+e.r*.5&&np(i,r.dps*.25)))}else{if(r.t>r.tele+.35){i.hazards.removeAt(s);continue}r.t>=r.tele&&!r.hit&&hp(e.x,e.y,r.x,r.y,r.x2,r.y2)<r.width/2+e.r*.8&&Al(i,r.dps,e.x-1,e.y)&&(r.hit=!0)}}}function dp(i,t){const e=i.player,n=i.pickups.list,s=i.stats.pickup;for(let r=n.length-1;r>=0;r--){const a=n[r];a.t+=t;const o=e.x-a.x,l=e.y-a.y,c=Math.hypot(o,l)||1;if(!a.pulled&&c<s&&(a.pulled=!0),a.pulled){const h=320+(a.t>2?100:0);a.x+=o/c*h*t,a.y+=l/c*h*t}else a.x+=a.vx*t,a.y+=a.vy*t,a.vx*=.9,a.vy*=.9;c<e.r+8&&(a.kind==="mote"?(ku(i,a.v),Qt(i,{t:"mote",x:a.x,y:a.y})):a.kind==="shard"?(i.shardsCollected+=a.v,Qt(i,{t:"shard",x:a.x,y:a.y})):(i.pendingChests++,i.shardsCollected+=10,Qt(i,{t:"chest",x:a.x,y:a.y})),i.pickups.removeAt(r))}}function Cl(i,t=[]){const e=i.pendingLevels<=0&&i.pendingChests>0,n=If({levels:i.levels,hpFrac:i.player.hp/i.player.maxHp,luck:i.stats.luck,unlocked:new Set(i.meta.unlocked),levelUps:i.levelUps,sinceDefensive:i.sinceDefensive,chest:e,exclude:t},i.rng);i.choice={ids:n,chest:e},i.state="levelup"}function fp(i,t){const e=Xs[t],n=i.player;i.levels[t]++,i.picks.push(t),i.sinceDefensive=e.defensive?0:i.sinceDefensive+1;const s=n.maxHp;i.stats=Tu(i.levels,i.meta,i.levels.overcharge),n.maxHp=i.stats.maxHp,n.hp=Math.min(n.maxHp,n.hp+Math.max(0,n.maxHp-s)),t==="repair"&&(n.hp=Math.min(n.maxHp,n.hp+n.maxHp*.35)),t==="cache"&&(i.shardsCollected+=8),t==="siphon"&&i.levels.siphon===1&&(n.reserve=Math.min(oa(i.levels),n.reserve+10))}function Rl(i,t){if(i.state!=="levelup"||!i.choice)return!1;const e=i.choice.ids[t];if(!e)return!1;const n=i.choice.chest;return fp(i,e),i.levelUps++,n?i.pendingChests=Math.max(0,i.pendingChests-1):i.pendingLevels=Math.max(0,i.pendingLevels-1),i.choice=null,i.state="playing",(i.pendingLevels>0||i.pendingChests>0)&&Cl(i),!0}function Ou(i){if(i.state!=="levelup"||!i.choice||i.rerolls<=0)return!1;i.rerolls--;const t=i.choice.ids.slice();return Cl(i,t),!0}function pp(i,t,e){const n=i.player;let s=t.mx,r=t.my;const a=Math.hypot(s,r);a>1&&(s/=a,r/=a),n.vx=s*i.stats.speed+n.kvx,n.vy=r*i.stats.speed+n.kvy;const o=Math.max(0,1-8*e);n.kvx*=o,n.kvy*=o,n.x+=n.vx*e,n.y+=n.vy*e,la(i.arena,n,n.r),a>.1&&(n.facing=Math.atan2(r,s)),n.iframes>0&&(n.iframes-=e),n.flash>0&&(n.flash-=e),i.stats.regen>0&&n.hp<n.maxHp&&(n.hp=Math.min(n.maxHp,n.hp+i.stats.regen*e))}function mp(i){const t=i.scratch;for(const e of i.enemies.list)if(!(!e.alive||e.kind==="warden")){i.grid.query(e.x,e.y,e.r*2,t);for(const n of t){if(n===e||!n.alive||n.id<e.id||n.kind==="warden")continue;const s=n.x-e.x,r=n.y-e.y,a=(e.r+n.r)*.9,o=s*s+r*r;if(o<a*a&&o>1e-4){const l=Math.sqrt(o),c=(a-l)*.25,h=s/l,u=r/l;e.x-=h*c,e.y-=u*c,n.x+=h*c,n.y+=u*c}}}}function gp(i){const t=i.player,e=i.scratch;i.grid.query(t.x,t.y,24,e);for(const n of e)n.alive&&Math.hypot(n.x-t.x,n.y-t.y)<n.r+t.r*.8&&Al(i,n.dmg,n.x,n.y)&&(n.kx-=(t.x-n.x)/(n.r+1)*40)}function bo(i,t){if(i.state!=="playing"){i.state==="dead"&&(i.deathTimer+=Kr);return}const e=Kr;if(i.tick++,i.time+=e,pp(i,t,e),Qf(i,e),i.chainTimer>0&&(i.chainTimer-=e,i.chainTimer<=0&&(i.chain=0)),i.arena==="foundry"&&i.wave>=3&&(i.laneTimer-=e,i.laneTimer<=0)){i.laneTimer=14;const a=sn(i.rng)<.5;Pu(i,i.player.x+Ws(i.rng,-200,200),i.player.y+Ws(i.rng,-200,200),a,16)}for(const a of i.enemies.list)a.alive&&Wf(i,a,e);i.grid.rebuild(i.enemies.list),mp(i),sp(i,t,e),op(i,e),cp(i,t,e),lp(i,e),up(i,e),gp(i),dp(i,e),i.pendingXp>0&&(ku(i,i.pendingXp),i.pendingXp=0);const n=i.enemies.list;for(let a=n.length-1;a>=0;a--)n[a].alive||i.enemies.removeAt(a);const s=i.pickups.list;for(let a=s.length-1;a>=0;a--)s[a].alive||i.pickups.removeAt(a);const r=i.hazards.list;for(let a=r.length-1;a>=0;a--)r[a].alive||i.hazards.removeAt(a);i.state==="playing"&&(i.time>=Au?(i.state="won",i.winReason="Survived the full run",Qt(i,{t:"win",x:i.player.x,y:i.player.y})):(i.pendingLevels>0||i.pendingChests>0)&&Cl(i))}function vp(i){return i>=4500?"S":i>=3e3?"A":i>=1800?"B":i>=900?"C":"D"}function _p(i){const t=i.state==="won",e=Math.floor(i.time),n=Math.floor(i.time/20),s=Math.floor(i.kills/40),r=10*i.bossesKilled,a=t?100:0,o=Math.floor(i.shardsCollected),l=i.kills+2*e+250*i.bossesKilled+i.player.level*20+(t?1500:0);return{won:t,time:e,wave:i.wave,kills:i.kills,killsBy:{...i.killsBy},damage:Math.round(i.damageDealt),level:i.player.level,picks:i.picks.slice(),bosses:i.bossesKilled,shardsCollected:o,shardsTime:n,shardsKills:s,shardsBosses:r,shardsWin:a,shardsTotal:o+n+s+r+a,score:l,rating:vp(l),maxChain:i.maxChain,detonations:i.detonations}}const Bu=[{id:"w_homing",name:"Seeker Swarm",desc:"Unlocks homing missiles in the upgrade pool. Pairs with Lance Beam and Detonation.",cost:[40],group:"weapon"},{id:"w_pierce",name:"Lance Beam",desc:"Unlocks the piercing beam. Pairs with Seeker Swarm.",cost:[60],group:"weapon"},{id:"w_chain",name:"Chain Arc",desc:"Unlocks lightning that jumps between enemies. Pairs with Siphon.",cost:[90],group:"weapon"},{id:"b_hp",name:"Hull Plating",desc:"Start every run with +10 max HP per tier.",vars:{hp:10},cost:[50,90,140],group:"bonus"},{id:"b_speed",name:"Thruster Tuning",desc:"Start every run with +4% move speed per tier.",vars:{pct:4},cost:[60,110],group:"bonus"},{id:"b_luck",name:"Lucky Charm",desc:"Start every run with +0.1 luck per tier.",vars:{luck:.1},cost:[70,120],group:"bonus"},{id:"b_reroll",name:"Spare Circuit",desc:"One extra reroll of upgrade cards each run.",cost:[80],group:"bonus"},{id:"s_siphon",name:"Primed Siphon",desc:"Start every run with Siphon level 1 already installed.",vars:{level:1},cost:[120],group:"start"},{id:"a_foundry",name:"Arena: Ring Foundry",desc:"A circular arena with periodic lightning lanes.",cost:[150],group:"arena"}];function hn(i,t){return i[t]??0}function Pl(i,t){const e=hn(i,t.id);return e>=t.cost.length?null:t.cost[e]}function zu(i,t,e){const n=Pl(i,e);return n!==null&&t>=n}function xp(i,t,e){const n=Bu.find(r=>r.id===e);if(!n||!zu(i,t,n))return null;const s=Pl(i,n)??0;return{owned:{...i,[e]:hn(i,e)+1},shards:t-s}}function Hu(i,t){return t==="hollow"||hn(i,"a_foundry")>0}function Vu(i,t){const e=Iu(),n=new Set(e.unlocked);return hn(i,"w_homing")&&n.add("homing"),hn(i,"w_pierce")&&n.add("pierce"),hn(i,"w_chain")&&n.add("chain"),{unlocked:[...n],hp:10*hn(i,"b_hp"),speed:.04*hn(i,"b_speed"),luck:.1*hn(i,"b_luck"),rerolls:1+hn(i,"b_reroll"),startSiphon:hn(i,"s_siphon")>0,arena:Hu(i,t)?t:"hollow"}}const Gu=Object.freeze({red:"#E30016",wine:"#72151D",bone:"#F1EDE7",ink:"#030303",white:"#FFFFFF"});function Eo(i){let t=String(i).replace("#","").trim();(t.length===3||t.length===4)&&(t=[...t].map(n=>n+n).join(""));const e=parseInt(t.slice(0,6),16);return[e>>16&255,e>>8&255,e&255]}function yp([i,t,e]){const n=s=>Math.max(0,Math.min(255,Math.round(s))).toString(16).padStart(2,"0");return`#${n(i)}${n(t)}${n(e)}`.toUpperCase()}function Qi(i,t,e){const n=Eo(i),s=Eo(t);return yp(n.map((r,a)=>r+(s[a]-r)*e))}function Bt(i,t){const[e,n,s]=Eo(i);return`rgba(${e}, ${n}, ${s}, ${t})`}const{red:Mp,wine:Sp,bone:bp,ink:Ep,white:Tp}=Gu,wp=Object.freeze({night:["ink","wine",.16],dusk:["ink","wine",.42],mesa:["wine","ink",.38],ember:["wine","red",.5],rose:["red","bone",.45],blush:["red","bone",.78],tan:["bone","wine",.24],saddle:["bone","wine",.52],umber:["wine","ink",.62],smoke:["bone","ink",.55],ash:["bone","ink",.32]}),wc={red:Mp,wine:Sp,bone:bp,ink:Ep,white:Tp},Ap=Object.freeze(Object.fromEntries(Object.entries(wp).map(([i,[t,e,n]])=>[i,Qi(wc[t],wc[e],n)]))),nt=Object.freeze({...Gu,...Ap}),wa=Object.freeze({bg:nt.night,bgDeep:nt.ink,bgHorizon:nt.dusk,surface:Qi(nt.night,nt.wine,.22),surfaceRaised:Qi(nt.night,nt.wine,.38),fg:nt.bone,fgStrong:nt.white,fgSecondary:nt.ash,fgMuted:nt.smoke,accent:nt.red,accentDeep:nt.wine,accentSoft:nt.rose,line:nt.ember,paper:nt.bone,paperShade:nt.tan,paperInk:Qi(nt.ink,nt.wine,.3),paperLine:nt.saddle,player:nt.bone,hostile:nt.red,collectible:nt.rose,world:nt.tan,quiet:Qi(nt.dusk,nt.ash,.25)});Object.freeze({neutral:[nt.ink,nt.night,nt.umber,nt.smoke,nt.tan,nt.bone,nt.white],red:[nt.ink,nt.wine,nt.ember,nt.red,nt.rose,nt.blush],moon:[nt.ink,nt.dusk,nt.saddle,nt.tan,nt.bone,nt.white],star:[nt.ink,nt.wine,nt.red,nt.rose,nt.blush],earth:[nt.ink,nt.umber,nt.mesa,nt.saddle,nt.tan,nt.bone],wine:[nt.ink,nt.night,nt.wine,nt.ember,nt.rose]});const A={ink:nt.ink,night:nt.night,dusk:nt.dusk,mesa:nt.mesa,umber:nt.umber,wine:nt.wine,ember:nt.ember,red:nt.red,rose:nt.rose,blush:nt.blush,tan:nt.tan,saddle:nt.saddle,bone:nt.bone,white:nt.white,ash:nt.ash,smoke:nt.smoke,quiet:wa.quiet,surface:wa.surface,surfaceRaised:wa.surfaceRaised,scarlet:Qi(nt.red,nt.ember,.45)},Ys={title:'"Rye", "Zilla Slab", Georgia, serif',slab:'"Zilla Slab", Georgia, serif'},ri=Object.freeze([{code:"hy",native:"Հայերեն",english:"Armenian",dir:"ltr",primary:!0},{code:"ru",native:"Русский",english:"Russian",dir:"ltr",primary:!0},{code:"en",native:"English",english:"English",dir:"ltr",primary:!0},{code:"es",native:"Español",english:"Spanish",dir:"ltr"},{code:"fr",native:"Français",english:"French",dir:"ltr"},{code:"de",native:"Deutsch",english:"German",dir:"ltr"},{code:"pt",native:"Português",english:"Portuguese",dir:"ltr"},{code:"it",native:"Italiano",english:"Italian",dir:"ltr"},{code:"tr",native:"Türkçe",english:"Turkish",dir:"ltr"},{code:"zh-CN",native:"简体中文",english:"Chinese (Simplified)",dir:"ltr"},{code:"ja",native:"日本語",english:"Japanese",dir:"ltr"},{code:"ko",native:"한국어",english:"Korean",dir:"ltr"},{code:"ar",native:"العربية",english:"Arabic",dir:"rtl"},{code:"hi",native:"हिन्दी",english:"Hindi",dir:"ltr"},{code:"uk",native:"Українська",english:"Ukrainian",dir:"ltr"}]),Hn="en",Ac=Object.freeze(ri.map(i=>i.code)),Wu="mw:lang";function ns(i){if(!i)return null;const t=String(i).trim(),e=Ac.find(s=>s.toLowerCase()===t.toLowerCase());if(e)return e;const n=t.toLowerCase().split(/[-_]/)[0];return n==="zh"?/tw|hk|mo|hant/i.test(t)?null:"zh-CN":Ac.find(s=>s.toLowerCase()===n)??null}function Cp(i){return ri.find(t=>t.code===i)??ri.find(t=>t.code===Hn)}const Rp=new Set(["zero","one","two","few","many","other"]),Ll=new Map,Zr=new Map,To=new Set,wo=new Set;let An=Hn,Xu="common",Cc=null;const Jr=(i,t)=>`${i}|${t}`,Pp=i=>ns(i.split("/").pop().replace(/\.json$/,""));function Ao(i,t){const e=new Map;for(const[n,s]of Object.entries(t)){const r=Pp(n);r&&e.set(r,s)}Ll.set(i,e)}async function Rc(i,t){if(Zr.has(Jr(i,t)))return;const e=Ll.get(i)?.get(t);if(!e)return;const n=await e();Zr.set(Jr(i,t),n.default??n)}const qu=i=>Promise.all([...Ll.keys()].flatMap(t=>[Rc(t,Hn),Rc(t,i)]));function Lp(){try{const t=ns(new URLSearchParams(location.search).get("lang"));if(t)return t}catch{}try{const t=ns(localStorage.getItem(Wu));if(t)return t}catch{}const i=typeof navigator<"u"?[...navigator.languages??[],navigator.language]:[];for(const t of i){const e=ns(t);if(e)return e}return Hn}function Yu(i){if(typeof document>"u")return;const t=document.documentElement;t.lang=i,t.dir=Cp(i).dir,t.dataset.lang=i}function Dp(i={}){for(const[e,n]of Object.entries(i.namespaces??{}))Ao(e,n);i.defaultNamespace&&(Xu=i.defaultNamespace);const t=ns(i.lang)??Lp();return Cc=qu(t).then(()=>{An=t,Yu(t)}),Cc}const Aa=()=>An;async function $u(i){const t=ns(i);if(t){await qu(t),An=t;try{localStorage.setItem(Wu,t)}catch{}Yu(t);for(const e of[...To])try{e(t)}catch(n){console.error(n)}}}function ca(i){return To.add(i),()=>To.delete(i)}function Pc(i,t){if(!i)return;if(t in i)return i[t];let e=i;for(const n of t.split("."))if(e&&typeof e=="object"&&n in e)e=e[n];else return;return e}const Ip=i=>!!i&&typeof i=="object"&&"other"in i&&Object.keys(i).every(t=>Rp.has(t)),Lc=new Map;function Up(i,t){let e=Lc.get(i);return e||(e=new Intl.PluralRules(i),Lc.set(i,e)),e.select(t)}function Dc(i,t){return t?i.replace(/\{(\w+)\}/g,(e,n)=>{if(!(n in t))return e;const s=t[n];return typeof s=="number"?Qr(s,Math.abs(s)>=1e4?{}:{useGrouping:!1}):String(s)}):i}function Ic(i,t,e){if(typeof t=="string")return Dc(t,e);if(Ip(t)){const n=Number(e?.count??0),s=t[Up(i,n)]??t.other;return Dc(s,e)}}function Uc(i,t){const e=`${t}:${i}`;wo.has(e)||(wo.add(e),t===Hn&&console.warn(`[i18n] missing key "${i}"`))}function Mn(i,t){const e=i.indexOf(":"),n=e>0?i.slice(0,e):Xu,s=e>0?i.slice(e+1):i,r=Ic(An,Pc(Zr.get(Jr(n,An)),s),t);if(r!==void 0)return r;An!==Hn&&Uc(`${n}:${s}`,An);const a=Ic(Hn,Pc(Zr.get(Jr(n,Hn)),s),t);return a!==void 0?a:(Uc(`${n}:${s}`,Hn),s)}function Np(i){return(t,e)=>Mn(t.includes(":")?t:`${i}:${t}`,e)}const Nc=new Map;function Qr(i,t={}){const e=`${An}|${JSON.stringify(t)}`;let n=Nc.get(e);return n||(n=new Intl.NumberFormat(An,t),Nc.set(e,n)),n.format(i)}typeof window<"u"&&(window.__i18n={get lang(){return An},missing:wo,locales:ri,setLang:$u,t:Mn});const ta=new WeakMap,Co=new Set;let Hr=null;const Dl=new Map;function Il(i){let t=ta.get(i);return t||(t={},ta.set(i,t),Co.add(new WeakRef(i))),t}function ha(i,t){if(t.text&&(i.textContent=Mn(t.text.key,t.text.params)),t.html&&i instanceof Element&&(i.innerHTML=Mn(t.html.key,t.html.params)),t.attrs&&i instanceof Element)for(const[e,n]of t.attrs)i.setAttribute(e,Mn(n.key,n.params))}function ua(i,t,e){const n=Il(i);return n.text={key:t,params:e},n.html=void 0,ha(i,n),i}function ju(i,t,e){const n=Il(i);return n.html={key:t,params:e},n.text=void 0,ha(i,n),i}function Ku(i,t,e,n){const s=Il(i);return(s.attrs??(s.attrs=new Map)).set(t,{key:e,params:n}),ha(i,s),i}function Ca(i){ta.delete(i)}function Fp(i,t){Hr={key:i,params:t},document.title=Mn(i,t)}function kp(i,t,e){Dl.set(i,{key:t,params:e}),Zu(i)}function Zu(i){const t=Dl.get(i);if(!t)return;const e=document.querySelector(`meta[name="${i}"], meta[property="${i}"]`);e&&(e.content=Mn(t.key,t.params))}function Op(i){const t=i.getAttribute("data-i18n-params");if(t)try{return JSON.parse(t)}catch{return}}function Bp(i=document){const t=i instanceof Element?[i,...i.querySelectorAll("*")]:[...i.querySelectorAll("*")];for(const e of t){const n=e.getAttribute("data-i18n"),s=e.getAttribute("data-i18n-html"),r=e.getAttribute("data-i18n-attr");if(!n&&!s&&!r)continue;const a=Op(e);if(n&&ua(e,n,a),s&&ju(e,s,a),r)for(const o of r.split(";")){const l=o.indexOf(":");l>0&&Ku(e,o.slice(0,l).trim(),o.slice(l+1).trim(),a)}}}function zp(){for(const i of[...Co]){const t=i.deref(),e=t&&ta.get(t);if(!t||!e){Co.delete(i);continue}ha(t,e)}Hr&&(document.title=Mn(Hr.key,Hr.params));for(const i of Dl.keys())Zu(i)}typeof window<"u"&&ca(zp);const Ui=(i,t,e,n=-90)=>{const s=[];for(let r=0;r<10;r++){const a=(n+r*36)*Math.PI/180,o=r%2?e*.4:e;s.push(`${(i+o*Math.cos(a)).toFixed(2)},${(t+o*Math.sin(a)).toFixed(2)}`)}return`<polygon points="${s.join(" ")}"/>`},cr=(i,t,e)=>`<rect width="30" height="20" fill="${i}"/><rect y="6.67" width="30" height="6.67" fill="${t}"/><rect y="13.33" width="30" height="6.67" fill="${e}"/>`,Fc=(i,t,e)=>`<rect width="30" height="20" fill="${t}"/><rect width="10" height="20" fill="${i}"/><rect x="20" width="10" height="20" fill="${e}"/>`,Ro={hy:cr("#D90012","#0033A0","#F2A800"),ru:cr("#FFFFFF","#0039A6","#D52B1E"),en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>',es:'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',fr:Fc("#002395","#FFFFFF","#ED2939"),de:cr("#000000","#DD0000","#FFCE00"),pt:'<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>',it:Fc("#009246","#FFFFFF","#CE2B37"),tr:`<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${Ui(17.6,10,2.4,180)}</g>`,"zh-CN":`<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${Ui(5,5,3)}${Ui(10,2,1,-60)}${Ui(12,4,1,-80)}${Ui(12,7,1,-100)}${Ui(10,9,1,-120)}</g>`,ja:'<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',ko:'<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>',ar:'<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>',hi:`${cr("#FF9933","#FFFFFF","#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,uk:'<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>'};function kc(i,{width:t=21,height:e=14,title:n=""}={}){const s=Ro[i]??Ro.en,r=n?`<title>${n}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${t}" height="${e}" role="img" aria-hidden="${n?"false":"true"}">${r}<clipPath id="f-${i}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${i})">${s}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`}Object.freeze(Object.keys(Ro));const Hp=`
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
`,Vp='<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',Gp='<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let Oc=!1,Wp=0;function Xp(){if(Oc||typeof document>"u")return;Oc=!0;const i=document.createElement("style");i.id="lsw-style",i.textContent=Hp,document.head.append(i)}function Ra(i,t={}){Xp();const e=`lsw-${++Wp}`,n=document.createElement("div");n.className=`lsw${t.className?` ${t.className}`:""}`,n.dataset.variant=t.variant??"pill",n.dataset.placement=t.placement??"down",n.dataset.align=t.align??"end",n.setAttribute("translate","no");const s=document.createElement("button");s.type="button",s.className="lsw-btn",s.setAttribute("aria-haspopup","listbox"),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",`${e}-list`);const r=document.createElement("ul");r.className="lsw-list",r.id=`${e}-list`,r.setAttribute("role","listbox"),r.tabIndex=-1;const a=ri.map((v,x)=>{const T=document.createElement("li");return T.className="lsw-opt",T.id=`${e}-${v.code}`,T.setAttribute("role","option"),T.setAttribute("lang",v.code),T.setAttribute("dir",v.dir),T.dataset.code=v.code,T.innerHTML=`${kc(v.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${Gp}`,T.querySelector(".lsw-native").textContent=v.native,T.querySelector(".lsw-english").textContent=v.english,T.addEventListener("click",()=>m(v.code)),T.addEventListener("pointermove",()=>u(x,!1)),T}),o=ri.filter(v=>v.primary).length;a.forEach((v,x)=>{if(r.append(v),x===o-1){const T=document.createElement("li");T.className="lsw-sep",T.setAttribute("role","presentation"),r.append(T)}}),n.append(s,r),i.append(n);let l=!1,c=0;function h(){const v=Aa(),x=ri.find(w=>w.code===v),T=t.variant==="compact"?`<span class="lsw-code">${v.split("-")[0]}</span>`:`<span class="lsw-name" lang="${v}"></span>`;s.innerHTML=`${kc(v)}${T}${Vp}`,s.querySelector(".lsw-name")?.append(x.native),s.setAttribute("aria-label",`${Mn("common:language.label")}: ${x.native}`),s.title=Mn("common:language.change"),r.setAttribute("aria-label",Mn("common:language.label"));for(const w of a)w.setAttribute("aria-selected",String(w.dataset.code===v))}function u(v,x=!0){c=(v+a.length)%a.length,a.forEach((T,w)=>w===c?T.setAttribute("data-focus",""):T.removeAttribute("data-focus")),r.setAttribute("aria-activedescendant",a[c].id),x&&a[c].scrollIntoView({block:"nearest"})}function d(v,x=!0){l!==v&&(l=v,s.setAttribute("aria-expanded",String(l)),l?(n.setAttribute("data-open",""),u(Math.max(0,a.findIndex(T=>T.dataset.code===Aa()))),r.focus({preventScroll:!0}),document.addEventListener("pointerdown",f,!0)):(n.removeAttribute("data-open"),document.removeEventListener("pointerdown",f,!0),x&&s.focus({preventScroll:!0})))}function f(v){n.contains(v.target)||d(!1,!1)}function m(v){d(!1),v!==Aa()&&$u(v)}const _=v=>v.stopPropagation();n.addEventListener("keyup",_),s.addEventListener("click",()=>d(!l)),s.addEventListener("keydown",v=>{v.stopPropagation(),(v.key==="ArrowDown"||v.key==="ArrowUp")&&(v.preventDefault(),d(!0))});let g="",p=0;r.addEventListener("keydown",v=>{switch(v.stopPropagation(),v.key){case"ArrowDown":v.preventDefault(),u(c+1);break;case"ArrowUp":v.preventDefault(),u(c-1);break;case"Home":v.preventDefault(),u(0);break;case"End":v.preventDefault(),u(a.length-1);break;case"Enter":case" ":v.preventDefault(),m(a[c].dataset.code);break;case"Escape":v.preventDefault(),d(!1);break;case"Tab":d(!1,!1);break;default:if(v.key.length===1&&!v.ctrlKey&&!v.metaKey&&!v.altKey){const x=performance.now();g=x-p>700?v.key.toLowerCase():g+v.key.toLowerCase(),p=x;const T=ri.findIndex(w=>w.native.toLowerCase().startsWith(g)||w.english.toLowerCase().startsWith(g)||w.code.toLowerCase().startsWith(g));T>=0&&u(T)}}}),h();const M=ca(h);return()=>{M(),document.removeEventListener("pointerdown",f,!0),n.remove()}}const qp=`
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
`;if(typeof document<"u"&&!document.getElementById("i18n-typography")){const i=document.createElement("style");i.id="i18n-typography",i.textContent=qp,document.head.prepend(i)}function Yp(i){const t=typeof document<"u"?getComputedStyle(document.documentElement).getPropertyValue("--i18n-fallback").trim():"";return t?`${i}, ${t}`:i}const $p=Object.assign({"../locales/common/ar.json":()=>oe(()=>import("./ar-zUXRTJsN.js"),[],import.meta.url),"../locales/common/de.json":()=>oe(()=>import("./de-BeP7f2kb.js"),[],import.meta.url),"../locales/common/en.json":()=>oe(()=>import("./en-BOwkj4Z-.js"),[],import.meta.url),"../locales/common/es.json":()=>oe(()=>import("./es-xAeaPNVF.js"),[],import.meta.url),"../locales/common/fr.json":()=>oe(()=>import("./fr-BA7svgP9.js"),[],import.meta.url),"../locales/common/hi.json":()=>oe(()=>import("./hi-CF1glos2.js"),[],import.meta.url),"../locales/common/hy.json":()=>oe(()=>import("./hy-Sk03C4kV.js"),[],import.meta.url),"../locales/common/it.json":()=>oe(()=>import("./it-BEHj9Pnh.js"),[],import.meta.url),"../locales/common/ja.json":()=>oe(()=>import("./ja-DZo6TSuj.js"),[],import.meta.url),"../locales/common/ko.json":()=>oe(()=>import("./ko-B4g5RuwU.js"),[],import.meta.url),"../locales/common/pt.json":()=>oe(()=>import("./pt-RqQvNGyl.js"),[],import.meta.url),"../locales/common/ru.json":()=>oe(()=>import("./ru-B5TwxW41.js"),[],import.meta.url),"../locales/common/tr.json":()=>oe(()=>import("./tr-CpcU-Yt3.js"),[],import.meta.url),"../locales/common/uk.json":()=>oe(()=>import("./uk-Cbae7HG-.js"),[],import.meta.url),"../locales/common/zh-CN.json":()=>oe(()=>import("./zh-CN-CSItBRcm.js"),[],import.meta.url)});async function jp(i){Ao("common",$p);for(const[e,n]of Object.entries(i.extra??{}))Ao(e,n);await Dp({namespaces:{[i.ns]:i.files},defaultNamespace:i.ns}),Bp(document);const t=document.getElementById("arcade-back");t&&(ua(t,"common:nav.arcadeShort"),Ku(t,"aria-label","common:nav.backToArcade"))}const Ju="void-survivor",rt=Np(Ju);function Re(i){return Qr(i,Math.abs(i)>=1e4?{}:{useGrouping:!1})}const Bc={minimumIntegerDigits:2,useGrouping:!1};function Qu(i){const t=Math.max(0,Math.floor(i));return`${Qr(Math.floor(t/60),Bc)}:${Qr(t%60,Bc)}`}const Ds=new Map;ca(()=>Ds.clear());function Ji(i){let t=Ds.get(i);return t===void 0&&(Ds.size>256&&Ds.clear(),t=Yp(i),Ds.set(i,t)),t}const Pa=700,Kp=40,Zp=40,Jp=24,Qp=12;class tm{constructor(){$(this,"particles",[]);$(this,"pi",0);$(this,"pops",[]);$(this,"rings",[]);$(this,"beams",[]);$(this,"shocks",[]);$(this,"flares",[]);$(this,"trauma",0);$(this,"flash",0);$(this,"flashColor","#ffffff");$(this,"banner","");$(this,"bannerLife",0);$(this,"bannerColor","#ffffff");$(this,"slow",0);$(this,"kills",0);$(this,"fieldPulse",0);$(this,"budget",1);for(let t=0;t<Pa;t++)this.particles.push({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,spin:0,life:0,max:1,size:2,color:"#ffffff",kind:0})}reset(){for(const t of this.particles)t.alive=!1;this.pops.length=0,this.rings.length=0,this.beams.length=0,this.shocks.length=0,this.flares.length=0,this.trauma=0,this.flash=0,this.bannerLife=0,this.slow=0,this.fieldPulse=0}burst(t,e,n,s,r,a=.5,o=2.5,l=0,c=8){const h=Math.max(n>0?1:0,Math.round(n*this.budget));for(let u=0;u<h;u++){const d=this.particles[this.pi];this.pi=(this.pi+1)%Pa;const f=Math.random()*Math.PI*2,m=r*(.3+Math.random()*.7);d.alive=!0,d.x=t,d.y=e,d.z=c,d.vx=Math.cos(f)*m,d.vy=Math.sin(f)*m,d.vz=(l===1?140:60)+Math.random()*r*.7,d.rx=Math.random()*6.28,d.ry=Math.random()*6.28,d.spin=(Math.random()-.5)*18,d.life=d.max=a*(.6+Math.random()*.6),d.size=o*(.6+Math.random()*.8),d.color=s,d.kind=l}}ember(t,e,n){const s=this.particles[this.pi];this.pi=(this.pi+1)%Pa,s.alive=!0,s.x=t+(Math.random()-.5)*8,s.y=e+(Math.random()-.5)*8,s.z=6+Math.random()*8,s.vx=(Math.random()-.5)*30,s.vy=(Math.random()-.5)*30,s.vz=20+Math.random()*40,s.rx=s.ry=0,s.spin=0,s.life=s.max=.35+Math.random()*.2,s.size=2.2,s.color=n,s.kind=0}ring(t,e,n,s,r,a,o=3){this.rings.length>=Zp&&this.rings.shift(),this.rings.push({x:t,y:e,r:n,grow:s,life:r,max:r,color:a,w:o})}beam(t,e,n,s,r=!1){this.beams.length>=Jp&&this.beams.shift(),this.beams.push({pts:t,life:e,max:e,color:n,w:s,jagged:r})}flare(t,e,n,s,r,a=600,o=90){this.flares.length>=Qp&&this.flares.shift(),this.flares.push({x:t,y:e,h:o,color:n,power:s,life:r,max:r,range:a})}shock(t,e,n,s=.55){this.shocks.length>=4&&this.shocks.shift(),this.shocks.push({x:t,y:e,r:0,maxR:n,life:s,max:s})}pop(t,e,n,s,r=!1){this.pops.length>=Kp&&this.pops.shift(),this.pops.push({x:t+(Math.random()-.5)*14,y:e-8,text:n,life:.7,color:s,big:r})}announce(t,e="#ffffff",n=2.2){this.banner=t,this.bannerLife=n,this.bannerColor=e}handle(t,e){const n=e.reducedFlash,s=n?.5:1,r=a=>{e.shake&&(this.trauma=Math.min(1,this.trauma+a))};for(const a of t.events)switch(a.t){case"hit":{this.burst(a.x,a.y,3,A.bone,120,.25,2,0,12),e.numbers&&(a.a??0)>=1&&(this.pops.length<24||Math.random()<.4)&&this.pop(a.x,a.y,Re(Math.round(a.a??0)),A.bone);break}case"kill":{const o=a.s??"swarm",l=Ti[o]?.color??A.red,c=(a.b?20:8)*s;this.burst(a.x,a.y,Math.round(c*.6),l,200,.9,o==="cleaver"?5:3.5,1,12),this.burst(a.x,a.y,Math.round(c*.5),l,240,.4,2.2,0,12),(a.a??0)>30&&this.ring(a.x,a.y,10,260,.5,l,4);break}case"hurt":r(.45),!n&&!a.b&&(this.flash=Math.max(this.flash,.25)),this.flashColor=A.red,this.burst(t.player.x,t.player.y,14,A.red,200,.5,3,0,14),this.flare(t.player.x,t.player.y,A.red,.8,.25,400,60);break;case"mote":this.burst(a.x,a.y,2,A.rose,60,.25,2);break;case"shard":this.burst(a.x,a.y,6,A.rose,120,.4,2.5),this.pop(a.x,a.y,rt("fx.shard",{count:1}),A.rose,!0);break;case"chest":this.burst(a.x,a.y,24,A.rose,220,.7,3),this.ring(a.x,a.y,10,220,.6,A.rose),this.flare(a.x,a.y,A.rose,1.2,.6,500),this.announce(rt("fx.chestOpened"),A.rose,1.6);break;case"levelup":this.burst(t.player.x,t.player.y,Math.round(40*s),A.tan,260,.8,3,0,16),this.ring(t.player.x,t.player.y,10,380,.7,A.bone,5),this.flare(t.player.x,t.player.y,A.bone,1,.6,500);break;case"fieldUp":this.ring(a.x,a.y,20,240,.4,A.bone),this.flare(a.x,a.y,A.bone,.8,.4,500);break;case"fieldBreak":this.burst(a.x,a.y,Math.round(24*s),A.tan,280,.6,3,0,20),r(.2);break;case"absorb":this.burst(a.x,a.y,4,A.bone,120,.3,2,0,12),this.fieldPulse=Math.min(1,this.fieldPulse+.35);break;case"detonate":{const o=a.a??100;this.ring(a.x,a.y,10,o*3.2,.45,A.blush,8),this.ring(a.x,a.y,10,o*2.2,.35,A.bone,4),this.burst(a.x,a.y,Math.round(60*s),A.tan,420,.8,3.5,0,16),this.flare(a.x,a.y,A.blush,n?2:4,.5,o*2.4,120),n||this.shock(a.x,a.y,o*1.4),r(Math.min(.9,.3+o/500)),n||(this.flash=Math.max(this.flash,.3),this.flashColor=A.blush);break}case"beam":this.beam([a.x,a.y,a.a??a.x,a.b??a.y],.16,A.bone,6);break;case"arc":a.pts&&this.beam(a.pts,.22,A.blush,3,!0);break;case"shieldBlock":this.burst(a.x,a.y,4,A.tan,140,.2,2,0,12);break;case"telegraph":break;case"pool":this.ring(a.x,a.y,10,120,.5,A.ember);break;case"lane":r(.05);break;case"bossWarn":this.announce(a.s==="FINAL WARDEN"?rt("fx.finalWardenWarn"):rt("fx.coreWardenWarn"),A.red,3),r(.4);break;case"bossPhase":this.announce(rt("fx.wardenOpens"),A.red,2),this.ring(a.x,a.y,20,500,.6,A.red,6),this.flare(a.x,a.y,A.red,2.5,.7,900,140),r(.5);break;case"bossDown":this.announce(rt("fx.wardenDown"),A.bone,3),this.burst(a.x,a.y,Math.round(150*s),A.bone,520,1.1,4,1,30),this.ring(a.x,a.y,10,700,.8,A.blush,8),this.flare(a.x,a.y,A.blush,n?2.5:5,1.1,1200,160),n||this.shock(a.x,a.y,520,.8),r(.9),this.slow=.5;break;case"wave":(a.a??1)>1&&this.announce(rt("hud.wave",{wave:a.a??1}),A.bone,2);break;case"chain":this.burst(t.player.x,t.player.y,12,A.tan,200,.5,2.5,0,16),this.pop(t.player.x,t.player.y-30,rt("hud.chain",{count:a.a??0}),A.blush,!0);break;case"dead":this.burst(a.x,a.y,Math.round(80*s),A.bone,360,1,3.5,1,14),this.flare(a.x,a.y,A.bone,2,.8,700),r(.8),this.slow=.8;break;case"win":this.announce(rt("fx.victory"),A.bone,3);break}}update(t){const e=620*t;for(const n of this.particles){if(!n.alive)continue;if(n.life-=t,n.life<=0){n.alive=!1;continue}n.x+=n.vx*t,n.y+=n.vy*t;const s=n.z>.5?1-2*t:1-7*t;n.vx*=s,n.vy*=s,n.vz-=n.kind===1?e:e*.35,n.z+=n.vz*t,n.z<0&&(n.z=0,n.vz=-n.vz*.32,n.spin*=.5),n.rx+=n.spin*t,n.ry+=n.spin*.7*t}for(let n=this.pops.length-1;n>=0;n--){const s=this.pops[n];s.life-=t,s.y-=40*t,s.life<=0&&this.pops.splice(n,1)}for(let n=this.rings.length-1;n>=0;n--){const s=this.rings[n];s.life-=t,s.r+=s.grow*t,s.life<=0&&this.rings.splice(n,1)}for(let n=this.beams.length-1;n>=0;n--)this.beams[n].life-=t,this.beams[n].life<=0&&this.beams.splice(n,1);for(let n=this.shocks.length-1;n>=0;n--){const s=this.shocks[n];s.life-=t,s.r=s.maxR*Math.sqrt(1-Math.max(0,s.life)/s.max),s.life<=0&&this.shocks.splice(n,1)}for(let n=this.flares.length-1;n>=0;n--)this.flares[n].life-=t,this.flares[n].life<=0&&this.flares.splice(n,1);this.trauma=Math.max(0,this.trauma-3*t),this.flash=Math.max(0,this.flash-2.5*t),this.fieldPulse=Math.max(0,this.fieldPulse-3*t),this.bannerLife>0&&(this.bannerLife-=t),this.slow>0&&(this.slow-=t)}}const em={low:{level:"low",maxDpr:1,dprScale:.75,bloom:"off",lights:1,particles:.4,reflections:"env",ripple:!1,anisotropy:1},medium:{level:"medium",maxDpr:1.25,dprScale:1,bloom:"half",lights:4,particles:.7,reflections:"env",ripple:!0,anisotropy:4},high:{level:"high",maxDpr:2,dprScale:1,bloom:"full",lights:8,particles:1,reflections:"planar",ripple:!0,anisotropy:8}};function nm(i){const t=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;let e="";try{if(i){const s=i.getExtension("WEBGL_debug_renderer_info");e=String(s?i.getParameter(s.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER))}}catch{e=""}if(/swiftshader|llvmpipe|software|basic render/i.test(e))return"low";const n=navigator.hardwareConcurrency||4;return t?/apple/i.test(e)&&n>=6?"medium":"low":/mali|adreno|powervr|videocore/i.test(e)?"low":/intel|uhd|iris|radeon\(tm\) graphics|vega \d/i.test(e)||n<=4?"medium":"high"}function im(i,t){return i==="auto"?t:i}function sm(i){return i==="high"?"medium":"low"}function er(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const vn=Math.PI*2;function td(i,t,e,n,s,{seed:r=7,density:a=.6,colors:o=[nt.tan,nt.ember],alpha:l=.08}={}){const c=er(r),h=Math.round(n*s*a/1e3);i.save();for(let u=0;u<h;u++){i.globalAlpha=l*(.4+c()*.6),i.fillStyle=o[c()*o.length|0];const d=c()<.9?1:2;i.fillRect(t+c()*n,e+c()*s,d,d)}i.restore()}function ed(i,t,{angle:e=0,gap:n=4,color:s=nt.ink,width:r=1,alpha:a=1,bounds:o}){const[l,c,h,u]=o;i.save(),i.beginPath(),t(i),i.clip(),i.globalAlpha=a,i.strokeStyle=s,i.lineWidth=r;const d=l+h/2,f=c+u/2,m=Math.hypot(h,u)/2+n;i.translate(d,f),i.rotate(e),i.beginPath();for(let _=-m;_<=m;_+=n)i.moveTo(-m,_),i.lineTo(m,_);i.stroke(),i.restore()}function rm(i,t,e,n,{face:s=nt.bone,ink:r=nt.wine,rim:a=nt.ember,phase:o=0,shadow:l=nt.night,rings:c=3,hatch:h=!0,glow:u=.18}={}){i.save();const d=(1+Math.cos((o%1+1)%1*vn))/2;if(u*=.15+.85*d,u>0){const m=i.createRadialGradient(t,e,n*.8,t,e,n*2.4);m.addColorStop(0,Bt(s,u)),m.addColorStop(1,Bt(s,0)),i.fillStyle=m,i.beginPath(),i.arc(t,e,n*2.4,0,vn),i.fill()}i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,vn),i.fill(),h&&ed(i,m=>{m.arc(t,e,n,0,vn)},{angle:-.5,gap:Math.max(2.2,n/9),color:r,width:Math.max(.6,n/60),alpha:.22,bounds:[t-n,e-n*.1,n*2,n*1.1]}),i.strokeStyle=a;for(let m=0;m<c;m++)i.globalAlpha=.55-m*.12,i.lineWidth=Math.max(.8,n/40),i.beginPath(),i.arc(t,e,n*(1-.1*(m+1)),0,vn),i.stroke();i.globalAlpha=1,i.lineWidth=Math.max(1,n/26),i.beginPath(),i.arc(t,e,n,0,vn),i.stroke();const f=(o%1+1)%1;if(f>.001&&f<.999){i.save(),i.beginPath(),i.arc(t,e,n+.5,0,vn),i.clip(),i.fillStyle=l,i.globalAlpha=.9;const m=Math.cos(f*vn),_=f<.5;i.beginPath(),i.arc(t,e,n+1,_?-Math.PI/2:Math.PI/2,_?Math.PI/2:3*Math.PI/2,!1),i.ellipse(t,e,Math.abs(m)*(n+1),n+1,0,_?Math.PI/2:3*Math.PI/2,_?-Math.PI/2:Math.PI/2,m>0),i.fill(),i.restore()}i.restore()}function zc(i,t,e,n,{seed:s=3,height:r=60,fill:a=nt.mesa,strata:o=nt.ember,bottom:l,plateaus:c=3,strataAlpha:h=.35}={}){const u=er(s),d=e-t,f=[[t,n-r*(.15+u()*.15)]],m=d/c;for(let g=0;g<c;g++){const p=t+g*m+m*(.1+u()*.15),M=t+(g+1)*m-m*(.1+u()*.15),v=n-r*(.65+u()*.35),x=m*(.06+u()*.06);f.push([p,n-r*(.15+u()*.2)]),f.push([p+x,v]),f.push([M-x,v+(u()-.5)*3]),f.push([M,n-r*(.15+u()*.2)])}f.push([e,n-r*(.12+u()*.15)]);const _=g=>{g.moveTo(t,l??n+2);for(const[p,M]of f)g.lineTo(p,M);g.lineTo(e,l??n+2),g.closePath()};return i.fillStyle=a,i.beginPath(),_(i),i.fill(),ed(i,_,{angle:0,gap:Math.max(3,r/9),color:o,width:1,alpha:h,bounds:[t,n-r,d,(l??n)-n+r+2]}),f}function La(i,t,e,n,{fill:s=nt.ink,arms:r=[.55,.35],seed:a=1}={}){const o=Math.max(3,n*.16),l=er(a);i.save(),i.fillStyle=s;const c=(h,u,d,f)=>{i.beginPath(),i.moveTo(h-d/2,u+f),i.lineTo(h-d/2,u+d/2),i.arc(h,u+d/2,d/2,Math.PI,0),i.lineTo(h+d/2,u+f),i.closePath(),i.fill()};c(t,e-n,o,n),r.forEach((h,u)=>{const d=u%2===0?-1:1,f=e-n*h,m=o*(1.3+l()*.4),_=n*(.22+l()*.12);i.fillRect(t+(d<0?-m:0),f-o*.35,m,o*.7),c(t+d*m,f-_,o*.8,_+o*.35)}),i.restore()}function da(i,t,e,n,s=nt.bone,r=1){i.save(),i.globalAlpha=r,i.fillStyle=s,i.beginPath(),i.moveTo(t,e-n),i.quadraticCurveTo(t,e,t+n,e),i.quadraticCurveTo(t,e,t,e+n),i.quadraticCurveTo(t,e,t-n,e),i.quadraticCurveTo(t,e,t,e-n),i.fill(),i.restore()}function Da(i,t,e,n,{fill:s=nt.rose,edge:r=nt.bone,rot:a=-Math.PI/2,points:o=5,inner:l=.45}={}){i.save(),i.beginPath();for(let c=0;c<o*2;c++){const h=c%2===0?n:n*l,u=a+c*Math.PI/o,d=t+Math.cos(u)*h,f=e+Math.sin(u)*h;c===0?i.moveTo(d,f):i.lineTo(d,f)}i.closePath(),i.fillStyle=s,i.fill(),i.lineWidth=Math.max(1,n/7),i.strokeStyle=r,i.lineJoin="round",i.stroke(),i.restore()}function nd(i,t,e,n,s,{seed:r=11,count:a=80,color:o=nt.bone,max:l=1.6,alpha:c=.55,twinkle:h=0}={}){const u=er(r);for(let d=0;d<a;d++){const f=t+u()*n,m=e+u()*s*u(),_=.4+u()*l,g=u()*vn,p=c*(.35+u()*.65)*(h?.75+.25*Math.sin(h*vn+g):1);_>l*.85?da(i,f,m,_*2.2,o,p):(i.globalAlpha=p,i.fillStyle=o,i.fillRect(f,m,_,_),i.globalAlpha=1)}}function Ul(i,t,{color:e=nt.rose,node:n=nt.bone,alpha:s=.8,dash:r=[2,5],width:a=1,nodeR:o=2.6,progress:l=1}={}){i.save(),i.globalAlpha=s,i.strokeStyle=e,i.lineWidth=a,i.setLineDash(r),i.beginPath();let c=0;const h=[];for(let d=1;d<t.length;d++){const f=Math.hypot(t[d][0]-t[d-1][0],t[d][1]-t[d-1][1]);h.push(f),c+=f}let u=c*l;i.moveTo(t[0][0],t[0][1]);for(let d=1;d<t.length&&u>0;d++){const f=h[d-1],m=Math.min(1,u/f);i.lineTo(t[d-1][0]+(t[d][0]-t[d-1][0])*m,t[d-1][1]+(t[d][1]-t[d-1][1])*m),u-=f}i.stroke(),i.setLineDash([]);for(const[d,f]of t)i.globalAlpha=s,i.strokeStyle=e,i.beginPath(),i.arc(d,f,o*1.9,0,vn),i.stroke(),da(i,d,f,o*1.6,n,1);i.restore()}function am(i,t,e,n,{fill:s=nt.ink,slit:r=nt.red,telescopeAngle:a=-.9}={}){i.save(),i.fillStyle=s;const o=n*1.6,l=n*.8;i.fillRect(t-o/2,e-l,o,l),i.beginPath(),i.arc(t,e-l,o*.42,Math.PI,0),i.closePath(),i.fill(),i.save(),i.translate(t,e-l-o*.18),i.rotate(a),i.fillRect(0,-n*.07,n*.75,n*.14),i.restore(),i.strokeStyle=r,i.lineWidth=Math.max(1,n*.06),i.beginPath(),i.moveTo(t,e-l-o*.4),i.lineTo(t,e-l-1),i.stroke(),i.fillStyle=r,i.globalAlpha=.85,i.fillRect(t-n*.1,e-n*.36,n*.2,n*.36),i.restore()}const be={phosphor:A.bone,cyan:A.bone,essence:A.rose,signal:A.red,brass:A.tan},In=Ys.slab,Hc=Ys.slab,om=Ys.title,Ia=Math.PI*2,Vc={weapon:0,signature:1,passive:2,filler:3},lm=ra.filter(i=>i.kind!=="filler").sort((i,t)=>Vc[i.kind]-Vc[t.kind]);class id{constructor(){$(this,"rim",null);$(this,"rimW",0);$(this,"rimH",0)}buildRim(t,e,n){const s=document.createElement("canvas");s.width=t,s.height=e;const r=s.getContext("2d");if(!r)return s;const a=r.createRadialGradient(t/2,e/2,Math.min(t,e)*.45,t/2,e/2,Math.hypot(t,e)*.56);a.addColorStop(0,Bt(A.ink,0)),a.addColorStop(1,Bt(A.ink,.62)),r.fillStyle=a,r.fillRect(0,0,t,e);const o=r.createLinearGradient(0,0,0,40*n);o.addColorStop(0,Bt(A.bone,.05)),o.addColorStop(1,Bt(A.bone,0)),r.fillStyle=o,r.fillRect(0,0,t,40*n),td(r,0,0,t,e,{seed:19,density:.5,colors:[A.tan,A.ember],alpha:.07});let l=7;const c=()=>(l=l*16807%2147483647,l/2147483647),h=t-26*n,u=92*n,d=(f,m,_,g,p)=>{let M=f,v=m;const x=6+Math.floor(c()*4);r.beginPath(),r.moveTo(M,v);for(let T=0;T<x;T++){_+=(c()-.5)*.7;const w=g/x*(.6+c()*.8);M+=Math.cos(_)*w,v+=Math.sin(_)*w,r.lineTo(M,v),p>0&&c()<.28&&d(M,v,_+(c()<.5?.9:-.9),g*.4,p-1)}r.stroke()};r.lineCap="round",r.lineJoin="round";for(let f=0;f<2;f++)l=7,r.strokeStyle=f===0?Bt(A.ink,.35):Bt(A.bone,.17),r.lineWidth=(f===0?2.4:1)*Math.max(1,n*.9),r.save(),f===0&&r.translate(1.2*n,1.2*n),d(h,u,Math.PI*.82,150*n,2),d(h,u,Math.PI*1.25,90*n,1),d(h,u,Math.PI*.55,70*n,1),r.restore();return r.fillStyle=Bt(A.bone,.2),r.beginPath(),r.arc(h,u,2.4*n,0,Ia),r.fill(),s}draw(t,e,n,s,r,a,o,l,c,h){const u=Math.max(.8,Math.min(1.9,Math.min(e,n)/760));if(r){const d=r.player;if(d.hp/d.maxHp<.3&&r.state==="playing"){const f=o.reducedFlash?.22:.18+.12*Math.sin(l*6),m=t.createRadialGradient(e/2,n/2,Math.min(e,n)*.38,e/2,n/2,Math.max(e,n)*.72);m.addColorStop(0,Bt(A.red,0)),m.addColorStop(1,Bt(A.red,f)),t.fillStyle=m,t.fillRect(0,0,e,n)}h&&o.numbers&&this.drawPops(t,a,u,h)}r&&((!this.rim||this.rimW!==e||this.rimH!==n)&&(this.rim=this.buildRim(e,n,u),this.rimW=e,this.rimH=n),t.drawImage(this.rim,0,0)),r&&this.drawReadout(t,e,n,u,r,a,l),c&&c.active&&(t.strokeStyle=Bt(A.tan,.45),t.lineWidth=2*s,t.beginPath(),t.arc(c.bx,c.by,56*s,0,Ia),t.stroke(),t.fillStyle=Bt(A.bone,.45),t.beginPath(),t.arc(c.kx,c.ky,24*s,0,Ia),t.fill()),a.flash>0&&!o.reducedFlash&&(t.globalAlpha=Math.min(.35,a.flash),t.fillStyle=a.flashColor,t.fillRect(0,0,e,n),t.globalAlpha=1)}drawPops(t,e,n,s){t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";for(const r of e.pops){const a=s(r.x,r.y,26);a&&(t.globalAlpha=Math.min(1,r.life/.3),t.font=Ji(`${r.big?700:600} ${Math.round((r.big?16:13)*n)}px ${Hc}`),t.strokeStyle=Bt(A.ink,.85),t.lineWidth=3*n,t.strokeText(r.text,a.x,a.y),t.fillStyle=r.color,t.fillText(r.text,a.x,a.y))}t.globalAlpha=1,t.textBaseline="alphabetic"}text(t,e,n,s,r,a,o="left"){return t.font=Ji(r),t.textAlign=o,t.fillStyle=Bt(A.ink,.75),t.fillText(e,n+1,s+1),t.fillStyle=a,t.fillText(e,n,s),t.measureText(e).width}nums(t,e,n,s,r,a,o="left"){t.font=Ji(r);const l=Math.max(..."0123456789".split("").map(d=>t.measureText(d).width)),c=[...e].map(d=>d>="0"&&d<="9"?l:t.measureText(d).width),h=c.reduce((d,f)=>d+f,0);let u=o==="center"?n-h/2:o==="right"?n-h:n;return t.textAlign="center",[...e].forEach((d,f)=>{const m=u+c[f]/2;t.fillStyle=Bt(A.ink,.75),t.fillText(d,m+1,s+1),t.fillStyle=a,t.fillText(d,m,s),u+=c[f]}),h}bar(t,e,n,s,r,a,o,l,c){const h=Math.max(0,Math.min(1,a));t.fillStyle=Bt(A.umber,.8),t.fillRect(e,n,s,r),t.fillStyle=o,t.fillRect(e,n,h*s,r),h>0&&h<1&&(t.fillStyle=Bt(A.white,.75),t.fillRect(e+h*s-Math.max(1,c),n,Math.max(1,c),r)),t.fillStyle=Bt(A.night,.8);const u=Math.max(1,Math.round(c*1.4));for(let d=1;d<l;d++)t.fillRect(Math.round(e+s*d/l),n,u,r);t.strokeStyle=Bt(A.ember,.75),t.lineWidth=1,t.strokeRect(Math.round(e)-.5,Math.round(n)-.5,Math.round(s)+1,Math.round(r)+1)}keycap(t,e,n,s,r,a,o){const l=17*a;t.strokeStyle=o?Bt(A.tan,.85):Bt(A.ember,.6),t.lineWidth=1,t.fillStyle=Bt(A.umber,.8),t.fillRect(s,r-l+3*a,l,l),t.strokeRect(Math.round(s)+.5,Math.round(r-l+3*a)+.5,Math.round(l),Math.round(l)),this.text(t,e,s+l/2,r-1*a,`700 ${Math.round(12*a)}px ${In}`,o?be.phosphor:Bt(A.bone,.45),"center");const c=this.text(t,n,s+l+6*a,r-1*a,`600 ${Math.round(13*a)}px ${In}`,o?be.phosphor:Bt(A.bone,.45));return l+6*a+c+16*a}drawReadout(t,e,n,s,r,a,o){const l=r.player,c=Math.round(18*s),h=`600 ${Math.round(13*s)}px ${In}`,u=rt("hud.hull"),d=rt("hud.essence"),f=r.levels.siphon<=0?"":r.levels.bulwark>0?l.fieldOn?rt("hud.fieldUp"):l.hold?rt("hud.holding"):rt("hud.charging"):rt("hud.reserve");t.font=Ji(h);const m=Math.max(62*s,Math.max(t.measureText(u).width,t.measureText(d).width,t.measureText(f).width)+10*s),_=Math.min(220*s,e*.3),g=c+m,p=O=>`600 ${Math.round(O*s)}px ${Hc}`,M=Bt(A.bone,.62),v=(r.levels.siphon>0?r.levels.detonation>0||r.levels.bulwark>0?104:80:58)*s,x=t.createLinearGradient(0,0,g+_+120*s,0);x.addColorStop(0,Bt(A.umber,.6)),x.addColorStop(1,Bt(A.umber,0)),t.fillStyle=x,t.fillRect(0,0,g+_+120*s,c+v),t.strokeStyle=Bt(A.ember,.9),t.lineWidth=1,t.beginPath(),t.moveTo(c-8*s,c+16*s),t.lineTo(c-8*s,c-6*s),t.lineTo(c+14*s,c-6*s),t.moveTo(c-11*s,c+16*s),t.lineTo(c-11*s,c-9*s),t.lineTo(c+14*s,c-9*s),t.stroke(),t.fillStyle=A.ember,t.beginPath(),t.moveTo(c-8*s,c-6*s-3.5*s),t.lineTo(c-8*s+3.5*s,c-6*s),t.lineTo(c-8*s,c-6*s+3.5*s),t.lineTo(c-8*s-3.5*s,c-6*s),t.fill();let T=c+10*s;const w=l.hp/l.maxHp<.3;this.text(t,u,c,T+1*s,h,w?be.signal:be.phosphor),this.bar(t,g,T-9*s,_,10*s,l.hp/l.maxHp,w?be.signal:be.phosphor,Math.max(4,Math.round(l.maxHp/20)),s);let R=g+_+8*s;if(R+=this.nums(t,Re(Math.ceil(l.hp)),R,T+1*s,p(15),w?be.signal:be.phosphor),this.nums(t,`/${Re(l.maxHp)}`,R+2*s,T+1*s,p(12),M),T+=22*s,this.text(t,d,c,T+1*s,h,be.essence),this.bar(t,g,T-7*s,_,6*s,l.xp/l.xpNext,be.essence,10,s),this.nums(t,rt("hud.level",{level:l.level}),g+_+8*s,T+1*s,`700 ${Math.round(14*s)}px ${In}`,be.essence),r.levels.siphon>0){T+=22*s;const O=oa(r.levels),q=f,N=l.fieldOn?be.cyan:l.hold?be.brass:A.saddle;this.text(t,q,c,T+1*s,h,N),this.bar(t,g,T-8*s,_,8*s,l.reserve/O,N,15,s),r.levels.bulwark>0&&(t.fillStyle=Bt(A.bone,.7),t.fillRect(g+_*.15,T-11*s,Math.max(1,s),14*s));let X=g+_+8*s;if(X+=this.nums(t,Re(Math.floor(l.reserve)),X,T+1*s,p(14),N),this.nums(t,`/${Re(O)}`,X+2*s,T+1*s,p(12),M),r.levels.bulwark>0){T+=25*s;let z=c;if(r.levels.detonation>0){const et=l.detCd<=0&&l.reserve+l.fieldSpent>=8;z+=this.keycap(t,"E",l.detCd>0?rt("hud.releaseCooling"):rt("hud.release"),z,T,s,et)}this.keycap(t,"Q",l.hold?rt("hud.stopHolding"):rt("hud.hold"),z,T,s,!0)}}const D=e/s<700?c+v+8*s:c;this.nums(t,Qu(r.time),e/2,D+22*s,`700 ${Math.round(30*s)}px ${In}`,be.phosphor,"center"),this.nums(t,rt("hud.wave",{wave:r.wave}),e/2,D+42*s,h,A.tan,"center");for(const O of r.enemies.list){if(!O.alive||O.kind!=="warden")continue;const q=Math.min(520*s,e*.62),N=e/2-q/2,X=D+70*s,z=O.tier===4?rt("hud.finalWarden"):rt("hud.coreWarden",{tier:O.tier});this.text(t,z,N,X-6*s,`600 ${Math.round(13*s)}px ${In}`,O.phase?be.signal:be.phosphor),O.phase&&this.text(t,rt("hud.armourOpen"),N+q,X-6*s,h,be.signal,"right"),this.bar(t,N,X,q,8*s,O.hp/O.maxHp,O.phase?be.signal:be.phosphor,20,s),t.fillStyle=be.phosphor,t.fillRect(N+q*.5-s*.5,X-4*s,Math.max(1,s),16*s);break}const S=this.text(t,rt("hud.kills",{count:r.kills}),e-c,c+20*s,`600 ${Math.round(13*s)}px ${In}`,M,"right");this.nums(t,Re(r.kills),e-c-S-6*s,c+20*s,p(24),be.phosphor,"right"),r.chain>=5&&this.text(t,rt("hud.chain",{count:r.chain}),e-c,c+42*s,`600 ${Math.round(14*s)}px ${In}`,be.brass,"right");const y=Math.round(28*s);let P=c,H=n-c-y-6*s;for(const O of lm){const q=r.levels[O.id];if(q<=0)continue;t.fillStyle=Bt(A.umber,.82),t.fillRect(P,H,y,y),t.strokeStyle=O.color,t.globalAlpha=.7,t.lineWidth=1,t.strokeRect(P+.5,H+.5,y-1,y-1),t.globalAlpha=1,this.text(t,O.icon,P+y/2,H+y*.7,`700 ${Math.round(15*s)}px ${In}`,O.color,"center");const N=O.maxLevel,X=(y-(N-1)*2*s)/N;for(let z=0;z<N;z++)t.fillStyle=z<q?O.color:Bt(A.bone,.18),t.fillRect(P+z*(X+2*s),H+y+3*s,X,2.5*s);P+=y+6*s,P>e*.45&&(P=c,H-=y+12*s)}const B=aa.filter(O=>O.needs.every(q=>r.levels[q]>0));if(B.length){t.font=Ji(h);const O=8*s,q=8*s,N=B.map(dt=>rt(`synergies.${dt.id}`)),X=N.map(dt=>t.measureText(dt).width+q*2),z=X.reduce((dt,Pt)=>dt+Pt,0)+O*(B.length-1);let et=Math.max(e*.5-z/2,e*.48);et+z>e-c&&(et=e-c-z);const ut=n-c-4*s;B.forEach((dt,Pt)=>{t.fillStyle=Bt(A.umber,.82),t.fillRect(et,ut-16*s,X[Pt],22*s),t.strokeStyle=Bt(A.ember,.95),t.strokeRect(Math.round(et)+.5,Math.round(ut-16*s)+.5,Math.round(X[Pt]),Math.round(22*s)),this.text(t,N[Pt],et+q,ut,h,be.brass),et+=X[Pt]+O})}if(a.bannerLife>0&&a.banner){const O=Math.min(1,a.bannerLife/.5);t.globalAlpha=O;const q=n*.3,N=this.text(t,a.banner,e/2,q,`400 ${Math.round(32*s)}px ${om}`,a.bannerColor,"center");t.fillStyle=a.bannerColor,t.globalAlpha=O*.6,t.fillRect(e/2-N/2,q+10*s,N,Math.max(1,s)),t.globalAlpha=1}}}const ge=Math.PI*2;class cm{constructor(t){$(this,"kind","2d");$(this,"visor",new id);$(this,"canvas");$(this,"ctx");$(this,"W",0);$(this,"H",0);$(this,"S",1);$(this,"dpr",1);$(this,"camX",0);$(this,"camY",0);$(this,"glows",new Map);$(this,"snap",!0);this.canvas=t;const e=t.getContext("2d",{alpha:!1});if(!e)throw new Error("Canvas 2D is not available in this browser.");this.ctx=e,this.resize()}resize(){this.dpr=Math.min(2,window.devicePixelRatio||1);const t=Math.max(1,Math.floor(window.innerWidth*this.dpr)),e=Math.max(1,Math.floor(window.innerHeight*this.dpr));(this.canvas.width!==t||this.canvas.height!==e)&&(this.canvas.width=t,this.canvas.height=e),this.W=t,this.H=e,this.S=Math.min(e/720,t/560)}resetCamera(){this.snap=!0}glow(t){let e=this.glows.get(t);if(!e){e=document.createElement("canvas"),e.width=e.height=64;const n=e.getContext("2d");if(n){const s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,t),s.addColorStop(.35,t+"66"),s.addColorStop(1,t+"00"),n.fillStyle=s,n.fillRect(0,0,64,64)}this.glows.set(t,e)}return e}drawGlow(t,e,n,s,r=1){const a=this.ctx;a.globalAlpha=r,a.drawImage(this.glow(s),t-n,e-n,n*2,n*2)}draw(t,e,n,s,r){const a=this.ctx,{W:o,H:l}=this;a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.globalCompositeOperation="source-over",a.fillStyle=A.night,a.fillRect(0,0,o,l);let c=0,h=0;if(t){if(this.snap?(this.camX=t.player.x,this.camY=t.player.y,this.snap=!1):(this.camX+=(t.player.x-this.camX)*.12,this.camY+=(t.player.y-this.camY)*.12),n.shake&&e.trauma>0){const M=e.trauma*e.trauma*12*this.dpr;c=(Math.random()*2-1)*M,h=(Math.random()*2-1)*M}}else this.camX=Math.sin(s*.15)*300,this.camY=Math.cos(s*.11)*300;const u=t?t.arena:"hollow";a.setTransform(this.S,0,0,this.S,o/2-this.camX*this.S+c,l/2-this.camY*this.S+h);const d=o/this.S,f=l/this.S,m=this.camX-d/2-40,_=this.camX+d/2+40,g=this.camY-f/2-40,p=this.camY+f/2+40;this.drawFloor(u,m,_,g,p,s),t?(this.drawHazards(t,n,s),this.drawPickups(t,s,m,_,g,p),this.drawEnemies(t,n,s,m,_,g,p),this.drawBullets(t,n,m,_,g,p),this.drawPlayerStuff(t,s)):this.drawAttract(s),this.drawFx(e,m,_,g,p,n),a.setTransform(1,0,0,1,0,0),a.globalAlpha=1,a.globalCompositeOperation="source-over",this.visor.draw(a,o,l,this.dpr,t,e,n,s,r,null)}drawFloor(t,e,n,s,r,a){const o=this.ctx,l=t==="foundry"?A.ember:A.tan;o.fillStyle=t==="foundry"?A.umber:A.night,t==="foundry"?(o.beginPath(),o.arc(0,0,wn,0,ge),o.fill()):o.fillRect(-we,-we,we*2,we*2),o.lineWidth=1,o.strokeStyle=t==="foundry"?Bt(A.ember,.18):Bt(A.tan,.09),o.beginPath();const c=80;for(let u=Math.floor(e/c)*c;u<n;u+=c)o.moveTo(u,s),o.lineTo(u,r);for(let u=Math.floor(s/c)*c;u<r;u+=c)o.moveTo(e,u),o.lineTo(n,u);o.stroke();const h=320;for(let u=Math.floor(e/h)*h;u<n;u+=h)for(let d=Math.floor(s/h)*h;d<r;d+=h){let f=(Math.imul(u|0,73856093)^Math.imul(d|0,19349663))>>>0;const m=()=>(f=Math.imul(f^f>>>15,2246822507)+1831565813>>>0)/4294967296;for(let M=0;M<10;M++)da(o,u+m()*h,d+m()*h,1.5+m()*2.5,A.ash,.25+m()*.2);const _=[];let g=u+30+m()*60,p=d+60+m()*200;for(let M=0;M<4;M++)_.push([g,p]),g+=40+m()*30,p+=(m()-.5)*80;Ul(o,_,{color:t==="foundry"?A.ember:A.quiet,node:A.ash,alpha:.6,dash:[3,5],width:1,nodeR:1.8})}o.save(),o.beginPath(),o.rect(e-400,s-400,n-e+800,r-s+800),t==="foundry"?o.arc(0,0,wn,0,ge,!0):o.rect(-we,-we,we*2,we*2),o.clip("evenodd"),o.fillStyle=A.ink,o.fillRect(e-400,s-400,n-e+800,r-s+800),o.restore(),o.strokeStyle=l,o.globalAlpha=.55+Math.sin(a*2)*.1,o.lineWidth=4,t==="foundry"?(o.beginPath(),o.arc(0,0,wn,0,ge),o.stroke()):o.strokeRect(-we,-we,we*2,we*2),o.globalAlpha=1}drawAttract(t){const e=this.ctx;e.globalCompositeOperation="lighter";const n=[A.bone,A.ember,A.tan,A.wine,A.saddle];for(let s=0;s<14;s++){const r=t*(.1+s*.013)+s*1.7,a=160+s*40;this.drawGlow(this.camX+Math.cos(r)*a,this.camY+Math.sin(r*1.2)*a*.7,30+s%4*14,n[s%n.length],.35)}e.globalAlpha=1,e.globalCompositeOperation="source-over"}drawHazards(t,e,n){const s=this.ctx;for(const r of t.hazards.list)if(r.kind==="pool"){if(r.t<r.tele){const a=r.t/r.tele;s.strokeStyle=A.red,s.lineWidth=3,s.setLineDash([8,8]),s.globalAlpha=.4+.5*Math.sin(n*18),s.beginPath(),s.arc(r.x,r.y,44,0,ge),s.stroke(),s.setLineDash([]),s.globalAlpha=.25*a,s.fillStyle=A.wine,s.fill()}else{const a=s.createRadialGradient(r.x,r.y,0,r.x,r.y,r.r);a.addColorStop(0,Bt(A.night,.85)),a.addColorStop(.8,Bt(A.wine,.5)),a.addColorStop(1,Bt(A.ember,.85)),s.globalAlpha=1,s.fillStyle=a,s.beginPath(),s.arc(r.x,r.y,r.r,0,ge),s.fill(),s.strokeStyle=A.red,s.lineWidth=3,s.stroke()}s.globalAlpha=1}else{const a=r.t>=r.tele;if(s.lineCap="butt",a)s.globalAlpha=1,s.strokeStyle=A.blush,s.lineWidth=r.width,s.beginPath(),s.moveTo(r.x,r.y),s.lineTo(r.x2,r.y2),s.stroke(),s.strokeStyle=A.red,s.lineWidth=r.width*1.6,s.globalAlpha=.35,s.stroke();else{const o=.18+.25*(.5+.5*Math.sin(n*22));s.globalAlpha=o,s.strokeStyle=A.wine,s.lineWidth=r.width,s.beginPath(),s.moveTo(r.x,r.y),s.lineTo(r.x2,r.y2),s.stroke(),s.globalAlpha=.9,s.setLineDash([22,22]),s.lineWidth=3,s.strokeStyle=A.red,s.beginPath(),s.moveTo(r.x,r.y),s.lineTo(r.x2,r.y2),s.stroke(),s.setLineDash([])}s.globalAlpha=1}}drawPickups(t,e,n,s,r,a){const o=this.ctx;o.globalCompositeOperation="lighter";for(const l of t.pickups.list)l.x<n||l.x>s||l.y<r||l.y>a||(l.kind==="mote"?this.drawGlow(l.x,l.y,9,A.rose,.5):l.kind==="shard"?this.drawGlow(l.x,l.y,13,A.rose,.6):this.drawGlow(l.x,l.y,28+Math.sin(e*6)*4,A.rose,.5));o.globalAlpha=1,o.globalCompositeOperation="source-over";for(const l of t.pickups.list)l.x<n||l.x>s||l.y<r||l.y>a||(l.kind==="mote"?Da(o,l.x,l.y,5,{fill:A.rose,edge:A.blush}):l.kind==="shard"?Da(o,l.x,l.y,9,{fill:A.rose,edge:A.bone,rot:-Math.PI/2+Math.sin(e*2)*.3}):(o.fillStyle=A.saddle,o.strokeStyle=A.umber,o.lineWidth=3,o.fillRect(l.x-12,l.y-9,24,18),o.strokeRect(l.x-12,l.y-9,24,18),Da(o,l.x,l.y,5,{fill:A.rose,edge:A.bone})))}poly(t,e,n,s,r,a,o,l){const c=this.ctx;c.beginPath();for(let h=0;h<s;h++){const u=r+h/s*ge,d=t+Math.cos(u)*n,f=e+Math.sin(u)*n;h===0?c.moveTo(d,f):c.lineTo(d,f)}c.closePath(),a&&(c.fillStyle=a,c.fill()),o&&(c.lineWidth=l,c.strokeStyle=o,c.stroke())}drawEnemies(t,e,n,s,r,a,o){const l=this.ctx,c=t.player;for(const h of t.enemies.list)!h.alive||h.x<s-200||h.x>r+200||h.y<a-200||h.y>o+200||this.drawTelegraph(h,n);for(const h of t.enemies.list){if(!h.alive||h.x<s||h.x>r||h.y<a||h.y>o)continue;const u=Ti[h.kind],d=h.flash>0?A.white:u.color,f=Math.atan2(c.y-h.y,c.x-h.x);let m=h.x,_=h.y;h.kind==="rammer"&&h.state===1&&(m+=Math.sin(n*90)*2.5,_+=Math.cos(n*80)*2.5),l.lineWidth=2.5,l.lineJoin="round";const g=h.flash>0?A.white:u.color+"44";switch(h.kind){case"swarm":case"splitlet":this.poly(m,_,h.r*1.15,3,f,g,d,2.5);break;case"spitter":this.poly(m,_,h.r*1.2,4,f,g,d,2.5),l.fillStyle=h.state===1&&Math.floor(n*24)%2===0?A.white:d,l.beginPath(),l.arc(m,_,3.5,0,ge),l.fill();break;case"rammer":this.poly(m,_,h.r*1.25,4,f+Math.PI/4,g,d,3),l.fillStyle=d,l.beginPath(),l.moveTo(m+Math.cos(f)*(h.r+9),_+Math.sin(f)*(h.r+9)),l.lineTo(m+Math.cos(f+2.5)*h.r*.6,_+Math.sin(f+2.5)*h.r*.6),l.lineTo(m+Math.cos(f-2.5)*h.r*.6,_+Math.sin(f-2.5)*h.r*.6),l.closePath(),l.fill();break;case"cleaver":l.fillStyle=g,l.strokeStyle=d,l.lineWidth=5,l.beginPath(),l.arc(m,_,h.r-2,0,ge),l.fill(),l.stroke(),l.lineWidth=2,l.beginPath(),l.moveTo(m-5,_-h.r+3),l.lineTo(m+3,_-2),l.lineTo(m-3,_+4),l.lineTo(m+5,_+h.r-3),l.stroke();break;case"aegis":l.fillStyle=g,l.strokeStyle=d,l.lineWidth=2.5,l.beginPath(),l.arc(m,_,h.r,0,ge),l.fill(),l.stroke(),l.strokeStyle=h.flash>0?A.white:A.tan,l.lineWidth=6,l.lineCap="round",l.beginPath(),l.arc(m,_,h.r+9,h.shield-.87,h.shield+.87),l.stroke(),l.lineCap="butt";break;case"caster":this.poly(m,_,h.r*1.35,12,n*.8,null,d,2.5),l.fillStyle=g,l.beginPath(),l.arc(m,_,h.r*.7,0,ge),l.fill(),l.fillStyle=h.state===1?A.white:d,l.beginPath(),l.arc(m,_,3.5,0,ge),l.fill();break;case"warden":{l.globalCompositeOperation="lighter",this.drawGlow(m,_,h.r*2.6,h.phase?A.red:A.ember,.45+(h.state===1?.35*Math.sin(n*30):0)),l.globalAlpha=1,l.globalCompositeOperation="source-over",this.poly(m,_,h.r,8,n*.4,h.flash>0?A.white:Bt(A.umber,.92),h.phase?A.red:A.saddle,4),this.poly(m,_,h.r*.55,8,-n*.8,null,h.phase?A.red:A.blush,3);for(let p=0;p<8;p++){const M=n*(h.phase?1.8:1)+p/8*ge;l.fillStyle=h.phase?A.red:A.blush,l.beginPath(),l.arc(m+Math.cos(M)*(h.r+16),_+Math.sin(M)*(h.r+16),5,0,ge),l.fill()}l.fillStyle=h.phase?A.red:A.blush,l.beginPath(),l.arc(m,_,8,0,ge),l.fill();break}}h.elite&&(l.strokeStyle=A.blush,l.lineWidth=3,l.setLineDash([6,4]),l.beginPath(),l.arc(m,_,h.r+6,0,ge),l.stroke(),l.setLineDash([]))}}drawTelegraph(t,e){const n=this.ctx,s=.45+.4*Math.sin(e*40);if(t.kind==="spitter"&&t.state===1){const r=1-t.timer/.7;n.strokeStyle=A.red,n.globalAlpha=.25+.6*r,n.lineWidth=2+4*r,n.beginPath(),n.moveTo(t.x,t.y),n.lineTo(t.x+Math.cos(t.ang)*520,t.y+Math.sin(t.ang)*520),n.stroke(),n.globalAlpha=1}else if(t.kind==="rammer"&&t.state===1){n.fillStyle=A.blush,n.globalAlpha=.14+.18*s;const r=480*.55+40;n.save(),n.translate(t.x,t.y),n.rotate(t.ang),n.fillRect(0,-t.r,r,t.r*2),n.restore(),n.globalAlpha=1}else t.kind==="caster"&&t.state===1?(n.strokeStyle=A.red,n.globalAlpha=.7,n.lineWidth=2,n.setLineDash([6,6]),n.beginPath(),n.arc(t.tx,t.ty,44,0,ge),n.stroke(),n.setLineDash([]),n.globalAlpha=1):t.kind==="warden"&&t.state===1&&(n.strokeStyle=A.red,n.globalAlpha=.5+.4*Math.sin(e*28),n.lineWidth=5,n.beginPath(),n.arc(t.x,t.y,t.r+30+(1-t.timer/.8)*30,0,ge),n.stroke(),t.tx===3&&(n.lineWidth=36,n.globalAlpha=.25,n.beginPath(),n.moveTo(t.x,t.y),n.lineTo(t.x+Math.cos(t.ang)*330,t.y+Math.sin(t.ang)*330),n.stroke()),n.globalAlpha=1)}drawBullets(t,e,n,s,r,a){const o=this.ctx;o.globalCompositeOperation="lighter";for(const l of t.bullets.list)l.x<n||l.x>s||l.y<r||l.y>a||(l.friendly?this.drawGlow(l.x,l.y,l.kind===1?16:12,l.kind===1?A.tan:l.kind===2?A.white:A.bone,.6):this.drawGlow(l.x,l.y,l.r*3.4,l.kind===1?A.blush:A.red,.7));o.globalAlpha=1,o.globalCompositeOperation="source-over";for(const l of t.bullets.list)if(!(l.x<n||l.x>s||l.y<r||l.y>a))if(l.friendly){o.strokeStyle=l.kind===1?A.tan:A.bone,o.lineWidth=l.kind===1?4:3,o.lineCap="round";const c=Math.hypot(l.vx,l.vy)||1;o.beginPath(),o.moveTo(l.x-l.vx/c*9,l.y-l.vy/c*9),o.lineTo(l.x,l.y),o.stroke(),o.lineCap="butt"}else e.outline&&(o.fillStyle=A.ink,o.beginPath(),o.arc(l.x,l.y,l.r+3,0,ge),o.fill()),o.fillStyle=l.kind===1?A.blush:A.red,o.beginPath(),o.arc(l.x,l.y,l.r,0,ge),o.fill(),o.fillStyle=A.bone,o.beginPath(),o.arc(l.x,l.y,l.r*.45,0,ge),o.fill()}drawPlayerStuff(t,e){const n=this.ctx,s=t.player,r=t.levels;if(t.state==="dead"&&t.deathTimer>.05)return;if(r.siphon>0&&r.bulwark>0)if(s.fieldOn){const o=s.fieldR,l=n.createRadialGradient(s.x,s.y,o*.4,s.x,s.y,o);l.addColorStop(0,Bt(A.bone,.02)),l.addColorStop(1,Bt(A.bone,.2)),n.fillStyle=l,n.beginPath(),n.arc(s.x,s.y,o,0,ge),n.fill(),n.strokeStyle=A.bone,n.lineWidth=3,n.beginPath(),n.arc(s.x,s.y,o,0,ge),n.stroke(),n.setLineDash([10,14]),n.lineWidth=2,n.strokeStyle=A.tan,n.lineDashOffset=-e*40,n.beginPath(),n.arc(s.x,s.y,o-8,0,ge),n.stroke(),n.setLineDash([])}else s.hold&&(n.strokeStyle=A.tan,n.lineWidth=2,n.setLineDash([4,6]),n.beginPath(),n.arc(s.x,s.y,26+s.reserve*.1,0,ge),n.stroke(),n.setLineDash([]));if(r.orbit>0){const l=s.fieldOn&&r.bulwark>0&&r.siphon>0?s.fieldR+10:64,c=r.orbit+1;for(let h=0;h<c;h++){const u=s.orbitAngle+h/c*ge,d=s.x+Math.cos(u)*l,f=s.y+Math.sin(u)*l;n.save(),n.translate(d,f),n.rotate(u+Math.PI/2),n.fillStyle=A.bone,n.strokeStyle=A.tan,n.lineWidth=2,n.beginPath(),n.moveTo(0,-11),n.lineTo(5,0),n.lineTo(0,9),n.lineTo(-5,0),n.closePath(),n.fill(),n.stroke(),n.restore()}}const a=s.iframes>0&&Math.floor(e*18)%2===0;n.globalCompositeOperation="lighter",this.drawGlow(s.x,s.y,34,s.flash>0?A.red:A.bone,.45),n.globalAlpha=1,n.globalCompositeOperation="source-over",a||(n.save(),n.translate(s.x,s.y),n.rotate(s.facing),n.fillStyle=A.bone,n.strokeStyle=A.tan,n.lineWidth=3,n.lineJoin="round",n.beginPath(),n.moveTo(15,0),n.lineTo(-11,11),n.lineTo(-5,0),n.lineTo(-11,-11),n.closePath(),n.fill(),n.stroke(),n.fillStyle=A.wine,n.beginPath(),n.arc(-1,0,3,0,ge),n.fill(),n.restore())}drawFx(t,e,n,s,r,a){const o=this.ctx;o.globalCompositeOperation="lighter";for(const l of t.rings)o.globalAlpha=Math.max(0,l.life/l.max)*(a.reducedFlash?.5:1),o.strokeStyle=l.color,o.lineWidth=l.w,o.beginPath(),o.arc(l.x,l.y,l.r,0,ge),o.stroke();for(const l of t.beams){o.globalAlpha=Math.max(0,l.life/l.max),o.strokeStyle=l.color,o.lineWidth=l.w,o.lineCap="round",o.lineJoin="round",o.beginPath();for(let c=0;c<l.pts.length;c+=2)c===0?o.moveTo(l.pts[0],l.pts[1]):o.lineTo(l.pts[c],l.pts[c+1]);o.stroke(),o.lineCap="butt"}for(const l of t.particles)!l.alive||l.x<e||l.x>n||l.y<s||l.y>r||(o.globalAlpha=Math.max(0,l.life/l.max),o.fillStyle=l.color,o.fillRect(l.x-l.size/2,l.y-l.size/2,l.size,l.size));o.globalAlpha=1,o.globalCompositeOperation="source-over",o.textAlign="center";for(const l of t.pops)o.globalAlpha=Math.min(1,l.life/.3),o.font=Ji(l.big?`700 16px ${Ys.slab}`:`600 13px ${Ys.slab}`),o.fillStyle=A.ink,o.fillText(l.text,l.x+1,l.y+1),o.fillStyle=l.color,o.fillText(l.text,l.x,l.y);o.globalAlpha=1}screenToWorld(t,e){return{x:this.camX+(t*this.dpr-this.W/2)/this.S,y:this.camY+(e*this.dpr-this.H/2)/this.S}}resetRun(t){this.snap=!0}setQuality(t){}dispose(){this.glows.clear()}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nl="170",hm=0,Gc=1,um=2,sd=1,dm=2,Bn=3,li=0,We=1,nn=2,Gn=0,is=1,Xn=2,Wc=3,Xc=4,fm=5,_i=100,pm=101,mm=102,gm=103,vm=104,_m=200,xm=201,ym=202,Mm=203,Po=204,Lo=205,Sm=206,bm=207,Em=208,Tm=209,wm=210,Am=211,Cm=212,Rm=213,Pm=214,Do=0,Io=1,Uo=2,os=3,No=4,Fo=5,ko=6,Oo=7,rd=0,Lm=1,Dm=2,oi=0,ad=1,od=2,ld=3,Fl=4,Im=5,cd=6,hd=7,ud=300,ls=301,cs=302,Bo=303,zo=304,fa=306,$s=1e3,yi=1001,Ho=1002,rn=1003,Um=1004,hr=1005,Cn=1006,Ua=1007,Mi=1008,qn=1009,dd=1010,fd=1011,js=1012,kl=1013,wi=1014,Rn=1015,Sn=1016,Ol=1017,Bl=1018,hs=1020,pd=35902,md=1021,gd=1022,yn=1023,vd=1024,_d=1025,ss=1026,us=1027,zl=1028,Hl=1029,xd=1030,Vl=1031,Gl=1033,Vr=33776,Gr=33777,Wr=33778,Xr=33779,Vo=35840,Go=35841,Wo=35842,Xo=35843,qo=36196,Yo=37492,$o=37496,jo=37808,Ko=37809,Zo=37810,Jo=37811,Qo=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,ll=37821,qr=36492,cl=36494,hl=36495,yd=36283,ul=36284,dl=36285,fl=36286,Nm=3200,Fm=3201,Md=0,km=1,ii="",$e="srgb",gs="srgb-linear",pa="linear",ue="srgb",Ni=7680,qc=519,Om=512,Bm=513,zm=514,Sd=515,Hm=516,Vm=517,Gm=518,Wm=519,Yc=35044,ur=35048,$c="300 es",Vn=2e3,ea=2001;class vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Na=Math.PI/180,pl=180/Math.PI;function _s(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function Xm(i,t){return(i%t+t)%t}function Fa(i,t,e){return(1-e)*i+e*t}function bs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,a,o,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],M=s[1],v=s[4],x=s[7],T=s[2],w=s[5],R=s[8];return r[0]=a*_+o*M+l*T,r[3]=a*g+o*v+l*w,r[6]=a*p+o*x+l*R,r[1]=c*_+h*M+u*T,r[4]=c*g+h*v+u*w,r[7]=c*p+h*x+u*R,r[2]=d*_+f*M+m*T,r[5]=d*g+f*v+m*w,r[8]=d*p+f*x+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ka.makeScale(t,e)),this}rotate(t){return this.premultiply(ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new qt;function bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qm(){const i=na("canvas");return i.style.display="block",i}const jc={};function Is(i){i in jc||(jc[i]=!0,console.warn(i))}function Ym(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $m(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jm(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=rs(i.r),i.g=rs(i.g),i.b=rs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?pa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Kc=[.64,.33,.3,.6,.15,.06],Zc=[.2126,.7152,.0722],Jc=[.3127,.329],Qc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[gs]:{primaries:Kc,whitePoint:Jc,transfer:pa,toXYZ:Qc,fromXYZ:th,luminanceCoefficients:Zc,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:Kc,whitePoint:Jc,transfer:ue,toXYZ:Qc,fromXYZ:th,luminanceCoefficients:Zc,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});let Fi;class Km{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fi===void 0&&(Fi=na("canvas")),Fi.width=t.width,Fi.height=t.height;const n=Fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=na("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zm=0;class Ed{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oa(s[a].image)):r.push(Oa(s[a]))}else r=Oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Km.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jm=0;class He extends vs{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=yi,s=yi,r=Cn,a=Mi,o=yn,l=qn,c=He.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=_s(),this.name="",this.source=new Ed(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=ud;He.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,s=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(f+1)/2,T=(p+1)/2,w=(h+d)/4,R=(u+_)/4,D=(m+g)/4;return v>x&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=R/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=D/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=D/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qm extends vs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ed(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends Qm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Td extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class t0 extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ci{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-o;const p=l*d+c*f+h*m+u*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const T=Math.sqrt(v),w=Math.atan2(T,p*M);g=Math.sin(g*w)/T,o=Math.sin(o*w)/T}const x=o*M;if(l=l*g+d*x,c=c*g+f*x,h=h*g+m*x,u=u*g+_*x,g===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new I,eh=new ci;class Li{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Es),fr.subVectors(this.max,Es),ki.subVectors(t.a,Es),Oi.subVectors(t.b,Es),Bi.subVectors(t.c,Es),Kn.subVectors(Oi,ki),Zn.subVectors(Bi,Oi),ui.subVectors(ki,Bi);let e=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-ui.z,ui.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,ui.z,0,-ui.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-ui.y,ui.x,0];return!za(e,ki,Oi,Bi,fr)||(e=[1,0,0,0,1,0,0,0,1],!za(e,ki,Oi,Bi,fr))?!1:(pr.crossVectors(Kn,Zn),e=[pr.x,pr.y,pr.z],za(e,ki,Oi,Bi,fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new I,new I,new I,new I,new I,new I,new I,new I],pn=new I,dr=new Li,ki=new I,Oi=new I,Bi=new I,Kn=new I,Zn=new I,ui=new I,Es=new I,fr=new I,pr=new I,di=new I;function za(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);const o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const e0=new Li,Ts=new I,Ha=new I;class nr{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):e0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(Ha)),this.expandByPoint(Ts.copy(t.center).sub(Ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new I,Va=new I,mr=new I,Jn=new I,Ga=new I,gr=new I,Wa=new I;class wd{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Va.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(Va);const r=t.distanceTo(e)*.5,a=-this.direction.dot(mr),o=Jn.dot(this.direction),l=-Jn.dot(mr),c=Jn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Va).addScaledVector(mr,d),f}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){Ga.subVectors(e,t),gr.subVectors(n,t),Wa.crossVectors(Ga,gr);let a=this.direction.dot(Wa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jn.subVectors(this.origin,t);const l=o*this.direction.dot(gr.crossVectors(Jn,gr));if(l<0)return null;const c=o*this.direction.dot(Ga.cross(Jn));if(c<0||l+c>a)return null;const h=-o*Jn.dot(Wa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,g){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),a=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n0,t,i0)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Qn.crossVectors(n,Ze),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Qn.crossVectors(n,Ze)),Qn.normalize(),vr.crossVectors(Ze,Qn),s[0]=Qn.x,s[4]=vr.x,s[8]=Ze.x,s[1]=Qn.y,s[5]=vr.y,s[9]=Ze.y,s[2]=Qn.z,s[6]=vr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],M=n[3],v=n[7],x=n[11],T=n[15],w=s[0],R=s[4],D=s[8],S=s[12],y=s[1],P=s[5],H=s[9],B=s[13],O=s[2],q=s[6],N=s[10],X=s[14],z=s[3],et=s[7],ut=s[11],dt=s[15];return r[0]=a*w+o*y+l*O+c*z,r[4]=a*R+o*P+l*q+c*et,r[8]=a*D+o*H+l*N+c*ut,r[12]=a*S+o*B+l*X+c*dt,r[1]=h*w+u*y+d*O+f*z,r[5]=h*R+u*P+d*q+f*et,r[9]=h*D+u*H+d*N+f*ut,r[13]=h*S+u*B+d*X+f*dt,r[2]=m*w+_*y+g*O+p*z,r[6]=m*R+_*P+g*q+p*et,r[10]=m*D+_*H+g*N+p*ut,r[14]=m*S+_*B+g*X+p*dt,r[3]=M*w+v*y+x*O+T*z,r[7]=M*R+v*P+x*q+T*et,r[11]=M*D+v*H+x*N+T*ut,r[15]=M*S+v*B+x*X+T*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=u*g*c-_*d*c+_*l*f-o*g*f-u*l*p+o*d*p,v=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,x=h*_*c-m*u*c+m*o*f-a*_*f-h*o*p+a*u*p,T=m*u*l-h*_*l-m*o*d+a*_*d+h*o*g-a*u*g,w=e*M+n*v+s*x+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return t[0]=M*R,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*R,t[2]=(o*g*r-_*l*r+_*s*c-n*g*c-o*s*p+n*l*p)*R,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*R,t[4]=v*R,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*R,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*R,t[8]=x*R,t[9]=(m*u*r-h*_*r-m*n*f+e*_*f+h*n*p-e*u*p)*R,t[10]=(a*_*r-m*o*r+m*n*c-e*_*c-a*n*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*R,t[12]=T*R,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*R,t[14]=(m*o*s-a*_*s-m*n*l+e*_*l+a*n*g-e*o*g)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,_=a*h,g=a*u,p=o*u,M=l*c,v=l*h,x=l*u,T=n.x,w=n.y,R=n.z;return s[0]=(1-(_+p))*T,s[1]=(f+x)*T,s[2]=(m-v)*T,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+p))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(m+v)*R,s[9]=(g-M)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=zi.set(s[0],s[1],s[2]).length();const a=zi.set(s[4],s[5],s[6]).length(),o=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const c=1/r,h=1/a,u=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Vn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(o===Vn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ea)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h;let m,_;if(o===Vn)m=(a+r)*u,_=-2*u;else if(o===ea)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new I,mn=new se,n0=new I(0,0,0),i0=new I(1,1,1),Qn=new I,vr=new I,Ze=new I,nh=new se,ih=new ci;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Wl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let s0=0;const sh=new I,Hi=new ci,Fn=new se,_r=new I,ws=new I,r0=new I,a0=new ci,rh=new I(1,0,0),ah=new I(0,1,0),oh=new I(0,0,1),lh={type:"added"},o0={type:"removed"},Vi={type:"childadded",child:null},Xa={type:"childremoved",child:null};class ke extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new I,e=new bn,n=new ci,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new qt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(rh,t)}rotateY(t){return this.rotateOnAxis(ah,t)}rotateZ(t){return this.rotateOnAxis(oh,t)}translateOnAxis(t,e){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rh,t)}translateY(t){return this.translateOnAxis(ah,t)}translateZ(t){return this.translateOnAxis(oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_r.copy(t):_r.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ws,_r,this.up):Fn.lookAt(_r,ws,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,r0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,a0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ke.DEFAULT_UP=new I(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new I,kn=new I,qa=new I,On=new I,Gi=new I,Wi=new I,ch=new I,Ya=new I,$a=new I,ja=new I,Ka=new ce,Za=new ce,Ja=new ce;class xn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),kn.subVectors(n,e),qa.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(kn),l=gn.dot(qa),c=kn.dot(kn),h=kn.dot(qa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ka.setScalar(0),Za.setScalar(0),Ja.setScalar(0),Ka.fromBufferAttribute(t,e),Za.fromBufferAttribute(t,n),Ja.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ka,r.x),a.addScaledVector(Za,r.y),a.addScaledVector(Ja,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),kn.subVectors(t,e),gn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),gn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Gi.subVectors(s,n),Wi.subVectors(r,n),Ya.subVectors(t,n);const l=Gi.dot(Ya),c=Wi.dot(Ya);if(l<=0&&c<=0)return e.copy(n);$a.subVectors(t,s);const h=Gi.dot($a),u=Wi.dot($a);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Gi,a);ja.subVectors(t,r);const f=Gi.dot(ja),m=Wi.dot(ja);if(m>=0&&f<=m)return e.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Wi,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return ch.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(ch,o);const p=1/(g+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Gi,a).addScaledVector(Wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Xm(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Qa(a,r,t+1/3),this.g=Qa(a,r,t),this.b=Qa(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=Ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Jt.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ne(ze.r*255,0,255))*65536+Math.round(Ne(ze.g*255,0,255))*256+Math.round(Ne(ze.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=$e){Jt.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(xr);const n=Fa(ti.h,xr.h,e),s=Fa(ti.s,xr.s,e),r=Fa(ti.l,xr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Nt;Nt.NAMES=Ad;let l0=0;class ir extends vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=_s(),this.name="",this.blending=is,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Po,this.blendDst=Lo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Po&&(n.blendSrc=this.blendSrc),this.blendDst!==Lo&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class on extends ir{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=rd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new I,yr=new at;class un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yc&&(t.usage=this.usage),t}}class Cd extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Rd extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let c0=0;const cn=new se,to=new ke,Xi=new I,Je=new Li,As=new Li,Ie=new I;class Xe extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?Rd:Cd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return to.lookAt(t),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(Je.min,As.min),Je.expandByPoint(Ie),Ie.addVectors(Je.max,As.max),Je.expandByPoint(Ie)):(Je.expandByPoint(As.min),Je.expandByPoint(As.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(t,c),Ie.add(Xi)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new I,l[D]=new I;const c=new I,h=new I,u=new I,d=new at,f=new at,m=new at,_=new I,g=new I;function p(D,S,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),o[D].add(_),o[S].add(_),o[y].add(_),l[D].add(g),l[S].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,S=M.length;D<S;++D){const y=M[D],P=y.start,H=y.count;for(let B=P,O=P+H;B<O;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new I,x=new I,T=new I,w=new I;function R(D){T.fromBufferAttribute(s,D),w.copy(T);const S=o[D];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(w,S);const P=x.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,P)}for(let D=0,S=M.length;D<S;++D){const y=M[D],P=y.start,H=y.count;for(let B=P,O=P+H;B<O;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new un(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hh=new se,fi=new wd,Mr=new nr,uh=new I,Sr=new I,br=new I,Er=new I,eo=new I,Tr=new I,dh=new I,wr=new I;class fe extends ke{constructor(t=new Xe,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(eo.fromBufferAttribute(u,t),a?Tr.addScaledVector(eo,h):Tr.addScaledVector(eo.sub(e),h))}e.add(Tr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(Mr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Mr,uh)===null||fi.origin.distanceToSquared(uh)>(t.far-t.near)**2))&&(hh.copy(r).invert(),fi.copy(t.ray).applyMatrix4(hh),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,T=v;x<T;x+=3){const w=o.getX(x),R=o.getX(x+1),D=o.getX(x+2);s=Ar(this,p,t,n,c,h,u,w,R,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);s=Ar(this,a,t,n,c,h,u,M,v,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=M,T=v;x<T;x+=3){const w=x,R=x+1,D=x+2;s=Ar(this,p,t,n,c,h,u,w,R,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=g,v=g+1,x=g+2;s=Ar(this,a,t,n,c,h,u,M,v,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function h0(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===li,o),l===null)return null;wr.copy(o),wr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(wr);return c<e.near||c>e.far?null:{distance:c,point:wr.clone(),object:i}}function Ar(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Sr),i.getVertexPosition(l,br),i.getVertexPosition(c,Er);const h=h0(i,t,e,n,Sr,br,Er,dh);if(h){const u=new I;xn.getBarycoord(dh,Sr,br,Er,u),s&&(h.uv=xn.getInterpolatedAttribute(s,o,l,c,u,new at)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,l,c,u,new at)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new I,materialIndex:0};xn.getNormal(Sr,br,Er,d.normal),h.face=d,h.barycoord=u}return h}class de extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function m(_,g,p,M,v,x,T,w,R,D,S){const y=x/R,P=T/D,H=x/2,B=T/2,O=w/2,q=R+1,N=D+1;let X=0,z=0;const et=new I;for(let ut=0;ut<N;ut++){const dt=ut*P-B;for(let Pt=0;Pt<q;Pt++){const Gt=Pt*y-H;et[_]=Gt*M,et[g]=dt*v,et[p]=O,c.push(et.x,et.y,et.z),et[_]=0,et[g]=0,et[p]=w>0?1:-1,h.push(et.x,et.y,et.z),u.push(Pt/R),u.push(1-ut/D),X+=1}}for(let ut=0;ut<D;ut++)for(let dt=0;dt<R;dt++){const Pt=d+dt+q*ut,Gt=d+dt+q*(ut+1),j=d+(dt+1)+q*(ut+1),it=d+(dt+1)+q*ut;l.push(Pt,Gt,it),l.push(Gt,j,it),z+=6}o.addGroup(f,z,S),f+=z,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new de(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){const t={};for(let e=0;e<i.length;e++){const n=ds(i[e]);for(const s in n)t[s]=n[s]}return t}function u0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const fs={clone:ds,merge:Ve};var d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends ir{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=u0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ld extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new I,fh=new at,ph=new at;class je extends Ld{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,fh,ph),e.subVectors(ph,fh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Na*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qi=-90,Yi=1;class p0 extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(qi,Yi,t,e);s.layers=this.layers,this.add(s);const r=new je(qi,Yi,t,e);r.layers=this.layers,this.add(r);const a=new je(qi,Yi,t,e);a.layers=this.layers,this.add(a);const o=new je(qi,Yi,t,e);o.layers=this.layers,this.add(o);const l=new je(qi,Yi,t,e);l.layers=this.layers,this.add(l);const c=new je(qi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Dd extends He{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ls,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class m0 extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new de(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Gn});r.uniforms.tEquirect.value=e;const a=new fe(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Cn),new p0(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const no=new I,g0=new I,v0=new qt;class zn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=no.subVectors(n,e).cross(g0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(no),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||v0.getNormalMatrix(t),s=this.coplanarPoint(no).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new nr,Cr=new I;class Xl{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],M=s[13],v=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,g-f,x-p).normalize(),n[1].setComponents(l+r,d+c,g+f,x+p).normalize(),n[2].setComponents(l+a,d+h,g+m,x+M).normalize(),n[3].setComponents(l-a,d-h,g-m,x-M).normalize(),n[4].setComponents(l-o,d-u,g-_,x-v).normalize(),e===Vn)n[5].setComponents(l+o,d+u,g+_,x+v).normalize();else if(e===ea)n[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Cr.x=s.normal.x>0?t.max.x:t.min.x,Cr.y=s.normal.y>0?t.max.y:t.min.y,Cr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Id(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _0(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ge extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const M=p*d-a;for(let v=0;v<c;v++){const x=v*u-r;m.push(x,-M,0),_.push(0,0,1),g.push(v/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const v=M+c*p,x=M+c*(p+1),T=M+1+c*(p+1),w=M+1+c*p;f.push(v,x,w),f.push(x,T,w)}this.setIndex(f),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.widthSegments,t.heightSegments)}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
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
#endif`,vg=`struct PhysicalMaterial {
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
}`,_g=`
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hg=`#ifdef USE_NORMALMAP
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
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iv=`float getShadowMask() {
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
}`,sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,lv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`#include <common>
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
}`,Tv=`#if DEPTH_PACKING == 3200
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
}`,wv=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Uv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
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
}`,Fv=`#define MATCAP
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
}`,kv=`#define MATCAP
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,zv=`#define PHONG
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
}`,Hv=`#define PHONG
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
}`,Vv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
}`,Wv=`#define TOON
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
}`,Xv=`#define TOON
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
}`,qv=`uniform float size;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,$v=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Kv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:x0,alphahash_pars_fragment:y0,alphamap_fragment:M0,alphamap_pars_fragment:S0,alphatest_fragment:b0,alphatest_pars_fragment:E0,aomap_fragment:T0,aomap_pars_fragment:w0,batching_pars_vertex:A0,batching_vertex:C0,begin_vertex:R0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:I0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:k0,color_fragment:O0,color_pars_fragment:B0,color_pars_vertex:z0,color_vertex:H0,common:V0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:$0,colorspace_fragment:j0,colorspace_pars_fragment:K0,envmap_fragment:Z0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Q0,envmap_pars_vertex:tg,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:ag,lightmap_pars_fragment:og,lights_lambert_fragment:lg,lights_lambert_pars_fragment:cg,lights_pars_begin:hg,lights_toon_fragment:dg,lights_toon_pars_fragment:fg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:vg,lights_fragment_begin:_g,lights_fragment_maps:xg,lights_fragment_end:yg,logdepthbuf_fragment:Mg,logdepthbuf_pars_fragment:Sg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:Eg,map_fragment:Tg,map_pars_fragment:wg,map_particle_fragment:Ag,map_particle_pars_fragment:Cg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Lg,morphcolor_vertex:Dg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Ug,morphtarget_vertex:Ng,normal_fragment_begin:Fg,normal_fragment_maps:kg,normal_pars_fragment:Og,normal_pars_vertex:Bg,normal_vertex:zg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:qg,packing:Yg,premultiplied_alpha_fragment:$g,project_vertex:jg,dithering_fragment:Kg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:tv,shadowmap_pars_vertex:ev,shadowmap_vertex:nv,shadowmask_pars_fragment:iv,skinbase_vertex:sv,skinning_pars_vertex:rv,skinning_vertex:av,skinnormal_vertex:ov,specularmap_fragment:lv,specularmap_pars_fragment:cv,tonemapping_fragment:hv,tonemapping_pars_fragment:uv,transmission_fragment:dv,transmission_pars_fragment:fv,uv_pars_fragment:pv,uv_pars_vertex:mv,uv_vertex:gv,worldpos_vertex:vv,background_vert:_v,background_frag:xv,backgroundCube_vert:yv,backgroundCube_frag:Mv,cube_vert:Sv,cube_frag:bv,depth_vert:Ev,depth_frag:Tv,distanceRGBA_vert:wv,distanceRGBA_frag:Av,equirect_vert:Cv,equirect_frag:Rv,linedashed_vert:Pv,linedashed_frag:Lv,meshbasic_vert:Dv,meshbasic_frag:Iv,meshlambert_vert:Uv,meshlambert_frag:Nv,meshmatcap_vert:Fv,meshmatcap_frag:kv,meshnormal_vert:Ov,meshnormal_frag:Bv,meshphong_vert:zv,meshphong_frag:Hv,meshphysical_vert:Vv,meshphysical_frag:Gv,meshtoon_vert:Wv,meshtoon_frag:Xv,points_vert:qv,points_frag:Yv,shadow_vert:$v,shadow_frag:jv,sprite_vert:Kv,sprite_frag:Zv},pt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ve([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ve([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ve([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ve([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ve([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ve([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ve([pt.points,pt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ve([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ve([pt.common,pt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ve([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ve([pt.sprite,pt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ve([pt.common,pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ve([pt.lights,pt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Tn.physical={uniforms:Ve([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Rr={r:0,b:0,g:0},mi=new bn,Jv=new se;function Qv(i,t,e,n,s,r,a){const o=new Nt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const x=m(M);x===null?p(o,l):x&&x.isColor&&(p(x,1),v=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){const x=m(v);x&&(x.isCubeTexture||x.mapping===fa)?(h===void 0&&(h=new fe(new de(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:ds(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(v.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(mi)),h.material.toneMapped=Jt.getTransfer(x.colorSpace)!==ue,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new fe(new Ge(2,2),new Pe({name:"BackgroundMaterial",uniforms:ds(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Rr,Pd(i)),n.buffers.color.setClear(Rr.r,Rr.g,Rr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:g}}function t_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(y,P,H,B,O){let q=!1;const N=u(B,H,P);r!==N&&(r=N,c(r.object)),q=f(y,B,H,O),q&&m(y,B,H,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(y,P,H,B),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,P,H){const B=H.wireframe===!0;let O=n[y.id];O===void 0&&(O={},n[y.id]=O);let q=O[P.id];q===void 0&&(q={},O[P.id]=q);let N=q[B];return N===void 0&&(N=d(l()),q[B]=N),N}function d(y){const P=[],H=[],B=[];for(let O=0;O<e;O++)P[O]=0,H[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:B,object:y,attributes:{},index:null}}function f(y,P,H,B){const O=r.attributes,q=P.attributes;let N=0;const X=H.getAttributes();for(const z in X)if(X[z].location>=0){const ut=O[z];let dt=q[z];if(dt===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor)),ut===void 0||ut.attribute!==dt||dt&&ut.data!==dt.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function m(y,P,H,B){const O={},q=P.attributes;let N=0;const X=H.getAttributes();for(const z in X)if(X[z].location>=0){let ut=q[z];ut===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor));const dt={};dt.attribute=ut,ut&&ut.data&&(dt.data=ut.data),O[z]=dt,N++}r.attributes=O,r.attributesNum=N,r.index=B}function _(){const y=r.newAttributes;for(let P=0,H=y.length;P<H;P++)y[P]=0}function g(y){p(y,0)}function p(y,P){const H=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;H[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),O[y]!==P&&(i.vertexAttribDivisor(y,P),O[y]=P)}function M(){const y=r.newAttributes,P=r.enabledAttributes;for(let H=0,B=P.length;H<B;H++)P[H]!==y[H]&&(i.disableVertexAttribArray(H),P[H]=0)}function v(y,P,H,B,O,q,N){N===!0?i.vertexAttribIPointer(y,P,H,O,q):i.vertexAttribPointer(y,P,H,B,O,q)}function x(y,P,H,B){_();const O=B.attributes,q=H.getAttributes(),N=P.defaultAttributeValues;for(const X in q){const z=q[X];if(z.location>=0){let et=O[X];if(et===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){const ut=et.normalized,dt=et.itemSize,Pt=t.get(et);if(Pt===void 0)continue;const Gt=Pt.buffer,j=Pt.type,it=Pt.bytesPerElement,yt=j===i.INT||j===i.UNSIGNED_INT||et.gpuType===kl;if(et.isInterleavedBufferAttribute){const lt=et.data,Lt=lt.stride,Ot=et.offset;if(lt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<z.locationSize;Ut++)p(z.location+Ut,lt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ut=0;Ut<z.locationSize;Ut++)g(z.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let Ut=0;Ut<z.locationSize;Ut++)v(z.location+Ut,dt/z.locationSize,j,ut,Lt*it,(Ot+dt/z.locationSize*Ut)*it,yt)}else{if(et.isInstancedBufferAttribute){for(let lt=0;lt<z.locationSize;lt++)p(z.location+lt,et.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let lt=0;lt<z.locationSize;lt++)g(z.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let lt=0;lt<z.locationSize;lt++)v(z.location+lt,dt/z.locationSize,j,ut,dt*it,dt/z.locationSize*lt*it,yt)}}else if(N!==void 0){const ut=N[X];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(z.location,ut);break;case 3:i.vertexAttrib3fv(z.location,ut);break;case 4:i.vertexAttrib4fv(z.location,ut);break;default:i.vertexAttrib1fv(z.location,ut)}}}}M()}function T(){D();for(const y in n){const P=n[y];for(const H in P){const B=P[H];for(const O in B)h(B[O].object),delete B[O];delete P[H]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const H in P){const B=P[H];for(const O in B)h(B[O].object),delete B[O];delete P[H]}delete n[y.id]}function R(y){for(const P in n){const H=n[P];if(H[y.id]===void 0)continue;const B=H[y.id];for(const O in B)h(B[O].object),delete B[O];delete H[y.id]}}function D(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function e_(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function n_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==yn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const D=R===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==qn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Rn&&!D)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function i_(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new zn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,v=M*4;let x=p.clippingState||null;l.value=x,x=h(m,d,v,f);for(let T=0;T!==v;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function s_(i){let t=new WeakMap;function e(a,o){return o===Bo?a.mapping=ls:o===zo&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Bo||o===zo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new m0(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ql extends Ld{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ts=4,mh=[.125,.215,.35,.446,.526,.582],xi=20,io=new ql,gh=new Nt;let so=null,ro=0,ao=0,oo=!1;const vi=(1+Math.sqrt(5))/2,$i=1/vi,vh=[new I(-vi,$i,0),new I(vi,$i,0),new I(-$i,0,vi),new I($i,0,vi),new I(0,vi,-$i),new I(0,vi,$i),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class ml{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(so,ro,ao),this._renderer.xr.enabled=oo,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),so=this._renderer.getRenderTarget(),ro=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Sn,format:yn,colorSpace:gs,depthBuffer:!1},s=_h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r_(r)),this._blurMaterial=a_(r,t,e)}return s}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,io)}_sceneToCubeUV(t,e,n,s){const o=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(gh),h.toneMapping=oi,h.autoClear=!1;const f=new on({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),m=new fe(new de,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(gh),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const v=this._cubeSize;Pr(s,M*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Pr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,io)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vh[(s-r-1)%vh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new fe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xi-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):xi;g>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xi}`);const p=[];let M=0;for(let R=0;R<xi;++R){const D=R/_,S=Math.exp(-D*D/2);p.push(S),R===0?M+=S:R<g&&(M+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;const x=this._sizeLods[s],T=3*x*(s>v-ts?s-v+ts:0),w=4*(this._cubeSize-x);Pr(e,T,w,3*x,2*x),l.setRenderTarget(e),l.render(u,io)}}function r_(i){const t=[],e=[],n=[];let s=i;const r=i-ts+1+mh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ts?l=mh[a-i+ts-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*f),v=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let w=0;w<f;w++){const R=w%3*2/3-1,D=w>2?0:-1,S=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];M.set(S,_*m*w),v.set(d,g*m*w);const y=[w,w,w,w,w,w];x.set(y,p*m*w)}const T=new Xe;T.setAttribute("position",new un(M,_)),T.setAttribute("uv",new un(v,g)),T.setAttribute("faceIndex",new un(x,p)),t.push(T),s>ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _h(i,t,e){const n=new an(i,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function a_(i,t,e){const n=new Float32Array(xi),s=new I(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function xh(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function yh(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function o_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Bo||l===zo,h=l===ls||l===cs;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ml(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ml(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function l_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function c_(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)t.update(d[m],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){const T=M[v+0],w=M[v+1],R=M[v+2];d.push(T,w,w,R,R,T)}}else if(m!==void 0){const M=m.array;_=m.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const T=v+0,w=v+1,R=v+2;d.push(T,w,w,R,R,T)}}else return;const g=new(bd(d)?Rd:Cd)(d,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function h_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function u_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d_(i,t,e){const n=new WeakMap,s=new ce;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;f===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let x=o.attributes.position.count*v,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const w=new Float32Array(x*T*4*u),R=new Td(w,x,T,u);R.type=Rn,R.needsUpdate=!0;const D=v*4;for(let y=0;y<u;y++){const P=g[y],H=p[y],B=M[y],O=x*T*4*y;for(let q=0;q<P.count;q++){const N=q*D;f===!0&&(s.fromBufferAttribute(P,q),w[O+N+0]=s.x,w[O+N+1]=s.y,w[O+N+2]=s.z,w[O+N+3]=0),m===!0&&(s.fromBufferAttribute(H,q),w[O+N+4]=s.x,w[O+N+5]=s.y,w[O+N+6]=s.z,w[O+N+7]=0),_===!0&&(s.fromBufferAttribute(B,q),w[O+N+8]=s.x,w[O+N+9]=s.y,w[O+N+10]=s.z,w[O+N+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new at(x,T)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function f_(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Ud extends He{constructor(t,e,n,s,r,a,o,l,c,h=ss){if(h!==ss&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ss&&(n=wi),n===void 0&&h===us&&(n=hs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Nd=new He,Mh=new Ud(1,1),Fd=new Td,kd=new t0,Od=new Dd,Sh=[],bh=[],Eh=new Float32Array(16),Th=new Float32Array(9),wh=new Float32Array(4);function xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Sh[s];if(r===void 0&&(r=new Float32Array(s),Sh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ma(i,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function g_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function v_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function __(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),De(e,n)}}function x_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),De(e,n)}}function y_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),De(e,n)}}function M_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function S_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function b_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function E_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function T_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function w_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function A_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function C_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function R_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mh.compareFunction=Sd,r=Mh):r=Nd,e.setTexture2D(t||r,s)}function P_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kd,s)}function L_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Od,s)}function D_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fd,s)}function I_(i){switch(i){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return v_;case 35674:return __;case 35675:return x_;case 35676:return y_;case 5124:case 35670:return M_;case 35667:case 35671:return S_;case 35668:case 35672:return b_;case 35669:case 35673:return E_;case 5125:return T_;case 36294:return w_;case 36295:return A_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function U_(i,t){i.uniform1fv(this.addr,t)}function N_(i,t){const e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function F_(i,t){const e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function k_(i,t){const e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function O_(i,t){const e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B_(i,t){const e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z_(i,t){const e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function H_(i,t){i.uniform1iv(this.addr,t)}function V_(i,t){i.uniform2iv(this.addr,t)}function G_(i,t){i.uniform3iv(this.addr,t)}function W_(i,t){i.uniform4iv(this.addr,t)}function X_(i,t){i.uniform1uiv(this.addr,t)}function q_(i,t){i.uniform2uiv(this.addr,t)}function Y_(i,t){i.uniform3uiv(this.addr,t)}function $_(i,t){i.uniform4uiv(this.addr,t)}function j_(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Nd,r[a])}function K_(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kd,r[a])}function Z_(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Od,r[a])}function J_(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fd,r[a])}function Q_(i){switch(i){case 5126:return U_;case 35664:return N_;case 35665:return F_;case 35666:return k_;case 35674:return O_;case 35675:return B_;case 35676:return z_;case 5124:case 35670:return H_;case 35667:case 35671:return V_;case 35668:case 35672:return G_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}class tx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}}class ex{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q_(e.type)}}class nx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const lo=/(\w+)(\])?(\[|\.)?/g;function Ah(i,t){i.seq.push(t),i.map[t.id]=t}function ix(i,t,e){const n=i.name,s=n.length;for(lo.lastIndex=0;;){const r=lo.exec(n),a=lo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ah(e,c===void 0?new tx(o,i,t):new ex(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new nx(o),Ah(e,u)),e=u}}}class Yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ix(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ch(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const sx=37297;let rx=0;function ax(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Rh=new qt;function ox(i){Jt._getMatrix(Rh,Jt.workingColorSpace,i);const t=`mat3( ${Rh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case pa:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ph(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ax(i.getShaderSource(t),a)}else return s}function lx(i,t){const e=ox(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cx(i,t){let e;switch(t){case ad:e="Linear";break;case od:e="Reinhard";break;case ld:e="Cineon";break;case Fl:e="ACESFilmic";break;case cd:e="AgX";break;case hd:e="Neutral";break;case Im:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lr=new I;function hx(){Jt.getLuminanceCoefficients(Lr);const i=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function dx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Us(i){return i!==""}function Lh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const px=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(px,gx)}const mx=new Map;function gx(i,t){let e=$t[t];if(e===void 0){const n=mx.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gl(e)}const vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace(vx,_x)}function _x(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function xx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===dm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function yx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function Sx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rd:t="ENVMAP_BLENDING_MULTIPLY";break;case Lm:t="ENVMAP_BLENDING_MIX";break;case Dm:t="ENVMAP_BLENDING_ADD";break}return t}function bx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ex(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=xx(e),c=yx(e),h=Mx(e),u=Sx(e),d=bx(e),f=ux(e),m=dx(r),_=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Us).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(g=[Uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[Uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?$t.tonemapping_pars_fragment:"",e.toneMapping!==oi?cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,lx("linearToOutputTexel",e.outputColorSpace),hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),a=gl(a),a=Lh(a,e),a=Dh(a,e),o=gl(o),o=Lh(o,e),o=Dh(o,e),a=Ih(a),o=Ih(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+g+a,x=M+p+o,T=Ch(s,s.VERTEX_SHADER,v),w=Ch(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(T).trim(),O=s.getShaderInfoLog(w).trim();let q=!0,N=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,w);else{const X=Ph(s,T,"vertex"),z=Ph(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+X+`
`+z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||O==="")&&(N=!1);N&&(P.diagnostics={runnable:q,programLog:H,vertexShader:{log:B,prefix:g},fragmentShader:{log:O,prefix:p}})}s.deleteShader(T),s.deleteShader(w),D=new Yr(s,_),S=fx(s,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,sx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let Tx=0;class wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ax(t),e.set(t,n)),n}}class Ax{constructor(t){this.id=Tx++,this.code=t,this.usedTimes=0}}function Cx(i,t,e,n,s,r,a){const o=new Wl,l=new wx,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,P,H,B){const O=H.fog,q=B.geometry,N=S.isMeshStandardMaterial?H.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),z=X&&X.mapping===fa?X.image.height:null,et=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,dt=ut!==void 0?ut.length:0;let Pt=0;q.morphAttributes.position!==void 0&&(Pt=1),q.morphAttributes.normal!==void 0&&(Pt=2),q.morphAttributes.color!==void 0&&(Pt=3);let Gt,j,it,yt;if(et){const he=Tn[et];Gt=he.vertexShader,j=he.fragmentShader}else Gt=S.vertexShader,j=S.fragmentShader,l.update(S),it=l.getVertexShaderID(S),yt=l.getFragmentShaderID(S);const lt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Ot=B.isInstancedMesh===!0,Ut=B.isBatchedMesh===!0,te=!!S.map,Q=!!S.matcap,ct=!!X,L=!!S.aoMap,Dt=!!S.lightMap,st=!!S.bumpMap,bt=!!S.normalMap,ft=!!S.displacementMap,Ft=!!S.emissiveMap,Mt=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,K=S.dispersion>0,tt=S.iridescence>0,Z=S.sheen>0,wt=S.transmission>0,mt=b&&!!S.anisotropyMap,St=V&&!!S.clearcoatMap,Kt=V&&!!S.clearcoatNormalMap,ot=V&&!!S.clearcoatRoughnessMap,Et=tt&&!!S.iridescenceMap,kt=tt&&!!S.iridescenceThicknessMap,zt=Z&&!!S.sheenColorMap,Tt=Z&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,Yt=!!S.specularColorMap,ve=!!S.specularIntensityMap,U=wt&&!!S.transmissionMap,gt=wt&&!!S.thicknessMap,Y=!!S.gradientMap,J=!!S.alphaMap,xt=S.alphaTest>0,vt=!!S.alphaHash,Wt=!!S.extensions;let Te=oi;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Te=i.toneMapping);const Oe={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Gt,fragmentShader:j,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:yt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ut,batchingColor:Ut&&B._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&B.instanceColor!==null,instancingMorph:Ot&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:gs,alphaToCoverage:!!S.alphaToCoverage,map:te,matcap:Q,envMap:ct,envMapMode:ct&&X.mapping,envMapCubeUVHeight:z,aoMap:L,lightMap:Dt,bumpMap:st,normalMap:bt,displacementMap:d&&ft,emissiveMap:Ft,normalMapObjectSpace:bt&&S.normalMapType===km,normalMapTangentSpace:bt&&S.normalMapType===Md,metalnessMap:Mt,roughnessMap:C,anisotropy:b,anisotropyMap:mt,clearcoat:V,clearcoatMap:St,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ot,dispersion:K,iridescence:tt,iridescenceMap:Et,iridescenceThicknessMap:kt,sheen:Z,sheenColorMap:zt,sheenRoughnessMap:Tt,specularMap:Zt,specularColorMap:Yt,specularIntensityMap:ve,transmission:wt,transmissionMap:U,thicknessMap:gt,gradientMap:Y,opaque:S.transparent===!1&&S.blending===is&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:xt,alphaHash:vt,combine:S.combine,mapUv:te&&_(S.map.channel),aoMapUv:L&&_(S.aoMap.channel),lightMapUv:Dt&&_(S.lightMap.channel),bumpMapUv:st&&_(S.bumpMap.channel),normalMapUv:bt&&_(S.normalMap.channel),displacementMapUv:ft&&_(S.displacementMap.channel),emissiveMapUv:Ft&&_(S.emissiveMap.channel),metalnessMapUv:Mt&&_(S.metalnessMap.channel),roughnessMapUv:C&&_(S.roughnessMap.channel),anisotropyMapUv:mt&&_(S.anisotropyMap.channel),clearcoatMapUv:St&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(S.sheenRoughnessMap.channel),specularMapUv:Zt&&_(S.specularMap.channel),specularColorMapUv:Yt&&_(S.specularColorMap.channel),specularIntensityMapUv:ve&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:gt&&_(S.thicknessMap.channel),alphaMapUv:J&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(bt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(te||J),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Pt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:Ft&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===nn,flipSided:S.side===We,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&S.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const y=m[S.type];let P;if(y){const H=Tn[y];P=fs.clone(H.uniforms)}else P=S.uniforms;return P}function T(S,y){let P;for(let H=0,B=h.length;H<B;H++){const O=h[H];if(O.cacheKey===y){P=O,++P.usedTimes;break}}return P===void 0&&(P=new Ex(i,y,S,r),h.push(P)),P}function w(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:D}}function Rx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Nh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function o(u,d,f,m,_,g){const p=a(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,_,g){const p=a(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Px),n.length>1&&n.sort(d||Nh),s.length>1&&s.sort(d||Nh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Lx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Fh,i.set(n,[a])):s>=r.length?(a=new Fh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Nt};break;case"SpotLight":e={position:new I,direction:new I,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Ix(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ux=0;function Nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fx(i){const t=new Dx,e=Ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new se,a=new se;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,v=0,x=0,T=0,w=0,R=0;c.sort(Nx);for(let S=0,y=c.length;S<y;S++){const P=c[S],H=P.color,B=P.intensity,O=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*B,u+=H.g*B,d+=H.b*B;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],B);R++}else if(P.isDirectionalLight){const N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,z=e.get(P);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=N,f++}else if(P.isSpotLight){const N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(H).multiplyScalar(B),N.distance=O,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[_]=N;const X=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,X.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=X.matrix,P.castShadow){const z=e.get(P);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=q,x++}_++}else if(P.isRectAreaLight){const N=t.get(P);N.color.copy(H).multiplyScalar(B),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=N,g++}else if(P.isPointLight){const N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){const X=P.shadow,z=e.get(P);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=P.shadow.matrix,v++}n.point[m]=N,m++}else if(P.isHemisphereLight){const N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(B),N.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=N,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==v||D.numSpotShadows!==x||D.numSpotMaps!==T||D.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,D.directionalLength=f,D.pointLength=m,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=v,D.numSpotShadows=x,D.numSpotMaps=T,D.numLightProbes=R,n.version=Ux++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const v=c[p];if(v.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(v.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(v.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function kh(i){const t=new Fx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function kx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new kh(i),t.set(s,[o])):r>=a.length?(o=new kh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Ox extends ir{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Bx extends ir{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`;function Vx(i,t,e){let n=new Xl;const s=new at,r=new at,a=new ce,o=new Ox({depthPacking:Fm}),l=new Bx,c={},h=e.maxTextureSize,u={[li]:We,[We]:li,[nn]:nn},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:zx,fragmentShader:Hx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Xe;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let p=this.type;this.render=function(w,R,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Gn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=p!==Bn&&this.type===Bn,O=p===Bn&&this.type!==Bn;for(let q=0,N=w.length;q<N;q++){const X=w[q],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const et=z.getFrameExtents();if(s.multiply(et),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,z.mapSize.y=r.y)),z.map===null||B===!0||O===!0){const dt=this.type!==Bn?{minFilter:rn,magFilter:rn}:{};z.map!==null&&z.map.dispose(),z.map=new an(s.x,s.y,dt),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const ut=z.getViewportCount();for(let dt=0;dt<ut;dt++){const Pt=z.getViewport(dt);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),H.viewport(a),z.updateMatrices(X,dt),n=z.getFrustum(),x(R,D,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Bn&&M(z,D),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,y,P)};function M(w,R){const D=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new an(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,D,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,D,f,_,null)}function v(w,R,D,S){let y=null;const P=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)y=P;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const H=y.uuid,B=R.uuid;let O=c[H];O===void 0&&(O={},c[H]=O);let q=O[B];q===void 0&&(q=y.clone(),O[B]=q,R.addEventListener("dispose",T)),y=q}if(y.visible=R.visible,y.wireframe=R.wireframe,S===Bn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const H=i.properties.get(y);H.light=D}return y}function x(w,R,D,S,y){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Bn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const B=t.update(w),O=w.material;if(Array.isArray(O)){const q=B.groups;for(let N=0,X=q.length;N<X;N++){const z=q[N],et=O[z.materialIndex];if(et&&et.visible){const ut=v(w,et,S,y);w.onBeforeShadow(i,w,R,D,B,ut,z),i.renderBufferDirect(D,null,B,ut,w,z),w.onAfterShadow(i,w,R,D,B,ut,z)}}}else if(O.visible){const q=v(w,O,S,y);w.onBeforeShadow(i,w,R,D,B,q,null),i.renderBufferDirect(D,null,B,q,w,null),w.onAfterShadow(i,w,R,D,B,q,null)}}const H=w.children;for(let B=0,O=H.length;B<O;B++)x(H[B],R,D,S,y)}function T(w){w.target.removeEventListener("dispose",T);for(const D in c){const S=c[D],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Gx={[Do]:Io,[Uo]:ko,[No]:Oo,[os]:Fo,[Io]:Do,[ko]:Uo,[Oo]:No,[Fo]:os};function Wx(i,t){function e(){let U=!1;const gt=new ce;let Y=null;const J=new ce(0,0,0,0);return{setMask:function(xt){Y!==xt&&!U&&(i.colorMask(xt,xt,xt,xt),Y=xt)},setLocked:function(xt){U=xt},setClear:function(xt,vt,Wt,Te,Oe){Oe===!0&&(xt*=Te,vt*=Te,Wt*=Te),gt.set(xt,vt,Wt,Te),J.equals(gt)===!1&&(i.clearColor(xt,vt,Wt,Te),J.copy(gt))},reset:function(){U=!1,Y=null,J.set(-1,0,0,0)}}}function n(){let U=!1,gt=!1,Y=null,J=null,xt=null;return{setReversed:function(vt){if(gt!==vt){const Wt=t.get("EXT_clip_control");gt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const Te=xt;xt=null,this.setClear(Te)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?lt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(vt){Y!==vt&&!U&&(i.depthMask(vt),Y=vt)},setFunc:function(vt){if(gt&&(vt=Gx[vt]),J!==vt){switch(vt){case Do:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=vt}},setLocked:function(vt){U=vt},setClear:function(vt){xt!==vt&&(gt&&(vt=1-vt),i.clearDepth(vt),xt=vt)},reset:function(){U=!1,Y=null,J=null,xt=null,gt=!1}}}function s(){let U=!1,gt=null,Y=null,J=null,xt=null,vt=null,Wt=null,Te=null,Oe=null;return{setTest:function(he){U||(he?lt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(he){gt!==he&&!U&&(i.stencilMask(he),gt=he)},setFunc:function(he,dn,Ln){(Y!==he||J!==dn||xt!==Ln)&&(i.stencilFunc(he,dn,Ln),Y=he,J=dn,xt=Ln)},setOp:function(he,dn,Ln){(vt!==he||Wt!==dn||Te!==Ln)&&(i.stencilOp(he,dn,Ln),vt=he,Wt=dn,Te=Ln)},setLocked:function(he){U=he},setClear:function(he){Oe!==he&&(i.clearStencil(he),Oe=he)},reset:function(){U=!1,gt=null,Y=null,J=null,xt=null,vt=null,Wt=null,Te=null,Oe=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,v=null,x=null,T=null,w=null,R=new Nt(0,0,0),D=0,S=!1,y=null,P=null,H=null,B=null,O=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,X=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=X>=2);let et=null,ut={};const dt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Gt=new ce().fromArray(dt),j=new ce().fromArray(Pt);function it(U,gt,Y,J){const xt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(U,vt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Y;Wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(gt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return vt}const yt={};yt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(os),st(!1),bt(Gc),lt(i.CULL_FACE),L(Gn);function lt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Lt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ot(U,gt){return u[U]!==gt?(i.bindFramebuffer(U,gt),u[U]=gt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ut(U,gt){let Y=f,J=!1;if(U){Y=d.get(gt),Y===void 0&&(Y=[],d.set(gt,Y));const xt=U.textures;if(Y.length!==xt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Wt=xt.length;vt<Wt;vt++)Y[vt]=i.COLOR_ATTACHMENT0+vt;Y.length=xt.length,J=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,J=!0);J&&i.drawBuffers(Y)}function te(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const Q={[_i]:i.FUNC_ADD,[pm]:i.FUNC_SUBTRACT,[mm]:i.FUNC_REVERSE_SUBTRACT};Q[gm]=i.MIN,Q[vm]=i.MAX;const ct={[_m]:i.ZERO,[xm]:i.ONE,[ym]:i.SRC_COLOR,[Po]:i.SRC_ALPHA,[wm]:i.SRC_ALPHA_SATURATE,[Em]:i.DST_COLOR,[Sm]:i.DST_ALPHA,[Mm]:i.ONE_MINUS_SRC_COLOR,[Lo]:i.ONE_MINUS_SRC_ALPHA,[Tm]:i.ONE_MINUS_DST_COLOR,[bm]:i.ONE_MINUS_DST_ALPHA,[Am]:i.CONSTANT_COLOR,[Cm]:i.ONE_MINUS_CONSTANT_COLOR,[Rm]:i.CONSTANT_ALPHA,[Pm]:i.ONE_MINUS_CONSTANT_ALPHA};function L(U,gt,Y,J,xt,vt,Wt,Te,Oe,he){if(U===Gn){_===!0&&(Lt(i.BLEND),_=!1);return}if(_===!1&&(lt(i.BLEND),_=!0),U!==fm){if(U!==g||he!==S){if((p!==_i||x!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,x=_i),he)switch(U){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,v=null,T=null,w=null,R.set(0,0,0),D=0,g=U,S=he}return}xt=xt||gt,vt=vt||Y,Wt=Wt||J,(gt!==p||xt!==x)&&(i.blendEquationSeparate(Q[gt],Q[xt]),p=gt,x=xt),(Y!==M||J!==v||vt!==T||Wt!==w)&&(i.blendFuncSeparate(ct[Y],ct[J],ct[vt],ct[Wt]),M=Y,v=J,T=vt,w=Wt),(Te.equals(R)===!1||Oe!==D)&&(i.blendColor(Te.r,Te.g,Te.b,Oe),R.copy(Te),D=Oe),g=U,S=!1}function Dt(U,gt){U.side===nn?Lt(i.CULL_FACE):lt(i.CULL_FACE);let Y=U.side===We;gt&&(Y=!Y),st(Y),U.blending===is&&U.transparent===!1?L(Gn):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ft(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function bt(U){U!==hm?(lt(i.CULL_FACE),U!==P&&(U===Gc?i.cullFace(i.BACK):U===um?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),P=U}function ft(U){U!==H&&(N&&i.lineWidth(U),H=U)}function Ft(U,gt,Y){U?(lt(i.POLYGON_OFFSET_FILL),(B!==gt||O!==Y)&&(i.polygonOffset(gt,Y),B=gt,O=Y)):Lt(i.POLYGON_OFFSET_FILL)}function Mt(U){U?lt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+q-1),et!==U&&(i.activeTexture(U),et=U)}function b(U,gt,Y){Y===void 0&&(et===null?Y=i.TEXTURE0+q-1:Y=et);let J=ut[Y];J===void 0&&(J={type:void 0,texture:void 0},ut[Y]=J),(J.type!==U||J.texture!==gt)&&(et!==Y&&(i.activeTexture(Y),et=Y),i.bindTexture(U,gt||yt[U]),J.type=U,J.texture=gt)}function V(){const U=ut[et];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(U){Gt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Gt.copy(U))}function Tt(U){j.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function Zt(U,gt){let Y=c.get(gt);Y===void 0&&(Y=new WeakMap,c.set(gt,Y));let J=Y.get(U);J===void 0&&(J=i.getUniformBlockIndex(gt,U.name),Y.set(U,J))}function Yt(U,gt){const J=c.get(gt).get(U);l.get(gt)!==J&&(i.uniformBlockBinding(gt,J,U.__bindingPointIndex),l.set(gt,J))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,ut={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,v=null,x=null,T=null,w=null,R=new Nt(0,0,0),D=0,S=!1,y=null,P=null,H=null,B=null,O=null,Gt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Lt,bindFramebuffer:Ot,drawBuffers:Ut,useProgram:te,setBlending:L,setMaterial:Dt,setFlipSided:st,setCullFace:bt,setLineWidth:ft,setPolygonOffset:Ft,setScissorTest:Mt,activeTexture:C,bindTexture:b,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:Et,texImage3D:kt,updateUBOMapping:Zt,uniformBlockBinding:Yt,texStorage2D:Kt,texStorage3D:ot,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:mt,compressedTexSubImage3D:St,scissor:zt,viewport:Tt,reset:ve}}function Oh(i,t,e,n){const s=Xx(n);switch(e){case md:return i*t;case vd:return i*t;case _d:return i*t*2;case zl:return i*t/s.components*s.byteLength;case Hl:return i*t/s.components*s.byteLength;case xd:return i*t*2/s.components*s.byteLength;case Vl:return i*t*2/s.components*s.byteLength;case gd:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case Gl:return i*t*4/s.components*s.byteLength;case Vr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:case Xo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Wo:return Math.max(i,8)*Math.max(t,8)/2;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qr:case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yd:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xx(i){switch(i){case qn:case dd:return{byteLength:1,components:1};case js:case fd:case Sn:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case wi:case kl:case Rn:return{byteLength:4,components:1};case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function qx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return f?new OffscreenCanvas(C,b):na("canvas")}function _(C,b,V){let K=1;const tt=Mt(C);if((tt.width>V||tt.height>V)&&(K=V/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(K*tt.width),wt=Math.floor(K*tt.height);u===void 0&&(u=m(Z,wt));const mt=b?m(Z,wt):u;return mt.width=Z,mt.height=wt,mt.getContext("2d").drawImage(C,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+wt+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,V,K,tt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=b;if(b===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),b===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),b===i.RGBA){const wt=tt?pa:Jt.getTransfer(K);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=wt===ue?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(C,b){let V;return C?b===null||b===wi||b===hs?V=i.DEPTH24_STENCIL8:b===Rn?V=i.DEPTH32F_STENCIL8:b===js&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wi||b===hs?V=i.DEPTH_COMPONENT24:b===Rn?V=i.DEPTH_COMPONENT32F:b===js&&(V=i.DEPTH_COMPONENT16),V}function T(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==Cn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function w(C){const b=C.target;b.removeEventListener("dispose",w),D(b),b.isVideoTexture&&h.delete(b)}function R(C){const b=C.target;b.removeEventListener("dispose",R),y(b)}function D(C){const b=n.get(C);if(b.__webglInit===void 0)return;const V=C.source,K=d.get(V);if(K){const tt=K[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(C),Object.keys(K).length===0&&d.delete(V)}n.remove(C)}function S(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const V=C.source,K=d.get(V);delete K[b.__cacheKey],a.memory.textures--}function y(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let tt=0;tt<b.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=C.textures;for(let K=0,tt=V.length;K<tt;K++){const Z=n.get(V[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(V[K])}n.remove(C)}let P=0;function H(){P=0}function B(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function O(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function q(C,b){const V=n.get(C);if(C.isVideoTexture&&ft(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,C,b);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function N(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){j(V,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function X(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){j(V,C,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function z(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){it(V,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const et={[$s]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},ut={[rn]:i.NEAREST,[Um]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Ua]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},dt={[Om]:i.NEVER,[Wm]:i.ALWAYS,[Bm]:i.LESS,[Sd]:i.LEQUAL,[zm]:i.EQUAL,[Gm]:i.GEQUAL,[Hm]:i.GREATER,[Vm]:i.NOTEQUAL};function Pt(C,b){if(b.type===Rn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Cn||b.magFilter===Ua||b.magFilter===hr||b.magFilter===Mi||b.minFilter===Cn||b.minFilter===Ua||b.minFilter===hr||b.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,et[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,et[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,et[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ut[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ut[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==hr&&b.minFilter!==Mi||b.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Gt(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",w));const K=b.source;let tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));const Z=O(b);if(Z!==C.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[Z].usedTimes++;const wt=tt[C.__cacheKey];wt!==void 0&&(tt[C.__cacheKey].usedTimes--,wt.usedTimes===0&&S(b)),C.__cacheKey=Z,C.__webglTexture=tt[Z].texture}return V}function j(C,b,V){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);const tt=Gt(C,b),Z=b.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+V);const wt=n.get(Z);if(Z.version!==wt.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);const mt=Jt.getPrimaries(Jt.workingColorSpace),St=b.colorSpace===ii?null:Jt.getPrimaries(b.colorSpace),Kt=b.colorSpace===ii||mt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ot=_(b.image,!1,s.maxTextureSize);ot=Ft(b,ot);const Et=r.convert(b.format,b.colorSpace),kt=r.convert(b.type);let zt=v(b.internalFormat,Et,kt,b.colorSpace,b.isVideoTexture);Pt(K,b);let Tt;const Zt=b.mipmaps,Yt=b.isVideoTexture!==!0,ve=wt.__version===void 0||tt===!0,U=Z.dataReady,gt=T(b,ot);if(b.isDepthTexture)zt=x(b.format===us,b.type),ve&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,zt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,zt,ot.width,ot.height,0,Et,kt,null));else if(b.isDataTexture)if(Zt.length>0){Yt&&ve&&e.texStorage2D(i.TEXTURE_2D,gt,zt,Zt[0].width,Zt[0].height);for(let Y=0,J=Zt.length;Y<J;Y++)Tt=Zt[Y],Yt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,Et,kt,Tt.data):e.texImage2D(i.TEXTURE_2D,Y,zt,Tt.width,Tt.height,0,Et,kt,Tt.data);b.generateMipmaps=!1}else Yt?(ve&&e.texStorage2D(i.TEXTURE_2D,gt,zt,ot.width,ot.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Et,kt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,zt,ot.width,ot.height,0,Et,kt,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Yt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,zt,Zt[0].width,Zt[0].height,ot.depth);for(let Y=0,J=Zt.length;Y<J;Y++)if(Tt=Zt[Y],b.format!==yn)if(Et!==null)if(Yt){if(U)if(b.layerUpdates.size>0){const xt=Oh(Tt.width,Tt.height,b.format,b.type);for(const vt of b.layerUpdates){const Wt=Tt.data.subarray(vt*xt/Tt.data.BYTES_PER_ELEMENT,(vt+1)*xt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,vt,Tt.width,Tt.height,1,Et,Wt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Tt.width,Tt.height,ot.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,zt,Tt.width,Tt.height,ot.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Tt.width,Tt.height,ot.depth,Et,kt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,zt,Tt.width,Tt.height,ot.depth,0,Et,kt,Tt.data)}else{Yt&&ve&&e.texStorage2D(i.TEXTURE_2D,gt,zt,Zt[0].width,Zt[0].height);for(let Y=0,J=Zt.length;Y<J;Y++)Tt=Zt[Y],b.format!==yn?Et!==null?Yt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,zt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,Et,kt,Tt.data):e.texImage2D(i.TEXTURE_2D,Y,zt,Tt.width,Tt.height,0,Et,kt,Tt.data)}else if(b.isDataArrayTexture)if(Yt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,zt,ot.width,ot.height,ot.depth),U)if(b.layerUpdates.size>0){const Y=Oh(ot.width,ot.height,b.format,b.type);for(const J of b.layerUpdates){const xt=ot.data.subarray(J*Y/ot.data.BYTES_PER_ELEMENT,(J+1)*Y/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ot.width,ot.height,1,Et,kt,xt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Et,kt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,ot.width,ot.height,ot.depth,0,Et,kt,ot.data);else if(b.isData3DTexture)Yt?(ve&&e.texStorage3D(i.TEXTURE_3D,gt,zt,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Et,kt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,zt,ot.width,ot.height,ot.depth,0,Et,kt,ot.data);else if(b.isFramebufferTexture){if(ve)if(Yt)e.texStorage2D(i.TEXTURE_2D,gt,zt,ot.width,ot.height);else{let Y=ot.width,J=ot.height;for(let xt=0;xt<gt;xt++)e.texImage2D(i.TEXTURE_2D,xt,zt,Y,J,0,Et,kt,null),Y>>=1,J>>=1}}else if(Zt.length>0){if(Yt&&ve){const Y=Mt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,gt,zt,Y.width,Y.height)}for(let Y=0,J=Zt.length;Y<J;Y++)Tt=Zt[Y],Yt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Et,kt,Tt):e.texImage2D(i.TEXTURE_2D,Y,zt,Et,kt,Tt);b.generateMipmaps=!1}else if(Yt){if(ve){const Y=Mt(ot);e.texStorage2D(i.TEXTURE_2D,gt,zt,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,kt,ot)}else e.texImage2D(i.TEXTURE_2D,0,zt,Et,kt,ot);g(b)&&p(K),wt.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function it(C,b,V){if(b.image.length!==6)return;const K=Gt(C,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const Z=n.get(tt);if(tt.version!==Z.__version||K===!0){e.activeTexture(i.TEXTURE0+V);const wt=Jt.getPrimaries(Jt.workingColorSpace),mt=b.colorSpace===ii?null:Jt.getPrimaries(b.colorSpace),St=b.colorSpace===ii||wt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,ot=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let J=0;J<6;J++)!Kt&&!ot?Et[J]=_(b.image[J],!0,s.maxCubemapSize):Et[J]=ot?b.image[J].image:b.image[J],Et[J]=Ft(b,Et[J]);const kt=Et[0],zt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),Zt=v(b.internalFormat,zt,Tt,b.colorSpace),Yt=b.isVideoTexture!==!0,ve=Z.__version===void 0||K===!0,U=tt.dataReady;let gt=T(b,kt);Pt(i.TEXTURE_CUBE_MAP,b);let Y;if(Kt){Yt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Zt,kt.width,kt.height);for(let J=0;J<6;J++){Y=Et[J].mipmaps;for(let xt=0;xt<Y.length;xt++){const vt=Y[xt];b.format!==yn?zt!==null?Yt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,vt.width,vt.height,zt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,Zt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,vt.width,vt.height,zt,Tt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,Zt,vt.width,vt.height,0,zt,Tt,vt.data)}}}else{if(Y=b.mipmaps,Yt&&ve){Y.length>0&&gt++;const J=Mt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Zt,J.width,J.height)}for(let J=0;J<6;J++)if(ot){Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Et[J].width,Et[J].height,zt,Tt,Et[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Zt,Et[J].width,Et[J].height,0,zt,Tt,Et[J].data);for(let xt=0;xt<Y.length;xt++){const Wt=Y[xt].image[J].image;Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,Wt.width,Wt.height,zt,Tt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,Zt,Wt.width,Wt.height,0,zt,Tt,Wt.data)}}else{Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,zt,Tt,Et[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Zt,zt,Tt,Et[J]);for(let xt=0;xt<Y.length;xt++){const vt=Y[xt];Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,zt,Tt,vt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,Zt,zt,Tt,vt.image[J])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),Z.__version=tt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function yt(C,b,V,K,tt,Z){const wt=r.convert(V.format,V.colorSpace),mt=r.convert(V.type),St=v(V.internalFormat,wt,mt,V.colorSpace),Kt=n.get(b),ot=n.get(V);if(ot.__renderTarget=b,!Kt.__hasExternalTextures){const Et=Math.max(1,b.width>>Z),kt=Math.max(1,b.height>>Z);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,St,Et,kt,b.depth,0,wt,mt,null):e.texImage2D(tt,Z,St,Et,kt,0,wt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,tt,ot.__webglTexture,0,st(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,tt,ot.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const K=b.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Z=x(b.stencilBuffer,tt),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=st(b);bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,Z,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,C)}else{const K=b.textures;for(let tt=0;tt<K.length;tt++){const Z=K[tt],wt=r.convert(Z.format,Z.colorSpace),mt=r.convert(Z.type),St=v(Z.internalFormat,wt,mt,Z.colorSpace),Kt=st(b);V&&bt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,St,b.width,b.height):bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,St,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,St,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const tt=K.__webglTexture,Z=st(b);if(b.depthTexture.format===ss)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(b.depthTexture.format===us)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ot(C){const b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Lt(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),lt(b.__webglDepthbuffer[K],C,!1);else{const tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),lt(b.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(C,b,V){const K=n.get(C);b!==void 0&&yt(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ot(C)}function te(C){const b=C.texture,V=n.get(C),K=n.get(b);C.addEventListener("dispose",R);const tt=C.textures,Z=C.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let St=0;St<b.mipmaps.length;St++)V.__webglFramebuffer[mt][St]=i.createFramebuffer()}else V.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<b.mipmaps.length;mt++)V.__webglFramebuffer[mt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(wt)for(let mt=0,St=tt.length;mt<St;mt++){const Kt=n.get(tt[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&bt(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<tt.length;mt++){const St=tt[mt];V.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);const Kt=r.convert(St.format,St.colorSpace),ot=r.convert(St.type),Et=v(St.internalFormat,Kt,ot,St.colorSpace,C.isXRRenderTarget===!0),kt=st(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,b);for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)yt(V.__webglFramebuffer[mt][St],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,St);else yt(V.__webglFramebuffer[mt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let mt=0,St=tt.length;mt<St;mt++){const Kt=tt[mt],ot=n.get(Kt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Pt(i.TEXTURE_2D,Kt),yt(V.__webglFramebuffer,C,Kt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),g(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,K.__webglTexture),Pt(mt,b),b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)yt(V.__webglFramebuffer[St],C,b,i.COLOR_ATTACHMENT0,mt,St);else yt(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,mt,0);g(b)&&p(mt),e.unbindTexture()}C.depthBuffer&&Ot(C)}function Q(C){const b=C.textures;for(let V=0,K=b.length;V<K;V++){const tt=b[V];if(g(tt)){const Z=M(C),wt=n.get(tt).__webglTexture;e.bindTexture(Z,wt),p(Z),e.unbindTexture()}}}const ct=[],L=[];function Dt(C){if(C.samples>0){if(bt(C)===!1){const b=C.textures,V=C.width,K=C.height;let tt=i.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(C),mt=b.length>1;if(mt)for(let St=0;St<b.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<b.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);const Kt=n.get(b[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,tt,i.NEAREST),l===!0&&(ct.length=0,L.length=0,ct.push(i.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ct.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let St=0;St<b.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);const Kt=n.get(b[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function st(C){return Math.min(s.maxSamples,C.samples)}function bt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ft(C){const b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Ft(C,b){const V=C.colorSpace,K=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==gs&&V!==ii&&(Jt.getTransfer(V)===ue?(K!==yn||tt!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=q,this.setTexture2DArray=N,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Ut,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=bt}function Yx(i,t){function e(n,s=ii){let r;const a=Jt.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dd)return i.BYTE;if(n===fd)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===md)return i.ALPHA;if(n===gd)return i.RGB;if(n===yn)return i.RGBA;if(n===vd)return i.LUMINANCE;if(n===_d)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===xd)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===Vr||n===Gr||n===Wr||n===Xr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Go||n===Wo||n===Xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Yo||n===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Yo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===Ko||n===Zo||n===Jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qr||n===cl||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qr)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yd||n===ul||n===dl||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class $x extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Si extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jx={type:"move"};class co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`;class Jx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pe({vertexShader:Kx,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qx extends vs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=new Jx,g=e.getContextAttributes();let p=null,M=null;const v=[],x=[],T=new at;let w=null;const R=new je;R.viewport=new ce;const D=new je;D.viewport=new ce;const S=[R,D],y=new $x;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let it=v[j];return it===void 0&&(it=new co,v[j]=it),it.getTargetRaySpace()},this.getControllerGrip=function(j){let it=v[j];return it===void 0&&(it=new co,v[j]=it),it.getGripSpace()},this.getHand=function(j){let it=v[j];return it===void 0&&(it=new co,v[j]=it),it.getHandSpace()};function B(j){const it=x.indexOf(j.inputSource);if(it===-1)return;const yt=v[it];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||a),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let j=0;j<v.length;j++){const it=x[j];it!==null&&(x[j]=null,v[j].disconnect(it))}P=null,H=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const it={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new an(f.framebufferWidth,f.framebufferHeight,{format:yn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let it=null,yt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?us:ss,yt=g.stencil?hs:wi);const Lt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new an(d.textureWidth,d.textureHeight,{format:yn,type:qn,depthTexture:new Ud(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(j){for(let it=0;it<j.removed.length;it++){const yt=j.removed[it],lt=x.indexOf(yt);lt>=0&&(x[lt]=null,v[lt].disconnect(yt))}for(let it=0;it<j.added.length;it++){const yt=j.added[it];let lt=x.indexOf(yt);if(lt===-1){for(let Ot=0;Ot<v.length;Ot++)if(Ot>=x.length){x.push(yt),lt=Ot;break}else if(x[Ot]===null){x[Ot]=yt,lt=Ot;break}if(lt===-1)break}const Lt=v[lt];Lt&&Lt.connect(yt)}}const N=new I,X=new I;function z(j,it,yt){N.setFromMatrixPosition(it.matrixWorld),X.setFromMatrixPosition(yt.matrixWorld);const lt=N.distanceTo(X),Lt=it.projectionMatrix.elements,Ot=yt.projectionMatrix.elements,Ut=Lt[14]/(Lt[10]-1),te=Lt[14]/(Lt[10]+1),Q=(Lt[9]+1)/Lt[5],ct=(Lt[9]-1)/Lt[5],L=(Lt[8]-1)/Lt[0],Dt=(Ot[8]+1)/Ot[0],st=Ut*L,bt=Ut*Dt,ft=lt/(-L+Dt),Ft=ft*-L;if(it.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ft),j.translateZ(ft),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(it.projectionMatrix),j.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Mt=Ut+ft,C=te+ft,b=st-Ft,V=bt+(lt-Ft),K=Q*te/C*Mt,tt=ct*te/C*Mt;j.projectionMatrix.makePerspective(b,V,K,tt,Mt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function et(j,it){it===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(it.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let it=j.near,yt=j.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),y.near=D.near=R.near=it,y.far=D.far=R.far=yt,(P!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,H=y.far),R.layers.mask=j.layers.mask|2,D.layers.mask=j.layers.mask|4,y.layers.mask=R.layers.mask|D.layers.mask;const lt=j.parent,Lt=y.cameras;et(y,lt);for(let Ot=0;Ot<Lt.length;Ot++)et(Lt[Ot],lt);Lt.length===2?z(y,R,D):y.projectionMatrix.copy(R.projectionMatrix),ut(j,y,lt)};function ut(j,it,yt){yt===null?j.matrix.copy(it.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(it.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(it.projectionMatrix),j.projectionMatrixInverse.copy(it.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=pl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let dt=null;function Pt(j,it){if(h=it.getViewerPose(c||a),m=it,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let lt=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let Ot=0;Ot<yt.length;Ot++){const Ut=yt[Ot];let te=null;if(f!==null)te=f.getViewport(Ut);else{const ct=u.getViewSubImage(d,Ut);te=ct.viewport,Ot===0&&(t.setRenderTargetTextures(M,ct.colorTexture,d.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(M))}let Q=S[Ot];Q===void 0&&(Q=new je,Q.layers.enable(Ot),Q.viewport=new ce,S[Ot]=Q),Q.matrix.fromArray(Ut.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ut.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(te.x,te.y,te.width,te.height),Ot===0&&(y.matrix.copy(Q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(Q)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Ot=u.getDepthInformation(yt[0]);Ot&&Ot.isValid&&Ot.texture&&_.init(t,Ot,s.renderState)}}for(let yt=0;yt<v.length;yt++){const lt=x[yt],Lt=v[yt];lt!==null&&Lt!==void 0&&Lt.update(lt,it,c||a)}dt&&dt(j,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),m=null}const Gt=new Id;Gt.setAnimationLoop(Pt),this.setAnimationLoop=function(j){dt=j},this.dispose=function(){}}}const gi=new bn,ty=new se;function ey(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Pd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===We&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===We&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,x=M.envMapRotation;v&&(g.envMap.value=v,gi.copy(x),gi.x*=-1,gi.y*=-1,gi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),g.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(gi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ny(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const x=v.program;n.uniformBlockBinding(M,x)}function c(M,v){let x=s[M.id];x===void 0&&(m(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));const T=v.program;n.updateUBOMapping(M,T);const w=t.render.frame;r[M.id]!==w&&(d(M),r[M.id]=w)}function h(M){const v=u();M.__bindingPointIndex=v;const x=i.createBuffer(),T=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],x=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,R=x.length;w<R;w++){const D=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,y=D.length;S<y;S++){const P=D[S];if(f(P,w,S,T)===!0){const H=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let O=0;for(let q=0;q<B.length;q++){const N=B[q],X=_(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,H+O,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,x,T){const w=M.value,R=v+"_"+x;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{const D=T[R];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return T[R]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function m(M){const v=M.uniforms;let x=0;const T=16;for(let R=0,D=v.length;R<D;R++){const S=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,P=S.length;y<P;y++){const H=S[y],B=Array.isArray(H.value)?H.value:[H.value];for(let O=0,q=B.length;O<q;O++){const N=B[O],X=_(N),z=x%T,et=z%X.boundary,ut=z+et;x+=et,ut!==0&&T-ut<X.storage&&(x+=T-ut),H.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=X.storage}}}const w=x%T;return w>0&&(x+=T-w),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){const v=M.target;v.removeEventListener("dispose",g);const x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class iy{constructor(t={}){const{canvas:e=qm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=oi,this.toneMappingExposure=1;const x=this;let T=!1,w=0,R=0,D=null,S=-1,y=null;const P=new ce,H=new ce;let B=null;const O=new Nt(0);let q=0,N=e.width,X=e.height,z=1,et=null,ut=null;const dt=new ce(0,0,N,X),Pt=new ce(0,0,N,X);let Gt=!1;const j=new Xl;let it=!1,yt=!1;const lt=new se,Lt=new se,Ot=new I,Ut=new ce,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function ct(){return D===null?z:1}let L=n;function Dt(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nl}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){const F="webgl2";if(L=Dt(F,E),L===null)throw Dt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,bt,ft,Ft,Mt,C,b,V,K,tt,Z,wt,mt,St,Kt,ot,Et,kt,zt,Tt,Zt,Yt,ve,U;function gt(){st=new l_(L),st.init(),Yt=new Yx(L,st),bt=new n_(L,st,t,Yt),ft=new Wx(L,st),bt.reverseDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),Ft=new u_(L),Mt=new Rx,C=new qx(L,st,ft,Mt,bt,Yt,Ft),b=new s_(x),V=new o_(x),K=new _0(L),ve=new t_(L,K),tt=new c_(L,K,Ft,ve),Z=new f_(L,tt,K,Ft),zt=new d_(L,bt,C),ot=new i_(Mt),wt=new Cx(x,b,V,st,bt,ve,ot),mt=new ey(x,Mt),St=new Lx,Kt=new kx(st),kt=new Qv(x,b,V,ft,Z,f,l),Et=new Vx(x,Z,bt),U=new ny(L,Ft,bt,ft),Tt=new e_(L,st,Ft),Zt=new h_(L,st,Ft),Ft.programs=wt.programs,x.capabilities=bt,x.extensions=st,x.properties=Mt,x.renderLists=St,x.shadowMap=Et,x.state=ft,x.info=Ft}gt();const Y=new Qx(x,L);this.xr=Y,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(N,X,!1))},this.getSize=function(E){return E.set(N,X)},this.setSize=function(E,F,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,X=F,e.width=Math.floor(E*z),e.height=Math.floor(F*z),G===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(N*z,X*z).floor()},this.setDrawingBufferSize=function(E,F,G){N=E,X=F,z=G,e.width=Math.floor(E*G),e.height=Math.floor(F*G),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(dt)},this.setViewport=function(E,F,G,W){E.isVector4?dt.set(E.x,E.y,E.z,E.w):dt.set(E,F,G,W),ft.viewport(P.copy(dt).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(Pt)},this.setScissor=function(E,F,G,W){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,F,G,W),ft.scissor(H.copy(Pt).multiplyScalar(z).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(E){ft.setScissorTest(Gt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){ut=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(E=!0,F=!0,G=!0){let W=0;if(E){let k=!1;if(D!==null){const ht=D.texture.format;k=ht===Gl||ht===Vl||ht===Hl}if(k){const ht=D.texture.type,_t=ht===qn||ht===wi||ht===js||ht===hs||ht===Ol||ht===Bl,At=kt.getClearColor(),Ct=kt.getClearAlpha(),Vt=At.r,Xt=At.g,Rt=At.b;_t?(m[0]=Vt,m[1]=Xt,m[2]=Rt,m[3]=Ct,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=Vt,_[1]=Xt,_[2]=Rt,_[3]=Ct,L.clearBufferiv(L.COLOR,0,_))}else W|=L.COLOR_BUFFER_BIT}F&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),St.dispose(),Kt.dispose(),Mt.dispose(),b.dispose(),V.dispose(),Z.dispose(),ve.dispose(),U.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ac),Y.removeEventListener("sessionend",oc),hi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=Ft.autoReset,F=Et.enabled,G=Et.autoUpdate,W=Et.needsUpdate,k=Et.type;gt(),Ft.autoReset=E,Et.enabled=F,Et.autoUpdate=G,Et.needsUpdate=W,Et.type=k}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Wt(E){const F=E.target;F.removeEventListener("dispose",Wt),Te(F)}function Te(E){Oe(E),Mt.remove(E)}function Oe(E){const F=Mt.get(E).programs;F!==void 0&&(F.forEach(function(G){wt.releaseProgram(G)}),E.isShaderMaterial&&wt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,G,W,k,ht){F===null&&(F=te);const _t=k.isMesh&&k.matrixWorld.determinant()<0,At=uf(E,F,G,W,k);ft.setMaterial(W,_t);let Ct=G.index,Vt=1;if(W.wireframe===!0){if(Ct=tt.getWireframeAttribute(G),Ct===void 0)return;Vt=2}const Xt=G.drawRange,Rt=G.attributes.position;let ne=Xt.start*Vt,_e=(Xt.start+Xt.count)*Vt;ht!==null&&(ne=Math.max(ne,ht.start*Vt),_e=Math.min(_e,(ht.start+ht.count)*Vt)),Ct!==null?(ne=Math.max(ne,0),_e=Math.min(_e,Ct.count)):Rt!=null&&(ne=Math.max(ne,0),_e=Math.min(_e,Rt.count));const ye=_e-ne;if(ye<0||ye===1/0)return;ve.setup(k,W,At,G,Ct);let qe,re=Tt;if(Ct!==null&&(qe=K.get(Ct),re=Zt,re.setIndex(qe)),k.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*ct()),re.setMode(L.LINES)):re.setMode(L.TRIANGLES);else if(k.isLine){let It=W.linewidth;It===void 0&&(It=1),ft.setLineWidth(It*ct()),k.isLineSegments?re.setMode(L.LINES):k.isLineLoop?re.setMode(L.LINE_LOOP):re.setMode(L.LINE_STRIP)}else k.isPoints?re.setMode(L.POINTS):k.isSprite&&re.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)re.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))re.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const It=k._multiDrawStarts,Dn=k._multiDrawCounts,ae=k._multiDrawCount,fn=Ct?K.get(Ct).bytesPerElement:1,Di=Mt.get(W).currentProgram.getUniforms();for(let Ke=0;Ke<ae;Ke++)Di.setValue(L,"_gl_DrawID",Ke),re.render(It[Ke]/fn,Dn[Ke])}else if(k.isInstancedMesh)re.renderInstances(ne,ye,k.count);else if(G.isInstancedBufferGeometry){const It=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Dn=Math.min(G.instanceCount,It);re.renderInstances(ne,ye,Dn)}else re.render(ne,ye)};function he(E,F,G){E.transparent===!0&&E.side===nn&&E.forceSinglePass===!1?(E.side=We,E.needsUpdate=!0,or(E,F,G),E.side=li,E.needsUpdate=!0,or(E,F,G),E.side=nn):or(E,F,G)}this.compile=function(E,F,G=null){G===null&&(G=E),p=Kt.get(G),p.init(F),v.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==G&&E.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const W=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ht=k.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){const At=ht[_t];he(At,G,k),W.add(At)}else he(ht,G,k),W.add(ht)}),v.pop(),p=null,W},this.compileAsync=function(E,F,G=null){const W=this.compile(E,F,G);return new Promise(k=>{function ht(){if(W.forEach(function(_t){Mt.get(_t).currentProgram.isReady()&&W.delete(_t)}),W.size===0){k(E);return}setTimeout(ht,10)}st.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let dn=null;function Ln(E){dn&&dn(E)}function ac(){hi.stop()}function oc(){hi.start()}const hi=new Id;hi.setAnimationLoop(Ln),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(E){dn=E,Y.setAnimationLoop(E),E===null?hi.stop():hi.start()},Y.addEventListener("sessionstart",ac),Y.addEventListener("sessionend",oc),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,F,D),p=Kt.get(E,v.length),p.init(F),v.push(p),Lt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(Lt),yt=this.localClippingEnabled,it=ot.init(this.clippingPlanes,yt),g=St.get(E,M.length),g.init(),M.push(g),Y.enabled===!0&&Y.isPresenting===!0){const ht=x.xr.getDepthSensingMesh();ht!==null&&ba(ht,F,-1/0,x.sortObjects)}ba(E,F,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(et,ut),Q=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Q&&kt.addToRenderList(g,E),this.info.render.frame++,it===!0&&ot.beginShadows();const G=p.state.shadowsArray;Et.render(G,E,F),it===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,k=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ht=F.cameras;if(k.length>0)for(let _t=0,At=ht.length;_t<At;_t++){const Ct=ht[_t];cc(W,k,E,Ct)}Q&&kt.render(E);for(let _t=0,At=ht.length;_t<At;_t++){const Ct=ht[_t];lc(g,E,Ct,Ct.viewport)}}else k.length>0&&cc(W,k,E,F),Q&&kt.render(E),lc(g,E,F);D!==null&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(x,E,F),ve.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],it===!0&&ot.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function ba(E,F,G,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){W&&Ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Lt);const _t=Z.update(E),At=E.material;At.visible&&g.push(E,_t,At,G,Ut.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const _t=Z.update(E),At=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ut.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ut.copy(_t.boundingSphere.center)),Ut.applyMatrix4(E.matrixWorld).applyMatrix4(Lt)),Array.isArray(At)){const Ct=_t.groups;for(let Vt=0,Xt=Ct.length;Vt<Xt;Vt++){const Rt=Ct[Vt],ne=At[Rt.materialIndex];ne&&ne.visible&&g.push(E,_t,ne,G,Ut.z,Rt)}}else At.visible&&g.push(E,_t,At,G,Ut.z,null)}}const ht=E.children;for(let _t=0,At=ht.length;_t<At;_t++)ba(ht[_t],F,G,W)}function lc(E,F,G,W){const k=E.opaque,ht=E.transmissive,_t=E.transparent;p.setupLightsView(G),it===!0&&ot.setGlobalState(x.clippingPlanes,G),W&&ft.viewport(P.copy(W)),k.length>0&&ar(k,F,G),ht.length>0&&ar(ht,F,G),_t.length>0&&ar(_t,F,G),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function cc(E,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new an(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Sn:qn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ht=p.state.transmissionRenderTarget[W.id],_t=W.viewport||P;ht.setSize(_t.z,_t.w);const At=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(O),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Q&&kt.render(G);const Ct=x.toneMapping;x.toneMapping=oi;const Vt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),it===!0&&ot.setGlobalState(x.clippingPlanes,W),ar(E,G,W),C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht),st.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Rt=0,ne=F.length;Rt<ne;Rt++){const _e=F[Rt],ye=_e.object,qe=_e.geometry,re=_e.material,It=_e.group;if(re.side===nn&&ye.layers.test(W.layers)){const Dn=re.side;re.side=We,re.needsUpdate=!0,hc(ye,G,W,qe,re,It),re.side=Dn,re.needsUpdate=!0,Xt=!0}}Xt===!0&&(C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht))}x.setRenderTarget(At),x.setClearColor(O,q),Vt!==void 0&&(W.viewport=Vt),x.toneMapping=Ct}function ar(E,F,G){const W=F.isScene===!0?F.overrideMaterial:null;for(let k=0,ht=E.length;k<ht;k++){const _t=E[k],At=_t.object,Ct=_t.geometry,Vt=W===null?_t.material:W,Xt=_t.group;At.layers.test(G.layers)&&hc(At,F,G,Ct,Vt,Xt)}}function hc(E,F,G,W,k,ht){E.onBeforeRender(x,F,G,W,k,ht),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(x,F,G,W,E,ht),k.transparent===!0&&k.side===nn&&k.forceSinglePass===!1?(k.side=We,k.needsUpdate=!0,x.renderBufferDirect(G,F,W,k,E,ht),k.side=li,k.needsUpdate=!0,x.renderBufferDirect(G,F,W,k,E,ht),k.side=nn):x.renderBufferDirect(G,F,W,k,E,ht),E.onAfterRender(x,F,G,W,k,ht)}function or(E,F,G){F.isScene!==!0&&(F=te);const W=Mt.get(E),k=p.state.lights,ht=p.state.shadowsArray,_t=k.state.version,At=wt.getParameters(E,k.state,ht,F,G),Ct=wt.getProgramCacheKey(At);let Vt=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?V:b).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",Wt),Vt=new Map,W.programs=Vt);let Xt=Vt.get(Ct);if(Xt!==void 0){if(W.currentProgram===Xt&&W.lightsStateVersion===_t)return dc(E,At),Xt}else At.uniforms=wt.getUniforms(E),E.onBeforeCompile(At,x),Xt=wt.acquireProgram(At,Ct),Vt.set(Ct,Xt),W.uniforms=At.uniforms;const Rt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Rt.clippingPlanes=ot.uniform),dc(E,At),W.needsLights=ff(E),W.lightsStateVersion=_t,W.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMap.value=k.state.directionalShadowMap,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotShadowMap.value=k.state.spotShadowMap,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMap.value=k.state.pointShadowMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Xt,W.uniformsList=null,Xt}function uc(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Yr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function dc(E,F){const G=Mt.get(E);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function uf(E,F,G,W,k){F.isScene!==!0&&(F=te),C.resetTextureUnits();const ht=F.fog,_t=W.isMeshStandardMaterial?F.environment:null,At=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:gs,Ct=(W.isMeshStandardMaterial?V:b).get(W.envMap||_t),Vt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,_e=!!G.morphAttributes.color;let ye=oi;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ye=x.toneMapping);const qe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=qe!==void 0?qe.length:0,It=Mt.get(W),Dn=p.state.lights;if(it===!0&&(yt===!0||E!==y)){const ln=E===y&&W.id===S;ot.setState(W,E,ln)}let ae=!1;W.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Dn.state.version||It.outputColorSpace!==At||k.isBatchedMesh&&It.batching===!1||!k.isBatchedMesh&&It.batching===!0||k.isBatchedMesh&&It.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&It.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&It.instancing===!1||!k.isInstancedMesh&&It.instancing===!0||k.isSkinnedMesh&&It.skinning===!1||!k.isSkinnedMesh&&It.skinning===!0||k.isInstancedMesh&&It.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&It.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&It.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&It.instancingMorph===!1&&k.morphTexture!==null||It.envMap!==Ct||W.fog===!0&&It.fog!==ht||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ot.numPlanes||It.numIntersection!==ot.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==Xt||It.morphTargets!==Rt||It.morphNormals!==ne||It.morphColors!==_e||It.toneMapping!==ye||It.morphTargetsCount!==re)&&(ae=!0):(ae=!0,It.__version=W.version);let fn=It.currentProgram;ae===!0&&(fn=or(W,F,k));let Di=!1,Ke=!1,Ms=!1;const Me=fn.getUniforms(),En=It.uniforms;if(ft.useProgram(fn.program)&&(Di=!0,Ke=!0,Ms=!0),W.id!==S&&(S=W.id,Ke=!0),Di||y!==E){ft.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),$m(lt),jm(lt),Me.setValue(L,"projectionMatrix",lt)):Me.setValue(L,"projectionMatrix",E.projectionMatrix),Me.setValue(L,"viewMatrix",E.matrixWorldInverse);const Yn=Me.map.cameraPosition;Yn!==void 0&&Yn.setValue(L,Ot.setFromMatrixPosition(E.matrixWorld)),bt.logarithmicDepthBuffer&&Me.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Me.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Ke=!0,Ms=!0)}if(k.isSkinnedMesh){Me.setOptional(L,k,"bindMatrix"),Me.setOptional(L,k,"bindMatrixInverse");const ln=k.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Me.setValue(L,"boneTexture",ln.boneTexture,C))}k.isBatchedMesh&&(Me.setOptional(L,k,"batchingTexture"),Me.setValue(L,"batchingTexture",k._matricesTexture,C),Me.setOptional(L,k,"batchingIdTexture"),Me.setValue(L,"batchingIdTexture",k._indirectTexture,C),Me.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Me.setValue(L,"batchingColorTexture",k._colorsTexture,C));const Ss=G.morphAttributes;if((Ss.position!==void 0||Ss.normal!==void 0||Ss.color!==void 0)&&zt.update(k,G,fn),(Ke||It.receiveShadow!==k.receiveShadow)&&(It.receiveShadow=k.receiveShadow,Me.setValue(L,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(En.envMap.value=Ct,En.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(En.envMapIntensity.value=F.environmentIntensity),Ke&&(Me.setValue(L,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&df(En,Ms),ht&&W.fog===!0&&mt.refreshFogUniforms(En,ht),mt.refreshMaterialUniforms(En,W,z,X,p.state.transmissionRenderTarget[E.id]),Yr.upload(L,uc(It),En,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Yr.upload(L,uc(It),En,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Me.setValue(L,"center",k.center),Me.setValue(L,"modelViewMatrix",k.modelViewMatrix),Me.setValue(L,"normalMatrix",k.normalMatrix),Me.setValue(L,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const ln=W.uniformsGroups;for(let Yn=0,$n=ln.length;Yn<$n;Yn++){const fc=ln[Yn];U.update(fc,fn),U.bind(fc,fn)}}return fn}function df(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ff(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,F,G){Mt.get(E.texture).__webglTexture=F,Mt.get(E.depthTexture).__webglTexture=G;const W=Mt.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const G=Mt.get(E);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,G=0){D=E,w=F,R=G;let W=!0,k=null,ht=!1,_t=!1;if(E){const Ct=Mt.get(E);if(Ct.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Ct.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Ct.__hasExternalTextures)C.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Rt=E.depthTexture;if(Ct.__boundDepthTexture!==Rt){if(Rt!==null&&Mt.has(Rt)&&(E.width!==Rt.image.width||E.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(_t=!0);const Xt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?k=Xt[F][G]:k=Xt[F],ht=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?k=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?k=Xt[G]:k=Xt,P.copy(E.viewport),H.copy(E.scissor),B=E.scissorTest}else P.copy(dt).multiplyScalar(z).floor(),H.copy(Pt).multiplyScalar(z).floor(),B=Gt;if(ft.bindFramebuffer(L.FRAMEBUFFER,k)&&W&&ft.drawBuffers(E,k),ft.viewport(P),ft.scissor(H),ft.setScissorTest(B),ht){const Ct=Mt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ct.__webglTexture,G)}else if(_t){const Ct=Mt.get(E.texture),Vt=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.__webglTexture,G||0,Vt)}S=-1},this.readRenderTargetPixels=function(E,F,G,W,k,ht,_t){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(At=At[_t]),At){ft.bindFramebuffer(L.FRAMEBUFFER,At);try{const Ct=E.texture,Vt=Ct.format,Xt=Ct.type;if(!bt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&G>=0&&G<=E.height-k&&L.readPixels(F,G,W,k,Yt.convert(Vt),Yt.convert(Xt),ht)}finally{const Ct=D!==null?Mt.get(D).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,F,G,W,k,ht,_t){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(At=At[_t]),At){const Ct=E.texture,Vt=Ct.format,Xt=Ct.type;if(!bt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-W&&G>=0&&G<=E.height-k){ft.bindFramebuffer(L.FRAMEBUFFER,At);const Rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.bufferData(L.PIXEL_PACK_BUFFER,ht.byteLength,L.STREAM_READ),L.readPixels(F,G,W,k,Yt.convert(Vt),Yt.convert(Xt),0);const ne=D!==null?Mt.get(D).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,ne);const _e=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ym(L,_e,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ht),L.deleteBuffer(Rt),L.deleteSync(_e),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,G=0){E.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-G),k=Math.floor(E.image.width*W),ht=Math.floor(E.image.height*W),_t=F!==null?F.x:0,At=F!==null?F.y:0;C.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,_t,At,k,ht),ft.unbindTexture()},this.copyTextureToTexture=function(E,F,G=null,W=null,k=0){E.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],F=arguments[2],k=arguments[3]||0,G=null);let ht,_t,At,Ct,Vt,Xt,Rt,ne,_e;const ye=E.isCompressedTexture?E.mipmaps[k]:E.image;G!==null?(ht=G.max.x-G.min.x,_t=G.max.y-G.min.y,At=G.isBox3?G.max.z-G.min.z:1,Ct=G.min.x,Vt=G.min.y,Xt=G.isBox3?G.min.z:0):(ht=ye.width,_t=ye.height,At=ye.depth||1,Ct=0,Vt=0,Xt=0),W!==null?(Rt=W.x,ne=W.y,_e=W.z):(Rt=0,ne=0,_e=0);const qe=Yt.convert(F.format),re=Yt.convert(F.type);let It;F.isData3DTexture?(C.setTexture3D(F,0),It=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),It=L.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),It=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const Dn=L.getParameter(L.UNPACK_ROW_LENGTH),ae=L.getParameter(L.UNPACK_IMAGE_HEIGHT),fn=L.getParameter(L.UNPACK_SKIP_PIXELS),Di=L.getParameter(L.UNPACK_SKIP_ROWS),Ke=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ye.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ye.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),L.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xt);const Ms=E.isDataArrayTexture||E.isData3DTexture,Me=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const En=Mt.get(E),Ss=Mt.get(F),ln=Mt.get(En.__renderTarget),Yn=Mt.get(Ss.__renderTarget);ft.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let $n=0;$n<At;$n++)Ms&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,k,Xt+$n),E.isDepthTexture?(Me&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,k,_e+$n),L.blitFramebuffer(Ct,Vt,ht,_t,Rt,ne,ht,_t,L.DEPTH_BUFFER_BIT,L.NEAREST)):Me?L.copyTexSubImage3D(It,k,Rt,ne,_e+$n,Ct,Vt,ht,_t):L.copyTexSubImage2D(It,k,Rt,ne,_e+$n,Ct,Vt,ht,_t);ft.bindFramebuffer(L.READ_FRAMEBUFFER,null),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Me?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(It,k,Rt,ne,_e,ht,_t,At,qe,re,ye.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(It,k,Rt,ne,_e,ht,_t,At,qe,ye.data):L.texSubImage3D(It,k,Rt,ne,_e,ht,_t,At,qe,re,ye):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,k,Rt,ne,ht,_t,qe,re,ye.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,k,Rt,ne,ye.width,ye.height,qe,ye.data):L.texSubImage2D(L.TEXTURE_2D,k,Rt,ne,ht,_t,qe,re,ye);L.pixelStorei(L.UNPACK_ROW_LENGTH,Dn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ae),L.pixelStorei(L.UNPACK_SKIP_PIXELS,fn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Di),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ke),k===0&&F.generateMipmaps&&L.generateMipmap(It),ft.unbindTexture()},this.copyTextureToTexture3D=function(E,F,G=null,W=null,k=0){return E.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],F=arguments[3],k=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,G,W,k)},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){w=0,R=0,D=null,ft.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class $l{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new $l(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bd extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sy extends He{constructor(t=null,e=1,n=1,s,r,a,o,l,c=rn,h=rn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Os extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ji=new se,Bh=new se,Dr=[],zh=new Li,ry=new se,Cs=new fe,Rs=new nr;class vl extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ry)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),zh.copy(t.boundingBox).applyMatrix4(ji),this.boundingBox.union(zh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Rs.copy(t.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Rs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),t.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),Bh.multiplyMatrices(n,ji),Cs.matrixWorld=Bh,Cs.raycast(t,Dr);for(let a=0,o=Dr.length;a<o;a++){const l=Dr[a];l.instanceId=r,l.object=this,e.push(l)}Dr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sy(new Float32Array(s*this.count),s,this.count,zl,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ay extends He{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],r=[],a=[],o=new I,l=new se;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jl extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class oy extends jl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Kl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Ir=new I,ho=new Kl,uo=new Kl,fo=new Kl;class ly extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ir.subVectors(s[0],s[1]).add(s[0]),c=Ir);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ir.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ho.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),uo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),fo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(ho.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),uo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),fo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ho.calc(l),uo.calc(l),fo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function cy(i,t){const e=1-i;return e*e*t}function hy(i,t){return 2*(1-i)*i*t}function uy(i,t){return i*i*t}function Bs(i,t,e,n){return cy(i,t)+hy(i,e)+uy(i,n)}function dy(i,t){const e=1-i;return e*e*e*t}function fy(i,t){const e=1-i;return 3*e*e*i*t}function py(i,t){return 3*(1-i)*i*i*t}function my(i,t){return i*i*i*t}function zs(i,t,e,n,s){return dy(i,t)+fy(i,e)+py(i,n)+my(i,s)}class zd extends Pn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zs(t,s.x,r.x,a.x,o.x),zs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gy extends Pn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zs(t,s.x,r.x,a.x,o.x),zs(t,s.y,r.y,a.y,o.y),zs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hd extends Pn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vy extends Pn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vd extends Pn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(t,s.x,r.x,a.x),Bs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _y extends Pn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(t,s.x,r.x,a.x),Bs(t,s.y,r.y,a.y),Bs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gd extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Hh(o,l.x,c.x,h.x,u.x),Hh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var _l=Object.freeze({__proto__:null,ArcCurve:oy,CatmullRomCurve3:ly,CubicBezierCurve:zd,CubicBezierCurve3:gy,EllipseCurve:jl,LineCurve:Hd,LineCurve3:vy,QuadraticBezierCurve:Vd,QuadraticBezierCurve3:_y,SplineCurve:Gd});class xy extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new _l[s.type]().fromJSON(s))}return this}}class Vh extends xy{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hd(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Vd(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new zd(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Gd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new jl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ia extends Xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new I,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class en extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function M(){const x=new I,T=new I;let w=0;const R=(e-t)/n;for(let D=0;D<=r;D++){const S=[],y=D/r,P=y*(e-t)+t;for(let H=0;H<=s;H++){const B=H/s,O=B*l+o,q=Math.sin(O),N=Math.cos(O);T.x=P*q,T.y=-y*n+g,T.z=P*N,u.push(T.x,T.y,T.z),x.set(q,R,N).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-y),S.push(m++)}_.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){const y=_[S][D],P=_[S+1][D],H=_[S+1][D+1],B=_[S][D+1];(t>0||S!==0)&&(h.push(y,P,B),w+=3),(e>0||S!==r-1)&&(h.push(P,H,B),w+=3)}c.addGroup(p,w,0),p+=w}function v(x){const T=m,w=new at,R=new I;let D=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;const P=m;for(let H=0;H<=s;H++){const O=H/s*l+o,q=Math.cos(O),N=Math.sin(O);R.x=S*N,R.y=g*y,R.z=S*q,u.push(R.x,R.y,R.z),d.push(0,y,0),w.x=q*.5+.5,w.y=N*.5*y+.5,f.push(w.x,w.y),m++}for(let H=0;H<s;H++){const B=T+H,O=P+H;x===!0?h.push(O,O+1,B):h.push(O+1,O,B),D+=3}c.addGroup(p,D,x===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zl extends en{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Zl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sr extends Xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const v=new I,x=new I,T=new I;for(let w=0;w<e.length;w+=3)f(e[w+0],v),f(e[w+1],x),f(e[w+2],T),l(v,x,T,M)}function l(M,v,x,T){const w=T+1,R=[];for(let D=0;D<=w;D++){R[D]=[];const S=M.clone().lerp(x,D/w),y=v.clone().lerp(x,D/w),P=w-D;for(let H=0;H<=P;H++)H===0&&D===w?R[D][H]=S:R[D][H]=S.clone().lerp(y,H/P)}for(let D=0;D<w;D++)for(let S=0;S<2*(w-D)-1;S++){const y=Math.floor(S/2);S%2===0?(d(R[D][y+1]),d(R[D+1][y]),d(R[D][y])):(d(R[D][y+1]),d(R[D+1][y+1]),d(R[D+1][y]))}}function c(M){const v=new I;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){const M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const x=g(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(x,1-T)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){const v=a[M+0],x=a[M+2],T=a[M+4],w=Math.max(v,x,T),R=Math.min(v,x,T);w>.9&&R<.1&&(v<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){const x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function m(){const M=new I,v=new I,x=new I,T=new I,w=new at,R=new at,D=new at;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),w.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),D.set(a[y+4],a[y+5]),T.copy(M).add(v).add(x).divideScalar(3);const P=g(T);_(w,y+0,M,P),_(R,y+2,v,P),_(D,y+4,x,P)}}function _(M,v,x,T){T<0&&M.x===1&&(a[v]=M.x-1),x.x===0&&x.z===0&&(a[v]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.vertices,t.indices,t.radius,t.details)}}class Jl extends Vh{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Vh().fromJSON(s))}return this}}const yy={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Wd(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=Ty(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],d=i[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Ks(r,a,e,o,l,f,0),a}};function Wd(i,t,e,n,s){let r,a;if(s===Fy(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Gh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Gh(r,i[r],i[r+1],a);return a&&ga(a,a.next)&&(Js(a),a=a.next),a}function Ai(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ga(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Js(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ks(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Py(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Sy(i,n,s,r):My(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Js(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=by(Ai(i),t,e),Ks(i,t,e,n,s,r,2)):a===2&&Ey(i,t,e,n,s,r):Ks(Ai(i),t,e,n,s,r,1);break}}}function My(i){const t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&es(s,o,r,l,a,c,m.x,m.y)&&Ee(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sy(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ee(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=xl(f,m,t,e,n),M=xl(_,g,t,e,n);let v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&es(o,h,l,u,c,d,v.x,v.y)&&Ee(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&es(o,h,l,u,c,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&es(o,h,l,u,c,d,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&es(o,h,l,u,c,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function by(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!ga(s,r)&&Xd(s,n,n.next,r)&&Zs(s,r)&&Zs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Js(n),Js(n.next),n=i=r),n=n.next}while(n!==i);return Ai(n)}function Ey(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Iy(a,o)){let l=qd(a,o);a=Ai(a,a.next),l=Ai(l,l.next),Ks(a,t,e,n,s,r,0),Ks(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ty(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Wd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Dy(c));for(s.sort(wy),r=0;r<s.length;r++)e=Ay(s[r],e);return e}function wy(i,t){return i.x-t.x}function Ay(i,t){const e=Cy(i,t);if(!e)return t;const n=qd(e,i);return Ai(n,n.next),Ai(e,e.next)}function Cy(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&es(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Zs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ry(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Ry(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function Py(i,t,e,n){let s=i;do s.z===0&&(s.z=xl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ly(s)}function Ly(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function xl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function es(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Iy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Uy(i,t)&&(Zs(i,t)&&Zs(t,i)&&Ny(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||ga(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ga(i,t){return i.x===t.x&&i.y===t.y}function Xd(i,t,e,n){const s=Nr(Ee(i,t,e)),r=Nr(Ee(i,t,n)),a=Nr(Ee(e,n,i)),o=Nr(Ee(e,n,t));return!!(s!==r&&a!==o||s===0&&Ur(i,e,t)||r===0&&Ur(i,n,t)||a===0&&Ur(e,i,n)||o===0&&Ur(e,t,n))}function Ur(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Nr(i){return i>0?1:i<0?-1:0}function Uy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zs(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function Ny(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qd(i,t){const e=new yl(i.i,i.x,i.y),n=new yl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gh(i,t,e,n){const s=new yl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fy(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Hs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Hs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Wh(t),Xh(n,t);let a=t.length;e.forEach(Wh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Xh(n,e[l]);const o=yy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Wh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class va extends Xe{constructor(t=new Jl([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:ky;let v,x=!1,T,w,R,D;p&&(v=p.getSpacedPoints(h),x=!0,d=!1,T=p.computeFrenetFrames(h,!1),w=new I,R=new I,D=new I),d||(g=0,f=0,m=0,_=0);const S=o.extractPoints(c);let y=S.shape;const P=S.holes;if(!Hs.isClockWise(y)){y=y.reverse();for(let Q=0,ct=P.length;Q<ct;Q++){const L=P[Q];Hs.isClockWise(L)&&(P[Q]=L.reverse())}}const B=Hs.triangulateShape(y,P),O=y;for(let Q=0,ct=P.length;Q<ct;Q++){const L=P[Q];y=y.concat(L)}function q(Q,ct,L){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ct,L)}const N=y.length,X=B.length;function z(Q,ct,L){let Dt,st,bt;const ft=Q.x-ct.x,Ft=Q.y-ct.y,Mt=L.x-Q.x,C=L.y-Q.y,b=ft*ft+Ft*Ft,V=ft*C-Ft*Mt;if(Math.abs(V)>Number.EPSILON){const K=Math.sqrt(b),tt=Math.sqrt(Mt*Mt+C*C),Z=ct.x-Ft/K,wt=ct.y+ft/K,mt=L.x-C/tt,St=L.y+Mt/tt,Kt=((mt-Z)*C-(St-wt)*Mt)/(ft*C-Ft*Mt);Dt=Z+ft*Kt-Q.x,st=wt+Ft*Kt-Q.y;const ot=Dt*Dt+st*st;if(ot<=2)return new at(Dt,st);bt=Math.sqrt(ot/2)}else{let K=!1;ft>Number.EPSILON?Mt>Number.EPSILON&&(K=!0):ft<-Number.EPSILON?Mt<-Number.EPSILON&&(K=!0):Math.sign(Ft)===Math.sign(C)&&(K=!0),K?(Dt=-Ft,st=ft,bt=Math.sqrt(b)):(Dt=ft,st=Ft,bt=Math.sqrt(b/2))}return new at(Dt/bt,st/bt)}const et=[];for(let Q=0,ct=O.length,L=ct-1,Dt=Q+1;Q<ct;Q++,L++,Dt++)L===ct&&(L=0),Dt===ct&&(Dt=0),et[Q]=z(O[Q],O[L],O[Dt]);const ut=[];let dt,Pt=et.concat();for(let Q=0,ct=P.length;Q<ct;Q++){const L=P[Q];dt=[];for(let Dt=0,st=L.length,bt=st-1,ft=Dt+1;Dt<st;Dt++,bt++,ft++)bt===st&&(bt=0),ft===st&&(ft=0),dt[Dt]=z(L[Dt],L[bt],L[ft]);ut.push(dt),Pt=Pt.concat(dt)}for(let Q=0;Q<g;Q++){const ct=Q/g,L=f*Math.cos(ct*Math.PI/2),Dt=m*Math.sin(ct*Math.PI/2)+_;for(let st=0,bt=O.length;st<bt;st++){const ft=q(O[st],et[st],Dt);lt(ft.x,ft.y,-L)}for(let st=0,bt=P.length;st<bt;st++){const ft=P[st];dt=ut[st];for(let Ft=0,Mt=ft.length;Ft<Mt;Ft++){const C=q(ft[Ft],dt[Ft],Dt);lt(C.x,C.y,-L)}}}const Gt=m+_;for(let Q=0;Q<N;Q++){const ct=d?q(y[Q],Pt[Q],Gt):y[Q];x?(R.copy(T.normals[0]).multiplyScalar(ct.x),w.copy(T.binormals[0]).multiplyScalar(ct.y),D.copy(v[0]).add(R).add(w),lt(D.x,D.y,D.z)):lt(ct.x,ct.y,0)}for(let Q=1;Q<=h;Q++)for(let ct=0;ct<N;ct++){const L=d?q(y[ct],Pt[ct],Gt):y[ct];x?(R.copy(T.normals[Q]).multiplyScalar(L.x),w.copy(T.binormals[Q]).multiplyScalar(L.y),D.copy(v[Q]).add(R).add(w),lt(D.x,D.y,D.z)):lt(L.x,L.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){const ct=Q/g,L=f*Math.cos(ct*Math.PI/2),Dt=m*Math.sin(ct*Math.PI/2)+_;for(let st=0,bt=O.length;st<bt;st++){const ft=q(O[st],et[st],Dt);lt(ft.x,ft.y,u+L)}for(let st=0,bt=P.length;st<bt;st++){const ft=P[st];dt=ut[st];for(let Ft=0,Mt=ft.length;Ft<Mt;Ft++){const C=q(ft[Ft],dt[Ft],Dt);x?lt(C.x,C.y+v[h-1].y,v[h-1].x+L):lt(C.x,C.y,u+L)}}}j(),it();function j(){const Q=s.length/3;if(d){let ct=0,L=N*ct;for(let Dt=0;Dt<X;Dt++){const st=B[Dt];Lt(st[2]+L,st[1]+L,st[0]+L)}ct=h+g*2,L=N*ct;for(let Dt=0;Dt<X;Dt++){const st=B[Dt];Lt(st[0]+L,st[1]+L,st[2]+L)}}else{for(let ct=0;ct<X;ct++){const L=B[ct];Lt(L[2],L[1],L[0])}for(let ct=0;ct<X;ct++){const L=B[ct];Lt(L[0]+N*h,L[1]+N*h,L[2]+N*h)}}n.addGroup(Q,s.length/3-Q,0)}function it(){const Q=s.length/3;let ct=0;yt(O,ct),ct+=O.length;for(let L=0,Dt=P.length;L<Dt;L++){const st=P[L];yt(st,ct),ct+=st.length}n.addGroup(Q,s.length/3-Q,1)}function yt(Q,ct){let L=Q.length;for(;--L>=0;){const Dt=L;let st=L-1;st<0&&(st=Q.length-1);for(let bt=0,ft=h+g*2;bt<ft;bt++){const Ft=N*bt,Mt=N*(bt+1),C=ct+Dt+Ft,b=ct+st+Ft,V=ct+st+Mt,K=ct+Dt+Mt;Ot(C,b,V,K)}}}function lt(Q,ct,L){l.push(Q),l.push(ct),l.push(L)}function Lt(Q,ct,L){Ut(Q),Ut(ct),Ut(L);const Dt=s.length/3,st=M.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);te(st[0]),te(st[1]),te(st[2])}function Ot(Q,ct,L,Dt){Ut(Q),Ut(ct),Ut(Dt),Ut(ct),Ut(L),Ut(Dt);const st=s.length/3,bt=M.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);te(bt[0]),te(bt[1]),te(bt[3]),te(bt[1]),te(bt[2]),te(bt[3])}function Ut(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function te(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Oy(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _l[s.type]().fromJSON(s)),new va(n,t.options)}}const ky={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-u),new at(d,1-m),new at(_,1-p)]:[new at(o,1-l),new at(h,1-u),new at(f,1-m),new at(g,1-p)]}};function Oy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ni extends sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ni(t.radius,t.detail)}}class Vs extends sr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vs(t.radius,t.detail)}}class _n extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(w+x,1-v),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=h[p][M+1],x=h[p][M],T=h[p+1][M],w=h[p+1][M+1];(p!==0||a>0)&&f.push(v,x,w),(p!==n-1||l<Math.PI)&&f.push(x,T,w)}this.setIndex(f),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ql extends sr{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ql(t.radius,t.detail)}}class ai extends Xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){const _=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,M=(s+1)*f+m;a.push(_,g,M),a.push(g,p,M)}this.setIndex(a),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class By extends Pe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class si extends ir{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Md,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zy extends si{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class tc extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Hy extends tc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const po=new se,qh=new I,Yh=new I;class Yd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xl,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const $h=new se,Ps=new I,mo=new I;class Vy extends Yd{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ps),mo.copy(n.position),mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mo),n.updateMatrixWorld(),s.makeTranslation(-Ps.x,-Ps.y,-Ps.z),$h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h)}}class Gy extends tc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vy}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wy extends Yd{constructor(){super(new ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jh extends tc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Wy}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xy{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Kh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Kh(){return performance.now()}const Zh=new se;class qy{constructor(t,e,n=0,s=1/0){this.ray=new wd(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zh),this}intersectObject(t,e=!0,n=[]){return Ml(t,this,n,e),n.sort(Jh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ml(t[s],this,n,e);return n.sort(Jh),n}}function Jh(i,t){return i.distance-t.distance}function Ml(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Ml(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);const Qh=new se,tu=new ci,eu=new bn,nu=new I,iu=new I;class Yy{constructor(t,e,n,s={}){$(this,"mesh");$(this,"cap");$(this,"n",0);$(this,"m");$(this,"c");$(this,"g");$(this,"extra",{});$(this,"extraAttr",[]);$(this,"glowAttr",null);if(this.cap=n,this.mesh=new vl(t,e,n),this.mesh.instanceMatrix.setUsage(ur),this.m=this.mesh.instanceMatrix.array,this.c=null,s.color!==!1){const r=new Os(new Float32Array(n*3).fill(1),3);r.setUsage(ur),this.mesh.instanceColor=r,this.c=r.array}if(this.g=null,s.glow&&(this.glowAttr=new Os(new Float32Array(n*3),3),this.glowAttr.setUsage(ur),t.setAttribute("aGlow",this.glowAttr),this.g=this.glowAttr.array),s.extra)for(const[r,a]of Object.entries(s.extra)){const o=new Os(new Float32Array(n*a),a);o.setUsage(ur),t.setAttribute(r,o),this.extra[r]=o.array,this.extraAttr.push(o)}this.mesh.count=0,this.mesh.frustumCulled=s.frustumCulled??!1,s.renderOrder!==void 0&&(this.mesh.renderOrder=s.renderOrder)}begin(){this.n=0}get full(){return this.n>=this.cap}put(t,e,n,s,r,a,o){if(this.n>=this.cap)return-1;const l=this.n++,c=l*16,h=this.m,u=Math.cos(s),d=Math.sin(s);return h[c]=u*r,h[c+1]=0,h[c+2]=-d*r,h[c+3]=0,h[c+4]=0,h[c+5]=a,h[c+6]=0,h[c+7]=0,h[c+8]=d*o,h[c+9]=0,h[c+10]=u*o,h[c+11]=0,h[c+12]=t,h[c+13]=e,h[c+14]=n,h[c+15]=1,this.g&&(this.g[l*3]=this.g[l*3+1]=this.g[l*3+2]=0),l}putEuler(t,e,n,s,r,a,o,l,c){if(this.n>=this.cap)return-1;const h=this.n++;return eu.set(s,r,a),tu.setFromEuler(eu),nu.set(t,e,n),iu.set(o,l,c),Qh.compose(nu,tu,iu),Qh.toArray(this.m,h*16),this.g&&(this.g[h*3]=this.g[h*3+1]=this.g[h*3+2]=0),h}putMatrix(t){if(this.n>=this.cap)return-1;const e=this.n++;return t.toArray(this.m,e*16),this.g&&(this.g[e*3]=this.g[e*3+1]=this.g[e*3+2]=0),e}color(t,e,n,s){if(t<0||!this.c)return;const r=t*3;this.c[r]=e,this.c[r+1]=n,this.c[r+2]=s}colorC(t,e,n=1){this.color(t,e.r*n,e.g*n,e.b*n)}glow(t,e,n,s){if(t<0||!this.g)return;const r=t*3;this.g[r]=e,this.g[r+1]=n,this.g[r+2]=s}glowC(t,e,n){this.glow(t,e.r*n,e.g*n,e.b*n)}end(){const t=this.n;if(this.mesh.count=t,t===0)return;const e=this.mesh.instanceMatrix;if(e.clearUpdateRanges(),e.addUpdateRange(0,t*16),e.needsUpdate=!0,this.mesh.instanceColor){const n=this.mesh.instanceColor;n.clearUpdateRanges(),n.addUpdateRange(0,t*3),n.needsUpdate=!0}this.glowAttr&&(this.glowAttr.clearUpdateRanges(),this.glowAttr.addUpdateRange(0,t*3),this.glowAttr.needsUpdate=!0);for(const n of this.extraAttr)n.clearUpdateRanges(),n.addUpdateRange(0,t*n.itemSize),n.needsUpdate=!0}dispose(){this.mesh.geometry.dispose();const t=this.mesh.material;Array.isArray(t)?t.forEach(e=>e.dispose()):t.dispose(),this.mesh.dispose()}}function Fr(i){const t=new si(i);return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aGlow;
varying vec3 vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = aGlow;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vGlow;`)},t.customProgramCacheKey=()=>"vs-glow-standard",t}function su(i=16777215,t={}){return new on({color:i,...t})}function Ki(i,t=1){return new on({map:i,transparent:!0,opacity:t,blending:Xn,depthWrite:!1,fog:!1})}function $y(i){return new on({map:i,color:A.ink,transparent:!0,opacity:.75,depthWrite:!1,fog:!1,alphaMap:i})}const $d=`
float vsHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vsNoise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(vsHash(i), vsHash(i + vec2(1.0, 0.0)), u.x), mix(vsHash(i + vec2(0.0, 1.0)), vsHash(i + vec2(1.0, 1.0)), u.x), u.y);
}`;function jy(){return new Pe({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aPool;
      varying vec4 vP;
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        vP = aPool;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uTime;
      varying vec4 vP;
      varying vec2 vUv;
      ${$d}
      void main() {
        float r = length(vUv);
        if (r > 1.0) discard;
        float a = atan(vUv.y, vUv.x);
        if (vP.y < 0.5) {
          float ring = smoothstep(0.84, 0.92, r) * (1.0 - smoothstep(0.96, 1.0, r));
          float dash = step(0.45, fract(a * 3.8197 + uTime * 0.7));
          float pulse = 0.6 + 0.4 * sin(uTime * 18.0);
          float fill = vP.x * 0.35 * (1.0 - r * 0.6);
          vec3 col = vec3(1.0, 0.22, 0.26) * (ring * dash * pulse * 1.1) + vec3(0.42, 0.02, 0.05) * fill;
          float alpha = clamp(ring * dash * pulse + fill, 0.0, 1.0);
          gl_FragColor = vec4(col, alpha);
        } else {
          float sw = vsNoise(vec2(a * 2.5 + uTime * 0.9 + r * 5.0 + vP.z, r * 7.0 - uTime * 1.6));
          float sw2 = vsNoise(vec2(a * 5.0 - uTime * 0.6, r * 12.0 + uTime) + vP.z * 3.0);
          vec3 deep = vec3(0.02, 0.0, 0.004);
          vec3 mid = vec3(0.55, 0.02, 0.05);
          float rim = smoothstep(0.8, 0.95, r) * (1.0 - smoothstep(0.97, 1.0, r));
          vec3 col = mix(deep, mid, pow(sw * sw2, 1.2) * r * 1.3) + rim * vec3(1.1, 0.12, 0.16);
          float alpha = (0.82 + 0.18 * sw) * vP.w;
          gl_FragColor = vec4(col, alpha);
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Ky(){return new Pe({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,blending:Xn,vertexShader:`
      attribute vec4 aLane;
      varying vec4 vL;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vL = aLane;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uTime;
      varying vec4 vL;
      varying vec2 vUv;
      ${$d}
      void main() {
        float across = abs(vUv.y * 2.0 - 1.0);
        float edge = 1.0 - across;
        if (vL.x < 0.5) {
          float s = fract((vUv.x * vL.z + vUv.y * vL.w) / 46.0 - uTime * 1.4);
          float stripe = step(0.5, s);
          float pulse = 0.55 + 0.45 * sin(uTime * 20.0);
          float border = smoothstep(0.78, 0.9, across) * (1.0 - smoothstep(0.95, 1.0, across));
          vec3 col = mix(vec3(0.9, 0.0, 0.03), vec3(0.22, 0.01, 0.02), stripe) * (0.18 + 0.2 * pulse + 0.25 * vL.y) * smoothstep(0.0, 0.2, edge);
          col += vec3(0.95, 0.45, 0.45) * border * 0.9;
          gl_FragColor = vec4(col, 1.0);
        } else {
          float flick = 0.75 + 0.25 * vsNoise(vec2(vUv.x * vL.z * 0.05 - uTime * 40.0, uTime * 13.0));
          float core = pow(edge, 3.0);
          vec3 col = vec3(3.0, 2.3, 2.1) * core * flick + vec3(1.0, 0.04, 0.07) * pow(edge, 0.8) * 0.9;
          gl_FragColor = vec4(col, 1.0);
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Zy(){return new Pe({uniforms:{uTime:{value:0},uColor:{value:new Nt(A.tan)},uPulse:{value:0},uStrength:{value:.42}},transparent:!0,depthWrite:!1,blending:Xn,side:nn,vertexShader:`
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vW;
      varying float vH;
      varying vec2 vL;
      void main() {
        vL = position.xz;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vW = wp.xyz;
        vH = position.y;
        vec4 mv = viewMatrix * wp;
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uPulse;
      uniform float uStrength;
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vW;
      varying float vH;
      varying vec2 vL;
      void main() {
        float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.6);
        // engraved latitude rings plus a slowly turning ring of compass ticks
        float lat = abs(fract(vH * 7.0) - 0.5);
        float ringLine = 1.0 - smoothstep(0.0, 0.035, lat);
        float ang = atan(vL.y, vL.x) + uTime * 0.12;
        float tick = 1.0 - smoothstep(0.0, 0.05, abs(fract(ang * 5.7295780) - 0.5));
        float hexLine = max(ringLine, tick * (1.0 - smoothstep(0.0, 0.18, vH)));
        float shimmer = 0.5 + 0.5 * sin(uTime * 1.4 + vW.x * 0.03 + vW.z * 0.025);
        float base = smoothstep(0.0, 0.08, vH) ;
        float k = fres * 1.1 + hexLine * (0.10 + 0.12 * shimmer) + uPulse * (0.25 + fres);
        k *= mix(1.6, 1.0, base);
        vec3 col = uColor * k * uStrength;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Jy(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Xe;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=ru(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const m=ru(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function ru(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new un(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){const _=h.getComponent(d,m);o.setComponent(d+u,m,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Qy(i){const t=i.index?i.toNonIndexed():i;t!==i&&i.dispose();for(const e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&t.deleteAttribute(e);return t}function ie(i,t=!1){const e=i.map(Qy),n=Jy(e,!1);if(e.forEach(s=>s.dispose()),!n)throw new Error("Could not merge model geometry.");return t&&n.computeVertexNormals(),n.computeBoundingSphere(),n}function Sl(i,t,e){return new Zl(i,t,e)}function kr(i,t,e,n,s=0){const r=Sl(i,t,5);return r.rotateZ(-Math.PI/2),r.translate(e+t/2,0,0),s&&r.rotateZ(s),r.rotateY(n),r}function au(i,t,e=.08){const n=new Jl;i.forEach(([r,a],o)=>o===0?n.moveTo(r,a):n.lineTo(r,a)),n.closePath();const s=new va(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:1,curveSegments:4});return s.rotateX(-Math.PI/2),s}function ou(i,t,e,n){const s=new Jl;for(let a=0;a<10;a++){const o=a%2===0?i:i*t,l=Math.PI/2+a*Math.PI/5,c=Math.cos(l)*o,h=Math.sin(l)*o;a===0?s.moveTo(c,h):s.lineTo(c,h)}s.closePath();const r=new va(s,{depth:e,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:1});return r.translate(0,0,-e/2),r}function tM(){const i={};{const t=[new Vs(.72,0)];for(let s=0;s<5;s++)t.push(kr(.16,.7,.5,s/5*Math.PI*2+.3));const e=Sl(.13,.5,5);e.translate(0,.8,0),t.push(e),i.drifter=ie(t,!0);const n=new ai(.52,.07,6,24);n.rotateX(Math.PI/2),i.drifterEye=ie([n])}{const t=[],e=new en(.5,.66,.42,8);e.translate(0,.95,0),t.push(e);for(let a=0;a<3;a++){const o=a/3*Math.PI*2+Math.PI/3,l=new de(.75,.14,.16);l.rotateZ(-.55),l.translate(.6,.78,0),l.rotateY(o);const c=new de(.13,.78,.13);c.translate(.93,.36,0),c.rotateY(o);const h=new de(.3,.07,.24);h.translate(1,.03,0),h.rotateY(o),t.push(l,c,h)}i.spitterBody=ie(t,!0);const n=new de(.78,.4,.66);n.translate(-.05,1.38,0);const s=new de(.4,.12,.7);s.translate(.12,1.62,0);const r=new en(.09,.12,.8,8);r.rotateZ(-Math.PI/2),r.translate(.66,1.36,0),i.spitterHead=ie([n,s,r],!0),i.spitterMuzzle=ie([new _n(1,10,8)])}{const t=au([[1.35,0],[.15,.86],[-.92,.76],[-1.05,0],[-.92,-.76],[.15,-.86]],.62,.12);t.translate(0,.1,0);const e=new de(1.3,.2,.42);e.translate(-.15,.9,0);const n=Sl(.2,.8,6);n.rotateZ(-Math.PI/2),n.translate(1.62,.45,0);const s=new de(.6,.3,.25);s.translate(-.4,.7,.62);const r=s.clone();r.translate(0,0,-1.24),i.rammer=ie([t,e,n,s,r],!0);const a=new de(.1,.12,.95);a.translate(.86,.6,0),i.rammerEye=ie([a])}{const t=new ni(1,0),n=t.getAttribute("position").array;for(let s=0;s<n.length;s+=9){const r=(n[s]+n[s+3]+n[s+6])/3,a=(n[s+2]+n[s+5]+n[s+8])/3,o=(n[s+1]+n[s+4]+n[s+7])/3,l=r>=0?1:-1,c=a>=0?1:-1,h=l*.09,u=c*.09,d=o*.05;for(let f=0;f<3;f++)n[s+f*3]+=h,n[s+f*3+1]+=d,n[s+f*3+2]+=u}t.scale(1,1.15,1),i.cleaver=ie([t],!0),i.cleaverCore=ie([new ni(.66,0)],!0)}{const t=new Vs(1,0);t.scale(.7,1.35,.7),i.splitlet=ie([t],!0)}{const t=new en(1,1.08,.42,20);t.translate(0,.26,0);const e=new _n(.62,16,8,0,Math.PI*2,0,Math.PI/2);e.translate(0,.46,0);const n=new de(.5,.2,.1);n.translate(.6,.55,0),i.aegis=ie([t,e,n]);const s=new ai(1.03,.055,6,32);s.rotateX(Math.PI/2),s.translate(0,.32,0),i.aegisRim=ie([s]);const r=50*Math.PI/180,a=new en(1,1,1,16,1,!0,Math.PI/2-r,r*2);a.translate(0,.55,0),i.shieldPlate=a;const o=new ai(1,.035,4,16,r*2);o.rotateX(Math.PI/2),o.rotateY(r);const l=o.clone();l.translate(0,1.05,0),o.translate(0,.05,0),i.shieldFrame=ie([o,l])}{const t=[new ni(.55,1)];for(let e=0;e<8;e++)t.push(kr(.12,.72,.42,e/8*Math.PI*2));for(let e=0;e<4;e++)t.push(kr(.1,.5,.4,e/4*Math.PI*2+Math.PI/4,.75)),t.push(kr(.1,.5,.4,e/4*Math.PI*2+Math.PI/4,-.75));i.caster=ie(t,!0),i.casterCore=ie([new ni(.45,1)])}{const t=new en(.92,1.05,.5,8);t.translate(0,.25,0);const e=new en(.58,.85,.32,8);e.translate(0,.66,0);const n=new en(.16,.24,.5,8);n.translate(0,.95,0),i.wardenHull=ie([t,e,n],!0);const s=new de(.42,.36,.62);s.translate(0,.3,0);const r=new de(.1,.12,.66);r.translate(.2,.52,0),i.wardenPetal=ie([s,r],!0);const a=new ai(.75,.06,6,8);a.rotateX(Math.PI/2),i.wardenCrown=ie([a]),i.wardenNode=ie([new ni(1,0)],!0),i.wardenCore=ie([new ni(1,1)])}{const t=au([[1.3,0],[-.9,.95],[-.5,0],[-.9,-.95]],.26,.08);t.translate(0,.1,0);const e=new de(1.2,.16,.22);e.translate(.05,.4,0);const n=new en(.16,.2,.6,10);n.rotateZ(Math.PI/2),n.translate(-.55,.26,.48);const s=n.clone();s.translate(0,0,-.96),i.wick=ie([t,e,n,s]);const r=new _n(.3,16,8,0,Math.PI*2,0,Math.PI/2);r.scale(1.5,.9,1),r.translate(.2,.42,0),i.wickCanopy=ie([r]);const a=new _n(.15,10,8);a.translate(-.88,.26,.48);const o=a.clone();o.translate(0,0,-.96);const l=new _n(.09,8,6);l.translate(1.2,.28,0),i.wickGlow=ie([a,o,l])}{i.mote=ie([ou(1.2,.48,.35,.08)],!0),i.shard=ie([ou(1.25,.45,.45,.12)],!0);const t=new de(1.6,.9,1.1);t.translate(0,.45,0);const e=new de(1.7,.25,1.2);e.translate(0,1,0);const n=new de(.14,1.2,1.18);n.translate(-.55,.6,0);const s=n.clone();s.translate(1.1,0,0),i.chest=ie([t,e,n,s],!0);const r=new de(1.62,.06,1.12);r.translate(0,.88,0),i.chestSeam=ie([r])}i.ball=ie([new _n(1,12,8)]),i.ballLow=ie([new _n(1,8,6)]);{const t=new Vs(1,0);t.scale(1.25,.22,.42),i.blade=ie([t],!0)}return i.debris=ie([new Ql(1,0)],!0),i.box=ie([new de(1,1,1)]),i}function eM(){const i=new Ge(2,2);return i.rotateX(-Math.PI/2),i}function nM(){const i=new Ge(1,1);return i.rotateX(-Math.PI/2),i.translate(.5,0,0),i}function iM(){return new _n(1,48,14,0,Math.PI*2,0,Math.PI/2)}const jd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ys{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const sM=new ql(-1,1,1,-1,0,1);class rM extends Xe{constructor(){super(),this.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xe([0,2,0,0,2,0],2))}}const aM=new rM;class ec{constructor(t){this._mesh=new fe(aM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Kd extends ys{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fs.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ec(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class lu extends ys{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class oM extends ys{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class lM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kd(jd),this.copyPass.material.blending=Gn,this.clock=new Xy}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lu!==void 0&&(a instanceof lu?n=!0:a instanceof oM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class cM extends ys{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Nt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const hM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ps extends ys{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new Nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new an(r,a,{type:Sn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new an(r,a,{type:Sn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=hM;this.highPassUniforms=fs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new at(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=jd;this.copyUniforms=fs.clone(h.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Nt,this.oldClearAlpha=1,this.basic=new on,this.fsQuad=new ec(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new at(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ps.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ps.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ps.BlurDirectionX=new at(1,0);ps.BlurDirectionY=new at(0,1);const uM={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class dM extends ys{constructor(){super();const t=uM;this.uniforms=fs.clone(t.uniforms),this.material=new By({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ec(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ad?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===od?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ld?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const fM={uniforms:{tDiffuse:{value:null},uCenter:{value:new at(.5,.5)},uRadius:{value:0},uWidth:{value:.05},uStrength:{value:0},uAspect:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uCenter;
    uniform float uRadius;
    uniform float uWidth;
    uniform float uStrength;
    uniform float uAspect;
    varying vec2 vUv;
    void main() {
      vec2 d = vUv - uCenter;
      d.x *= uAspect;
      float dist = length(d);
      float x = (dist - uRadius) / uWidth;
      float band = exp(-x * x * 2.5);
      vec2 dir = dist > 1e-4 ? d / dist : vec2(0.0);
      dir.x /= uAspect;
      // refract inward on the leading edge, outward behind it
      vec2 uv = vUv - dir * band * uStrength * sign(x + 0.3);
      vec4 c = texture2D(tDiffuse, uv);
      c.rgb += c.rgb * band * uStrength * 14.0 + vec3(1.0, 0.55, 0.5) * band * uStrength * 1.6;
      gl_FragColor = c;
    }`};class pM{constructor(t,e,n,s,r,a){$(this,"composer");$(this,"bloom",null);$(this,"shock");$(this,"rt");$(this,"half");this.half=s.bloom==="half";const o=t.getPixelRatio();this.rt=new an(Math.max(1,r*o),Math.max(1,a*o),{type:Sn,samples:s.level==="high"?4:s.level==="medium"?2:0}),this.composer=new lM(t,this.rt),this.composer.addPass(new cM(e,n)),s.bloom!=="off"&&(this.bloom=new ps(new at(r,a),.6,this.half?.25:.4,1),this.composer.addPass(this.bloom)),this.shock=new Kd(fM),this.shock.enabled=!1,this.composer.addPass(this.shock),this.composer.addPass(new dM),this.setSize(r,a,o)}setSize(t,e,n){this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.shock.uniforms.uAspect.value=t/Math.max(1,e)}setBloomStrength(t){this.bloom&&(this.bloom.strength=t)}render(){this.composer.render()}dispose(){this.bloom?.dispose(),this.shock.dispose(),this.composer.dispose(),this.rt.dispose()}}class _a extends fe{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new je;const n=this,s=e.color!==void 0?new Nt(e.color):new Nt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||_a.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new zn,u=new I,d=new I,f=new I,m=new se,_=new I(0,0,-1),g=new ce,p=new I,M=new I,v=new ce,x=new se,T=this.camera,w=new an(r,a,{samples:c,type:Sn}),R=new Pe({name:l.name!==void 0?l.name:"unspecified",uniforms:fs.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=w.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=x,this.material=R,this.onBeforeRender=function(D,S,y){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(y.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(d),m.extractRotation(y.matrixWorld),_.set(0,0,-1),_.applyMatrix4(m),_.add(f),M.subVectors(d,_),M.reflect(u).negate(),M.add(d),T.position.copy(p),T.up.set(0,1,0),T.up.applyMatrix4(m),T.up.reflect(u),T.lookAt(M),T.far=y.far,T.updateMatrixWorld(),T.projectionMatrix.copy(y.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(T.projectionMatrix),x.multiply(T.matrixWorldInverse),x.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(T.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const P=T.projectionMatrix;v.x=(Math.sign(g.x)+P.elements[8])/P.elements[0],v.y=(Math.sign(g.y)+P.elements[9])/P.elements[5],v.z=-1,v.w=(1+P.elements[10])/P.elements[14],g.multiplyScalar(2/g.dot(v)),P.elements[2]=g.x,P.elements[6]=g.y,P.elements[10]=g.z+1-o,P.elements[14]=g.w,n.visible=!1;const H=D.getRenderTarget(),B=D.xr.enabled,O=D.shadowMap.autoUpdate;D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(w),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(S,T),D.xr.enabled=B,D.shadowMap.autoUpdate=O,D.setRenderTarget(H);const q=y.viewport;q!==void 0&&D.state.viewport(q),n.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}}_a.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Ci(i,t=i){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("Canvas 2D is not available for texture generation.");return[e,n]}function Ri(i,t=!0){const e=new ay(i);return t&&(e.colorSpace=$e),e.needsUpdate=!0,e}function mM(){const[i,t]=Ci(128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,0.65)"),e.addColorStop(.5,"rgba(255,255,255,0.18)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ri(i,!1)}function cu(i=!1){const[e,n]=Ci(256),s=256/2,r=n.createRadialGradient(s,s,s*.72,s,s,s);if(r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.72,"rgba(255,255,255,0.15)"),r.addColorStop(.9,"rgba(255,255,255,1)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,256,256),i){n.globalCompositeOperation="destination-out",n.translate(s,s);const a=36;for(let o=0;o<a;o++)n.rotate(Math.PI*2/a),n.fillRect(0,-4,s,8)}return Ri(e,!1)}function gM(){const[i,t]=Ci(16,64),e=t.createLinearGradient(0,0,0,64);return e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.35,"rgba(255,255,255,0.35)"),e.addColorStop(.5,"rgba(255,255,255,1)"),e.addColorStop(.65,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,16,64),Ri(i,!1)}function vM(){const[i,t]=Ci(256,64);t.fillStyle="rgba(255,255,255,0.22)",t.fillRect(0,4,256,56),t.fillStyle="rgba(255,255,255,1)";for(let n=0;n<4;n++){const s=n*64+14;t.beginPath(),t.moveTo(s,8),t.lineTo(s+26,32),t.lineTo(s,56),t.lineTo(s+12,56),t.lineTo(s+38,32),t.lineTo(s+12,8),t.closePath(),t.fill()}t.fillRect(0,0,256,4),t.fillRect(0,60,256,4);const e=Ri(i,!1);return e.wrapS=$s,e}function hu(i,t,e,n){const s=i.getImageData(0,0,t,t);let r=n;for(let a=0;a<s.data.length;a+=4){r=r*16807%2147483647;const o=(r/2147483647-.5)*e;s.data[a]=Math.max(0,Math.min(255,s.data[a]+o)),s.data[a+1]=Math.max(0,Math.min(255,s.data[a+1]+o)),s.data[a+2]=Math.max(0,Math.min(255,s.data[a+2]+o))}i.putImageData(s,0,0)}function go(i,t,e,n,s){let r=s;const a=()=>(r=r*48271%2147483647,r/2147483647);for(let o=0;o<n;o++){const l=a()*t,c=a()*t,h=t*(.05+a()*.18);for(const u of[-t,0,t])for(const d of[-t,0,t]){const f=i.createRadialGradient(l+u,c+d,0,l+u,c+d,h);f.addColorStop(0,e),f.addColorStop(1,Bt(A.ink,0)),i.fillStyle=f,i.fillRect(l+u-h,c+d-h,h*2,h*2)}}}function _M(i,t,e){const[r,a]=Ci(1024);a.fillStyle=t,a.fillRect(0,0,1024,1024),go(a,1024,Bt(i?A.wine:A.dusk,.28),14,11),hu(a,1024,8,5),nd(a,12,12,1e3,1e3,{seed:i?41:23,count:280,color:A.ash,max:2.8,alpha:.5}),a.strokeStyle=e,a.lineWidth=2;for(let d=0;d<=4;d++)a.beginPath(),a.moveTo(d*256,0),a.lineTo(d*256,1024),a.moveTo(0,d*256),a.lineTo(1024,d*256),a.stroke();a.lineWidth=1.5;for(let d=0;d<4;d++)for(let f=0;f<=4;f++)for(let m=1;m<8;m++){const _=d*256+m*256/8,g=m===4?9:4;a.beginPath(),a.moveTo(_,f*256-g),a.lineTo(_,f*256+g),a.moveTo(f*256-g,_),a.lineTo(f*256+g,_),a.stroke()}for(let d=0;d<=4;d++)for(let f=0;f<=4;f++)a.beginPath(),a.arc(d*256,f*256,10,0,Math.PI*2),a.stroke();const o=er(i?77:5);for(let d=0;d<2;d++){const f=90+d*470+o()*120,m=120+d*380+o()*160,_=[];let g=f,p=m;for(let M=0;M<5;M++)_.push([g,p]),g+=50+o()*70,p+=(o()-.45)*110;Ul(a,_,{color:i?A.ember:A.saddle,node:A.tan,alpha:.55,dash:[8,10],width:3,nodeR:4.5})}da(a,256*2,256*2,18,A.ash,.3);const[l,c]=Ci(1024);c.fillStyle="rgb(150, 150, 150)",c.fillRect(0,0,1024,1024),go(c,1024,"rgba(210, 210, 210, 0.35)",18,23),go(c,1024,"rgba(60, 60, 60, 0.35)",10,31),hu(c,1024,26,9),c.strokeStyle="rgb(255, 255, 255)",c.lineWidth=5;for(let d=0;d<=4;d++)c.beginPath(),c.moveTo(d*256,0),c.lineTo(d*256,1024),c.moveTo(0,d*256),c.lineTo(1024,d*256),c.stroke();const h=Ri(r,!0),u=Ri(l,!1);for(const d of[h,u])d.wrapS=d.wrapT=$s;return{map:h,rough:u,tile:320}}function xM(){const[i,t]=Ci(64,256);t.fillStyle=A.ink,t.fillRect(0,0,64,256);let e=3;const n=()=>(e=e*16807%2147483647,e/2147483647);for(let s=4;s<252;s+=6+Math.floor(n()*10)){const r=.12+n()*.35;t.fillStyle=`rgba(255,255,255,${r})`,t.fillRect(0,s,64,1+Math.floor(n()*2))}return Ri(i,!1)}function yM(i,t){const e=new Bd,n=[],s=(c,h,u,d,f,m,_=0,g=0)=>{const p=new on({color:new Nt(h).multiplyScalar(u),side:nn}),M=new fe(c,p);M.position.set(d,f,m),M.rotation.set(g,_,0),e.add(M),n.push(c,p)},r=new de(100,50,100);s(r,A.night,1,0,10,0);const a=t==="foundry";s(new Ge(80,2.2),A.bone,a?1.2:1.8,0,34.5,-12,0,Math.PI/2),s(new Ge(80,1.4),A.ember,1.2,0,34.5,14,0,Math.PI/2),s(new Ge(26,9),a?A.ember:A.saddle,a?1.2:.8,-49.5,16,0,Math.PI/2),s(new Ge(40,3),A.wine,1.4,0,18,-49.5),s(new Ge(30,4),a?A.red:A.tan,.7,49.5,10,10,-Math.PI/2),s(new Ge(60,6),A.mesa,1,0,6,49.5,Math.PI);const o=new ml(i),l=o.fromScene(e,.035);return o.dispose(),n.forEach(c=>c.dispose()),l}class MM{constructor(t){$(this,"group",new Si);$(this,"arena");$(this,"reflector",null);$(this,"disposables",[]);$(this,"beacon");$(this,"stripMat");this.arena=t.arena;const e=t.arena==="foundry",n=new Nt(e?A.ember:A.tan),s=N=>(this.disposables.push(N),N),r=_M(e,e?A.mesa:A.dusk,e?Bt(A.ember,.45):Bt(A.tan,.22));s(r.map),s(r.rough),r.map.anisotropy=r.rough.anisotropy=t.anisotropy;const a=e?wn*2:we*2;r.map.repeat.set(a/r.tile,a/r.tile),r.rough.repeat.copy(r.map.repeat);const o=s(new si({color:16777215,map:r.map,roughnessMap:r.rough,roughness:1,metalness:.25,envMapIntensity:.9,transparent:t.planar,opacity:t.planar?.84:1})),l=s(e?new ia(wn,128):new Ge(a,a));l.rotateX(-Math.PI/2);const c=new fe(l,o);if(c.renderOrder=-10,this.group.add(c),t.planar){const N=s(e?new ia(wn,96):new Ge(a,a)),X=new _a(N,{textureWidth:Math.max(256,Math.floor(t.width*.5)),textureHeight:Math.max(256,Math.floor(t.height*.5)),color:new Nt(A.saddle).multiplyScalar(.35),clipBias:.003});X.rotateX(-Math.PI/2),X.position.y=-1.2,X.renderOrder=-20,this.reflector=X,this.group.add(X)}const h=s(new si({color:A.mesa,metalness:.15,roughness:.85})),u=s(new si({color:A.umber,metalness:.05,roughness:.95}));this.stripMat=s(new on({color:n.clone().multiplyScalar(2.2)}));const d=34;if(e){const N=wn+14,X=s(new en(N,N,d,128,1,!0));X.translate(0,d/2,0),this.group.add(new fe(X,s(new si({color:A.mesa,metalness:.15,roughness:.85,side:nn}))));const z=s(new ai(N-4,2.4,4,160));z.rotateX(Math.PI/2),z.translate(0,d+1,0),this.group.add(new fe(z,this.stripMat));const et=s(new ai(N-6,1.2,4,160));et.rotateX(Math.PI/2),et.translate(0,6,0),this.group.add(new fe(et,this.stripMat));const ut=s(new en(N+20,N-60,700,96,1,!0));ut.translate(0,-350,0),this.group.add(new fe(ut,u))}else{const N=we*2+56,X=26,z=s(new de(N,d,X));z.translate(0,d/2,0);const et=s(new de(N-40,3,4)),ut=s(new de(N-40,1.6,2)),dt=s(new de(N+40,700,40));dt.translate(0,-350,0);for(let Gt=0;Gt<4;Gt++){const j=Gt*Math.PI/2,it=new Si;it.rotation.y=j;const yt=we+X/2,lt=new fe(z,h);lt.position.set(0,0,yt);const Lt=new fe(et,this.stripMat);Lt.position.set(0,d+1.5,yt-X/2+2);const Ot=new fe(ut,this.stripMat);Ot.position.set(0,7,yt-X/2-.5);const Ut=new fe(dt,u);Ut.position.set(0,0,yt+6),it.add(lt,Lt,Ot,Ut),this.group.add(it)}const Pt=s(new de(60,90,60));Pt.translate(0,45,0);for(const[Gt,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const it=new fe(Pt,h);it.position.set(Gt*(we+30),0,j*(we+30)),this.group.add(it)}}let f=e?91:17;const m=()=>(f=f*16807%2147483647,f/2147483647),_=s(new de(1,1,1));_.translate(0,.5,0);const g=s(new si({color:A.mesa,metalness:.05,roughness:.9})),p=s(new Ge(1,1)),M=s(xM()),v=s(new on({map:M,transparent:!0,blending:Xn,depthWrite:!1})),x=84,T=new vl(_,g,x),w=new vl(p,v,x);this.disposables.push(T,w);const R=new se,D=new ci,S=new I,y=new I,P=new I(0,1,0),H=e?[A.ember,A.wine,A.saddle]:[A.wine,A.ember,A.saddle,A.tan],B=new Nt,O=e?wn:we*1.2;for(let N=0;N<x;N++){const X=m()*Math.PI*2,z=O+380+Math.pow(m(),.8)*2600,et=Math.cos(X)*z,ut=Math.sin(X)*z,dt=160+m()*320,Pt=380+m()*760,Gt=-900-m()*300;D.setFromAxisAngle(P,-X+Math.PI/2+(m()-.5)*.4),T.setMatrixAt(N,R.compose(S.set(et,Gt,ut),D,y.set(dt,Pt,dt*(.6+m()*.6))));const j=260+m()*360,it=Gt+Pt-j*.6-m()*200,yt=new I(-Math.cos(X),0,-Math.sin(X)),lt=new I(et,it,ut).addScaledVector(yt,dt*.52),Lt=new ci().setFromUnitVectors(new I(0,0,1),yt);w.setMatrixAt(N,R.compose(lt,Lt,y.set(dt*.96,j,1))),B.set(H[Math.floor(m()*H.length)]).multiplyScalar(.25+m()*.35),w.setColorAt(N,B)}T.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0),this.group.add(T,w),this.beacon=s(new on({color:new Nt(A.red).multiplyScalar(2)}));const q=s(new _n(10,8,6));for(let N=0;N<10;N++){const X=m()*Math.PI*2,z=O+600+m()*1600,et=new fe(q,this.beacon);et.position.set(Math.cos(X)*z,200+m()*500,Math.sin(X)*z),this.group.add(et)}}update(t){const e=Math.sin(t*2.4)>.6;this.beacon.color.set(e?A.red:A.wine).multiplyScalar(e?2:.4);const n=1.1+Math.sin(t*2)*.12;this.stripMat.color.set(this.arena==="foundry"?A.ember:A.tan).multiplyScalar(this.arena==="foundry"?n*1.4:n*.55)}resize(t,e){this.reflector?.getRenderTarget().setSize(Math.max(256,Math.floor(t*.5)),Math.max(256,Math.floor(e*.5)))}dispose(){this.group.removeFromParent(),this.reflector&&(this.reflector.dispose(),this.reflector=null);for(const t of this.disposables)t.dispose();this.disposables.length=0}}const Zi=Math.PI*2,SM=40,uu=60*Math.PI/180,vo=8;class bM{constructor(t,e,n){$(this,"kind","3d");$(this,"dpr",1);$(this,"camX",0);$(this,"camY",0);$(this,"lost",!1);$(this,"onContext",null);$(this,"gl");$(this,"view");$(this,"hud");$(this,"hctx");$(this,"visor",new id);$(this,"scene",new Bd);$(this,"camera",new je(SM,1,10,9e3));$(this,"preset");$(this,"post",null);$(this,"stage",null);$(this,"env",null);$(this,"envArena","hollow");$(this,"M");$(this,"tex",[]);$(this,"layers",[]);$(this,"lights",[]);$(this,"snap",!0);$(this,"cssW",1);$(this,"cssH",1);$(this,"colors",new Map);$(this,"tmpV",new I);$(this,"tmpP",{x:0,y:0});$(this,"ray",new qy);$(this,"plane",new zn(new I(0,1,0),0));$(this,"lastFacing",0);$(this,"bank",0);$(this,"wick",new Si);$(this,"wickGlowMat");$(this,"field");$(this,"fieldMat");$(this,"poolMat");$(this,"laneMat");$(this,"L");$(this,"onLost",t=>{t.preventDefault(),this.lost=!0,this.onContext?.(!0)});$(this,"onRestored",()=>{this.lost=!1,this.rebuildEnv(this.envArena),this.onContext?.(!1)});$(this,"project",(t,e,n)=>{const s=this.tmpV.set(t,n,e).project(this.camera);return s.z>1||s.x<-1.2||s.x>1.2||s.y<-1.2||s.y>1.2?null:(this.tmpP.x=(s.x*.5+.5)*this.hud.width,this.tmpP.y=(-s.y*.5+.5)*this.hud.height,this.tmpP)});$(this,"fakeEnemy",{id:0,alive:!0,kind:"swarm",x:0,y:0,vx:0,vy:0,r:10,hp:1,maxHp:1,speed:0,dmg:0,xp:0,ess:0,t:0,state:0,timer:0,act:0,ang:0,shield:0,shieldDir:1,tx:0,ty:0,elite:!1,tier:1,phase:0,flash:0,bladeCd:0,seed:0,noEss:!1,kx:0,ky:0});$(this,"dummyFx",{ember:()=>{}});this.view=t,this.hud=e,this.preset=n;const s=e.getContext("2d");if(!s)throw new Error("Canvas 2D is not available for the HUD.");if(this.hctx=s,this.gl=new iy({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1}),!this.gl.capabilities.isWebGL2)throw new Error("WebGL2 is not available.");this.gl.toneMapping=Fl,this.gl.toneMappingExposure=1.05,this.gl.outputColorSpace=$e,this.scene.background=new Nt(A.night),this.scene.fog=new $l(A.night,36e-5),this.scene.add(new Hy(A.saddle,A.ink,.9));const r=new jh(A.bone,1.3);r.position.set(-.45,1,.35),this.scene.add(r);const a=new jh(A.ember,.35);a.position.set(.6,.5,-.8),this.scene.add(a);for(let N=0;N<vo;N++){const X=new Gy(16777215,0,400,1.7);X.visible=N<n.lights,this.lights.push(X),this.scene.add(X)}this.M=tM();const o=mM(),l=cu(),c=cu(!0),h=gM(),u=vM();this.tex.push(o,l,c,h,u);const d=Fr({color:16777215,metalness:.6,roughness:.4,flatShading:!0}),f=Fr({color:16777215,metalness:.35,roughness:.5}),m=Fr({color:16777215,metalness:.15,roughness:.1,flatShading:!0}),_=Fr({color:16777215,metalness:.95,roughness:.28,flatShading:!0}),g=su(16777215),p=Ki(o),M=Ki(l),v=Ki(c),x=Ki(h),T=Ki(u),w=new on({color:16777215,transparent:!0,blending:Xn,depthWrite:!1}),R=new on({color:A.ink,side:We}),D=new on({color:16777215,transparent:!0,opacity:.85,blending:Xn,depthWrite:!1,side:nn});this.poolMat=jy(),this.laneMat=Ky();const S=this.M,y=(N,X,z,et,ut=!1,dt,Pt)=>{const Gt=new Yy(X.clone(),z,et,{glow:ut,extra:dt,renderOrder:Pt});return this.layers.push(Gt),this.scene.add(Gt.mesh),Gt},P=eM(),H=nM();this.L={shadow:y("shadow",P,$y(o),420,!1,void 0,1),pools:y("pools",P,this.poolMat,40,!1,{aPool:4},2),lanes:y("lanes",H,this.laneMat,12,!1,{aLane:4},3),splat:y("splat",P,p,900,!1,void 0,4),rings:y("rings",P,M,260,!1,void 0,5),ringsDash:y("ringsDash",P,v,8,!1,void 0,5),lines:y("lines",H,x,160,!1,void 0,6),chevrons:y("chevrons",H,T,60,!1,void 0,6),drifter:y("drifter",S.drifter,d,200,!0),drifterEye:y("drifterEye",S.drifterEye,g,200),spitterBody:y("spitterBody",S.spitterBody,d,100,!0),spitterHead:y("spitterHead",S.spitterHead,d,100,!0),spitterMuzzle:y("spitterMuzzle",S.spitterMuzzle,g,100),rammer:y("rammer",S.rammer,d,100,!0),rammerEye:y("rammerEye",S.rammerEye,g,100),cleaver:y("cleaver",S.cleaver,m,100,!0),cleaverCore:y("cleaverCore",S.cleaverCore,g,100),splitlet:y("splitlet",S.splitlet,m,200,!0),aegis:y("aegis",S.aegis,f,100,!0),aegisRim:y("aegisRim",S.aegisRim,g,100),shieldFrame:y("shieldFrame",S.shieldFrame,_,100,!0),shieldPlate:y("shieldPlate",S.shieldPlate,D,100,!1,void 0,8),caster:y("caster",S.caster,d,100,!0),casterCore:y("casterCore",S.casterCore,g,100),wardenHull:y("wardenHull",S.wardenHull,f,3,!0),wardenPetal:y("wardenPetal",S.wardenPetal,d,24,!0),wardenCrown:y("wardenCrown",S.wardenCrown,g,3),wardenNode:y("wardenNode",S.wardenNode,g,24),wardenCore:y("wardenCore",S.wardenCore,g,3),mote:y("mote",S.mote,g,320),shard:y("shard",S.shard,_,70,!0),chest:y("chest",S.chest,_,12,!0),chestSeam:y("chestSeam",S.chestSeam,g,12),blade:y("blade",S.blade,g,8),pbolt:y("pbolt",S.ballLow,g,160),eOutline:y("eOutline",S.ballLow,R,180),eCore:y("eCore",S.ballLow,g,180),eShell:y("eShell",S.ball,w,180,!1,void 0,9),sparks:y("sparks",S.ballLow,g,700),debris:y("debris",S.debris,d,700,!0),beams:y("beams",H,x,240,!1,void 0,12)};const B=Ki(h);B.depthTest=!1,this.L.beams.mesh.material=B,P.dispose(),H.dispose();const O=new si({color:A.bone,metalness:.35,roughness:.45,emissive:A.tan,emissiveIntensity:.22}),q=new zy({color:A.umber,metalness:.2,roughness:.1,clearcoat:1,emissive:A.saddle,emissiveIntensity:.3});this.wickGlowMat=su(16777215),this.wickGlowMat.color.set(A.bone).multiplyScalar(2.4),this.wick.add(new fe(S.wick,O),new fe(S.wickCanopy,q),new fe(S.wickGlow,this.wickGlowMat)),this.scene.add(this.wick),this.fieldMat=Zy(),this.field=new fe(iM(),this.fieldMat),this.field.renderOrder=10,this.field.visible=!1,this.scene.add(this.field),t.addEventListener("webglcontextlost",this.onLost,!1),t.addEventListener("webglcontextrestored",this.onRestored,!1),this.applyPreset(n),this.resize(),this.buildStage("hollow")}rebuildEnv(t){this.env?.dispose(),this.env=yM(this.gl,t),this.envArena=t,this.scene.environment=this.env.texture,this.scene.environmentIntensity=.85}buildStage(t){this.stage?.dispose(),this.stage=new MM({arena:t,planar:this.preset.reflections==="planar",anisotropy:Math.min(this.preset.anisotropy,this.gl.capabilities.getMaxAnisotropy()),width:this.cssW*this.gl.getPixelRatio(),height:this.cssH*this.gl.getPixelRatio()}),this.scene.add(this.stage.group),(!this.env||this.envArena!==t)&&this.rebuildEnv(t)}applyPreset(t){this.preset=t;for(let e=0;e<vo;e++)this.lights[e].visible=e<t.lights;this.post?.dispose(),this.post=null,this.resize(),(t.bloom!=="off"||t.ripple)&&(this.post=new pM(this.gl,this.scene,this.camera,t,this.cssW,this.cssH))}setQuality(t){const e=t.reflections==="planar"!=(this.preset.reflections==="planar");this.applyPreset(t),e&&this.stage&&this.buildStage(this.stage.arena)}resize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.cssW=t,this.cssH=e;const n=Math.min(this.preset.maxDpr,window.devicePixelRatio||1)*this.preset.dprScale;this.gl.setPixelRatio(n),this.gl.setSize(t,e,!1),this.view.style.width="100%",this.view.style.height="100%",this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.post?.setSize(t,e,n),this.stage?.resize(t*n,e*n),this.dpr=Math.min(2,window.devicePixelRatio||1);const s=Math.floor(t*this.dpr),r=Math.floor(e*this.dpr);(this.hud.width!==s||this.hud.height!==r)&&(this.hud.width=s,this.hud.height=r)}resetCamera(){this.snap=!0}resetRun(t){this.snap=!0,(!this.stage||this.stage.arena!==t.arena)&&this.buildStage(t.arena),this.gl.renderLists.dispose()}screenToWorld(t,e){const n=new at(t/this.cssW*2-1,-(e/this.cssH)*2+1);this.ray.setFromCamera(n,this.camera);const s=this.ray.ray.intersectPlane(this.plane,this.tmpV);return s?{x:s.x,y:s.z}:null}col(t){let e=this.colors.get(t);return e||(e=new Nt(t),this.colors.set(t,e)),e}dispose(){this.view.removeEventListener("webglcontextlost",this.onLost),this.view.removeEventListener("webglcontextrestored",this.onRestored);for(const t of this.layers)t.dispose();this.layers.length=0;for(const t of Object.values(this.M))t.dispose();for(const t of this.tex)t.dispose();this.wick.traverse(t=>{const e=t;e.isMesh&&e.material.dispose()}),this.field.geometry.dispose(),this.fieldMat.dispose(),this.stage?.dispose(),this.env?.dispose(),this.post?.dispose(),this.gl.dispose()}draw(t,e,n,s,r){for(const h of this.layers)h.begin();this.poolMat.uniforms.uTime.value=s,this.laneMat.uniforms.uTime.value=s,this.fieldMat.uniforms.uTime.value=s,this.stage?.update(s);let a=0,o=0;if(t){if(this.snap?(this.camX=t.player.x,this.camY=t.player.y,this.snap=!1):(this.camX+=(t.player.x-this.camX)*.12,this.camY+=(t.player.y-this.camY)*.12),n.shake&&e.trauma>0){const d=e.trauma*e.trauma*12;a=(Math.random()*2-1)*d,o=(Math.random()*2-1)*d}const h=this.cssW/this.cssH,u=Math.max(857,769/h);this.camera.position.set(this.camX+a,Math.sin(uu)*u,this.camY+o+Math.cos(uu)*u),this.camera.lookAt(this.camX+a,0,this.camY+o)}else{const h=s*.05;this.camera.position.set(Math.sin(h)*760,330,Math.cos(h)*760),this.camera.lookAt(0,60,0)}let l=0;t?l=this.drawWorld(t,e,n,s):l=this.drawAttract(s),this.drawFx(e,n,s),l=this.drawLights(t,e,s,l);for(let h=l;h<vo;h++)this.lights[h].intensity=0;for(const h of this.layers)h.end();if(this.post){const h=e.shocks.length&&this.preset.ripple&&!n.reducedFlash?e.shocks[e.shocks.length-1]:null,u=this.post.shock;if(h){const d=this.tmpV.set(h.x,0,h.y).project(this.camera),f=d.x*.5+.5,m=d.y*.5+.5,_=this.tmpV.set(h.x+h.r,0,h.y).project(this.camera),g=this.cssW/this.cssH,p=Math.abs((_.x*.5+.5-f)*g);u.uniforms.uCenter.value.set(f,m),u.uniforms.uRadius.value=p,u.uniforms.uWidth.value=.035+p*.12,u.uniforms.uStrength.value=.022*(h.life/h.max),u.enabled=!0}else u.enabled=!1;this.post.setBloomStrength(n.reducedFlash?.35:.6)}this.lost||(this.post?this.post.render():this.gl.render(this.scene,this.camera));const c=this.hctx;c.setTransform(1,0,0,1,0,0),c.clearRect(0,0,this.hud.width,this.hud.height),this.visor.draw(c,this.hud.width,this.hud.height,this.dpr,t,e,n,s,r,t?this.project:null)}shadowAt(t,e,n,s){const r=Math.max(.35,1-s/80);this.L.shadow.put(t,.35,e,0,n*1.5*r+2,1,n*1.5*r+2)}splat(t,e,n,s,r){const a=this.L.splat.put(t,.6,e,0,n,1,n);this.L.splat.colorC(a,s,r)}ringAt(t,e,n,s,r,a=!1,o=.9){const l=a?this.L.ringsDash:this.L.rings,c=l.put(t,o,e,0,n,1,n);Array.isArray(s)?l.color(c,s[0]*r,s[1]*r,s[2]*r):l.colorC(c,s,r)}lineAt(t,e,n,s,r,a,o,l,c=.8){const h=s-e,u=r-n,d=Math.hypot(h,u);if(d<.5)return;const f=t.put(e,c,n,-Math.atan2(u,h),d,1,a);Array.isArray(o)?t.color(f,o[0]*l,o[1]*l,o[2]*l):t.colorC(f,o,l)}drawWorld(t,e,n,s){const r=this.L,a=t.player,o=this.camX,l=this.camY,c=760*Math.max(1,this.cssW/this.cssH),h=640,u=520,d=(v,x,T)=>v>o-c-T&&v<o+c+T&&x>l-h-T&&x<l+u+T;for(const v of t.hazards.list)if(v.alive)if(v.kind==="pool"){const x=v.t<v.tele,T=x?44:v.r,w=r.pools.put(v.x,.5,v.y,0,T,1,T);if(w>=0){const R=r.pools.extra.aPool,D=v.t-v.tele;R[w*4]=x?v.t/v.tele:1,R[w*4+1]=x?0:1,R[w*4+2]=(v.x*.013+v.y*.007)%10,R[w*4+3]=x?1:Math.min(1,D/.25,(v.life-D)/.6)}x||this.splat(v.x,v.y,T*1.3,this.col(A.wine),.25)}else{const x=Math.hypot(v.x2-v.x,v.y2-v.y),T=r.lanes.put(v.x,.7,v.y,-Math.atan2(v.y2-v.y,v.x2-v.x),x,1,v.width);if(T>=0){const w=r.lanes.extra.aLane;w[T*4]=v.t>=v.tele?1:0,w[T*4+1]=Math.min(1,v.t/v.tele),w[T*4+2]=x,w[T*4+3]=v.width}}const f=this.col(A.rose),m=this.col(A.saddle);for(const v of t.pickups.list){if(!v.alive||!d(v.x,v.y,40))continue;const x=v.x*.05+v.y*.03;if(v.kind==="mote"){const T=Math.max(0,Math.sin(s*2.6+x*3))**24*3,w=r.mote.put(v.x,8+Math.sin(s*4+x)*2,v.y,Math.sin(s*1.3+x)*.9,4,4,4);r.mote.colorC(w,f,1.5+T),this.splat(v.x,v.y,14,f,.16)}else if(v.kind==="shard"){const T=Math.max(0,Math.sin(s*2+x*2))**30*2.5,w=r.shard.putEuler(v.x,12+Math.sin(s*3+x)*2,v.y,.3,s*1.6+x,.2,6.5,6.5,6.5);r.shard.colorC(w,f,1),r.shard.glowC(w,f,.45+T),this.splat(v.x,v.y,22,f,.24),this.shadowAt(v.x,v.y,5,12)}else{const T=r.chest.put(v.x,0,v.y,.4,12,12,12);r.chest.colorC(T,m,1),r.chest.glowC(T,f,.12);const w=2+Math.sin(s*6)*1.2,R=r.chestSeam.put(v.x,0,v.y,.4,12,12,12);r.chestSeam.colorC(R,f,w),this.splat(v.x,v.y,46,f,.3+.12*Math.sin(s*6)),this.shadowAt(v.x,v.y,14,0)}}for(const v of t.enemies.list)!v.alive||!d(v.x,v.y,340)||(this.drawTelegraph(v,s),d(v.x,v.y,60)&&this.drawEnemy(v,a.x,a.y,s,e));const _=this.col(A.red),g=this.col(A.blush),p=this.col(A.tan),M=this.col(A.bone);for(const v of t.bullets.list)if(!(!v.alive||!d(v.x,v.y,30)))if(v.friendly){const x=-Math.atan2(v.vy,v.vx),T=r.pbolt.put(v.x,12,v.y,x,v.kind===1?7:9,v.kind===1?3.2:2.4,v.kind===1?3.2:2.4);v.kind===1?(r.pbolt.colorC(T,p,2.6),Math.random()<.35&&e.ember(v.x,v.y,A.tan),this.splat(v.x,v.y,18,p,.22)):v.kind===2?r.pbolt.colorC(T,this.col(A.white),2.4):(r.pbolt.colorC(T,M,2.8),this.splat(v.x,v.y,16,M,.14))}else{const x=v.kind===1?g:_,T=v.r;n.outline&&r.eOutline.put(v.x,10,v.y,0,T+3.2,T+3.2,T+3.2);const w=r.eCore.put(v.x,10,v.y,0,T*.62,T*.62,T*.62);r.eCore.colorC(w,this.col(A.bone),2.2);const R=r.eShell.put(v.x,10,v.y,0,T*1.15,T*1.15,T*1.15);r.eShell.colorC(R,x,1.5),this.splat(v.x,v.y,24,x,.7)}return this.drawPlayer(t,e,s),0}drawTelegraph(t,e){const n=this.L;if(t.kind==="spitter"&&t.state===1){const s=1-t.timer/.7;this.lineAt(n.lines,t.x,t.y,t.x+Math.cos(t.ang)*520,t.y+Math.sin(t.ang)*520,6+10*s,this.col(A.red),.6+2.4*s)}else if(t.kind==="rammer"&&t.state===1){const s=.5+.5*Math.sin(e*40),r=480*El(1)*.55+40;this.lineAt(n.chevrons,t.x,t.y,t.x+Math.cos(t.ang)*r,t.y+Math.sin(t.ang)*r,t.r*2.2,this.col(A.blush),.45+.6*s)}else if(t.kind==="caster"&&t.state===1)this.ringAt(t.tx,t.ty,46,this.col(A.red),1.4,!0);else if(t.kind==="warden"&&t.state===1){const s=1-t.timer/.8;this.ringAt(t.x,t.y,t.r+34+s*34,this.col(A.red),1.4+Math.sin(e*28)*.5),t.tx===3&&this.lineAt(n.chevrons,t.x,t.y,t.x+Math.cos(t.ang)*330,t.y+Math.sin(t.ang)*330,40,this.col(A.red),1+s)}}drawEnemy(t,e,n,s,r){const a=this.L,o=Ti[t.kind],l=this.col(o.color),c=Math.atan2(n-t.y,e-t.x),h=t.r,u=t.flash>0?5:0,d=t.seed,f=.1+l.r*.26,m=.05+l.g*.2,_=.05+l.b*.2,g=t.elite;let p=0;switch(t.kind){case"swarm":{p=12+Math.sin(s*5+d)*2.5;const M=a.drifter.put(t.x,p,t.y,s*3+d,h,h,h);a.drifter.color(M,f,m,_),a.drifter.glow(M,l.r*.12+u,l.g*.12+u,l.b*.12+u);const v=a.drifterEye.put(t.x,p,t.y,0,h,h,h);a.drifterEye.colorC(v,l,2.2);break}case"splitlet":{p=9+Math.sin(s*7+d)*2;const M=a.splitlet.putEuler(t.x,p,t.y,.5,s*7+d,.3,h,h,h);a.splitlet.colorC(M,this.col(A.wine),1),a.splitlet.glow(M,l.r*.9+u,l.g*.9+u,l.b*.9+u);break}case"spitter":{const M=Math.abs(Math.sin(s*7+d))*.6,v=a.spitterBody.put(t.x,M,t.y,-c,h,h,h);a.spitterBody.color(v,f,m,_),a.spitterBody.glow(v,u,u,u);const x=-t.ang,T=a.spitterHead.put(t.x,M,t.y,t.state===1?x:-c,h,h,h);a.spitterHead.color(T,f*1.1,m*1.1,_*1.1);const w=t.state===1?1-t.timer/.7:0;a.spitterHead.glow(T,l.r*(.1+w*.8)+u,l.g*(.1+w*.8)+u,l.b*(.1+w*.8)+u);const R=.17*h*(1+w*1.6),D=t.state===1?t.ang:c,S=a.spitterMuzzle.put(t.x+Math.cos(D)*1.12*h,M+1.36*h,t.y+Math.sin(D)*1.12*h,0,R,R,R),y=w>.85&&Math.floor(s*30)%2===0?2.5:1;a.spitterMuzzle.color(S,(l.r*1.5+w*3)*y,(l.g*1.5+w*3)*y,(l.b*1.5+w*3)*y),w>0&&this.splat(t.x,t.y,30+40*w,l,.3+w);break}case"rammer":{let M=t.x,v=t.y,x=1,T=1;const w=t.state===0?c:t.ang;if(t.state===1){M+=Math.sin(s*90)*1.8,v+=Math.cos(s*80)*1.8;const S=1-t.timer/.8;T=1-.3*S,x=1+.12*S}else t.state===2&&(T=.88,x=1.12,r.ember(t.x-Math.cos(t.ang)*h,t.y-Math.sin(t.ang)*h,A.blush),this.lineAt(this.L.lines,t.x-Math.cos(t.ang)*70,t.y-Math.sin(t.ang)*70,t.x,t.y,h*1.6,this.col(A.ember),.9));const R=a.rammer.put(M,0,v,-w,h*x,h*T,h*x);a.rammer.color(R,f,m,_),a.rammer.glow(R,u,u,u);const D=a.rammerEye.put(M,0,v,-w,h*x,h*T,h*x);a.rammerEye.colorC(D,l,t.state===1?4:2);break}case"cleaver":{p=h*1.25+Math.sin(s*2+d)*2;const M=Math.sin(s*.9+d)*.35,v=s*.6+d,x=Math.cos(s*.7+d)*.3,T=a.cleaver.putEuler(t.x,p,t.y,M,v,x,h,h,h);a.cleaver.colorC(T,this.col(A.mesa),1.4),a.cleaver.glow(T,l.r*.18+u,l.g*.18+u,l.b*.18+u);const w=1.6+Math.sin(s*4+d)*.5,R=a.cleaverCore.putEuler(t.x,p,t.y,M,v,x,h,h,h);a.cleaverCore.colorC(R,l,w),this.splat(t.x,t.y,h*2.2,l,.18);break}case"aegis":{const M=a.aegis.put(t.x,0,t.y,-c,h,h,h);a.aegis.colorC(M,this.col(A.umber),1.6),a.aegis.glow(M,u,u,u);const v=a.aegisRim.put(t.x,0,t.y,0,h,h,h);a.aegisRim.colorC(v,l,1.8);const x=h+9,T=a.shieldFrame.put(t.x,0,t.y,-t.shield,x,h*1.1,x);a.shieldFrame.colorC(T,this.col(A.tan),1),a.shieldFrame.glowC(T,l,.3+u*.2);const w=a.shieldPlate.put(t.x,0,t.y,-t.shield,x,h*1.1,x);a.shieldPlate.colorC(w,l,t.flash>0?2.5:.85);break}case"caster":{p=30+Math.sin(s*2.2+d)*4;const M=t.state===1?1-t.timer/.5:0,v=a.caster.putEuler(t.x,p,t.y,.25,s*.8+d,0,h,h,h);a.caster.color(v,f,m,_),a.caster.glow(v,l.r*.1+u,l.g*.1+u,l.b*.1+u);const x=h*(1+.7*M),T=a.casterCore.put(t.x,p,t.y,0,x,x,x);a.casterCore.colorC(T,l,1.8+4*M),this.splat(t.x,t.y,30+30*M,l,.25+.6*M);break}case"warden":this.drawWarden(t,c,s,u);break}this.shadowAt(t.x,t.y,h,p),g&&this.ringAt(t.x,t.y,h+8,this.col(A.blush),1.2+Math.sin(s*5)*.25)}drawWarden(t,e,n,s){const r=this.L,a=t.r,o=t.phase===1,l=t.state===1?.5+.5*Math.sin(n*28):0,c=r.wardenHull.put(t.x,0,t.y,-e*.25+n*.1,a,a,a);o?r.wardenHull.colorC(c,this.col(A.wine),1):r.wardenHull.colorC(c,this.col(A.saddle),1);const h=this.col(A.red);r.wardenHull.glow(c,(o?h.r*.3:0)+l*h.r*.6+s*.5,(o?h.g*.3:0)+l*h.g*.6+s*.5,(o?h.b*.3:0)+l*h.b*.6+s*.5);const u=o?.32+Math.sin(n*3)*.04:0,d=n*.35;for(let M=0;M<8;M++){const v=d+M/8*Zi,x=a*(.98+u),T=r.wardenPetal.put(t.x+Math.cos(v)*x,u*8,t.y+Math.sin(v)*x,-v,a,a*(1-u*.3),a);r.wardenPetal.colorC(T,this.col(A.mesa),1.2),r.wardenPetal.glow(T,s*.5+(o?.2:0),s*.5,s*.5+(o?.1:0))}const f=o?h:this.col(A.blush),m=r.wardenCrown.put(t.x,a*.92,t.y,-n*(o?1.6:.8),a,a,a);r.wardenCrown.colorC(m,f,2.2+l*2);const _=n*(o?1.8:1);for(let M=0;M<8;M++){const v=_+M/8*Zi,x=a+18,T=r.wardenNode.put(t.x+Math.cos(v)*x,a*.55+Math.sin(n*3+M)*3,t.y+Math.sin(v)*x,v,5.5,5.5,5.5);o?r.wardenNode.colorC(T,h,3.2):r.wardenNode.colorC(T,this.col(A.blush),2.4)}const g=a*(o?.34:.24)*(1+l*.25),p=r.wardenCore.put(t.x,a*.75,t.y,n,g,g,g);o?r.wardenCore.colorC(p,h,5):r.wardenCore.colorC(p,this.col(A.blush),3.4),this.splat(t.x,t.y,a*3,o?h:this.col(A.ember),.35+l*.5)}drawPlayer(t,e,n){const s=this.L,r=t.player,a=t.levels,o=t.state==="dead"&&t.deathTimer>.05,l=r.iframes>0&&Math.floor(n*18)%2===0;this.wick.visible=!o&&!l;let c=r.facing-this.lastFacing;for(;c>Math.PI;)c-=Zi;for(;c<-Math.PI;)c+=Zi;this.lastFacing=r.facing,this.bank+=(Math.max(-.6,Math.min(.6,c*8))-this.bank)*.15;const h=9+Math.sin(n*3)*1.5;this.wick.position.set(r.x,h,r.y),this.wick.rotation.set(this.bank,-r.facing,0,"YXZ"),this.wick.scale.setScalar(12);const u=Math.hypot(r.vx,r.vy),d=.7+Math.min(1,u/190)*1.2;if(r.flash>0?this.wickGlowMat.color.set(A.red).multiplyScalar(3.5):this.wickGlowMat.color.set(A.bone).multiplyScalar(1.4*d),o)return;this.shadowAt(r.x,r.y,14,h),this.splat(r.x,r.y,60,this.col(A.bone),.1),u>40&&Math.random()<.5&&e.ember(r.x-Math.cos(r.facing)*12,r.y-Math.sin(r.facing)*12,A.tan);const f=a.siphon>0&&a.bulwark>0;if(this.field.visible=f&&r.fieldOn,this.field.visible){const m=r.fieldR;this.field.position.set(r.x,0,r.y),this.field.scale.set(m,m*.42,m),this.fieldMat.uniforms.uPulse.value=e.fieldPulse,this.ringAt(r.x,r.y,m,this.col(A.bone),.75+e.fieldPulse*1.5),this.ringAt(r.x,r.y,m-12,this.col(A.tan),.6+e.fieldPulse,!0)}else f&&r.hold&&this.ringAt(r.x,r.y,26+r.reserve*.1,this.col(A.tan),1.4,!0);if(a.orbit>0){const m=r.fieldOn&&f,_=m?r.fieldR+10:64,g=a.orbit+1,p=this.col(A.tan);for(let M=0;M<g;M++){const v=r.orbitAngle+M/g*Zi,x=r.x+Math.cos(v)*_,T=r.y+Math.sin(v)*_,w=s.blade.put(x,14,T,-(v+Math.PI/2),11,11,11);s.blade.colorC(w,p,m?1.9:1.4),this.splat(x,T,22,p,.25)}}}drawAttract(t){this.wick.visible=!0,this.field.visible=!1,this.wick.position.set(0,26+Math.sin(t*1.4)*4,0),this.wick.rotation.set(Math.sin(t*.7)*.15,t*.25,0,"YXZ"),this.wick.scale.setScalar(26),this.wickGlowMat.color.set(A.bone).multiplyScalar(2.2),this.shadowAt(0,0,30,26),this.splat(0,0,160,this.col(A.bone),.18);const e=["swarm","spitter","rammer","cleaver","aegis","caster","swarm","rammer"],n=this.fakeEnemy;for(let s=0;s<e.length;s++){const r=t*.12+s/e.length*Zi,a=260+s%2*70;n.kind=e[s],n.x=Math.cos(r)*a,n.y=Math.sin(r)*a,n.r=Ti[n.kind].r*1.6,n.seed=s*1.3,n.shield=t*1.4+s,n.ang=r+Math.PI,n.elite=s===3,this.drawEnemy(n,0,0,t,this.dummyFx)}return 0}drawFx(t,e,n){const s=this.L,r=e.reducedFlash?.55:1;for(const a of t.rings){const o=Math.max(0,a.life/a.max);this.ringAt(a.x,a.y,a.r,this.col(a.color),o*2.2*r,!1,1.2)}for(const a of t.shocks){const o=Math.max(0,a.life/a.max);this.ringAt(a.x,a.y,a.r,[1,1,1],o*1.6*r,!1,1.4)}for(const a of t.beams){const o=Math.max(0,a.life/a.max),l=this.col(a.color),c=a.pts;for(let h=0;h+3<c.length;h+=2){const u=c[h],d=c[h+1],f=c[h+2],m=c[h+3];if(!a.jagged)this.lineAt(s.beams,u,d,f,m,a.w*3.2,l,3.2*o,16),this.lineAt(s.beams,u,d,f,m,a.w*1.1,[1,1,1],4*o,16.5);else{const _=f-u,g=m-d,p=Math.hypot(_,g)||1,M=-g/p,v=_/p;let x=u,T=d;const w=5;for(let R=1;R<=w;R++){const D=R/w,S=R===w?0:(Math.random()-.5)*Math.min(26,p*.25),y=u+_*D+M*S,P=d+g*D+v*S;this.lineAt(s.beams,x,T,y,P,a.w*3.4,l,3*o,18),this.lineAt(s.beams,x,T,y,P,a.w*1.1,[1,1,1],2.5*o,18.5),x=y,T=P}}}}for(const a of t.particles){if(!a.alive)continue;const o=Math.max(0,a.life/a.max),l=this.col(a.color);if(a.kind===1){const c=a.size*1.3,h=s.debris.putEuler(a.x,a.z+c*.5,a.y,a.rx,a.ry,0,c,c,c);s.debris.color(h,.12+l.r*.3,.06+l.g*.3,.06+l.b*.3),s.debris.glowC(h,l,o*o*2.2)}else{const c=a.size*.55*(.4+.6*o),h=s.sparks.put(a.x,a.z+1,a.y,0,c,c,c);s.sparks.colorC(h,l,1+3*o)}}}drawLights(t,e,n,s){const r=this.preset.lights;let a=s;const o=(l,c,h,u,d,f)=>{if(a>=r)return;const m=this.lights[a++];m.position.set(l,c,h),m.color.copy(u),m.intensity=d,m.distance=f};if(t){const l=t.player;t.state==="dead"&&t.deathTimer>.05||o(l.x,90,l.y,this.col(A.bone),3600,480)}else o(0,140,0,this.col(A.bone),6e3,900);for(let l=e.flares.length-1;l>=0&&a<r;l--){const c=e.flares[l],h=Math.pow(Math.max(0,c.life/c.max),1.5);o(c.x,c.h,c.y,this.col(c.color),c.power*16e3*h,c.range)}if(t&&a<r){for(const l of t.enemies.list)if(l.alive&&l.kind==="warden"){const c=l.state===1?.6+.4*Math.sin(n*28):.25;if(o(l.x,90,l.y,this.col(l.phase?A.red:A.blush),2e4*c,700),a>=r)break}}return a}}function Zd(i,t=Uu()){const e=i.player;let n=0,s=0,r=0;for(const c of i.enemies.list){if(!c.alive)continue;const h=e.x-c.x,u=e.y-c.y,d=h*h+u*u;if(d<260*260){const f=Math.sqrt(d)||1,m=(c.kind==="warden"?3:1)/(f+20);n+=h/f*m*100,s+=u/f*m*100,f<140&&r++}}for(const c of i.bullets.list){if(!c.alive||c.friendly)continue;const h=e.x-c.x,u=e.y-c.y,d=h*h+u*u;if(d<120*120){const f=Math.sqrt(d)||1,m=Math.hypot(c.vx,c.vy)||1,_=h*-c.vy+u*c.vx>0?1:-1;n+=-c.vy/m*_*(60/f),s+=c.vx/m*_*(60/f)}}for(const c of i.hazards.list){const h=Math.hypot(e.x-c.x,e.y-c.y);c.kind==="pool"&&h<c.r+60&&(n+=(e.x-c.x)/(h||1)*2,s+=(e.y-c.y)/(h||1)*2)}if(r===0){let c=1e9;for(const h of i.pickups.list){const u=Math.hypot(h.x-e.x,h.y-e.y);u<c&&u<400&&(c=u,n+=(h.x-e.x)/u*.6,s+=(h.y-e.y)/u*.6)}}const a=i.arena==="foundry"?1300:1200,o=Math.hypot(e.x,e.y);o>a-300&&(n-=e.x/o*1.5,s-=e.y/o*1.5);const l=Math.hypot(n,s);return t.mx=l>.02?n/l:0,t.my=l>.02?s/l:0,t.hasAim=!1,t.release=i.levels.detonation>0&&e.reserve>70&&r>=4,t.toggleHold=!1,t}const Jd="void-survivor:v1";function EM(i=!1){return{volume:.6,muted:!1,shake:!i,reducedFlash:i,outline:!0,aim:"auto",numbers:!0,quality:"auto"}}function Qd(i=!1){return{v:1,shards:0,owned:{},best:{time:0,kills:0,wave:0,score:0,level:0},stats:{runs:0,wins:0,kills:0,deaths:0,bosses:0,playtime:0},settings:EM(i),arena:"hollow"}}function Qe(i,t,e=0,n=1e9){return typeof i=="number"&&Number.isFinite(i)?Math.min(n,Math.max(e,i)):t}function Ls(i,t){return typeof i=="boolean"?i:t}function TM(i,t=!1){const e=Qd(t);if(!i)return e;let n;try{n=JSON.parse(i)}catch{return e}if(!n||typeof n!="object")return e;const s=n;if(s.v!==1)return e;const r=s.best&&typeof s.best=="object"?s.best:{},a=s.stats&&typeof s.stats=="object"?s.stats:{},o=s.settings&&typeof s.settings=="object"?s.settings:{},l=s.owned&&typeof s.owned=="object"?s.owned:{},c={};for(const d of Object.keys(l)){const f=l[d];typeof f=="number"&&Number.isFinite(f)&&f>0&&f<10&&(c[d]=Math.floor(f))}const h=o.quality==="low"||o.quality==="medium"||o.quality==="high"||o.quality==="auto"?o.quality:e.settings.quality,u=o.aim==="mouse"||o.aim==="move"||o.aim==="auto"?o.aim:e.settings.aim;return{v:1,shards:Math.floor(Qe(s.shards,0)),owned:c,best:{time:Qe(r.time,0),kills:Qe(r.kills,0),wave:Qe(r.wave,0),score:Qe(r.score,0),level:Qe(r.level,0)},stats:{runs:Qe(a.runs,0),wins:Qe(a.wins,0),kills:Qe(a.kills,0),deaths:Qe(a.deaths,0),bosses:Qe(a.bosses,0),playtime:Qe(a.playtime,0)},settings:{volume:Qe(o.volume,e.settings.volume,0,1),muted:Ls(o.muted,e.settings.muted),shake:Ls(o.shake,e.settings.shake),reducedFlash:Ls(o.reducedFlash,e.settings.reducedFlash),outline:Ls(o.outline,e.settings.outline),aim:u,numbers:Ls(o.numbers,e.settings.numbers),quality:h},arena:s.arena==="foundry"?"foundry":"hollow"}}function wM(i=!1){try{return TM(localStorage.getItem(Jd),i)}catch{return Qd(i)}}function AM(i){try{localStorage.setItem(Jd,JSON.stringify(i))}catch{}}function du(i){const t=Math.min(2,window.devicePixelRatio||1),e=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight);(i.width!==Math.floor(e*t)||i.height!==Math.floor(n*t))&&(i.width=Math.floor(e*t),i.height=Math.floor(n*t));const s=i.getContext("2d");if(!s)return;s.setTransform(t,0,0,t,0,0),s.clearRect(0,0,e,n);const r=e<760,a=Math.min(e,n);nd(s,r?0:e*.45,0,r?e:e*.55,n*.6,{seed:31,count:r?40:70,color:A.ash,max:1.5,alpha:.4});const o=a*(r?.08:.085),l=r?e-o-22:e*.82,c=r?o+26:n*.2;rm(s,l,c,o,{face:A.bone,ink:A.wine,rim:A.ember,phase:.12,shadow:A.night,glow:.12}),r||Ul(s,[[l-o*4.2,c+o*.4],[l-o*3.1,c-o*.5],[l-o*2,c+o*.1],[l-o*1.4,c+o*1.6]],{color:A.quiet,node:A.ash,alpha:.85,dash:[2,5],width:1,nodeR:2.2});const h=n;zc(s,-20,e+20,h-n*.07,{seed:5,height:n*.15,fill:A.mesa,strata:A.ember,bottom:h,plateaus:r?2:3,strataAlpha:.3});const u=h-n*.035;zc(s,-20,e+20,u,{seed:12,height:n*.06,fill:A.umber,strata:A.wine,bottom:h,plateaus:r?2:4,strataAlpha:.4}),s.fillStyle=A.ink,s.fillRect(0,h-n*.022,e,n*.022);const d=r?e*.78:e*.88;am(s,d,h-n*.022,a*.05,{fill:A.ink,slit:A.red,telescopeAngle:-.8});const f=a*.07;La(s,r?e*.14:e*.56,h-n*.02,f,{fill:A.ink,seed:2}),La(s,r?e*.32:e*.66,h-n*.02,f*.62,{fill:A.ink,seed:4,arms:[.5]}),r||La(s,e*.96,h-n*.02,f*.8,{fill:A.ink,seed:9}),td(s,0,0,e,n,{seed:3,density:.35,colors:[A.tan,A.ember],alpha:.06})}const fu=["menu","vault","settings","howto","pause","levelup","summary"];function Ht(i){const t=document.getElementById(i);if(!t)throw new Error(`Missing element #${i}`);return t}function jt(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Ns(i){return Qu(i)}function pu(i){return rt(`upgrades.${i}.name`)}function CM(i,t){const e=i.desc(t);return rt(`upgrades.${i.id}.${e.form??"desc"}`,e.vars)}const RM=["hollow","foundry"],PM=["I","II","III"];class LM{constructor(t,e){$(this,"current",null);$(this,"h");$(this,"getSave");$(this,"opener",null);$(this,"settingsReturn","menu");$(this,"lastChoice",null);$(this,"lastSummary",null);$(this,"qualityLevel",null);this.h=t,this.getSave=e,ca(()=>this.relocalize());const n=(a,o)=>{Ht(a).addEventListener("click",()=>{this.h.click(),o()})};n("btnStart",()=>t.start()),n("btnVault",()=>this.open("vault")),n("btnSettings",()=>{this.settingsReturn="menu",this.open("settings")}),n("btnHow",()=>this.open("howto")),n("vaultBack",()=>this.open("menu")),n("howBack",()=>this.open("menu")),n("settingsBack",()=>this.open(this.settingsReturn)),n("pResume",()=>t.resume()),n("pRestart",()=>t.restart()),n("pSettings",()=>{this.settingsReturn="pause",this.open("settings")}),n("pQuit",()=>t.quit()),n("btnReroll",()=>t.reroll()),n("sumAgain",()=>t.restart()),n("sumVault",()=>{this.settingsReturn="menu",this.open("vault")}),n("sumMenu",()=>t.quit());const s=()=>this.getSave().settings;Ht("setVolume").addEventListener("input",a=>{s().volume=Number(a.target.value)/100,t.settingsChanged()});const r=(a,o)=>{Ht(a).addEventListener("change",l=>{s()[o]=l.target.checked,t.settingsChanged()})};r("setMuted","muted"),r("setShake","shake"),r("setFlash","reducedFlash"),r("setOutline","outline"),r("setNumbers","numbers"),Ht("setAim").addEventListener("change",a=>{s().aim=a.target.value,t.settingsChanged()}),Ht("setQuality").addEventListener("change",a=>{s().quality=a.target.value,t.settingsChanged()}),window.addEventListener("resize",()=>{this.current==="menu"&&du(Ht("menuSky"))}),document.addEventListener("keydown",a=>{if(a.key!=="Tab"||!this.current||this.current==="menu")return;const o=Ht(this.current),l=Array.from(o.querySelectorAll("button, input, select, [tabindex]")).filter(d=>!d.hasAttribute("disabled")&&d.offsetParent!==null);if(l.length===0)return;const c=l[0],h=l[l.length-1],u=document.activeElement;a.shiftKey&&(u===c||!o.contains(u))?(a.preventDefault(),h.focus()):!a.shiftKey&&(u===h||!o.contains(u))&&(a.preventDefault(),c.focus())})}open(t){this.current===null&&(this.opener=document.activeElement);for(const s of fu)Ht(s).classList.toggle("hidden",s!==t);this.current=t,t==="menu"&&(this.renderMenu(),du(Ht("menuSky"))),t==="vault"&&this.renderVault(),t==="settings"&&this.syncSettings();const n=Ht(t).querySelector(".btn-primary, .mod, .btn, input, select");window.setTimeout(()=>n?.focus(),0)}close(){for(const t of fu)Ht(t).classList.add("hidden");this.current=null,this.opener&&document.contains(this.opener)&&this.opener.blur(),document.activeElement?.blur?.()}mountI18n(){ju(Ht("howWin"),"howto.win",{minutes:Au/60}),Ra(Ht("menuLang"),{placement:"up",align:"start"}),Ra(Ht("settingsLang"),{placement:"down"}),Ra(Ht("pauseLang"),{placement:"up",align:"start"})}announce(t){Ht("live").textContent=t}setQualityNote(t){this.qualityLevel=t,Ht("qualityNote").textContent=t?rt("settings.autoUsing",{level:rt(`quality.${t}`)}):""}relocalize(){this.setQualityNote(this.qualityLevel),this.current==="menu"?this.renderMenu():this.current==="vault"?this.renderVault():this.current==="levelup"&&this.lastChoice?this.renderChoice(this.lastChoice,!1):this.current==="summary"&&this.lastSummary&&this.renderSummary(this.lastSummary.sum,this.lastSummary.bests,this.lastSummary.arena)}renderMenu(){const t=this.getSave();Ht("menuShards").textContent=Re(t.shards),Ht("menuShardsLabel").textContent=rt("menu.shardsInLocker",{count:t.shards});const e=t.best,n=t.stats.runs;Ht("menuBest").textContent=e.time>0?`${rt("menu.bestRun",{time:Ns(e.time),count:e.kills,wave:e.wave})} ${rt("menu.runsLogged",{count:n})}`:rt("menu.noRuns");const s=Ht("arenaPick");s.querySelectorAll("label").forEach(r=>r.remove());for(const r of RM){const a={id:r,name:rt(`arenas.${r}`)},o=Hu(t.owned,a.id),l=jt("label","chip"),c=jt("input");c.type="radio",c.name="arena",c.value=a.id,c.checked=t.arena===a.id&&o,c.disabled=!o,c.addEventListener("change",()=>this.h.arena(a.id));const h=jt("span",void 0,a.name);o||h.append(jt("small",void 0,rt("menu.arenaLocked"))),l.append(c,h),s.append(l)}}renderVault(){const t=rt,e=this.getSave();Ht("vaultShards").textContent=Re(e.shards),Ht("vaultShardsLabel").textContent=t("vault.shards",{count:e.shards});const n=Ht("vaultList");n.textContent="";for(const s of Bu){const r=hn(e.owned,s.id),a=Pl(e.owned,s),o=jt("li","locker-row"+(r>0?" owned":"")),l=jt("div","locker-text");l.append(jt("h3",void 0,t(`vault.items.${s.id}.name`)),jt("p",void 0,t(`vault.items.${s.id}.desc`,s.vars)));const c=jt("span","ticks");c.setAttribute("role","img"),c.setAttribute("aria-label",t("vault.tiersOwned",{owned:r,total:s.cost.length}));for(let u=0;u<s.cost.length;u++)c.append(jt("i",u<r?"on":void 0));const h=jt("button","btn btn-buy");h.type="button",a===null?(h.textContent=s.cost.length>1?t("vault.maxed"):t("vault.owned"),h.disabled=!0):(h.textContent=t("vault.buy",{count:a}),h.disabled=!zu(e.owned,e.shards,s),h.disabled&&(h.title=t("vault.needMore",{count:a-e.shards})),h.addEventListener("click",()=>{this.h.click(),this.h.buy(s.id)})),o.append(l,c,h),n.append(o)}}syncSettings(){const t=this.getSave().settings;Ht("setVolume").value=String(Math.round(t.volume*100)),Ht("setMuted").checked=t.muted,Ht("setShake").checked=t.shake,Ht("setFlash").checked=t.reducedFlash,Ht("setOutline").checked=t.outline,Ht("setNumbers").checked=t.numbers,Ht("setAim").value=t.aim,Ht("setQuality").value=t.quality}renderChoice(t,e=!0){const n=t.choice;if(!n)return;this.lastChoice=t,Ca(Ht("luTitle")),Ht("luTitle").textContent=n.chest?rt("levelup.chestTitle"):rt("levelup.title",{level:t.player.level}),Ht("luSub").textContent=n.chest?rt("levelup.chestSub"):rt("levelup.sub");const s=Ht("cards");s.textContent="",n.ids.forEach((a,o)=>s.append(this.module(Xs[a],t.levels,o)));const r=Ht("btnReroll");Ca(r),r.textContent=t.rerolls>0?rt("levelup.reroll",{count:t.rerolls}):rt("levelup.noRerolls"),r.disabled=t.rerolls<=0,e&&this.announce(rt("levelup.announce",{title:n.chest?rt("levelup.chestTitle"):rt("levelup.announceLevel")}))}module(t,e,n){const s=e[t.id],r=t.kind==="filler",a=jt("button",`mod mod-${t.kind}`);a.type="button",a.style.setProperty("--accent",t.color);const o=Math.min(t.maxLevel,s+1),l=CM(t,o),c=pu(t.id),h=r?rt("card.stateSingle"):s===0?rt("card.stateNew",{max:t.maxLevel}):rt("card.stateLevel",{level:o,max:t.maxLevel});a.setAttribute("aria-label",rt("card.aria",{name:c,state:h,desc:l,key:n+1}));const u=jt("span","mod-slot",PM[n]??String(n+1));u.setAttribute("aria-hidden","true");const d=jt("span","mod-key",String(n+1));d.setAttribute("aria-hidden","true");const f=jt("span","mod-seal",t.icon);if(f.setAttribute("aria-hidden","true"),a.append(u,d,f,jt("span","mod-kind",rt(`cardKind.${t.kind}`)),jt("span","mod-name",c)),!r){const _=jt("span","ticks");for(let g=0;g<t.maxLevel;g++)_.append(jt("i",g<s?"on":g===s?"new":void 0));a.append(_,jt("span","mod-level",s===0?rt("card.newModule"):rt("card.upgradeTo",{level:o})))}a.append(jt("span","mod-desc",l));const m=Uf(t.id,e);return m&&a.append(jt("span","mod-tape",rt("card.completes",{synergy:rt(`synergies.${m}`)}))),a.addEventListener("click",()=>{this.h.click(),this.h.pick(n)}),a}renderSummary(t,e,n){this.lastSummary={sum:t,bests:e,arena:n};const s=rt(`arenas.${n}`);Ca(Ht("sumTitle")),Ht("sumTitle").textContent=t.won?rt("summary.titleWon"):rt("summary.titleLost"),Ht("sumLine").textContent=t.won?rt("summary.lineWon",{arena:s,time:Ns(t.time),count:t.kills}):rt("summary.lineLost",{arena:s,time:Ns(t.time),wave:t.wave});const r=Ht("sumRating");r.textContent=t.rating,r.setAttribute("aria-label",rt("summary.ratingAria",{rating:t.rating})),r.dataset.rating=t.rating;const a=Ht("sumGrid");a.textContent="";const o=new Set(e),l=[[rt("summary.time"),Ns(t.time),"time"],[rt("summary.wave"),Re(t.wave),"wave"],[rt("summary.kills"),Re(t.kills),"kills"],[rt("summary.damage"),Re(t.damage)],[rt("summary.level"),Re(t.level)],[rt("summary.wardens"),Re(t.bosses)],[rt("summary.bestChain"),`×${Re(t.maxChain)}`],[rt("summary.detonations"),Re(t.detonations)],[rt("common:score"),Re(t.score),"score"]];for(const[p,M,v]of l){const x=jt("div"),T=jt("dd",void 0,M);v&&o.has(v)&&T.append(jt("span","best-tag",rt("summary.newBest"))),x.append(jt("dt",void 0,p),T),a.append(x)}const c=Ht("sumKills");c.textContent="";const h=Object.keys(t.killsBy).sort((p,M)=>t.killsBy[M]-t.killsBy[p]);h.length===0&&c.append(jt("li","empty",rt("summary.noKills")));const u=h.length?t.killsBy[h[0]]:1;for(const p of h){const M=Ti[p],v=jt("li"),x=jt("i");x.style.setProperty("--w",String(Math.max(.04,t.killsBy[p]/u))),x.style.setProperty("--c",M?.color??"var(--mw-bone)"),x.setAttribute("aria-hidden","true"),v.append(jt("span",void 0,M?rt(`enemies.${p}`):p),x,jt("span","num",Re(t.killsBy[p]))),c.append(v)}const d=Ht("sumPicks");d.textContent="",t.picks.length===0&&d.append(jt("li","empty",rt("summary.noPicks")));let f=0;for(;f<t.picks.length;){const p=t.picks[f];let M=1;for(;t.picks[f+M]===p;)M++;const v=jt("li",void 0,pu(p)+(M>1?` ×${Re(M)}`:""));v.style.setProperty("--c",Xs[p].color),d.append(v),f+=M}const m=Ht("sumShards");m.textContent="";const _=[[rt("summary.shardsCollected"),t.shardsCollected],[rt("summary.shardsTime"),t.shardsTime],[rt("summary.shardsKills"),t.shardsKills],[rt("summary.shardsWardens"),t.shardsBosses],[rt("summary.shardsWin"),t.shardsWin]];for(const[p,M]of _){const v=jt("li");v.append(jt("span",void 0,p),jt("span","num",`+${Re(M)}`)),m.append(v)}const g=jt("li","total");g.append(jt("span",void 0,rt("summary.total")),jt("span","num",Re(t.shardsTotal))),m.append(g)}}const DM=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,le=wM(DM),mu=document.getElementById("view"),Pi=document.getElementById("hud"),gu=document.getElementById("fatal"),nc=document.getElementById("notice"),IM=document.getElementById("noticeText");document.getElementById("noticeClose")?.addEventListener("click",()=>nc.classList.add("hidden"));function vu(i){ua(IM,i),nc.classList.remove("hidden")}function tf(i){ua(gu,i),gu.classList.remove("hidden")}function UM(){try{const t=document.createElement("canvas").getContext("webgl2");if(!t)return"low";const e=nm(t);return t.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return"low"}}let Fs=UM(),_u=!1;const xa=()=>em[im(le.settings.quality,Fs)],bi=new tm;bi.budget=xa().particles;let Fe;function NM(){try{const i=new bM(mu,Pi,xa());i.onContext=t=>{t?(rr(),vu("notices.contextLost")):(nc.classList.add("hidden"),ee.announce(rt("announce.viewRestored")))},Fe=i}catch(i){console.warn("WebGL renderer unavailable, using Canvas 2D.",i),mu.classList.add("hidden");try{Fe=new cm(Pi),vu("notices.no3d")}catch(t){throw tf("errors.noCanvas"),t}}document.body.dataset.renderer=Fe.kind}const Ue=new _f;Ue.volume=le.settings.volume;Ue.muted=le.settings.muted;let me="menu",Ae=null,$r=0,jr=0,Qs=performance.now(),ef=0,ya=!1,xu=!1,nf=null,sf=0,_o=0,Or=0,ks=0,yu=0,xo=0;const Se=Uu(),Ma=new Set;let bl=-1,rf=-1,af=!1,Mu=1,Su=0;const pe={active:!1,bx:0,by:0,kx:0,ky:0,id:-1,x:0,y:0},Gs=()=>AM(le);function ic(){Ue.setVolume(le.settings.volume),Ue.setMuted(le.settings.muted)}let bu=null;function sc(){const i=xa();bi.budget=i.particles,bu!==i.level&&(bu=i.level,Fe.setQuality(i)),ee.setQualityNote(le.settings.quality==="auto"?i.level:null)}function FM(){const i=/seed=(\d+)/.exec(location.hash);return i?Number(i[1])>>>0:(Date.now()^Math.floor(performance.now()*1e3))>>>0||1}function sa(){Ue.init(),Ue.startMusic(),Ue.setDuck(!1),Ae=Nu(FM(),Vu(le.owned,le.arena)),bi.reset(),Fe.resetRun(Ae),$r=0,jr=0,ks=0,ef=performance.now(),Se.release=!1,Se.toggleHold=!1,me="playing",ee.close(),ee.announce(rt("announce.runStarted")),Sa(!0)}function kM(){Ae=null,ya=!1,me="menu",Ue.stopMusic(),Sa(!1),ee.open("menu")}function rr(){me==="playing"&&(me="paused",Ue.setDuck(!0),ee.open("pause"))}function of(){me==="paused"&&(me="playing",Ue.setDuck(!1),ee.close(),Qs=performance.now())}function OM(){if(!Ae)return;const i=_p(Ae);nf=i;const t=[],e=le.best;i.time>e.time&&(e.time=i.time,t.push("time")),i.kills>e.kills&&(e.kills=i.kills,t.push("kills")),i.wave>e.wave&&(e.wave=i.wave,t.push("wave")),i.score>e.score&&(e.score=i.score,t.push("score")),e.level=Math.max(e.level,i.level),le.shards+=i.shardsTotal,le.stats.runs++,le.stats.kills+=i.kills,le.stats.bosses+=i.bosses,le.stats.playtime+=Math.round((performance.now()-ef)/1e3),i.won?le.stats.wins++:le.stats.deaths++,Gs(),me="summary",Ue.setDuck(!0),Sa(!1),ee.renderSummary(i,t,Ae.arena==="foundry"?"foundry":"hollow"),ee.open("summary"),ee.announce(rt("announce.runEnd",{outcome:i.won?rt("announce.victory"):rt("announce.runOver"),rating:i.rating,count:i.kills,time:Ns(i.time)}))}function Sa(i){const t=document.getElementById("touch");if(!t)return;const e=window.matchMedia?.("(pointer: coarse)").matches??!1;t.classList.toggle("hidden",!(i&&e))}const ee=new LM({start:sa,resume:of,restart:()=>{sa()},quit:kM,pick:i=>lf(i),reroll:()=>{Ae&&Ou(Ae)&&ee.renderChoice(Ae)},buy:i=>{const t=xp(le.owned,le.shards,i);t&&(le.owned=t.owned,le.shards=t.shards,Gs(),ee.renderVault(),ee.announce(rt("announce.purchased")))},arena:i=>{le.arena=i,Gs()},settingsChanged:()=>{ic(),sc(),Gs()},click:()=>Ue.click()},()=>le);function lf(i){if(!(!Ae||me!=="levelup")&&Rl(Ae,i)){if(Ae.state==="levelup"){ee.renderChoice(Ae);return}me="playing",Ue.setDuck(!1),ee.close(),Qs=performance.now()}}function BM(i){return i instanceof HTMLInputElement&&i.type==="text"}window.addEventListener("keydown",i=>{if(BM(i.target))return;const t=i.key.toLowerCase();if(Ue.init(),t==="m"){le.settings.muted=!le.settings.muted,ic(),Gs(),ee.current==="settings"&&ee.syncSettings();return}if(me==="levelup"){t==="1"||t==="2"||t==="3"?lf(Number(t)-1):t==="4"&&Ae&&Ou(Ae)&&ee.renderChoice(Ae);return}if(t==="escape"||t==="p"){me==="playing"?rr():me==="paused"?of():ee.current==="settings"?ee.open(ee.settingsReturn):(ee.current==="vault"||ee.current==="howto")&&ee.open("menu"),i.preventDefault();return}if(t==="r"&&(me==="paused"||me==="summary")){sa();return}if(me==="menu"&&t==="enter"&&ee.current==="menu"&&document.activeElement===document.body){sa();return}me==="playing"&&(t==="e"||t===" "?(Se.release=!0,i.preventDefault()):t==="q"&&(Se.toggleHold=!0)),["arrowup","arrowdown","arrowleft","arrowright"," "].includes(t)&&me==="playing"&&i.preventDefault(),Ma.add(t)});window.addEventListener("keyup",i=>Ma.delete(i.key.toLowerCase()));window.addEventListener("blur",()=>{Ma.clear(),rr()});document.addEventListener("visibilitychange",()=>{document.hidden&&rr()});window.addEventListener("resize",()=>Fe?.resize());window.addEventListener("orientationchange",()=>Fe?.resize());Pi.addEventListener("pointermove",i=>{if(bl=i.clientX,rf=i.clientY,i.pointerType==="mouse"&&(af=!0),pe.active&&i.pointerId===pe.id){const t=Fe.dpr,e=i.clientX*t-pe.bx,n=i.clientY*t-pe.by,s=Math.hypot(e,n),r=56*t,a=s>r?r/s:1;pe.kx=pe.bx+e*a,pe.ky=pe.by+n*a,pe.x=e*a/r,pe.y=n*a/r}});Pi.addEventListener("pointerdown",i=>{if(Ue.init(),i.pointerType==="touch"&&me==="playing"&&!pe.active&&i.clientX<window.innerWidth*.62){pe.active=!0,pe.id=i.pointerId,pe.bx=pe.kx=i.clientX*Fe.dpr,pe.by=pe.ky=i.clientY*Fe.dpr,pe.x=pe.y=0,Pi.setPointerCapture(i.pointerId),Sa(!0);const t=document.getElementById("touch");t&&t.classList.remove("hidden")}});const cf=i=>{pe.active&&i.pointerId===pe.id&&(pe.active=!1,pe.x=pe.y=0)};Pi.addEventListener("pointerup",cf);Pi.addEventListener("pointercancel",cf);const rc=(i,t)=>document.getElementById(i)?.addEventListener("pointerdown",e=>{e.preventDefault(),Ue.init(),t()});rc("tRelease",()=>{Se.release=!0});rc("tHold",()=>{Se.toggleHold=!0});rc("tPause",rr);function zM(i){const t=Ma;let e=(t.has("d")||t.has("arrowright")?1:0)-(t.has("a")||t.has("arrowleft")?1:0),n=(t.has("s")||t.has("arrowdown")?1:0)-(t.has("w")||t.has("arrowup")?1:0);pe.active&&(e+=pe.x,n+=pe.y),Se.mx=e,Se.my=n;const s=Math.hypot(e,n);if(s>.2&&(Mu=e/s,Su=n/s),Se.hasAim=!1,le.settings.aim==="mouse"&&af&&bl>=0){const r=Fe.screenToWorld(bl,rf);r&&(Se.aimX=r.x,Se.aimY=r.y,Se.hasAim=!0)}else le.settings.aim==="move"&&(Se.aimX=i.player.x+Mu*240,Se.aimY=i.player.y+Su*240,Se.hasAim=!0)}function hf(i){if(!xu){requestAnimationFrame(hf);try{const t=Math.min(.25,Math.max(0,(i-Qs)/1e3));let e=Math.min(.05,t);Qs=i,bi.slow>0&&(e*=.4);const n=Ae;if(n&&(me==="playing"||me==="ending")){$r+=e;let s=0;for(;$r>=Kr&&s<5;){if($r-=Kr,s++,ya?(Zd(n,Se),n.player.hp=n.player.maxHp,n.state==="levelup"&&Rl(n,0)):me==="playing"?zM(n):Se.mx=Se.my=0,bo(n,Se),Se.release=!1,Se.toggleHold=!1,n.events.length){bi.handle(n,le.settings),Ue.handle(n);for(const r of n.events)r.t==="bossWarn"?ee.announce(rt("announce.bossWarn")):r.t==="wave"&&(r.a??1)>1&&ee.announce(rt("hud.wave",{wave:r.a??1}));n.events.length=0}if(n.state!=="playing")break}n.state==="levelup"&&me==="playing"?(me="levelup",Ue.setDuck(!0),ee.renderChoice(n),ee.open("levelup")):(n.state==="dead"||n.state==="won")&&me==="playing"&&(me="ending",jr=n.state==="dead"?1.1:1.8),me==="ending"&&(n.state==="dead"&&bo(n,Se),jr-=e,jr<=0&&OM())}bi.update(e),Fe.draw(Ae,bi,le.settings,i/1e3,pe.active?pe:null),HM(t)}catch(t){xu=!0,tf("errors.crashed"),console.error(t)}}}function HM(i){_o++,Or+=i,Or>=1&&(sf=Math.round(_o/Or),_o=0,Or=0),me==="playing"&&!ya&&le.settings.quality==="auto"&&!_u&&Fe.kind==="3d"&&(ks+=i,ks>3&&ks<9?(xo++,i>1/45&&yu++):ks>=9&&xo>30&&(_u=!0,yu/xo>.5&&Fs!=="low"&&(Fs=sm(Fs),sc(),ee.announce(rt("announce.qualityLowered",{level:rt(`quality.${Fs}`)})))))}async function VM(){if(await jp({ns:Ju,files:Object.assign({"../../../i18n/locales/void-survivor/ar.json":()=>oe(()=>import("./ar-DQvI5igs.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/de.json":()=>oe(()=>import("./de-CR7a-dbm.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/en.json":()=>oe(()=>import("./en-Bylkvrk3.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/es.json":()=>oe(()=>import("./es-a_WgwtA0.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/fr.json":()=>oe(()=>import("./fr-zX9UA9Mi.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/hi.json":()=>oe(()=>import("./hi-TOcNk4mc.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/hy.json":()=>oe(()=>import("./hy-DNWvuTCT.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/it.json":()=>oe(()=>import("./it-D0ZrD2Ho.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/ja.json":()=>oe(()=>import("./ja-D-Shen90.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/ko.json":()=>oe(()=>import("./ko-DuhtTnX8.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/pt.json":()=>oe(()=>import("./pt-D4csQej5.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/ru.json":()=>oe(()=>import("./ru-IUB7uwhE.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/tr.json":()=>oe(()=>import("./tr-DSywbcFy.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/uk.json":()=>oe(()=>import("./uk-Cy-w0hLN.js"),[],import.meta.url),"../../../i18n/locales/void-survivor/zh-CN.json":()=>oe(()=>import("./zh-CN-alS_NPpJ.js"),[],import.meta.url)})}).catch(i=>console.error("[i18n] setup failed",i)),Fp("meta.title"),kp("description","meta.description"),ee.mountI18n(),NM(),ic(),sc(),Fe.resize(),location.hash==="#demo"||location.hash==="#demo-late"){ya=!0,Ae=Nu(20260,Vu({w_homing:1,w_chain:1},"hollow"));const i=Ae,t=location.hash==="#demo-late"?960:330;for(let e=0;e<60*t&&(Zd(i,Se),i.player.hp=i.player.maxHp,i.state==="levelup"&&Rl(i,e%3),bo(i,Se),i.events.length=0,!(i.state==="dead"||i.state==="won"));e++);Fe.resetRun(i),me="playing",ee.close()}else ee.open("menu");window.__vs={get world(){return Ae},get app(){return me},get summary(){return nf},get fps(){return sf},get renderer(){return Fe.kind},get quality(){return xa().level},get gfx(){return Fe}},requestAnimationFrame(i=>{Qs=i,hf(i)})}VM();
