(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();function Wt(s,t,e){const n=s.ctx,i=n.createOscillator(),o=n.createGain(),r=[o];i.type=e.type??"sine",i.frequency.setValueAtTime(e.f0,e.t),e.f1&&e.f1!==e.f0&&i.frequency.exponentialRampToValueAtTime(e.f1,e.t+e.dur),e.detune&&(i.detune.value=e.detune);const a=e.attack??.004;o.gain.setValueAtTime(0,e.t),o.gain.linearRampToValueAtTime(e.peak,e.t+a),e.sustain?(o.gain.setValueAtTime(e.peak,e.t+Math.max(a,e.dur*.55)),o.gain.linearRampToValueAtTime(0,e.t+e.dur)):o.gain.exponentialRampToValueAtTime(1e-4,e.t+e.dur);let l=i;if(e.lp){const c=n.createBiquadFilter();c.type="lowpass",c.frequency.value=e.lp,l.connect(c),l=c,r.push(c)}if(l.connect(o).connect(t.input),e.vib){const c=n.createOscillator(),h=n.createGain();c.frequency.value=e.vib[0],h.gain.value=e.vib[1],c.connect(h).connect(i.frequency),c.start(e.t),c.stop(e.t+e.dur+.05),r.push(h,c)}t.add(i,r),i.start(e.t),i.stop(e.t+e.dur+.05)}function re(s,t,e){const n=s.ctx,i=n.createBufferSource();i.buffer=e.brown?s.brown:s.white;const o=n.createBiquadFilter();o.type=e.filter??"bandpass",o.Q.value=e.q??.8,o.frequency.setValueAtTime(e.f0,e.t),e.f1&&e.f1!==e.f0&&o.frequency.exponentialRampToValueAtTime(e.f1,e.t+e.dur);const r=n.createGain(),a=e.attack??.003;r.gain.setValueAtTime(0,e.t),r.gain.linearRampToValueAtTime(e.peak,e.t+a),r.gain.exponentialRampToValueAtTime(1e-4,e.t+e.dur),i.connect(o).connect(r).connect(t.input),t.add(i,[o,r]),i.loop=!0,i.start(e.t,Math.random()*i.buffer.duration),i.stop(e.t+e.dur+.03)}const fe=(s,t)=>s+Math.random()*(t-s),Rn=s=>Math.pow(2,fe(-s,s)/1200),El={sea:0,wind:0,rain:0,night:0,tideRate:0,indoor:0,crowd:0,underwater:!1,tension:0,skim:0};class du{core;playSfx;target={...El};cur={...El};under=0;built=!1;seaLow;seaHiss;flood;wind;rain;night;crowdA;crowdB;hull;sailHum;sailOsc;gust=.5;gustTarget=.5;gustTimer=0;murmur=0;gullTimer=8;creakTimer=14;bubbleTimer=0;clock=0;constructor(t,e){this.core=t,this.playSfx=e}setEnv(t){this.target=t}bed(t,e,n,i,o){const r=this.core.ctx,a=this.core.noiseLoop(t),l=r.createBiquadFilter();l.type=e,l.frequency.value=n,l.Q.value=i;const c=r.createGain();if(c.gain.value=0,o){const h=r.createGain();h.gain.value=1-o[1]/2;const u=r.createOscillator(),d=r.createGain();u.frequency.value=o[0],d.gain.value=o[1]/2,u.connect(d).connect(h.gain),u.start(),a.connect(l).connect(h).connect(c)}else a.connect(l).connect(c);return c.connect(this.core.ambBus),{filter:l,gain:c}}build(){const t=this.core.ctx;this.seaLow=this.bed(!0,"lowpass",500,.5,[.085,.7]),this.seaHiss=this.bed(!1,"bandpass",3200,.6,[.13,.8]),this.flood=this.bed(!0,"lowpass",190,.7,[.06,.5]),this.wind=this.bed(!1,"bandpass",500,1.1),this.rain=this.bed(!1,"highpass",2400,.4,[.31,.25]),this.night=this.bed(!0,"bandpass",150,2.2,[.04,.6]),this.crowdA=this.bed(!0,"bandpass",380,1.3),this.crowdB=this.bed(!1,"bandpass",1150,1.6),this.hull=this.bed(!1,"bandpass",1700,.8,[.9,.3]),this.sailOsc=t.createOscillator(),this.sailOsc.type="sawtooth",this.sailOsc.frequency.value=70;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=260,this.sailHum=t.createGain(),this.sailHum.gain.value=0,this.sailOsc.connect(e).connect(this.sailHum).connect(this.core.ambBus),this.sailOsc.start(),this.built=!0}update(t){const e=this.core;if(!e.ready)return;this.built||this.build();const n=e.now;this.clock+=t;const i=1-Math.exp(-t/.6),o=this.cur,r=this.target;o.sea+=(r.sea-o.sea)*i,o.wind+=(r.wind-o.wind)*i,o.rain+=(r.rain-o.rain)*i,o.night+=(r.night-o.night)*i,o.tideRate+=(r.tideRate-o.tideRate)*i,o.indoor+=(r.indoor-o.indoor)*i,o.crowd+=(r.crowd-o.crowd)*i,o.tension+=(r.tension-o.tension)*i,o.skim+=(r.skim-o.skim)*i,this.under+=((r.underwater?1:0)-this.under)*(1-Math.exp(-t/.12)),this.gustTimer-=t,this.gustTimer<=0&&(this.gustTimer=fe(1.5,5),this.gustTarget=fe(.25,1)),this.gust+=(this.gustTarget-this.gust)*(1-Math.exp(-t/1.2)),this.murmur=.7+.3*Math.sin(this.clock*1.7)*Math.sin(this.clock*.53+1.3);const a=(g,x)=>{g.setTargetAtTime(x,n,.08)},l=Math.max(0,-o.tideRate),c=Math.max(0,o.tideRate),h=1-o.night,u=1-o.indoor*.55;a(this.seaLow.gain.gain,o.sea*(.2+.22*o.wind+.1*c)*(1-.25*o.night)),a(this.seaLow.filter.frequency,320+700*o.wind+260*o.sea),a(this.seaHiss.gain.gain,o.sea*(.02+.05*o.wind+.085*l)),a(this.seaHiss.filter.frequency,2600+2600*l+800*o.wind),a(this.flood.gain.gain,o.sea*c*(.3+.2*o.wind)),a(this.flood.filter.frequency,150+140*c),a(this.wind.gain.gain,u*(.015+.2*o.wind*o.wind)*(.45+.55*this.gust)),a(this.wind.filter.frequency,280+620*o.wind*this.gust+120*this.gust),a(this.rain.gain.gain,o.rain*(.05+.13*o.rain)*(1-.4*o.indoor)),a(this.rain.filter.frequency,3200-1400*o.rain),a(this.night.gain.gain,o.night*.07*(1-.5*o.wind));const d=o.crowd*this.murmur*(1-.6*this.under);a(this.crowdA.gain.gain,d*.16),a(this.crowdB.gain.gain,d*.035),a(this.crowdA.filter.frequency,330+110*Math.sin(this.clock*2.3)),a(this.crowdB.filter.frequency,1050+320*Math.sin(this.clock*3.1+.7)),a(this.hull.gain.gain,o.skim*o.skim*.14),a(this.hull.filter.frequency,1100+1600*o.skim),a(this.sailHum.gain,o.skim*.05),a(this.sailOsc.frequency,62+52*o.skim+6*this.gust);const f=Math.exp(Math.log(18e3)+(Math.log(1100)-Math.log(18e3))*o.indoor);a(e.ambFilter.frequency,f*(1-this.under)+340*this.under),this.randomEvents(t,o,h)}randomEvents(t,e,n){const i=this.core,o=i.listener;if(this.under>.5){if(this.bubbleTimer-=t,this.bubbleTimer<=0){this.bubbleTimer=fe(.12,.7);const a=i.shot(i.ambBus,{gain:1});if(a){const l=fe(260,720);Wt(i,a,{f0:l,f1:l*fe(1.5,2.2),t:i.now+.01,dur:fe(.05,.12),peak:fe(.05,.14),attack:.008})}}return}const r=(a,l)=>{const c=Math.random()*Math.PI*2,h=fe(a,l);return{x:o.x+Math.cos(c)*h,z:o.z+Math.sin(c)*h}};this.gullTimer-=t,this.gullTimer<=0&&(this.gullTimer=fe(7,22)/Math.max(.25,n*(1-.6*e.rain)),n>.35&&e.sea>.25&&e.indoor<.5&&this.playSfx("gull",r(30,140),fe(.5,1)*e.sea)),this.creakTimer-=t,this.creakTimer<=0&&(this.creakTimer=fe(11,30)/(.6+e.wind),e.sea>.35&&e.indoor<.6&&(Math.random()<.55?this.playSfx("creak",r(12,50),.5+.5*e.wind):this.buoy(r(90,260))))}buoy(t){const e=this.core,n=e.shot(e.ambBus,{at:t,ref:40,maxDistance:1500,rolloff:.8});if(!n)return;const i=Math.random()<.5?1:2;for(let o=0;o<i;o++){const r=e.now+.02+o*fe(.9,1.5);for(const[a,l,c]of[[1,1,2.2],[2.41,.5,1.3],[3.9,.25,.7]])Wt(e,n,{f0:392*a,t:r,dur:c,peak:.07*l,attack:.003})}}}const fu=24;class pu{input;pending=0;nodes;core;counted;constructor(t,e,n,i){this.core=t,this.input=e,this.nodes=n,this.counted=i,i&&t.voices++}add(t,e=[]){this.pending++,t.onended=()=>{t.disconnect();for(const n of e)n.disconnect();--this.pending===0&&this.dispose()}}dispose(){for(const t of this.nodes)t.disconnect();this.counted&&(this.core.voices=Math.max(0,this.core.voices-1))}}class mu{ctx=null;master;sfxBus;musicBus;ambBus;ambFilter;white;brown;voices=0;listener={x:0,y:0,z:0,yaw:0};volumes={master:.8,music:.6,sfx:.8};get ready(){return this.ctx!==null}get now(){return this.ctx?this.ctx.currentTime:0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&!this.suspended&&this.ctx.resume();return}let t;try{t=new AudioContext({latencyHint:"interactive"})}catch{return}this.ctx=t;const e=t.createDynamicsCompressor();e.threshold.value=-16,e.knee.value=18,e.ratio.value=3.5,e.attack.value=.008,e.release.value=.28,e.connect(t.destination),this.master=t.createGain(),this.master.connect(e),this.sfxBus=t.createGain(),this.musicBus=t.createGain(),this.ambBus=t.createGain(),this.ambFilter=t.createBiquadFilter(),this.ambFilter.type="lowpass",this.ambFilter.frequency.value=18e3,this.ambFilter.Q.value=.4,this.sfxBus.connect(this.master),this.musicBus.connect(this.master),this.ambBus.connect(this.ambFilter).connect(this.master),this.white=this.makeNoise(2.5,!1),this.brown=this.makeNoise(4,!0),this.applyVolumes(0),t.resume()}suspended=!1;suspend(t){this.suspended=t,this.ctx&&(t&&this.ctx.state==="running"?this.ctx.suspend():!t&&this.ctx.state==="suspended"&&this.ctx.resume())}setVolumes(t,e,n){this.volumes={master:t,music:e,sfx:n},this.applyVolumes(.08)}applyVolumes(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=this.volumes,i=(o,r)=>{t<=0?o.value=r:o.setTargetAtTime(r,e,t)};i(this.master.gain,n.master*n.master),i(this.musicBus.gain,n.music*n.music),i(this.sfxBus.gain,n.sfx*n.sfx),i(this.ambBus.gain,n.sfx*n.sfx*.9)}setListener(t,e,n,i){if(this.listener={x:t,y:e,z:n,yaw:i},!this.ctx)return;const o=this.ctx.listener,r=-Math.sin(i),a=-Math.cos(i);if(o.positionX){const l=this.ctx.currentTime;o.positionX.setTargetAtTime(t,l,.03),o.positionY.setTargetAtTime(e,l,.03),o.positionZ.setTargetAtTime(n,l,.03),o.forwardX.setTargetAtTime(r,l,.03),o.forwardY.value=0,o.forwardZ.setTargetAtTime(a,l,.03),o.upX.value=0,o.upY.value=1,o.upZ.value=0}else o.setPosition(t,e,n),o.setOrientation(r,0,a,0,1,0)}shot(t,e={}){const n=this.ctx;if(!n||n.state!=="running")return null;const i=e.counted??!0;if(i&&this.voices>=fu)return null;const o=n.createGain();o.gain.value=e.gain??1;const r=[o];if(e.at){const a=n.createPanner();a.panningModel="equalpower",a.distanceModel="inverse",a.refDistance=e.ref??6,a.maxDistance=e.maxDistance??220,a.rolloffFactor=e.rolloff??1,a.positionX.value=e.at.x,a.positionY.value=this.listener.y,a.positionZ.value=e.at.z,o.connect(a).connect(t),r.push(a)}else o.connect(t);return new pu(this,o,r,i)}noiseLoop(t){const e=this.ctx.createBufferSource();return e.buffer=t?this.brown:this.white,e.loop=!0,e.start(0,Math.random()*e.buffer.duration),e}makeNoise(t,e){const n=this.ctx,i=Math.floor(n.sampleRate*t),o=n.createBuffer(1,i,n.sampleRate),r=o.getChannelData(0);let a=0;for(let c=0;c<i;c++){const h=Math.random()*2-1;e?(a=(a+.02*h)/1.02,r[c]=a*3.5):r[c]=h}const l=Math.min(2048,i>>2);for(let c=0;c<l;c++){const h=c/l;r[i-l+c]=r[i-l+c]*(1-h)+r[c]*h}return o}}const Al=[0,2,3,5,7,9,10],gu=[0,1,3,5,7,8,10],vu=[0,2,4,5,7,9,10],xu=[0,2,4,5,7,9,11],Rl={menu:{scale:Al,roots:[0,3,5,4],shape:[0,2,4,8],bar:8,level:.9,padLevel:.05,padCutoff:900,density:.16,rest:.1,ostinato:!1,bowed:.2},explore:{scale:Al,roots:[0,5,3,0,6,3],shape:[0,4,8],bar:10,level:.7,padLevel:.035,padCutoff:700,density:.1,rest:.4,ostinato:!1,bowed:.12},tense:{scale:gu,roots:[0,1,0,6],shape:[0,1,4],bar:6,level:.95,padLevel:.04,padCutoff:620,density:.12,rest:0,ostinato:!0,bowed:.55},reveal:{scale:vu,roots:[3,4,0,4],shape:[0,3,4,8],bar:7,level:1,padLevel:.055,padCutoff:1500,density:.26,rest:0,ostinato:!1,bowed:.3},ending:{scale:xu,roots:[0,3,4,0,5,3,4,0],shape:[0,2,4,7,9],bar:7,level:1,padLevel:.05,padCutoff:1300,density:.3,rest:0,ostinato:!1,bowed:.35}},rr=73.416,_u=.7;class yu{core;out=null;echo=null;mood="none";pending=null;switchAt=0;nextBar=0;barIndex=0;walk=7;tension=0;constructor(t){this.core=t}setTension(t){this.tension=t}setMood(t){t!==(this.pending??this.mood)&&(this.pending=t,this.core.ready&&this.beginSwitch())}beginSwitch(){const t=this.core.now,e=this.mood==="none"?.05:1.6;this.out&&(this.out.gain.cancelScheduledValues(t),this.out.gain.setTargetAtTime(0,t,e/3)),this.switchAt=t+e}build(){const t=this.core.ctx;this.out=t.createGain(),this.out.gain.value=0,this.out.connect(this.core.musicBus);const e=t.createDelay(1);e.delayTime.value=.43;const n=t.createGain();n.gain.value=.46;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=1900,this.echo=t.createGain(),this.echo.gain.value=.5,this.echo.connect(e),e.connect(i).connect(n).connect(e),i.connect(this.out),this.pending&&this.beginSwitch()}update(){const t=this.core;if(!t.ready||t.ctx.state!=="running")return;this.out||this.build();const e=t.now;if(this.pending!==null&&e>=this.switchAt&&(this.mood=this.pending,this.pending=null,this.barIndex=0,this.nextBar=e+.15,this.mood!=="none"&&(this.out.gain.cancelScheduledValues(e),this.out.gain.setTargetAtTime(Rl[this.mood].level,e,.9))),!(this.mood==="none"||this.pending!==null))for(this.nextBar<e-.5&&(this.nextBar=e+.1);this.nextBar<e+_u;){const n=Rl[this.mood];this.scheduleBar(n,this.nextBar),this.nextBar+=n.bar,this.barIndex++}}freq(t,e,n){const i=(e%7+7)%7,o=n+Math.floor(e/7);return rr*Math.pow(2,o+t.scale[i]/12)}voice(t){const e=this.core.shot(this.out,{counted:!1});return e&&t&&e.input.connect(this.echo),e}scheduleBar(t,e){const n=this.core,i=t.roots[this.barIndex%t.roots.length],o=t.ostinato?1:this.tension*.5,r=this.voice(!1);if(r&&(Wt(n,r,{f0:rr,t:e,dur:t.bar+2.5,peak:.1,attack:2,sustain:!0}),Wt(n,r,{f0:rr*1.5,t:e,dur:t.bar+2.5,peak:.03,attack:3,sustain:!0,detune:4})),Math.random()<t.rest)return;const a=this.voice(!0);if(a)for(const u of t.shape){const d=this.freq(t,i+u,1),f=t.bar+3;for(const g of[-6,7])Wt(n,a,{type:"triangle",f0:d,t:e+fe(0,.3),dur:f,peak:t.padLevel,attack:t.bar*.3,lp:t.padCutoff,detune:g,sustain:!0})}const l=16,c=t.bar/l,h=this.voice(!0);if(h)for(let u=0;u<l;u++){if(Math.random()>t.density)continue;this.walk+=[-2,-1,-1,1,1,2,4][Math.floor(Math.random()*7)],this.walk<3&&(this.walk+=4),this.walk>14&&(this.walk-=5),Math.random()<.4&&(this.walk=i+t.shape[Math.floor(Math.random()*t.shape.length)]+7);const d=this.freq(t,this.walk,1),f=e+u*c+fe(-.015,.015);Wt(n,h,{type:"triangle",f0:d,t:f,dur:2.4,peak:.075,attack:.006,lp:2600}),Wt(n,h,{f0:d*2,t:f,dur:.9,peak:.02,attack:.004})}if(Math.random()<t.bowed){const u=this.voice(!0);if(u){const d=o>.6&&Math.random()<.5?i+1:i+t.shape[t.shape.length-1],f=this.freq(t,d,2);Wt(n,u,{type:"sawtooth",f0:f,t:e+t.bar*.25,dur:t.bar*.7,peak:.022,attack:t.bar*.25,lp:1100,vib:[4.6,f*.004],sustain:!0})}}if(o>.35){const u=this.voice(!1);if(u)for(let f=0;f<8;f++){const g=e+f*t.bar/8,x=this.freq(t,f===7?i+1:i,0);Wt(n,u,{type:"triangle",f0:x,t:g,dur:.5,peak:.13*o*(f%2?.6:1),attack:.01,lp:420})}}}}function Cl(s,t,e,n=.09){const i=Rn(120);for(const[o,r,a]of[[2380,1,.28],[3650,.6,.2],[5120,.35,.13]])Wt(s,t,{f0:o*i,t:e,dur:a,peak:n*r,attack:.001});re(s,t,{t:e,dur:.02,peak:n*.5,filter:"highpass",f0:5e3})}function kl(s,t,e,n=.07){re(s,t,{t:e,dur:.11,peak:n,f0:2600,f1:4200,q:.9,attack:.03}),re(s,t,{t:e+.09,dur:.14,peak:n*.7,f0:3800,f1:2200,q:.9,attack:.04})}const wu={ui_open:(s,t,e)=>{Wt(s,t,{f0:520,t:e,dur:.09,peak:.04}),Wt(s,t,{f0:780,t:e+.055,dur:.14,peak:.04})},ui_close:(s,t,e)=>{Wt(s,t,{f0:700,t:e,dur:.08,peak:.035}),Wt(s,t,{f0:470,t:e+.05,dur:.13,peak:.035})},ui_click:(s,t,e)=>{Wt(s,t,{f0:940,f1:700,t:e,dur:.035,peak:.045,attack:.001}),re(s,t,{t:e,dur:.012,peak:.03,filter:"highpass",f0:3500})},ui_tab:(s,t,e)=>Wt(s,t,{type:"triangle",f0:330,f1:240,t:e,dur:.06,peak:.06,attack:.002}),ui_hover:(s,t,e)=>Wt(s,t,{f0:1400,t:e,dur:.03,peak:.014,attack:.002}),coin:(s,t,e)=>Cl(s,t,e),coins:(s,t,e)=>{for(let n=0;n<5;n++)Cl(s,t,e+n*fe(.045,.075),.07)},paper:(s,t,e)=>kl(s,t,e),stamp:(s,t,e)=>{Wt(s,t,{f0:120,f1:52,t:e,dur:.16,peak:.3,attack:.002}),re(s,t,{t:e,dur:.05,peak:.12,filter:"lowpass",f0:1400})},deny:(s,t,e)=>{Wt(s,t,{type:"triangle",f0:196,t:e,dur:.13,peak:.1,lp:900}),Wt(s,t,{type:"triangle",f0:147,t:e+.12,dur:.22,peak:.1,lp:800})},rake:(s,t,e)=>{re(s,t,{t:e,dur:.32,peak:.16,f0:800,f1:1900,q:1.4,attack:.05}),re(s,t,{t:e+.05,dur:.26,peak:.07,filter:"highpass",f0:4200,attack:.04})},cut:(s,t,e)=>{re(s,t,{t:e,dur:.08,peak:.16,filter:"highpass",f0:2600,attack:.001}),Wt(s,t,{f0:640,f1:210,t:e,dur:.07,peak:.05}),re(s,t,{t:e+.07,dur:.16,peak:.05,f0:700,q:.7,attack:.02})},splash:(s,t,e)=>{re(s,t,{t:e,dur:.5,peak:.26,filter:"lowpass",f0:2400,f1:320,attack:.008}),re(s,t,{t:e+.03,dur:.3,peak:.08,filter:"highpass",f0:3800,attack:.02});for(let n=0;n<3;n++){const i=fe(380,900);Wt(s,t,{f0:i,f1:i*1.7,t:e+fe(.1,.45),dur:.06,peak:.035})}},pickup:(s,t,e)=>{Wt(s,t,{type:"triangle",f0:660,t:e,dur:.14,peak:.07}),Wt(s,t,{type:"triangle",f0:990,t:e+.07,dur:.22,peak:.07})},door:(s,t,e)=>{Wt(s,t,{type:"sawtooth",f0:310*Rn(100),f1:215,t:e,dur:.28,peak:.035,attack:.05,lp:1200,vib:[23,14],sustain:!0}),Wt(s,t,{f0:140,f1:85,t:e+.3,dur:.14,peak:.22,attack:.002}),re(s,t,{t:e+.3,dur:.05,peak:.08,filter:"lowpass",f0:900})},lever:(s,t,e)=>{for(let n=0;n<3;n++)re(s,t,{t:e+n*.07,dur:.025,peak:.1,f0:2400,q:3,attack:.001});Wt(s,t,{f0:190,f1:68,t:e+.24,dur:.3,peak:.3,attack:.002}),re(s,t,{t:e+.24,dur:.18,peak:.16,f0:420,q:2}),Wt(s,t,{f0:1270,t:e+.24,dur:.5,peak:.03})},page:(s,t,e)=>{kl(s,t,e,.08),Wt(s,t,{f0:1320,t:e+.16,dur:.9,peak:.035,attack:.01}),Wt(s,t,{f0:1980,t:e+.16,dur:.6,peak:.015,attack:.01})},mission:(s,t,e)=>{[587.3,880,1174.7].forEach((n,i)=>{Wt(s,t,{type:"triangle",f0:n,t:e+i*.16,dur:1.4,peak:.07,attack:.012}),Wt(s,t,{f0:n*2,t:e+i*.16,dur:.7,peak:.02,attack:.012})})},gull:(s,t,e)=>{const n=2+Math.floor(Math.random()*3),i=fe(1250,1650);for(let o=0;o<n;o++){const r=e+o*fe(.26,.36),a=i*(1-o*.04);Wt(s,t,{type:"sawtooth",f0:a*1.3,f1:a*.8,t:r,dur:.24,peak:.05,attack:.03,lp:3200,vib:[31,60],sustain:!0})}},creak:(s,t,e)=>{const n=fe(70,110);Wt(s,t,{type:"sawtooth",f0:n*1.25,f1:n,t:e,dur:.8,peak:.06,attack:.15,lp:650,vib:[fe(9,15),9],sustain:!0}),Wt(s,t,{type:"sawtooth",f0:n*3.02,f1:n*2.7,t:e+.1,dur:.6,peak:.02,attack:.2,lp:1400,sustain:!0})},sail:(s,t,e)=>{re(s,t,{t:e,dur:.34,peak:.24,filter:"lowpass",f0:620,f1:180,brown:!0,attack:.02});for(let n=1;n<4;n++)re(s,t,{t:e+.12*n,dur:.09,peak:.07/n,filter:"lowpass",f0:900,attack:.01})},thunder:(s,t,e)=>{re(s,t,{t:e,dur:.25,peak:.3,filter:"lowpass",f0:2600,f1:300,attack:.004}),re(s,t,{t:e+.05,dur:3.6,peak:.55,filter:"lowpass",f0:170,f1:55,brown:!0,attack:.25}),re(s,t,{t:e+fe(.8,1.4),dur:2.2,peak:.3,filter:"lowpass",f0:120,f1:50,brown:!0,attack:.4})},breath:(s,t,e)=>{re(s,t,{t:e,dur:.5,peak:.12,f0:900,f1:1900,q:1.1,attack:.3}),re(s,t,{t:e+.5,dur:.6,peak:.07,f0:1300,f1:600,q:1,attack:.08})}},bu={wood:(s,t,e)=>{const n=Rn(180);Wt(s,t,{f0:165*n,f1:96*n,t:e,dur:.09,peak:.16,attack:.002}),re(s,t,{t:e,dur:.045,peak:.07,filter:"lowpass",f0:1100})},mud:(s,t,e)=>{re(s,t,{t:e,dur:.14,peak:.13,filter:"lowpass",f0:520*Rn(250),f1:260,attack:.015}),Wt(s,t,{f0:240,f1:430*Rn(200),t:e+.07,dur:.05,peak:.03})},sand:(s,t,e)=>re(s,t,{t:e,dur:.11,peak:.07,f0:2100*Rn(300),q:.6,attack:.012}),stone:(s,t,e)=>{re(s,t,{t:e,dur:.04,peak:.1,f0:1900*Rn(250),q:1.6,attack:.001}),Wt(s,t,{f0:210*Rn(150),f1:150,t:e,dur:.05,peak:.06,attack:.001})},grass:(s,t,e)=>{re(s,t,{t:e,dur:.1,peak:.05,f0:3600*Rn(300),q:.7,attack:.02}),re(s,t,{t:e,dur:.06,peak:.04,filter:"lowpass",f0:500,attack:.008})},water:(s,t,e)=>{re(s,t,{t:e,dur:.2,peak:.13,filter:"lowpass",f0:1700*Rn(250),f1:420,attack:.008});const n=fe(420,760);Wt(s,t,{f0:n,f1:n*1.6,t:e+fe(.04,.12),dur:.05,peak:.025})}};class Mu{core;constructor(t){this.core=t}play(t,e,n=1){const i=t==="thunder"||t==="gull",o=this.core.shot(this.core.sfxBus,{at:e,gain:n,ref:i?30:6,maxDistance:i?1200:220});o&&wu[t](this.core,o,this.core.now+.005)}footstep(t){const e=this.core.shot(this.core.sfxBus,{gain:fe(.75,1)});e&&bu[t](this.core,e,this.core.now+.003)}bell(t,e,n){const i=this.core,o=i.shot(i.sfxBus,{at:{x:e,z:n},ref:45,maxDistance:3e3,rolloff:.7,counted:!1});if(!o)return;const r=98,a=[[.5,.5,9],[1,1,6.5],[1.19,.7,5],[1.5,.35,3.6],[2,.6,3],[2.66,.28,1.9],[3.01,.2,1.4],[4.17,.12,.9]],l=Math.max(1,Math.min(12,Math.round(t)));for(let c=0;c<l;c++){const h=i.now+.02+c*1.6;for(const[u,d,f]of a)Wt(i,o,{f0:r*u,t:h,dur:f,peak:.16*d,attack:.004,detune:fe(-4,4)});re(i,o,{t:h,dur:.07,peak:.12,f0:1500,q:.8,attack:.001})}}}class Su{core=new mu;sfxPlayer=new Mu(this.core);ambience=new du(this.core,(t,e,n)=>this.sfx(t,e,n));score=new yu(this.core);unlock(){this.core.unlock()}suspend(t){this.core.suspend(t)}setVolumes(t,e,n){this.core.setVolumes(t,e,n)}setEnv(t){this.ambience.setEnv(t),this.score.setTension(t.tension)}setListener(t,e,n,i){this.core.setListener(t,e,n,i)}sfx(t,e,n=1){this.sfxPlayer.play(t,e,n)}footstep(t){this.sfxPlayer.footstep(t)}bell(t,e,n){this.sfxPlayer.bell(t,e,n)}music(t){this.score.setMood(t)}update(t){this.core.ready&&(this.ambience.update(t),this.score.update())}}function Tu(){return new Su}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ja="170",Eu=0,Pl=1,Au=2,hh=1,uh=2,Bn=3,pi=0,Ye=1,cn=2,$n=0,os=1,Bs=2,Ll=3,Dl=4,Ru=5,Ci=100,Cu=101,ku=102,Pu=103,Lu=104,Du=200,Iu=201,Uu=202,Nu=203,Jr=204,Qr=205,Fu=206,Ou=207,Bu=208,zu=209,Hu=210,Gu=211,Vu=212,Wu=213,$u=214,ta=0,ea=1,na=2,hs=3,ia=4,sa=5,oa=6,ra=7,dh=0,Xu=1,qu=2,ui=0,fh=1,ph=2,mh=3,Ka=4,Yu=5,gh=6,vh=7,xh=300,us=301,ds=302,aa=303,la=304,tr=306,Vo=1e3,ci=1001,ca=1002,hn=1003,ju=1004,eo=1005,fn=1006,ar=1007,Pi=1008,jn=1009,_h=1010,yh=1011,zs=1012,Za=1013,Di=1014,Mn=1015,Xn=1016,Ja=1017,Qa=1018,fs=1020,wh=35902,bh=1021,Mh=1022,Sn=1023,Sh=1024,Th=1025,rs=1026,ps=1027,er=1028,tl=1029,Eh=1030,el=1031,nl=1033,No=33776,Fo=33777,Oo=33778,Bo=33779,ha=35840,ua=35841,da=35842,fa=35843,pa=36196,ma=37492,ga=37496,va=37808,xa=37809,_a=37810,ya=37811,wa=37812,ba=37813,Ma=37814,Sa=37815,Ta=37816,Ea=37817,Aa=37818,Ra=37819,Ca=37820,ka=37821,zo=36492,Pa=36494,La=36495,Ah=36283,Da=36284,Ia=36285,Ua=36286,Ku=3200,Zu=3201,Rh=0,Ju=1,li="",Qe="srgb",vs="srgb-linear",nr="linear",ae="srgb",zi=7680,Il=519,Qu=512,td=513,ed=514,Ch=515,nd=516,id=517,sd=518,od=519,Ul=35044,Nl="300 es",Vn=2e3,Wo=2001;class xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lr=Math.PI/180,Na=180/Math.PI;function js(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function en(s,t,e){return Math.max(t,Math.min(e,s))}function rd(s,t){return(s%t+t)%t}function cr(s,t,e){return(1-e)*s+e*t}function Ms(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ut{constructor(t=0,e=0){Ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,i,o,r,a,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],p=i[3],m=i[6],A=i[1],T=i[4],w=i[7],F=i[2],I=i[5],y=i[8];return o[0]=r*x+a*A+l*F,o[3]=r*p+a*T+l*I,o[6]=r*m+a*w+l*y,o[1]=c*x+h*A+u*F,o[4]=c*p+h*T+u*I,o[7]=c*m+h*w+u*y,o[2]=d*x+f*A+g*F,o[5]=d*p+f*T+g*I,o[8]=d*m+f*w+g*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*r)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*o-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hr.makeScale(t,e)),this}rotate(t){return this.premultiply(hr.makeRotation(-t)),this}translate(t,e){return this.premultiply(hr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hr=new Ht;function kh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function $o(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ad(){const s=$o("canvas");return s.style.display="block",s}const Fl={};function Is(s){s in Fl||(Fl[s]=!0,console.warn(s))}function ld(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function cd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?nr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function as(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Ol=[.64,.33,.3,.6,.15,.06],Bl=[.2126,.7152,.0722],zl=[.3127,.329],Hl=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[vs]:{primaries:Ol,whitePoint:zl,transfer:nr,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:Bl,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:Ol,whitePoint:zl,transfer:ae,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:Bl,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});let Hi;class ud{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=$o("canvas")),Hi.width=t.width,Hi.height=t.height;const n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$o("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=qn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dd=0;class Ph{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(ur(i[r].image)):o.push(ur(i[r]))}else o=ur(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function ur(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ud.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fd=0;class We extends xs{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=ci,i=ci,o=fn,r=Pi,a=Sn,l=jn,c=We.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=js(),this.name="",this.source=new Ph(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vo:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vo:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=xh;We.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,i=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,w=(f+1)/2,F=(m+1)/2,I=(h+d)/4,y=(u+x)/4,R=(g+p)/4;return T>w&&T>F?T<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(T),i=I/n,o=y/n):w>F?w<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(w),n=I/i,o=R/i):F<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(F),n=y/o,i=R/o),this.set(n,i,o,e),this}let A=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(p-g)/A,this.y=(u-x)/A,this.z=(d-h)/A,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pd extends xs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new We(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ph(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends pd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Lh extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class md extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*x,A=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){const F=Math.sqrt(T),I=Math.atan2(F,m*A);p=Math.sin(p*I)/F,a=Math.sin(a*I)/F}const w=a*A;if(l=l*p+d*w,c=c*p+f*w,h=h*p+g*w,u=u*p+x*w,p===1-a){const F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),d=l(n/2),f=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dr.copy(this).projectOnVector(t),this.sub(dr)}reflect(t){return this.sub(dr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dr=new z,Vl=new Kn;class Ui{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,xn):xn.fromBufferAttribute(o,r),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),io.subVectors(this.max,Ss),Gi.subVectors(t.a,Ss),Vi.subVectors(t.b,Ss),Wi.subVectors(t.c,Ss),Qn.subVectors(Vi,Gi),ti.subVectors(Wi,Vi),vi.subVectors(Gi,Wi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-vi.z,vi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,vi.z,0,-vi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-vi.y,vi.x,0];return!fr(e,Gi,Vi,Wi,io)||(e=[1,0,0,0,1,0,0,0,1],!fr(e,Gi,Vi,Wi,io))?!1:(so.crossVectors(Qn,ti),e=[so.x,so.y,so.z],fr(e,Gi,Vi,Wi,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Dn=[new z,new z,new z,new z,new z,new z,new z,new z],xn=new z,no=new Ui,Gi=new z,Vi=new z,Wi=new z,Qn=new z,ti=new z,vi=new z,Ss=new z,io=new z,so=new z,xi=new z;function fr(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){xi.fromArray(s,o);const a=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const gd=new Ui,Ts=new z,pr=new z;class Ni{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):gd.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ts,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(pr)),this.expandByPoint(Ts.copy(t.center).sub(pr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new z,mr=new z,oo=new z,ei=new z,gr=new z,ro=new z,vr=new z;class il{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mr.copy(t).add(e).multiplyScalar(.5),oo.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(mr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(oo),a=ei.dot(this.direction),l=-ei.dot(oo),c=ei.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=o*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(mr).addScaledVector(oo,d),f}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),i=In.dot(In)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,i,o){gr.subVectors(e,t),ro.subVectors(n,t),vr.crossVectors(gr,ro);let r=this.direction.dot(vr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ei.subVectors(this.origin,t);const l=a*this.direction.dot(ro.crossVectors(ei,ro));if(l<0)return null;const c=a*this.direction.dot(gr.cross(ei));if(c<0||l+c>r)return null;const h=-a*ei.dot(vr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,i,o,r,a,l,c,h,u,d,f,g,x,p){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,u,d,f,g,x,p)}set(t,e,n,i,o,r,a,l,c,h,u,d,f,g,x,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/$i.setFromMatrixColumn(t,0).length(),o=1/$i.setFromMatrixColumn(t,1).length(),r=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,xd)}lookAt(t,e,n){const i=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ni.crossVectors(n,sn),ni.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ni.crossVectors(n,sn)),ni.normalize(),ao.crossVectors(sn,ni),i[0]=ni.x,i[4]=ao.x,i[8]=sn.x,i[1]=ni.y,i[5]=ao.y,i[9]=sn.y,i[2]=ni.z,i[6]=ao.z,i[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],A=n[3],T=n[7],w=n[11],F=n[15],I=i[0],y=i[4],R=i[8],b=i[12],_=i[1],P=i[5],B=i[9],O=i[13],S=i[2],N=i[6],v=i[10],C=i[14],k=i[3],U=i[7],X=i[11],tt=i[15];return o[0]=r*I+a*_+l*S+c*k,o[4]=r*y+a*P+l*N+c*U,o[8]=r*R+a*B+l*v+c*X,o[12]=r*b+a*O+l*C+c*tt,o[1]=h*I+u*_+d*S+f*k,o[5]=h*y+u*P+d*N+f*U,o[9]=h*R+u*B+d*v+f*X,o[13]=h*b+u*O+d*C+f*tt,o[2]=g*I+x*_+p*S+m*k,o[6]=g*y+x*P+p*N+m*U,o[10]=g*R+x*B+p*v+m*X,o[14]=g*b+x*O+p*C+m*tt,o[3]=A*I+T*_+w*S+F*k,o[7]=A*y+T*P+w*N+F*U,o[11]=A*R+T*B+w*v+F*X,o[15]=A*b+T*O+w*C+F*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+o*l*u-i*c*u-o*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+o*r*d-i*r*f+i*c*h-o*l*h)+p*(+e*c*u-e*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],A=u*p*c-x*d*c+x*l*f-a*p*f-u*l*m+a*d*m,T=g*d*c-h*p*c-g*l*f+r*p*f+h*l*m-r*d*m,w=h*x*c-g*u*c+g*a*f-r*x*f-h*a*m+r*u*m,F=g*u*l-h*x*l-g*a*d+r*x*d+h*a*p-r*u*p,I=e*A+n*T+i*w+o*F;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/I;return t[0]=A*y,t[1]=(x*d*o-u*p*o-x*i*f+n*p*f+u*i*m-n*d*m)*y,t[2]=(a*p*o-x*l*o+x*i*c-n*p*c-a*i*m+n*l*m)*y,t[3]=(u*l*o-a*d*o-u*i*c+n*d*c+a*i*f-n*l*f)*y,t[4]=T*y,t[5]=(h*p*o-g*d*o+g*i*f-e*p*f-h*i*m+e*d*m)*y,t[6]=(g*l*o-r*p*o-g*i*c+e*p*c+r*i*m-e*l*m)*y,t[7]=(r*d*o-h*l*o+h*i*c-e*d*c-r*i*f+e*l*f)*y,t[8]=w*y,t[9]=(g*u*o-h*x*o-g*n*f+e*x*f+h*n*m-e*u*m)*y,t[10]=(r*x*o-g*a*o+g*n*c-e*x*c-r*n*m+e*a*m)*y,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*f-e*a*f)*y,t[12]=F*y,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*p+e*u*p)*y,t[14]=(g*a*i-r*x*i-g*n*l+e*x*l+r*n*p-e*a*p)*y,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*y,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,g=o*u,x=r*h,p=r*u,m=a*u,A=l*c,T=l*h,w=l*u,F=n.x,I=n.y,y=n.z;return i[0]=(1-(x+m))*F,i[1]=(f+w)*F,i[2]=(g-T)*F,i[3]=0,i[4]=(f-w)*I,i[5]=(1-(d+m))*I,i[6]=(p+A)*I,i[7]=0,i[8]=(g+T)*y,i[9]=(p-A)*y,i[10]=(1-(d+x))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=$i.set(i[0],i[1],i[2]).length();const r=$i.set(i[4],i[5],i[6]).length(),a=$i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],_n.copy(this);const c=1/o,h=1/r,u=1/a;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Vn){const l=this.elements,c=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===Vn)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Wo)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Vn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(r-o),d=(e+t)*c,f=(n+i)*h;let g,x;if(a===Vn)g=(r+o)*u,x=-2*u;else if(a===Wo)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const $i=new z,_n=new Qt,vd=new z(0,0,0),xd=new z(1,1,1),ni=new z,ao=new z,sn=new z,Wl=new Qt,$l=new Kn;class mn{constructor(t=0,e=0,n=0,i=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-en(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Dh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const Xl=new z,Xi=new Kn,Un=new Qt,lo=new z,Es=new z,yd=new z,wd=new Kn,ql=new z(1,0,0),Yl=new z(0,1,0),jl=new z(0,0,1),Kl={type:"added"},bd={type:"removed"},qi={type:"childadded",child:null},xr={type:"childremoved",child:null};class Pe extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new z,e=new mn,n=new Kn,i=new z(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Ht}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Es,lo,this.up):Un.lookAt(lo,Es,this.up),this.quaternion.setFromRotationMatrix(Un),i&&(Un.extractRotation(i.matrixWorld),Xi.setFromRotationMatrix(Un),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),xr.child=t,this.dispatchEvent(xr),xr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Pe.DEFAULT_UP=new z(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new z,Nn=new z,_r=new z,Fn=new z,Yi=new z,ji=new z,Zl=new z,yr=new z,wr=new z,br=new z,Mr=new he,Sr=new he,Tr=new he;class wn{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),yn.subVectors(t,e),i.cross(yn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){yn.subVectors(i,e),Nn.subVectors(n,e),_r.subVectors(t,e);const r=yn.dot(yn),a=yn.dot(Nn),l=yn.dot(_r),c=Nn.dot(Nn),h=Nn.dot(_r),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Fn.x),l.addScaledVector(r,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return Mr.setScalar(0),Sr.setScalar(0),Tr.setScalar(0),Mr.fromBufferAttribute(t,e),Sr.fromBufferAttribute(t,n),Tr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Mr,o.x),r.addScaledVector(Sr,o.y),r.addScaledVector(Tr,o.z),r}static isFrontFacing(t,e,n,i){return yn.subVectors(n,e),Nn.subVectors(t,e),yn.cross(Nn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),yn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Yi.subVectors(i,n),ji.subVectors(o,n),yr.subVectors(t,n);const l=Yi.dot(yr),c=ji.dot(yr);if(l<=0&&c<=0)return e.copy(n);wr.subVectors(t,i);const h=Yi.dot(wr),u=ji.dot(wr);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Yi,r);br.subVectors(t,o);const f=Yi.dot(br),g=ji.dot(br);if(g>=0&&f<=g)return e.copy(o);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ji,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Zl.subVectors(o,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Zl,a);const m=1/(p+x+d);return r=x*m,a=d*m,e.copy(n).addScaledVector(Yi,r).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},co={h:0,s:0,l:0};function Er(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=rd(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Er(r,o,t+1/3),this.g=Er(r,o,t),this.b=Er(r,o,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=Qe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=Ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Jt.fromWorkingColorSpace(He.copy(this),t),Math.round(en(He.r*255,0,255))*65536+Math.round(en(He.g*255,0,255))*256+Math.round(en(He.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(He.copy(this),e);const n=He.r,i=He.g,o=He.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Qe){Jt.fromWorkingColorSpace(He.copy(this),t);const e=He.r,n=He.g,i=He.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(co);const n=cr(ii.h,co.h,e),i=cr(ii.s,co.s,e),o=cr(ii.l,co.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new It;It.NAMES=Ih;let Md=0;class Fi extends xs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=js(),this.name="",this.blending=os,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=Qr,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==Qr&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Hs extends Fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new z,ho=new Ut;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ul,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array),o=Ze(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}}class Uh extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nh extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $t extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Sd=0;const dn=new Qt,Ar=new Pe,Ki=new z,on=new Ui,As=new Ui,Ie=new z;class _e extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kh(t)?Nh:Uh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Ht().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Ar.lookAt(t),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,i=e.count;n<i;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];on.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(on.min,As.min),on.expandByPoint(Ie),Ie.addVectors(on.max,As.max),on.expandByPoint(Ie)):(on.expandByPoint(As.min),on.expandByPoint(As.max))}on.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)Ie.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(t,c),Ie.add(Ki)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new z,l[R]=new z;const c=new z,h=new z,u=new z,d=new Ut,f=new Ut,g=new Ut,x=new z,p=new z;function m(R,b,_){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),d.fromBufferAttribute(o,R),f.fromBufferAttribute(o,b),g.fromBufferAttribute(o,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(x),a[b].add(x),a[_].add(x),l[R].add(p),l[b].add(p),l[_].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let R=0,b=A.length;R<b;++R){const _=A[R],P=_.start,B=_.count;for(let O=P,S=P+B;O<S;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const T=new z,w=new z,F=new z,I=new z;function y(R){F.fromBufferAttribute(i,R),I.copy(F);const b=a[R];T.copy(b),T.sub(F.multiplyScalar(F.dot(b))).normalize(),w.crossVectors(I,b);const P=w.dot(l[R])<0?-1:1;r.setXYZW(R,T.x,T.y,T.z,P)}for(let R=0,b=A.length;R<b;++R){const _=A[R],P=_.start,B=_.count;for(let O=P,S=P+B;O<S;O+=3)y(t.getX(O+0)),y(t.getX(O+1)),y(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new z,o=new z,r=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new $e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jl=new Qt,_i=new il,uo=new Ni,Ql=new z,fo=new z,po=new z,mo=new z,Rr=new z,go=new z,tc=new z,vo=new z;class ne extends Pe{constructor(t=new _e,e=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){go.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(Rr.fromBufferAttribute(u,t),r?go.addScaledVector(Rr,h):go.addScaledVector(Rr.sub(e),h))}e.add(go)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(o),_i.copy(t.ray).recast(t.near),!(uo.containsPoint(_i.origin)===!1&&(_i.intersectSphere(uo,Ql)===null||_i.origin.distanceToSquared(Ql)>(t.far-t.near)**2))&&(Jl.copy(o).invert(),_i.copy(t.ray).applyMatrix4(Jl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],A=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let w=A,F=T;w<F;w+=3){const I=a.getX(w),y=a.getX(w+1),R=a.getX(w+2);i=xo(this,m,t,n,c,h,u,I,y,R),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const A=a.getX(p),T=a.getX(p+1),w=a.getX(p+2);i=xo(this,r,t,n,c,h,u,A,T,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=r[p.materialIndex],A=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=A,F=T;w<F;w+=3){const I=w,y=w+1,R=w+2;i=xo(this,m,t,n,c,h,u,I,y,R),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const A=p,T=p+1,w=p+2;i=xo(this,r,t,n,c,h,u,A,T,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Td(s,t,e,n,i,o,r,a){let l;if(t.side===Ye?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===pi,a),l===null)return null;vo.copy(a),vo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:s}}function xo(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,fo),s.getVertexPosition(l,po),s.getVertexPosition(c,mo);const h=Td(s,t,e,n,fo,po,mo,tc);if(h){const u=new z;wn.getBarycoord(tc,fo,po,mo,u),i&&(h.uv=wn.getInterpolatedAttribute(i,a,l,c,u,new Ut)),o&&(h.uv1=wn.getInterpolatedAttribute(o,a,l,c,u,new Ut)),r&&(h.normal=wn.getInterpolatedAttribute(r,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new z,materialIndex:0};wn.getNormal(fo,po,mo,d.normal),h.face=d,h.barycoord=u}return h}class Re extends _e{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(x,p,m,A,T,w,F,I,y,R,b){const _=w/y,P=F/R,B=w/2,O=F/2,S=I/2,N=y+1,v=R+1;let C=0,k=0;const U=new z;for(let X=0;X<v;X++){const tt=X*P-O;for(let rt=0;rt<N;rt++){const xt=rt*_-B;U[x]=xt*A,U[p]=tt*T,U[m]=S,c.push(U.x,U.y,U.z),U[x]=0,U[p]=0,U[m]=I>0?1:-1,h.push(U.x,U.y,U.z),u.push(rt/y),u.push(1-X/R),C+=1}}for(let X=0;X<R;X++)for(let tt=0;tt<y;tt++){const rt=d+tt+N*X,xt=d+tt+N*(X+1),q=d+(tt+1)+N*(X+1),Z=d+(tt+1)+N*X;l.push(rt,xt,Z),l.push(xt,q,Z),k+=6}a.addGroup(f,k,b),f+=k,d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function qe(s){const t={};for(let e=0;e<s.length;e++){const n=ms(s[e]);for(const i in n)t[i]=n[i]}return t}function Ed(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Gs={clone:ms,merge:qe};var Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Oe extends Fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Oh extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new z,ec=new Ut,nc=new Ut;class ln extends Oh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,ec,nc),e.subVectors(nc,ec)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,Ji=1;class Cd extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ln(Zi,Ji,t,e);i.layers=this.layers,this.add(i);const o=new ln(Zi,Ji,t,e);o.layers=this.layers,this.add(o);const r=new ln(Zi,Ji,t,e);r.layers=this.layers,this.add(r);const a=new ln(Zi,Ji,t,e);a.layers=this.layers,this.add(a);const l=new ln(Zi,Ji,t,e);l.layers=this.layers,this.add(l);const c=new ln(Zi,Ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bh extends We{constructor(t,e,n,i,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:us,super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kd extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Re(5,5,5),o=new Oe({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:$n});o.uniforms.tEquirect.value=e;const r=new ne(i,o),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=fn),new Cd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}const Cr=new z,Pd=new z,Ld=new Ht;class Ei{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Cr.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Cr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ld.getNormalMatrix(t),i=this.coplanarPoint(Cr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Ni,_o=new z;class sl{constructor(t=new Ei,e=new Ei,n=new Ei,i=new Ei,o=new Ei,r=new Ei){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],p=i[11],m=i[12],A=i[13],T=i[14],w=i[15];if(n[0].setComponents(l-o,d-c,p-f,w-m).normalize(),n[1].setComponents(l+o,d+c,p+f,w+m).normalize(),n[2].setComponents(l+r,d+h,p+g,w+A).normalize(),n[3].setComponents(l-r,d-h,p-g,w-A).normalize(),n[4].setComponents(l-a,d-u,p-x,w-T).normalize(),e===Vn)n[5].setComponents(l+a,d+u,p+x,w+T).normalize();else if(e===Wo)n[5].setComponents(a,u,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(_o.x=i.normal.x>0?t.max.x:t.min.x,_o.y=i.normal.y>0?t.max.y:t.min.y,_o.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function zh(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Dd(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}class Oi extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const A=m*d-r;for(let T=0;T<c;T++){const w=T*u-o;g.push(w,-A,0),x.push(0,0,1),p.push(T/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<a;A++){const T=A+c*m,w=A+c*(m+1),F=A+1+c*(m+1),I=A+1+c*m;f.push(T,w,I),f.push(w,F,I)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.width,t.height,t.widthSegments,t.heightSegments)}}var Id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rf=`vec3 transformedNormal = objectNormal;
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
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,Mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lf=`PhysicalMaterial material;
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
#endif`,Df=`struct PhysicalMaterial {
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
}`,If=`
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ff=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wf=`#if defined( USE_POINTS_UV )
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
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ip=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Up=`uniform sampler2D t2D;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Hp=`#if DEPTH_PACKING == 3200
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
}`,Gp=`#define DISTANCE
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
}`,Vp=`#define DISTANCE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`uniform float scale;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,Kp=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,nm=`#define PHONG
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
}`,im=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,am=`#define TOON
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
}`,lm=`uniform float size;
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 color;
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
}`,dm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Id,alphahash_pars_fragment:Ud,alphamap_fragment:Nd,alphamap_pars_fragment:Fd,alphatest_fragment:Od,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:Hd,batching_pars_vertex:Gd,batching_vertex:Vd,begin_vertex:Wd,beginnormal_vertex:$d,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:Jd,color_fragment:Qd,color_pars_fragment:tf,color_pars_vertex:ef,color_vertex:nf,common:sf,cube_uv_reflection_fragment:of,defaultnormal_vertex:rf,displacementmap_pars_vertex:af,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:hf,colorspace_fragment:uf,colorspace_pars_fragment:df,envmap_fragment:ff,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Af,envmap_vertex:vf,fog_vertex:xf,fog_pars_vertex:_f,fog_fragment:yf,fog_pars_fragment:wf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:Mf,lights_lambert_fragment:Sf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Ef,lights_toon_fragment:Rf,lights_toon_pars_fragment:Cf,lights_phong_fragment:kf,lights_phong_pars_fragment:Pf,lights_physical_fragment:Lf,lights_physical_pars_fragment:Df,lights_fragment_begin:If,lights_fragment_maps:Uf,lights_fragment_end:Nf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:zf,map_fragment:Hf,map_pars_fragment:Gf,map_particle_fragment:Vf,map_particle_pars_fragment:Wf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:Xf,morphinstance_vertex:qf,morphcolor_vertex:Yf,morphnormal_vertex:jf,morphtarget_pars_vertex:Kf,morphtarget_vertex:Zf,normal_fragment_begin:Jf,normal_fragment_maps:Qf,normal_pars_fragment:tp,normal_pars_vertex:ep,normal_vertex:np,normalmap_pars_fragment:ip,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:rp,iridescence_pars_fragment:ap,opaque_fragment:lp,packing:cp,premultiplied_alpha_fragment:hp,project_vertex:up,dithering_fragment:dp,dithering_pars_fragment:fp,roughnessmap_fragment:pp,roughnessmap_pars_fragment:mp,shadowmap_pars_fragment:gp,shadowmap_pars_vertex:vp,shadowmap_vertex:xp,shadowmask_pars_fragment:_p,skinbase_vertex:yp,skinning_pars_vertex:wp,skinning_vertex:bp,skinnormal_vertex:Mp,specularmap_fragment:Sp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Ap,transmission_fragment:Rp,transmission_pars_fragment:Cp,uv_pars_fragment:kp,uv_pars_vertex:Pp,uv_vertex:Lp,worldpos_vertex:Dp,background_vert:Ip,background_frag:Up,backgroundCube_vert:Np,backgroundCube_frag:Fp,cube_vert:Op,cube_frag:Bp,depth_vert:zp,depth_frag:Hp,distanceRGBA_vert:Gp,distanceRGBA_frag:Vp,equirect_vert:Wp,equirect_frag:$p,linedashed_vert:Xp,linedashed_frag:qp,meshbasic_vert:Yp,meshbasic_frag:jp,meshlambert_vert:Kp,meshlambert_frag:Zp,meshmatcap_vert:Jp,meshmatcap_frag:Qp,meshnormal_vert:tm,meshnormal_frag:em,meshphong_vert:nm,meshphong_frag:im,meshphysical_vert:sm,meshphysical_frag:om,meshtoon_vert:rm,meshtoon_frag:am,points_vert:lm,points_frag:cm,shadow_vert:hm,shadow_frag:um,sprite_vert:dm,sprite_frag:fm},lt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Cn={basic:{uniforms:qe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:qe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:qe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:qe([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:qe([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:qe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:qe([lt.points,lt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:qe([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:qe([lt.common,lt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:qe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:qe([lt.sprite,lt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:qe([lt.common,lt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:qe([lt.lights,lt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Cn.physical={uniforms:qe([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const yo={r:0,b:0,g:0},wi=new mn,pm=new Qt;function mm(s,t,e,n,i,o,r){const a=new It(0);let l=o===!0?0:1,c,h,u=null,d=0,f=null;function g(A){let T=A.isScene===!0?A.background:null;return T&&T.isTexture&&(T=(A.backgroundBlurriness>0?e:t).get(T)),T}function x(A){let T=!1;const w=g(A);w===null?m(a,l):w&&w.isColor&&(m(w,1),T=!0);const F=s.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(A,T){const w=g(T);w&&(w.isCubeTexture||w.mapping===tr)?(h===void 0&&(h=new ne(new Re(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:ms(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),wi.copy(T.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(wi)),h.material.toneMapped=Jt.getTransfer(w.colorSpace)!==ae,(u!==w||d!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ne(new Oi(2,2),new Oe({name:"BackgroundMaterial",uniforms:ms(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(w.colorSpace)!==ae,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,T){A.getRGB(yo,Fh(s)),n.buffers.color.setClear(yo.r,yo.g,yo.b,T,r)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),l=T,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(a,l)},render:x,addToRenderList:p}}function gm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(_,P,B,O,S){let N=!1;const v=u(O,B,P);o!==v&&(o=v,c(o.object)),N=f(_,O,B,S),N&&g(_,O,B,S),S!==null&&t.update(S,s.ELEMENT_ARRAY_BUFFER),(N||r)&&(r=!1,w(_,P,B,O),S!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,P,B){const O=B.wireframe===!0;let S=n[_.id];S===void 0&&(S={},n[_.id]=S);let N=S[P.id];N===void 0&&(N={},S[P.id]=N);let v=N[O];return v===void 0&&(v=d(l()),N[O]=v),v}function d(_){const P=[],B=[],O=[];for(let S=0;S<e;S++)P[S]=0,B[S]=0,O[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:O,object:_,attributes:{},index:null}}function f(_,P,B,O){const S=o.attributes,N=P.attributes;let v=0;const C=B.getAttributes();for(const k in C)if(C[k].location>=0){const X=S[k];let tt=N[k];if(tt===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(tt=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(tt=_.instanceColor)),X===void 0||X.attribute!==tt||tt&&X.data!==tt.data)return!0;v++}return o.attributesNum!==v||o.index!==O}function g(_,P,B,O){const S={},N=P.attributes;let v=0;const C=B.getAttributes();for(const k in C)if(C[k].location>=0){let X=N[k];X===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(X=_.instanceColor));const tt={};tt.attribute=X,X&&X.data&&(tt.data=X.data),S[k]=tt,v++}o.attributes=S,o.attributesNum=v,o.index=O}function x(){const _=o.newAttributes;for(let P=0,B=_.length;P<B;P++)_[P]=0}function p(_){m(_,0)}function m(_,P){const B=o.newAttributes,O=o.enabledAttributes,S=o.attributeDivisors;B[_]=1,O[_]===0&&(s.enableVertexAttribArray(_),O[_]=1),S[_]!==P&&(s.vertexAttribDivisor(_,P),S[_]=P)}function A(){const _=o.newAttributes,P=o.enabledAttributes;for(let B=0,O=P.length;B<O;B++)P[B]!==_[B]&&(s.disableVertexAttribArray(B),P[B]=0)}function T(_,P,B,O,S,N,v){v===!0?s.vertexAttribIPointer(_,P,B,S,N):s.vertexAttribPointer(_,P,B,O,S,N)}function w(_,P,B,O){x();const S=O.attributes,N=B.getAttributes(),v=P.defaultAttributeValues;for(const C in N){const k=N[C];if(k.location>=0){let U=S[C];if(U===void 0&&(C==="instanceMatrix"&&_.instanceMatrix&&(U=_.instanceMatrix),C==="instanceColor"&&_.instanceColor&&(U=_.instanceColor)),U!==void 0){const X=U.normalized,tt=U.itemSize,rt=t.get(U);if(rt===void 0)continue;const xt=rt.buffer,q=rt.type,Z=rt.bytesPerElement,it=q===s.INT||q===s.UNSIGNED_INT||U.gpuType===Za;if(U.isInterleavedBufferAttribute){const ot=U.data,yt=ot.stride,At=U.offset;if(ot.isInstancedInterleavedBuffer){for(let Ft=0;Ft<k.locationSize;Ft++)m(k.location+Ft,ot.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<k.locationSize;Ft++)p(k.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let Ft=0;Ft<k.locationSize;Ft++)T(k.location+Ft,tt/k.locationSize,q,X,yt*Z,(At+tt/k.locationSize*Ft)*Z,it)}else{if(U.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)m(k.location+ot,U.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ot=0;ot<k.locationSize;ot++)p(k.location+ot);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let ot=0;ot<k.locationSize;ot++)T(k.location+ot,tt/k.locationSize,q,X,tt*Z,tt/k.locationSize*ot*Z,it)}}else if(v!==void 0){const X=v[C];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(k.location,X);break;case 3:s.vertexAttrib3fv(k.location,X);break;case 4:s.vertexAttrib4fv(k.location,X);break;default:s.vertexAttrib1fv(k.location,X)}}}}A()}function F(){R();for(const _ in n){const P=n[_];for(const B in P){const O=P[B];for(const S in O)h(O[S].object),delete O[S];delete P[B]}delete n[_]}}function I(_){if(n[_.id]===void 0)return;const P=n[_.id];for(const B in P){const O=P[B];for(const S in O)h(O[S].object),delete O[S];delete P[B]}delete n[_.id]}function y(_){for(const P in n){const B=n[P];if(B[_.id]===void 0)continue;const O=B[_.id];for(const S in O)h(O[S].object),delete O[S];delete B[_.id]}}function R(){b(),r=!0,o!==i&&(o=i,c(o.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:A}}function vm(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xm(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(y){return!(y!==Sn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){const R=y===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==jn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Mn&&!R)}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:w,vertexTextures:F,maxSamples:I}}function _m(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new Ei,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||o&&!p)o?h(null):c();else{const A=o?0:n,T=A*4;let w=m.clippingState||null;l.value=w,w=h(g,d,T,f);for(let F=0;F!==T;++F)w[F]=e[F];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,w=f;T!==x;++T,w+=4)r.copy(u[T]).applyMatrix4(A,a),r.normal.toArray(p,w),p[w+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function ym(s){let t=new WeakMap;function e(r,a){return a===aa?r.mapping=us:a===la&&(r.mapping=ds),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===aa||a===la)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new kd(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class ol extends Oh{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const is=4,ic=[.125,.215,.35,.446,.526,.582],ki=20,kr=new ol,sc=new It;let Pr=null,Lr=0,Dr=0,Ir=!1;const Ai=(1+Math.sqrt(5))/2,Qi=1/Ai,oc=[new z(-Ai,Qi,0),new z(Ai,Qi,0),new z(-Qi,0,Ai),new z(Qi,0,Ai),new z(0,Ai,-Qi),new z(0,Ai,Qi),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class rc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Pr=this._renderer.getRenderTarget(),Lr=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pr,Lr,Dr),this._renderer.xr.enabled=Ir,t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pr=this._renderer.getRenderTarget(),Lr=this._renderer.getActiveCubeFace(),Dr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Xn,format:Sn,colorSpace:vs,depthBuffer:!1},i=ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ac(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(o)),this._blurMaterial=bm(o,t,e)}return i}_compileMaterial(t){const e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,kr)}_sceneToCubeUV(t,e,n,i){const a=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(sc),h.toneMapping=ui,h.autoClear=!1;const f=new Hs({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new ne(new Re,f);let x=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,x=!0):(f.color.copy(sc),x=!0);for(let m=0;m<6;m++){const A=m%3;A===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):A===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const T=this._cubeSize;wo(i,A*T,m>2?T:0,T,T),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===us||t.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new ne(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;wo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,kr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=oc[(i-o-1)%oc.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ne(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*ki-1),x=o/g,p=isFinite(o)?1+Math.floor(h*x):ki;p>ki&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ki}`);const m=[];let A=0;for(let y=0;y<ki;++y){const R=y/x,b=Math.exp(-R*R/2);m.push(b),y===0?A+=b:y<p&&(A+=2*b)}for(let y=0;y<m.length;y++)m[y]=m[y]/A;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;const w=this._sizeLods[i],F=3*w*(i>T-is?i-T+is:0),I=4*(this._cubeSize-w);wo(e,F,I,3*w,2*w),l.setRenderTarget(e),l.render(u,kr)}}function wm(s){const t=[],e=[],n=[];let i=s;const o=s-is+1+ic.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-is?l=ic[r-s+is-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,A=new Float32Array(x*g*f),T=new Float32Array(p*g*f),w=new Float32Array(m*g*f);for(let I=0;I<f;I++){const y=I%3*2/3-1,R=I>2?0:-1,b=[y,R,0,y+2/3,R,0,y+2/3,R+1,0,y,R,0,y+2/3,R+1,0,y,R+1,0];A.set(b,x*g*I),T.set(d,p*g*I);const _=[I,I,I,I,I,I];w.set(_,m*g*I)}const F=new _e;F.setAttribute("position",new $e(A,x)),F.setAttribute("uv",new $e(T,p)),F.setAttribute("faceIndex",new $e(w,m)),t.push(F),i>is&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ac(s,t,e){const n=new Tn(s,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function bm(s,t,e){const n=new Float32Array(ki),i=new z(0,1,0);return new Oe({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:rl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function lc(){return new Oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function cc(){return new Oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function Mm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===aa||l===la,h=l===us||l===ds;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new rc(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new rc(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Sm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Tm(s,t,e,n){const i={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}d.removeEventListener("dispose",r),delete i[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let p=0,m=x.length;p<m;p++)t.update(x[p],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const A=f.array;x=f.version;for(let T=0,w=A.length;T<w;T+=3){const F=A[T+0],I=A[T+1],y=A[T+2];d.push(F,I,I,y,y,F)}}else if(g!==void 0){const A=g.array;x=g.version;for(let T=0,w=A.length/3-1;T<w;T+=3){const F=T+0,I=T+1,y=T+2;d.push(F,I,I,y,y,F)}}else return;const p=new(kh(d)?Nh:Uh)(d,1);p.version=x;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Em(s,t,e){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){s.drawElements(n,f,o,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(d,f,g,x){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,g);let m=0;for(let A=0;A<g;A++)m+=f[A]*x[A];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Am(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rm(s,t,e){const n=new WeakMap,i=new he;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let w=0;g===!0&&(w=1),x===!0&&(w=2),p===!0&&(w=3);let F=a.attributes.position.count*w,I=1;F>t.maxTextureSize&&(I=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const y=new Float32Array(F*I*4*u),R=new Lh(y,F,I,u);R.type=Mn,R.needsUpdate=!0;const b=w*4;for(let P=0;P<u;P++){const B=m[P],O=A[P],S=T[P],N=F*I*4*P;for(let v=0;v<B.count;v++){const C=v*b;g===!0&&(i.fromBufferAttribute(B,v),y[N+C+0]=i.x,y[N+C+1]=i.y,y[N+C+2]=i.z,y[N+C+3]=0),x===!0&&(i.fromBufferAttribute(O,v),y[N+C+4]=i.x,y[N+C+5]=i.y,y[N+C+6]=i.z,y[N+C+7]=0),p===!0&&(i.fromBufferAttribute(S,v),y[N+C+8]=i.x,y[N+C+9]=i.y,y[N+C+10]=i.z,y[N+C+11]=S.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new Ut(F,I)},n.set(a,d),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function Cm(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class Hh extends We{constructor(t,e,n,i,o,r,a,l,c,h=rs){if(h!==rs&&h!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===rs&&(n=Di),n===void 0&&h===ps&&(n=fs),super(null,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gh=new We,hc=new Hh(1,1),Vh=new Lh,Wh=new md,$h=new Bh,uc=[],dc=[],fc=new Float32Array(16),pc=new Float32Array(9),mc=new Float32Array(4);function _s(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=uc[i];if(o===void 0&&(o=new Float32Array(i),uc[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ir(s,t){let e=dc[t];e===void 0&&(e=new Int32Array(t),dc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function km(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function Dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function Im(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;mc.set(n),s.uniformMatrix2fv(this.addr,!1,mc),De(e,n)}}function Um(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;pc.set(n),s.uniformMatrix3fv(this.addr,!1,pc),De(e,n)}}function Nm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;fc.set(n),s.uniformMatrix4fv(this.addr,!1,fc),De(e,n)}}function Fm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function Bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function Hm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function Wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function $m(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(hc.compareFunction=Ch,o=hc):o=Gh,e.setTexture2D(t||o,i)}function Xm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Wh,i)}function qm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||$h,i)}function Ym(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Vh,i)}function jm(s){switch(s){case 5126:return km;case 35664:return Pm;case 35665:return Lm;case 35666:return Dm;case 35674:return Im;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return Hm;case 36294:return Gm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Km(s,t){s.uniform1fv(this.addr,t)}function Zm(s,t){const e=_s(t,this.size,2);s.uniform2fv(this.addr,e)}function Jm(s,t){const e=_s(t,this.size,3);s.uniform3fv(this.addr,e)}function Qm(s,t){const e=_s(t,this.size,4);s.uniform4fv(this.addr,e)}function t0(s,t){const e=_s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function e0(s,t){const e=_s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function n0(s,t){const e=_s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function i0(s,t){s.uniform1iv(this.addr,t)}function s0(s,t){s.uniform2iv(this.addr,t)}function o0(s,t){s.uniform3iv(this.addr,t)}function r0(s,t){s.uniform4iv(this.addr,t)}function a0(s,t){s.uniform1uiv(this.addr,t)}function l0(s,t){s.uniform2uiv(this.addr,t)}function c0(s,t){s.uniform3uiv(this.addr,t)}function h0(s,t){s.uniform4uiv(this.addr,t)}function u0(s,t,e){const n=this.cache,i=t.length,o=ir(e,i);Le(n,o)||(s.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Gh,o[r])}function d0(s,t,e){const n=this.cache,i=t.length,o=ir(e,i);Le(n,o)||(s.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Wh,o[r])}function f0(s,t,e){const n=this.cache,i=t.length,o=ir(e,i);Le(n,o)||(s.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||$h,o[r])}function p0(s,t,e){const n=this.cache,i=t.length,o=ir(e,i);Le(n,o)||(s.uniform1iv(this.addr,o),De(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Vh,o[r])}function m0(s){switch(s){case 5126:return Km;case 35664:return Zm;case 35665:return Jm;case 35666:return Qm;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return o0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}class g0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}}class v0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m0(e.type)}}class x0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Ur=/(\w+)(\])?(\[|\.)?/g;function gc(s,t){s.seq.push(t),s.map[t.id]=t}function _0(s,t,e){const n=s.name,i=n.length;for(Ur.lastIndex=0;;){const o=Ur.exec(n),r=Ur.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){gc(e,c===void 0?new g0(a,s,t):new v0(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new x0(a),gc(e,u)),e=u}}}class Ho{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);_0(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function vc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const y0=37297;let w0=0;function b0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const xc=new Ht;function M0(s){Jt._getMatrix(xc,Jt.workingColorSpace,s);const t=`mat3( ${xc.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case nr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _c(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+b0(s.getShaderSource(t),r)}else return i}function S0(s,t){const e=M0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function T0(s,t){let e;switch(t){case fh:e="Linear";break;case ph:e="Reinhard";break;case mh:e="Cineon";break;case Ka:e="ACESFilmic";break;case gh:e="AgX";break;case vh:e="Neutral";break;case Yu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const bo=new z;function E0(){Jt.getLuminanceCoefficients(bo);const s=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function R0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Us(s){return s!==""}function yc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(s){return s.replace(k0,L0)}const P0=new Map;function L0(s,t){let e=Vt[t];if(e===void 0){const n=P0.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fa(e)}const D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(s){return s.replace(D0,I0)}function I0(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Mc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function U0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===uh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function N0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case us:case ds:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ds:t="ENVMAP_MODE_REFRACTION";break}return t}function O0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case dh:t="ENVMAP_BLENDING_MULTIPLY";break;case Xu:t="ENVMAP_BLENDING_MIX";break;case qu:t="ENVMAP_BLENDING_ADD";break}return t}function B0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function z0(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=U0(e),c=N0(e),h=F0(e),u=O0(e),d=B0(e),f=A0(e),g=R0(o),x=i.createProgram();let p,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`)):(p=[Mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),m=[Mc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Vt.tonemapping_pars_fragment:"",e.toneMapping!==ui?T0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,S0("linearToOutputTexel",e.outputColorSpace),E0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),r=Fa(r),r=yc(r,e),r=wc(r,e),a=Fa(a),a=yc(a,e),a=wc(a,e),r=bc(r),a=bc(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=A+p+r,w=A+m+a,F=vc(i,i.VERTEX_SHADER,T),I=vc(i,i.FRAGMENT_SHADER,w);i.attachShader(x,F),i.attachShader(x,I),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function y(P){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(x).trim(),O=i.getShaderInfoLog(F).trim(),S=i.getShaderInfoLog(I).trim();let N=!0,v=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,F,I);else{const C=_c(i,F,"vertex"),k=_c(i,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+C+`
`+k)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||S==="")&&(v=!1);v&&(P.diagnostics={runnable:N,programLog:B,vertexShader:{log:O,prefix:p},fragmentShader:{log:S,prefix:m}})}i.deleteShader(F),i.deleteShader(I),R=new Ho(i,x),b=C0(i,x)}let R;this.getUniforms=function(){return R===void 0&&y(this),R};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,y0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=I,this}let H0=0;class G0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new V0(t),e.set(t,n)),n}}class V0{constructor(t){this.id=H0++,this.code=t,this.usedTimes=0}}function W0(s,t,e,n,i,o,r){const a=new Dh,l=new G0,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,_,P,B,O){const S=B.fog,N=O.geometry,v=b.isMeshStandardMaterial?B.environment:null,C=(b.isMeshStandardMaterial?e:t).get(b.envMap||v),k=C&&C.mapping===tr?C.image.height:null,U=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,tt=X!==void 0?X.length:0;let rt=0;N.morphAttributes.position!==void 0&&(rt=1),N.morphAttributes.normal!==void 0&&(rt=2),N.morphAttributes.color!==void 0&&(rt=3);let xt,q,Z,it;if(U){const oe=Cn[U];xt=oe.vertexShader,q=oe.fragmentShader}else xt=b.vertexShader,q=b.fragmentShader,l.update(b),Z=l.getVertexShaderID(b),it=l.getFragmentShaderID(b);const ot=s.getRenderTarget(),yt=s.state.buffers.depth.getReversed(),At=O.isInstancedMesh===!0,Ft=O.isBatchedMesh===!0,ee=!!b.map,Ot=!!b.matcap,me=!!C,G=!!b.aoMap,Xe=!!b.lightMap,Yt=!!b.bumpMap,qt=!!b.normalMap,Pt=!!b.displacementMap,ue=!!b.emissiveMap,kt=!!b.metalnessMap,D=!!b.roughnessMap,E=b.anisotropy>0,V=b.clearcoat>0,Q=b.dispersion>0,et=b.iridescence>0,J=b.sheen>0,vt=b.transmission>0,ct=E&&!!b.anisotropyMap,mt=V&&!!b.clearcoatMap,Xt=V&&!!b.clearcoatNormalMap,st=V&&!!b.clearcoatRoughnessMap,gt=et&&!!b.iridescenceMap,Ct=et&&!!b.iridescenceThicknessMap,_t=J&&!!b.sheenColorMap,ut=J&&!!b.sheenRoughnessMap,Zt=!!b.specularMap,Gt=!!b.specularColorMap,ge=!!b.specularIntensityMap,H=vt&&!!b.transmissionMap,ht=vt&&!!b.thicknessMap,K=!!b.gradientMap,nt=!!b.alphaMap,pt=b.alphaTest>0,dt=!!b.alphaHash,Bt=!!b.extensions;let Te=ui;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Te=s.toneMapping);const Be={shaderID:U,shaderType:b.type,shaderName:b.name,vertexShader:xt,fragmentShader:q,defines:b.defines,customVertexShaderID:Z,customFragmentShaderID:it,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&O._colorsTexture!==null,instancing:At,instancingColor:At&&O.instanceColor!==null,instancingMorph:At&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:vs,alphaToCoverage:!!b.alphaToCoverage,map:ee,matcap:Ot,envMap:me,envMapMode:me&&C.mapping,envMapCubeUVHeight:k,aoMap:G,lightMap:Xe,bumpMap:Yt,normalMap:qt,displacementMap:d&&Pt,emissiveMap:ue,normalMapObjectSpace:qt&&b.normalMapType===Ju,normalMapTangentSpace:qt&&b.normalMapType===Rh,metalnessMap:kt,roughnessMap:D,anisotropy:E,anisotropyMap:ct,clearcoat:V,clearcoatMap:mt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:st,dispersion:Q,iridescence:et,iridescenceMap:gt,iridescenceThicknessMap:Ct,sheen:J,sheenColorMap:_t,sheenRoughnessMap:ut,specularMap:Zt,specularColorMap:Gt,specularIntensityMap:ge,transmission:vt,transmissionMap:H,thicknessMap:ht,gradientMap:K,opaque:b.transparent===!1&&b.blending===os&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:pt,alphaHash:dt,combine:b.combine,mapUv:ee&&x(b.map.channel),aoMapUv:G&&x(b.aoMap.channel),lightMapUv:Xe&&x(b.lightMap.channel),bumpMapUv:Yt&&x(b.bumpMap.channel),normalMapUv:qt&&x(b.normalMap.channel),displacementMapUv:Pt&&x(b.displacementMap.channel),emissiveMapUv:ue&&x(b.emissiveMap.channel),metalnessMapUv:kt&&x(b.metalnessMap.channel),roughnessMapUv:D&&x(b.roughnessMap.channel),anisotropyMapUv:ct&&x(b.anisotropyMap.channel),clearcoatMapUv:mt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ut&&x(b.sheenRoughnessMap.channel),specularMapUv:Zt&&x(b.specularMap.channel),specularColorMapUv:Gt&&x(b.specularColorMap.channel),specularIntensityMapUv:ge&&x(b.specularIntensityMap.channel),transmissionMapUv:H&&x(b.transmissionMap.channel),thicknessMapUv:ht&&x(b.thicknessMap.channel),alphaMapUv:nt&&x(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(qt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(ee||nt),fog:!!S,useFog:b.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:rt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Te,decodeVideoTexture:ee&&b.map.isVideoTexture===!0&&Jt.getTransfer(b.map.colorSpace)===ae,decodeVideoTextureEmissive:ue&&b.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(b.emissiveMap.colorSpace)===ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===cn,flipSided:b.side===Ye,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function m(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)_.push(P),_.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(A(_,b),T(_,b),_.push(s.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function A(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function T(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function w(b){const _=g[b.type];let P;if(_){const B=Cn[_];P=Gs.clone(B.uniforms)}else P=b.uniforms;return P}function F(b,_){let P;for(let B=0,O=h.length;B<O;B++){const S=h[B];if(S.cacheKey===_){P=S,++P.usedTimes;break}}return P===void 0&&(P=new z0(s,_,b,o),h.push(P)),P}function I(b){if(--b.usedTimes===0){const _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function y(b){l.remove(b)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:w,acquireProgram:F,releaseProgram:I,releaseShaderCache:y,programs:h,dispose:R}}function $0(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function X0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Sc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tc(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,g,x,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function a(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,g,x,p){const m=r(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||X0),n.length>1&&n.sort(d||Sc),i.length>1&&i.sort(d||Sc)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function q0(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new Tc,s.set(n,[r])):i>=o.length?(r=new Tc,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Y0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new It};break;case"SpotLight":e={position:new z,direction:new z,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function j0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let K0=0;function Z0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function J0(s){const t=new Y0,e=j0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const i=new z,o=new Qt,r=new Qt;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,A=0,T=0,w=0,F=0,I=0,y=0;c.sort(Z0);for(let b=0,_=c.length;b<_;b++){const P=c[b],B=P.color,O=P.intensity,S=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*O,u+=B.g*O,d+=B.b*O;else if(P.isLightProbe){for(let v=0;v<9;v++)n.probe[v].addScaledVector(P.sh.coefficients[v],O);y++}else if(P.isDirectionalLight){const v=t.get(P);if(v.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const C=P.shadow,k=e.get(P);k.shadowIntensity=C.intensity,k.shadowBias=C.bias,k.shadowNormalBias=C.normalBias,k.shadowRadius=C.radius,k.shadowMapSize=C.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=P.shadow.matrix,A++}n.directional[f]=v,f++}else if(P.isSpotLight){const v=t.get(P);v.position.setFromMatrixPosition(P.matrixWorld),v.color.copy(B).multiplyScalar(O),v.distance=S,v.coneCos=Math.cos(P.angle),v.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),v.decay=P.decay,n.spot[x]=v;const C=P.shadow;if(P.map&&(n.spotLightMap[F]=P.map,F++,C.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[x]=C.matrix,P.castShadow){const k=e.get(P);k.shadowIntensity=C.intensity,k.shadowBias=C.bias,k.shadowNormalBias=C.normalBias,k.shadowRadius=C.radius,k.shadowMapSize=C.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=N,w++}x++}else if(P.isRectAreaLight){const v=t.get(P);v.color.copy(B).multiplyScalar(O),v.halfWidth.set(P.width*.5,0,0),v.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=v,p++}else if(P.isPointLight){const v=t.get(P);if(v.color.copy(P.color).multiplyScalar(P.intensity),v.distance=P.distance,v.decay=P.decay,P.castShadow){const C=P.shadow,k=e.get(P);k.shadowIntensity=C.intensity,k.shadowBias=C.bias,k.shadowNormalBias=C.normalBias,k.shadowRadius=C.radius,k.shadowMapSize=C.mapSize,k.shadowCameraNear=C.camera.near,k.shadowCameraFar=C.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=P.shadow.matrix,T++}n.point[g]=v,g++}else if(P.isHemisphereLight){const v=t.get(P);v.skyColor.copy(P.color).multiplyScalar(O),v.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[m]=v,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==A||R.numPointShadows!==T||R.numSpotShadows!==w||R.numSpotMaps!==F||R.numLightProbes!==y)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=w+F-I,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=y,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=A,R.numPointShadows=T,R.numSpotShadows=w,R.numSpotMaps=F,R.numLightProbes=y,n.version=K0++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){const T=c[m];if(T.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),u++}else if(T.isSpotLight){const w=n.spot[f];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),f++}else if(T.isRectAreaLight){const w=n.rectArea[g];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(p),r.identity(),o.copy(T.matrixWorld),o.premultiply(p),r.extractRotation(o),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),g++}else if(T.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(p),d++}else if(T.isHemisphereLight){const w=n.hemi[x];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Ec(s){const t=new J0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Q0(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new Ec(s),t.set(i,[a])):o>=r.length?(a=new Ec(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class tg extends Fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class eg extends Fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ig=`uniform sampler2D shadow_pass;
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
}`;function sg(s,t,e){let n=new sl;const i=new Ut,o=new Ut,r=new he,a=new tg({depthPacking:Zu}),l=new eg,c={},h=e.maxTextureSize,u={[pi]:Ye,[Ye]:pi,[cn]:cn},d=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:ng,fragmentShader:ig}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ne(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hh;let m=this.type;this.render=function(I,y,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;const b=s.getRenderTarget(),_=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),B=s.state;B.setBlending($n),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=m!==Bn&&this.type===Bn,S=m===Bn&&this.type!==Bn;for(let N=0,v=I.length;N<v;N++){const C=I[N],k=C.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const U=k.getFrameExtents();if(i.multiply(U),o.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/U.x),i.x=o.x*U.x,k.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/U.y),i.y=o.y*U.y,k.mapSize.y=o.y)),k.map===null||O===!0||S===!0){const tt=this.type!==Bn?{minFilter:hn,magFilter:hn}:{};k.map!==null&&k.map.dispose(),k.map=new Tn(i.x,i.y,tt),k.map.texture.name=C.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const X=k.getViewportCount();for(let tt=0;tt<X;tt++){const rt=k.getViewport(tt);r.set(o.x*rt.x,o.y*rt.y,o.x*rt.z,o.y*rt.w),B.viewport(r),k.updateMatrices(C,tt),n=k.getFrustum(),w(y,R,k.camera,C,this.type)}k.isPointLightShadow!==!0&&this.type===Bn&&A(k,R),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(b,_,P)};function A(I,y){const R=t.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Tn(i.x,i.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(y,null,R,d,x,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(y,null,R,f,x,null)}function T(I,y,R,b){let _=null;const P=R.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(P!==void 0)_=P;else if(_=R.isPointLight===!0?l:a,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const B=_.uuid,O=y.uuid;let S=c[B];S===void 0&&(S={},c[B]=S);let N=S[O];N===void 0&&(N=_.clone(),S[O]=N,y.addEventListener("dispose",F)),_=N}if(_.visible=y.visible,_.wireframe=y.wireframe,b===Bn?_.side=y.shadowSide!==null?y.shadowSide:y.side:_.side=y.shadowSide!==null?y.shadowSide:u[y.side],_.alphaMap=y.alphaMap,_.alphaTest=y.alphaTest,_.map=y.map,_.clipShadows=y.clipShadows,_.clippingPlanes=y.clippingPlanes,_.clipIntersection=y.clipIntersection,_.displacementMap=y.displacementMap,_.displacementScale=y.displacementScale,_.displacementBias=y.displacementBias,_.wireframeLinewidth=y.wireframeLinewidth,_.linewidth=y.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const B=s.properties.get(_);B.light=R}return _}function w(I,y,R,b,_){if(I.visible===!1)return;if(I.layers.test(y.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===Bn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,I.matrixWorld);const O=t.update(I),S=I.material;if(Array.isArray(S)){const N=O.groups;for(let v=0,C=N.length;v<C;v++){const k=N[v],U=S[k.materialIndex];if(U&&U.visible){const X=T(I,U,b,_);I.onBeforeShadow(s,I,y,R,O,X,k),s.renderBufferDirect(R,null,O,X,I,k),I.onAfterShadow(s,I,y,R,O,X,k)}}}else if(S.visible){const N=T(I,S,b,_);I.onBeforeShadow(s,I,y,R,O,N,null),s.renderBufferDirect(R,null,O,N,I,null),I.onAfterShadow(s,I,y,R,O,N,null)}}const B=I.children;for(let O=0,S=B.length;O<S;O++)w(B[O],y,R,b,_)}function F(I){I.target.removeEventListener("dispose",F);for(const R in c){const b=c[R],_=I.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const og={[ta]:ea,[na]:oa,[ia]:ra,[hs]:sa,[ea]:ta,[oa]:na,[ra]:ia,[sa]:hs};function rg(s,t){function e(){let H=!1;const ht=new he;let K=null;const nt=new he(0,0,0,0);return{setMask:function(pt){K!==pt&&!H&&(s.colorMask(pt,pt,pt,pt),K=pt)},setLocked:function(pt){H=pt},setClear:function(pt,dt,Bt,Te,Be){Be===!0&&(pt*=Te,dt*=Te,Bt*=Te),ht.set(pt,dt,Bt,Te),nt.equals(ht)===!1&&(s.clearColor(pt,dt,Bt,Te),nt.copy(ht))},reset:function(){H=!1,K=null,nt.set(-1,0,0,0)}}}function n(){let H=!1,ht=!1,K=null,nt=null,pt=null;return{setReversed:function(dt){if(ht!==dt){const Bt=t.get("EXT_clip_control");ht?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const Te=pt;pt=null,this.setClear(Te)}ht=dt},getReversed:function(){return ht},setTest:function(dt){dt?ot(s.DEPTH_TEST):yt(s.DEPTH_TEST)},setMask:function(dt){K!==dt&&!H&&(s.depthMask(dt),K=dt)},setFunc:function(dt){if(ht&&(dt=og[dt]),nt!==dt){switch(dt){case ta:s.depthFunc(s.NEVER);break;case ea:s.depthFunc(s.ALWAYS);break;case na:s.depthFunc(s.LESS);break;case hs:s.depthFunc(s.LEQUAL);break;case ia:s.depthFunc(s.EQUAL);break;case sa:s.depthFunc(s.GEQUAL);break;case oa:s.depthFunc(s.GREATER);break;case ra:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=dt}},setLocked:function(dt){H=dt},setClear:function(dt){pt!==dt&&(ht&&(dt=1-dt),s.clearDepth(dt),pt=dt)},reset:function(){H=!1,K=null,nt=null,pt=null,ht=!1}}}function i(){let H=!1,ht=null,K=null,nt=null,pt=null,dt=null,Bt=null,Te=null,Be=null;return{setTest:function(oe){H||(oe?ot(s.STENCIL_TEST):yt(s.STENCIL_TEST))},setMask:function(oe){ht!==oe&&!H&&(s.stencilMask(oe),ht=oe)},setFunc:function(oe,gn,Pn){(K!==oe||nt!==gn||pt!==Pn)&&(s.stencilFunc(oe,gn,Pn),K=oe,nt=gn,pt=Pn)},setOp:function(oe,gn,Pn){(dt!==oe||Bt!==gn||Te!==Pn)&&(s.stencilOp(oe,gn,Pn),dt=oe,Bt=gn,Te=Pn)},setLocked:function(oe){H=oe},setClear:function(oe){Be!==oe&&(s.clearStencil(oe),Be=oe)},reset:function(){H=!1,ht=null,K=null,nt=null,pt=null,dt=null,Bt=null,Te=null,Be=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,A=null,T=null,w=null,F=null,I=null,y=new It(0,0,0),R=0,b=!1,_=null,P=null,B=null,O=null,S=null;const N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let v=!1,C=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(k)[1]),v=C>=1):k.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),v=C>=2);let U=null,X={};const tt=s.getParameter(s.SCISSOR_BOX),rt=s.getParameter(s.VIEWPORT),xt=new he().fromArray(tt),q=new he().fromArray(rt);function Z(H,ht,K,nt){const pt=new Uint8Array(4),dt=s.createTexture();s.bindTexture(H,dt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<K;Bt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(ht+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return dt}const it={};it[s.TEXTURE_2D]=Z(s.TEXTURE_2D,s.TEXTURE_2D,1),it[s.TEXTURE_CUBE_MAP]=Z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[s.TEXTURE_2D_ARRAY]=Z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),it[s.TEXTURE_3D]=Z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ot(s.DEPTH_TEST),r.setFunc(hs),Yt(!1),qt(Pl),ot(s.CULL_FACE),G($n);function ot(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function yt(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function At(H,ht){return u[H]!==ht?(s.bindFramebuffer(H,ht),u[H]=ht,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ht),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ht),!0):!1}function Ft(H,ht){let K=f,nt=!1;if(H){K=d.get(ht),K===void 0&&(K=[],d.set(ht,K));const pt=H.textures;if(K.length!==pt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Bt=pt.length;dt<Bt;dt++)K[dt]=s.COLOR_ATTACHMENT0+dt;K.length=pt.length,nt=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,nt=!0);nt&&s.drawBuffers(K)}function ee(H){return g!==H?(s.useProgram(H),g=H,!0):!1}const Ot={[Ci]:s.FUNC_ADD,[Cu]:s.FUNC_SUBTRACT,[ku]:s.FUNC_REVERSE_SUBTRACT};Ot[Pu]=s.MIN,Ot[Lu]=s.MAX;const me={[Du]:s.ZERO,[Iu]:s.ONE,[Uu]:s.SRC_COLOR,[Jr]:s.SRC_ALPHA,[Hu]:s.SRC_ALPHA_SATURATE,[Bu]:s.DST_COLOR,[Fu]:s.DST_ALPHA,[Nu]:s.ONE_MINUS_SRC_COLOR,[Qr]:s.ONE_MINUS_SRC_ALPHA,[zu]:s.ONE_MINUS_DST_COLOR,[Ou]:s.ONE_MINUS_DST_ALPHA,[Gu]:s.CONSTANT_COLOR,[Vu]:s.ONE_MINUS_CONSTANT_COLOR,[Wu]:s.CONSTANT_ALPHA,[$u]:s.ONE_MINUS_CONSTANT_ALPHA};function G(H,ht,K,nt,pt,dt,Bt,Te,Be,oe){if(H===$n){x===!0&&(yt(s.BLEND),x=!1);return}if(x===!1&&(ot(s.BLEND),x=!0),H!==Ru){if(H!==p||oe!==b){if((m!==Ci||w!==Ci)&&(s.blendEquation(s.FUNC_ADD),m=Ci,w=Ci),oe)switch(H){case os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bs:s.blendFunc(s.ONE,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}A=null,T=null,F=null,I=null,y.set(0,0,0),R=0,p=H,b=oe}return}pt=pt||ht,dt=dt||K,Bt=Bt||nt,(ht!==m||pt!==w)&&(s.blendEquationSeparate(Ot[ht],Ot[pt]),m=ht,w=pt),(K!==A||nt!==T||dt!==F||Bt!==I)&&(s.blendFuncSeparate(me[K],me[nt],me[dt],me[Bt]),A=K,T=nt,F=dt,I=Bt),(Te.equals(y)===!1||Be!==R)&&(s.blendColor(Te.r,Te.g,Te.b,Be),y.copy(Te),R=Be),p=H,b=!1}function Xe(H,ht){H.side===cn?yt(s.CULL_FACE):ot(s.CULL_FACE);let K=H.side===Ye;ht&&(K=!K),Yt(K),H.blending===os&&H.transparent===!1?G($n):G(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);const nt=H.stencilWrite;a.setTest(nt),nt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ue(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(H){_!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),_=H)}function qt(H){H!==Eu?(ot(s.CULL_FACE),H!==P&&(H===Pl?s.cullFace(s.BACK):H===Au?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):yt(s.CULL_FACE),P=H}function Pt(H){H!==B&&(v&&s.lineWidth(H),B=H)}function ue(H,ht,K){H?(ot(s.POLYGON_OFFSET_FILL),(O!==ht||S!==K)&&(s.polygonOffset(ht,K),O=ht,S=K)):yt(s.POLYGON_OFFSET_FILL)}function kt(H){H?ot(s.SCISSOR_TEST):yt(s.SCISSOR_TEST)}function D(H){H===void 0&&(H=s.TEXTURE0+N-1),U!==H&&(s.activeTexture(H),U=H)}function E(H,ht,K){K===void 0&&(U===null?K=s.TEXTURE0+N-1:K=U);let nt=X[K];nt===void 0&&(nt={type:void 0,texture:void 0},X[K]=nt),(nt.type!==H||nt.texture!==ht)&&(U!==K&&(s.activeTexture(K),U=K),s.bindTexture(H,ht||it[H]),nt.type=H,nt.texture=ht)}function V(){const H=X[U];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xt(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _t(H){xt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),xt.copy(H))}function ut(H){q.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),q.copy(H))}function Zt(H,ht){let K=c.get(ht);K===void 0&&(K=new WeakMap,c.set(ht,K));let nt=K.get(H);nt===void 0&&(nt=s.getUniformBlockIndex(ht,H.name),K.set(H,nt))}function Gt(H,ht){const nt=c.get(ht).get(H);l.get(ht)!==nt&&(s.uniformBlockBinding(ht,nt,H.__bindingPointIndex),l.set(ht,nt))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},U=null,X={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,A=null,T=null,w=null,F=null,I=null,y=new It(0,0,0),R=0,b=!1,_=null,P=null,B=null,O=null,S=null,xt.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ot,disable:yt,bindFramebuffer:At,drawBuffers:Ft,useProgram:ee,setBlending:G,setMaterial:Xe,setFlipSided:Yt,setCullFace:qt,setLineWidth:Pt,setPolygonOffset:ue,setScissorTest:kt,activeTexture:D,bindTexture:E,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:et,texImage2D:gt,texImage3D:Ct,updateUBOMapping:Zt,uniformBlockBinding:Gt,texStorage2D:Xt,texStorage3D:st,texSubImage2D:J,texSubImage3D:vt,compressedTexSubImage2D:ct,compressedTexSubImage3D:mt,scissor:_t,viewport:ut,reset:ge}}function Ac(s,t,e,n){const i=ag(n);switch(e){case bh:return s*t;case Sh:return s*t;case Th:return s*t*2;case er:return s*t/i.components*i.byteLength;case tl:return s*t/i.components*i.byteLength;case Eh:return s*t*2/i.components*i.byteLength;case el:return s*t*2/i.components*i.byteLength;case Mh:return s*t*3/i.components*i.byteLength;case Sn:return s*t*4/i.components*i.byteLength;case nl:return s*t*4/i.components*i.byteLength;case No:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ua:case fa:return Math.max(s,16)*Math.max(t,8)/4;case ha:case da:return Math.max(s,8)*Math.max(t,8)/2;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case zo:case Pa:case La:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ah:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ia:case Ua:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ag(s){switch(s){case jn:case _h:return{byteLength:1,components:1};case zs:case yh:case Xn:return{byteLength:2,components:1};case Ja:case Qa:return{byteLength:2,components:4};case Di:case Za:case Mn:return{byteLength:4,components:1};case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function lg(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return f?new OffscreenCanvas(D,E):$o("canvas")}function x(D,E,V){let Q=1;const et=kt(D);if((et.width>V||et.height>V)&&(Q=V/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(Q*et.width),vt=Math.floor(Q*et.height);u===void 0&&(u=g(J,vt));const ct=E?g(J,vt):u;return ct.width=J,ct.height=vt,ct.getContext("2d").drawImage(D,0,0,J,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+vt+")."),ct}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(D,E,V,Q,et=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=E;if(E===s.RED&&(V===s.FLOAT&&(J=s.R32F),V===s.HALF_FLOAT&&(J=s.R16F),V===s.UNSIGNED_BYTE&&(J=s.R8)),E===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.R8UI),V===s.UNSIGNED_SHORT&&(J=s.R16UI),V===s.UNSIGNED_INT&&(J=s.R32UI),V===s.BYTE&&(J=s.R8I),V===s.SHORT&&(J=s.R16I),V===s.INT&&(J=s.R32I)),E===s.RG&&(V===s.FLOAT&&(J=s.RG32F),V===s.HALF_FLOAT&&(J=s.RG16F),V===s.UNSIGNED_BYTE&&(J=s.RG8)),E===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RG8UI),V===s.UNSIGNED_SHORT&&(J=s.RG16UI),V===s.UNSIGNED_INT&&(J=s.RG32UI),V===s.BYTE&&(J=s.RG8I),V===s.SHORT&&(J=s.RG16I),V===s.INT&&(J=s.RG32I)),E===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGB8UI),V===s.UNSIGNED_SHORT&&(J=s.RGB16UI),V===s.UNSIGNED_INT&&(J=s.RGB32UI),V===s.BYTE&&(J=s.RGB8I),V===s.SHORT&&(J=s.RGB16I),V===s.INT&&(J=s.RGB32I)),E===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),V===s.UNSIGNED_INT&&(J=s.RGBA32UI),V===s.BYTE&&(J=s.RGBA8I),V===s.SHORT&&(J=s.RGBA16I),V===s.INT&&(J=s.RGBA32I)),E===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),E===s.RGBA){const vt=et?nr:Jt.getTransfer(Q);V===s.FLOAT&&(J=s.RGBA32F),V===s.HALF_FLOAT&&(J=s.RGBA16F),V===s.UNSIGNED_BYTE&&(J=vt===ae?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function w(D,E){let V;return D?E===null||E===Di||E===fs?V=s.DEPTH24_STENCIL8:E===Mn?V=s.DEPTH32F_STENCIL8:E===zs&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Di||E===fs?V=s.DEPTH_COMPONENT24:E===Mn?V=s.DEPTH_COMPONENT32F:E===zs&&(V=s.DEPTH_COMPONENT16),V}function F(D,E){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==hn&&D.minFilter!==fn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function I(D){const E=D.target;E.removeEventListener("dispose",I),R(E),E.isVideoTexture&&h.delete(E)}function y(D){const E=D.target;E.removeEventListener("dispose",y),_(E)}function R(D){const E=n.get(D);if(E.__webglInit===void 0)return;const V=D.source,Q=d.get(V);if(Q){const et=Q[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(D),Object.keys(Q).length===0&&d.delete(V)}n.remove(D)}function b(D){const E=n.get(D);s.deleteTexture(E.__webglTexture);const V=D.source,Q=d.get(V);delete Q[E.__cacheKey],r.memory.textures--}function _(D){const E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let et=0;et<E.__webglFramebuffer[Q].length;et++)s.deleteFramebuffer(E.__webglFramebuffer[Q][et]);else s.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=D.textures;for(let Q=0,et=V.length;Q<et;Q++){const J=n.get(V[Q]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),r.memory.textures--),n.remove(V[Q])}n.remove(D)}let P=0;function B(){P=0}function O(){const D=P;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),P+=1,D}function S(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function N(D,E){const V=n.get(D);if(D.isVideoTexture&&Pt(D),D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){const Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(V,D,E);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+E)}function v(D,E){const V=n.get(D);if(D.version>0&&V.__version!==D.version){q(V,D,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+E)}function C(D,E){const V=n.get(D);if(D.version>0&&V.__version!==D.version){q(V,D,E);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+E)}function k(D,E){const V=n.get(D);if(D.version>0&&V.__version!==D.version){Z(V,D,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+E)}const U={[Vo]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[ca]:s.MIRRORED_REPEAT},X={[hn]:s.NEAREST,[ju]:s.NEAREST_MIPMAP_NEAREST,[eo]:s.NEAREST_MIPMAP_LINEAR,[fn]:s.LINEAR,[ar]:s.LINEAR_MIPMAP_NEAREST,[Pi]:s.LINEAR_MIPMAP_LINEAR},tt={[Qu]:s.NEVER,[od]:s.ALWAYS,[td]:s.LESS,[Ch]:s.LEQUAL,[ed]:s.EQUAL,[sd]:s.GEQUAL,[nd]:s.GREATER,[id]:s.NOTEQUAL};function rt(D,E){if(E.type===Mn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===fn||E.magFilter===ar||E.magFilter===eo||E.magFilter===Pi||E.minFilter===fn||E.minFilter===ar||E.minFilter===eo||E.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,U[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,U[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,U[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,X[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,X[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,tt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===hn||E.minFilter!==eo&&E.minFilter!==Pi||E.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function xt(D,E){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",I));const Q=E.source;let et=d.get(Q);et===void 0&&(et={},d.set(Q,et));const J=S(E);if(J!==D.__cacheKey){et[J]===void 0&&(et[J]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,V=!0),et[J].usedTimes++;const vt=et[D.__cacheKey];vt!==void 0&&(et[D.__cacheKey].usedTimes--,vt.usedTimes===0&&b(E)),D.__cacheKey=J,D.__webglTexture=et[J].texture}return V}function q(D,E,V){let Q=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=s.TEXTURE_3D);const et=xt(D,E),J=E.source;e.bindTexture(Q,D.__webglTexture,s.TEXTURE0+V);const vt=n.get(J);if(J.version!==vt.__version||et===!0){e.activeTexture(s.TEXTURE0+V);const ct=Jt.getPrimaries(Jt.workingColorSpace),mt=E.colorSpace===li?null:Jt.getPrimaries(E.colorSpace),Xt=E.colorSpace===li||ct===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let st=x(E.image,!1,i.maxTextureSize);st=ue(E,st);const gt=o.convert(E.format,E.colorSpace),Ct=o.convert(E.type);let _t=T(E.internalFormat,gt,Ct,E.colorSpace,E.isVideoTexture);rt(Q,E);let ut;const Zt=E.mipmaps,Gt=E.isVideoTexture!==!0,ge=vt.__version===void 0||et===!0,H=J.dataReady,ht=F(E,st);if(E.isDepthTexture)_t=w(E.format===ps,E.type),ge&&(Gt?e.texStorage2D(s.TEXTURE_2D,1,_t,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,_t,st.width,st.height,0,gt,Ct,null));else if(E.isDataTexture)if(Zt.length>0){Gt&&ge&&e.texStorage2D(s.TEXTURE_2D,ht,_t,Zt[0].width,Zt[0].height);for(let K=0,nt=Zt.length;K<nt;K++)ut=Zt[K],Gt?H&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,ut.width,ut.height,gt,Ct,ut.data):e.texImage2D(s.TEXTURE_2D,K,_t,ut.width,ut.height,0,gt,Ct,ut.data);E.generateMipmaps=!1}else Gt?(ge&&e.texStorage2D(s.TEXTURE_2D,ht,_t,st.width,st.height),H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,gt,Ct,st.data)):e.texImage2D(s.TEXTURE_2D,0,_t,st.width,st.height,0,gt,Ct,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Gt&&ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ht,_t,Zt[0].width,Zt[0].height,st.depth);for(let K=0,nt=Zt.length;K<nt;K++)if(ut=Zt[K],E.format!==Sn)if(gt!==null)if(Gt){if(H)if(E.layerUpdates.size>0){const pt=Ac(ut.width,ut.height,E.format,E.type);for(const dt of E.layerUpdates){const Bt=ut.data.subarray(dt*pt/ut.data.BYTES_PER_ELEMENT,(dt+1)*pt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,dt,ut.width,ut.height,1,gt,Bt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,ut.width,ut.height,st.depth,gt,ut.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,_t,ut.width,ut.height,st.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?H&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,ut.width,ut.height,st.depth,gt,Ct,ut.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,_t,ut.width,ut.height,st.depth,0,gt,Ct,ut.data)}else{Gt&&ge&&e.texStorage2D(s.TEXTURE_2D,ht,_t,Zt[0].width,Zt[0].height);for(let K=0,nt=Zt.length;K<nt;K++)ut=Zt[K],E.format!==Sn?gt!==null?Gt?H&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,ut.width,ut.height,gt,ut.data):e.compressedTexImage2D(s.TEXTURE_2D,K,_t,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?H&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,ut.width,ut.height,gt,Ct,ut.data):e.texImage2D(s.TEXTURE_2D,K,_t,ut.width,ut.height,0,gt,Ct,ut.data)}else if(E.isDataArrayTexture)if(Gt){if(ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ht,_t,st.width,st.height,st.depth),H)if(E.layerUpdates.size>0){const K=Ac(st.width,st.height,E.format,E.type);for(const nt of E.layerUpdates){const pt=st.data.subarray(nt*K/st.data.BYTES_PER_ELEMENT,(nt+1)*K/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,st.width,st.height,1,gt,Ct,pt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,gt,Ct,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,_t,st.width,st.height,st.depth,0,gt,Ct,st.data);else if(E.isData3DTexture)Gt?(ge&&e.texStorage3D(s.TEXTURE_3D,ht,_t,st.width,st.height,st.depth),H&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,gt,Ct,st.data)):e.texImage3D(s.TEXTURE_3D,0,_t,st.width,st.height,st.depth,0,gt,Ct,st.data);else if(E.isFramebufferTexture){if(ge)if(Gt)e.texStorage2D(s.TEXTURE_2D,ht,_t,st.width,st.height);else{let K=st.width,nt=st.height;for(let pt=0;pt<ht;pt++)e.texImage2D(s.TEXTURE_2D,pt,_t,K,nt,0,gt,Ct,null),K>>=1,nt>>=1}}else if(Zt.length>0){if(Gt&&ge){const K=kt(Zt[0]);e.texStorage2D(s.TEXTURE_2D,ht,_t,K.width,K.height)}for(let K=0,nt=Zt.length;K<nt;K++)ut=Zt[K],Gt?H&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,gt,Ct,ut):e.texImage2D(s.TEXTURE_2D,K,_t,gt,Ct,ut);E.generateMipmaps=!1}else if(Gt){if(ge){const K=kt(st);e.texStorage2D(s.TEXTURE_2D,ht,_t,K.width,K.height)}H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Ct,st)}else e.texImage2D(s.TEXTURE_2D,0,_t,gt,Ct,st);p(E)&&m(Q),vt.__version=J.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Z(D,E,V){if(E.image.length!==6)return;const Q=xt(D,E),et=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+V);const J=n.get(et);if(et.version!==J.__version||Q===!0){e.activeTexture(s.TEXTURE0+V);const vt=Jt.getPrimaries(Jt.workingColorSpace),ct=E.colorSpace===li?null:Jt.getPrimaries(E.colorSpace),mt=E.colorSpace===li||vt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Xt=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,gt=[];for(let nt=0;nt<6;nt++)!Xt&&!st?gt[nt]=x(E.image[nt],!0,i.maxCubemapSize):gt[nt]=st?E.image[nt].image:E.image[nt],gt[nt]=ue(E,gt[nt]);const Ct=gt[0],_t=o.convert(E.format,E.colorSpace),ut=o.convert(E.type),Zt=T(E.internalFormat,_t,ut,E.colorSpace),Gt=E.isVideoTexture!==!0,ge=J.__version===void 0||Q===!0,H=et.dataReady;let ht=F(E,Ct);rt(s.TEXTURE_CUBE_MAP,E);let K;if(Xt){Gt&&ge&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Zt,Ct.width,Ct.height);for(let nt=0;nt<6;nt++){K=gt[nt].mipmaps;for(let pt=0;pt<K.length;pt++){const dt=K[pt];E.format!==Sn?_t!==null?Gt?H&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,0,0,dt.width,dt.height,_t,dt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,Zt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,0,0,dt.width,dt.height,_t,ut,dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,Zt,dt.width,dt.height,0,_t,ut,dt.data)}}}else{if(K=E.mipmaps,Gt&&ge){K.length>0&&ht++;const nt=kt(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(st){Gt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,gt[nt].width,gt[nt].height,_t,ut,gt[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,gt[nt].width,gt[nt].height,0,_t,ut,gt[nt].data);for(let pt=0;pt<K.length;pt++){const Bt=K[pt].image[nt].image;Gt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,0,0,Bt.width,Bt.height,_t,ut,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,Zt,Bt.width,Bt.height,0,_t,ut,Bt.data)}}else{Gt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,_t,ut,gt[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,_t,ut,gt[nt]);for(let pt=0;pt<K.length;pt++){const dt=K[pt];Gt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,0,0,_t,ut,dt.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,Zt,_t,ut,dt.image[nt])}}}p(E)&&m(s.TEXTURE_CUBE_MAP),J.__version=et.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function it(D,E,V,Q,et,J){const vt=o.convert(V.format,V.colorSpace),ct=o.convert(V.type),mt=T(V.internalFormat,vt,ct,V.colorSpace),Xt=n.get(E),st=n.get(V);if(st.__renderTarget=E,!Xt.__hasExternalTextures){const gt=Math.max(1,E.width>>J),Ct=Math.max(1,E.height>>J);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,J,mt,gt,Ct,E.depth,0,vt,ct,null):e.texImage2D(et,J,mt,gt,Ct,0,vt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),qt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,et,st.__webglTexture,0,Yt(E)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,et,st.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(D,E,V){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){const Q=E.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,J=w(E.stencilBuffer,et),vt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=Yt(E);qt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,J,E.width,E.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,J,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,J,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,D)}else{const Q=E.textures;for(let et=0;et<Q.length;et++){const J=Q[et],vt=o.convert(J.format,J.colorSpace),ct=o.convert(J.type),mt=T(J.internalFormat,vt,ct,J.colorSpace),Xt=Yt(E);V&&qt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,mt,E.width,E.height):qt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,mt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,mt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);const et=Q.__webglTexture,J=Yt(E);if(E.depthTexture.format===rs)qt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(E.depthTexture.format===ps)qt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function At(D){const E=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const Q=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){const et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=Q}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");yt(E.__webglFramebuffer,D)}else if(V){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=s.createRenderbuffer(),ot(E.__webglDepthbuffer[Q],D,!1);else{const et=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ot(E.__webglDepthbuffer,D,!1);else{const Q=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(D,E,V){const Q=n.get(D);E!==void 0&&it(Q.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&At(D)}function ee(D){const E=D.texture,V=n.get(D),Q=n.get(E);D.addEventListener("dispose",y);const et=D.textures,J=D.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=E.version,r.memory.textures++),J){V.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[ct]=[];for(let mt=0;mt<E.mipmaps.length;mt++)V.__webglFramebuffer[ct][mt]=s.createFramebuffer()}else V.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let ct=0;ct<E.mipmaps.length;ct++)V.__webglFramebuffer[ct]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(vt)for(let ct=0,mt=et.length;ct<mt;ct++){const Xt=n.get(et[ct]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),r.memory.textures++)}if(D.samples>0&&qt(D)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ct=0;ct<et.length;ct++){const mt=et[ct];V.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ct]);const Xt=o.convert(mt.format,mt.colorSpace),st=o.convert(mt.type),gt=T(mt.internalFormat,Xt,st,mt.colorSpace,D.isXRRenderTarget===!0),Ct=Yt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,gt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,V.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),rt(s.TEXTURE_CUBE_MAP,E);for(let ct=0;ct<6;ct++)if(E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)it(V.__webglFramebuffer[ct][mt],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt);else it(V.__webglFramebuffer[ct],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);p(E)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ct=0,mt=et.length;ct<mt;ct++){const Xt=et[ct],st=n.get(Xt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),rt(s.TEXTURE_2D,Xt),it(V.__webglFramebuffer,D,Xt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),p(Xt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ct=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,Q.__webglTexture),rt(ct,E),E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)it(V.__webglFramebuffer[mt],D,E,s.COLOR_ATTACHMENT0,ct,mt);else it(V.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,ct,0);p(E)&&m(ct),e.unbindTexture()}D.depthBuffer&&At(D)}function Ot(D){const E=D.textures;for(let V=0,Q=E.length;V<Q;V++){const et=E[V];if(p(et)){const J=A(D),vt=n.get(et).__webglTexture;e.bindTexture(J,vt),m(J),e.unbindTexture()}}}const me=[],G=[];function Xe(D){if(D.samples>0){if(qt(D)===!1){const E=D.textures,V=D.width,Q=D.height;let et=s.COLOR_BUFFER_BIT;const J=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(D),ct=E.length>1;if(ct)for(let mt=0;mt<E.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let mt=0;mt<E.length;mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);const Xt=n.get(E[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,V,Q,0,0,V,Q,et,s.NEAREST),l===!0&&(me.length=0,G.length=0,me.push(s.COLOR_ATTACHMENT0+mt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(me.push(J),G.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,G)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let mt=0;mt<E.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);const Xt=n.get(E[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Yt(D){return Math.min(i.maxSamples,D.samples)}function qt(D){const E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Pt(D){const E=r.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function ue(D,E){const V=D.colorSpace,Q=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==vs&&V!==li&&(Jt.getTransfer(V)===ae?(Q!==Sn||et!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function kt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=N,this.setTexture2DArray=v,this.setTexture3D=C,this.setTextureCube=k,this.rebindTextures=Ft,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=it,this.useMultisampledRTT=qt}function cg(s,t){function e(n,i=li){let o;const r=Jt.getTransfer(i);if(n===jn)return s.UNSIGNED_BYTE;if(n===Ja)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return s.BYTE;if(n===yh)return s.SHORT;if(n===zs)return s.UNSIGNED_SHORT;if(n===Za)return s.INT;if(n===Di)return s.UNSIGNED_INT;if(n===Mn)return s.FLOAT;if(n===Xn)return s.HALF_FLOAT;if(n===bh)return s.ALPHA;if(n===Mh)return s.RGB;if(n===Sn)return s.RGBA;if(n===Sh)return s.LUMINANCE;if(n===Th)return s.LUMINANCE_ALPHA;if(n===rs)return s.DEPTH_COMPONENT;if(n===ps)return s.DEPTH_STENCIL;if(n===er)return s.RED;if(n===tl)return s.RED_INTEGER;if(n===Eh)return s.RG;if(n===el)return s.RG_INTEGER;if(n===nl)return s.RGBA_INTEGER;if(n===No||n===Fo||n===Oo||n===Bo)if(r===ae)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===No)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===No)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===ua||n===da||n===fa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ha)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===ga)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===pa||n===ma)return r===ae?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ga)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===va||n===xa||n===_a||n===ya||n===wa||n===ba||n===Ma||n===Sa||n===Ta||n===Ea||n===Aa||n===Ra||n===Ca||n===ka)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===va)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ya)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ta)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ra)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return r===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===Pa||n===La)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===zo)return r===ae?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ah||n===Da||n===Ia||n===Ua)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===zo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ua)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class hg extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Me extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ug={type:"move"};class Nr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fg=`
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

}`;class pg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new We,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Oe({vertexShader:dg,fragmentShader:fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mg extends xs{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new pg,p=e.getContextAttributes();let m=null,A=null;const T=[],w=[],F=new Ut;let I=null;const y=new ln;y.viewport=new he;const R=new ln;R.viewport=new he;const b=[y,R],_=new hg;let P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=T[q];return Z===void 0&&(Z=new Nr,T[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=T[q];return Z===void 0&&(Z=new Nr,T[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=T[q];return Z===void 0&&(Z=new Nr,T[q]=Z),Z.getHandSpace()};function O(q){const Z=w.indexOf(q.inputSource);if(Z===-1)return;const it=T[Z];it!==void 0&&(it.update(q.inputSource,q.frame,c||r),it.dispatchEvent({type:q.type,data:q.inputSource}))}function S(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",S),i.removeEventListener("inputsourceschange",N);for(let q=0;q<T.length;q++){const Z=w[q];Z!==null&&(w[q]=null,T[q].disconnect(Z))}P=null,B=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,i=null,A=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",S),i.addEventListener("inputsourceschange",N),p.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(F),i.renderState.layers===void 0){const Z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Z=null,it=null,ot=null;p.depth&&(ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=p.stencil?ps:rs,it=p.stencil?fs:Di);const yt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:o};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new Tn(d.textureWidth,d.textureHeight,{format:Sn,type:jn,depthTexture:new Hh(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),xt.setContext(i),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(q){for(let Z=0;Z<q.removed.length;Z++){const it=q.removed[Z],ot=w.indexOf(it);ot>=0&&(w[ot]=null,T[ot].disconnect(it))}for(let Z=0;Z<q.added.length;Z++){const it=q.added[Z];let ot=w.indexOf(it);if(ot===-1){for(let At=0;At<T.length;At++)if(At>=w.length){w.push(it),ot=At;break}else if(w[At]===null){w[At]=it,ot=At;break}if(ot===-1)break}const yt=T[ot];yt&&yt.connect(it)}}const v=new z,C=new z;function k(q,Z,it){v.setFromMatrixPosition(Z.matrixWorld),C.setFromMatrixPosition(it.matrixWorld);const ot=v.distanceTo(C),yt=Z.projectionMatrix.elements,At=it.projectionMatrix.elements,Ft=yt[14]/(yt[10]-1),ee=yt[14]/(yt[10]+1),Ot=(yt[9]+1)/yt[5],me=(yt[9]-1)/yt[5],G=(yt[8]-1)/yt[0],Xe=(At[8]+1)/At[0],Yt=Ft*G,qt=Ft*Xe,Pt=ot/(-G+Xe),ue=Pt*-G;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ue),q.translateZ(Pt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),yt[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const kt=Ft+Pt,D=ee+Pt,E=Yt-ue,V=qt+(ot-ue),Q=Ot*ee/D*kt,et=me*ee/D*kt;q.projectionMatrix.makePerspective(E,V,Q,et,kt,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function U(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let Z=q.near,it=q.far;x.texture!==null&&(x.depthNear>0&&(Z=x.depthNear),x.depthFar>0&&(it=x.depthFar)),_.near=R.near=y.near=Z,_.far=R.far=y.far=it,(P!==_.near||B!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),P=_.near,B=_.far),y.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,_.layers.mask=y.layers.mask|R.layers.mask;const ot=q.parent,yt=_.cameras;U(_,ot);for(let At=0;At<yt.length;At++)U(yt[At],ot);yt.length===2?k(_,y,R):_.projectionMatrix.copy(y.projectionMatrix),X(q,_,ot)};function X(q,Z,it){it===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(it.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Na*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let tt=null;function rt(q,Z){if(h=Z.getViewerPose(c||r),g=Z,h!==null){const it=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let ot=!1;it.length!==_.cameras.length&&(_.cameras.length=0,ot=!0);for(let At=0;At<it.length;At++){const Ft=it[At];let ee=null;if(f!==null)ee=f.getViewport(Ft);else{const me=u.getViewSubImage(d,Ft);ee=me.viewport,At===0&&(t.setRenderTargetTextures(A,me.colorTexture,d.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(A))}let Ot=b[At];Ot===void 0&&(Ot=new ln,Ot.layers.enable(At),Ot.viewport=new he,b[At]=Ot),Ot.matrix.fromArray(Ft.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Ft.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(ee.x,ee.y,ee.width,ee.height),At===0&&(_.matrix.copy(Ot.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ot===!0&&_.cameras.push(Ot)}const yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const At=u.getDepthInformation(it[0]);At&&At.isValid&&At.texture&&x.init(t,At,i.renderState)}}for(let it=0;it<T.length;it++){const ot=w[it],yt=T[it];ot!==null&&yt!==void 0&&yt.update(ot,Z,c||r)}tt&&tt(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const xt=new zh;xt.setAnimationLoop(rt),this.setAnimationLoop=function(q){tt=q},this.dispose=function(){}}}const bi=new mn,gg=new Qt;function vg(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Fh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,A,T,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,A,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ye&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ye&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const A=t.get(m),T=A.envMap,w=A.envMapRotation;T&&(p.envMap.value=T,bi.copy(w),bi.x*=-1,bi.y*=-1,bi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),p.envMapRotation.value.setFromMatrix4(gg.makeRotationFromEuler(bi)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,A,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*A,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,A){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ye&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const A=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function xg(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,T){const w=T.program;n.uniformBlockBinding(A,w)}function c(A,T){let w=i[A.id];w===void 0&&(g(A),w=h(A),i[A.id]=w,A.addEventListener("dispose",p));const F=T.program;n.updateUBOMapping(A,F);const I=t.render.frame;o[A.id]!==I&&(d(A),o[A.id]=I)}function h(A){const T=u();A.__bindingPointIndex=T;const w=s.createBuffer(),F=A.__size,I=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,F,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,w),w}function u(){for(let A=0;A<a;A++)if(r.indexOf(A)===-1)return r.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const T=i[A.id],w=A.uniforms,F=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let I=0,y=w.length;I<y;I++){const R=Array.isArray(w[I])?w[I]:[w[I]];for(let b=0,_=R.length;b<_;b++){const P=R[b];if(f(P,I,b,F)===!0){const B=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let S=0;for(let N=0;N<O.length;N++){const v=O[N],C=x(v);typeof v=="number"||typeof v=="boolean"?(P.__data[0]=v,s.bufferSubData(s.UNIFORM_BUFFER,B+S,P.__data)):v.isMatrix3?(P.__data[0]=v.elements[0],P.__data[1]=v.elements[1],P.__data[2]=v.elements[2],P.__data[3]=0,P.__data[4]=v.elements[3],P.__data[5]=v.elements[4],P.__data[6]=v.elements[5],P.__data[7]=0,P.__data[8]=v.elements[6],P.__data[9]=v.elements[7],P.__data[10]=v.elements[8],P.__data[11]=0):(v.toArray(P.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(A,T,w,F){const I=A.value,y=T+"_"+w;if(F[y]===void 0)return typeof I=="number"||typeof I=="boolean"?F[y]=I:F[y]=I.clone(),!0;{const R=F[y];if(typeof I=="number"||typeof I=="boolean"){if(R!==I)return F[y]=I,!0}else if(R.equals(I)===!1)return R.copy(I),!0}return!1}function g(A){const T=A.uniforms;let w=0;const F=16;for(let y=0,R=T.length;y<R;y++){const b=Array.isArray(T[y])?T[y]:[T[y]];for(let _=0,P=b.length;_<P;_++){const B=b[_],O=Array.isArray(B.value)?B.value:[B.value];for(let S=0,N=O.length;S<N;S++){const v=O[S],C=x(v),k=w%F,U=k%C.boundary,X=k+U;w+=U,X!==0&&F-X<C.storage&&(w+=F-X),B.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=w,w+=C.storage}}}const I=w%F;return I>0&&(w+=F-I),A.__size=w,A.__cache={},this}function x(A){const T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=48,T.storage=48):A.isMatrix4?(T.boundary=64,T.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),T}function p(A){const T=A.target;T.removeEventListener("dispose",p);const w=r.indexOf(T.__bindingPointIndex);r.splice(w,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete o[T.id]}function m(){for(const A in i)s.deleteBuffer(i[A]);r=[],i={},o={}}return{bind:l,update:c,dispose:m}}class _g{constructor(t={}){const{canvas:e=ad(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const A=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=ui,this.toneMappingExposure=1;const w=this;let F=!1,I=0,y=0,R=null,b=-1,_=null;const P=new he,B=new he;let O=null;const S=new It(0);let N=0,v=e.width,C=e.height,k=1,U=null,X=null;const tt=new he(0,0,v,C),rt=new he(0,0,v,C);let xt=!1;const q=new sl;let Z=!1,it=!1;const ot=new Qt,yt=new Qt,At=new z,Ft=new he,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function me(){return R===null?k:1}let G=n;function Xe(L,W){return e.getContext(L,W)}try{const L={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ja}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),G===null){const W="webgl2";if(G=Xe(W,L),G===null)throw Xe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Yt,qt,Pt,ue,kt,D,E,V,Q,et,J,vt,ct,mt,Xt,st,gt,Ct,_t,ut,Zt,Gt,ge,H;function ht(){Yt=new Sm(G),Yt.init(),Gt=new cg(G,Yt),qt=new xm(G,Yt,t,Gt),Pt=new rg(G,Yt),qt.reverseDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),ue=new Am(G),kt=new $0,D=new lg(G,Yt,Pt,kt,qt,Gt,ue),E=new ym(w),V=new Mm(w),Q=new Dd(G),ge=new gm(G,Q),et=new Tm(G,Q,ue,ge),J=new Cm(G,et,Q,ue),_t=new Rm(G,qt,D),st=new _m(kt),vt=new W0(w,E,V,Yt,qt,ge,st),ct=new vg(w,kt),mt=new q0,Xt=new Q0(Yt),Ct=new mm(w,E,V,Pt,J,f,l),gt=new sg(w,J,qt),H=new xg(G,ue,qt,Pt),ut=new vm(G,Yt,ue),Zt=new Em(G,Yt,ue),ue.programs=vt.programs,w.capabilities=qt,w.extensions=Yt,w.properties=kt,w.renderLists=mt,w.shadowMap=gt,w.state=Pt,w.info=ue}ht();const K=new mg(w,G);this.xr=K,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const L=Yt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Yt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(v,C,!1))},this.getSize=function(L){return L.set(v,C)},this.setSize=function(L,W,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}v=L,C=W,e.width=Math.floor(L*k),e.height=Math.floor(W*k),Y===!0&&(e.style.width=L+"px",e.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(v*k,C*k).floor()},this.setDrawingBufferSize=function(L,W,Y){v=L,C=W,k=Y,e.width=Math.floor(L*Y),e.height=Math.floor(W*Y),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(tt)},this.setViewport=function(L,W,Y,j){L.isVector4?tt.set(L.x,L.y,L.z,L.w):tt.set(L,W,Y,j),Pt.viewport(P.copy(tt).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(rt)},this.setScissor=function(L,W,Y,j){L.isVector4?rt.set(L.x,L.y,L.z,L.w):rt.set(L,W,Y,j),Pt.scissor(B.copy(rt).multiplyScalar(k).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(L){Pt.setScissorTest(xt=L)},this.setOpaqueSort=function(L){U=L},this.setTransparentSort=function(L){X=L},this.getClearColor=function(L){return L.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(L=!0,W=!0,Y=!0){let j=0;if(L){let $=!1;if(R!==null){const at=R.texture.format;$=at===nl||at===el||at===tl}if($){const at=R.texture.type,ft=at===jn||at===Di||at===zs||at===fs||at===Ja||at===Qa,wt=Ct.getClearColor(),bt=Ct.getClearAlpha(),Nt=wt.r,zt=wt.g,Mt=wt.b;ft?(g[0]=Nt,g[1]=zt,g[2]=Mt,g[3]=bt,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=Nt,x[1]=zt,x[2]=Mt,x[3]=bt,G.clearBufferiv(G.COLOR,0,x))}else j|=G.COLOR_BUFFER_BIT}W&&(j|=G.DEPTH_BUFFER_BIT),Y&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),mt.dispose(),Xt.dispose(),kt.dispose(),E.dispose(),V.dispose(),J.dispose(),ge.dispose(),H.dispose(),vt.dispose(),K.dispose(),K.removeEventListener("sessionstart",xl),K.removeEventListener("sessionend",_l),gi.stop()};function nt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const L=ue.autoReset,W=gt.enabled,Y=gt.autoUpdate,j=gt.needsUpdate,$=gt.type;ht(),ue.autoReset=L,gt.enabled=W,gt.autoUpdate=Y,gt.needsUpdate=j,gt.type=$}function dt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Bt(L){const W=L.target;W.removeEventListener("dispose",Bt),Te(W)}function Te(L){Be(L),kt.remove(L)}function Be(L){const W=kt.get(L).programs;W!==void 0&&(W.forEach(function(Y){vt.releaseProgram(Y)}),L.isShaderMaterial&&vt.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,Y,j,$,at){W===null&&(W=ee);const ft=$.isMesh&&$.matrixWorld.determinant()<0,wt=cu(L,W,Y,j,$);Pt.setMaterial(j,ft);let bt=Y.index,Nt=1;if(j.wireframe===!0){if(bt=et.getWireframeAttribute(Y),bt===void 0)return;Nt=2}const zt=Y.drawRange,Mt=Y.attributes.position;let te=zt.start*Nt,ve=(zt.start+zt.count)*Nt;at!==null&&(te=Math.max(te,at.start*Nt),ve=Math.min(ve,(at.start+at.count)*Nt)),bt!==null?(te=Math.max(te,0),ve=Math.min(ve,bt.count)):Mt!=null&&(te=Math.max(te,0),ve=Math.min(ve,Mt.count));const ye=ve-te;if(ye<0||ye===1/0)return;ge.setup($,j,wt,Y,bt);let Ke,ie=ut;if(bt!==null&&(Ke=Q.get(bt),ie=Zt,ie.setIndex(Ke)),$.isMesh)j.wireframe===!0?(Pt.setLineWidth(j.wireframeLinewidth*me()),ie.setMode(G.LINES)):ie.setMode(G.TRIANGLES);else if($.isLine){let Tt=j.linewidth;Tt===void 0&&(Tt=1),Pt.setLineWidth(Tt*me()),$.isLineSegments?ie.setMode(G.LINES):$.isLineLoop?ie.setMode(G.LINE_LOOP):ie.setMode(G.LINE_STRIP)}else $.isPoints?ie.setMode(G.POINTS):$.isSprite&&ie.setMode(G.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ie.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ie.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Tt=$._multiDrawStarts,Ln=$._multiDrawCounts,se=$._multiDrawCount,vn=bt?Q.get(bt).bytesPerElement:1,Bi=kt.get(j).currentProgram.getUniforms();for(let nn=0;nn<se;nn++)Bi.setValue(G,"_gl_DrawID",nn),ie.render(Tt[nn]/vn,Ln[nn])}else if($.isInstancedMesh)ie.renderInstances(te,ye,$.count);else if(Y.isInstancedBufferGeometry){const Tt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ln=Math.min(Y.instanceCount,Tt);ie.renderInstances(te,ye,Ln)}else ie.render(te,ye)};function oe(L,W,Y){L.transparent===!0&&L.side===cn&&L.forceSinglePass===!1?(L.side=Ye,L.needsUpdate=!0,to(L,W,Y),L.side=pi,L.needsUpdate=!0,to(L,W,Y),L.side=cn):to(L,W,Y)}this.compile=function(L,W,Y=null){Y===null&&(Y=L),m=Xt.get(Y),m.init(W),T.push(m),Y.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),L!==Y&&L.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();const j=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const at=$.material;if(at)if(Array.isArray(at))for(let ft=0;ft<at.length;ft++){const wt=at[ft];oe(wt,Y,$),j.add(wt)}else oe(at,Y,$),j.add(at)}),T.pop(),m=null,j},this.compileAsync=function(L,W,Y=null){const j=this.compile(L,W,Y);return new Promise($=>{function at(){if(j.forEach(function(ft){kt.get(ft).currentProgram.isReady()&&j.delete(ft)}),j.size===0){$(L);return}setTimeout(at,10)}Yt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let gn=null;function Pn(L){gn&&gn(L)}function xl(){gi.stop()}function _l(){gi.start()}const gi=new zh;gi.setAnimationLoop(Pn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(L){gn=L,K.setAnimationLoop(L),L===null?gi.stop():gi.start()},K.addEventListener("sessionstart",xl),K.addEventListener("sessionend",_l),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(W),W=K.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,W,R),m=Xt.get(L,T.length),m.init(W),T.push(m),yt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),q.setFromProjectionMatrix(yt),it=this.localClippingEnabled,Z=st.init(this.clippingPlanes,it),p=mt.get(L,A.length),p.init(),A.push(p),K.enabled===!0&&K.isPresenting===!0){const at=w.xr.getDepthSensingMesh();at!==null&&or(at,W,-1/0,w.sortObjects)}or(L,W,0,w.sortObjects),p.finish(),w.sortObjects===!0&&p.sort(U,X),Ot=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ot&&Ct.addToRenderList(p,L),this.info.render.frame++,Z===!0&&st.beginShadows();const Y=m.state.shadowsArray;gt.render(Y,L,W),Z===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=p.opaque,$=p.transmissive;if(m.setupLights(),W.isArrayCamera){const at=W.cameras;if($.length>0)for(let ft=0,wt=at.length;ft<wt;ft++){const bt=at[ft];wl(j,$,L,bt)}Ot&&Ct.render(L);for(let ft=0,wt=at.length;ft<wt;ft++){const bt=at[ft];yl(p,L,bt,bt.viewport)}}else $.length>0&&wl(j,$,L,W),Ot&&Ct.render(L),yl(p,L,W);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),L.isScene===!0&&L.onAfterRender(w,L,W),ge.resetDefaultState(),b=-1,_=null,T.pop(),T.length>0?(m=T[T.length-1],Z===!0&&st.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function or(L,W,Y,j){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)Y=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||q.intersectsSprite(L)){j&&Ft.setFromMatrixPosition(L.matrixWorld).applyMatrix4(yt);const ft=J.update(L),wt=L.material;wt.visible&&p.push(L,ft,wt,Y,Ft.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||q.intersectsObject(L))){const ft=J.update(L),wt=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ft.copy(L.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ft.copy(ft.boundingSphere.center)),Ft.applyMatrix4(L.matrixWorld).applyMatrix4(yt)),Array.isArray(wt)){const bt=ft.groups;for(let Nt=0,zt=bt.length;Nt<zt;Nt++){const Mt=bt[Nt],te=wt[Mt.materialIndex];te&&te.visible&&p.push(L,ft,te,Y,Ft.z,Mt)}}else wt.visible&&p.push(L,ft,wt,Y,Ft.z,null)}}const at=L.children;for(let ft=0,wt=at.length;ft<wt;ft++)or(at[ft],W,Y,j)}function yl(L,W,Y,j){const $=L.opaque,at=L.transmissive,ft=L.transparent;m.setupLightsView(Y),Z===!0&&st.setGlobalState(w.clippingPlanes,Y),j&&Pt.viewport(P.copy(j)),$.length>0&&Qs($,W,Y),at.length>0&&Qs(at,W,Y),ft.length>0&&Qs(ft,W,Y),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function wl(L,W,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Tn(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?Xn:jn,minFilter:Pi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const at=m.state.transmissionRenderTarget[j.id],ft=j.viewport||P;at.setSize(ft.z,ft.w);const wt=w.getRenderTarget();w.setRenderTarget(at),w.getClearColor(S),N=w.getClearAlpha(),N<1&&w.setClearColor(16777215,.5),w.clear(),Ot&&Ct.render(Y);const bt=w.toneMapping;w.toneMapping=ui;const Nt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),Z===!0&&st.setGlobalState(w.clippingPlanes,j),Qs(L,Y,j),D.updateMultisampleRenderTarget(at),D.updateRenderTargetMipmap(at),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Mt=0,te=W.length;Mt<te;Mt++){const ve=W[Mt],ye=ve.object,Ke=ve.geometry,ie=ve.material,Tt=ve.group;if(ie.side===cn&&ye.layers.test(j.layers)){const Ln=ie.side;ie.side=Ye,ie.needsUpdate=!0,bl(ye,Y,j,Ke,ie,Tt),ie.side=Ln,ie.needsUpdate=!0,zt=!0}}zt===!0&&(D.updateMultisampleRenderTarget(at),D.updateRenderTargetMipmap(at))}w.setRenderTarget(wt),w.setClearColor(S,N),Nt!==void 0&&(j.viewport=Nt),w.toneMapping=bt}function Qs(L,W,Y){const j=W.isScene===!0?W.overrideMaterial:null;for(let $=0,at=L.length;$<at;$++){const ft=L[$],wt=ft.object,bt=ft.geometry,Nt=j===null?ft.material:j,zt=ft.group;wt.layers.test(Y.layers)&&bl(wt,W,Y,bt,Nt,zt)}}function bl(L,W,Y,j,$,at){L.onBeforeRender(w,W,Y,j,$,at),L.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(w,W,Y,j,L,at),$.transparent===!0&&$.side===cn&&$.forceSinglePass===!1?($.side=Ye,$.needsUpdate=!0,w.renderBufferDirect(Y,W,j,$,L,at),$.side=pi,$.needsUpdate=!0,w.renderBufferDirect(Y,W,j,$,L,at),$.side=cn):w.renderBufferDirect(Y,W,j,$,L,at),L.onAfterRender(w,W,Y,j,$,at)}function to(L,W,Y){W.isScene!==!0&&(W=ee);const j=kt.get(L),$=m.state.lights,at=m.state.shadowsArray,ft=$.state.version,wt=vt.getParameters(L,$.state,at,W,Y),bt=vt.getProgramCacheKey(wt);let Nt=j.programs;j.environment=L.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(L.isMeshStandardMaterial?V:E).get(L.envMap||j.environment),j.envMapRotation=j.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Nt===void 0&&(L.addEventListener("dispose",Bt),Nt=new Map,j.programs=Nt);let zt=Nt.get(bt);if(zt!==void 0){if(j.currentProgram===zt&&j.lightsStateVersion===ft)return Sl(L,wt),zt}else wt.uniforms=vt.getUniforms(L),L.onBeforeCompile(wt,w),zt=vt.acquireProgram(wt,bt),Nt.set(bt,zt),j.uniforms=wt.uniforms;const Mt=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Mt.clippingPlanes=st.uniform),Sl(L,wt),j.needsLights=uu(L),j.lightsStateVersion=ft,j.needsLights&&(Mt.ambientLightColor.value=$.state.ambient,Mt.lightProbe.value=$.state.probe,Mt.directionalLights.value=$.state.directional,Mt.directionalLightShadows.value=$.state.directionalShadow,Mt.spotLights.value=$.state.spot,Mt.spotLightShadows.value=$.state.spotShadow,Mt.rectAreaLights.value=$.state.rectArea,Mt.ltc_1.value=$.state.rectAreaLTC1,Mt.ltc_2.value=$.state.rectAreaLTC2,Mt.pointLights.value=$.state.point,Mt.pointLightShadows.value=$.state.pointShadow,Mt.hemisphereLights.value=$.state.hemi,Mt.directionalShadowMap.value=$.state.directionalShadowMap,Mt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Mt.spotShadowMap.value=$.state.spotShadowMap,Mt.spotLightMatrix.value=$.state.spotLightMatrix,Mt.spotLightMap.value=$.state.spotLightMap,Mt.pointShadowMap.value=$.state.pointShadowMap,Mt.pointShadowMatrix.value=$.state.pointShadowMatrix),j.currentProgram=zt,j.uniformsList=null,zt}function Ml(L){if(L.uniformsList===null){const W=L.currentProgram.getUniforms();L.uniformsList=Ho.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Sl(L,W){const Y=kt.get(L);Y.outputColorSpace=W.outputColorSpace,Y.batching=W.batching,Y.batchingColor=W.batchingColor,Y.instancing=W.instancing,Y.instancingColor=W.instancingColor,Y.instancingMorph=W.instancingMorph,Y.skinning=W.skinning,Y.morphTargets=W.morphTargets,Y.morphNormals=W.morphNormals,Y.morphColors=W.morphColors,Y.morphTargetsCount=W.morphTargetsCount,Y.numClippingPlanes=W.numClippingPlanes,Y.numIntersection=W.numClipIntersection,Y.vertexAlphas=W.vertexAlphas,Y.vertexTangents=W.vertexTangents,Y.toneMapping=W.toneMapping}function cu(L,W,Y,j,$){W.isScene!==!0&&(W=ee),D.resetTextureUnits();const at=W.fog,ft=j.isMeshStandardMaterial?W.environment:null,wt=R===null?w.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:vs,bt=(j.isMeshStandardMaterial?V:E).get(j.envMap||ft),Nt=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,zt=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Mt=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,ve=!!Y.morphAttributes.color;let ye=ui;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=w.toneMapping);const Ke=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ie=Ke!==void 0?Ke.length:0,Tt=kt.get(j),Ln=m.state.lights;if(Z===!0&&(it===!0||L!==_)){const un=L===_&&j.id===b;st.setState(j,L,un)}let se=!1;j.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Ln.state.version||Tt.outputColorSpace!==wt||$.isBatchedMesh&&Tt.batching===!1||!$.isBatchedMesh&&Tt.batching===!0||$.isBatchedMesh&&Tt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Tt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Tt.instancing===!1||!$.isInstancedMesh&&Tt.instancing===!0||$.isSkinnedMesh&&Tt.skinning===!1||!$.isSkinnedMesh&&Tt.skinning===!0||$.isInstancedMesh&&Tt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Tt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Tt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Tt.instancingMorph===!1&&$.morphTexture!==null||Tt.envMap!==bt||j.fog===!0&&Tt.fog!==at||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==st.numPlanes||Tt.numIntersection!==st.numIntersection)||Tt.vertexAlphas!==Nt||Tt.vertexTangents!==zt||Tt.morphTargets!==Mt||Tt.morphNormals!==te||Tt.morphColors!==ve||Tt.toneMapping!==ye||Tt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Tt.__version=j.version);let vn=Tt.currentProgram;se===!0&&(vn=to(j,W,$));let Bi=!1,nn=!1,ws=!1;const we=vn.getUniforms(),En=Tt.uniforms;if(Pt.useProgram(vn.program)&&(Bi=!0,nn=!0,ws=!0),j.id!==b&&(b=j.id,nn=!0),Bi||_!==L){Pt.buffers.depth.getReversed()?(ot.copy(L.projectionMatrix),cd(ot),hd(ot),we.setValue(G,"projectionMatrix",ot)):we.setValue(G,"projectionMatrix",L.projectionMatrix),we.setValue(G,"viewMatrix",L.matrixWorldInverse);const Zn=we.map.cameraPosition;Zn!==void 0&&Zn.setValue(G,At.setFromMatrixPosition(L.matrixWorld)),qt.logarithmicDepthBuffer&&we.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&we.setValue(G,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,nn=!0,ws=!0)}if($.isSkinnedMesh){we.setOptional(G,$,"bindMatrix"),we.setOptional(G,$,"bindMatrixInverse");const un=$.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),we.setValue(G,"boneTexture",un.boneTexture,D))}$.isBatchedMesh&&(we.setOptional(G,$,"batchingTexture"),we.setValue(G,"batchingTexture",$._matricesTexture,D),we.setOptional(G,$,"batchingIdTexture"),we.setValue(G,"batchingIdTexture",$._indirectTexture,D),we.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&we.setValue(G,"batchingColorTexture",$._colorsTexture,D));const bs=Y.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&_t.update($,Y,vn),(nn||Tt.receiveShadow!==$.receiveShadow)&&(Tt.receiveShadow=$.receiveShadow,we.setValue(G,"receiveShadow",$.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(En.envMap.value=bt,En.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(En.envMapIntensity.value=W.environmentIntensity),nn&&(we.setValue(G,"toneMappingExposure",w.toneMappingExposure),Tt.needsLights&&hu(En,ws),at&&j.fog===!0&&ct.refreshFogUniforms(En,at),ct.refreshMaterialUniforms(En,j,k,C,m.state.transmissionRenderTarget[L.id]),Ho.upload(G,Ml(Tt),En,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ho.upload(G,Ml(Tt),En,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&we.setValue(G,"center",$.center),we.setValue(G,"modelViewMatrix",$.modelViewMatrix),we.setValue(G,"normalMatrix",$.normalMatrix),we.setValue(G,"modelMatrix",$.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const un=j.uniformsGroups;for(let Zn=0,Jn=un.length;Zn<Jn;Zn++){const Tl=un[Zn];H.update(Tl,vn),H.bind(Tl,vn)}}return vn}function hu(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function uu(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(L,W,Y){kt.get(L.texture).__webglTexture=W,kt.get(L.depthTexture).__webglTexture=Y;const j=kt.get(L);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Y===void 0,j.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,W){const Y=kt.get(L);Y.__webglFramebuffer=W,Y.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(L,W=0,Y=0){R=L,I=W,y=Y;let j=!0,$=null,at=!1,ft=!1;if(L){const bt=kt.get(L);if(bt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(G.FRAMEBUFFER,null),j=!1;else if(bt.__webglFramebuffer===void 0)D.setupRenderTarget(L);else if(bt.__hasExternalTextures)D.rebindTextures(L,kt.get(L.texture).__webglTexture,kt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Mt=L.depthTexture;if(bt.__boundDepthTexture!==Mt){if(Mt!==null&&kt.has(Mt)&&(L.width!==Mt.image.width||L.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(L)}}const Nt=L.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ft=!0);const zt=kt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(zt[W])?$=zt[W][Y]:$=zt[W],at=!0):L.samples>0&&D.useMultisampledRTT(L)===!1?$=kt.get(L).__webglMultisampledFramebuffer:Array.isArray(zt)?$=zt[Y]:$=zt,P.copy(L.viewport),B.copy(L.scissor),O=L.scissorTest}else P.copy(tt).multiplyScalar(k).floor(),B.copy(rt).multiplyScalar(k).floor(),O=xt;if(Pt.bindFramebuffer(G.FRAMEBUFFER,$)&&j&&Pt.drawBuffers(L,$),Pt.viewport(P),Pt.scissor(B),Pt.setScissorTest(O),at){const bt=kt.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,bt.__webglTexture,Y)}else if(ft){const bt=kt.get(L.texture),Nt=W||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,bt.__webglTexture,Y||0,Nt)}b=-1},this.readRenderTargetPixels=function(L,W,Y,j,$,at,ft){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ft!==void 0&&(wt=wt[ft]),wt){Pt.bindFramebuffer(G.FRAMEBUFFER,wt);try{const bt=L.texture,Nt=bt.format,zt=bt.type;if(!qt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-j&&Y>=0&&Y<=L.height-$&&G.readPixels(W,Y,j,$,Gt.convert(Nt),Gt.convert(zt),at)}finally{const bt=R!==null?kt.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(G.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(L,W,Y,j,$,at,ft){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ft!==void 0&&(wt=wt[ft]),wt){const bt=L.texture,Nt=bt.format,zt=bt.type;if(!qt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=L.width-j&&Y>=0&&Y<=L.height-$){Pt.bindFramebuffer(G.FRAMEBUFFER,wt);const Mt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Mt),G.bufferData(G.PIXEL_PACK_BUFFER,at.byteLength,G.STREAM_READ),G.readPixels(W,Y,j,$,Gt.convert(Nt),Gt.convert(zt),0);const te=R!==null?kt.get(R).__webglFramebuffer:null;Pt.bindFramebuffer(G.FRAMEBUFFER,te);const ve=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ld(G,ve,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Mt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,at),G.deleteBuffer(Mt),G.deleteSync(ve),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,W=null,Y=0){L.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,L=arguments[1]);const j=Math.pow(2,-Y),$=Math.floor(L.image.width*j),at=Math.floor(L.image.height*j),ft=W!==null?W.x:0,wt=W!==null?W.y:0;D.setTexture2D(L,0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,ft,wt,$,at),Pt.unbindTexture()},this.copyTextureToTexture=function(L,W,Y=null,j=null,$=0){L.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,L=arguments[1],W=arguments[2],$=arguments[3]||0,Y=null);let at,ft,wt,bt,Nt,zt,Mt,te,ve;const ye=L.isCompressedTexture?L.mipmaps[$]:L.image;Y!==null?(at=Y.max.x-Y.min.x,ft=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,bt=Y.min.x,Nt=Y.min.y,zt=Y.isBox3?Y.min.z:0):(at=ye.width,ft=ye.height,wt=ye.depth||1,bt=0,Nt=0,zt=0),j!==null?(Mt=j.x,te=j.y,ve=j.z):(Mt=0,te=0,ve=0);const Ke=Gt.convert(W.format),ie=Gt.convert(W.type);let Tt;W.isData3DTexture?(D.setTexture3D(W,0),Tt=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(D.setTexture2DArray(W,0),Tt=G.TEXTURE_2D_ARRAY):(D.setTexture2D(W,0),Tt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);const Ln=G.getParameter(G.UNPACK_ROW_LENGTH),se=G.getParameter(G.UNPACK_IMAGE_HEIGHT),vn=G.getParameter(G.UNPACK_SKIP_PIXELS),Bi=G.getParameter(G.UNPACK_SKIP_ROWS),nn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,ye.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ye.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,bt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Nt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,zt);const ws=L.isDataArrayTexture||L.isData3DTexture,we=W.isDataArrayTexture||W.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const En=kt.get(L),bs=kt.get(W),un=kt.get(En.__renderTarget),Zn=kt.get(bs.__renderTarget);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,un.__webglFramebuffer),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Jn=0;Jn<wt;Jn++)ws&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.get(L).__webglTexture,$,zt+Jn),L.isDepthTexture?(we&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.get(W).__webglTexture,$,ve+Jn),G.blitFramebuffer(bt,Nt,at,ft,Mt,te,at,ft,G.DEPTH_BUFFER_BIT,G.NEAREST)):we?G.copyTexSubImage3D(Tt,$,Mt,te,ve+Jn,bt,Nt,at,ft):G.copyTexSubImage2D(Tt,$,Mt,te,ve+Jn,bt,Nt,at,ft);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else we?L.isDataTexture||L.isData3DTexture?G.texSubImage3D(Tt,$,Mt,te,ve,at,ft,wt,Ke,ie,ye.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(Tt,$,Mt,te,ve,at,ft,wt,Ke,ye.data):G.texSubImage3D(Tt,$,Mt,te,ve,at,ft,wt,Ke,ie,ye):L.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,$,Mt,te,at,ft,Ke,ie,ye.data):L.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,$,Mt,te,ye.width,ye.height,Ke,ye.data):G.texSubImage2D(G.TEXTURE_2D,$,Mt,te,at,ft,Ke,ie,ye);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ln),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,se),G.pixelStorei(G.UNPACK_SKIP_PIXELS,vn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Bi),G.pixelStorei(G.UNPACK_SKIP_IMAGES,nn),$===0&&W.generateMipmaps&&G.generateMipmap(Tt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(L,W,Y=null,j=null,$=0){return L.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,j=arguments[1]||null,L=arguments[2],W=arguments[3],$=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,W,Y,j,$)},this.initRenderTarget=function(L){kt.get(L).__webglFramebuffer===void 0&&D.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?D.setTextureCube(L,0):L.isData3DTexture?D.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?D.setTexture2DArray(L,0):D.setTexture2D(L,0),Pt.unbindTexture()},this.resetState=function(){I=0,y=0,R=null,Pt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class al{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new al(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yg extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Xh extends We{constructor(t=null,e=1,n=1,i,o,r,a,l,c=hn,h=hn,u,d){super(null,r,a,l,c,h,i,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oa extends $e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ts=new Qt,Rc=new Qt,Mo=[],Cc=new Ui,wg=new Qt,Rs=new ne,Cs=new Ni;class Xo extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Cc.copy(t.boundingBox).applyMatrix4(ts),this.boundingBox.union(Cc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Cs.copy(t.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,ts),Rc.multiplyMatrices(n,ts),Rs.matrixWorld=Rc,Rs.raycast(t,Mo);for(let r=0,a=Mo.length;r<a;r++){const l=Mo[r];l.instanceId=o,l.object=this,e.push(l)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xh(new Float32Array(i*this.count),i,this.count,er,Mn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class qh extends Fi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const qo=new z,Yo=new z,kc=new Qt,ks=new il,So=new Ni,Fr=new z,Pc=new z;class bg extends Pe{constructor(t=new _e,e=new qh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)qo.fromBufferAttribute(e,i-1),Yo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=qo.distanceTo(Yo);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(i),So.radius+=o,t.ray.intersectsSphere(So)===!1)return;kc.copy(i).invert(),ks.copy(t.ray).applyMatrix4(kc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=c){const m=h.getX(x),A=h.getX(x+1),T=To(this,t,ks,l,m,A);T&&e.push(T)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(f),m=To(this,t,ks,l,x,p);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=c){const m=To(this,t,ks,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){const x=To(this,t,ks,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function To(s,t,e,n,i,o){const r=s.geometry.attributes.position;if(qo.fromBufferAttribute(r,i),Yo.fromBufferAttribute(r,o),e.distanceSqToSegment(qo,Yo,Fr,Pc)>n)return;Fr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Fr);if(!(l<t.near||l>t.far))return{distance:l,point:Pc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Lc=new z,Dc=new z;class Mg extends bg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)Lc.fromBufferAttribute(e,i),Dc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Lc.distanceTo(Dc);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ba extends Fi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ic=new Qt,za=new il,Eo=new Ni,Ao=new z;class Uc extends Pe{constructor(t=new _e,e=new Ba){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=o,t.ray.intersectsSphere(Eo)===!1)return;Ic.copy(i).invert(),za.copy(t.ray).applyMatrix4(Ic);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,x=f;g<x;g++){const p=c.getX(g);Ao.fromBufferAttribute(u,p),Nc(Ao,p,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,x=f;g<x;g++)Ao.fromBufferAttribute(u,g),Nc(Ao,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Nc(s,t,e,n,i,o,r){const a=za.distanceSqToPoint(s);if(a<e){const l=new z;za.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Yh extends We{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tn extends _e{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const x=[],p=n/2;let m=0;A(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function A(){const w=new z,F=new z;let I=0;const y=(e-t)/n;for(let R=0;R<=o;R++){const b=[],_=R/o,P=_*(e-t)+t;for(let B=0;B<=i;B++){const O=B/i,S=O*l+a,N=Math.sin(S),v=Math.cos(S);F.x=P*N,F.y=-_*n+p,F.z=P*v,u.push(F.x,F.y,F.z),w.set(N,y,v).normalize(),d.push(w.x,w.y,w.z),f.push(O,1-_),b.push(g++)}x.push(b)}for(let R=0;R<i;R++)for(let b=0;b<o;b++){const _=x[b][R],P=x[b+1][R],B=x[b+1][R+1],O=x[b][R+1];(t>0||b!==0)&&(h.push(_,P,O),I+=3),(e>0||b!==o-1)&&(h.push(P,B,O),I+=3)}c.addGroup(m,I,0),m+=I}function T(w){const F=g,I=new Ut,y=new z;let R=0;const b=w===!0?t:e,_=w===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),g++;const P=g;for(let B=0;B<=i;B++){const S=B/i*l+a,N=Math.cos(S),v=Math.sin(S);y.x=b*v,y.y=p*_,y.z=b*N,u.push(y.x,y.y,y.z),d.push(0,_,0),I.x=N*.5+.5,I.y=v*.5*_+.5,f.push(I.x,I.y),g++}for(let B=0;B<i;B++){const O=F+B,S=P+B;w===!0?h.push(S,S+1,O):h.push(S+1,S,O),R+=3}c.addGroup(m,R,w===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ks extends tn{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ks(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zs extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(o.slice(),3)),this.setAttribute("uv",new $t(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(A){const T=new z,w=new z,F=new z;for(let I=0;I<e.length;I+=3)f(e[I+0],T),f(e[I+1],w),f(e[I+2],F),l(T,w,F,A)}function l(A,T,w,F){const I=F+1,y=[];for(let R=0;R<=I;R++){y[R]=[];const b=A.clone().lerp(w,R/I),_=T.clone().lerp(w,R/I),P=I-R;for(let B=0;B<=P;B++)B===0&&R===I?y[R][B]=b:y[R][B]=b.clone().lerp(_,B/P)}for(let R=0;R<I;R++)for(let b=0;b<2*(I-R)-1;b++){const _=Math.floor(b/2);b%2===0?(d(y[R][_+1]),d(y[R+1][_]),d(y[R][_])):(d(y[R][_+1]),d(y[R+1][_+1]),d(y[R+1][_]))}}function c(A){const T=new z;for(let w=0;w<o.length;w+=3)T.x=o[w+0],T.y=o[w+1],T.z=o[w+2],T.normalize().multiplyScalar(A),o[w+0]=T.x,o[w+1]=T.y,o[w+2]=T.z}function h(){const A=new z;for(let T=0;T<o.length;T+=3){A.x=o[T+0],A.y=o[T+1],A.z=o[T+2];const w=p(A)/2/Math.PI+.5,F=m(A)/Math.PI+.5;r.push(w,1-F)}g(),u()}function u(){for(let A=0;A<r.length;A+=6){const T=r[A+0],w=r[A+2],F=r[A+4],I=Math.max(T,w,F),y=Math.min(T,w,F);I>.9&&y<.1&&(T<.2&&(r[A+0]+=1),w<.2&&(r[A+2]+=1),F<.2&&(r[A+4]+=1))}}function d(A){o.push(A.x,A.y,A.z)}function f(A,T){const w=A*3;T.x=t[w+0],T.y=t[w+1],T.z=t[w+2]}function g(){const A=new z,T=new z,w=new z,F=new z,I=new Ut,y=new Ut,R=new Ut;for(let b=0,_=0;b<o.length;b+=9,_+=6){A.set(o[b+0],o[b+1],o[b+2]),T.set(o[b+3],o[b+4],o[b+5]),w.set(o[b+6],o[b+7],o[b+8]),I.set(r[_+0],r[_+1]),y.set(r[_+2],r[_+3]),R.set(r[_+4],r[_+5]),F.copy(A).add(T).add(w).divideScalar(3);const P=p(F);x(I,_+0,A,P),x(y,_+2,T,P),x(R,_+4,w,P)}}function x(A,T,w,F){F<0&&A.x===1&&(r[T]=A.x-1),w.x===0&&w.z===0&&(r[T]=F/2/Math.PI+.5)}function p(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.vertices,t.indices,t.radius,t.details)}}class ll extends Zs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ll(t.radius,t.detail)}}class jo extends Zs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jo(t.radius,t.detail)}}class Wn extends _e{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new z,d=new z,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const A=[],T=m/n;let w=0;m===0&&r===0?w=.5/e:m===n&&l===Math.PI&&(w=-.5/e);for(let F=0;F<=e;F++){const I=F/e;u.x=-t*Math.cos(i+I*o)*Math.sin(r+T*a),u.y=t*Math.cos(r+T*a),u.z=t*Math.sin(i+I*o)*Math.sin(r+T*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(I+w,1-T),A.push(c++)}h.push(A)}for(let m=0;m<n;m++)for(let A=0;A<e;A++){const T=h[m][A+1],w=h[m][A],F=h[m+1][A],I=h[m+1][A+1];(m!==0||r>0)&&f.push(T,w,I),(m!==n-1||l<Math.PI)&&f.push(w,F,I)}this.setIndex(f),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class cl extends Zs{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cl(t.radius,t.detail)}}class Vs extends _e{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new z,u=new z,d=new z;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*o,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,A=(i+1)*f+g;r.push(x,p,A),r.push(p,m,A)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Sg extends Oe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class hi extends Fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rh,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hl extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Tg extends hl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Or=new Qt,Fc=new z,Oc=new z;class jh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),Oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oc),e.updateMatrixWorld(),Or.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Or),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Or)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Bc=new Qt,Ps=new z,Br=new z;class Eg extends jh{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ps),Br.copy(n.position),Br.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Br),n.updateMatrixWorld(),i.makeTranslation(-Ps.x,-Ps.y,-Ps.z),Bc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc)}}class Ag extends hl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Eg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Rg extends jh{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cg extends hl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Rg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class kg{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=zc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function zc(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ja);const ls=Math.PI*2,St=(s,t,e)=>s<t?t:s>e?e:s,Kt=(s,t,e)=>s+(t-s)*e,Ge=(s,t,e)=>{const n=St((e-s)/(t-s),0,1);return n*n*(3-2*n)};class Ve{state;constructor(t){this.state=t>>>0}next(){let t=this.state+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}chance(t){return this.next()<t}}function Li(s,t){let e=Math.imul(s|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Ha(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,o=t-n,r=i*i*(3-2*i),a=o*o*(3-2*o),l=Li(e,n),c=Li(e+1,n),h=Li(e,n+1),u=Li(e+1,n+1);return Kt(Kt(l,c,r),Kt(h,u,r),a)}function Ro(s,t,e=4){let n=0,i=.5,o=0;for(let r=0;r<e;r++)n+=Ha(s,t)*i,o+=i,s=s*2.03+17.1,t=t*2.03-9.7,i*=.5;return n/o}class Kh{handlers=new Map;on(t,e){let n=this.handlers.get(t);return n||this.handlers.set(t,n=new Set),n.add(e),()=>n.delete(e)}emit(t,e){this.handlers.get(t)?.forEach(n=>n(e))}}const Pg=s=>{const t=Math.abs(s),e=t>=1e3?t.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,","):t>=100?t.toFixed(0):t.toFixed(1);return(s<0?"−":"")+e},mi=s=>{const t=(s%24+24)%24,e=Math.floor(t),n=Math.floor((t-e)*60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`},Lg=s=>Math.floor(s/24)+1,jt=(s,t,e,n,i,o,r)=>({id:s,kind:t,x:e,z:n,rot:i,label:o,node:r}),Co=Math.PI/2,Ls=-Math.PI/2,oi=Math.PI,Ko=[jt("exchange","markethall",170,-115,0,"Sluicegate Exchange","t_ex"),jt("cellar","cellar",207,-128,0,"Exchange Cellar","t_ex"),jt("bank","bank",250,-192,0,"The Sluice Bank","t_ne"),jt("reevehall","hall",110,-197,0,"Tide-Reeve's Hall","t_nw"),jt("glassworks","glassworks",300,-98,Ls,"Emberwell Glassworks","t_e"),jt("bakery","bakery",118,-76,0,"Tallow & Crumb","t_bak"),jt("chandlery","chandlery",216,-62,0,"Wick & Render","t_s"),jt("carriers","carriers",72,-140,Co,"Carriers' Yard","t_w"),jt("town1","townhouse",312,-160,Ls,"Halloran House","t_e"),jt("town2","townhouse",256,-112,Ls,"Kiln Row","t_e"),jt("town3","townhouse",178,-196,0,"Clerks' Lodging","t_n"),jt("town4","townhouse",58,-196,0,"Reeve's House","t_nw"),jt("deepdock","jetty",344,-70,Co,"Halloran Dock","dock"),jt("tavern","tavern",30,-34,0,"The Slack Water","tav"),jt("row1","stilt",-250,-36,0,"No. 1 Low Rows","lr4"),jt("row2","stilt",-250,16,oi,"No. 2 Low Rows","lr4"),jt("row3","stilt",-190,-36,0,"No. 3 Low Rows","lr3"),jt("row4","stilt",-190,16,oi,"No. 4 Low Rows","lr3"),jt("row5","stilt",-130,-36,0,"No. 5 Low Rows","lr2"),jt("row6","stilt",-130,16,oi,"No. 6 Low Rows","lr2"),jt("row7","stilt",-70,-36,0,"No. 7 Low Rows","lr1"),jt("row8","stilt",-70,16,oi,"No. 8 Low Rows","lr1"),jt("vask","stilt",-22,14,oi,"The Vask House","lr_e"),jt("quay","quaymarket",-160,34,oi,"Low Rows Quay","lr_quay"),jt("quayshed","shed",-100,38,oi,"Quay Shed","lr_quay"),jt("driftquay","jetty",-218,44,0,"Drift Quay","lr_quay"),jt("kelpbeds","shed",-42,44,oi,"Greenline Sheds","lr_e"),jt("yard","yardmarket",-468,50,0,"Rakers' Yard","yard"),jt("yardshed","shed",-436,78,Ls,"Yard Salt-Loft","yard"),jt("cot1","cottage",-512,36,Co,"Raker Cottage East","yard"),jt("cot2","cottage",-500,84,Co,"Raker Cottage West","yard"),jt("saltworks","saltworks",-520,150,0,"Combine Pans","pans"),jt("mottpans","saltworks",-410,160,0,"Mott Pans","pans"),jt("manor","manor",600,-150,Ls,"Mott Manor","head_n"),jt("light","lighthouse",604,104,0,"The Drycrown Light","head_s"),jt("hulk","hulk",420,330,.5,"The Hulk","hulk")],rn=Object.fromEntries(Ko.map(s=>[s.id,s])),xe={spawn:{x:-8,z:-10},weirWest:{x:350,z:50},weirGallery:{x:433,z:50},drowned:{x:60,z:400},countingHouse:{x:72,z:408},kelpField:{x:-90,z:215},panField:{x:-465,z:195},cistern:{x:-300,z:-470},stones:{x:-60,z:-430},skimmer:{x:-6,z:30}},de={x0:350,x1:516,z:50,top:10,gallery:5.7},kn=[[190,-130,150,95,9.5,28],[-128,-10,152,46,.7,16],[-470,60,70,46,3,14],[-465,190,118,62,-.6,22],[60,400,86,66,-3.9,26],[432,-40,74,78,-7,14],[600,-40,62,170,26,34],[420,330,34,34,-1.8,26],[30,-34,20,16,4.6,12],[338,50,9,9,5.8,13]],Zh=[[-285,0,-400,50,.6,5],[350,64,416,300,-1.8,5]],ce=(s,t,e)=>({id:s,x:t,z:e}),Ga=[ce("t_ex",170,-98),ce("t_w",88,-128),ce("t_nw",100,-178),ce("t_n",178,-176),ce("t_ne",250,-172),ce("t_e",286,-128),ce("t_se",286,-76),ce("t_s",216,-46),ce("t_bak",124,-60),ce("dock",336,-70),ce("slope",280,-8),ce("weirW",346,50),ce("weirE",520,50),ce("head_s",590,80),ce("head_n",584,-130),ce("tav",36,-22),ce("lr_e",-4,-10),ce("lr1",-70,-10),ce("lr2",-130,-10),ce("lr3",-190,-10),ce("lr4",-250,-10),ce("lr_quay",-160,26),ce("cw1",-285,0),ce("cw2",-400,50),ce("yard",-456,58),ce("pans",-468,132),ce("hulkpath",384,190),ce("hulk",412,312)],Yn=Object.fromEntries(Ga.map(s=>[s.id,s])),Dg=[["t_ex","t_w",99],["t_ex","t_n",99],["t_ex","t_s",99],["t_ex","t_bak",99],["t_ex","t_e",99],["t_w","t_nw",99],["t_w","t_bak",99],["t_nw","t_n",99],["t_n","t_ne",99],["t_ne","t_e",99],["t_e","t_se",99],["t_se","t_s",99],["t_se","dock",99],["t_s","slope",99],["slope","weirW",99],["weirW","weirE",99],["weirE","head_s",99],["head_s","head_n",99],["t_bak","tav",99],["t_s","tav",99],["tav","lr_e",99],["lr_e","lr1",99],["lr1","lr2",99],["lr2","lr3",99],["lr3","lr4",99],["lr2","lr_quay",99],["lr3","lr_quay",99],["lr4","cw1",99],["cw1","cw2",.6],["cw2","yard",99],["yard","pans",-.2],["weirW","hulkpath",-1.8],["hulkpath","hulk",-1.8]],ul=[["t_w","t_ex","t_e"],["t_w","t_nw","t_n","t_ne","t_e","t_se","t_s","t_ex"],["t_ex","t_n"],["t_ex","t_bak","t_w"],["t_se","dock"],["t_s","slope","weirW"],["weirE","head_s","head_n"],["t_bak","tav","lr_e"],["t_s","tav"],["lr4","cw1","cw2","yard","pans"]];function Ig(s,t,e){if(s===t)return[s];const n=new Map([[s,0]]),i=new Map,o=new Set([s]);for(;o.size;){let a="",l=1/0;for(const c of o){const h=n.get(c);h<l&&(l=h,a=c)}if(o.delete(a),a===t)break;for(const[c,h,u]of Dg){const d=c===a?h:h===a?c:null;if(!d||e>u-.25)continue;const f=Yn[a],g=Yn[d],x=l+Math.hypot(f.x-g.x,f.z-g.z);x<(n.get(d)??1/0)&&(n.set(d,x),i.set(d,a),o.add(d))}}if(!i.has(t))return null;const r=[t];for(;r[0]!==s;)r.unshift(i.get(r[0]));return r}const Ug=[3878953,7221026,9071146,3101776,4674140,5001782,5913930,2898508,8018504],Ng=[14858650,13211764,10842446,8081206,15781298,6044456],Fg=[1840658,4008732,7227946,9407106,11567164,2763312];function Og(s,t){const e=new Ve(s*7919+13),n=t.toLowerCase();let i=e.pick(["brim","cap","scarf","none"]),o=e.pick(Ug);return/raker|pan|foreman|boiler/.test(n)&&(i="brim"),/netter|skipper|deck|mate|boat/.test(n)&&(i="souwester"),/governor|reeve/.test(n)&&(i="tall",o=/governor/.test(n)?1908518:3096396),/clerk|teller/.test(n)&&(i="cap",o=3422271),/broker|lookout/.test(n)&&(i="scarf"),{coat:o,trim:e.pick([11569724,8241060,11027759,14209728]),skin:e.pick(Ng),hair:e.pick(Fg),legs:e.pick([2762274,3814960,2896184]),headwear:i,height:e.range(.93,1.07),build:e.range(.9,1.14)}}const Se={torso:new tn(.2,.26,.62,10),skirt:new tn(.27,.4,.62,10,1,!0),head:new Wn(.155,14,10),limb:new tn(.062,.052,.62,7),leg:new tn(.085,.07,.78,7),boot:new Re(.13,.12,.27),hand:new Wn(.058,7,6),brim:new tn(.36,.38,.03,16),crown:new tn(.14,.17,.14,12),tall:new tn(.15,.16,.3,12),sou:new Ks(.3,.2,12),eye:new Wn(.018,6,4),brow:new Re(.055,.012,.012),mouth:new Vs(.035,.007,4,8,Math.PI),collar:new Vs(.17,.05,6,12),satchel:new Re(.1,.26,.3),hair:new Wn(.165,12,8,0,Math.PI*2,0,Math.PI*.55)};Se.limb.translate(0,-.31,0);Se.leg.translate(0,-.39,0);class Jh{root=new Me;armL=new Me;armR=new Me;legL=new Me;legR=new Me;body=new Me;head=new Me;mouth;brows=[];phase=Math.random()*6;gait=0;constructor(t){const e=(c,h=.9)=>new hi({color:c,roughness:h}),n=e(t.coat),i=e(t.skin,.7),o=e(1380880),r=(c,h,u,d=0,f=0,g=0)=>{const x=new ne(h,u);return x.position.set(d,f,g),x.castShadow=!0,c.add(x),x};this.body.position.y=.86,r(this.body,Se.torso,n,0,.36,0),r(this.body,Se.skirt,n,0,-.2,0),r(this.body,Se.collar,e(t.trim),0,.66,0).rotation.x=Math.PI/2,t.satchel&&r(this.body,Se.satchel,e(7031340),.3,.02,.02),this.head.position.y=.84,r(this.head,Se.head,i),t.headwear!=="scarf"&&r(this.head,Se.hair,e(t.hair),0,.01,-.012);for(const c of[-1,1])r(this.head,Se.eye,o,c*.055,.02,.142),this.brows.push(r(this.head,Se.brow,o,c*.055,.058,.146));this.mouth=r(this.head,Se.mouth,o,0,-.05,.142);const a=e(t.headwear==="tall"?1381658:t.headwear==="souwester"?11569710:5917240);t.headwear==="brim"?(r(this.head,Se.brim,a,0,.11,0),r(this.head,Se.crown,a,0,.19,0)):t.headwear==="tall"?(r(this.head,Se.brim,a,0,.12,0).scale.set(.62,1,.62),r(this.head,Se.tall,a,0,.28,0)):t.headwear==="souwester"?r(this.head,Se.sou,a,0,.17,-.03):t.headwear==="cap"?(r(this.head,Se.crown,a,0,.14,0),r(this.head,Se.brow,a,0,.1,.17).scale.set(4,2,8)):t.headwear==="scarf"&&r(this.head,Se.hair,e(t.trim),0,.012,-.01).scale.setScalar(1.06),this.body.add(this.head);for(const[c,h]of[[this.armL,-1],[this.armR,1]])c.position.set(h*.27,.6,0),r(c,Se.limb,n),r(c,Se.hand,i,0,-.64,0),this.body.add(c);const l=e(t.legs);for(const[c,h]of[[this.legL,-1],[this.legR,1]])c.position.set(h*.11,.84,0),r(c,Se.leg,l),r(c,Se.boot,o,0,-.8,.05),this.root.add(c);this.root.add(this.body),this.root.scale.set(t.build*t.height,t.height,t.build*t.height)}setMood(t){this.mouth.rotation.z=t>=0?Math.PI:0,this.mouth.scale.y=.35+Math.abs(t)*.9,this.mouth.position.y=t>=0?-.045:-.07,this.brows[0].rotation.z=-t*.35,this.brows[1].rotation.z=t*.35}animate(t,e,n,i=0){this.phase+=t;const o=this.phase,r=n==="walk"&&e>.2;this.gait+=t*(r?2.2+e*1.55:0);const a=this.gait,l=r?Math.min(.85,.3+e*.11)*(1-Math.min(.5,i*.4)):0,c=Math.min(1,t*10),h=(f,g,x=0)=>{f.rotation.x+=(g-f.rotation.x)*c,f.rotation.z+=(x-f.rotation.z)*c};let u=.86,d=0;if(n==="swim")h(this.armL,-2.4+Math.sin(o*3)*.8,-.3),h(this.armR,-2.4+Math.sin(o*3+Math.PI)*.8,.3),h(this.legL,Math.sin(o*4)*.4),h(this.legR,-Math.sin(o*4)*.4),d=.9;else if(n==="ride")h(this.armL,-1,-.25),h(this.armR,-1,.25),h(this.legL,-.5,-.12),h(this.legR,.25,.12),d=.12,u=.8;else if(n==="work"){const f=Math.sin(o*2.3);h(this.armL,-.9+f*.5,-.12),h(this.armR,-1.15+f*.5,.12),h(this.legL,.18),h(this.legR,-.22),d=.34+f*.1}else h(this.armL,Math.sin(a+Math.PI)*l*.9+(r?0:Math.sin(o*.9)*.03),-.06),h(this.armR,Math.sin(a)*l*.9+(r?0:Math.sin(o*.9+1)*.03),.06),h(this.legL,Math.sin(a)*l),h(this.legR,Math.sin(a+Math.PI)*l),u+=r?Math.abs(Math.sin(a))*.035:Math.sin(o*1.4)*.006,d=r?.05+e*.012:0;this.body.position.y+=(u-this.body.position.y)*c,this.body.rotation.x+=(d-this.body.rotation.x)*c,this.head.rotation.x=-this.body.rotation.x*.7+Math.sin(o*.5)*.03,this.head.rotation.y=n==="idle"?Math.sin(o*.33)*.35:0}dispose(){this.root.traverse(t=>{t instanceof ne&&t.material.dispose()})}}const Bg=230;function Hc(s,t){let e=Ga[0].id,n=1/0;for(const i of Ga){const o=(i.x-s)**2+(i.z-t)**2;o<n&&(n=o,e=i.id)}return e}class zg{group=new Me;list=[];world;rng=new Ve(8080);constructor(t){this.world=t}bind(t){for(const e of this.list)this.group.remove(e.body.root),e.body.dispose();this.list.length=0;for(const e of t.s.agents){const n=new Jh(Og(e.id+1,e.role));this.group.add(n.root);const i={agent:e,body:n,pos:new z,heading:0,path:[],dest:"",activity:"",inside:!1,speed:0,pace:1.35+e.id*37%10*.045,working:!1,retry:0,faceTimer:0};this.list.push(i)}this.settle(t)}settle(t){for(const e of this.list)e.pos.copy(this.spotFor(e,t)),e.path.length=0,e.dest=e.agent.dest,e.activity=e.agent.activity,e.inside=e.activity==="sleep"||e.activity==="home"}spotFor(t,e){const{agent:n}=t,i=this.world.built,o=n.dest;if((n.activity==="sleep"||n.activity==="home")&&i.doors[o])return i.doors[o];const a=e.firm(n.firm);if(n.activity==="work"&&a){const h=a.tide==="ebb"&&e.tideFactor(a)>.15;if(h&&a.id==="kelpers")return this.fieldSpot(xe.kelpField.x,xe.kelpField.z,60,n.id);if(h&&(a.id==="combine"||a.id==="mott"))return this.fieldSpot(a.id==="combine"?-520:-410,196,44,n.id);if(a.id==="reeve"&&n.role==="Lightkeeper")return i.spots.light?.[0]??i.doors.light}const l=i.spots[o];if(l?.length)return l[(n.id*7+Math.floor(e.s.t/3))%l.length];const c=rn[o];return i.doors[o]??new z(c?.x??0,this.world.field.at(c?.x??0,c?.z??0),c?.z??0)}fieldSpot(t,e,n,i){const o=i*2.4,r=t+Math.cos(o)*n*(.3+i*13%7/10),a=e+Math.sin(o)*n*.5;return new z(r,this.world.field.at(r,a),a)}plan(t,e,n){const i=Hc(t.pos.x,t.pos.z),o=Hc(e.x,e.z),r=Math.hypot(e.x-t.pos.x,e.z-t.pos.z);if(t.path.length=0,i!==o&&r>30){const a=Ig(i,o,n);if(!a)return!1;for(const l of a){const c=Yn[l],h=(t.agent.id%5-2)*.55;t.path.push(new z(c.x+h,0,c.z+h*.6))}}return t.path.push(e.clone()),!0}update(t,e,n){const i=e.level(),o=this.world.col;for(const r of this.list){const{agent:a}=r;r.retry-=t;const l=a.dest!==r.dest||a.activity!==r.activity,c=e.firm(a.firm),h=a.activity==="work"&&c?.tide==="ebb";if(l||r.retry<=0&&(r.path.length===0&&h)){const x=this.spotFor(r,e);(l||x.distanceToSquared(r.pos)>9)&&(this.plan(r,x,i)?(r.dest=a.dest,r.activity=a.activity,r.inside=!1):r.path.length=0),r.retry=6+this.rng.next()*6}const u=Math.hypot(r.pos.x-n.x,r.pos.z-n.z),d=u<Bg;if(r.path.length){const x=r.path[0],p=x.x-r.pos.x,m=x.z-r.pos.z,A=Math.hypot(p,m),T=Math.max(0,i-r.pos.y),w=T>1?0:r.pace*(1-Math.min(.5,T*.45))*(d?1:1.6);if(A<Math.max(.35,w*t))r.path.shift(),r.path.length||(r.inside=a.activity==="sleep"||a.activity==="home",r.heading+=this.rng.range(-1,1));else{r.pos.x+=p/A*w*t,r.pos.z+=m/A*w*t;let I=Math.atan2(p,m)-r.heading;for(;I>Math.PI;)I-=Math.PI*2;for(;I<-Math.PI;)I+=Math.PI*2;r.heading+=I*Math.min(1,t*7)}r.speed=w,T>1&&r.retry<=0&&(r.retry=5)}else r.speed=0;const f=o.ground(r.pos.x,r.pos.z,r.pos.y+.5);r.pos.y+=(f.y-r.pos.y)*Math.min(1,t*12);const g=r.body.root;if(g.visible=d&&!r.inside,!!g.visible){if(r.working=!r.path.length&&a.activity==="work"&&!!c&&(c.out!==null||c.id==="carriers")&&e.tideFactor(c)>.15,!r.path.length&&u<4.5&&!r.working){let p=Math.atan2(n.x-r.pos.x,n.z-r.pos.z)-r.heading;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;r.heading+=p*Math.min(1,t*4)}g.position.copy(r.pos),g.rotation.y=r.heading,r.body.setMood(a.wellbeing*2-1.1+a.opinion/200),r.body.animate(t,r.speed,r.path.length?"walk":r.working?"work":"idle",Math.max(0,i-r.pos.y))}}}nearest(t,e){let n=null,i=e;for(const o of this.list){if(o.inside||!o.body.root.visible)continue;const r=Math.hypot(o.pos.x-t.x,o.pos.z-t.z);r<i&&Math.abs(o.pos.y-t.y)<2.5&&(i=r,n=o)}return n}crowd(t,e){let n=0;for(const i of this.list)!i.inside&&Math.hypot(i.pos.x-t.x,i.pos.z-t.z)<e&&n++;return n}byAgent(t){return this.list[t]}}const Hg=4.3,Gg=7.2,Vg=2.1,Wg=19,ko=1.3;class $g{root=new Me;pos=new z;rot=0;speed=0;sail;roll=0;constructor(t){const e=(r,a,l,c,h)=>{const u=new ne(r,a);return u.position.set(l,c,h),u.castShadow=!0,this.root.add(u),u},n=new Re(1,.14,3.6),i=n.attributes.position;for(let r=0;r<i.count;r++){const a=i.getZ(r);a>.9&&(i.setX(r,i.getX(r)*(1-(a-.9)*.48)),i.setY(r,i.getY(r)+(a-.9)*.22))}n.computeVertexNormals(),e(n,t.map.deck,0,.1,0),e(new Re(.16,.1,3),t.map.tar,-1.25,.05,-.2),e(new Re(1.3,.07,.12),t.map.tar,-.65,.16,.6),e(new Re(1.3,.07,.12),t.map.tar,-.65,.16,-.9),e(new tn(.045,.06,3.8,6),t.map.tar,0,2.05,.5),e(new Re(.05,.05,2.2),t.map.tar,0,.75,-.55);const o=new _e;o.setAttribute("position",new $t([0,0,0,0,3,0,0,0,-2.1],3)),o.setAttribute("uv",new $t([0,0,0,1,1,0],2)),o.computeVertexNormals(),this.sail=e(o,t.map.cloth,0,.8,.5),e(new Re(.16,.22,.16),t.map.lamp,0,.42,1.5),e(new Re(.5,.3,.6),t.map.sack,0,.3,-1.3)}place(t,e,n,i,o){this.pos.set(t,Math.max(i.field.at(t,e),o)+.2,e),this.rot=n,this.speed=0,this.sync(0,0)}drive(t,e,n,i,o,r){const a=i.field,l=a.at(this.pos.x,this.pos.z),c=o>l+.12,h=c||l<2.3,u=c?15+r*4:h?10.5:1.4,d=h?5.2:2;e>0?this.speed+=d*e*t:e<0&&(this.speed-=7*t);const f=(h?.35:3.2)+(this.speed>u?4:0);this.speed=Math.max(0,this.speed-this.speed*f*t),this.rot-=n*t*(.55+1.1*Math.min(1,this.speed/5));const g=Math.sin(this.rot),x=Math.cos(this.rot),p=this.pos.x+g*this.speed*t,m=this.pos.z+x*this.speed*t,A=Math.max(a.at(p+g*1.6,m+x*1.6),o),T=Math.max(l,o),w={x:p,z:m},F=i.col.resolve(w,T,1.1);return A-T>.9||Math.abs(p)>850||Math.abs(m)>850?this.speed*=.2:(this.pos.x=w.x,this.pos.z=w.z,F&&(this.speed*=.5)),this.sync(t,n),c?"water":"mud"}rest(t,e,n){this.speed=0;const i=e.field.at(this.pos.x,this.pos.z);this.pos.y=Math.max(i,n)+.16,this.root.position.copy(this.pos),this.root.rotation.set(0,this.rot,n>i+.1?Math.sin(performance.now()*.0012)*.04:.12)}sync(t,e){this.roll=Kt(this.roll,e*Math.min(1,this.speed/8)*.32,Math.min(1,t*5)),this.root.position.copy(this.pos),this.root.rotation.set(0,this.rot,this.roll,"YXZ"),this.sail.rotation.y=Kt(this.sail.rotation.y,-e*.5+Math.sin(performance.now()*.002)*.05,Math.min(1,t*3))}ride(t,e,n){const i=t.field.at(this.pos.x,this.pos.z),o=e>i+.12;this.pos.y=Math.max(i,e)+.18+(o?Math.sin(n*6+this.pos.x*.3)*.03*Math.min(1,this.speed/6):0),this.root.position.y=this.pos.y}}class Xg{figure;skimmer;pos=new z;heading=0;vy=0;speed=0;grounded=!0;swimming=!1;mounted=!1;breath=1;depth=0;ground=0;surface="wood";indoor=!1;hasSkimmer=!1;onStep=()=>{};onSplash=()=>{};stepAcc=0;trial={x:0,z:0};constructor(t){this.figure=new Jh({coat:8007198,trim:8241060,skin:14265482,hair:2759700,legs:2762274,headwear:"none",height:1,build:1,satchel:!0}),this.skimmer=new $g(t)}teleport(t,e,n,i){const o=n.col.ground(t,e,i??60);this.pos.set(t,i??o.y,e),this.vy=0,this.swimming=!1,this.figure.root.position.copy(this.pos)}update(t,e,n,i,o,r,a,l){if(this.mounted){const S=this.skimmer.drive(t,e.axis("KeyS","KeyW")||e.axis("ArrowDown","ArrowUp"),e.axis("KeyA","KeyD")||e.axis("ArrowLeft","ArrowRight"),i,o,a);this.skimmer.ride(i,o,l),this.pos.copy(this.skimmer.pos),this.heading=this.skimmer.rot,this.speed=this.skimmer.speed,this.surface=S,this.ground=i.field.at(this.pos.x,this.pos.z),this.depth=0,this.swimming=!1,this.indoor=!1,this.breath=Math.min(1,this.breath+t*.1),this.figure.root.position.set(this.pos.x,this.pos.y+.12,this.pos.z),this.figure.root.rotation.y=this.heading,this.figure.animate(t,this.speed,"ride");return}this.hasSkimmer&&this.skimmer.rest(t,i,o);const c=e.axis("KeyA","KeyD")||e.axis("ArrowLeft","ArrowRight"),h=e.axis("KeyS","KeyW")||e.axis("ArrowDown","ArrowUp"),u=-Math.sin(n),d=-Math.cos(n);let f=u*h+Math.cos(n)*c,g=d*h-Math.sin(n)*c;const x=Math.hypot(f,g),p=x>.01;p&&(f/=x,g/=x);const m=i.col,A=m.ground(this.pos.x,this.pos.z,this.pos.y);this.depth=Math.max(0,o-A.y),this.swimming=this.depth>ko&&this.pos.y<=o-ko+.5;const T=e.held("ShiftLeft")||e.held("ShiftRight");let w=p?this.swimming?Vg:(T?Gg:Hg)*(1-Math.min(.62,this.depth*.5)):0;A.surface==="mud"&&!this.swimming&&(w*=.9),this.speed=Kt(this.speed,w,Math.min(1,t*(p?9:12)));let F=f*this.speed,I=g*this.speed;this.swimming?(I-=r*1.5,this.breath=Math.max(0,this.breath-t/48)):this.breath=Math.min(1,this.breath+t/14);const y=this.trial;y.x=St(this.pos.x+F*t,-845,845),y.z=St(this.pos.z+I*t,-845,845);const R=m.ground(y.x,y.z,this.pos.y),b=R.y-Math.max(this.pos.y,A.y),_=Math.hypot(y.x-this.pos.x,y.z-this.pos.z);!R.onDeck&&_>1e-4&&b/_>1.15&&!this.swimming&&(y.x=this.pos.x,y.z=this.pos.z,this.speed*=.5),m.resolve(y,this.pos.y,.36),this.pos.x=y.x,this.pos.z=y.z;const P=m.ground(this.pos.x,this.pos.z,this.pos.y);this.ground=P.y,this.surface=this.depth>.12?"water":P.surface,this.indoor=P.indoor;const B=o-ko;if(this.swimming||this.depth>ko&&this.pos.y<B+.3?(this.pos.y=Kt(this.pos.y,Math.max(P.y,B),Math.min(1,t*5)),this.vy=0,this.grounded=!1):(this.grounded&&e.pressed("Space")&&this.depth<.6&&(this.vy=5.4,this.grounded=!1),this.vy-=Wg*t,this.pos.y+=this.vy*t,this.pos.y<=P.y?(this.vy<-7&&this.depth>.4&&this.onSplash(),this.pos.y=P.y,this.vy=0,this.grounded=!0):this.pos.y-P.y<.3&&this.vy<=0&&this.grounded?(this.pos.y=P.y,this.vy=0):this.grounded=!1),p){let N=Math.atan2(f,g)-this.heading;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;this.heading+=N*Math.min(1,t*12)}this.grounded&&this.speed>.6&&(this.stepAcc+=this.speed*t,this.stepAcc>(T?1.9:1.35)&&(this.stepAcc=0,this.onStep(this.surface)));const O=this.figure;O.root.position.copy(this.pos),this.swimming&&(O.root.position.y=o-.75),O.root.rotation.y=this.heading,O.animate(t,this.speed,this.swimming?"swim":this.speed>.2?"walk":"idle",this.depth)}}class qg{yaw=0;pitch=.22;dist=5.5;target=new z;eye=new z;snap(t,e){this.yaw=e,this.target.copy(t),this.target.y+=1.55}update(t,e,n,i,o,r,a,l){this.yaw-=n.x*.0022*i,this.pitch=St(this.pitch+n.y*.0019*i*(o?-1:1),-.5,1.25);const c=r.indoor?3.2:r.mounted?8.5:5.6;this.target.x=r.pos.x,this.target.z=r.pos.z,this.target.y=Kt(this.target.y,r.pos.y+(r.swimming?.9:1.6),Math.min(1,t*10));const h=Math.sin(this.yaw)*Math.cos(this.pitch),u=Math.sin(this.pitch),d=Math.cos(this.yaw)*Math.cos(this.pitch);let f=c;const g=r.indoor?r.pos.y+2.05:1/0;for(let x=.6;x<=c;x+=.4){const p=this.target.x+h*x,m=this.target.y+u*x,A=this.target.z+d*x,T=Math.max(a.col.ground(p,A,m+.4).y,a.field.at(p,A))+.3;if(m<T||m>g){f=x-.4;break}}this.dist=Kt(this.dist,Math.max(.9,f),Math.min(1,t*(f<this.dist?14:3))),this.eye.set(this.target.x+h*this.dist,this.target.y+u*this.dist,this.target.z+d*this.dist),!r.swimming&&this.eye.y<l+.25&&(this.eye.y=l+.25),e.position.copy(this.eye),e.lookAt(this.target)}}const Ws=12.4,dl=168,Yg=3.2,jg=.35,Qh=60,Va=2;function tu(s,t=1){return Yg*(1+jg*Math.cos(ls*(s-Qh)/dl))*t}function Ii(s){return .5+.5*Math.cos(ls*(s-Qh)/dl)}function je(s,t){return tu(s,t.weirGain)*Math.cos(ls*(s-Va)/Ws)+t.surge}function di(s,t){return(je(s+.05,t)-je(s-.05,t))/.1}function Js(s,t,e=4){const n=[],i=Ws/2;let o=Math.ceil((s-Va)/i);for(;n.length<e;){const r=Va+o*i;r>s&&n.push({t:r,level:je(r,t),high:o%2===0}),o++}return n}function eu(s,t,e,n=Ws*2){let o=0;for(let r=0;r<48;r++)je(s+n*r/48,e)<t&&o++;return o/48}function Wa(s,t,e){const n=je(s,e)>=t;for(let i=.05;i<72;i+=.05)if(je(s+i,e)>=t!==n)return i;return 1/0}function Zo(s,t,e=24){let n=-1/0;for(let i=0;i<=e;i+=.2)n=Math.max(n,je(s+i,t));return n}const pe={salt:{name:"Brine salt",unit:"sack",base:5.5,blurb:"Raked from the pans at ebb. The Shelf's oldest export."},kelp:{name:"Greenline kelp",unit:"bale",base:2.2,blurb:"Cut on the low beds. Flour, fuel and glass-ash."},fish:{name:"Drift fish",unit:"crate",base:4.6,blurb:"Netted on the flood. Spoils nobody's appetite."},bread:{name:"Kelp loaf",unit:"loaf",base:2.5,blurb:"What the Low Rows actually eat."},oil:{name:"Lamp oil",unit:"flask",base:7,blurb:"Rendered from the catch. Nights are long on the water."},timber:{name:"Stilt timber",unit:"baulk",base:9,blurb:"Nothing grows here. Every post comes by ship."},glass:{name:"Brineglass",unit:"pane",base:28,blurb:"Salt and kelp-ash, fired green. Ships sail in for it."}},Jo=()=>({salt:0,kelp:0,fish:0,glass:0,timber:0,oil:0,bread:0}),Kg=s=>({...Jo(),...s}),Gc={bread:1,fish:.4,oil:.3,kelp:.15,salt:.1,timber:.05,glass:.02},fi=.6,$a=-.6,Zg=-1.5,Jg=-3.9;function Po(s,t,e,n,i,o=!0,r=.03){const a=Kg(n),l={};return Object.keys(a).forEach(c=>l[c]=[]),{id:s,name:t,site:e,stock:{...a},target:a,cash:i,float:i,tithed:o,spread:r,hist:l}}const Qg=[{id:"combine",name:"Rakers' Combine",blurb:"A cooperative of salt rakers who own their pans in common.",site:"saltworks",market:"yard",out:"salt",daily:17,tide:"ebb",tideElev:$a,faction:"combine",cash:420,wage:11,shares:{public:70,a0:20,bank:10},staff:[["Harrow Tem","Combine foreman","cot1","proud",30],["Bly Morrow","Raker","cot1","warm"],["Neve Ashlock","Raker","cot1","anxious"],["Corin Vael","Raker","cot2","frugal"],["Dunna Pike","Pan-boiler","cot2","warm",20],["Osk Hallet","Raker","cot2","sly"]]},{id:"mott",name:"Mott Pans",blurb:"The bank's own saltworks, leased pan by pan.",site:"mottpans",market:"yard",out:"salt",daily:10.5,tide:"ebb",tideElev:$a,faction:"bank",cash:380,wage:10,shares:{bank:80,public:20},staff:[["Jessamy Roke","Pan overseer","row1","sly"],["Pim Starling","Raker","row1","anxious"],["Uda Fenn","Raker","row1","frugal"],["Garrick Low","Raker","row2","proud"]]},{id:"kelpers",name:"Greenline Cutters",blurb:"They walk out with the ebb and cut until the water takes their knees.",site:"kelpbeds",market:"quay",out:"kelp",daily:29,tide:"ebb",tideElev:Zg,cash:300,wage:10.5,shares:{a10:50,bank:30,public:20},staff:[["Sorrel Wick","Kelp-master","row2","warm",25],["Tam Underhay","Cutter","row2","frugal"],["Lio Marsh","Cutter","row3","anxious"],["Brida Coyle","Cutter","row3","proud"]]},{id:"drifters",name:"Low Rows Drift Fleet",blurb:"Flat boats that sit on the mud until the sea comes to fetch them.",site:"driftquay",market:"quay",out:"fish",daily:17,tide:"flood",tideElev:0,cash:320,wage:11,shares:{a14:40,public:40,bank:20},staff:[["Cass Rowan","Fleet skipper","row3","proud"],["Emeric Shoal","Netter","row4","warm"],["Nan Tolliver","Netter","row4","frugal",35],["Jory Keel","Deckhand","row4","anxious"]]},{id:"halloran",name:"Halloran Deepwater",blurb:"A family boat with a keel, which is to say, ambitions.",site:"deepdock",market:"exchange",out:"fish",daily:13,tide:"none",cash:340,wage:11.5,shares:{a18:70,bank:30},staff:[["Petra Halloran","Boat owner","town1","frugal"],["Dov Halloran","Mate","town1","warm"],["Miro Sands","Deckhand","town1","sly"]]},{id:"glass",name:"Emberwell Glassworks",blurb:"The kilns that turn the Shelf's salt into something the world will pay for.",site:"glassworks",market:"exchange",out:"glass",inputs:{salt:2,kelp:1},daily:5.8,cash:520,wage:12.5,shares:{a21:55,bank:25,public:20},staff:[["Isolde Ferrow","Glassmaster","town2","proud"],["Kit Emberwell","Blower","town2","warm"],["Anselm Gray","Kiln-hand","town2","frugal"],["Rue Calder","Ash-burner","town3","anxious"]]},{id:"bakery",name:"Tallow & Crumb",blurb:"Kelp-flour loaves, out of the oven before the first bell.",site:"bakery",market:"exchange",out:"bread",inputs:{kelp:.34,fish:.03},daily:47,cash:260,wage:10.5,shares:{a25:60,bank:40},staff:[["Maud Kettering","Baker","row5","warm",40],["Ffion Dray","Oven-hand","row5","anxious"],["Olly Crumb","Delivery boy","row5","sly"]]},{id:"chandlery",name:"Wick & Render",blurb:"Lamp oil, tallow, and the smell that comes with them.",site:"chandlery",market:"exchange",out:"oil",inputs:{fish:.83},daily:15.6,cash:240,wage:11,shares:{a28:70,bank:30},staff:[["Silas Wick","Chandler","row6","frugal"],["Marta Render","Renderer","row6","proud"]]},{id:"carriers",name:"Causeway Carriers",blurb:"They buy where it is cheap and arrive where it is dear — tide permitting.",site:"carriers",market:"exchange",out:null,daily:0,cash:360,wage:11,shares:{a30:45,bank:35,public:20},staff:[["Tobin Kettering","Head carrier","row7","warm"],["Hesper Lund","Carrier","row7","sly"],["Joss Barrow","Carrier","row6","frugal"]]},{id:"tavern",name:"The Slack Water",blurb:"Named for the quarter hour when the sea does nothing at all.",site:"tavern",market:"exchange",out:null,inputs:{bread:2,fish:1.5,oil:.6},daily:0,cash:220,wage:10,shares:{a33:100},staff:[["Brannoch Sile","Tavern-keeper","tavern","warm",30],["Ivy Sile","Pot-girl","tavern","sly"]]},{id:"bank",name:"The Sluice Bank",blurb:"Keeper of the Weir, issuer of scrip, landlord of half the Low Rows.",site:"bank",market:"exchange",out:null,daily:0,faction:"bank",cash:0,wage:14,shares:{a35:60,public:40},staff:[["Aurel Mott","Governor of the Bank","manor","proud"],["Odalys Brenn","Ledger clerk","town3","frugal"],["Fenwick Stace","Teller","town3","anxious"]]},{id:"reeve",name:"The Tide-Reeve's Hall",blurb:"Tithes, tide tables, and the keeping of the sea wall.",site:"reevehall",market:"exchange",out:null,daily:0,faction:"reeve",cash:0,wage:13,shares:{},staff:[["Pell Arrow","Tide-Reeve","town4","anxious"],["Wren Dask","Lightkeeper","light","warm"]]},{id:"undertow",name:"The Undertow",blurb:"No tithe, no questions, no receipts. Reachable when the sea allows.",site:"hulk",market:"hulk",out:null,daily:0,faction:"undertow",cash:200,wage:9,shares:{a40:100},staff:[["Sabe Quill","Broker of the Hulk","hulk","sly"],["Little Agnes","Lookout","hulk","proud"]]}],tv=[["vask","The Vask House","vask","home",3.6,"player",0],["row1","No. 1 Low Rows","row1","home",3.5,"bank",4.4],["row2","No. 2 Low Rows","row2","home",3.7,"bank",4.4],["row3","No. 3 Low Rows","row3","home",3.9,"bank",4.6],["row4","No. 4 Low Rows","row4","home",4.1,"a33",4.6],["row5","No. 5 Low Rows","row5","home",4,"a18",4.6],["row6","No. 6 Low Rows","row6","home",3.6,"bank",4.4],["row7","No. 7 Low Rows","row7","home",4.3,"a30",4.2],["row8","No. 8 Low Rows (empty)","row8","home",3.4,"bank",4.2],["cot1","Raker Cottage East","cot1","home",3.2,"a0",3.6],["cot2","Raker Cottage West","cot2","home",3,"a0",3.6],["town1","Halloran House","town1","home",9,"a18",5.4],["town2","Kiln Row","town2","home",10,"a21",5.4],["town3","Clerks' Lodging","town3","home",11,"bank",5.4],["town4","Reeve's House","town4","home",12,"reeve",3],["manor","Mott Manor","manor","home",30,"a35",0],["light","The Drycrown Light","light","home",26,"reeve",0],["saltworks","Combine Pans","saltworks","works",3.1,"reeve",7],["mottpans","Mott Pans","mottpans","works",3.1,"bank",6],["kelpbeds","Greenline Sheds","kelpbeds","works",3.4,"reeve",4],["driftquay","Drift Quay","driftquay","works",3.3,"reeve",4],["deepdock","Halloran Dock","deepdock","works",6,"a18",0],["glassworks","Emberwell Kilns","glassworks","works",9,"a21",0],["bakery","Tallow & Crumb","bakery","shop",8.5,"bank",5],["chandlery","Wick & Render","chandlery","shop",8.5,"a28",0],["carriers","Carriers' Yard","carriers","works",8,"bank",5],["tavern","The Slack Water","tavern","shop",5,"a33",0],["bank","The Sluice Bank","bank","shop",12,"bank",0],["reevehall","Tide-Reeve's Hall","reevehall","shop",11,"reeve",0],["hulk","The Hulk","hulk","shop",2.5,"a40",0],["quayshed","Quay Shed","quayshed","store",3.2,"bank",2.5,40],["yardshed","Yard Salt-Loft","yardshed","store",3.4,"reeve",2.5,60],["cellar","Exchange Cellar","cellar","store",8,"bank",4,50]],ev=["to buy the house out from under the landlord","a keel boat, one day","to see the daughter apprenticed at the glassworks","to owe nobody by the next long moon","a stall at the Exchange","a dry floor, mostly","to leave the Shelf before the knees go","to out-earn the neighbours and have them know it","a quiet winter","to pay off the boat","to get the brother out of the bank's books"],Xa={drifters:4,halloran:5,bakery:4};function nv(s,t,e){if(s==="none")return 1;let n=0,i=0;for(let o=0;o<dl;o+=.25){const r=o%24;if(r<e||r>=e+12)continue;const a=je(o,{weirGain:1,surge:0});n+=St(s==="ebb"?(t-a)/.6:(a-t)/.6,0,1),i++}return n/i}function qa(s){const t=new Ve(s),e=[],n=Qg.map(l=>{const c=[];for(const[f,g,x,p,m]of l.staff){const A=e.length;c.push(A),e.push({id:A,name:f,role:g,firm:l.id,home:x,cash:Math.round(t.range(18,70)),savings:Math.round(t.range(0,60)),wellbeing:.8,opinion:-4,mem:[],friends:[],kin:[],trait:p,activity:"home",dest:x,oldNote:m??0,met:!1,goal:t.pick(ev),jitter:t.range(-.6,.6),arrears:0})}const h=nv(l.tide??"none",l.tideElev??0,Xa[l.id]??6),u=l.daily?l.daily/(c.length*12*h*.93):0,d=l.out?140:0;return{id:l.id,name:l.name,blurb:l.blurb,site:l.site,market:l.market,out:l.out,inputs:l.inputs??{},prod:u,tide:l.tide??"none",tideElev:l.tideElev??0,faction:l.faction??null,cash:l.cash,wage:l.wage,workers:c,maxWorkers:c.length+1,inv:Jo(),loan:d,shares:{...l.shares},dayStartCash:l.cash,profitToday:0,profitAvg:0,lossDays:0,alive:!0,wagePolicy:1,outToday:0}}),i={"Aurel Mott":900,"Isolde Ferrow":320,"Petra Halloran":280,"Brannoch Sile":190,"Sabe Quill":260,"Odalys Brenn":150};for(const l of e)i[l.name]&&(l.savings=i[l.name]);for(const l of e){const c=l.name.split(" ").pop();for(const h of e)l!==h&&(h.name.split(" ").pop()===c&&c!=="Agnes"?l.kin.push(h.id):(h.firm===l.firm||h.home===l.home)&&l.friends.length<3&&t.chance(.6)&&l.friends.push(h.id))}const o=tv.map(([l,c,h,u,d,f,g,x])=>({id:l,name:c,site:h,kind:u,elev:d,owner:f,rent:g,condition:l==="vask"?.55:l==="row8"?.5:.95,insured:!1,wet:!1,storage:x??0,floodCount:0})),r={exchange:Po("exchange","Sluicegate Exchange","exchange",{salt:60,kelp:70,fish:60,glass:20,timber:40,oil:40,bread:90},2200),yard:Po("yard","Rakers' Yard","yard",{salt:110,kelp:18,fish:14,timber:18,bread:16,oil:8},1300),quay:Po("quay","Low Rows Quay","quay",{kelp:80,fish:60,bread:40,oil:18,salt:16,timber:14},1300),hulk:Po("hulk","The Hulk","hulk",{glass:8,oil:10,salt:22,timber:10,fish:10},700,!1,.08)},a={version:1,seed:s,rng:t.state,t:7.5,lastHour:7,priceLevel:1,money0:1,markets:r,firms:n,agents:e,plots:o,bank:{cash:2600,scripOut:3200,deposits:0,confidence:.82,rate:.06,scripRate:1,run:!1,failed:!1,govDebt:0,writeOffs:0},gov:{cash:500,tithe:.04,wageTax:.1,propTax:.0012,seawall:!0,debt:0,revToday:0,spendToday:0,lastRev:0,lastSpend:0},player:{cash:22,scrip:0,deposit:0,inv:Jo(),cap:12,loans:[],paper:[],paperConf:.12,npcLoans:[],shares:{},standing:{bank:-10,combine:0,undertow:0,reeve:0},store:{},lien:400,lienDue:24*8,home:"vask",nextId:1,harvested:0,tradeProfit:0},weather:{storm:0,stormTarget:0,stormLeft:0,rain:0,fog:.25,wind:.3},news:[],stats:[],contracts:[],flags:{weirGain:1}};return a.bank.deposits=e.reduce((l,c)=>l+c.savings,0),a}const Ce=["salt","kelp","fish","bread","oil","timber","glass"],le=(s,t)=>({ok:!0,msg:s,value:t}),Et=s=>({ok:!1,msg:s});function ke(s,t,e){const n=s.s.player.standing;n[t]=St(n[t]+e,-100,100)}function Vc(s,t,e,n,i){const o=s.s.markets[t],r=o.stock[e];let a=0;for(let l=0;l<n&&o.stock[e]>=1;l++)a+=s.ask(t,e),o.stock[e]--;return o.stock[e]=r,i==="scrip"?a/s.s.bank.scripRate:i==="paper"?a/s.paperRate():a}function zr(s,t,e,n,i){const o=s.s,r=o.player,a=o.markets[t];if(!s.trades(t,e))return Et(`${a.name} does not deal in ${pe[e].name.toLowerCase()}.`);if(n=Math.min(n,Math.floor(a.stock[e]),r.cap-s.invCount()),n<=0)return Et(s.invCount()>=r.cap?"Your satchel is full.":"Nothing left on the boards.");if(i==="coin"){const g=s.marketBuy(t,e,n,r);return g.qty<=0?Et("Not enough coin."):(r.inv[e]+=g.qty,le(`Bought ${g.qty} ${pe[e].unit}${g.qty>1?"s":""} for ${g.cost.toFixed(1)} marks.`,g.cost))}const l=i==="scrip"?o.bank.scripRate:s.paperRate(),h={cash:(i==="scrip"?r.scrip:s.paperLimit())*l},u=h.cash,d=s.marketBuy(t,e,n,h);if(d.qty<=0)return Et(i==="scrip"?"Not enough scrip at today's rate.":"The dealer will not take that much of your paper.");const f=(u-h.cash)/l;return r.inv[e]+=d.qty,i==="scrip"?(r.scrip-=f,le(`Bought ${d.qty} for ${f.toFixed(1)} scrip (worth ${(f*l).toFixed(1)}).`,d.cost)):(a.cash-=d.cost,r.paper.push({id:r.nextId++,holder:t,amount:f,due:o.t+72,defaulted:!1}),le(`Bought ${d.qty} against a note for ${f.toFixed(1)} marks, due in three days.`,d.cost))}function Hr(s,t,e,n){const i=s.s.player,o=s.s.markets[t];if(!s.trades(t,e))return Et(`${o.name} does not deal in ${pe[e].name.toLowerCase()}.`);if(n=Math.min(n,i.inv[e]),n<=0)return Et("You have none to sell.");const r=s.marketSell(t,e,n,i);return r.qty<=0?Et("The dealer is out of coin."):(i.inv[e]-=r.qty,i.tradeProfit+=r.revenue,t==="yard"&&ke(s,"combine",.3),t==="hulk"&&(ke(s,"undertow",.6),ke(s,"reeve",-.3)),le(`Sold ${r.qty} for ${r.revenue.toFixed(1)} marks.`,r.revenue))}function iv(s,t,e){const n=s.s.player,i=Math.min(e,n.cap-s.invCount());return i<=0?Et("Your satchel is full."):(n.inv[t]+=i,n.harvested+=i,le(`+${i} ${pe[t].name.toLowerCase()}`,i))}function nu(s){return St(s.s.bank.rate+.03-s.s.player.standing.bank/1500,.02,.5)}function sv(s,t,e){const n=s.s,i=n.bank;if(i.run||i.failed)return Et("The Bank is not lending while there is a queue at the window.");if(t>s.creditLimit()+.01)return Et(`The Bank will advance you ${s.creditLimit().toFixed(0)} at most.`);if(t<5)return Et("Too small to be worth the ink.");const o=n.player;return o.loans.push({id:o.nextId++,principal:t,rate:nu(s),due:n.t+e*24}),o.scrip+=t,i.scripOut+=t,le(`The clerk counts out ${t.toFixed(0)} in Sluice scrip, due in ${e} days.`)}function Wc(s,t,e){const n=s.s.player,i=n.loans.find(r=>r.id===t);if(!i)return Et("No such loan.");const o=Math.min(e,i.principal,n.scrip);return o<=0?Et("Loans are repaid in scrip. Buy some at the window first."):(n.scrip-=o,i.principal-=o,s.s.bank.scripOut=Math.max(0,s.s.bank.scripOut-o),i.principal<.5?(n.loans=n.loans.filter(r=>r!==i),ke(s,"bank",4),le("Loan cleared. The clerk strikes your name from the page.")):le(`Repaid ${o.toFixed(1)} scrip.`))}function $c(s,t,e){const n=s.s.player,i=s.s.bank,o=i.scripRate;if(t){const l=Math.min(e,n.scrip);if(l<=0)return Et("You hold no scrip.");const c=l*o*.99;return i.cash<c||i.failed?(i.confidence=St(i.confidence-.03,0,1),Et('"The window is shut for today." Word of that will travel.')):(n.scrip-=l,n.cash+=c,i.cash-=c,i.scripOut=Math.max(0,i.scripOut-l),le(`${l.toFixed(0)} scrip → ${c.toFixed(1)} marks.`))}const r=Math.min(e,n.cash);if(r<=0)return Et("You have no coin.");const a=r/o*.99;return n.cash-=r,n.scrip+=a,i.cash+=r,i.scripOut+=a,le(`${r.toFixed(0)} marks → ${a.toFixed(1)} scrip.`)}function ov(s,t){const e=s.s.player,n=Math.min(t,e.cash);return n<=0?Et("You have no coin to deposit."):s.s.bank.failed?Et("The window is shut."):(e.cash-=n,e.deposit+=n,s.s.bank.cash+=n,le(`Deposited ${n.toFixed(0)} marks.`))}function rv(s,t){const e=s.s.player,n=s.s.bank,i=Math.min(t,e.deposit);return i<=0?Et("Nothing on deposit."):n.cash<i||n.failed?Et("The Bank cannot pay you out today."):(e.deposit-=i,e.cash+=i,n.cash-=i,le(`Withdrew ${i.toFixed(0)} marks.`))}function av(s){const t=s.s.player;if(t.lien<=0)return Et("The lien is already cleared.");if(t.cash<t.lien)return Et(`You need ${t.lien.toFixed(0)} marks in coin. The Bank does not take its own scrip for this.`);t.cash-=t.lien,s.s.bank.cash+=t.lien,t.lien=0;const e=s.plot("vask");return e.owner="player",e.rent=0,ke(s,"bank",10),s.news("The lien on the Vask house is paid in full. The deed is yours, clean.","you"),le("The lien is cleared.")}function Xc(s,t,e){const n=s.firm(t),i=s.s.player;if(!n)return Et("No such house.");const o=(n.shares.public??0)>=e?"public":(n.shares.bank??0)>=e?"bank":null;if(!o)return Et("Nobody is selling that many.");const r=e*s.sharePrice(n)*1.04;return i.cash<r?Et(`You need ${r.toFixed(0)} marks.`):(i.cash-=r,s.wallet(o).cash+=r,n.shares[o]-=e,i.shares[t]=(i.shares[t]??0)+e,n.shares.player=i.shares[t],n.faction&&ke(s,n.faction,1),le(`You now hold ${i.shares[t]}% of ${n.name}.`))}function qc(s,t,e){const n=s.firm(t),i=s.s.player;if(!n||(i.shares[t]??0)<e)return Et("You do not hold that many.");const o=e*s.sharePrice(n)*.96,r=s.s.markets.exchange;return r.cash<o?Et("No buyers on the floor today."):(r.cash-=o,i.cash+=o,i.shares[t]-=e,n.shares.player=i.shares[t],n.shares.public=(n.shares.public??0)+e,i.shares[t]||(delete i.shares[t],delete n.shares.player),le(`Sold ${e}% for ${o.toFixed(0)} marks.`))}function lv(s,t,e){const n=s.firm(t);if(!n||(s.s.player.shares[t]??0)<=50)return Et("You need a majority to set the wage.");const i=e-n.wagePolicy;n.wagePolicy=e;for(const o of n.workers)s.remember(s.s.agents[o],i>0?"raised wages":"cut wages",i*12);return n.faction==="combine"&&ke(s,"combine",i*8),le(`${n.name} now pays ${["lean","fair","generous"][e]} wages.`)}function cv(s,t){const e=s.firm(t),n=s.s.player;if(!e||e.alive)return Et("That house is still trading.");const i=240*s.s.priceLevel;if(n.cash<i)return Et(`Reopening ${e.name} takes ${i.toFixed(0)} marks of working capital.`);n.cash-=i,s.s.bank.cash+=60,e.cash=i-60,e.dayStartCash=e.cash,e.alive=!0,e.lossDays=0,e.profitAvg=0,e.shares={player:70,bank:30},n.shares[t]=70;for(const o of s.unemployed().slice(0,Math.max(2,e.maxWorkers-2)))o.firm=e.id,e.workers.push(o.id),s.remember(o,"gave work",18);return s.news(`${e.name} reopens under new ownership: yours.`,"you"),le(`You own 70% of ${e.name}.`)}function fl(s,t){const e=s.plot(t);return s.plotValue(e)*(e.owner==="bank"||e.owner==="reeve"?1.08:1.35)}function hv(s,t){const e=s.plot(t),n=s.s.player;if(!e||e.owner==="player")return Et("Not for sale.");if(["bank","reevehall","manor","light","hulk"].includes(e.id))return Et("That is not for sale at any price you can name.");const i=fl(s,t);return n.cash<i?Et(`The deed costs ${i.toFixed(0)} marks in coin.`):(n.cash-=i,s.wallet(e.owner).cash+=i,e.owner.startsWith("a")&&s.remember(s.s.agents[Number(e.owner.slice(1))],"bought deed",3),e.owner="player",e.storage&&(n.store[e.id]=Jo()),s.news(`You hold the deed to ${e.name}.`,"you"),le(`Deed signed: ${e.name}.`))}function uv(s,t){const e=s.plot(t),n=s.s.player,i=s.s.bank;if(!e||e.owner!=="player")return Et("That deed is not yours.");if(e.id==="vask"&&n.lien>0)return Et("The Bank holds a lien on this house. Clear it first.");const o=s.plotValue(e)*.9;if(i.cash<o+200||i.failed)return Et("The Bank is not buying property today.");i.cash-=o,n.cash+=o,e.owner="bank",e.insured=!1;const r=n.store[e.id];if(r){for(const a of Ce)n.inv[a]+=r[a];delete n.store[e.id]}return le(`Sold ${e.name} to the Bank for ${o.toFixed(0)} marks.`)}function dv(s,t){const e=s.plot(t),n=s.s.player;if(!e||e.owner!=="player")return Et("That deed is not yours.");if(e.condition>.97)return Et("Sound as the day it was raised.");if(e.wet)return Et("Wait for the water to leave.");const i=s.repairCost(e);if(n.inv.timber<i.timber)return Et(`Repairs need ${i.timber} baulks of timber in your satchel.`);if(n.cash<i.marks)return Et(`Labour will cost ${i.marks} marks.`);n.inv.timber-=i.timber,n.cash-=i.marks;const o=s.firm("carriers");(o?.alive?o:s.s.markets.exchange).cash+=i.marks,e.condition=1;for(const r of s.s.agents)r.home===e.id&&s.remember(r,"mended roof",9);return le(`${e.name} is sound again.`)}function fv(s,t,e){const n=s.plot(t);return!n||n.owner!=="player"?Et("That deed is not yours."):e&&n.wet?Et("The Bank does not insure a house that is already under water."):e&&s.s.bank.failed?Et("The Bank is writing no cover."):(n.insured=e,le(e?`Flood cover written: ${s.premium(n).toFixed(1)} marks a day at present odds.`:"Cover cancelled."))}function Yc(s,t,e){const n=s.plot(t);if(!n||n.owner!=="player"||n.kind==="store")return Et("You cannot set rent there.");const i=e-n.rent;n.rent=St(e,0,12);for(const o of s.s.agents)o.home===n.id&&s.remember(o,i>0?"raised rent":"eased rent",-i*6);return le(`Rent at ${n.name} is now ${n.rent.toFixed(1)} a day.`)}function Lo(s,t,e,n){const i=s.s.player,o=i.store[t],r=s.plot(t);if(!o||!r)return Et("You have no store there.");if(n>0){const l=Ce.reduce((h,u)=>h+o[u],0),c=Math.min(n,i.inv[e],r.storage-l);return c<=0?Et("Nothing to put in, or the loft is full."):(i.inv[e]-=c,o[e]+=c,le(`Stored ${c}.`))}const a=Math.min(-n,o[e],i.cap-s.invCount());return a<=0?Et("Nothing to take, or your satchel is full."):(o[e]-=a,i.inv[e]+=a,le(`Took ${a}.`))}function pv(s,t){const e=s.s.agents[t],n=s.s.player;if(!e.oldNote)return Et("They hold no Vask paper.");if(n.cash<e.oldNote)return Et(`The note is for ${e.oldNote} marks. You do not have it.`);n.cash-=e.oldNote,e.cash+=e.oldNote,n.paperConf=St(n.paperConf+.07,0,1),s.remember(e,"honoured old note",30);for(const i of[...e.friends,...e.kin])s.remember(s.s.agents[i],"heard well of you",6);return s.news(`You honoured a dead Vask note held by ${e.name}. People are talking about it.`,"you"),e.oldNote=0,s.s.flags.oldNotesPaid=(s.s.flags.oldNotesPaid??0)+1,le("The note is paid. They fold it once and hand it back to you.")}function iu(s,t){const e=s.s.player,n=e.paper.find(i=>i.id===t);return n?e.cash<n.amount?Et("Not enough coin."):(e.cash-=n.amount,s.wallet(n.holder).cash+=n.amount,e.paperConf=St(e.paperConf+(n.defaulted?.01:.035)+n.amount/2500,0,1),e.paper=e.paper.filter(i=>i!==n),le("Note redeemed early. That gets noticed.")):Et("No such note.")}function mv(s,t){const e=s.s.agents[t];return e.cash+e.savings>14||e.opinion<-20||s.s.player.npcLoans.some(n=>n.agent===t)?0:20+t%3*10}function gv(s,t,e){const n=s.s.agents[t],i=s.s.player;return i.cash<e?Et("You do not have that much coin."):(i.cash-=e,n.cash+=e,i.npcLoans.push({agent:t,amount:e,owed:e*1.12,due:s.s.t+72}),s.remember(n,"lent money",12),le(`Lent ${e} marks to ${n.name}; ${(e*1.12).toFixed(0)} due in three days.`))}function vv(s,t,e){const n=s.s.agents[t],i=s.s.player;return i.inv[e]<1?Et("You have none to give."):(i.inv[e]--,n.wellbeing=St(n.wellbeing+.08,0,1),s.remember(n,"gift",n.trait==="proud"?2:6),le(`${n.name} takes the ${pe[e].name.toLowerCase()}.`))}function su(s,t){const e=s.s,n=e.contracts.find(c=>c.id===t),i=e.player;if(!n)return Et("That job is gone.");if(i.inv[n.good]<n.qty)return Et(`You need ${n.qty} ${pe[n.good].name.toLowerCase()}.`);const o=e.agents[n.agent],r=s.firm(o.firm),a=r&&r.alive&&r.cash>n.pay?r:o,l=Math.min(n.pay,Math.max(0,a.cash));return i.inv[n.good]-=n.qty,r&&(r.inv[n.good]+=n.qty),a.cash-=l,i.cash+=l,s.remember(o,"delivered",10),r?.faction&&ke(s,r.faction,3),e.contracts=e.contracts.filter(c=>c!==n),le(`Delivered. ${o.name} pays ${l.toFixed(0)} marks.`,l)}const xv=[.88,1,1.14],_v=[.94,1,1.07];class Ns{s;rng;events=new Kh;rising=!0;constructor(t){if(this.s=t,this.rng=new Ve(t.rng),t.money0===1){t.money0=this.moneySupply(),this.scheduleAgents(Math.floor(t.t)%24),this.refreshContracts();for(const e of Object.values(t.markets))this.recordPrices(e)}this.rising=di(t.t,this.mods)>0}static create(t){return new Ns(qa(t))}serialize(){return this.s.rng=this.rng.state,JSON.stringify(this.s)}get mods(){return{weirGain:this.s.flags.weirGain??1,surge:this.s.weather.storm*1.1}}level(t=this.s.t){return je(t,this.mods)}get hod(){return(this.s.t%24+24)%24}get day(){return Lg(this.s.t)}advance(t){const e=this.s,n=e.weather;e.t+=t,n.storm+=(n.stormTarget-n.storm)*(1-Math.exp(-t*.7));const i=di(e.t,this.mods)>0;for(i!==this.rising&&(this.rising=i,this.events.emit("tideTurn",{high:!i,level:this.level()}));Math.floor(e.t)>e.lastHour;)e.lastHour++,this.hourTick(e.lastHour)}market(t){return this.s.markets[t]}trades(t,e){return this.s.markets[t].target[e]>0}price(t,e){const n=this.s.markets[t],i=n.target[e];if(!i)return 0;const o=i/Math.max(n.stock[e],.08*i);return pe[e].base*this.s.priceLevel*St(Math.pow(o,.8),.3,5)}ask(t,e){const n=this.s.markets[t];return this.price(t,e)*(1+n.spread)*(1+(n.tithed?this.s.gov.tithe:0))}bid(t,e){return this.price(t,e)*(1-this.s.markets[t].spread)}marketBuy(t,e,n,i,o=!0){const r=this.s.markets[t];let a=0,l=0;if(!r.target[e])return{qty:0,cost:0};for(;a<n-1e-6;){const c=Math.min(1,n-a);if(r.stock[e]<c)break;const h=this.price(t,e)*(1+r.spread),u=o&&r.tithed?h*this.s.gov.tithe:0,d=(h+u)*c;if(i.cash<d)break;i.cash-=d,r.cash+=h*c,this.govIncome(u*c),r.stock[e]-=c,a+=c,l+=d}return{qty:a,cost:l}}marketSell(t,e,n,i){const o=this.s.markets[t];let r=0,a=0;if(!o.target[e])return{qty:0,revenue:0};for(;r<n-1e-6;){const l=Math.min(1,n-r),c=this.price(t,e)*(1-o.spread)*l;if(o.cash<c)break;o.cash-=c,i.cash+=c,o.stock[e]+=l,r+=l,a+=c}return{qty:r,revenue:a}}recordPrices(t){for(const e of Ce){if(!t.target[e])continue;const n=t.hist[e];n.push(this.price(t.id,e)),n.length>120&&n.shift()}}wallet(t){const e=this.s;return t==="player"?e.player:t==="bank"?e.bank:t==="reeve"?e.gov:t==="public"?e.markets.exchange:t in e.markets?e.markets[t]:e.agents[Number(t.slice(1))]}ownerName(t){return t==="player"?"You":t==="bank"?"The Sluice Bank":t==="reeve"?"The Tide-Reeve":t==="public"?"Small holders":t in this.s.markets?this.s.markets[t].name:this.s.agents[Number(t.slice(1))].name}firm(t){return this.s.firms.find(e=>e.id===t)}plot(t){return this.s.plots.find(e=>e.id===t)}agentByName(t){return this.s.agents.find(e=>e.name===t)}homeMarket(t){return t.home.startsWith("row")||t.home==="tavern"?"quay":t.home.startsWith("cot")?"yard":t.home==="hulk"?"hulk":"exchange"}unemployed(){return this.s.agents.filter(t=>!t.firm)}causewayOpen(){return this.level()<fi-.1}news(t,e){const n={t:this.s.t,text:t,kind:e};this.s.news.push(n),this.s.news.length>40&&this.s.news.shift(),this.events.emit("news",n)}remember(t,e,n){t.mem.push({t:this.s.t,kind:e,v:n}),t.mem.length>8&&t.mem.shift(),t.opinion=St(t.opinion+n,-100,100)}govIncome(t){this.s.gov.cash+=t,this.s.gov.revToday+=t}govSpend(t,e){const n=this.s.gov,i=Math.max(0,Math.min(t,n.cash));return n.cash-=i,n.spendToday+=i,e.cash+=i,i}plotValue(t){const e=t.rent>0?t.rent:t.kind==="home"?4.5:5,n=this.s.bank.rate/7+.016,i=Zo(this.s.t,this.mods,72),o=St((i-t.elev+.6)/1.6,0,1),r=.45+.55*eu(this.s.t,t.elev,this.mods,72)*(1-.5*o);return e*(.35+.65*t.condition)*r/n}floodOdds(t){const e=Zo(this.s.t,{weirGain:this.mods.weirGain,surge:0},24);return St((e+1.1*Math.max(this.s.weather.storm,.25)-t.elev+.35)/1.2,.02,1)}premium(t){return this.plotValue(t)*.012*this.floodOdds(t)*1.4+.2}repairCost(t){const e=1-t.condition;return{timber:Math.ceil(e*6),marks:Math.round(e*24*this.s.priceLevel)}}firmValue(t){return t.alive?Math.max(60,t.cash-t.loan+22*Math.max(0,t.profitAvg)):60}sharePrice(t){return this.firmValue(t)/100}agentWorth(t){let e=t.cash+t.savings;for(const n of this.s.firms)e+=(n.shares["a"+t.id]??0)*this.firmValue(n)/100;return e}moneySupply(){const t=this.s;let e=t.gov.cash+t.player.cash+t.player.deposit+t.player.scrip*t.bank.scripRate;for(const n of t.agents)e+=n.cash+n.savings;for(const n of t.firms)e+=n.cash;for(const n of Object.values(t.markets))e+=n.cash;return e}cpi(){let t=0,e=0;for(const n of Ce){const i=Gc[n]??0;t+=i*this.price("exchange",n),e+=i*pe[n].base}return t/e}gini(){const t=this.s.agents.map(o=>Math.max(0,this.agentWorth(o))).sort((o,r)=>o-r),e=t.length,n=t.reduce((o,r)=>o+r,0)||1;let i=0;return t.forEach((o,r)=>i+=(2*(r+1)-e-1)*o),i/(e*n)}reserveRatio(){const t=this.s.bank;return t.cash/(t.scripOut+t.deposits+this.s.player.deposit+1)}hourTick(t){const e=this.s,n=t%24,i=this.level(t);this.weatherTick(n),e.flags.strike>0&&e.flags.strike--,e.flags.fair>0&&e.flags.fair--,n===5&&this.firmsBuyInputs(),this.production(n,i),n>=6&&n<=20&&this.carriers(i),this.floods(i),this.bankTick(),this.scheduleAgents(n),n===17&&this.payWages(),n===18&&this.households(),n===9&&this.day%2===0&&this.tradeShip();for(const o of Object.values(e.markets))this.recordPrices(o);n===0&&this.dailyClose(),this.events.emit("hour",{t:e.t})}weatherTick(t){const e=this.s.weather;e.stormLeft>0?(e.stormLeft--,e.stormLeft===0&&(e.stormTarget=0,this.news("The weather is breaking. The surge is going out of the water.","tide"))):this.day>2&&this.rng.chance(.011+.01*Ii(this.s.t))&&(e.stormTarget=this.rng.range(.55,1),e.stormLeft=this.rng.int(7,15),this.news(`Storm glass is falling. The Reeve warns of a surge of ${(e.stormTarget*1.1).toFixed(1)} m on top of the tide.`,"tide"));const n=t>=4&&t<=8?1:0;e.fog=St(Kt(e.fog,n*(.35+.5*(1-Ii(this.s.t)))+this.rng.range(0,.12),.25),0,1),e.rain=St(Kt(e.rain,e.storm>.3?e.storm:this.rng.chance(.04)?.4:0,.3),0,1),e.wind=St(.2+e.storm*.75+this.rng.range(-.08,.12),0,1)}morale(t){if(!t.workers.length)return 0;let e=0;for(const n of t.workers)e+=this.s.agents[n].wellbeing;return .55+.45*(e/t.workers.length)}tideFactor(t,e=this.level()){let n=1;return t.tide==="ebb"?n=St((t.tideElev-e)/.6,0,1):t.tide==="flood"&&(n=St((e-t.tideElev)/.6,0,1)),t.out==="fish"&&(n*=1-.9*this.s.weather.storm),t.id==="combine"&&this.s.flags.strike>0&&(n=0),n}production(t,e){for(const n of this.s.firms){if(!n.alive||!n.out)continue;const i=Xa[n.id]??6;if(t<i||t>=i+12)continue;let o=n.workers.length*n.prod*this.tideFactor(n,e)*this.morale(n)*_v[n.wagePolicy];for(const a of Ce){const l=n.inputs[a];l&&(o=Math.min(o,n.inv[a]/l))}if(o<=0)continue;for(const a of Ce){const l=n.inputs[a];l&&(n.inv[a]-=o*l)}n.inv[n.out]+=o,n.outToday+=o;const r=Math.floor(n.inv[n.out]);r>=1&&(n.inv[n.out]-=this.marketSell(n.market,n.out,r,n).qty)}}firmsBuyInputs(){for(const t of this.s.firms)if(t.alive){for(const e of Ce){const n=t.inputs[e];if(!n)continue;const i=t.out?t.workers.length*t.prod*12*n*1.15-t.inv[e]:n;i>0&&(t.inv[e]+=this.marketBuy(this.cheapest(e,i),e,i,t).qty)}t.site!=="hulk"&&this.marketBuy(t.market,"timber",.3,t)}}cheapest(t,e){const n=this.causewayOpen()?["exchange","quay","yard"]:["exchange","quay"];let i="exchange",o=1/0;for(const r of n){const a=this.s.markets[r];if(!a.target[t]||a.stock[t]<Math.min(e,2))continue;const l=this.price(r,t);l<o&&(o=l,i=r)}return i}carriers(t){const e=this.firm("carriers");if(!e||!e.alive||!e.workers.length)return;let n=e.workers.length*6;const i=[["exchange","quay",!0],["exchange","yard",t<fi-.1]];for(const[o,r,a]of i)if(a)for(const l of Ce){if(n<=0)return;if(!this.trades(o,l)||!this.trades(r,l))continue;const c=this.price(o,l),h=this.price(r,l),[u,d]=h>c*1.11?[o,r]:c>h*1.11?[r,o]:[null,null];if(!u||!d)continue;const f=Math.min(4,n),g=this.marketBuy(u,l,f,e,!1);g.qty>0&&(this.marketSell(d,l,g.qty,e),n-=g.qty)}}floods(t){const e=this.s;for(const n of e.plots){const i=t-n.elev;if(i>0){n.wet||(n.wet=!0,n.floodCount++,this.events.emit("flood",{plot:n}),(n.owner==="player"||n.id==="row3")&&this.news(`The sea is over the sill at ${n.name}.`,"tide")),n.condition=St(n.condition-.035*(i+.3)*(e.gov.seawall?.6:1),.05,1);const o=e.player.store[n.id];if(o)for(const r of Ce)o[r]=Math.floor(o[r]*.88)}else if(n.wet){if(n.wet=!1,n.insured&&n.owner==="player"&&n.condition<.9){const o=Math.min(e.bank.cash,this.repairCost(n).marks+this.repairCost(n).timber*this.price("exchange","timber"));e.bank.cash-=o,e.player.cash+=o,e.bank.confidence=St(e.bank.confidence-o/4e3,0,1),this.news(`Flood cover on ${n.name} pays out ${o.toFixed(0)} marks.`,"you")}if(n.owner!=="player"&&n.condition<.8){const o=this.wallet(n.owner),r=(.9-n.condition)*30;o.cash>r+50&&this.marketBuy("exchange","timber",2,o).qty>0&&(o.cash-=r*.5,e.markets.exchange.cash+=r*.5,n.condition=.9)}}}}bankTick(){const t=this.s,e=t.bank,n=this.reserveRatio(),i=St(.1+2*n-e.writeOffs/1500,0,1);if(e.confidence+=(i-e.confidence)*.025,e.writeOffs*=.995,!e.run&&e.confidence<.34?(e.run=!0,this.news("There is a queue at the Sluice Bank window. People want coin for their scrip.","bank"),this.events.emit("bankRun",{started:!0})):e.run&&e.confidence>.5&&(e.run=!1,this.news("The queue at the Bank has gone home. Scrip is passing again.","bank"),this.events.emit("bankRun",{started:!1})),e.run){const r=Math.min(e.scripOut*.03,e.cash*.6);if(e.scripOut-=r,e.cash-=r,!e.failed&&e.cash<60){e.failed=!0;const a=t.player,l=a.deposit*.5;a.deposit-=l;for(const c of t.agents){const h=c.savings*.4;c.savings-=h,e.deposits-=h,c.wellbeing*=.85}this.news(`The Sluice Bank has shut its window. Deposits are cut${l>1?`; you lose ${l.toFixed(0)} marks`:""}.`,"bank")}}const o=St(.3+.7*e.confidence*Math.min(1,n/.2),.2,1)*(e.failed?.6:1);e.scripRate+=(o-e.scripRate)*.12,e.failed&&e.cash>600&&e.confidence>.45&&(e.failed=!1,this.news("The Sluice Bank reopens under the Reeve's seal.","bank"))}scheduleAgents(t){const e=this.day;for(const n of this.s.agents){const i=this.firm(n.firm),o=i?Xa[i.id]??6:6;let r;n.role==="Lightkeeper"?r=t>=15||t<9?"work":"sleep":t>=22||t<o-1?r="sleep":i&&i.alive&&t>=o&&t<o+11?r="work":!i&&t>=9&&t<13||t===17||t===18&&n.id%2===0?r="market":t>=19&&n.cash>20&&(n.trait!=="frugal"||(e+n.id)%3===0)?r="tavern":r="home",n.activity=r,n.dest=r==="work"&&i?i.site:r==="market"?this.s.markets[this.homeMarket(n)].site:r==="tavern"?"tavern":n.home,r==="work"&&i&&(i.site==="saltworks"||i.site==="mottpans")&&!n.home.startsWith("cot")&&!this.causewayOpen()&&(n.dest="exchange")}}payWages(){const t=this.s;for(const e of t.firms){if(!e.alive||!e.workers.length)continue;const n=e.id==="bank"?t.bank:e.id==="reeve"?t.gov:e,i=e.wage*xv[e.wagePolicy]*t.priceLevel**.5,o=i*e.workers.length,r=St(n.cash/o,0,1);for(const a of e.workers){const l=t.agents[a],c=i*r,h=c*t.gov.wageTax;n.cash-=c,e.id==="reeve"&&(t.gov.spendToday+=c),l.cash+=c-h,this.govIncome(h),r<.95&&(l.wellbeing*=.93)}}}households(){const t=this.s,e=t.flags.fair>0?1.4:1,n=this.firm("tavern");for(const i of t.agents){const o=this.homeMarket(i);if(i.firm||this.govSpend(5.5*t.priceLevel,i),i.cash<12&&i.savings>0){const h=Math.min(i.savings,25,t.bank.cash);i.savings-=h,t.bank.deposits-=h,t.bank.cash-=h,i.cash+=h}let r=0,a=0;for(const h of Ce){const u=(Gc[h]??0)*(h==="bread"||h==="oil"?e:1);if(!u)continue;const d=this.trades(o,h)&&t.markets[o].stock[h]>=u?o:"exchange",f=h==="bread"?3:h==="fish"||h==="oil"?1.5:.5;r+=f,a+=f*this.marketBuy(d,h,u,i).qty/u}i.wellbeing=St(Kt(i.wellbeing,a/r,.3),.05,1);const l=this.plot(i.home);if(l&&l.rent>0){const h=t.agents.filter(f=>f.home===i.home).length,u=l.rent*(.4+.6*l.condition)*t.priceLevel**.5/h+i.arrears,d=Math.min(u,Math.max(0,i.cash-2));i.cash-=d,this.wallet(l.owner).cash+=d,i.arrears=Math.min(30,u-d),i.arrears>1&&(i.wellbeing*=.96),l.owner==="player"&&l.condition<.5&&this.rng.chance(.3)&&this.remember(i,"damp",-2)}if(i.savings>180&&t.bank.cash>200){const h=(i.savings-180)*.015;i.savings-=h,t.bank.deposits-=h,t.bank.cash-=h,i.cash+=h}const c=Math.max(0,i.cash-32)*.09*e+(i.activity==="tavern"?Math.min(1.4,Math.max(0,i.cash-10)):0);if(c>0){const h=c*.35,u=this.marketBuy("exchange","glass",h/this.ask("exchange","glass"),i).cost,d=c-h+(h-u)*.5;n?.alive&&(i.cash-=d,n.cash+=d,i.wellbeing=St(i.wellbeing+.015,0,1))}if(i.cash>150){const h=Math.min(30,i.cash-120);i.cash-=h,i.savings+=h,t.bank.deposits+=h,t.bank.cash+=h}}}tradeShip(){const e=this.s.markets.exchange;let n=0,i=0;const o=Math.min(36,e.target.timber*1.45-e.stock.timber);if(o>0){const a=Math.min(o*7.4,e.cash*.4);e.cash-=a,e.stock.timber+=a/7.4}const r=[["glass",42,12],["salt",9,30]];for(const[a,l,c]of r){let h=0;for(;h<c&&e.stock[a]>.4*e.target[a]&&this.price("exchange",a)*(1+e.spread)<l;){const u=this.price("exchange",a)*(1+e.spread);e.cash+=u,e.stock[a]--,i+=u,h++}n+=h}this.news(n>4?`A trade ship clears the Weir: timber landed, ${i.toFixed(0)} marks of glass and salt taken aboard.`:"A trade ship lands timber but finds Shelf prices too dear and sails half empty.","market")}dailyClose(){const t=this.s,e=t.bank,n=this.day;for(const l of t.firms){if(!l.alive)continue;const c=this.plot(l.site);if(c&&c.rent>0&&l.id!=="bank"&&l.id!=="reeve"){const d=Math.min(l.cash,c.rent*t.priceLevel**.5);l.cash-=d;const f=this.wallet(c.owner);f.cash+=d,c.owner==="reeve"&&(t.gov.revToday+=d)}if(l.id==="tavern")for(const d of Ce)l.inv[d]=0;if(l.loan>0){const d=Math.min(l.cash,l.loan*e.rate/7);l.cash-=d,e.cash+=d}if(l.profitToday=l.cash-l.dayStartCash,l.profitAvg=Kt(l.profitAvg,l.profitToday,.25),l.lossDays=l.profitToday<-1?l.lossDays+1:Math.max(0,l.lossDays-1),l.id==="bank"||l.id==="reeve"){l.outToday=0;continue}const h=l.wage*Math.max(1,l.workers.length);if(l.cash<h&&l.loan<420&&!e.run&&!e.failed)l.loan+=70,l.cash+=70,e.scripOut+=70;else if(l.loan>0&&(l.cash>h*5||e.failed)){const d=Math.min(l.loan,e.failed?l.cash*.2:40);l.loan-=d,l.cash-=d,e.scripOut=Math.max(0,e.scripOut-d)}if(l.profitToday>0&&l.cash>h*3.5){const d=Math.min(l.profitToday*.5,l.cash-h*3.5);for(const[f,g]of Object.entries(l.shares))this.wallet(f).cash+=d*g/100;l.cash-=d}if(l.cash>h*9){const d=(l.cash-h*9)*.12;for(const[f,g]of Object.entries(l.shares))this.wallet(f).cash+=d*g/100;l.cash-=d}const u=this.unemployed();if(l.lossDays>=4&&l.profitAvg<-l.wage*.4&&l.cash<h*6&&l.workers.length>1){const d=t.agents[l.workers.pop()];d.firm=null,d.wellbeing*=.8,l.lossDays=1,this.news(`${l.name} lets ${d.name} go.`,"people")}else if(l.profitAvg>l.wage*.7&&l.workers.length<l.maxWorkers&&u.length){const d=u.sort((f,g)=>g.wellbeing-f.wellbeing)[0];d.firm=l.id,l.workers.push(d.id),this.news(`${d.name} takes a place at ${l.name}.`,"people")}else if(l.profitAvg>l.wage*2&&l.workers.length<l.maxWorkers&&!u.length){const d=t.firms.filter(f=>f.alive&&f!==l&&f.out&&f.workers.length>1&&f.profitAvg<l.profitAvg*.25).sort((f,g)=>f.profitAvg/f.workers.length-g.profitAvg/g.workers.length)[0];if(d){const f=t.agents[d.workers.pop()];f.firm=l.id,l.workers.push(f.id),l.wage*=1.03,this.news(`${f.name} leaves ${d.name} for better pay at ${l.name}.`,"people")}}else l.profitAvg>h*.3?l.wage*=1.012:l.lossDays>=2&&l.wage>7.5&&(l.wage*=.988);l.lossDays>=7&&l.loan>=420&&l.cash<h&&this.bankrupt(l),l.dayStartCash=l.cash,l.outToday=0}const i=this.reserveRatio();e.rate=St(Kt(e.rate,.06+.5*(.4-i)+(e.run?.12:0),.35),.02,.4);const o=e.scripOut+e.deposits+t.player.deposit;if(!e.run&&!e.failed&&e.cash>o*.38){const l=(e.cash-o*.38)*.25,c=this.firm("bank");for(const[h,u]of Object.entries(c.shares))this.wallet(h).cash+=l*u/100;e.cash-=l}for(const l of t.agents){const c=Math.min(e.cash,l.savings*e.rate*.35/7);l.savings+=c,e.deposits+=c}for(const l of Object.values(t.markets)){const c=l.cash-l.float*t.priceLevel;if(!(c<=0))if(l.cash-=c,l.tithed){this.govIncome(c*.4);for(const h of t.agents)h.cash+=c*.6/t.agents.length}else this.firm("undertow").cash+=c}this.govClose(),this.playerClose();for(const l of t.agents){const c=[...l.friends,...l.kin];if(!c.length)continue;const h=c.reduce((u,d)=>u+t.agents[d].opinion,0)/c.length;l.opinion+=(h-l.opinion)*.1}this.rng.chance(.1)&&(t.markets.quay.stock.fish+=34,this.news("A shoal runs into the bay. The Quay is knee-deep in fish.","market"));const r=this.firm("combine");r?.alive&&!t.flags.strike&&this.morale(r)<.82&&this.rng.chance(.35)&&(t.flags.strike=30,this.news("The Rakers' Combine downs rakes. No salt from the common pans until tomorrow night.","people")),(n-3)%7===0&&(t.flags.fair=24,this.news("Springtide Fair: lamps on every boardwalk, and nobody is counting loaves.","people")),this.refreshContracts();const a=this.moneySupply();t.priceLevel+=(Math.pow(a/t.money0,.5)-t.priceLevel)*.15,t.stats.push({day:n,cpi:this.cpi(),money:a,unemployment:this.unemployed().length/t.agents.length,gini:this.gini(),scripRate:e.scripRate,rate:e.rate,paperRate:this.paperRate(),netWorth:this.playerNetWorth()}),t.stats.length>60&&t.stats.shift(),this.events.emit("day",{day:n})}bankrupt(t){const e=this.s;t.alive=!1;for(const n of t.workers)e.agents[n].firm=null,e.agents[n].wellbeing*=.75;t.workers=[],e.bank.writeOffs+=t.loan,e.bank.scripOut=Math.max(0,e.bank.scripOut-t.loan*.3),t.loan=0,t.shares={bank:100},e.player.shares[t.id]&&delete e.player.shares[t.id],this.news(`${t.name} is bankrupt. The Bank holds what is left.`,"market"),this.events.emit("bankrupt",{firm:t})}govClose(){const t=this.s,e=t.gov,n=t.bank;for(const i of t.plots){if(i.owner==="reeve")continue;const o=this.wallet(i.owner),r=Math.min(Math.max(0,o.cash),this.plotValue(i)*e.propTax);o.cash-=r,this.govIncome(r)}if(e.seawall=e.cash>60,e.seawall){this.govSpend(9*t.priceLevel,t.markets.exchange);const i=this.firm("carriers");i?.alive&&this.govSpend(6*t.priceLevel,i)}if(e.cash<40&&!n.failed)e.cash+=90,e.debt+=90,n.govDebt+=90,n.scripOut+=90,e.tithe=Math.min(.09,e.tithe+.005),this.news(`The Reeve borrows from the Bank and raises the tithe to ${(e.tithe*100).toFixed(1)}%.`,"reeve");else if(e.cash>450)if(e.debt>0){const i=Math.min(e.debt,90);e.cash-=i,e.debt-=i,n.govDebt-=i,n.scripOut=Math.max(0,n.scripOut-i)}else e.tithe>.025&&(e.tithe-=.005,this.news(`The Hall is flush. The tithe eases to ${(e.tithe*100).toFixed(1)}%.`,"reeve"));if(e.cash>600&&e.debt<=0){const i=(e.cash-600)*.1,o=t.plots.filter(a=>a.owner!=="player"&&!a.wet).sort((a,l)=>a.condition-l.condition)[0];o&&o.condition<.85&&(o.condition=Math.min(1,o.condition+.2),this.govSpend(i*.4,this.firm("carriers")?.alive?this.firm("carriers"):t.markets.exchange));const r=i*.6/t.agents.length;for(const a of t.agents)this.govSpend(r,a)}if(e.debt>0){const i=Math.min(e.cash,e.debt*n.rate/7);e.cash-=i,n.cash+=i}e.lastRev=e.revToday,e.lastSpend=e.spendToday,e.revToday=0,e.spendToday=0}paperOutstanding(){return this.s.player.paper.reduce((t,e)=>t+e.amount,0)}liquid(){const t=this.s.player;return t.cash+t.deposit*.9+t.scrip*this.s.bank.scripRate}paperRate(){const t=this.paperOutstanding(),e=St(this.liquid()*1.5/(t+1),.4,1);return St(this.s.player.paperConf*e+(this.s.flags.weirHeld?.25:0),.05,1)}paperLimit(){return Math.max(0,30+420*this.s.player.paperConf-this.paperOutstanding())}invCount(){return Ce.reduce((t,e)=>t+this.s.player.inv[e],0)}debtTotal(){return this.s.player.loans.reduce((t,e)=>t+e.principal,0)}creditLimit(){const t=this.s.player;let e=60+t.standing.bank*2.5+t.deposit*.8;for(const n of this.s.plots)n.owner==="player"&&(e+=this.plotValue(n)*.55);for(const[n,i]of Object.entries(t.shares))e+=i*this.sharePrice(this.firm(n))*.4;return Math.max(0,e-this.debtTotal())}playerAssets(){const t=this.s,e=t.player,n=[{label:"Coin",value:e.cash},{label:"Sluice scrip",value:e.scrip*t.bank.scripRate},{label:"On deposit",value:e.deposit}];let i=0;for(const o of Ce){let r=e.inv[o];for(const a of Object.values(e.store))r+=a[o];i+=r*this.bid("exchange",o)}return n.push({label:"Goods",value:i}),n.push({label:"Deeds",value:t.plots.filter(o=>o.owner==="player").reduce((o,r)=>o+this.plotValue(r),0)}),n.push({label:"Shares",value:Object.entries(e.shares).reduce((o,[r,a])=>o+a*this.sharePrice(this.firm(r)),0)}),n.push({label:"Owed to you",value:e.npcLoans.reduce((o,r)=>o+r.owed,0)}),n}playerLiabilities(){const t=this.s.player;return[{label:"Bank loans (scrip)",value:this.debtTotal()*this.s.bank.scripRate},{label:"Your notes outstanding",value:this.paperOutstanding()},{label:"Lien on the Vask house",value:t.lien}]}playerNetWorth(){return this.playerAssets().reduce((t,e)=>t+e.value,0)-this.playerLiabilities().reduce((t,e)=>t+e.value,0)}playerClose(){const t=this.s,e=t.player,n=t.bank;for(const i of e.loans)if(i.principal*=1+i.rate/7,t.t>i.due){const o=Math.min(i.principal,e.scrip);if(e.scrip-=o,i.principal-=o,n.scripOut=Math.max(0,n.scripOut-o),i.principal>.5){const r=Math.min(i.principal*n.scripRate,e.cash+e.deposit),a=Math.min(r,e.deposit);e.deposit-=a,e.cash-=r-a,n.cash+=r-a,i.principal-=r/Math.max(.2,n.scripRate)}i.principal>.5&&(i.principal*=1.05,i.due+=24,e.standing.bank=St(e.standing.bank-6,-100,100),this.news("A loan of yours is past due. The Bank adds its penalty and makes a note of you.","you"))}if(e.loans=e.loans.filter(i=>i.principal>.5),e.deposit>0&&!n.failed){const i=Math.min(n.cash,e.deposit*n.rate*.35/7);e.deposit+=i}for(const i of e.paper)if(!(t.t<i.due))if(e.cash>=i.amount)e.cash-=i.amount,this.wallet(i.holder).cash+=i.amount,e.paperConf=St(e.paperConf+.025+i.amount/2500,0,1),i.holder.startsWith("a")&&this.remember(t.agents[Number(i.holder.slice(1))],"honoured",8),this.events.emit("paperDue",{paper:i,paid:!0}),i.amount=0;else{if(!i.defaulted){if(e.paperConf=St(e.paperConf-.12,.02,1),i.holder.startsWith("a"))this.remember(t.agents[Number(i.holder.slice(1))],"dishonoured",-28);else for(const o of t.agents)this.rng.chance(.3)&&(o.opinion=St(o.opinion-5,-100,100));this.news("A note with your name on it was presented and not paid. People will hear.","you")}i.defaulted=!0,i.amount*=1.04,this.events.emit("paperDue",{paper:i,paid:!1})}e.paper=e.paper.filter(i=>i.amount>.01);for(const i of e.npcLoans){if(t.t<i.due)continue;const o=t.agents[i.agent],r=Math.min(i.owed,Math.max(0,o.cash-6));o.cash-=r,e.cash+=r,i.owed-=r,i.owed>.5?(i.due+=48,this.news(`${o.name} could only pay ${r.toFixed(0)} of what they owe you, and asks for two more days.`,"you")):(this.remember(o,"repaid",6),this.news(`${o.name} has paid you back in full.`,"you"))}e.npcLoans=e.npcLoans.filter(i=>i.owed>.5);for(const i of t.plots){if(i.owner!=="player"||!i.insured)continue;const o=this.premium(i);e.cash>=o?(e.cash-=o,n.cash+=o):(i.insured=!1,this.news(`Flood cover on ${i.name} lapses: the premium went unpaid.`,"you"))}if(e.lien>0&&t.t>e.lienDue&&!t.flags.lienForeclosed){t.flags.lienForeclosed=1;const i=this.plot("vask");i.owner="bank",i.rent=4.2,this.news("The lien has fallen due unpaid. The Vask house is the Bank's now, and you are its tenant.","you")}if(t.flags.lienForeclosed&&this.plot("vask").owner==="bank"){const i=Math.min(e.cash,4.2);e.cash-=i,n.cash+=i}t.flags.weirHeld&&(e.cash+=14)}refreshContracts(){const t=this.s;for(const n of t.contracts)t.t>n.deadline&&n.taken&&(this.remember(t.agents[n.agent],"let down",-10),this.news(`You missed the delivery for ${t.agents[n.agent].name}.`,"you"));t.contracts=t.contracts.filter(n=>t.t<=n.deadline);let e=0;for(;t.contracts.length<3&&e++<10;){const n=this.rng.pick(t.agents),i=this.firm(n.firm);if(!i||!i.alive||i.id==="bank"||t.contracts.some(l=>l.agent===n.id))continue;const o=this.rng.pick(["timber","oil","bread","salt","fish","kelp"]),r=this.rng.int(3,7),a=Math.round(r*this.price("exchange",o)*1.55+8);t.contracts.push({id:t.player.nextId++,agent:n.id,good:o,qty:r,site:i.site,deadline:t.t+this.rng.int(22,44),pay:a,taken:!1})}}}const yv=[{from:[-430,70,540],to:[-270,38,390],lookFrom:[-120,0,80],lookTo:[-70,2,10],dur:10,title:"TIDEWRIT",caption:"On the Shelf the sea leaves twice a day. Everything anyone owns is whatever it leaves behind."},{from:[-292,8.5,26],to:[-128,7,20],lookFrom:[-210,4.4,-8],lookTo:[-50,4.4,-8],dur:9,caption:"The houses stand on stilts. Rent is set by how often the floor gets wet."},{from:[300,26,170],to:[372,15,118],lookFrom:[433,4,50],lookTo:[433,5,50],dur:9,caption:"The Sluice Bank keeps the Weir, issues the scrip, and holds the liens."},{from:[26,13,46],to:[4,6.4,4],lookFrom:[-22,5,14],lookTo:[-14,4.6,-4],dur:9,caption:"Your mother died owing four hundred marks. She left you the house, the debt, and her name — which here is a kind of money."}],wv=[{from:[380,16,130],to:[470,22,150],lookFrom:[433,3,50],lookTo:[433,4,50],dur:9},{from:[-40,30,160],to:[-180,18,110],lookFrom:[-130,4,-10],lookTo:[-160,4,-10],dur:9}];class bv{active=!1;shots=[];index=0;t=0;done=()=>{};a=new z;b=new z;onShot=()=>{};play(t,e){this.shots=t,this.index=0,this.t=0,this.done=e,this.active=!0,this.onShot(t[0])}skip(){this.active&&(this.active=!1,this.onShot(null),this.done())}update(t,e){if(!this.active)return 0;const n=this.shots[this.index];this.t+=t;const i=Ge(0,1,this.t/n.dur);e.position.set(...n.from).lerp(this.a.set(...n.to),i),e.lookAt(this.b.set(...n.lookFrom).lerp(this.a.set(...n.lookTo),i));const o=Math.max(1-Ge(0,.9,this.t),Ge(n.dur-.9,n.dur,this.t));return this.t>=n.dur&&(this.index++,this.t=0,this.index>=this.shots.length?(this.active=!1,this.onShot(null),this.done()):this.onShot(this.shots[this.index])),o}}const Hn=(s,t)=>s[Math.abs(Math.floor(t))%s.length],jc={"honoured old note":["I kept that note of your mother's eleven years. You paid it at face. I have told everyone.","Tamsin's paper, paid by Tamsin's girl. I did not expect to live to see it."],honoured:["Your note came due and the coin was there. That is rarer than you would think."],dishonoured:["My note. Your name on it. Unpaid. I have not forgotten and I will not.","I took your paper in good faith. Do not ask me to take it again."],delivered:["That delivery came when it was needed. I remember who brought it."],"let down":["You said you would bring it. You did not bring it."],"lent money":["I have not forgotten the loan. Nor when it falls due."],repaid:["We are square, you and I. I like being square."],gift:["You did not have to do that. I noticed that you did."],"raised rent":["The rent went up. We noticed whose name is on the deed."],"eased rent":["You eased the rent. There is a candle in the window for you, if you want it."],"mended roof":["The roof is sound and the floor is dry. First time in three winters."],damp:["The floor has been wet since the last spring tide. Landlords are all one landlord."],"raised wages":["The wage went up when you took the house over. People work differently for that."],"cut wages":["You cut the wage. I know the sum to the half-mark."],"gave work":["I had no place anywhere until you opened the doors again."],"heard well of you":["My people speak well of you. On the Shelf that is most of what there is."],"bought deed":["You paid a fair price for the deed. I have no complaint."]};function Mv(s,t){const e=!t.met,n=s.level(s.s.t+.2)>s.level();if(e)return{proud:`${t.role}. ${t.name.split(" ")[0]} will do. And you are the Vask girl — it is in the jaw.`,warm:`You will be Tamsin Vask's daughter. I am ${t.name.split(" ")[0]}. Mind the boards, they are slick after the ebb.`,frugal:`${t.name}. If this is about money, I have none; if it is about work, ask the tide.`,sly:`Well. A Vask, walking about in daylight. ${t.name.split(" ")[0]}. I hear things, if you ever need things heard.`,anxious:`Oh — you are her. The daughter. I am ${t.name.split(" ")[0]}. Is it true about the lien? No. Not my business.`}[t.trait];const i=t.mem[t.mem.length-1];return i&&jc[i.kind]&&s.s.t-i.t<24*9?Hn(jc[i.kind],t.id+i.t):t.opinion>45?Hn(["Ione. Good. Sit a moment, the sea is not going anywhere it has not been.","There she is. A Vask who pays. Say it quietly or everyone will want one."],t.id+s.day):t.opinion<-35?Hn(["I have nothing for you.","Vask. Keep walking."],t.id):t.wellbeing<.5?Hn(["You find me on a thin day. Say what you need.","I have eaten better. What is it?"],t.id+s.day):Hn(n?["Water is making. Say it quick or say it walking.","Flood is on its way. What do you need?"]:["Ebb is running. Good hour for talking.","Low water soon. What can I do for you?"],t.id+s.day)}function Sv(s,t){const e=s.s,n=s.firm(t.firm),i=s.ask(s.homeMarket(t),"bread")||s.ask("exchange","bread");if(!n||!n.alive)return`No place anywhere. The Hall gives ${(5.5*e.priceLevel).toFixed(1)} a day and a loaf is ${i.toFixed(1)}. Work that sum out.`;const o=n.wage*[.88,1,1.14][n.wagePolicy]*Math.sqrt(e.priceLevel),r=[];if(n.tide!=="none"){const a=s.tideFactor(n),l=Js(e.t,s.mods,2).find(c=>c.high===(n.tide==="flood"));n.id==="combine"&&e.flags.strike>0?r.push("Rakes are down. Nobody touches the common pans until the Combine says so."):a>.5?r.push(n.tide==="ebb"?`The ground is bare and we are on it. ${n.outToday.toFixed(0)} ${pe[n.out].unit}s so far today.`:`The water is in and the boats are out. ${n.outToday.toFixed(0)} crates landed.`):r.push(`Nothing to do until the ${n.tide==="ebb"?"water goes":"water comes"}${l?` — ${n.tide==="ebb"?"low":"high"} is at ${mi(l.t)}`:""}. We are paid by the day and worked by the sea.`)}else if(n.out){const a=Object.keys(n.inputs).find(l=>n.inv[l]<1);r.push(a?`We are standing idle for want of ${pe[a].name.toLowerCase()}. The Causeway has a lot to answer for.`:`${n.name} is turning out ${n.outToday.toFixed(0)} ${pe[n.out].unit}s today.`)}else n.id==="carriers"?r.push(s.causewayOpen()?"Causeway is dry, so we are hauling. Buy at the Yard, sell in town, back before the water.":"Causeway is under. Salt stays at the Yard and the town pays for the privilege."):n.id==="bank"?r.push(`Scrip stands at ${e.bank.scripRate.toFixed(2)} to the mark and money costs ${(e.bank.rate*100).toFixed(1)} in the hundred by the week.`):n.id==="reeve"?r.push(`The tithe is ${(e.gov.tithe*100).toFixed(1)} in the hundred and the Hall holds ${e.gov.cash.toFixed(0)} marks. The sea wall is ${e.gov.seawall?"kept":"not being kept, and I would not sleep low this spring"}.`):r.push("It is a living. Most days.");return r.push(`Wage is ${o.toFixed(1)} a day; a loaf is ${i.toFixed(1)}.`),n.lossDays>=3?r.push("The books have been red all week. Someone will be let go, and we all know how to count."):n.profitAvg>n.wage*2&&r.push("The house is doing well. Not that it reaches us quickly."),r.join(" ")}function Tv(s,t){const e=s.s,n=[],i=e.bank;i.failed?n.push("The Bank window is shut. My sister had forty marks in there. Had."):i.run?n.push("There is a queue at the Bank and I intend to be in it. Coin is coin; scrip is a promise from Aurel Mott."):i.scripRate<.86&&n.push(`Nobody takes scrip at par any more. ${i.scripRate.toFixed(2)} to the mark at the Exchange this morning, and falling.`);const o=s.paperRate();o>.55?n.push("They are taking Vask paper at the Quay again. Your mother would have laughed."):s.paperOutstanding()>0&&o<.2&&n.push("I heard a dealer took a note of yours. I hope he likes it; he will have it a long time.");const r=e.plots.filter(h=>h.floodCount>0&&h.condition<.6&&h.kind==="home");r.length&&n.push(`${Hn(r,t.id+s.day).name} had the sea in over the sill again. It is always the same houses, and always the Bank's.`),e.weather.stormTarget>.4&&n.push("Storm glass is falling. Surge on a spring tide is how people lose floors."),s.causewayOpen()||n.push(`Causeway is shut. Salt is ${s.price("exchange","salt").toFixed(1)} in town and ${s.price("yard","salt").toFixed(1)} at the Yard, for anyone with a boat and a spine.`);const a=[...t.kin,...t.friends].map(h=>e.agents[h])[0];a&&(a.firm?a.wellbeing<.55?n.push(`${a.name} is not eating right. Wage does not stretch the way it did.`):a.opinion>40?n.push(`${a.name} speaks well of you. I am making up my own mind.`):a.opinion<-30&&n.push(`${a.name} says you are not to be trusted. I am making up my own mind.`):n.push(`${a.name} has no place since they were let go. Proud, though. Will not take a loaf from me.`));const l=e.news.filter(h=>h.kind!=="you").slice(-4);l.length&&n.push(`Have you heard? ${Hn(l,t.id+s.hod).text}`);const c=e.firms.find(h=>!h.alive);return c&&n.push(`${c.name} is shut and the Bank holds the keys. Someone with coin could open it again. Not me.`),n.push(`What I want? ${t.goal.charAt(0).toUpperCase()+t.goal.slice(1)}. I have ${Math.round(t.cash+t.savings)} marks toward it.`),Hn(n,t.id*3+s.hod+s.day*5)}const Kc={p1:{title:"Last entry",where:"In the Vask house",text:"Ione — if you are reading this the house is yours and so is what stands against it. Do not be ashamed of the notes. Every one of them was good when I wrote it. Ask yourself who gained when they went bad. — T.V."},p2:{title:"The Reckoning Stones",where:"On the high moor",text:"Nine stones, one for each metre of the highest tide anyone living has seen. I measured them against the Weir scale. The ninth stone is new. Somebody is very sure the sea is going to get higher, and has been sure for six years."},p3:{title:"The high cistern",where:"At the moor cistern",text:"The old gauge here reads the true tide: no gates between this water and the moon. I have logged it every spring for two years. The Low Rows floods a hand higher than this gauge says it should. A hand is the difference between a wet floor and a lost house."},p4:{title:"What Wren remembers",where:"From the lightkeeper",text:'"They can foreclose a house, Wren. They cannot foreclose a tide." She said it the night before she died, and then she said: if my girl ever comes, tell her I kept the real books where the Bank cannot walk.'},p5:{title:"A loaf at any tide",where:"From Maud Kettering",text:`One of Tamsin's notes, kept flat in a recipe book. Not marks: "Good for one loaf at any tide, in any year." Maud says half the Rows ate on these the winter the pans failed. The Bank called it unlicensed issue. Maud calls it the only money that ever meant what it said.`},p6:{title:"The writ",where:"The strongbox in the Drowned Quarter",text:'"Know all by these presents that one third part of the Weir, its gates, its gallery and its tolls, stands to the bearer Vask and the heirs of Vask, as it has since the stone was laid." The Bank does not own the Weir. It keeps it. Those are different words.'},p7:{title:"The gate ledger",where:"The Weir gallery",text:`Six years of springs. On each: GATES SHUT ON THE FLOOD, where the standing order says open. Beside each: a house number in the Low Rows, and "lien called". The hand is small and exact. It is the hand that wrote out your mother's debt for you on your first morning.`}},Zc={open:{title:"Let It Run",text:`You throw all three levers. Under your feet the gates grind up into the stone and the harbour, for the first time in six years, drinks the whole flood.

The Low Rows will still get wet floors. They will not lose them. By morning there is a queue at the Bank window that reaches the Exchange steps: paper secured on drowned houses is not worth much when the houses stop drowning.

Nobody owns the tide tonight. The ledger stays open — the Shelf is yours to live in.`},hold:{title:"Keep the Wheel",text:`You set the gates by the standing order, lock the console, and put the key on a cord round your neck where your mother's was.

A third of the Weir is yours by writ, and the hand on the levers is yours by fact. Ships will pay their tolls to a Vask. Your notes will pass at the Quay like coin, because the sea itself stands behind them.

It is exactly what Aurel Mott would have done. You will have to decide, every spring, whether you are different.`},sell:{title:"Mott's Price",text:`You put the writ on the Governor's desk and he puts fifteen hundred marks beside it, in coin, counted twice.

The gate ledger goes into his fire. The gates stay shut on the flood. You are, as of this morning, one of the richest people on the Shelf, and you know to the hand how high the water will stand in every house in the Low Rows.

Your mother's notes were good when she wrote them. You find you still have one, in your coat.`}};class Gr{state;host;missions;handlers=new Map;lastPaper=0;current=null;constructor(t,e){this.host=t,this.state=e??{flags:{},pages:[],active:["m1"],done:[],ending:""},this.missions=this.define()}get sim(){return this.host.sim}flag(t){return this.state.flags[t]??0}set(t,e=1){this.state.flags[t]=e}near(t,e,n){const i=this.host.playerPos();return Math.hypot(i.x-t,i.z-e)<n}findPage(t){this.state.pages.includes(t)||(this.state.pages.push(t),this.host.sfx("page"),this.host.toast(`Ledger page found: ${Kc[t].title}`,"info"))}define(){const t=e=>()=>({x:rn[e].x,z:rn[e].z});return[{id:"m1",title:"A House on Stilts",main:!0,summary:"Your mother, Tamsin Vask, is dead. She left you a house over the mud in the Low Rows, and the debt that stands against it.",objectives:[{text:"Find the Vask house at the east end of the Low Rows boardwalk",done:e=>e.near(rn.vask.x,rn.vask.z,16)||e.flag("readLien")>0,mark:t("vask")},{text:"Read the notice on the deed post at the foot of its gangway",done:e=>e.flag("readLien")>0,mark:t("vask")},{text:"Speak to the ledger clerk at the Sluice Bank, in town (by day)",done:e=>e.flag("metOdalys")>0,mark:t("bank")}],onDone:e=>e.start("m2")},{id:"m2",title:"First Ebb",main:!0,summary:"Everything here is earned at low water. The Rakers' Combine lets strangers glean the common pans — if they can cross the Causeway before the sea shuts it.",objectives:[{text:"Cross the Causeway and speak to Harrow Tem at the Rakers' Yard",done:e=>e.flag("metHarrow")>0,mark:t("yard")},{text:"Rake 6 sacks of salt from the pans while they stand bare",done:e=>e.sim.s.player.harvested>=6,mark:()=>xe.panField},{text:"Sell salt at any market",done:e=>e.sim.s.player.tradeProfit>0,mark:t("yard")},{text:"Tell Harrow how you got on",done:e=>e.flag("skimmer")>0,mark:t("yard")}],onDone:e=>e.start("m3")},{id:"m3",title:"A Name Worth Something",main:!0,summary:"On the Shelf a person can issue notes like a bank can — if anyone will take them. Yours trade at pennies, because your mother's went unpaid. That can be changed, one note at a time.",objectives:[{text:"Honour one of your mother's old notes (ask people who knew her)",done:e=>(e.sim.s.flags.oldNotesPaid??0)>=1},{text:"Buy something at a market with a note of your own (tender: paper)",done:e=>e.flag("paperIssued")>0,mark:t("quay")},{text:"See a note of yours paid — when it falls due, or early at the Bank",done:e=>e.flag("paperHonoured")>0,mark:t("bank")},{text:"Speak to Odalys Brenn again",done:e=>e.flag("knowCounting")>0,mark:t("bank")}],onDone:e=>e.start("m4")},{id:"m4",title:"What the Low Water Shows",main:!0,summary:"There is a quarter of the old town the sea took. It stands clear of the water only at the bottom of a spring ebb — a little while, twice a day, for two or three days in seven. Your mother kept her true books there.",objectives:[{text:"Wait for a spring ebb (the Almanac shows them) and reach the Drowned Quarter",done:e=>e.near(xe.drowned.x,xe.drowned.z,60)||e.flag("strongbox")>0,mark:()=>xe.drowned},{text:"Find the old Vask counting house and open the strongbox",done:e=>e.flag("strongbox")>0,mark:()=>xe.countingHouse}],onDone:e=>e.start("m5")},{id:"m5",title:"The Gate Ledger",main:!0,summary:"A third of the Weir is yours by writ. Whatever the Bank has been doing with the gates, it has been writing it down: banks always do. The gallery runs through the heart of the dam.",objectives:[{text:"Enter the Weir gallery by the doorway in the west end of the dam",done:e=>e.near(xe.weirGallery.x,xe.weirGallery.z,70)&&Math.abs(e.host.playerPos().y-de.gallery)<1.2||e.flag("gateLedger")>0,mark:()=>xe.weirWest},{text:"Read the gate ledger beside the console",done:e=>e.flag("gateLedger")>0,mark:()=>xe.weirGallery},{text:"Decide whom to tell: Harrow Tem, Reeve Pell Arrow, Sabe Quill — or Governor Mott himself",done:e=>e.flag("ally")>0}],onDone:e=>e.start("m6")},{id:"m6",title:"Whose Tide",main:!0,summary:"Three levers, six gates, and a writ that says you may. Whatever you do at the console, the whole Shelf will price it in by morning.",objectives:[{text:"Go to the gate console in the Weir gallery and choose",done:e=>e.state.ending!=="",mark:()=>xe.weirGallery}]},{id:"s1",title:"Oil for the Light",main:!1,summary:"Wren Dask keeps the Drycrown Light on three flasks a week when it needs four. He knew your mother.",objectives:[{text:"Bring Wren Dask 4 flasks of lamp oil (he keeps the light from dusk to morning)",done:e=>e.flag("s1done")>0,mark:t("light")}]},{id:"s2",title:"Maud's Flour",main:!1,summary:"Kelp is the Low Rows' flour, and the bakery is short of it.",objectives:[{text:"Bring Maud Kettering 8 bales of kelp",done:e=>e.flag("s2done")>0,mark:t("bakery")}]},{id:"s3",title:"The Empty House",main:!1,summary:"No. 8 Low Rows has stood empty since the Bank put the last family out. Tobin Kettering knows two cutters who would rent a dry floor.",objectives:[{text:"Buy the deed to No. 8 Low Rows",done:e=>e.sim.plot("row8").owner==="player",mark:t("row8")},{text:"Repair it (timber and labour) until it is sound",done:e=>e.sim.plot("row8").owner==="player"&&e.sim.plot("row8").condition>.9,mark:t("row8")}],onDone:e=>{const n=e.sim.s.agents.filter(i=>i.home==="row2"||i.home==="row3").slice(0,2);for(const i of n)i.home="row8",e.sim.remember(i,"mended roof",14);e.sim.plot("row8").name="No. 8 Low Rows",e.sim.news(`${n.map(i=>i.name).join(" and ")} move into No. 8 Low Rows. There is a lamp in the window for the first time in a year.`,"you"),ke(e.sim,"combine",6)}}]}start(t){if(this.state.active.includes(t)||this.state.done.includes(t))return;this.state.active.push(t);const e=this.missions.find(n=>n.id===t);this.host.toast(`${e.main?"New chapter":"A favour asked"}: ${e.title}`,"info"),this.host.sfx("mission")}tick(){const t=this.sim.s.player;t.paper.length>0&&this.set("paperIssued"),t.paper.length<this.lastPaper&&t.paperConf>.13&&!t.paper.some(n=>n.defaulted)&&this.set("paperHonoured"),this.lastPaper=t.paper.length;let e=!1;for(const n of[...this.state.active]){const i=this.missions.find(r=>r.id===n);let o=!0;i.objectives.forEach((r,a)=>{const l=`${n}:${a}`;!this.flag(l)&&o&&r.done(this)&&(this.set(l),e=!0,this.host.sfx("ui_tab")),this.flag(l)||(o=!1)}),o&&(this.state.active=this.state.active.filter(r=>r!==n),this.state.done.push(n),this.host.toast(`${i.main?"Chapter closed":"Favour done"}: ${i.title}`,"good"),i.onDone?.(this),e=!0)}return e}missionViews(){const t=(e,n)=>({id:e.id,title:e.title,summary:e.summary,main:e.main,state:n,objectives:e.objectives.map((i,o)=>({text:i.text,done:n==="done"||this.flag(`${e.id}:${o}`)>0}))});return[...this.state.active.map(e=>t(this.missions.find(n=>n.id===e),"active")),...this.state.done.map(e=>t(this.missions.find(n=>n.id===e),"done")).reverse()]}pageViews(){return Object.entries(Kc).map(([t,e])=>({id:t,...e,found:this.state.pages.includes(t)}))}marks(){const t=[];for(const e of this.state.active){const n=this.missions.find(r=>r.id===e),i=n.objectives.findIndex((r,a)=>!this.flag(`${e}:${a}`)),o=i>=0?n.objectives[i].mark?.(this):null;o&&t.push({x:o.x,z:o.z,label:n.title,kind:"mission"})}for(const e of this.sim.s.contracts)e.taken&&t.push({x:rn[e.site].x,z:rn[e.site].z,label:`Deliver ${e.qty} ${pe[e.good].name.toLowerCase()}`,kind:"contract"});return t.push({x:rn.vask.x,z:rn.vask.z,label:"Home",kind:"home"}),t}say(t,e,n,i,o){this.handlers.clear();const r=o.map(([a,l,c,h,u])=>(this.handlers.set(a,c??(()=>null)),{id:a,label:l,hint:h,disabled:u}));return this.current={speaker:t,role:e,agentId:n,text:i,options:r},this.current}narrate(t,e,n){return this.say(t,"",-1,e,n)}choose(t){const e=this.handlers.get(t),n=e?e():null;return this.current=n??null,this.current}talk(t){const e=this.sim,n=e.s.agents[t],i=Mv(e,n);return n.met=!0,this.root(n,i)}root(t,e){const n=this.sim,i=n.s.player,o=c=>()=>this.root(t,c),r=[];this.storyOptions(t,r),t.oldNote>0&&r.push(["note","You hold one of my mother's notes. I want to pay it.",()=>{const c=pv(n,t.id);return this.host.sfx(c.ok?"coins":"deny"),this.root(t,c.ok?`${c.msg} "Tamsin wrote that for a winter's bread. I never thought to see it made good."`:c.msg)},`${t.oldNote} marks`,i.cash<t.oldNote]);for(const c of n.s.contracts)c.agent!==t.id||!c.taken||r.push([`c${c.id}`,`I have your ${c.qty} ${pe[c.good].name.toLowerCase()}.`,()=>{const h=su(n,c.id);return this.host.sfx(h.ok?"coins":"deny"),this.root(t,h.ok?`"On the day, too." ${h.msg}`:h.msg)},`+${c.pay} marks`,i.inv[c.good]<c.qty]);const a=mv(n,t.id);a>0&&r.push(["lend",`You look short. I could lend you ${a} marks.`,()=>{const c=gv(n,t.id,a);return this.host.sfx(c.ok?"coin":"deny"),this.root(t,c.ok?`"I will not forget it. Three days." ${c.msg}`:c.msg)},`${(a*1.12).toFixed(0)} back in 3 days`,i.cash<a]),r.push(["work","How is the work?",o(Sv(n,t))]),r.push(["news","What do you hear?",o(Tv(n,t))]);const l=["bread","fish"].find(c=>i.inv[c]>0);return l&&t.wellbeing<.75&&r.push(["gift",`Here — take a ${pe[l].unit}.`,()=>{const c=vv(n,t.id,l);return this.root(t,c.ok?`${c.msg} "I will remember that."`:c.msg)}]),r.push(["bye","Good tide to you."]),this.say(t.name,t.role,t.id,e,r)}storyOptions(t,e){const n=this.sim,i=n.s.player,o=(a,l)=>()=>(l?.(),this.root(t,a)),r=this.flag("gateLedger")>0&&!this.flag("ally");switch(t.name){case"Odalys Brenn":this.flag("metOdalys")?this.state.done.includes("m2")&&this.flag("m3:2")&&!this.flag("knowCounting")?e.push(["s_od2","People are taking my paper again.",()=>this.say(t.name,t.role,t.id,`"I had noticed. I notice everything that passes this window." She caps her pen. "Your mother's notes did not go bad because she was careless, Miss Vask. They went bad in a single week, six springs ago, and afterwards the books that would have shown why could not be found.

She did not keep them here. She kept them in the old Vask counting house — in the quarter the sea took. It stands clear at the bottom of a spring ebb and at no other time. I would look for a strongbox. I would not tell the Governor I had looked."`,[["a","Why are you telling me this?",o('"Because I am a ledger clerk," she says, "and I cannot abide a set of books that does not balance."',()=>this.set("knowCounting"))]])]):this.flag("gateLedger")&&!this.flag("odalys")&&e.push(["s_od3","The gate ledger is in your hand, Odalys.",()=>this.say(t.name,t.role,t.id,`She is quiet for the length of a held breath.

"Yes. I kept the false book because he paid me to, and I hid your mother's true one because I could not bring myself to burn it. And every spring since, when Vask paper went for pennies, I bought it. All of it I could find." She unlocks a drawer. It is full of notes in your mother's hand. "Two hundred marks at face. If the Weir is yours, these are worth more than this Bank. I always meant them for you. I also always meant to be rich. You may decide which of those I get."`,[["a","Then they are a debt I owe you, like any other.",o('"Spoken like an issuer." She almost smiles. "Pay me when you can. Or do not, and see what the Rows makes of a Vask who defaults twice."',()=>{this.set("odalys"),t.oldNote=200,n.remember(t,"heard well of you",20)})],["b","You watched those houses drown.",o('"I counted them," she says. "It is the only thing I know how to do."',()=>{this.set("odalys"),t.oldNote=200,n.remember(t,"let down",-15)})]])]):e.push(["s_od1","I am Ione Vask. I have come about my mother's house.",()=>this.say(t.name,t.role,t.id,`"Tamsin Vask's girl." She does not look up until she has finished the line she is writing. "Your mother died owing this Bank four hundred marks. The house on stilts is what stands behind it. The lien falls due at midnight on the eighth day — in coin. The Governor does not take his own scrip for liens."

She turns the ledger so you can read it. The hand is small and exact.

"Her notes still turn up, you know. Dead paper. People keep them in drawers, the way you keep a tooth."`,[["a","How am I to find four hundred marks in eight days?",o(`"The way anyone here finds anything: at low water. Harrow Tem at the Rakers' Yard lets strangers glean the common pans. Cross the Causeway while it is dry — the Almanac will tell you when. And Miss Vask: salt is cheap where it is raked and dear where it is not. The sea decides which is which."`,()=>this.set("metOdalys"))],["b","And if I cannot?",o(`"Then the house is the Bank's and you are its tenant, at four marks a day. It is not the worst thing. Half the Low Rows lives that way." A pause. "It is how the other half will, too, sooner or later."`,()=>this.set("metOdalys"))]])]),r&&e.push(["s_od4","What will you do when I show this to someone?",o('"Whatever the books require. I would start with the Reeve if you want law, Harrow Tem if you want justice, and Sabe Quill if you want money. I would not start with the Governor unless you have already decided what you are worth."')]);break;case"Harrow Tem":this.state.active.includes("m2")&&!this.flag("metHarrow")?e.push(["s_ha1","The clerk at the Bank said you let strangers glean.",()=>this.say(t.name,t.role,t.id,`"The clerk at the Bank." He spits, neatly, off the edge of the boards. "Aye. Custom of the common pans: a stranger may take ten sacks an ebb from the east corner and no more. We are watching, and we can all count to ten.

Wait for the pans to stand bare — the staves out there are banded by the metre; the pans dry at about the half-mark below the red. Then rake. Hold your hand to it; salt does not jump into a sack. Sell here, or carry it to town if the Causeway has been shut a while: they pay better for what they could not get."`,[["a","Ten sacks an ebb. Understood.",o('"Your mother held a share in these pans, once. Before." He goes back to his rake. "Mind the water behind you. It comes back faster than it left."',()=>{this.set("metHarrow"),ke(n,"combine",4)})]])]):this.state.active.includes("m2")&&this.flag("m2:2")&&!this.flag("skimmer")&&e.push(["s_ha2","I raked. I sold. I have salt in my boots.",o(`"You rake like a clerk. But you rake." He jerks his chin east. "Tamsin's old mudskate has been rotting under your house six years. I had the lads put a new runner on her this morning. She will plane on water and on wet mud and on nothing else — put her on dry ground and you will be carrying her. She is on the strand below your gangway."`,()=>{this.set("skimmer"),this.host.giveSkimmer(),ke(n,"combine",8),n.remember(t,"heard well of you",10)})]),r&&e.push(["s_ha3","Harrow. Look at this. Six years of springs.",o('He reads it twice, slowly, moving his lips. Then he closes it very gently, like something that might go off. "Twenty-two houses. I carried furniture out of nine of them." He looks at the Weir. "Then we open them. All of them. Let the harbour drink what it was built to drink. The Combine will stand on that dam with you, girl. Go and throw the levers."',()=>this.ally(1))]);break;case"Pell Arrow":r?e.push(["s_pe1","Reeve. The Bank has been setting the gates against the Low Rows.",o(`He goes grey. "I signed those foreclosures. Every one came with a tide table attached, and the tide table was — God. It was right. It was right because they made it right." He straightens his coat. "I can seal the Bank's books by noon. But the standing order for the gates is the Weir-holder's to set, not mine. If that writ is good, it is yours. Set them by the order and hold them, and the Hall will back you."`,()=>this.ally(2))]):this.flag("pellTalk")||e.push(["s_pe0","What does a Tide-Reeve actually do?",o(`"Collects the tithe — ${(n.s.gov.tithe*100).toFixed(1)} in the hundred this week — keeps the sea wall, pays the dole, and publishes the tide table that everyone's rent, wage and mortgage is written against. If the table is wrong, everything is wrong. So the table is never wrong." He says it like a prayer.`,()=>this.set("pellTalk"))]);break;case"Sabe Quill":r?e.push(["s_sa1","What is this worth to the Undertow?",o(`Sabe reads the way other people eat. "Oh, this is lovely. This is the Governor's neck in a neat hand." A purse lands on the plank between you. "That is for letting me read it first. Now — a third of the Weir. I know captains who would rather pay their tolls to a Vask than to a bank, and I know which of them carry cargo the Reeve never sees. Hold that console, Ione. Open it and you are a hero for a week. Hold it and you are a house."`,()=>{i.cash+=120,this.ally(3)})]):this.flag("sabeTalk")||e.push(["s_sa0","What is this place?",o(`"A ship that stopped. We buy what the tithe makes dear and sell what the Reeve does not need to hear about. No scrip — I do not hold other people's promises — and no paper but our own. You can walk out to us on the shoal at a low ebb, or sail any time. Do not be seen coming straight from the Hall."`,()=>this.set("sabeTalk"))]);break;case"Aurel Mott":r?e.push(["s_au1","Governor. I have read the gate ledger. And I hold the Vask third.",o('He does you the courtesy of not pretending. "Then you know what the Low Rows is, Miss Vask. It is collateral. It always was; I merely stopped waiting for the weather." He writes a figure and turns it toward you. "Fifteen hundred marks, coin, for the writ and the book. You could buy the Exchange. Or you may go and play with the levers and find out what this town does to people who make its money worthless. Come to the console when you have decided who you are."',()=>this.ally(4))]):this.flag("aurelTalk")||e.push(["s_au0","I am Tamsin Vask's daughter.",o('"I know who you are. Your mother believed a promise was worth what the person was worth. I believe it is worth what stands behind it. One of us died owing four hundred marks." He is not unkind about it. "Pay the lien, Miss Vask, and we need never speak again."',()=>this.set("aurelTalk"))]);break;case"Wren Dask":!this.flag("s1")&&!this.flag("s1done")?e.push(["s_wr1","You knew my mother.",o(`"Tamsin? She used to bring me oil when the Hall's allowance ran short. The light eats four flasks a week and they pay me for three." He looks at the lamp room the way you look at a child with a cough. "Bring me four flasks, Ione, and I will tell you what she told me the night before she died. I have been keeping it eleven years. It is heavy."`,()=>{this.set("s1"),this.start("s1")})]):this.flag("s1")&&!this.flag("s1done")&&e.push(["s_wr2","Four flasks of lamp oil, Wren.",o('He fills the reservoir before he says a word. Then: "She said: they can foreclose a house, Wren, they cannot foreclose a tide. And she said if her girl ever came, to send her where the water keeps its own books — the Reckoning Stones on the moor, and the high cistern past the mills. I never understood it. I think you are about to."',()=>{i.inv.oil-=4,this.set("s1done"),this.findPage("p4"),n.remember(t,"delivered",22),ke(n,"reeve",5)}),"4 lamp oil",i.inv.oil<4]);break;case"Maud Kettering":!this.flag("s2")&&!this.flag("s2done")?e.push(["s_ma1","You look like someone short of something.",o(`"Kelp. Always kelp. It is ${n.price("exchange","kelp").toFixed(1)} a bale at the Exchange and the cutters only work when the beds stand bare. Bring me eight bales and I will pay over the board price — and I have something of your mother's you should see."`,()=>{this.set("s2"),this.start("s2")})]):this.flag("s2")&&!this.flag("s2done")&&e.push(["s_ma2","Eight bales of kelp for the ovens.",o('"Bless your wet feet." She counts coin into your hand, then takes a recipe book down and opens it at a pressed note. "Read that. That is what money looked like before the Bank explained to us what money was."',()=>{i.inv.kelp-=8,i.cash+=34;const a=n.firm("bakery");a&&(a.inv.kelp+=8,a.cash=Math.max(0,a.cash-34)),this.set("s2done"),this.findPage("p5"),n.remember(t,"delivered",20)}),"8 kelp → 34 marks",i.inv.kelp<8]);break;case"Tobin Kettering":!this.flag("s3")&&n.plot("row8").owner!=="player"&&e.push(["s_to1","Who lives at No. 8?",o(`"Nobody. Not since the Bank put the Arlecks out after the spring flood. It is rotting and the Bank will take ${fl(n,"row8").toFixed(0)} marks for it today — less after the next flood, if you have the nerve to wait. Mend it and I know two cutters sleeping four to a room who would pay rent for a dry floor."`,()=>{this.set("s3"),this.start("s3")})]);break}}ally(t){this.set("ally",t);const e=this.sim;ke(e,t===1?"combine":t===2?"reeve":t===3?"undertow":"bank",t===4?15:25),this.host.music("tense")}interact(t,e){const n=this.sim,i=n.level();if(t==="lore"&&e==="stones")return this.findPage("p2"),this.narrate("The Reckoning Stones",`Nine standing stones in a ring, each a little taller than the last, each cut with a year. The custom is one stone for every metre of the highest tide anyone living has seen.

Eight are furred with lichen. The ninth is clean, pale, and six years old.`,[["ok","Step back."]]);if(t==="lore"&&e==="cistern"){this.findPage("p3");const o=tu(n.s.t,1);return this.narrate("The high cistern",`A brass gauge, older than the Bank, fed by a culvert straight from the open sea: no gates between this water and the moon. Today it reads a range of ${o.toFixed(1)} m either side of the mean.

Someone has scratched a column of small figures into the stone beside it, spring after spring. The last entries are in your mother's hand.`,[["ok","Step back."]])}if(t==="strongbox")return this.flag("strongbox")?this.narrate("The strongbox","Empty now, and open to the sea. The barnacles will have the hinges by summer.",[["ok","Leave it."]]):i>Jg+.75?this.narrate("The strongbox","It is under water. You can feel the lid with your foot. You cannot work the hasp without drowning.",[["ok","Come back at a lower ebb."]]):this.flag("knowCounting")===0&&!this.state.done.includes("m3")?this.narrate("The strongbox","An iron box, bolted to the flagstones of a roofless room. The hasp is seized with six years of salt. You would need to know there was a reason to break it.",[["ok","Leave it."]]):this.narrate("The strongbox",`The hasp gives on the third blow.

Inside, wrapped in oilcloth and dry as the day it was folded: a ledger in your mother's hand, every Vask note ever issued and what stood behind it — and under the ledger, a single sheet with a seal the size of your palm.

"One third part of the Weir, its gates, its gallery and its tolls, to the bearer Vask."

Behind you, quite softly, the tide turns.`,[["take","Take the writ and the ledger. Go — the water is coming.",()=>(this.set("strongbox"),this.findPage("p6"),n.s.player.paperConf=St(n.s.player.paperConf+.15,0,1),n.news("Word is going round the Quay that a Vask has been seen out on the Drowned Quarter at the bottom of the ebb.","you"),this.host.music("reveal"),this.host.save(),null)]]);if(t==="lore"&&e==="gateledger")return this.flag("strongbox")?this.flag("gateLedger")?this.narrate("The gate ledger","You know what it says. You could recite the house numbers.",[["ok","Close it."]]):this.narrate("The gate ledger",`The writ opens the clasp: a holder may inspect the gates' book.

Six years of spring tides. The standing order — framed on the wall above you — says OPEN ON THE FLOOD, so the harbour takes the surge. The ledger says, in a small exact hand, spring after spring: GATES SHUT ON THE FLOOD.

With the gates shut the bore has nowhere to go but along the shore and into the Low Rows. Beside each entry: a house number, and two words. "Lien called."

You know the hand. It wrote out your mother's debt for you on your first morning.`,[["ok","Take the ledger.",()=>(this.set("gateLedger"),this.findPage("p7"),this.host.music("tense"),this.host.save(),null)]]):this.narrate("A ledger on a desk","A heavy book, chained to its desk and locked with a brass clasp stamped SLUICE BANK. Whatever it records, it is not for the public.",[["ok","Leave it."]]);if(t==="console")return this.console();if(t==="bell"){const o=Js(n.s.t,n.mods,2);return this.narrate("The tide bell",`Bronze, green at the lip, hung where the whole Shelf can hear it. It is rung at every high and every low water: the one sound here that every wage, rent and loan is written against.

Next ${o[0].high?"high":"low"} water at ${mi(o[0].t)} (${o[0].level.toFixed(1)} m); then ${o[1].high?"high":"low"} at ${mi(o[1].t)}.`,[["ok","Step back."]])}return null}console(){if(this.state.ending)return this.narrate("The gate console",`Three brass levers, set as you left them. The gates are ${this.state.ending==="open"?"open to the flood":this.state.ending==="hold"?"on the standing order, under your key":"the Bank's again"}.`,[["ok","Step back."]]);if(!this.flag("strongbox"))return this.narrate("The gate console","Three brass levers, chained through the handles. A plate: BY WRIT OF THE HOLDERS ONLY.",[["ok","Step back."]]);if(!this.flag("ally"))return this.narrate("The gate console",`The writ would open the chain. Your hand is on it.

But whatever you do here, the whole Shelf will wake up to it — and you have told nobody what you found. Somebody should know why, before the water changes.`,[["ok","Not yet."]]);const t=this.flag("ally"),e=["","Harrow Tem and forty rakers are standing on the dam above you.","The Reeve's seal is already on the Bank's door.","Sabe Quill's boats are lying off the gates, lamps shuttered.","Governor Mott is waiting at the far end of the gallery with a strongbox and two porters."][t];return this.narrate("The gate console",`The chain falls away. Three levers; six gates; the sea leaning on the other side of the stone. ${e}

The standing order hangs framed on the wall: OPEN ON THE FLOOD. Beneath it, the false book. In your coat, the writ.`,[["open","Throw all three. Open every gate and let it run.",()=>this.end("open"),"Lower floods. The Bank's paper burns."],["hold","Set the gates by the order — and keep the key.",()=>this.end("hold"),"You become the Weir-holder."],["sell","Take Mott's fifteen hundred and walk away.",()=>this.end("sell"),"+1,500 marks. The Rows keeps drowning.",t!==4],["wait","Not yet."]])}end(t){const e=this.sim,n=e.s,i=n.player;if(this.state.ending=t,this.host.sfx("lever"),t==="open"){n.flags.weirGain=.86,n.bank.writeOffs+=1100,n.bank.confidence=Math.min(n.bank.confidence,.3),ke(e,"combine",40),ke(e,"bank",-70),i.paperConf=St(i.paperConf+.25,0,1);for(const o of n.agents)e.remember(o,"heard well of you",o.home.startsWith("row")||o.home.startsWith("cot")?30:o.firm==="bank"?-30:8);e.news("The Weir gates are open on the flood. The Low Rows will not drown this spring — and paper secured on drowned houses is suddenly worth very little.","bank")}else if(t==="hold"){n.flags.weirGain=.92,n.flags.weirHeld=1,i.paperConf=St(i.paperConf+.35,0,1),n.bank.writeOffs+=350,ke(e,"reeve",20),ke(e,"bank",-40);for(const o of n.agents)e.remember(o,"heard well of you",o.home.startsWith("row")?12:0);e.news("A Vask holds the Weir. The gates stand on the old order, tolls are payable to the holder, and Vask paper is passing like coin.","you")}else{i.cash+=1500,n.bank.cash=Math.max(0,n.bank.cash-1500),n.flags.weirGain=1.07,n.bank.confidence=St(n.bank.confidence+.15,0,1),ke(e,"bank",50),ke(e,"combine",-50);for(const o of n.agents)(o.home.startsWith("row")||o.home.startsWith("cot"))&&e.remember(o,"let down",-25);e.news('The Bank announces "improvements to the gate regime". Flood cover in the Low Rows is to cost more this spring.',"bank")}return this.host.music("ending"),this.host.ending(Zc[t].title,Zc[t].text),this.host.save(),null}readLien(){this.flag("readLien")||(this.set("readLien"),this.findPage("p1"))}}function ou(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new _e;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in o){const u=Jc(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<r[h].length;++x)f.push(r[h][x][d]);const g=Jc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Jc(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new $e(r,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}class Ev{parts=new Map;frame=new Qt;fx=0;fy=0;fz=0;frot=0;m=new Qt;q=new Kn;e=new mn;mats;col;constructor(t,e){this.mats=t,this.col=e}at(t,e,n,i=0){return this.fx=t,this.fy=e,this.fz=n,this.frot=i,this.frame.makeRotationY(i).setPosition(t,e,n),this}push(t,e,n,i,o,r,a=0,l=0){this.e.set(a,r,l,"YXZ"),this.m.compose(new z(n,i,o),this.q.setFromEuler(this.e),new z(1,1,1)),this.m.premultiply(this.frame),e.applyMatrix4(this.m);let c=this.parts.get(t);c||this.parts.set(t,c=[]),c.push(e.index?e.toNonIndexed():e)}box(t,e,n,i,o,r,a,l=0,c=0,h=0){const u=new Re(e,n,i),d=u.attributes.uv,f=this.mats.scale[t],g=[[i,n],[i,n],[e,i],[e,i],[e,n],[e,n]];for(let x=0;x<6;x++)for(let p=0;p<4;p++){const m=x*4+p;d.setXY(m,d.getX(m)*g[x][0]/f,d.getY(m)*g[x][1]/f)}return u.translate(0,n/2,0),this.push(t,u,o,r,a,l,c,h),this}cyl(t,e,n,i,o,r,a,l=8,c=0,h=0){const u=new tn(e,n,i,l,1),d=u.attributes.uv,f=this.mats.scale[t];for(let g=0;g<d.count;g++)d.setXY(g,d.getX(g)*Math.PI*2*Math.max(e,n)/f,d.getY(g)*i/f);return u.translate(0,i/2,0),this.push(t,u,o,r,a,0,c,h),this}cone(t,e,n,i,o,r,a=10){return this.cyl(t,.001,e,n,i,o,r,a)}sphere(t,e,n,i,o,r=!1,a=1){const l=new Wn(e,14,r?7:10,0,Math.PI*2,0,r?Math.PI/2:Math.PI);return l.scale(1,a,1),this.push(t,l,n,i,o,0),this}gable(t,e,n,i,o,r,a,l=0,c){const h=this.mats.scale[t],u=e/2,d=n/2,f=Math.hypot(d,i),g=[],x=[],p=(I,y,R,b,_,P)=>{g.push(...I,...y,...R,...I,...R,...b),x.push(0,0,_,0,_,P,0,0,_,P,0,P)};p([-u,0,d],[u,0,d],[u,i,0],[-u,i,0],e/h,f/h),p([u,0,-d],[-u,0,-d],[-u,i,0],[u,i,0],e/h,f/h);const m=new _e;m.setAttribute("position",new $t(g,3)),m.setAttribute("uv",new $t(x,2)),m.computeVertexNormals(),this.push(t,m,o,r,a,l);const A=c??t,T=this.mats.scale[A],w=new _e,F=u-.35;return w.setAttribute("position",new $t([F,0,d,F,0,-d,F,i,0,-F,0,-d,-F,0,d,-F,i,0],3)),w.setAttribute("uv",new $t([0,0,n/T,0,d/T,i/T,0,0,n/T,0,d/T,i/T],2)),w.computeVertexNormals(),this.push(A,w,o,r,a,l),this}geo(t,e,n,i,o,r=0,a=0,l=0){if(!e.attributes.uv){const c=e.attributes.position.count;e.setAttribute("uv",new $t(new Float32Array(c*2),2))}return this.push(t,e,n,i,o,r,a,l),this}world(t,e){const n=Math.cos(this.frot),i=Math.sin(this.frot);return[this.fx+t*n+e*i,this.fz-t*i+e*n]}walk(t,e,n,i,o,r="wood",a=0,l=i,c=!1){const[h,u]=this.world(n,o),d=this.frot+a;return this.col.addWalkable({cx:h,cz:u,hx:t/2,hz:e/2,cos:Math.cos(d),sin:Math.sin(d),y0:this.fy+i,y1:this.fy+l,surface:r,indoor:c}),this}wall(t,e,n,i,o,r,a=0){const[l,c]=this.world(i,r),h=this.frot+a;return this.col.addBlocker({cx:l,cz:c,hx:t/2,hz:n/2,cos:Math.cos(h),sin:Math.sin(h),y0:this.fy+o,y1:this.fy+o+e}),this}point(t,e,n){const[i,o]=this.world(t,n);return new z(i,this.fy+e,o)}build(t){const e=new Me;e.name=t;for(const[n,i]of this.parts){const o=i.map(l=>{for(const c of Object.keys(l.attributes))c!=="position"&&c!=="normal"&&c!=="uv"&&l.deleteAttribute(c);return l}),r=ou(o,!1);if(!r)continue;for(const l of i)l.dispose();const a=new ne(r,this.mats.map[n]);a.castShadow=n!=="window"&&n!=="lamp"&&n!=="road"&&n!=="brine",a.receiveShadow=!0,a.name=`${t}:${n}`,e.add(a)}return this.parts.clear(),e}}const Ri={x0:-276,x1:6,z:-10,y:3.4,width:4},Qc=["red","ochre","teal"];function Av(s,t,e,n){const i={group:new Me,lamps:[],smoke:[],doors:{},spots:{},interact:[],clock:new z,lightTop:new z,mills:[],bell:new z,galleryLights:[]},o=S=>{const N=new Ev(s,t);return r.push([S,N]),N},r=[],a=(S,N)=>e.at(S,N),l=(S,N,v,C)=>{i.interact.push({id:`${S}:${N}`,kind:S,ref:N,label:v,pos:C})},c=(S,N,v,C,k=0,U=.9,X=1.2)=>{S.box("drift",U+.22,X+.22,.1,N,v-.11,C,k),S.box("window",U,X,.14,N,v,C,k),S.box("drift",.06,X,.16,N,v,C,k)},h=(S,N,v,C,k=3.2)=>{S.cyl("iron",.06,.09,k,N,v,C,6),S.box("iron",.5,.05,.05,N+.2,v+k-.1,C),S.box("lamp",.26,.36,.26,N+.42,v+k-.52,C),S.cone("iron",.24,.16,N+.42,v+k-.16,C,4),i.lamps.push(S.point(N+.42,v+k-.34,C))},u=(S,N,v,C,k)=>{S.cyl("tar",.07,.08,1.3,v,C,k,6),S.box("drift",.6,.42,.06,v,C+1,k),S.box("paper",.42,.28,.07,v,C+1.07,k),l("deed",N.id,N.label,S.point(v,C+1.1,k))},d=(S,N,v,C)=>{S.cyl("deck",.36,.34,.95,N,v,C,10),S.cyl("iron",.375,.375,.06,N,v+.2,C,10).cyl("iron",.375,.375,.06,N,v+.7,C,10)},f=(S,N,v,C,k=.8,U=0)=>{S.box("drift",k,k*.8,k,N,v,C,U)},g=(S,N,v,C,k,U)=>{for(let X=0;X<k;X++)S.sphere("sack",.36,N+U.range(-.5,.5),v+.22+(X>2?.4:0),C+U.range(-.4,.4),!1,.62)},x=(S,N,v,C,k,U,X)=>{S.box("deck",2.6,.1,1.2,N,v+.85,C,k);for(const[tt,rt]of[[-1.2,-.5],[1.2,-.5],[-1.2,.5],[1.2,.5]]){const xt=Math.cos(k),q=Math.sin(k);S.box("tar",.1,.85,.1,N+tt*xt+rt*q,v,C-tt*q+rt*xt)}for(let tt=-1;tt<=1;tt++){const rt=N+tt*.8*Math.cos(k),xt=C-tt*.8*Math.sin(k);U==="salt"?S.cone("salt",.3,.42,rt,v+.95,xt,8):U==="glass"?S.box("lamp",.5,.6,.05,rt,v+.95,xt,k+X.range(-.3,.3),-.2):U==="kelp"?S.sphere("kelp",.3,rt,v+1.08,xt,!1,.5):U==="fish"?S.box("iron",.6,.12,.4,rt,v+.95,xt,k):S.sphere("sack",.3,rt,v+1.1,xt,!1,.6)}},p=(S,N,v,C=!1)=>{const k=a(N.x,N.z),U=new Ve(Math.floor(Li(N.x,N.z)*1e9));S.at(N.x,k,N.z,N.rot);const X=v-k,tt=Ri.y-k,rt=U.pick(["tar","tar","drift"]),xt=U.pick(Qc);for(const it of[-4.6,0,4.6])for(const ot of[-4.2,0,4.2])S.cyl("tar",.2,.26,X+1.4,it,-1.4,ot,7);S.box("tar",.14,.14,9.6,-4.6,X*.45,0,0,.42).box("tar",.14,.14,9.6,4.6,X*.45,0,0,-.42),S.box("deck",11,.24,10,0,X-.24,0).walk(11,10,0,X,0),S.box(rt,7.6,3,6,0,X,-1).wall(7.6,3,6,0,X,-1),S.gable(U.chance(.5)?"shingle":"thatch",8.8,7.6,2.3,0,X+3,-1,0,rt),S.box(xt,1,2,.12,-1.6,X,2.04),c(S,1.7,X+1.15,2.06),c(S,3.84,X+1.15,-1,Math.PI/2),c(S,-3.84,X+1.15,-1.6,Math.PI/2),S.cyl("iron",.16,.16,1.7,2.3,X+3.7,-2,6);for(const it of[-5.3,5.3])S.box("drift",.08,.08,9.8,it,X+.95,0).wall(.2,1,9.8,it,X,0);S.box("drift",4.2,.08,.08,-3.2,X+.95,4.9).box("drift",4.2,.08,.08,3.2,X+.95,4.9),S.wall(4.2,1,.2,-3.2,X,4.9).wall(4.2,1,.2,3.2,X,4.9).wall(11,1,.2,0,X,-4.95);for(const it of[-5.3,-1.1,1.1,5.3])S.box("drift",.1,.95,.1,it,X,4.9);const q=Math.abs(N.z-Ri.z)-5-Ri.width/2+.3,Z=Math.atan2(tt-X,q);S.box("deck",1.8,.14,Math.hypot(q,tt-X),0,(X+tt)/2-.14,5+q/2,0,-Z),S.walk(1.8,q,0,X,5+q/2,"wood",0,tt);for(let it=1;it<3;it++)S.cyl("tar",.12,.14,X+1,.8,-1,5+q*it/3,6);d(S,4.2,X,3.6),U.chance(.6)&&g(S,-4.2,X,3.4,3,U),U.chance(.5)&&S.box("cloth",2.4,1.3,.04,-3.4,X+1.1,-4.6),C||(i.doors[N.id]=S.point(-1.6,X,3),i.spots[N.id]=[S.point(2.5,X,3.6),S.point(-3.8,X,1)],u(S,N,1.3,tt,5+q-.6)),S.cyl("tar",.1,.1,2.4,3.2,0,-3.4,6).cyl("tar",.1,.1,2.4,.6,0,-3.4,6).box("tar",2.8,.08,.08,1.9,2.2,-3.4);for(let it=0;it<4;it++)S.box("kelp",.5,1.4,.05,.9+it*.66,.8,-3.4,0,0,U.range(-.1,.1));i.lamps.push(S.point(-.9,X+2.3,2.2)),S.box("lamp",.2,.3,.2,-.9,X+2.15,2.2),N.id==="vask"&&l("bed","vask","Your bed",S.point(-1.6,X+.9,2.6))},m=(S,N,v)=>{const C=a(N.x,N.z);S.at(N.x,C,N.z,N.rot);const{w:k,d:U,h:X}=v;S.box("stone",k+.5,1.6,U+.5,0,-1,0),S.box(v.wall,k,X,U,0,.6,0).wall(k+.4,X+2,U+.4,0,-1,0),S.gable(v.roof,k+1.1,U+1.2,v.rise,0,X+.6,0,0,v.wall),S.box("brick",.9,v.rise+1.2,.9,k*.28,X+.6,-U*.2);const tt=Qc[Math.floor(Li(N.x,N.z)*3)];S.box(tt,1.1,2.1,.14,0,.6,U/2+.02).box("stone",1.8,.3,1.2,0,.3,U/2+.6);for(let rt=0;rt<v.floors;rt++){const xt=1.6+rt*2.9;for(const q of[-k*.32,k*.32])c(S,q,xt,U/2+.04);c(S,k/2+.04,xt,0,Math.PI/2),c(S,-k/2-.04,xt,U*.2,Math.PI/2),rt>0&&c(S,0,xt,U/2+.04)}return i.doors[N.id]=S.point(0,.3,U/2+1.3),C},A=o("town"),T=o("rows"),w=o("yard"),F=o("headland"),I=o("sea"),y=o("moor");for(const S of Ko){const N=new Ve(Math.floor(Li(S.x*3,S.z*7)*1e9));switch(S.kind){case"stilt":p(T,S,n(S.id)??3.8);break;case"townhouse":{m(A,S,{w:10,d:9,h:6,wall:N.chance(.5)?"plaster":"plasterWarm",roof:"slate",rise:3.2,floors:2}),u(A,S,3.4,0,6.2),i.spots[S.id]=[A.point(-2.5,0,6.4)];break}case"cottage":{m(w,S,{w:9,d:6,h:2.6,wall:"stone",roof:"thatch",rise:2.4,floors:1}),u(w,S,3.2,0,4.4),d(w,-3.6,0,3.6),i.spots[S.id]=[w.point(2,0,4.6)];break}case"bakery":case"chandlery":{const v=A;m(v,S,{w:11,d:8,h:3.4,wall:S.kind==="bakery"?"plasterWarm":"tar",roof:"slate",rise:3,floors:1}),v.box("cloth",5,.06,2.2,-2.4,3,5,0,.22),v.box("tar",.1,2.9,.1,-4.8,0,6).box("tar",.1,2.9,.1,0,0,6),x(v,-2.4,0,5.4,0,S.kind==="bakery"?"sack":"fish",N);for(let C=0;C<3;C++)d(v,3.4+C*.8,0,4.8+C%2*.5);i.smoke.push(v.point(11*.28,8.4,-1.6)),i.spots[S.id]=[v.point(-2.4,0,4.4),v.point(3.6,0,6)],u(v,S,5.2,0,6.6),h(v,-6.4,0,6);break}case"carriers":{const v=A;m(v,S,{w:8,d:7,h:3.2,wall:"drift",roof:"shingle",rise:2.6,floors:1}),v.box("stone",14,.25,10,12,0,0);for(const[C,k]of[[6,-4.5],[18,-4.5],[6,4.5],[18,4.5]])v.cyl("tar",.2,.2,3.4,C,0,k,6);v.gable("shingle",14.6,10.6,1.8,12,3.4,0);for(const C of[9,14])v.box("deck",3,.5,1.6,C,.7,1).cyl("tar",.6,.6,.12,C-1,.1,1.9,10,Math.PI/2).cyl("tar",.6,.6,.12,C+1,.1,1.9,10,Math.PI/2),v.box("tar",.08,.08,2.4,C,.9,2.6,0,.2);g(v,16,.25,-2,5,N),f(v,8,.25,-3),v.wall(1,2,1,8,0,-3),i.spots[S.id]=[v.point(11,.25,3.4),v.point(16,.25,0),v.point(7,.25,-1)],u(v,S,5.4,0,5.4);break}case"tavern":{const v=A;m(v,S,{w:15,d:10,h:5.4,wall:"tar",roof:"thatch",rise:3.6,floors:2}),v.box("deck",15,.3,4,0,0,7).walk(15,4,0,.3,7);for(const C of[-7,-2.4,2.4,7])v.cyl("tar",.16,.16,3,C,.3,8.8,6);v.box("shingle",15.6,.14,4.6,0,3.3,7,0,.12);for(const C of[-5,5])v.box("deck",2.6,.1,.9,C,1,7.4).box("tar",2.4,.1,.4,C,.75,8.3).box("tar",.1,.7,.8,C-1.1,.3,7.4).box("tar",.1,.7,.8,C+1.1,.3,7.4),v.box("lamp",.2,.3,.2,C,2.8,8.6),i.lamps.push(v.point(C,2.9,8.6));v.box("ochre",1.8,.9,.08,0,3.6,5.1),d(v,-7.8,0,5.6),d(v,8,0,5.8),i.spots[S.id]=[v.point(-5,.3,8.6),v.point(5,.3,8.6),v.point(-2,.3,7),v.point(2.4,.3,6.6),v.point(7.4,.3,7.4),v.point(-7,.3,7)],l("bed","tavern","Take a room at the Slack Water",v.point(0,1.4,5.3)),u(v,S,9,0,6);break}case"markethall":{const v=A,C=a(S.x,S.z);v.at(S.x,C,S.z,S.rot),v.box("stone",30,1.4,19,0,-1.05,0).walk(30,19,0,.35,0,"stone");for(const U of[-13,-7.8,-2.6,2.6,7.8,13])for(const X of[-8,8])v.cyl("tar",.28,.34,5,U,.35,X,8).wall(.7,5,.7,U,.35,X),v.box("tar",.2,.2,2.6,U,4.2,X+(X<0?.9:-.9),0,X<0?.8:-.8);v.box("tar",28,.3,.3,0,5.2,-8).box("tar",28,.3,.3,0,5.2,8);for(const U of[-13,-2.6,7.8])v.box("tar",.26,.26,16,U,5.2,0);v.gable("slate",32,21,4.6,0,5.4,0,0,"drift"),["salt","fish","kelp","glass","sack","salt"].forEach((U,X)=>x(v,-10.4+X%3*10.4,.35,X<3?-4.6:4.6,0,U,N)),v.box("tar",4.4,1.1,1.1,0,.35,0).wall(4.4,1.2,1.1,0,.35,0).box("brass",.5,.5,.3,1.4,1.45,0),v.box("drift",3.6,1.8,.1,0,2.2,-.6).box("dark",3.3,1.5,.12,0,2.35,-.6);for(const U of[-13,13])for(const X of[-8,8])v.box("lamp",.22,.34,.22,U*.96,3.6,X*.92),i.lamps.push(v.point(U*.96,3.7,X*.92));l("market","exchange","Sluicegate Exchange",v.point(0,1.6,1)),v.box("tar",.14,2.4,.14,9.2,0,11).box("tar",.14,2.4,.14,11.4,0,11).box("drift",2.6,1.5,.1,10.3,.9,11);for(let U=0;U<5;U++)v.box("paper",.42,.52,.12,9.5+U%3*.8,1.05+Math.floor(U/3)*.66,11.02,0,0,N.range(-.06,.06));l("notices","board","Notice board",v.point(10.3,1.6,11.3)),i.spots[S.id]=[v.point(-10.4,.35,-3.2),v.point(0,.35,-3.4),v.point(10.4,.35,6),v.point(-10.4,.35,6),v.point(0,.35,5.8),v.point(5,.35,1.5),v.point(-5,.35,2),v.point(-1.5,.35,-1.4)],i.doors[S.id]=v.point(0,.35,1.6);break}case"cellar":case"shed":{const v=S.kind==="cellar"?A:S.id==="yardshed"?w:T,C=n(S.id)??a(S.x,S.z),k=a(S.x,S.z),U=Math.max(0,C-k);if(v.at(S.x,k,S.z,S.rot),U>.5){for(const X of[-4,0,4])for(const tt of[-3,3])v.cyl("tar",.2,.24,U+1,X,-1,tt,6);v.box("deck",10.5,.24,9,0,U-.24,1).walk(10.5,9,0,U,1),v.box("deck",2,.14,7.2,0,U/2-.2,8.6,0,Math.atan2(U,6.6)).walk(2,6.6,0,U,8.8,"wood",0,.1)}v.box(S.kind==="cellar"?"stone":"drift",8,3.2,6,0,U,0).wall(8,3.2,6,0,U,0),v.gable(S.kind==="cellar"?"slate":"shingle",8.8,7,2,0,U+3.2,0,0,"drift"),v.box("tar",2.6,2.6,.12,0,U,3.03).box("iron",.3,.3,.1,.9,U+1.2,3.1),f(v,3,U,4,.9,.3),d(v,-3,U,4),u(v,S,2.4,U,4.4),i.doors[S.id]=v.point(0,U,3.8),i.spots[S.id]=[v.point(-2,U,4.6),v.point(3.6,U,4.8)];break}case"quaymarket":{const v=T,C=a(S.x,S.z),k=Ri.y-C;v.at(S.x,C,S.z,0);const U=S.z-7-(Ri.z+Ri.width/2);v.box("deck",4,.24,U+.4,0,k-.24,-7-U/2).walk(4,U+.6,0,k,-7-U/2),v.box("deck",34,.24,14,0,k-.24,0).walk(34,14,0,k,0);for(let tt=-16;tt<=16;tt+=8)for(const rt of[-6,0,6])v.cyl("tar",.22,.28,k+2.4,tt,-2.4,rt,7);for(const tt of[-12,-6,6,12])v.cyl("tar",.16,.16,3,tt,k,-5,6);v.box("cloth",10,.05,4.6,-9,k+3,-3.6,0,.1).box("cloth",10,.05,4.6,9,k+3,-3.6,0,.1),v.cyl("tar",.14,.14,2.7,-12,k,-1.6,6).cyl("tar",.14,.14,2.7,-6,k,-1.6,6).cyl("tar",.14,.14,2.7,6,k,-1.6,6).cyl("tar",.14,.14,2.7,12,k,-1.6,6),x(v,-9,k,-3.6,0,"fish",N),x(v,9,k,-3.6,0,"kelp",N),v.box("tar",3.6,1.1,1,0,k,-3.6).wall(3.6,1.2,1,0,k,-3.6).box("dark",2.6,1.3,.1,0,k+1.5,-4.3).box("drift",2.9,1.6,.08,0,k+1.35,-4.36),l("market","quay","Low Rows Quay",v.point(0,k+1.3,-2.6));for(let tt=0;tt<6;tt++)f(v,-14+tt*1.1,k,4.6+tt%2*.9,.8,tt);const X=a(S.x+14,S.z+19)-C;v.box("deck",3,.16,Math.hypot(12,k-X),14,(k+X)/2-.16,13,0,Math.atan2(k-X,12)).walk(3,12.6,14,k,13.1,"wood",0,X-.05);for(const tt of[-16.5,16.5])h(v,tt,k,6.4,2.8),h(v,tt,k,-6.4,2.8);v.wall(34,1,.2,-3.6,k,7).wall(.2,1,14,-17,k,0).wall(.2,1,14,17,k,0),v.box("drift",26,.08,.08,-4,k+.95,6.95),i.spots[S.id]=[v.point(-9,k,-2.2),v.point(9,k,-2.2),v.point(-3,k,2),v.point(4,k,3),v.point(-12,k,3),v.point(12,k,-1),v.point(0,k,-1.8)],i.doors[S.id]=v.point(0,k,-2);break}case"yardmarket":{const v=w,C=a(S.x,S.z);v.at(S.x,C,S.z,0),v.box("stone",16,.6,10,0,-.4,0).walk(16,10,0,.2,0,"stone");for(const k of[-7,0,7])for(const U of[-4,4])v.cyl("tar",.22,.26,3.6,k,.2,U,7);v.gable("shingle",17.4,11.4,2.4,0,3.8,0,0,"drift");for(let k=0;k<9;k++)v.cone("salt",N.range(.8,1.5),N.range(.7,1.3),-6+k%5*2.8,.2,2.6+Math.floor(k/5)*1.6,9);g(v,5.4,.2,-2.6,6,N),v.box("tar",3.6,1.1,1,0,.2,-2.6).wall(3.6,1.2,1,0,.2,-2.6).box("dark",2.6,1.3,.1,0,1.7,-3.3),v.cyl("brass",.5,.5,.06,2.6,1.3,-2.6,12).box("iron",.06,1.2,.06,2.6,1.3,-2.6),l("market","yard","Rakers' Yard",v.point(0,1.4,-1.6)),h(v,-8.6,0,5.6),h(v,8.6,0,-5.6),i.spots[S.id]=[v.point(-4,.2,0),v.point(4,.2,1),v.point(0,.2,-1),v.point(6,.2,-1.2),v.point(-6.4,.2,-2.6)],i.doors[S.id]=v.point(0,.2,-1);break}case"saltworks":{const v=w,C=a(S.x,S.z),k=(n(S.id)??3.1)-C;v.at(S.x,C,S.z,S.rot);for(const U of[-5,0,5])for(const X of[-3.6,3.6])v.cyl("tar",.24,.3,k+1.5,U,-1.5,X,7);v.box("deck",13,.24,10,0,k-.24,0).walk(13,10,0,k,0),v.box("drift",9,3,6,-1,k,-1.4).wall(9,3,6,-1,k,-1.4).gable("shingle",10,7,2,-1,k+3,-1.4,0,"drift"),v.box("brick",1.4,7.5,1.4,4.6,k,-2.6).wall(1.4,3,1.4,4.6,k,-2.6),i.smoke.push(v.point(4.6,k+7.8,-2.6)),v.box("kiln",1.2,.7,.1,-1,k+.2,1.62);for(let U=0;U<4;U++)v.cone("salt",.7,.8,-4.6+U*1.5,k,3.4,8);v.box("deck",2.4,.16,Math.hypot(13,k),0,k/2-.16,11.4,0,Math.atan2(k,13)).walk(2.4,13.4,0,k,11.6,"wood",0,-.05),i.spots[S.id]=[v.point(-3,0,22),v.point(4,0,27),v.point(-8,0,30),v.point(9,0,20),v.point(0,0,34),v.point(2,k,3)],i.doors[S.id]=v.point(-1,k,2.4),u(v,S,5.6,k,4.2);break}case"jetty":{const v=S.id==="deepdock"?A:T,C=n(S.id)??3.3,k=a(S.x,S.z);v.at(S.x,0,S.z,S.rot);const U=S.id==="deepdock"?30:36;v.box("deck",3.4,.24,U,0,C-.24,U/2-2).walk(3.4,U,0,C,U/2-2);for(let X=0;X<=U-3;X+=6)for(const tt of[-1.6,1.6])v.cyl("tar",.2,.26,C+9,tt,-9,X,7);for(let X=4;X<U-2;X+=10)v.cyl("tar",.16,.16,.9,1.5,C,X,6);v.box("deck",7,.24,5,0,C-.24,U-2).walk(7,5,0,C,U-2),f(v,2,C,U-2,.9,.4),g(v,-2,C,U-1,3,N),h(v,-1.4,C,U-4,2.8),Math.abs(k-C)>.6&&v.box("deck",3.4,.16,Math.hypot(8,C-k),0,(C+k)/2-.16,-2-8/2,0,-Math.atan2(C-k,8)).walk(3.4,8,0,k-.05,-2-8/2,"wood",0,C),i.spots[S.id]=[v.point(0,C,U-3),v.point(-1,C,U/2),v.point(1,C,6),v.point(2.4,C,U-1)],i.doors[S.id]=v.point(0,C,2),u(v,S,1.3,C,1);break}case"bank":{const v=A,C=a(S.x,S.z);v.at(S.x,C,S.z,S.rot),v.box("stoneDark",24,2.6,18,0,-1.4,-1).walk(24,7,0,1.2,4.5,"stone"),v.box("stone",12,.16,4.4,0,.5,10,0,Math.atan2(1.2,4)).walk(12,4,0,1.2,10,"stone",0,0),v.box("stoneDark",20,8,11,0,1.2,-4.5).wall(20,9,11,0,0,-4.5);for(const k of[-9,-5.4,-1.8,1.8,5.4,9])v.cyl("stone",.5,.58,6.6,k,1.2,6.6,12).wall(1,6.6,1,k,1.2,6.6);v.box("stone",21,.9,8.4,0,7.8,4.2).gable("stoneDark",8.6,22,2.6,0,8.7,4.2,Math.PI/2,"stone"),v.cyl("stoneDark",5.2,5.2,1.4,0,9.2,-4.5,16).sphere("copper",5,0,10.6,-4.5,!0,.9).cyl("copper",.5,.7,1.4,0,14.9,-4.5,8).box("lamp",.5,.7,.5,0,16.2,-4.5),i.lamps.push(v.point(0,16.5,-4.5)),v.box("brass",2.4,4.2,.2,0,1.2,1.05);for(const k of[-6.5,6.5]){c(v,k,4.2,1.06,0,1.3,2.4);for(let U=-2;U<=2;U++)v.box("iron",.05,2.4,.05,k+U*.26,4.2,1.2)}v.box("tar",5,1.15,1.2,-5.4,1.2,3.2).wall(5,1.3,1.2,-5.4,1.2,3.2).box("brass",4.6,.06,1,-5.4,2.35,3.2),v.box("iron",.05,1.2,.05,-7.6,2.4,3.2).box("iron",.05,1.2,.05,-3.2,2.4,3.2).box("iron",4.5,.05,.05,-5.4,3.55,3.2),l("bank","bank","The Sluice Bank",v.point(-5.4,2.6,4.2)),i.spots[S.id]=[v.point(-5.4,1.2,2.2),v.point(4,1.2,4),v.point(0,1.2,5.4)],i.doors[S.id]=v.point(0,1.2,1.8);for(const k of[-11,11])h(v,k,0,11.4,3.6);break}case"hall":{const v=A;m(v,S,{w:14,d:10,h:6,wall:"stone",roof:"slate",rise:3.4,floors:2}),v.box("stone",5,15,5,8.6,0,2.5).wall(5,15,5,8.6,0,2.5),v.box("stoneDark",5.6,.5,5.6,8.6,15,2.5).cone("slate",4,4.4,8.6,15.5,2.5,4),v.cyl("plaster",1.9,1.9,.14,8.6,10.2,5.06,20,Math.PI/2),i.clock.copy(v.point(8.6,10.2+1.9,5.2));for(const C of[-7,12])h(v,C,0,7);i.spots[S.id]=[v.point(-3,0,6.6),v.point(8.6,0,6.4)];break}case"glassworks":{const v=A;m(v,S,{w:16,d:9,h:4.6,wall:"brick",roof:"slate",rise:2.8,floors:1});for(const C of[-5,5])v.cyl("brick",1.2,3,7.4,C,0,-8.6,12).wall(5.4,7,5.4,C,0,-8.6),v.box("kiln",1.3,1.1,.2,C,.5,-5.72),i.smoke.push(v.point(C,7.8,-8.6));for(let C=0;C<7;C++)v.box("lamp",.9,1.2,.05,-6.4+C*.5,0,5.6+C%2*.2,0,-.16-C*.01);v.box("tar",5,.14,.14,-4.9,.6,5.3),v.cone("sack",1.6,1,6.4,0,6,9),i.spots[S.id]=[v.point(-3,0,6.6),v.point(5,0,-4.6),v.point(-5,0,-4.6),v.point(3.4,0,6.4)],u(v,S,7.4,0,6);break}case"manor":{const v=F;m(v,S,{w:18,d:11,h:7,wall:"plaster",roof:"slate",rise:3.8,floors:2}),v.box("plaster",7,5.6,8,-11.5,.6,-4).wall(7.4,7,8.4,-11.5,0,-4).gable("slate",8,9,2.6,-11.5,6.2,-4,0,"plaster"),v.box("plaster",7,5.6,8,11.5,.6,-4).wall(7.4,7,8.4,11.5,0,-4).gable("slate",8,9,2.6,11.5,6.2,-4,0,"plaster");for(const[C,k,U,X]of[[0,24,44,.6],[-22,12,.6,24],[22,12,.6,24]])v.box("stone",U,1.8,X,C,0,k).wall(U,1.8,X,C,0,k);v.box("brass",.3,2.6,.3,-2,0,24).box("brass",.3,2.6,.3,2,0,24);for(const C of[-8,8])h(v,C,0,8,3.6);i.spots[S.id]=[v.point(-3,0,8),v.point(6,0,14)];break}case"lighthouse":{const v=F,C=a(S.x,S.z);v.at(S.x,C,S.z,S.rot),v.cyl("stone",3.1,4.6,22,0,-1,0,18).wall(8.4,22,8.4,0,-1,0),v.cyl("red",3.55,3.75,2.2,0,9,0,18).cyl("red",4.25,4.45,2.2,0,1.2,0,18),v.cyl("iron",4.2,4.2,.3,0,21,0,18).cyl("window",2.3,2.3,2.8,0,21.3,0,12).cone("copper",3,2.4,0,24.1,0,12);for(let k=0;k<12;k++)v.box("iron",.06,1.1,.06,Math.cos(k/12*Math.PI*2)*4.1,21.3,Math.sin(k/12*Math.PI*2)*4.1);i.lightTop.copy(v.point(0,22.7,0)),v.box("brass",1.1,2.1,.2,0,0,4.5),v.box("stone",7,3,6,-8,0,1).wall(7,3,6,-8,0,1).gable("slate",7.8,7,2.2,-8,3,1,0,"stone").box("teal",1,2,.12,-8,0,4.04),c(v,-6,1.5,4.05),i.doors[S.id]=v.point(-8,0,5),i.spots[S.id]=[v.point(2.6,0,6.4),v.point(-4,0,7)],h(v,5,0,6);break}case"hulk":{const v=I,C=n("hulk")??2.5;v.at(S.x,0,S.z,S.rot);const k=36,U=14,X=[],tt=[],rt=Z=>5.4*Math.pow(Math.sin(Math.PI*Math.min(.97,Math.max(.03,Z))),.55);for(let Z=0;Z<U;Z++){const it=Z/U,ot=(Z+1)/U;for(const yt of[-1,1]){const At=[yt*rt(it),C+1,-k/2+it*k],Ft=[yt*rt(ot),C+1,-k/2+ot*k],ee=[yt*rt(ot)*.35,-3.2,-k/2+ot*k],Ot=[yt*rt(it)*.35,-3.2,-k/2+it*k],me=yt>0?[At,Ot,ee,At,ee,Ft]:[At,Ft,ee,At,ee,Ot];for(const G of me)X.push(G[0],G[1],G[2]);tt.push(it*6,2,it*6,0,ot*6,0,it*6,2,ot*6,0,ot*6,2)}}const xt=new _e;xt.setAttribute("position",new $t(X,3)),xt.setAttribute("uv",new $t(tt,2)),xt.computeVertexNormals(),v.geo("hull",xt,0,0,0),v.box("deck",9.4,.24,30,0,C-.24,0).walk(9.4,30,0,C,0);for(const Z of[-1,1])v.wall(.3,1.2,30,Z*4.9,C,0).box("tar",.14,.14,30,Z*4.8,C+.9,0);v.wall(9.4,1.2,.3,0,C,-15),v.box("tar",6.4,2.6,6,0,C,-9).wall(6.4,2.6,6,0,C,-9).box("shingle",7,.16,6.8,0,C+2.6,-9,0,0,.06),c(v,1.8,C+1.2,-5.96),v.box("teal",1,2,.12,-1.4,C,-5.96),v.cyl("tar",.3,.4,13,0,C,3,8,.1,.14).cyl("tar",.12,.14,8,.8,C+8,3.6,6,0,1.2),v.box("cloth",7,.05,5.4,.4,C+3.4,6.4,0,.14,.05);for(const[Z,it]of[[-3.6,4],[3.8,4],[-3.6,9],[3.8,9]])v.cyl("tar",.1,.1,3.3,Z,C,it,6);v.box("tar",3.4,1.05,1,0,C,6.6).wall(3.4,1.2,1,0,C,6.6);for(let Z=0;Z<5;Z++)v.box("lamp",.3,.42,.04,-1.2+Z*.6,C+1.08,6.5,.3*Z);l("market","hulk","The Hulk",v.point(0,C+1.3,7.8));for(let Z=0;Z<5;Z++)f(v,-3.4+Z%2*.9,C,10+Z*.9,.8,Z);d(v,3.6,C,11.4);const q=a(S.x,S.z)+.05;v.at(S.x,0,S.z,S.rot+Math.PI),v.box("deck",2.2,.16,Math.hypot(13,C-q),-5.6,(C+q)/2-.16,-21.4,0,-Math.atan2(C-q,13)).walk(2.2,13,-5.6,q,-21.4,"wood",0,C),v.box("deck",4,.24,3,-5.2,C-.24,-14.4).walk(4,3.4,-5.2,C,-14.6),v.at(S.x,0,S.z,S.rot);for(const[Z,it]of[[-4.4,-13],[4.4,12],[0,-5.6]])v.box("lamp",.24,.36,.24,Z,C+2.3,it).box("iron",.04,.5,.04,Z,C+2.66,it),i.lamps.push(v.point(Z,C+2.5,it));i.spots[S.id]=[v.point(0,C,5.2),v.point(2.8,C,0),v.point(-2.6,C,10),v.point(3,C,-4)],i.doors[S.id]=v.point(-1.4,C,-5);break}}}[[-220,-36,0],[-160,-36,0],[-100,-36,0],[-40,-36,0],[-220,16,Math.PI],[-100,16,Math.PI]].forEach(([S,N,v],C)=>p(T,{id:`shack${C}`,x:S,z:N,rot:v,label:""},3.6+C%3*.3,!0)),[[135,-156,0],[212,-156,0],[160,-60,0],[250,-80,0],[70,-92,Math.PI/2],[322,-205,0],[26,-150,Math.PI/2],[330,-118,-Math.PI/2]].forEach(([S,N,v],C)=>{const k=new Ve(900+C);m(A,{id:`fill${C}`,x:S,z:N,rot:v},{w:k.range(7.5,10.5),d:k.range(6.5,8.5),h:k.chance(.5)?3.3:6,wall:k.pick(["plaster","plasterWarm","stone","brick"]),roof:k.chance(.7)?"slate":"shingle",rise:k.range(2.4,3.4),floors:1}),d(A,5.6,0,3.2),k.chance(.6)&&f(A,-5.4,0,3.4,.9,.3),delete i.doors[`fill${C}`]});const _=Ko.find(S=>S.id==="exchange");A.at(_.x+24,a(_.x+24,_.z+2),_.z+2,0),A.cyl("stone",1.3,1.4,.9,0,0,0,12).wall(2.6,1,2.6,0,0,0).cyl("brine",1.05,1.05,.05,0,.7,0,12),A.cyl("tar",.1,.1,2.6,-1.2,0,0,6).cyl("tar",.1,.1,2.6,1.2,0,0,6).box("tar",2.8,.14,.14,0,2.6,0).gable("shingle",3.4,2.2,.7,0,2.7,0);const P=new Ve(4242);for(let S=0;S<16;S++){const N=_.x+P.range(-22,22),v=_.z+(P.chance(.5)?-13.5:13.5)+P.range(-1.5,1.5);A.at(N,a(N,v),v,P.range(0,3)),S%3===0?d(A,0,0,0):S%3===1?f(A,0,0,0,P.range(.7,1.1)):g(A,0,0,0,4,P)}Rv(T,i,a,h),Cv(w),kv(I,F,i,a,l),Pv(I,i,l),Lv(y,i,a,l),Dv(s,e,i.group);const B=o("lamps");for(const S of ul)for(let N=0;N<S.length-1;N++){const v=Yn[S[N]],C=Yn[S[N+1]],k=Math.hypot(C.x-v.x,C.z-v.z);for(let U=12;U<k-6;U+=34){const X=U/k,tt=-(C.z-v.z)/k,rt=(C.x-v.x)/k,xt=v.x+(C.x-v.x)*X+tt*2.6,q=v.z+(C.z-v.z)*X+rt*2.6,Z=a(xt,q);Z<.4||t.ground(xt,q,Z+1).onDeck||(B.at(xt,Z,q,Math.atan2(-tt,-rt)+Math.PI/2),h(B,0,0,0))}}const O=[[-150,110],[-60,150],[-300,110],[-380,250],[40,250],[140,330],[-200,230],[260,150],[-520,250],[0,330],[330,230],[-90,300]];for(const[S,N]of O){const v=a(S,N);I.at(S,v,N,0);for(let C=Math.ceil(v);C<5;C++)I.cyl(C%2?"red":"salt",.11,.11,1,0,C-v,0,6);I.cyl("drift",.11,.13,Math.ceil(v)-v+.01,0,0,0,6).cyl("brass",.16,.16,.08,0,-v,0,8)}for(const[S,N]of r)i.group.add(N.build(S));return i}function Rv(s,t,e,n){const{x0:i,x1:o,z:r,y:a,width:l}=Ri,c=o-i;s.at((i+o)/2,0,r,0),s.box("deck",c,.24,l,0,a-.24,0).walk(c,l,0,a,0);for(let h=-c/2+3;h<=c/2-2;h+=9){const u=(i+o)/2+h;for(const d of[-1.7,1.7]){const f=e(u,r+d);s.cyl("tar",.18,.24,a-f+1.2,h,f-1.2,d,7)}s.box("tar",.16,.16,l-.2,h,a-.42,0)}for(let h=-c/2+14;h<c/2;h+=30)n(s,h,a,1.75,2.9);for(const[h,u]of[[o,1],[i,-1]]){const f=e(h+u*14,r);s.at(h+u*14/2,0,r,u*Math.PI/2),s.box("deck",l,.16,Math.hypot(14,a-f),0,(a+f)/2-.16,0,0,Math.atan2(a-f,14)),s.walk(l,14+.4,0,a,0,"wood",0,f-.04)}t.spots.spine=[]}function Cv(s,t,e){s.at(-465,-.6,190,0);for(let l=0;l<=14;l++)s.box("stoneDark",.7,.5,112,-224/2+l*224/14,-.08,0);for(let l=0;l<=7;l++)s.box("stoneDark",224,.5,.7,0,-.08,-112/2+l*112/7);const a=new Ve(77);for(let l=0;l<14;l++)for(let c=0;c<7;c++){const h=-112+(l+.5)*224/14,u=-112/2+(c+.5)*112/7,d=a.next();if(d<.45?s.box("brine",15,.05,15,h,.1,u):d<.8&&s.box("salt",15,.06,15,h,.06,u),d>.55&&a.chance(.5))for(let f=0;f<3;f++)s.cone("salt",a.range(.6,1.1),a.range(.5,.9),h+a.range(-5,5),.1,u+a.range(-5,5),8)}}function kv(s,t,e,n,i){const o=de.x1-de.x0,r=(de.x0+de.x1)/2,a=de.top,l=de.gallery;s.at(r,0,de.z,0),s.box("stoneDark",o,l+10,9,0,-10,0).wall(o,l+9.6,9,0,-10,0);for(const u of[-1,1])s.box("stoneDark",o,a-2.1-l,2.5,0,l,u*3.25).wall(o-.2,a-2.1-l,2.5,0,l,u*3.25);s.box("stoneDark",o,2.1,9,0,a-2.1,0),s.walk(o+.6,9,0,a,0,"stone").walk(o+8,4,0,l,0,"stone",0,l,!0);for(const u of[-1,1])s.box("stone",o,1,.6,0,a,u*4.2).wall(o,1.1,.6,0,a,u*4.2);for(let u=0;u<6;u++){const d=-o/2+18+u*((o-36)/5);s.box("dark",9,6.5,.5,d,-4.5,4.4).box("iron",8.4,5.6,.3,d,-3.6+u%2*.8,4.75);for(let f=-3;f<=3;f++)s.box("iron",.14,6,.4,d+f*1.2,-4.2,4.86);s.box("stone",2.2,1.8,1.4,d,a,3.4).cyl("brass",.9,.9,.14,d,a+1.2,2.6,14,Math.PI/2).cyl("iron",.1,.1,6,d,a-5.6,4.4,6);for(let f=-4;f<=5;f++)s.box(f===0?"red":"salt",f%2?.5:.9,.08,.06,d+5.4,f,4.54)}for(let u=-o/2+10;u<o/2;u+=18)s.box("lamp",.3,.14,.3,u,a-2.26,0).box("iron",.06,.3,.06,u,a-2.1-.16,0),e.galleryLights.push(s.point(u,a-2.5,0));s.box("tar",3.2,1,.8,0,l,-1.5).box("brass",3,.06,.7,0,l+1,-1.5);for(const u of[-1,0,1])s.box("iron",.08,.9,.08,u,l+1,-1.5,0,.5).sphere("brass",.11,u,l+1.75,-1.1);s.box("tar",1,1.1,.7,4,l,-1.5).box("paper",.8,.05,.56,4,l+1.12,-1.5,0,.3),i("console","weir","The gate console",s.point(0,l+1.3,-.8)),i("lore","gateledger","The gate ledger",s.point(4,l+1.3,-.8));for(const u of[-1.4,1.4])s.cyl("tar",.16,.2,4.2,u,a,0,6);s.box("tar",3.4,.24,.3,0,a+4.2,0).cyl("brass",.34,.9,1.2,0,a+2.8,0,14).sphere("brass",.36,0,a+4,0),e.bell.copy(s.point(0,a+3.2,0)),i("bell","bell","The tide bell",s.point(0,a+1.6,.9));const c=n(de.x0-6,de.z-8);s.at(de.x0+13,0,de.z-6.3,Math.PI/2),s.box("stone",3.4,.5,Math.hypot(30,a-c),0,(a+c)/2-.5,0,0,-Math.atan2(a-c,30)).walk(3.4,30,0,c,0,"stone",0,a),s.box("stoneDark",3.4,a+8,30,0,-9,0),s.at(r,0,de.z,0).walk(4,4,-o/2+27.6,a,-5.6,"stone");const h=n(de.x1+46,de.z);t.at(de.x1+22,0,de.z,Math.PI/2),t.box("stone",5,.6,Math.hypot(46,h-a),0,(a+h)/2-.6,0,0,-Math.atan2(h-a,46)).walk(5,46.6,0,a,0,"stone",0,h+.05);for(let u=0;u<5;u++)t.box("stoneDark",4.4,a+(h-a)*((u+.5)/5)+9,1.2,0,-10,-18+u*9);for(const u of[-1,1])t.box("stone",.5,.9,47,u*2.6,(a+h)/2-.1,0,0,-Math.atan2(h-a,46)).wall(.5,30,47,u*2.9,0,0);e.spots.weir=[s.point(-30,a,1),s.point(20,a,-1.4),s.point(0,l,.8)]}function Pv(s,t,e){const{x:n,z:i}=xe.drowned,o=-3.9,r=new Ve(4041);s.at(n,o,i,.18);for(let a=0;a<26;a++){const l=r.range(-70,70),c=r.range(-52,52);if(Math.hypot(l-12,c-8)<12)continue;const h=r.range(3,9),u=r.range(.8,3.6),d=r.chance(.5)?0:Math.PI/2;s.box("barnacle",h,u,.8,l,-.2,c,d).wall(h,u,.8,l,-.2,c,d),r.chance(.4)&&s.box("barnacle",.9,u*.6,r.range(2,5),l+(d?0:h/2),-.2,c+(d?h/2:0),d),r.chance(.3)&&s.sphere("kelp",.5,l,u-.1,c,!0,.5)}for(const[a,l,c]of[[-30,0,0],[34,-22,Math.PI/2],[-8,34,0]]){const h=Math.cos(c),u=Math.sin(c);s.box("barnacle",1,4.2,1,a-1.6*h,-.2,l+1.6*u).box("barnacle",1,4.2,1,a+1.6*h,-.2,l-1.6*u).box("barnacle",4.6,.9,1.1,a,4,l,c)}s.cyl("barnacle",1.6,2,.8,-6,-.2,-6,8).cyl("barnacle",.35,.5,4.6,-6,.6,-6,8).box("barnacle",2.2,.4,.4,-6,4.2,-6);for(let a=0;a<40;a++)s.box("barnacle",r.range(1.2,2.6),.16,r.range(1.2,2.6),r.range(-40,40),-.06,r.range(-3,3)+(a%2?8:-20),r.range(0,1));s.at(xe.countingHouse.x,o,xe.countingHouse.z,.18),s.box("barnacle",9,.3,7,0,-.1,0),s.box("barnacle",9,3.4,.7,0,0,-3.5).wall(9,3.4,.7,0,0,-3.5),s.box("barnacle",.7,2.6,7,-4.5,0,0).wall(.7,2.6,7,-4.5,0,0),s.box("barnacle",.7,1.4,4,4.5,0,-1.5).wall(.7,1.4,4,4.5,0,-1.5),s.box("barnacle",3,2.2,.7,-3,0,3.5).wall(3,2.2,.7,-3,0,3.5).box("barnacle",2.4,1,.7,3.3,0,3.5).wall(2.4,1,.7,3.3,0,3.5),s.box("iron",1.3,.8,.9,-2.6,.2,-2.4).box("brass",1.36,.08,.96,-2.6,.5,-2.4).box("brass",.2,.26,.06,-2.6,.56,-1.92),e("strongbox","strongbox","A strongbox, bolted to the floor",s.point(-2.6,1.2,-1.6)),s.box("barnacle",2.6,.2,.5,0,3.4,3.5).box("brass",1.4,.4,.06,0,2.6,3.9),t.spots.drowned=[s.point(0,.2,6)]}function Lv(s,t,e,n){const i=new Ve(909),{x:o,z:r}=xe.stones;for(let c=0;c<9;c++){const h=c/9*Math.PI*2,u=o+Math.cos(h)*11,d=r+Math.sin(h)*11;s.at(u,e(u,d),d,h);const f=1.6+c*.42;s.box("stone",1.3,f,.7,0,-.4,0,0,i.range(-.08,.08),i.range(-.06,.06)).wall(1.3,f,.7,0,-.4,0)}s.at(o,e(o,r),r,0).cyl("stone",1.6,1.8,.5,0,-.1,0,10).box("brass",.9,.05,.9,0,.42,0,.6),n("lore","stones","The Reckoning Stones",s.point(0,1.2,0));for(const[c,h]of[[-120,-300],[-210,-340],[10,-330]]){const u=e(c,h);s.at(c,u,h,0),s.cyl("plaster",2.2,3.6,11,0,-.5,0,12).wall(6.6,11,6.6,0,-.5,0).cone("shingle",2.8,2.6,0,10.5,0,12).box("teal",1,2,.2,0,0,3.5),t.mills.push(s.point(0,10.2,3))}const a=xe.cistern,l=e(a.x,a.z);s.at(a.x,l,a.z,0);for(let c=0;c<14;c++){const h=c/14*Math.PI*2;s.box("stone",2.2,.9,1,Math.cos(h)*5,-.3,Math.sin(h)*5,-h+Math.PI/2).wall(2.2,.9,1,Math.cos(h)*5,-.3,Math.sin(h)*5,-h+Math.PI/2)}s.cyl("brine",4.6,4.6,.1,0,.1,0,20).cyl("brass",.08,.1,3,5.6,0,0,6).box("brass",.5,.5,.06,5.6,2.4,.1),n("lore","cistern","The high cistern",s.point(5.6,1.4,.6))}function Dv(s,t,e){const n=[],i=[],o=[];for(const l of ul){const c=[];for(let f=0;f<l.length-1;f++){const g=Yn[l[f]],x=Yn[l[f+1]],p=Math.max(2,Math.ceil(Math.hypot(x.x-g.x,x.z-g.z)/3));for(let m=0;m<p;m++)c.push([g.x+(x.x-g.x)*m/p,g.z+(x.z-g.z)*m/p])}const h=Yn[l[l.length-1]];c.push([h.x,h.z]);let u=0;const d=n.length/3;c.forEach(([f,g],x)=>{const[p,m]=c[Math.max(0,x-1)],[A,T]=c[Math.min(c.length-1,x+1)],w=Math.hypot(A-p,T-m)||1,F=-(T-m)/w*1.9,I=(A-p)/w*1.9;x>0&&(u+=Math.hypot(f-p,g-m));for(const y of[-1,1]){const R=f+F*y,b=g+I*y;n.push(R,t.at(R,b)+.07,b),i.push(y*.6+.5,u/3)}if(x>0){const y=d+(x-1)*2;o.push(y,y+1,y+2,y+1,y+3,y+2)}})}const r=new _e;r.setAttribute("position",new $t(n,3)),r.setAttribute("uv",new $t(i,2)),r.setIndex(o),r.computeVertexNormals();const a=new ne(r,s.map.road);a.receiveShadow=!0,a.name="roads",e.add(a)}const ri=24,Iv=.75,Vr=(s,t)=>(s+512)*2048+(t+512);class Uv{walkGrid=new Map;blockGrid=new Map;walkables=[];blockers=[];hit={y:0,surface:"mud",indoor:!1,onDeck:!1};field;constructor(t){this.field=t}bucket(t,e){const n=Math.hypot(e.hx,e.hz);for(let i=Math.floor((e.cx-n)/ri);i<=Math.floor((e.cx+n)/ri);i++)for(let o=Math.floor((e.cz-n)/ri);o<=Math.floor((e.cz+n)/ri);o++){const r=Vr(i,o);let a=t.get(r);a||t.set(r,a=[]),a.push(e)}}addWalkable(t){this.walkables.push(t),this.bucket(this.walkGrid,t)}addBlocker(t){this.blockers.push(t),this.bucket(this.blockGrid,t)}terrainSurface(t){return t<1.9?"mud":t<3.3?"sand":"grass"}ground(t,e,n){const i=this.hit;i.y=this.field.at(t,e),i.surface=this.terrainSurface(i.y),i.indoor=!1,i.onDeck=!1;const o=this.walkGrid.get(Vr(Math.floor(t/ri),Math.floor(e/ri)));if(o)for(const r of o){const a=t-r.cx,l=e-r.cz,c=a*r.cos-l*r.sin,h=a*r.sin+l*r.cos;if(Math.abs(c)>r.hx||Math.abs(h)>r.hz)continue;const u=r.y0+(r.y1-r.y0)*((h+r.hz)/(2*r.hz));u<=n+Iv&&u>i.y&&(i.y=u,i.surface=r.surface,i.indoor=r.indoor,i.onDeck=!0)}return i}resolve(t,e,n){let i=!1;const o=this.blockGrid.get(Vr(Math.floor(t.x/ri),Math.floor(t.z/ri)));if(!o)return!1;for(const r of o){if(e+1.6<r.y0||e+.35>r.y1)continue;const a=t.x-r.cx,l=t.z-r.cz,c=a*r.cos-l*r.sin,h=a*r.sin+l*r.cos,u=Math.max(-r.hx,Math.min(r.hx,c)),d=Math.max(-r.hz,Math.min(r.hz,h));let f=c-u,g=h-d;const x=f*f+g*g;if(x>=n*n)continue;let p;if(x>1e-8){const m=Math.sqrt(x);p=n-m,f/=m,g/=m}else{const m=r.hx-Math.abs(c),A=r.hz-Math.abs(h);m<A?(f=Math.sign(c)||1,g=0,p=m+n):(f=0,g=Math.sign(h)||1,p=A+n)}t.x+=(f*r.cos+g*r.sin)*p,t.z+=(-f*r.sin+g*r.cos)*p,i=!0}return i}}function th(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Yh(s)}function Nv(){const s=[],e=[],i=a=>.95*Math.pow(Math.sin(Math.PI*Math.min(.96,Math.max(.04,a))),.6);for(let a=0;a<8;a++){const l=a/8,c=(a+1)/8;for(const h of[-1,1]){const u=[h*i(l),.62,-2.6+l*5.2],d=[h*i(c),.62,-5.2/2+c*5.2],f=[0,0,-5.2/2+c*5.2*.96+.1],g=[0,0,-5.2/2+l*5.2*.96+.1];for(const x of h>0?[u,g,f,u,f,d]:[u,d,f,u,f,g])e.push(x[0],x[1],x[2])}}const o=new _e;o.setAttribute("position",new $t(e,3)),o.setAttribute("uv",new $t(new Float32Array(e.length/3*2),2)),o.computeVertexNormals(),s.push(o);for(const a of[-.9,.8]){const l=new Re(1.5,.06,.3).toNonIndexed();l.translate(0,.46,a),s.push(l)}const r=new tn(.04,.05,2.4,5).toNonIndexed();return r.translate(0,1.5,-.3),s.push(r),ou(s,!1)}class Fv{group=new Me;boats=[];sails=[];beam=new Me;hand=new Me;halos;smoke;smokeSrc;smokeAge;gulls;gullSeed=[];galleryLights=[];m=new Qt;q=new Kn;e=new mn;constructor(t,e,n){const i=new Ve(555),o=Nv(),r=[[-226,62],[-210,70],[-232,80],[-200,86],[-170,58],[-120,62],[-60,64],[-30,70],[-400,100],[-520,110],[360,-50],[366,-84],[380,-20],[400,310],[436,352],[300,120],[-300,60],[120,80]];for(const[T,w]of r){const F=new ne(o,i.chance(.5)?e.map.hull:e.map.tar);F.castShadow=!0,F.receiveShadow=!0,F.rotation.y=i.range(0,ls),this.group.add(F),this.boats.push({mesh:F,x:T,z:w,ground:n.at(T,w),phase:i.range(0,ls),list:i.range(.12,.3)*(i.chance(.5)?1:-1)})}for(const T of t.mills){const w=new Me;for(let F=0;F<4;F++){const I=new ne(new Re(.16,6.4,.12),e.map.tar);I.position.y=3.2;const y=new ne(new Oi(1.5,5),e.map.cloth);y.position.set(.85,3.6,0);const R=new Me;R.add(I,y),R.rotation.z=F*Math.PI/2,w.add(R)}w.position.copy(T),w.traverse(F=>F.castShadow=!0),this.sails.push(w),this.group.add(w)}const a=new Ks(9,150,14,1,!0);a.translate(0,-75,0),a.rotateZ(-Math.PI/2);const l=new Hs({color:16773576,transparent:!0,opacity:.06,blending:Bs,depthWrite:!1,side:cn,fog:!1}),c=new ne(a,l),h=new ne(a,l);h.rotation.y=Math.PI,this.beam.add(c,h),this.beam.position.copy(t.lightTop),this.group.add(this.beam);const u=new ne(new Vs(1.75,.07,6,28),e.map.brass),d=new ne(new Re(.12,1.5,.05),e.map.iron);d.position.y=.75,this.hand.add(d);const f=new Me;f.add(u,this.hand);for(let T=0;T<4;T++){const w=new ne(new Re(.1,.34,.05),T%2?e.map.iron:e.map.red);w.position.set(Math.sin(T*Math.PI/2)*1.45,Math.cos(T*Math.PI/2)*1.45,0),w.rotation.z=-T*Math.PI/2,f.add(w)}f.position.copy(t.clock).add(new z(0,-1.9,0)),this.group.add(f);const g=new Float32Array(t.lamps.length*3);t.lamps.forEach((T,w)=>g.set([T.x,T.y,T.z],w*3));const x=new _e;x.setAttribute("position",new $e(g,3)),this.halos=new Uc(x,new Ba({map:th(),color:9306070,size:3.4,sizeAttenuation:!0,transparent:!0,opacity:0,blending:Bs,depthWrite:!1})),this.halos.frustumCulled=!1,this.group.add(this.halos),this.smokeSrc=t.smoke;const p=18;this.smokeAge=new Float32Array(t.smoke.length*p);for(let T=0;T<this.smokeAge.length;T++)this.smokeAge[T]=i.next();const m=new _e;m.setAttribute("position",new $e(new Float32Array(this.smokeAge.length*3),3)),this.smoke=new Uc(m,new Ba({map:th(),color:9078658,size:5,sizeAttenuation:!0,transparent:!0,opacity:.2,depthWrite:!1})),this.smoke.frustumCulled=!1,this.group.add(this.smoke);const A=new _e;A.setAttribute("position",new $t([0,0,.14,0,0,-.14,.7,.16,0,0,0,-.14,0,0,.14,-.7,.16,0],3)),A.computeVertexNormals(),this.gulls=new Xo(A,new Hs({color:15263970,side:cn}),22),this.gulls.frustumCulled=!1;for(let T=0;T<22;T++)this.gullSeed.push(i.range(0,100),i.range(-420,360),i.range(10,130),i.range(18,60),i.range(9,26));this.group.add(this.gulls);for(const T of t.galleryLights.filter((w,F)=>F%2===0)){const w=new Ag(9306070,9,22,1.6);w.position.copy(T),this.galleryLights.push(w),this.group.add(w)}}update(t,e,n,i,o,r){for(const c of this.boats){const h=i-.12>c.ground+.1,u=h?i-.12+Math.sin(e*1.3+c.phase)*.05*(.4+o):c.ground+.04;c.mesh.position.set(c.x,Kt(c.mesh.position.y||u,u,Math.min(1,t*3)),c.z);const d=h?Math.sin(e*.9+c.phase)*.05*(.5+o):c.list;c.mesh.rotation.z=Kt(c.mesh.rotation.z,d,Math.min(1,t*1.5)),c.mesh.rotation.x=h?Math.sin(e*1.1+c.phase*2)*.03:0}for(const c of this.sails)c.rotation.z-=t*(.25+o*1.6);this.beam.rotation.y=e*.55,this.beam.visible=r>.25,this.hand.rotation.z=-((n-2)%Ws/Ws)*ls,this.halos.material.opacity=r*.85,this.halos.visible=r>.03;for(const c of this.galleryLights)c.intensity=7+Math.sin(e*9+c.position.x)*.5;const a=this.smoke.geometry.attributes.position,l=this.smokeAge.length/Math.max(1,this.smokeSrc.length);for(let c=0;c<this.smokeAge.length;c++){const h=this.smokeSrc[Math.floor(c/l)],u=this.smokeAge[c]=(this.smokeAge[c]+t*.11)%1;a.setXYZ(c,h.x+u*u*(8+o*46)+Math.sin(c*12.9+u*6)*u*1.4,h.y+u*13,h.z+Math.cos(c*7.3+u*5)*u*1.4+u*o*10)}if(a.needsUpdate=!0,this.gulls.visible=r<.7,this.gulls.visible){for(let c=0;c<22;c++){const[h,u,d,f,g]=this.gullSeed.slice(c*5,c*5+5),x=e*(.22+c%5*.03)+h,p=Math.sin(e*(5+c%3)+h)*.5;this.e.set(0,-x,.3+p*.25),this.q.setFromEuler(this.e),this.m.compose(new z(u+Math.cos(x)*f,g+Math.sin(x*.7+h)*3,d+Math.sin(x)*f),this.q,new z(1.4,1+p,1.4)),this.gulls.setMatrixAt(c,this.m)}this.gulls.instanceMatrix.needsUpdate=!0}}}const eh=1800,Wr=384;function Ov(s){return s<60?Kt(2.6,-.3,s/60):s<200?Kt(-.3,-1.6,(s-60)/140):s<400?Kt(-1.6,-3.9,(s-200)/200):s<560?Kt(-3.9,-10,Ge(400,560,s)):-10-Math.min(5,(s-560)*.02)}function Bv(s,t,e,n,i,o){const r=i-e,a=o-n,l=St(((s-e)*r+(t-n)*a)/(r*r+a*a),0,1);return Math.hypot(s-e-r*l,t-n-a*l)}function zv(s,t){const e=28+26*Math.sin(s/230+.6)+14*Math.sin(s/97),n=t-e;let i;if(n<0){const a=-n,l=Kt(.22,1,Ge(-720,-540,s)),c=Ro(s/280+3.1,t/280-1.7,4)*30*Ge(60,360,a),h=(Ro(s/70,t/70,3)-.4)*5*Ge(10,140,a);i=2.6+(a*.042+c+h)*l,l<.9&&(i-=Math.max(0,Ha(s/34,t/34)-.62)*6*(1-l))}else{i=Ov(n);const a=Math.pow(1-Math.abs(2*Ha(s/84+5,t/120)-1),6);i-=a*.9*Ge(30,110,n)*(1-Ge(380,470,n)),i+=(Ro(s/16,t/16,3)-.5)*.34}for(const[a,l,c,h,u,d]of kn){const f=Math.max(Math.abs(s-a)-c,0),g=Math.max(Math.abs(t-l)-h,0),x=Math.hypot(f,g);x<d&&(i=Kt(i,u+(Ro(s/11,t/11,2)-.5)*.16,1-Ge(0,d,x)))}for(const[a,l,c,h,u,d]of Zh){const f=Bv(s,t,a,l,c,h);f<d+7&&(i=Math.max(i,Kt(u,i,Ge(d,d+7,f))))}const o=Math.max(Math.abs(s),Math.abs(t));o>780&&(i=Kt(i,-14,Ge(780,880,o)));const r=Ge(690,770,s);return r>0&&(i=Kt(i,-11,r)),i}class Hv{size=eh;res=Wr;n=Wr+1;cell=eh/Wr;data;constructor(){const t=this.n;this.data=new Float32Array(t*t);const e=this.size/2;for(let n=0;n<t;n++)for(let i=0;i<t;i++)this.data[n*t+i]=zv(-e+i*this.cell,-e+n*this.cell)}at(t,e){const n=this.size/2,i=St((t+n)/this.cell,0,this.res-.001),o=St((e+n)/this.cell,0,this.res-.001),r=Math.floor(i),a=Math.floor(o),l=i-r,c=o-a,h=this.n,u=this.data,d=u[a*h+r],f=u[a*h+r+1],g=u[(a+1)*h+r],x=u[(a+1)*h+r+1];return Kt(Kt(d,f,l),Kt(g,x,l),c)}normal(t,e,n){const i=this.cell,o=this.at(t-i,e)-this.at(t+i,e),r=this.at(t,e-i)-this.at(t,e+i),a=Math.hypot(o,2*i,r);n.x=o/a,n.y=2*i/a,n.z=r/a}slope(t,e){const n=this.cell;return Math.hypot(this.at(t+n,e)-this.at(t-n,e),this.at(t,e+n)-this.at(t,e-n))/(2*n)}}function Gv(s,t,e,n=!0){const i=document.createElement("canvas");i.width=i.height=s;const o=i.getContext("2d");e(o,s,new Ve(t));const r=new Yh(i);return r.wrapS=r.wrapT=Vo,r.anisotropy=8,n&&(r.colorSpace=Qe),r}const pn=(s,t,e,n=1)=>`rgba(${s|0},${t|0},${e|0},${n})`;function sr(s,t,e,n,i,o,r){for(let a=0;a<n;a++){const l=e.range(i,o);s.fillStyle=pn(l,l,l,r),s.fillRect(e.range(0,t),e.range(0,t),e.range(1,3),e.range(1,3))}}function Mi(s,t,e){return(n,i,o)=>{const r=i/t;for(let a=0;a<t;a++){const l=o.range(.82,1.12);n.fillStyle=pn(s[0]*l,s[1]*l,s[2]*l),n.fillRect(a*r,0,r,i);for(let h=0;h<46;h++){const u=o.range(-26,22);n.strokeStyle=pn(s[0]+u,s[1]+u,s[2]+u,.35),n.lineWidth=o.range(.5,1.6);const d=a*r+o.range(1,r-1);n.beginPath(),n.moveTo(d,0),n.bezierCurveTo(d+o.range(-3,3),i*.3,d+o.range(-3,3),i*.7,d+o.range(-2,2),i),n.stroke()}o.chance(.5)&&(n.fillStyle=pn(s[0]*.45,s[1]*.42,s[2]*.4,.8),n.beginPath(),n.ellipse(a*r+o.range(4,r-4),o.range(0,i),o.range(2,4),o.range(3,7),0,0,7),n.fill()),n.fillStyle="rgba(0,0,0,0.6)",n.fillRect(a*r,0,1.5,i);const c=o.range(0,i);n.fillStyle="rgba(0,0,0,0.45)",n.fillRect(a*r,c,r,1.5),n.fillStyle="rgba(20,16,12,0.8)",n.fillRect(a*r+3,c+4,2,2),n.fillRect(a*r+r-5,c+4,2,2)}sr(n,i,o,900*e,150,215,.12)}}function nh(s){return(t,e,n)=>{t.fillStyle=pn(...s),t.fillRect(0,0,e,e);for(let i=0;i<260;i++){const o=n.range(-22,14);t.fillStyle=pn(s[0]+o,s[1]+o,s[2]+o,.1),t.beginPath(),t.ellipse(n.range(0,e),n.range(0,e),n.range(6,44),n.range(4,22),n.range(0,3),0,7),t.fill()}for(let i=0;i<34;i++){const o=n.range(0,e),r=t.createLinearGradient(0,0,0,e);r.addColorStop(0,"rgba(60,66,60,0.12)"),r.addColorStop(1,"rgba(60,66,60,0)"),t.fillStyle=r,t.fillRect(o,0,n.range(1,5),n.range(e*.2,e*.8))}sr(t,e,n,2400,90,240,.06)}}function Do(s,t,e){return(n,i,o)=>{n.fillStyle=e,n.fillRect(0,0,i,i);const r=i/t;for(let a=0;a<t;a++){let l=a%2?-r*.8:0;for(;l<i;){const c=r*o.range(1.3,2.4),h=o.range(.78,1.14);n.fillStyle=pn(s[0]*h,s[1]*h,s[2]*h),n.fillRect(l+1.5,a*r+1.5,c-3,r-3),n.fillStyle="rgba(255,255,255,0.07)",n.fillRect(l+1.5,a*r+1.5,c-3,2),n.fillStyle="rgba(0,0,0,0.16)",n.fillRect(l+1.5,a*r+r-4,c-3,2.5),l+=c}}sr(n,i,o,2600,40,220,.07)}}function $r(s,t,e,n){return(i,o,r)=>{i.fillStyle=pn(s[0]*.5,s[1]*.5,s[2]*.5),i.fillRect(0,0,o,o);const a=o/t,l=o/e;for(let c=0;c<t;c++)for(let h=-1;h<e+1;h++){const u=r.range(.72,1.16),d=h*l+(c%2?l/2:0),f=r.range(0,n)*a,g=i.createLinearGradient(0,c*a,0,(c+1)*a+f);g.addColorStop(0,pn(s[0]*u*.7,s[1]*u*.7,s[2]*u*.7)),g.addColorStop(1,pn(s[0]*u,s[1]*u,s[2]*u)),i.fillStyle=g,i.fillRect(d+.8,c*a,l-1.6,a+f),i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(d+.8,(c+1)*a+f-1.5,l-1.6,1.5)}sr(i,o,r,1400,60,200,.08)}}function es(s,t){return(e,n,i)=>{e.fillStyle=pn(...s),e.fillRect(0,0,n,n);for(let o=0;o<5e3;o++){const r=i.range(-t,t);e.fillStyle=pn(s[0]+r,s[1]+r,s[2]+r,.5),e.fillRect(i.range(0,n),i.range(0,n),i.range(1,4),i.range(1,4))}}}class Vv{map={};scale={};constructor(){const t=(n,i,o=256)=>Gv(o,n,i),e=(n,i,o,r,a=.6)=>{const l=new hi({roughness:.9,metalness:0,...o});r&&(l.map=r,l.bumpMap=r,l.bumpScale=a),l.name=n,this.map[n]=l,this.scale[n]=i};e("tar",2.4,{roughness:.82},t(11,Mi([52,44,38],8,.4)),.9),e("drift",2.4,{roughness:.95},t(12,Mi([138,132,122],8,1.2)),.8),e("deck",2,{roughness:.9},t(13,Mi([112,98,80],6,1)),1),e("plaster",4,{roughness:.96},t(14,nh([214,208,192])),.25),e("plasterWarm",4,{roughness:.96},t(15,nh([198,172,138])),.25),e("stone",3,{roughness:.92},t(16,Do([128,126,118],6,"#4a4944")),1.1),e("stoneDark",3,{roughness:.9},t(17,Do([78,80,82],6,"#2c2d2e")),1.1),e("barnacle",3,{roughness:1},t(18,Do([92,104,92],5,"#39443c")),1.4),e("slate",3,{roughness:.7},t(19,$r([84,96,110],8,10,.1)),.9),e("shingle",3,{roughness:.95},t(20,$r([126,118,104],9,12,.3)),1),e("thatch",3.4,{roughness:1},t(21,$r([92,96,58],12,40,.8)),1.3),e("brick",2.6,{roughness:.94},t(22,Do([142,82,62],10,"#5a4a40")),.8),e("copper",3,{color:5217414,roughness:.55,metalness:.6},t(23,es([150,190,176],30)),.2),e("brass",1,{color:11569724,roughness:.4,metalness:.85}),e("red",2,{roughness:.8},t(24,Mi([140,52,40],5,1.4)),.5),e("ochre",2,{roughness:.8},t(25,Mi([176,132,54],5,1.4)),.5),e("teal",2,{roughness:.8},t(26,Mi([52,112,108],5,1.4)),.5),e("window",1,{color:2375738,roughness:.2,metalness:.3,emissive:16761466,emissiveIntensity:0}),e("lamp",1,{color:3828316,roughness:.3,emissive:8257488,emissiveIntensity:0}),e("salt",2,{roughness:.75},t(27,es([232,230,222],14)),.5),e("brine",1,{color:10336690,roughness:.08,metalness:.1}),e("cloth",2,{roughness:1,side:cn},t(28,es([150,62,44],20)),.3),e("iron",1,{color:3815478,roughness:.6,metalness:.7}),e("kiln",1,{color:3150858,emissive:16738844,emissiveIntensity:2.2}),e("dark",1,{color:724238,roughness:1}),e("sack",1.2,{roughness:1},t(29,es([158,140,106],18)),.6),e("kelp",1.5,{roughness:.6},t(30,es([60,84,44],22)),.5),e("road",3,{roughness:1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},t(31,es([124,112,94],26)),.8),e("hull",2.6,{roughness:.9,side:cn},t(32,Mi([70,58,48],7,1.6)),1.1),e("paper",1,{color:15327951,roughness:.9,emissive:15327951,emissiveIntensity:.08})}setNight(t){this.map.window.emissiveIntensity=t*1.6,this.map.lamp.emissiveIntensity=.15+t*3.2}}const pl=`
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
}`,cs={uSea:{value:0},uWet:{value:0},uTime:{value:0}};function Wv(s){const t=new Oi(s.size,s.size,s.res,s.res);t.rotateX(-Math.PI/2);const e=t.attributes.position,n=new Float32Array(e.count);for(let r=0;r<e.count;r++){const a=e.getX(r),l=e.getZ(r);e.setY(r,s.at(a,l));let c=0;for(const f of[kn[0],kn[2],kn[8]]){const g=Math.max(Math.abs(a-f[0])-f[2],0),x=Math.max(Math.abs(l-f[1])-f[3],0);c=Math.max(c,1-Math.min(1,Math.hypot(g,x)/14))}const h=kn[3],u=Math.max(Math.abs(a-h[0])-h[2],0),d=Math.max(Math.abs(l-h[1])-h[3],0);n[r]=c-(1-Math.min(1,Math.hypot(u,d)/10))}t.setAttribute("aBuilt",new $e(n,1)),t.computeVertexNormals();const i=new hi({roughness:.95,metalness:0});i.onBeforeCompile=r=>{Object.assign(r.uniforms,cs),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
${pl}`).replace("#include <color_fragment>",`#include <color_fragment>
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
}`)},i.customProgramCacheKey=()=>"tidewrit-terrain";const o=new ne(t,i);return o.receiveShadow=!0,o.castShadow=!1,o.name="terrain",o}function $v(s){const t=new Xh(s.data,s.n,s.n,er,Mn);return t.magFilter=fn,t.minFilter=fn,t.wrapS=t.wrapT=ci,t.needsUpdate=!0,t}const zn={uSunDir:{value:new z(0,1,0)},uSunColor:{value:new It(1,1,1)},uHorizon:{value:new It(.6,.7,.8)},uZenith:{value:new It(.2,.4,.7)},uFogColor:{value:new It(.6,.7,.8)},uFogDensity:{value:.0012},uNight:{value:0}},Fs={uWind:{value:.3},uFlow:{value:0},uRain:{value:0}};function Xv(s){const t=new Oi(s.size*2.2,s.size*2.2,200,200);t.rotateX(-Math.PI/2);const e=new Oe({transparent:!0,depthWrite:!1,uniforms:{...cs,...zn,...Fs,uHeight:{value:$v(s)},uField:{value:s.size}},vertexShader:`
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
      ${pl}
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
      }`}),n=new ne(t,e);return n.name="sea",n.renderOrder=2,n.frustumCulled=!1,n}const Io=[{s:-.35,zenith:[.006,.012,.035],horizon:[.02,.035,.07],sun:[.4,.5,.75],power:0},{s:-.08,zenith:[.03,.05,.14],horizon:[.28,.2,.24],sun:[1,.45,.25],power:0},{s:.02,zenith:[.09,.15,.34],horizon:[.95,.5,.26],sun:[1,.5,.24],power:.7},{s:.2,zenith:[.15,.3,.58],horizon:[.9,.72,.52],sun:[1,.78,.55],power:1.8},{s:.5,zenith:[.13,.33,.68],horizon:[.6,.74,.84],sun:[1,.95,.86],power:2.3},{s:1,zenith:[.11,.3,.68],horizon:[.56,.72,.86],sun:[1,.97,.9],power:2.5}],Uo=2600;class qv{group=new Me;sun=new Cg(16777215,3);hemi=new Tg(16777215,5588019,.6);sunDir=new z(0,1,0);night=0;thunder=!1;dome;domeMat;rain;rainPos;flash=0;flashTimer=8;fog;zen=new It;hor=new It;sunCol=new It;grey=new It;constructor(t){this.fog=new al(10466496,.0012),t.fog=this.fog,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const e=this.sun.shadow.camera;e.left=e.bottom=-90,e.right=e.top=90,e.near=10,e.far=520,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.6,this.group.add(this.sun,this.sun.target,this.hemi),this.domeMat=new Oe({side:Ye,depthWrite:!1,fog:!1,uniforms:{...zn,uMoonDir:{value:new z(0,-1,0)},uMoonFull:{value:1},uCloud:{value:.35},uTime:{value:0},uFlash:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`
        uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uHorizon; uniform vec3 uZenith; uniform vec3 uMoonDir;
        uniform float uNight; uniform float uMoonFull; uniform float uCloud; uniform float uTime; uniform float uFlash;
        varying vec3 vDir;
        ${pl}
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
        }`}),this.dome=new ne(new Wn(900,32,20),this.domeMat),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.group.add(this.dome),this.rainPos=new Float32Array(Uo*6);for(let i=0;i<Uo;i++)this.resetDrop(i,!0);const n=new _e;n.setAttribute("position",new $e(this.rainPos,3)),this.rain=new Mg(n,new qh({color:12571356,transparent:!0,opacity:.3,depthWrite:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.group.add(this.rain),t.add(this.group)}resetDrop(t,e){const n=(Math.random()-.5)*60,i=(Math.random()-.5)*60,o=e?Math.random()*30:30;this.rainPos.set([n,o,i,n+.25,o-.9,i+.1],t*6)}update(t,e,n,i,o,r,a){const l=(n-6)/12*Math.PI;this.sunDir.set(Math.cos(l)*.9,Math.sin(l)*.92,Math.sin(l)*.42+.18).normalize();const c=this.sunDir.y;let h=0;for(;h<Io.length-2&&c>Io[h+1].s;)h++;const u=Io[h],d=Io[h+1],f=St((c-u.s)/(d.s-u.s),0,1),g=(P,B,O)=>P.setRGB(Kt(B[0],O[0],f),Kt(B[1],O[1],f),Kt(B[2],O[2],f));g(this.zen,u.zenith,d.zenith),g(this.hor,u.horizon,d.horizon),g(this.sunCol,u.sun,d.sun);let x=Kt(u.power,d.power,f);this.night=1-Ge(-.22,.08,c);const p=St(.28+o.storm*.75+o.rain*.3+o.fog*.2,0,1),m=(this.hor.r+this.hor.g+this.hor.b)/3;this.grey.setRGB(m*.8,m*.84,m*.88);const A=St(o.storm*.85+o.fog*.45,0,.9);this.hor.lerp(this.grey,A),this.zen.lerp(this.grey.multiplyScalar(.7),A*.85),x*=1-A*.7,this.thunder=!1,this.flash=Math.max(0,this.flash-t*5),o.storm>.55&&(this.flashTimer-=t,this.flashTimer<0&&(this.flashTimer=5+Math.random()*16,this.flash=1,this.thunder=!0));const T=l+Math.PI+(1-i)*1.1,w=this.domeMat.uniforms.uMoonDir.value.set(Math.cos(T)*.9,Math.sin(T)*.86,Math.sin(T)*.3+.36).normalize(),F=Ge(-.05,.2,w.y),I=(.1+.34*i)*F*this.night*(1-A*.6),y=this.night>.6,R=y?w:this.sunDir;this.sun.position.copy(r).addScaledVector(R,260),this.sun.target.position.copy(r),this.sun.color.copy(y?this.grey.setRGB(.55,.66,.9):this.sunCol),this.sun.intensity=y?I*2.2:x*(1-this.night)+this.flash*4,this.hemi.color.copy(this.zen).lerp(this.hor,.5),this.hemi.groundColor.setRGB(.2,.17,.13).multiplyScalar(.3+.7*(1-this.night)),this.hemi.intensity=Kt(.78,.5,this.night)+.25*this.night*i+this.flash*2,this.night>.5&&this.hemi.color.lerp(this.grey.setRGB(.1,.14,.24),.75),zn.uSunDir.value.copy(y?w:this.sunDir),zn.uSunColor.value.copy(y?this.grey.setRGB(.5,.6,.8).multiplyScalar(I*2.4):this.sunCol).multiplyScalar(y?1:Math.min(1,x/2.2+.05)),zn.uHorizon.value.copy(this.hor),zn.uZenith.value.copy(this.zen),zn.uNight.value=this.night;const b=.0011+o.fog*.006+o.rain*.0022+o.storm*.0012;this.fog.density=Kt(this.fog.density,b,1-Math.exp(-t*.6)),this.fog.color.copy(this.hor).lerp(this.zen,.25),zn.uFogColor.value.copy(this.fog.color),zn.uFogDensity.value=this.fog.density;const _=this.domeMat.uniforms;if(_.uMoonFull.value=i,_.uCloud.value=Kt(_.uCloud.value,p,1-Math.exp(-t*.4)),_.uTime.value=e*(1+o.wind*3),_.uFlash.value=this.flash,this.dome.position.copy(r),a.toneMappingExposure=Kt(1,.82,this.night),this.rain.visible=o.rain>.08,this.rain.visible){this.rain.material.opacity=.12+o.rain*.3;const P=(26+o.wind*14)*t,B=o.wind*9*t,O=this.rainPos,S=Math.floor(Uo*St(o.rain*1.3,.1,1));for(let N=0;N<Uo;N++){const v=N*6;if(N>=S){O[v+1]=O[v+4]=-999;continue}O[v]+=B,O[v+3]+=B,O[v+1]-=P,O[v+4]-=P,(O[v+4]<-4||O[v]>30)&&this.resetDrop(N,!1)}this.rain.position.set(r.x,r.y-4,r.z),this.rain.geometry.attributes.position.needsUpdate=!0}}}const On=150;function Xr(s,t,e,n){const i=[],o=[];for(let a=0;a<s;a++){const l=a/s*Math.PI+a*.7,c=Math.cos(l),h=Math.sin(l),u=e*(.7+.3*(a*37%5)/5),d=t*(.7+.3*(a*53%7)/7),f=c*.06*a,g=h*.06*a,x=f+h*n*d,p=g+c*n*d;i.push(f-c*u,0,g+h*u,f+c*u,0,g-h*u,x,d,p),i.push(f+c*u,0,g-h*u,f-c*u,0,g+h*u,x,d,p);for(let m=0;m<6;m++)o.push(h*.2,.96,c*.2)}const r=new _e;return r.setAttribute("position",new $t(i,3)),r.setAttribute("normal",new $t(o,3)),r}function qr(s,t,e=!1){const n=new hi({color:s,roughness:.85});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,cs,Fs),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uWind; uniform float uSea;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 ip = instanceMatrix[3].xyz;
        float bend = transformed.y * transformed.y;
        float gust = sin(uTime * 1.6 + ip.x * 0.31 + ip.z * 0.23) + 0.5 * sin(uTime * 3.4 + ip.x * 0.9);
        ${e?`float afloat = smoothstep(-0.1, 0.7, uSea - ip.y);
             transformed.xz += vec2(gust, cos(uTime * 1.1 + ip.z)) * bend * 0.22 * afloat;
             transformed.y *= mix(0.16, 1.0, afloat);
             transformed.xz *= mix(2.2, 1.0, afloat);`:`transformed.x += (gust * 0.5 + 0.6) * bend * ${t.toFixed(2)} * (0.25 + uWind);
             transformed.z += gust * bend * ${(t*.4).toFixed(2)} * (0.25 + uWind);`}`)},n.customProgramCacheKey=()=>`sway-${t}-${e}`,n}function An(s,t,e,n){const i=kn[e];return Math.abs(s-i[0])<i[2]+n&&Math.abs(t-i[1])<i[3]+n}class ih{group=new Me;chunks=[];constructor(t,e,n){const i=h=>new It(h),o=new jo(1,1),r=new ll(1,0);r.scale(1,.62,.86);const a=new tn(.1,.24,3.2,6);a.translate(0,1.6,0),a.rotateZ(-.32);const l=new jo(1.5,1);l.scale(1.5,.62,1.1),l.translate(1.5,3,0);const c=[{geo:Xr(9,.42,.06,.5),mat:qr(16777215,.5),density:.2*n,scale:[.7,1.5],tint:[i(7307066),i(10855258)],shadows:!1,range:210,accept:(h,u,d,f,g)=>d>3.15&&f<.5&&!An(h,u,0,-6)&&!An(h,u,2,-4)&&g.next()<.5+.5*Math.min(1,(d-3)/3)},{geo:Xr(7,1.9,.035,.22),mat:qr(16777215,.34),density:.05*n,scale:[.8,1.5],tint:[i(10721882),i(13219960)],shadows:!1,range:260,accept:(h,u,d,f)=>f<.3&&(d>.2&&d<2.7&&h<-520&&u<60||d>2.2&&d<3.1&&!An(h,u,1,4))},{geo:Xr(6,1.7,.09,.3),mat:qr(16777215,0,!0),density:.07*n,scale:[.8,1.6],tint:[i(6258752),i(9411146)],shadows:!1,range:240,accept:(h,u,d)=>d<-1.1&&d>-2.9&&Math.hypot(h-xe.kelpField.x,(u-xe.kelpField.z)*1.6)<150||d<-3.4&&d>-4.4&&An(h,u,4,10)},{geo:o,mat:new hi({color:16777215,roughness:1}),density:.006*n,scale:[.5,1.3],tint:[i(9071232),i(10126422)],shadows:!0,range:320,sink:.45,accept:(h,u,d,f)=>d>11&&f<.55},{geo:r,mat:new hi({color:16777215,roughness:.95,flatShading:!0}),density:.0016,scale:[.4,2.2],tint:[i(9210242),i(11841186)],shadows:!0,range:420,sink:.3,accept:(h,u,d,f,g)=>!An(h,u,0,0)&&!An(h,u,1,0)&&!An(h,u,3,4)&&(f>.3||d<1&&d>-5&&g.chance(.25)||d>16&&g.chance(.3))}];for(const h of c)this.scatter(h,t,e);this.trees(t,a,l)}scatter(t,e,n){const o=new Qt,r=new Kn,a=new z(0,1,0),l=new It;for(let c=-810;c<810;c+=On)for(let h=-810;h<810;h+=On){const u=new Ve(Math.floor((c+2e3)*7919+(h+2e3)*104729+t.density*1e6)),d=Math.floor(t.density*On*On),f=[],g=[];for(let p=0;p<d;p++){const m=c+u.next()*On,A=h+u.next()*On,T=e.at(m,A);if(!t.accept(m,A,T,e.slope(m,A),u)||n.ground(m,A,T+12).onDeck)continue;const w=u.range(t.scale[0],t.scale[1]);r.setFromAxisAngle(a,u.next()*6.283),f.push(o.compose(new z(m,T-(t.sink??0)*w,A),r,new z(w,w*u.range(.8,1.2),w)).clone()),l.copy(t.tint[0]).lerp(t.tint[1],u.next()),g.push(l.r,l.g,l.b)}if(!f.length)continue;const x=new Xo(t.geo,t.mat,f.length);f.forEach((p,m)=>x.setMatrixAt(m,p)),x.instanceColor=new Oa(new Float32Array(g),3),x.castShadow=t.shadows,x.receiveShadow=!0,x.computeBoundingSphere(),this.group.add(x),this.chunks.push({mesh:x,cx:c+On/2,cz:h+On/2,range:t.range})}}trees(t,e,n){const i=new Ve(3131),o=[],r=new Qt,a=new Kn;let l=0;for(;o.length<70&&l++<4e3;){const h=i.range(-760,660),u=i.range(-760,10),d=t.at(h,u);if(d<5||t.slope(h,u)>.4||An(h,u,0,4)||An(h,u,6,-20)||An(h,u,5,10))continue;const f=i.range(.8,1.7);a.setFromAxisAngle(new z(0,1,0),i.range(-.4,.4)),o.push(r.compose(new z(h,d-.2,u),a,new z(f,f,f)).clone())}const c=[[e,new hi({color:5917244,roughness:1})],[n,new hi({color:5663548,roughness:1,flatShading:!0})]];for(const[h,u]of c){const d=new Xo(h,u,o.length);o.forEach((f,g)=>d.setMatrixAt(g,f)),d.castShadow=!0,d.receiveShadow=!0,d.frustumCulled=!1,this.group.add(d)}}update(t){for(const e of this.chunks)e.mesh.visible=Math.hypot(e.cx-t.x,e.cz-t.z)<e.range+On*.7}}const Yv=.55;class jv{field;col;mats;built;sky;water;terrain;veg;dyn;scene;wetLine=0;lastT=-1;time=0;constructor(t,e,n,i){this.scene=t,i(.1,"Sounding the flats"),this.field=new Hv,this.col=new Uv(this.field),this.mats=new Vv,i(.3,"Raising the Low Rows"),this.built=Av(this.mats,this.col,this.field,e),t.add(this.built.group),i(.55,"Letting the sea in"),this.terrain=Wv(this.field),this.water=Xv(this.field),t.add(this.terrain,this.water),this.sky=new qv(t),i(.7,"Sowing reed and kelp"),this.veg=new ih(this.field,this.col,n),t.add(this.veg.group),this.dyn=new Fv(this.built,this.mats,this.field),t.add(this.dyn.group)}setVegetation(t){this.scene.remove(this.veg.group),this.veg.group.traverse(e=>{e instanceof Xo&&e.dispose()}),this.veg=new ih(this.field,this.col,t),this.scene.add(this.veg.group)}setShadows(t,e){this.sky.sun.castShadow=t,this.sky.sun.shadow.mapSize.x!==e&&(this.sky.sun.shadow.mapSize.set(e,e),this.sky.sun.shadow.map?.dispose(),this.sky.sun.shadow.map=null)}settle(t){this.wetLine=t.level(),this.lastT=t.s.t}get night(){return this.sky.night}update(t,e,n,i){this.time+=t;const o=e.s,r=e.level();this.lastT<0&&this.settle(e);const a=Math.max(0,o.t-this.lastT);this.lastT=o.t,this.wetLine=Math.max(r,this.wetLine-Yv*a*(1-.7*o.weather.rain)),cs.uSea.value=r,cs.uWet.value=this.wetLine+o.weather.rain*60*(o.weather.rain>.5?1:0),cs.uTime.value=this.time,Fs.uWind.value=o.weather.wind,Fs.uFlow.value=Math.max(-1,Math.min(1,di(o.t,e.mods)/2)),Fs.uRain.value=o.weather.rain,this.water.position.y=r,this.sky.update(t,this.time,e.hod,Ii(o.t),o.weather,n,i),this.mats.setNight(this.sky.night),this.veg.update(n),this.dyn.update(t,this.time,o.t,r,o.weather.wind,this.sky.night)}}class Kv{group=new Me;nodes=[];left=10;wasCovered=!0;constructor(t){const e=new Ve(2024),n=t.mats.map,i=(a,l,c,h,u)=>{const d=t.field.at(a,l),f=new Me;if(c==="salt")for(let g=0;g<4;g++){const x=new ne(new Ks(e.range(.25,.45),e.range(.25,.5),7),n.salt);x.position.set(e.range(-.6,.6),.36,e.range(-.6,.6)),f.add(x)}else if(c==="kelp")for(let g=0;g<5;g++){const x=new ne(new Wn(e.range(.25,.4),6,4),n.kelp);x.scale.y=.35,x.position.set(e.range(-.7,.7),.08,e.range(-.7,.7)),f.add(x)}else for(let g=0;g<3;g++){const x=new ne(new cl(e.range(.12,.22)),n.lamp);x.position.set(e.range(-.4,.4),.1,e.range(-.4,.4)),x.rotation.set(e.next()*3,e.next()*3,0),f.add(x)}f.position.set(a,d,l),f.traverse(g=>g.castShadow=!0),this.group.add(f),this.nodes.push({x:a,y:d,z:l,good:c,left:h,max:h,mesh:f,free:u})};for(let a=0;a<10;a++)i(-356-a%2*14+e.range(-2,2),142+Math.floor(a/2)*22+e.range(-3,3),"salt",3,!1);let o=0,r=0;for(;o<10&&r++<400;){const a=xe.kelpField.x+e.range(-110,110),l=xe.kelpField.z+e.range(-50,60),c=t.field.at(a,l);c>-1.3||c<-2.5||(i(a,l,"kelp",3,!1),o++)}for(let a=0;a<6;a++)i(xe.drowned.x+e.range(-55,55),xe.drowned.z+e.range(-40,40),"glass",1,!0)}update(t,e){for(const i of this.nodes)t>i.y+.5&&(i.left=i.max),i.mesh.visible=i.left>0;const n=t>$a+.4;n&&!this.wasCovered&&(this.left=e>=20?16:10),this.wasCovered=n}near(t,e,n=2.4){let i=null,o=n;for(const r of this.nodes){if(r.left<=0||e>r.y+.25)continue;const a=Math.hypot(r.x-t.x,r.z-t.z);a<o&&(o=a,i=r)}return i}}class Zv{down=new Set;fresh=new Set;mx=0;my=0;locked=!1;enabled=!0;canvas;onLockChange=()=>{};constructor(t){this.canvas=t,window.addEventListener("keydown",e=>{e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||(this.down.has(e.code)||this.fresh.add(e.code),this.down.add(e.code),e.code==="Space"&&this.locked&&e.preventDefault())}),window.addEventListener("keyup",e=>this.down.delete(e.code)),window.addEventListener("blur",()=>this.down.clear()),document.addEventListener("mousemove",e=>{this.locked&&(this.mx+=e.movementX,this.my+=e.movementY)}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas,this.locked||this.down.clear(),this.onLockChange(this.locked)})}lock(){this.locked||this.canvas.requestPointerLock()?.catch?.(()=>{})}unlock(){this.locked&&document.exitPointerLock()}held(t){return this.enabled&&this.down.has(t)}pressed(t){return this.enabled&&this.fresh.has(t)}axis(t,e){return(this.held(e)?1:0)-(this.held(t)?1:0)}look(){const t={x:this.enabled?this.mx:0,y:this.enabled?this.my:0};return this.mx=0,this.my=0,t}endFrame(){this.fresh.clear()}}const ru={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ys{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Jv=new ol(-1,1,1,-1,0,1);class Qv extends _e{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}}const tx=new Qv;class ml{constructor(t){this._mesh=new ne(tx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class au extends ys{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Oe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gs.clone(t.uniforms),this.material=new Oe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ml(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class sh extends ys{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class ex extends ys{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class nx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ut);this._width=n.width,this._height=n.height,e=new Tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new au(ru),this.copyPass.material.blending=$n,this.clock=new kg}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sh!==void 0&&(r instanceof sh?n=!0:r instanceof ex&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ix={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class sx extends ys{constructor(){super();const t=ix;this.uniforms=Gs.clone(t.uniforms),this.material=new Sg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ml(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ph?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ox extends ys{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const rx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class gs extends ys{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Ut(t.x,t.y):new Ut(256,256),this.clearColor=new It(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Tn(o,r,{type:Xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Tn(o,r,{type:Xn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Tn(o,r,{type:Xn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}const a=rx;this.highPassUniforms=Gs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ut(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ru;this.copyUniforms=Gs.clone(h.uniforms),this.blendMaterial=new Oe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Bs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new It,this.oldClearAlpha=1,this.basic=new Hs,this.fsQuad=new ml(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new Ut(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=gs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=gs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Oe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ut(.5,.5)},direction:{value:new Ut(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Oe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}gs.BlurDirectionX=new Ut(1,0);gs.BlurDirectionY=new Ut(0,1);const ax={uniforms:{tDiffuse:{value:null},uVignette:{value:.42},uSaturation:{value:1.06},uUnder:{value:0},uFade:{value:0},uTime:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};class lx{composer;bloom;grade;renderer;scene;camera;enabled=!0;fade=0;constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n,this.composer=new nx(t),this.composer.addPass(new ox(e,n)),this.bloom=new gs(new Ut(1,1),.3,.7,.9),this.composer.addPass(this.bloom),this.grade=new au(ax),this.composer.addPass(this.grade),this.composer.addPass(new sx)}setSize(t,e,n){this.composer.setPixelRatio(n),this.composer.setSize(t,e)}render(t,e,n,i,o){if(!this.enabled){this.renderer.render(this.scene,this.camera);return}const r=this.grade.uniforms;r.uUnder.value+=((i?1:0)-r.uUnder.value)*Math.min(1,t*6),r.uFade.value=this.fade,r.uTime.value=e,r.uWarm.value=o,this.bloom.strength=.22+n*.5,this.bloom.threshold=.92-n*.3,this.composer.render(t)}}const cx=1200,Yr="tidewrit.save.",oh="tidewrit.settings",jr={low:{ratio:.85,post:!1,shadows:0,veg:.3},medium:{ratio:1.25,post:!0,shadows:1024,veg:.6},high:{ratio:1.75,post:!0,shadows:2048,veg:1}},hx={quality:"high",master:.8,music:.6,sfx:.8,sensitivity:1,invertY:!1,timeScale:1,fov:62,hints:!0};function ux(s,t,e){const n=(i,o)=>Math.abs(s-kn[i][0])<kn[i][2]+o&&Math.abs(t-kn[i][1])<kn[i][3]+o;return Math.abs(t-de.z)<8&&s>de.x0-4&&s<de.x1+4?"The Weir":n(0,10)?"Sluicegate":n(1,8)?"The Low Rows":n(2,8)?"The Rakers' Yard":n(3,6)?"The Salt Pans":n(4,10)?"The Drowned Quarter":n(6,10)?"Drycrown":Math.hypot(s-rn.hulk.x,t-rn.hulk.z)<40?"The Hulk":e<1.9?"The Flats":e>13?"The High Moor":"The Strand"}class dx{events=new Kh;settings;audio;mode="loading";sim;renderer;scene=new yg;camera=new ln(62,1,.25,2600);post;world;actors;gleaning;hero;follow=new qg;cinema=new bv;story;input;uiOpen=!1;inDialogue=!1;last=0;time=0;storyTimer=0;promptText=null;gleanHold=0;restCtx=null;warnedTide=!1;fadeTarget=0;musicOverride=0;dynScale=1;frameAcc=0;frameCount=0;simUnsubs=[];storyHost;endingPending=null;drowning=!1;constructor(t,e){this.audio=e,this.settings={...hx,...this.readJson(oh)},this.renderer=new _g({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=uh,this.renderer.toneMapping=Ka,this.renderer.outputColorSpace=Qe,this.input=new Zv(t),this.sim=new Ns(qa(20261130));const n=this;this.storyHost={get sim(){return n.sim},playerPos:()=>this.hero.pos,toast:(i,o)=>this.events.emit("toast",{text:i,tone:o}),openContext:i=>this.openContext(i),giveSkimmer:()=>this.giveSkimmer(!0),ending:(i,o)=>this.endingPending={title:i,text:o},sfx:i=>this.audio.sfx(i),music:i=>this.setMusic(i,90),save:()=>this.save(0)},this.story=new Gr(this.storyHost),e.setVolumes(this.settings.master,this.settings.music,this.settings.sfx),this.input.onLockChange=i=>{!i&&this.mode==="playing"&&!this.uiOpen&&!this.inDialogue&&this.pause(!0)},t.addEventListener("click",()=>{this.mode==="playing"&&!this.uiOpen&&this.input.lock()}),window.addEventListener("resize",()=>this.resize()),this.cinema.onShot=i=>this.events.emit("cinematic",{active:!!i,title:i?.title,caption:i?.caption})}async boot(){const t=()=>new Promise(i=>{requestAnimationFrame(()=>i()),window.setTimeout(i,120)}),e=(i,o)=>this.events.emit("loading",{progress:i,label:o});this.setMode("loading"),e(.03,"Reading the almanac"),await t(),await t();const n=jr[this.settings.quality];this.world=new jv(this.scene,i=>this.sim.plot(i)?.elev,n.veg,e),await t(),e(.82,"Waking the Low Rows"),this.actors=new zg(this.world),this.gleaning=new Kv(this.world),this.hero=new Xg(this.world.mats),this.hero.onStep=i=>this.audio.footstep(i),this.hero.onSplash=()=>this.audio.sfx("splash"),this.scene.add(this.actors.group,this.gleaning.group,this.hero.figure.root,this.hero.skimmer.root),this.post=new lx(this.renderer,this.scene,this.camera),this.applyQuality(!1),this.sim.advance(1.5),this.bindSim(!0),this.hero.figure.root.visible=!1,this.hero.skimmer.root.visible=!1,await t(),this.camera.position.set(-250,60,320),this.camera.lookAt(-80,0,0),this.world.update(.016,this.sim,new z(-80,3,0),this.renderer),this.renderer.compile(this.scene,this.camera),e(1,"Low water"),await t(),this.setMode("menu"),this.audio.music("menu"),this.last=performance.now(),requestAnimationFrame(i=>this.frame(i))}bindSim(t){for(const n of this.simUnsubs)n();const e=this.sim.events;this.simUnsubs=[e.on("tideTurn",({high:n,level:i})=>{this.warnedTide=!1,this.mode==="playing"&&(this.audio.bell(n?2:1,this.world.built.bell.x,this.world.built.bell.z),this.events.emit("toast",{text:`${n?"High":"Low"} water — ${i.toFixed(1)} m. The tide has turned.`,tone:"tide"}))}),e.on("day",()=>{(this.mode==="playing"||this.mode==="paused")&&this.save(0)}),e.on("flood",({plot:n})=>{n.owner==="player"&&this.mode==="playing"&&this.events.emit("toast",{text:`${n.name} is flooding.`,tone:"bad"})}),e.on("bankRun",({started:n})=>{this.mode==="playing"&&this.events.emit("toast",{text:n?"A run on the Sluice Bank has begun.":"The run on the Bank is over.",tone:n?"bad":"info"})}),e.on("paperDue",({paper:n,paid:i})=>{this.mode==="playing"&&(this.audio.sfx(i?"stamp":"deny"),this.events.emit("toast",{text:i?`Your note for ${n.amount.toFixed(0)} marks was presented and paid.`:"A note of yours was presented — and you could not pay it.",tone:i?"good":"bad"}))})],this.actors.bind(this.sim),this.world.settle(this.sim),this.events.emit("simReplaced",{fresh:t})}setMode(t){this.mode=t,this.events.emit("mode",{mode:t})}setSetting(t,e){this.settings[t]=e,localStorage.setItem(oh,JSON.stringify(this.settings)),(t==="master"||t==="music"||t==="sfx")&&this.audio.setVolumes(this.settings.master,this.settings.music,this.settings.sfx),t==="quality"&&this.applyQuality(!0),t==="fov"&&this.resize()}applyQuality(t){const e=jr[this.settings.quality];this.post.enabled=e.post,this.world.setShadows(e.shadows>0,e.shadows||1024),t&&this.world.setVegetation(e.veg),this.dynScale=1,this.resize()}resize(){const t=window.innerWidth,e=window.innerHeight,n=Math.min(window.devicePixelRatio,jr[this.settings.quality].ratio)*this.dynScale;this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.post?.setSize(t,e,n),this.camera.aspect=t/e,this.camera.fov=this.settings.fov,this.camera.updateProjectionMatrix()}adapt(t){if(this.frameAcc+=t,this.frameCount++,this.frameAcc<2)return;const e=this.frameCount/this.frameAcc;this.frameAcc=0,this.frameCount=0;const n=this.dynScale;e<34?this.dynScale=Math.max(.6,this.dynScale-.1):e>56&&(this.dynScale=Math.min(1,this.dynScale+.05)),n!==this.dynScale&&this.resize()}player(){const t=this.hero;return{x:t.pos.x,y:t.pos.y,z:t.pos.z,yaw:this.follow.yaw,ground:t.ground,swimming:t.swimming,onSkimmer:t.mounted,breath:t.breath,gleanLeft:this.gleaning.left,district:ux(t.pos.x,t.pos.z,t.ground)}}missions(){return this.story.missionViews()}pages(){return this.story.pageViews()}mapMarks(){const t=this.story.marks();return this.hero.hasSkimmer&&!this.hero.mounted&&t.push({x:this.hero.skimmer.pos.x,z:this.hero.skimmer.pos.z,label:"Your mudskate",kind:"skimmer"}),t}sites(){return Ko}heightAt(t,e){return this.world.field.at(t,e)}newGame(){if(this.mode==="loading")return;this.audio.unlock(),this.sim=new Ns(qa(Date.now()%9e5+1e3)),this.story=new Gr(this.storyHost),this.bindSim(!0),this.gleaning.left=10,this.endingPending=null;const t=xe.spawn;this.hero.mounted=!1,this.hero.hasSkimmer=!1,this.hero.skimmer.root.visible=!1,this.hero.figure.root.visible=!0,this.hero.teleport(t.x,t.z,this.world),this.hero.heading=-Math.PI/2,this.follow.snap(this.hero.pos,-1.9),this.setMode("cinematic"),this.audio.music("explore"),this.cinema.play(yv,()=>{this.setMode("playing"),this.input.lock(),this.events.emit("toast",{text:"Tab opens your ledger. E to use, F to board. Watch the tide gauge.",tone:"info"}),this.save(0)})}hasSave(){return this.slots().some(t=>t!==null)}continueGame(){const t=this.slots().filter(e=>e!==null).sort((e,n)=>n.savedAt-e.savedAt)[0];return t?this.load(t.slot):!1}slots(){return[0,1,2,3].map(t=>this.readJson(Yr+t)?.meta??null)}save(t){if(!this.hero||this.mode==="menu"||this.mode==="loading"||this.mode==="cinematic")return;const e=this.story.missionViews().find(o=>o.state==="active"&&o.main),n=this.hero,i={v:1,sim:this.sim.serialize(),story:this.story.state,player:{x:n.pos.x,y:n.pos.y,z:n.pos.z,yaw:this.follow.yaw},skimmer:{x:n.skimmer.pos.x,z:n.skimmer.pos.z,rot:n.skimmer.rot},glean:this.gleaning.left,meta:{slot:t,day:this.sim.day,clock:mi(this.sim.hod),netWorth:this.sim.playerNetWorth(),savedAt:Date.now(),chapter:this.story.state.ending?"After the Weir":e?.title??"Free tide"}};try{localStorage.setItem(Yr+t,JSON.stringify(i)),this.events.emit("saved",{slot:t})}catch{this.events.emit("toast",{text:"Could not write the save: browser storage is full or blocked.",tone:"bad"})}}load(t){const e=this.readJson(Yr+t);if(!e||e.v!==1||this.mode==="loading")return!1;this.audio.unlock();try{this.sim=new Ns(JSON.parse(e.sim))}catch{return!1}this.story=new Gr(this.storyHost,e.story),this.bindSim(!1),this.gleaning.left=e.glean,this.endingPending=null;const n=this.hero;return n.mounted=!1,n.figure.root.visible=!0,n.teleport(e.player.x,e.player.z,this.world,e.player.y),this.follow.snap(n.pos,e.player.yaw),n.hasSkimmer=this.story.flag("skimmer")>0,n.skimmer.root.visible=n.hasSkimmer,n.hasSkimmer&&n.skimmer.place(e.skimmer.x,e.skimmer.z,e.skimmer.rot,this.world,this.sim.level()),this.cinema.active=!1,this.events.emit("cinematic",{active:!1}),this.uiOpen=!1,this.inDialogue=!1,this.input.enabled=!0,this.setMode("playing"),this.audio.music("explore"),this.events.emit("missions",{changed:"load"}),!0}pause(t){t&&this.mode==="playing"?(this.setMode("paused"),this.input.unlock(),this.audio.suspend(!0)):!t&&(this.mode==="paused"||this.mode==="ending")&&(this.audio.suspend(!1),this.setMode("playing"),this.input.lock())}quitToMenu(){(this.mode==="paused"||this.mode==="playing"||this.mode==="ending")&&(this.setMode("paused"),this.save(0)),this.audio.suspend(!1),this.input.unlock(),this.hero.figure.root.visible=!1,this.hero.skimmer.root.visible=!1,this.events.emit("dialogue",{view:null}),this.events.emit("context",{panel:null}),this.uiOpen=!1,this.inDialogue=!1,this.setMode("menu"),this.audio.music("menu")}skipCinematic(){this.cinema.skip()}choose(t){const e=this.story.choose(t);this.audio.sfx("ui_click"),this.inDialogue=!!e,this.events.emit("dialogue",{view:e}),this.events.emit("missions",{changed:"dialogue"}),!e&&this.endingPending&&this.showEnding()}closeDialogue(){this.story.current=null,this.inDialogue=!1,this.events.emit("dialogue",{view:null})}showEnding(){const t=this.endingPending;this.endingPending=null,this.setMode("cinematic"),this.cinema.play(wv,()=>{this.setMode("ending"),this.input.unlock(),this.events.emit("ending",t)})}rest(t){const e=this.restCtx;if(!e)return{ok:!1,msg:"There is nowhere to lie down here."};const n=this.sim.s.player;if(n.cash<e.cost)return{ok:!1,msg:`A room is ${e.cost} marks.`};if(e.cost>0){n.cash-=e.cost;const r=this.sim.firm("tavern");(r?.alive?r:this.sim.s.markets.exchange).cash+=e.cost}const i=Math.round(St(t,1,12)*4);for(let r=0;r<i;r++)this.sim.advance(.25);this.actors.settle(this.sim),this.world.settle(this.sim),this.post.fade=1,this.fadeTarget=0,this.story.tick(),this.save(0);const o=this.sim.level();return{ok:!0,msg:`You wake at ${mi(this.sim.hod)} on day ${this.sim.day}. The sea stands at ${o.toFixed(1)} m and is ${di(this.sim.s.t,this.sim.mods)>0?"making":"falling"}.`}}report(t){this.audio.sfx(t.ok?"coin":"deny"),this.events.emit("toast",{text:t.msg,tone:t.ok?"good":"bad"})}setUiOpen(t){this.uiOpen=t,this.input.enabled=!t,t?this.input.unlock():(this.restCtx=null,this.inDialogue=!!this.story.current,this.mode==="playing"&&this.input.lock(),this.story.tick(),this.events.emit("missions",{changed:"ui"}))}openContext(t){this.audio.sfx("ui_open"),this.events.emit("context",{panel:t})}giveSkimmer(t){const e=this.hero;e.hasSkimmer=!0,e.skimmer.root.visible=!0,e.skimmer.place(xe.skimmer.x,xe.skimmer.z,2.4,this.world,this.sim.level()),t&&this.events.emit("toast",{text:"The mudskate is yours: on the strand below the Vask house. F to board.",tone:"good"})}setMusic(t,e){this.musicOverride=e,this.audio.music(t)}frame(t){requestAnimationFrame(c=>this.frame(c));const e=Math.min(.05,(t-this.last)/1e3);if(this.last=t,e<=0)return;this.time+=e;const n=this.sim,i=24/cx*this.settings.timeScale;let o=this.hero.pos,r=0;if(this.mode==="menu"){n.advance(e*i*5);const c=this.time*.02;this.camera.position.set(-90+Math.cos(c)*300,46+Math.sin(c*1.7)*14,60+Math.sin(c)*250),this.camera.lookAt(-70,2,0),o=new z(-90,3,20),this.actors.update(e,n,this.camera.position)}else this.mode==="cinematic"?(n.advance(e*i),r=this.cinema.update(e,this.camera),o=this.camera.position.clone().setY(3),this.actors.update(e,n,this.camera.position)):this.mode==="playing"&&(!this.uiOpen&&!this.inDialogue&&(n.advance(e*i),this.updatePlay(e)),this.adapt(e));this.mode!=="paused"&&this.mode!=="ending"&&(this.world.update(e,n,o,this.renderer),this.world.sky.thunder&&this.audio.sfx("thunder"),this.gleaning.update(n.level(),n.s.player.standing.combine),this.updateAudio(e)),this.post.fade+=(this.fadeTarget-this.post.fade)*Math.min(1,e*2.5);const a=this.post.fade;this.post.fade=Math.max(a,r);const l=this.world.sky.sunDir.y;this.post.render(e,this.time,this.world.night,this.camera.position.y<n.level()-.05,Ge(.35,.02,Math.abs(l-.12))),this.post.fade=a,this.input.endFrame()}updatePlay(t){const e=this.sim,n=e.level(),i=this.hero,o=St(di(e.s.t,e.mods)/2,-1,1);i.update(t,this.input,this.follow.yaw,this.world,n,o,e.s.weather.wind,this.time),this.follow.update(t,this.camera,this.input.look(),this.settings.sensitivity,this.settings.invertY,i,this.world,n),this.actors.update(t,e,i.pos),this.interactions(t,n),i.breath<=0&&!this.drowning&&this.drown(),!this.warnedTide&&!i.mounted&&o>.15&&i.ground<1.6&&i.ground-n<.8&&i.ground-n>-.4&&(this.warnedTide=!0,this.events.emit("toast",{text:"The water is making behind you. Get to high ground.",tone:"tide"})),this.storyTimer-=t,this.storyTimer<=0&&(this.storyTimer=.5,this.story.tick()&&this.events.emit("missions",{changed:"tick"})),this.musicOverride>0&&(this.musicOverride-=t,this.musicOverride<=0&&this.audio.music("explore"))}drown(){this.drowning=!0;const t=this.sim,e=t.s.player;this.fadeTarget=1,this.audio.sfx("breath"),window.setTimeout(()=>{let n=0;for(const o of Object.keys(e.inv))n+=e.inv[o],e.inv[o]=0;for(let o=0;o<12;o++)t.advance(.25);const i=this.world.built.doors.vask;this.hero.mounted=!1,this.hero.breath=.6,this.hero.teleport(i.x,i.z,this.world),this.actors.settle(t),this.world.settle(t),this.fadeTarget=0,this.drowning=!1,this.events.emit("toast",{text:`The drift fleet fished you out off the Quay${n>0?` — without your ${n} units of cargo`:""}. Three hours gone.`,tone:"bad"})},1400)}interactions(t,e){const n=this.hero,i=n.pos;let o=null,r="E",a=null,l=null;if(n.mounted)o=n.speed<3?"Step off the mudskate":null,r="F",this.input.pressed("KeyF")&&n.speed<3&&(n.mounted=!1,n.pos.x+=Math.cos(n.heading)*1.4,n.pos.z-=Math.sin(n.heading)*1.4,n.pos.y=Math.max(this.world.field.at(n.pos.x,n.pos.z),n.pos.y-.2),this.audio.sfx("creak"));else{let c=2.8;n.hasSkimmer&&n.skimmer.pos.distanceTo(i)<3.4&&(o="Board the mudskate",r="F",this.input.pressed("KeyF")&&(n.mounted=!0,this.audio.sfx("sail")));const h=this.actors.nearest(i,2.6);h&&(c=Math.hypot(h.pos.x-i.x,h.pos.z-i.z),o=`Talk to ${h.agent.met?h.agent.name:h.agent.role}`,r="E",a=()=>{this.audio.sfx("ui_open"),this.inDialogue=!0,this.events.emit("dialogue",{view:this.story.talk(h.agent.id)})});let u=null;for(const f of this.world.built.interact){const g=Math.hypot(f.pos.x-i.x,f.pos.z-i.z);g<c&&Math.abs(f.pos.y-1.2-i.y)<2.6&&(c=g,u=f)}if(u){const f=u;r="E",o={market:`Trade at ${f.label}`,bank:"The Bank window",deed:`Deed post — ${f.label}`,bed:f.label,notices:"Read the notices",console:f.label,bell:f.label,strongbox:f.label,page:f.label,lore:f.label}[f.kind],a=()=>this.usePoint(f)}const d=this.gleaning.near(i,e,Math.min(c,2.4));if(d&&!n.swimming){l=d;const f=d.free||this.gleaning.left>0;r="E",o=f?`Hold to ${d.good==="salt"?"rake salt":d.good==="kelp"?"cut kelp":"prise out old brineglass"}${d.free?"":` · ${this.gleaning.left} left this ebb`}`:"The Combine's custom: no more this ebb",a=null}}if(l&&this.input.held("KeyE")&&(l.free||this.gleaning.left>0)){if(this.gleanHold+=t,n.figure.animate(t,0,"work"),this.gleanHold>1.15){this.gleanHold=0;const c=iv(this.sim,l.good,1);c.ok?(l.left--,l.free||this.gleaning.left--,this.audio.sfx(l.good==="kelp"?"cut":l.good==="salt"?"rake":"pickup"),this.events.emit("toast",{text:`+1 ${pe[l.good].name.toLowerCase()} (${this.sim.invCount()}/${this.sim.s.player.cap})`,tone:"good"})):(this.audio.sfx("deny"),this.events.emit("toast",{text:c.msg,tone:"bad"}))}}else this.gleanHold=0;a&&this.input.pressed("KeyE")&&a(),o!==this.promptText&&(this.promptText=o,this.events.emit("prompt",{text:o,key:r}))}usePoint(t){switch(t.kind){case"market":this.openContext({kind:"market",market:t.ref});break;case"bank":this.openContext({kind:"bank"});break;case"deed":t.ref==="vask"&&this.story.readLien(),this.openContext({kind:"plot",plot:t.ref});break;case"notices":this.openContext({kind:"notices"});break;case"bed":{const e=t.ref==="vask";this.restCtx={where:e?"The Vask house":"The Slack Water",cost:e?0:Math.round(3*this.sim.s.priceLevel)},this.openContext({kind:"rest",...this.restCtx});break}default:{const e=this.story.interact(t.kind,t.ref);e&&(this.audio.sfx(t.kind==="console"?"lever":"paper"),this.inDialogue=!0,this.events.emit("dialogue",{view:e}),this.events.emit("missions",{changed:"interact"}))}}}updateAudio(t){const e=this.sim,n=e.s,i=this.hero,o=this.mode==="playing",r=o?i.pos:this.camera.position,a=e.level(),l=o?i.ground:2,c=o?Math.max(1-i.breath,n.bank.run?.45:0,this.story.flag("ally")&&!this.story.state.ending?.55:0):0,h=e.hod,u=o?St(this.actors.crowd(i.pos,16)/6,0,1)*(h>6&&h<22?1:.2):.15;this.audio.setListener(r.x,r.y,r.z,this.follow.yaw),this.audio.setEnv({sea:St(1-(l-a-.3)/9,.08,1),wind:n.weather.wind,rain:n.weather.rain,night:this.world.night,tideRate:St(di(n.t,e.mods)/2,-1,1),indoor:o&&i.indoor?1:0,crowd:u,underwater:this.camera.position.y<a-.05,tension:c,skim:o&&i.mounted?St(i.speed/15,0,1):0}),this.audio.update(t)}readJson(t){try{const e=localStorage.getItem(t);return e?JSON.parse(e):null}catch{return null}}}const $s="#221c16",ss="rgba(34,28,22,0.45)",Ya="rgba(34,28,22,0.16)",Os="#17694f",Xs="#9c3620",fx="rgba(31,125,98,0.20)";function gl(s,t,e=""){const n=document.createElement("canvas"),i=Math.min(2,window.devicePixelRatio||1);return n.width=Math.round(s*i),n.height=Math.round(t*i),n.style.width=s+"px",n.style.height=t+"px",n.className=e,n.getContext("2d")?.setTransform(i,0,0,i,0,0),n}function px(s,t=84,e=22,n=$s){const i=gl(t,e,"spark"),o=i.getContext("2d");if(!o||s.length<2)return i;const r=Math.min(...s),l=Math.max(...s)-r||1;o.strokeStyle=n,o.lineWidth=1.2,o.beginPath(),s.forEach((h,u)=>{const d=1+(t-2)*u/(s.length-1),f=e-2-(e-4)*(h-r)/l;u?o.lineTo(d,f):o.moveTo(d,f)}),o.stroke();const c=s[s.length-1];return o.fillStyle=c>=s[0]?Xs:Os,o.beginPath(),o.arc(t-1.5,e-2-(e-4)*(c-r)/l,1.8,0,7),o.fill(),i}function Si(s,t,e,n){const i=document.createElement("figure");i.className="chart";const o=document.createElement("figcaption"),r=n.fmt??(x=>x.toFixed(2));o.innerHTML="";const a=document.createElement("span");a.textContent=n.title;const l=document.createElement("span");l.className="num",l.textContent=s.length?r(s[s.length-1]):"—",o.append(a,l);const c=gl(t,e);i.append(o,c);const h=c.getContext("2d");if(!h)return i;h.strokeStyle=Ya,h.lineWidth=1;for(let x=0;x<=3;x++){const p=Math.round(4+(e-8)*x/3)+.5;h.beginPath(),h.moveTo(0,p),h.lineTo(t,p),h.stroke()}if(s.length<2)return h.fillStyle=ss,h.font='11px "DM Mono", monospace',h.fillText("first figures at midnight",6,e/2+4),i;let u=Math.min(...s),d=Math.max(...s);n.zero&&(u=Math.min(0,u)),d-u<1e-6&&(d+=.5,u-=.5);const f=x=>2+(t-4)*x/(s.length-1),g=x=>e-4-(e-8)*(x-u)/(d-u);return h.strokeStyle=n.color??$s,h.lineWidth=1.6,h.lineJoin="round",h.beginPath(),s.forEach((x,p)=>p?h.lineTo(f(p),g(x)):h.moveTo(f(p),g(x))),h.stroke(),h.fillStyle=ss,h.font='10px "DM Mono", monospace',h.fillText(r(d),3,12),h.fillText(r(u),3,e-5),i}function mx(s,t,e,n={}){const i=gl(t,e,"tide-chart"),o=i.getContext("2d");if(!o)return i;const r=n.hours??72,a=s.s.t,l=s.mods,c=-5.6,h=6,u=34,d=18,f=p=>u+(t-u-4)*(p-a)/r,g=p=>6+(e-d-10)*(h-p)/(h-c);o.font='10px "DM Mono", monospace',o.textBaseline="middle";for(let p=-4;p<=4;p+=2){o.strokeStyle=p===0?ss:Ya,o.lineWidth=1;const m=Math.round(g(p))+.5;o.beginPath(),o.moveTo(u,m),o.lineTo(t-4,m),o.stroke(),o.fillStyle=ss,o.fillText((p>0?"+":p<0?"−":" ")+Math.abs(p)+"m",2,m)}for(let p=Math.ceil(a/24)*24;p<a+r;p+=24){const m=Math.round(f(p))+.5;o.strokeStyle=Ya,o.setLineDash([2,3]),o.beginPath(),o.moveTo(m,4),o.lineTo(m,e-d),o.stroke(),o.setLineDash([]),o.fillStyle=ss,o.fillText("day "+(Math.floor(p/24)+1),m+4,e-8)}const x=[[fi,"causeway",ss],[3.6,"Low Rows sills",Xs]];n.ground!==void 0&&n.ground>c&&n.ground<h&&x.push([n.ground,"where you stand","#8a6c33"]);for(const[p,m,A]of x){const T=Math.round(g(p))+.5;o.strokeStyle=A,o.setLineDash([5,4]),o.beginPath(),o.moveTo(u,T),o.lineTo(t-4,T),o.stroke(),o.setLineDash([]),o.fillStyle=A,o.textAlign="right",o.fillText(m,t-6,T-7),o.textAlign="left"}o.beginPath(),o.moveTo(f(a),g(c));for(let p=0;p<=240;p++){const m=a+r*p/240;o.lineTo(f(m),g(je(m,l)))}o.lineTo(f(a+r),g(c)),o.closePath(),o.fillStyle=fx,o.fill(),o.beginPath();for(let p=0;p<=240;p++){const m=a+r*p/240,A=g(je(m,l));p?o.lineTo(f(m),A):o.moveTo(f(m),A)}o.strokeStyle=Os,o.lineWidth=1.8,o.stroke(),o.textAlign="center";for(const p of Js(a,l,14)){if(p.t>a+r-1)break;const m=f(p.t),A=g(p.level);o.fillStyle=$s,o.beginPath(),o.arc(m,A,2.4,0,7),o.fill(),o.fillText(mi(p.t),m,A+(p.high?-9:10))}return o.textAlign="left",o.fillStyle=Xs,o.beginPath(),o.arc(f(a)+1,g(je(a,l)),3.5,0,7),o.fill(),i}function M(s,t,...e){const n=document.createElement(s);if(t)for(const[i,o]of Object.entries(t))o==null||o===!1||(i==="class"?n.className=String(o):i==="text"?n.textContent=String(o):i==="style"?n.style.cssText=String(o):i.startsWith("on")&&typeof o=="function"?n.addEventListener(i.slice(2),o):i==="disabled"||i==="checked"||i==="value"||i==="selected"?n[i]=o:n.setAttribute(i,o===!0?"":String(o)));for(const i of e.flat())i==null||i===!1||n.append(i instanceof Node?i:String(i));return n}let lu=()=>{};function gx(s){lu=s}function Fe(s){try{lu(s)}catch{}}function Lt(s,t,e={}){return M("button",{class:"btn "+(e.cls??""),type:"button",title:e.title,disabled:e.disabled,text:s,onclick:()=>{e.quiet||Fe("ui_click"),t()},onmouseenter:()=>Fe("ui_hover")})}function bn(s){for(;s.firstChild;)s.removeChild(s.firstChild)}const Dt=s=>Number.isFinite(s)?Pg(s):"—",Ae=(s,t=0)=>Number.isFinite(s)?(s*100).toFixed(t)+"%":"—",Ue=s=>(s>=0?"+":"−")+Math.abs(s).toFixed(1)+" m",qs=mi;function an(s){return`day ${Math.floor(s/24)+1}, ${mi(s)}`}function Gn(s){if(!Number.isFinite(s))return"not soon";const t=Math.max(0,Math.round(s*60)),e=Math.floor(t/60),n=t%60;return e?`${e}h${String(n).padStart(2,"0")}`:`${n}m`}function Rt(s,t,e){return M("div",{class:"stat"+(e?" is-"+e:"")},M("span",{class:"stat-l",text:s}),M("span",{class:"stat-v num",text:t}))}function Ys(s,t={}){const e=Math.max(t.centred?-1:0,Math.min(1,Number.isFinite(s)?s:0)),n=M("i");return t.centred?(n.style.left=e>=0?"50%":`${50+e*50}%`,n.style.width=`${Math.abs(e)*50}%`):n.style.width=`${e*100}%`,M("span",{class:`meter ${t.centred?"meter-c":""} ${t.tone??(t.centred?e<0?"is-bad":"is-good":"")}`,title:t.title},n)}function be(s,...t){return M("section",{class:"sec"},M("h3",{class:"sec-t",text:s}),...t)}function Je(s,t,e={}){if(!t.length)return M("p",{class:"muted",text:e.empty??"Nothing to show."});const n=e.numericFrom??1;return M("table",{class:"tbl "+(e.cls??"")},M("thead",null,M("tr",null,s.map((i,o)=>M("th",{class:o>=n?"r":"",text:i})))),M("tbody",null,t.map(i=>M("tr",null,i.map((o,r)=>M("td",{class:r>=n?"r num":""},o))))))}function rh(){const s=document.activeElement;return s?s instanceof HTMLTextAreaElement?!0:s instanceof HTMLInputElement&&["text","number","search"].includes(s.type):!1}const vx=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,Ne=256,ah=40,lh=-20,ai=700,Ti=720,xx=new Set(["markethall","yardmarket","quaymarket","bank","hall","tavern","hulk","lighthouse","manor","saltworks","glassworks"]);function _x(s){const t=M("canvas",{class:"map-canvas",width:Ti,height:Ti}),e=M("div",{class:"map-tip"}),n=M("div",{class:"map-legend"}),i=M("div",{class:"map-wrap"},M("div",{class:"map-frame"},t,e),n);let o=null;const r=document.createElement("canvas");r.width=Ne,r.height=Ne;const a=p=>ah-ai+(p+.5)/Ne*ai*2,l=p=>lh-ai+(p+.5)/Ne*ai*2,c=p=>(p-ah+ai)/(ai*2)*Ti,h=p=>(p-lh+ai)/(ai*2)*Ti,u=()=>{const p=new Float32Array(Ne*Ne);for(let m=0;m<Ne;m++)for(let A=0;A<Ne;A++)p[m*Ne+A]=s.heightAt(a(A),l(m));return p},d=p=>{o||(o=u());const m=r.getContext("2d");if(!m)return;const A=m.createImageData(Ne,Ne),T=A.data,w=(F,I)=>o[Math.min(Ne-1,Math.max(0,I))*Ne+Math.min(Ne-1,Math.max(0,F))];for(let F=0;F<Ne;F++)for(let I=0;I<Ne;I++){const y=w(I,F),R=Math.max(-1,Math.min(1,(w(I-1,F)-w(I+1,F)+(w(I,F-1)-w(I,F+1)))*.09));let b=226,_=217,P=194;if(y>4.6){const S=Math.min(1,(y-4.6)/30);b=214-S*26,_=208-S*30,P=176-S*30}else y>-4.6&&(b=205,_=194,P=168,(I+F)%2===0&&(b-=10,_-=10,P-=10));const B=1+R*.22;if(b*=B,_*=B,P*=B,y>5&&Math.floor(y/5)!==Math.floor(w(I+1,F)/5)&&(b-=26,_-=26,P-=24),y<p){const S=Math.min(1,(p-y)/7),N=.5+S*.4;b=b*(1-N)+46*N,_=_*(1-N)+(128-S*40)*N,P=P*(1-N)+(122-S*30)*N}else y-p<.25&&(b-=40,_-=30,P-=26);const O=(F*Ne+I)*4;T[O]=b,T[O+1]=_,T[O+2]=P,T[O+3]=255}m.putImageData(A,0,0)},f=(p,m,A,T,w=!1)=>{p.font=`${w?600:400} ${w?13:11}px "Fraunces Variable", Georgia, serif`,p.lineWidth=3,p.strokeStyle="rgba(233,226,208,0.9)",p.strokeText(m,A,T),p.fillStyle="#221c16",p.fillText(m,A,T)};let g=[];const x=()=>{const p=t.getContext("2d");if(!p)return;const m=s.sim,A=m.level();d(A),p.imageSmoothingEnabled=!0,p.imageSmoothingQuality="high",p.drawImage(r,0,0,Ti,Ti),p.lineCap="round",p.lineJoin="round";for(const w of ul)p.beginPath(),w.forEach((F,I)=>{const y=Yn[F];y&&(I?p.lineTo(c(y.x),h(y.z)):p.moveTo(c(y.x),h(y.z)))}),p.strokeStyle="rgba(34,28,22,0.55)",p.lineWidth=1.4,p.setLineDash([]),p.stroke();for(const[w,F,I,y,R]of Zh)p.beginPath(),p.moveTo(c(w),h(F)),p.lineTo(c(I),h(y)),p.setLineDash([4,4]),p.strokeStyle=A>R-.1?"rgba(156,54,32,0.85)":"rgba(34,28,22,0.6)",p.lineWidth=1.6,p.stroke();p.setLineDash([]),p.strokeStyle="#221c16",p.lineWidth=4,p.beginPath(),p.moveTo(c(de.x0),h(de.z)),p.lineTo(c(de.x1),h(de.z)),p.stroke(),f(p,"The Weir",c((de.x0+de.x1)/2)-22,h(de.z)+16,!0),g=s.sites();for(const w of g){const F=c(w.x),I=h(w.z),y=xx.has(w.kind),R=m.plot(w.id);p.fillStyle=R?.owner==="player"?"#17694f":R?.wet?"#9c3620":"#221c16",y?(p.fillRect(F-4,I-4,8,8),p.strokeStyle="#e9e2d0",p.lineWidth=1,p.strokeRect(F-4,I-4,8,8),f(p,w.label,F+8,I+4,!0)):p.fillRect(F-2.5,I-2.5,5,5)}f(p,"The Low Rows",c(-190),h(-62)),f(p,"The Flats",c(-260),h(250)),f(p,"Drycrown",c(585),h(-60)),f(p,"Sluicegate",c(150),h(-232),!0);for(const w of s.mapMarks()){const F=c(w.x),I=h(w.z),y=w.kind==="mission"?"#9c3620":w.kind==="contract"?"#8a6c33":"#17694f";p.fillStyle=y,p.strokeStyle="#e9e2d0",p.lineWidth=1.5,p.beginPath(),w.kind==="mission"?(p.moveTo(F,I-8),p.lineTo(F+6,I),p.lineTo(F,I+8),p.lineTo(F-6,I),p.closePath()):p.arc(F,I,5,0,7),p.fill(),p.stroke(),f(p,w.label,F+9,I-6)}const T=s.player();p.save(),p.translate(c(T.x),h(T.z)),p.rotate(-T.yaw),p.fillStyle="#5fd0a8",p.strokeStyle="#14110f",p.lineWidth=1.5,p.beginPath(),p.moveTo(0,-10),p.lineTo(6.5,8),p.lineTo(0,4),p.lineTo(-6.5,8),p.closePath(),p.fill(),p.stroke(),p.restore(),n.textContent="",n.append(M("span",null,M("i",{class:"lg sea"}),`Sea today at ${Ue(A)}`),M("span",null,M("i",{class:"lg tidal"}),"Ground the tide takes"),M("span",null,M("i",{class:"lg mine"}),"Your deeds"),M("span",null,M("i",{class:"lg wet"}),"Flooded now"),M("span",null,M("i",{class:"lg mark"}),"The ledger points here"),M("span",{class:"muted",text:"North is up. Dashed roads drown."}))};return t.addEventListener("mousemove",p=>{const m=t.getBoundingClientRect(),A=Ti/m.width,T=(p.clientX-m.left)*A,w=(p.clientY-m.top)*A;let F=null,I=16;for(const R of g){const b=Math.hypot(c(R.x)-T,h(R.z)-w);b<I&&(I=b,F=R)}if(!F){e.classList.remove("on");return}const y=s.sim.plot(F.id);e.textContent=y?`${F.label} · sill ${Ue(y.elev)} · ${s.sim.ownerName(y.owner)}`:F.label,e.style.left=`${(p.clientX-m.left)/m.width*100}%`,e.style.top=`${(p.clientY-m.top)/m.height*100}%`,e.classList.add("on")}),t.addEventListener("mouseleave",()=>e.classList.remove("on")),{el:i,refresh:x}}const yx=[["ledger","Ledger","L"],["almanac","Almanac",""],["markets","Markets",""],["houses","Houses",""],["people","People",""],["map","Map","M"],["journal","Journal","J"],["satchel","Satchel",""]];function wx(s,t,e){const n=M("nav",{class:"book-tabs",role:"tablist"}),i=M("div",{class:"book-page"}),o=M("span",{class:"book-stamp num"}),r=M("div",{class:"sheet book-sheet",role:"dialog","aria-modal":"true"},M("header",{class:"sheet-head"},M("div",null,M("h2",{text:"The Book of Ione Vask"}),o),Lt("Close",()=>d(),{cls:"ghost",quiet:!0})),n,i),a=M("div",{class:"overlay book"},r);a.addEventListener("mousedown",y=>{y.target===a&&d()}),t.append(a);const l=_x(s);let c=!1,h="ledger",u=null;const d=()=>{c&&(c=!1,a.classList.remove("on"),Fe("ui_close"),e())},f=y=>{s.report(y),I()},g=()=>{const y=s.sim,R=y.s,b=R.player,_=y.playerAssets(),P=y.playerLiabilities(),B=_.reduce((v,C)=>v+C.value,0),O=P.reduce((v,C)=>v+C.value,0),S=(v,C,k,U)=>M("div",{class:"bs-side "+U},M("h3",{class:"sec-t",text:v}),M("table",{class:"tbl"},M("tbody",null,C.map(X=>M("tr",{class:X.value<.05?"dim":""},M("td",{text:X.label}),M("td",{class:"r num",text:Dt(X.value)}))),M("tr",{class:"total"},M("td",{text:"Total"}),M("td",{class:"r num",text:Dt(k)}))))),N=B-O;i.append(M("div",{class:"statrow"},Rt("Net worth",Dt(N),N<0?"bad":"good"),Rt("Your name passes at",y.paperRate().toFixed(2),y.paperRate()<.3?"bad":y.paperRate()>.7?"good":void 0),Rt("Dealers will take",Dt(y.paperLimit())+" more"),Rt("Bank would lend",Dt(y.creditLimit())),Rt("Standing",`Bank ${b.standing.bank.toFixed(0)} · Combine ${b.standing.combine.toFixed(0)} · Reeve ${b.standing.reeve.toFixed(0)} · Undertow ${b.standing.undertow.toFixed(0)}`)),M("div",{class:"bs"},S("What you have",_,B,"bs-a"),S("What you owe",P,O,"bs-l"),Si(R.stats.map(v=>v.netWorth),300,130,{title:"Net worth, by day",color:Os,fmt:Dt}))),b.lien>0&&i.append(M("div",{class:"banner "+(b.lienDue-R.t<48?"bad":"warn"),text:`Lien on the Vask house: ${Dt(b.lien)} marks in coin, due ${an(b.lienDue)} (${b.lienDue>R.t?Gn(b.lienDue-R.t)+" left":"past due"}). Pay it at the Bank.`})),i.append(be("Bank loans",Je(["Loan","Owed (scrip)","Rate /wk","Due"],b.loans.map(v=>[`No. ${v.id}`,Dt(v.principal),Ae(v.rate,1),M("span",{class:R.t>v.due?"is-bad":"",text:an(v.due)})]),{empty:"None."})),be("Notes in your name",Je(["Held by","Face","Due",""],b.paper.map(v=>[y.ownerName(v.holder),Dt(v.amount),M("span",{class:v.defaulted?"is-bad":"",text:v.defaulted?"dishonoured":an(v.due)}),Lt("Redeem",()=>f(iu(y,v.id)),{cls:"sm",disabled:b.cash<v.amount})]),{empty:"No paper of yours is out."})),be("Owed to you",Je(["By","Lent","To come back","Due"],b.npcLoans.map(v=>[R.agents[v.agent]?.name??"—",Dt(v.amount),Dt(v.owed),an(v.due)]),{empty:"Nobody owes you."})),be("Shares",Je(["House","You hold","Worth","Its profit /day","Your cut /day"],Object.entries(b.shares).map(([v,C])=>{const k=y.firm(v);return[k?.name??v,C+"%",Dt(k?C*y.sharePrice(k):0),k?Dt(k.profitAvg):"—",k?Dt(Math.max(0,k.profitAvg)*.5*C/100):"—"]}),{empty:"You hold no shares. See Houses."})),be("Deeds",Je(["Property","Sill","Value","Rent /day","Condition","Cover"],R.plots.filter(v=>v.owner==="player").map(v=>[M("span",{class:v.wet?"is-bad":"",text:v.name+(v.wet?" — flooded":"")}),Ue(v.elev),Dt(y.plotValue(v)),v.rent.toFixed(1),Ae(v.condition,0),v.insured?`${y.premium(v).toFixed(1)}/d`:"—"]),{empty:"You hold no deeds."})))},x=()=>{const y=s.sim,R=y.s,b=y.mods,_=R.weather,P=Ii(R.t),B=s.player(),O=Math.max(520,Math.min(980,i.clientWidth-8)),S=Zo(R.t,b,24),N=R.plots.filter(k=>k.elev<S).sort((k,U)=>k.elev-U.elev),v=[];let C=je(R.t,b)<fi-.1?R.t:null;for(let k=R.t;k<=R.t+48;k+=.1){const U=je(k,b)<fi-.1;U&&C===null&&(C=k),!U&&C!==null&&(v.push(`${C<=R.t+.05?"now":an(C)} → ${qs(k)}`),C=null)}C!==null&&v.push(`${an(C)} → beyond`),i.append(M("div",{class:"statrow"},Rt("Sea now",Ue(y.level())),Rt("Long moon",`${P>.8?"Springs":P<.2?"Neaps":Ii(R.t+6)>P?"Making":"Taking off"} · ${Ae(P,0)}`),Rt("Weather",_.storm>.3?"Storm":_.rain>.3?"Rain":_.fog>.5?"Sea mist":"Fair",_.storm>.3?"bad":void 0),Rt("Surge on the tide",Ue(b.surge),b.surge>.3?"bad":void 0),Rt("Wind",Ae(_.wind,0)),Rt("Weir gates",(b.weirGain>=1?"as the Bank sets them":"opened")+` · ×${b.weirGain.toFixed(2)}`)),be("The coming three days",mx(y,O,250,{hours:72,ground:B.ground})),M("div",{class:"cols"},be("High and low water",Je(["","When","Height"],Js(R.t,b,8).map(k=>[k.high?"High water":"Low water",`${an(k.t)} (${Gn(k.t-R.t)})`,Ue(k.level)]))),M("div",null,be("Causeway to the Yard",v.length?M("ul",{class:"plain num"},v.slice(0,5).map(k=>M("li",{text:k}))):M("p",{class:"is-bad",text:"Under water for the next two days."})),be(`Over the sill at the next peak (${Ue(S)})`,N.length?M("ul",{class:"plain"},N.map(k=>M("li",{class:k.owner==="player"?"is-bad":""},k.name,M("span",{class:"num muted",text:` · sill ${Ue(k.elev)} · by ${(S-k.elev).toFixed(1)} m`})))):M("p",{class:"muted",text:"Nothing. Every sill stays dry through the next day."})))),M("p",{class:"muted fine",text:"The forecast assumes the present weather holds. A falling storm-glass adds its surge to every figure here."}))},p=()=>{const y=s.sim,R=y.s,b=Object.keys(R.markets),_=Ce.map(O=>{const S=b.map(U=>y.trades(U,O)?y.price(U,O):NaN),N=S.filter(U=>Number.isFinite(U)),v=Math.min(...N),C=Math.max(...N),k=S.map(U=>Number.isFinite(U)?M("span",{class:N.length>1&&C>v*1.05?U===v?"is-good tag":U===C?"is-bad tag":"":"",text:U.toFixed(1)}):M("span",{class:"muted",text:"·"}));return[M("span",{title:pe[O].blurb},M("strong",{text:pe[O].name})),...k,N.length>1?Ae(C/v-1,0):"—",String(R.player.inv[O])]}),P=R.stats,B=y.unemployed().length/Math.max(1,R.agents.length);i.append(M("div",{class:"statrow"},Rt("Cost of living",y.cpi().toFixed(2)+"×",y.cpi()>1.5?"bad":void 0),Rt("Money on the Shelf",Dt(y.moneySupply())),Rt("Tithe",Ae(R.gov.tithe,1)),Rt("Reeve's chest",Dt(R.gov.cash),R.gov.cash<60?"bad":void 0),Rt("Out of work",Ae(B,0),B>.15?"bad":void 0),Rt("Causeway",y.causewayOpen()?"open":"under water",y.causewayOpen()?"good":"bad")),be("Mid prices, all four boards",Je(["Good",...b.map(O=>R.markets[O].name),"Gap","You hold"],_,{cls:"matrix"}),M("p",{class:"muted fine",text:"Green is the cheapest board, red the dearest. The Hulk pays no tithe and asks no questions."})),be("The Shelf, day by day",M("div",{class:"charts"},Si(P.map(O=>O.cpi),230,110,{title:"Cost of living",color:$s}),Si(P.map(O=>O.scripRate),230,110,{title:"Scrip rate",color:Os}),Si(P.map(O=>O.unemployment*100),230,110,{title:"Out of work %",color:Xs,fmt:O=>O.toFixed(0),zero:!0}),Si(P.map(O=>O.gini),230,110,{title:"Inequality (Gini)",color:$s}),Si(P.map(O=>O.rate*100),230,110,{title:"Bank rate % /wk",color:Xs,fmt:O=>O.toFixed(1)}),Si(P.map(O=>O.paperRate),230,110,{title:"Your name",color:Os}))))},m=y=>{const R=s.sim,b=R.s.player,_=b.shares[y.id]??0,P=R.sharePrice(y),B=Math.max(y.shares.public??0,y.shares.bank??0),O=R.tideFactor(y),S=Object.entries(y.shares).filter(([,k])=>k>0).sort((k,U)=>U[1]-k[1]),N=y.out?pe[y.out].name:y.id==="carriers"?"carriage between boards":y.id==="tavern"?"drink and talk":y.id==="bank"?"credit":y.id==="reeve"?"order, of a kind":"what the tithe misses",v=M("article",{class:"house"+(y.alive?"":" dead")},M("header",null,M("h4",{text:y.name}),y.alive?_>50?M("span",{class:"tag is-good",text:"yours"}):null:M("span",{class:"tag is-bad",text:"bankrupt"})),M("p",{class:"muted",text:y.blurb}),M("div",{class:"statrow tight"},Rt("Makes",N),Rt("Hands",`${y.workers.length}/${y.maxWorkers}`),Rt("Wage",y.wage.toFixed(1)+["  lean","","  generous"][y.wagePolicy]),Rt("Profit /day",Dt(y.profitAvg),y.profitAvg<0?"bad":"good"),Rt("Coin",Dt(y.cash)),Rt("Owes the Bank",Dt(y.loan),y.loan>300?"bad":void 0),y.tide!=="none"?Rt(y.tide==="ebb"?"Works at ebb":"Works on the flood",Ae(O,0),O<.1?"bad":O>.8?"good":void 0):null),S.length?M("div",{class:"owners"},S.map(([k,U])=>M("span",{class:"own"+(k==="player"?" me":""),style:`flex:${U}`,title:`${R.ownerName(k)} — ${U}%`},M("em",{text:`${R.ownerName(k)} ${U}%`})))):null),C=M("div",{class:"line wrap"});return y.alive?S.length&&(C.append(M("span",{class:"num muted",text:`1% = ${P.toFixed(1)}`}),Lt("Buy 5%",()=>f(Xc(R,y.id,5)),{cls:"sm",disabled:B<5||b.cash<P*5*1.04}),Lt("Buy 1%",()=>f(Xc(R,y.id,1)),{cls:"sm",disabled:B<1||b.cash<P*1.04}),Lt("Sell 5%",()=>f(qc(R,y.id,5)),{cls:"sm alt",disabled:_<5}),Lt("Sell 1%",()=>f(qc(R,y.id,1)),{cls:"sm alt",disabled:_<1})),_>50&&C.append(M("span",{class:"seg"},["Lean","Fair","Generous"].map((k,U)=>M("button",{type:"button",class:"seg-b"+(y.wagePolicy===U?" on":""),text:k,onclick:()=>{Fe("ui_tab"),y.wagePolicy!==U&&f(lv(R,y.id,U))}}))))):C.append(Lt(`Reopen it · ${Dt(240*R.s.priceLevel)} marks`,()=>f(cv(R,y.id)),{cls:"primary",disabled:y.id==="bank"||y.id==="reeve"})),v.append(C),v},A=()=>{i.append(M("p",{class:"muted",text:"Every house on the Shelf keeps books. Half of a day's profit is paid out to its owners; a majority sets the wage."}),M("div",{class:"houses"},s.sim.s.firms.map(m)))},T=()=>{const y=s.sim,R=y.s,b=R.agents.filter(_=>_.met).sort((_,P)=>P.opinion-_.opinion);if(!b.length){i.append(M("p",{class:"muted",text:"You have met nobody yet. Walk the boardwalks; people here talk to those who stop."}));return}i.append(M("p",{class:"muted",text:`${b.length} of ${R.agents.length} people on the Shelf know your face. What one thinks of you leaks, slowly, to friends and kin.`}),M("div",{class:"people"},b.map(_=>{const P=y.firm(_.firm),B=R.player.npcLoans.find(O=>O.agent===_.id);return M("article",{class:"person"},M("header",null,M("h4",{text:_.name}),_.oldNote?M("span",{class:"tag is-bad",title:"Still holds one of your mother's dead notes",text:`Vask note ${_.oldNote}`}):null,B?M("span",{class:"tag",text:`owes you ${Dt(B.owed)}`}):null),M("p",{class:"muted",text:`${_.role} · ${P?P.name:"out of work"} · ${_.trait} · wants ${_.goal}`}),M("div",{class:"pmeters"},M("span",{class:"cap",text:"Thinks of you"}),Ys(_.opinion/100,{centred:!0}),M("span",{class:"num",text:_.opinion.toFixed(0)}),M("span",{class:"cap",text:"Getting by"}),Ys(_.wellbeing,{tone:_.wellbeing<.5?"is-bad":"is-good"}),M("span",{class:"num",text:Ae(_.wellbeing,0)})),_.mem.length?M("ul",{class:"mem"},[..._.mem].reverse().slice(0,4).map(O=>M("li",{class:O.v<0?"is-bad":"is-good"},M("span",{class:"num",text:`d${Math.floor(O.t/24)+1}`}),` remembers: ${O.kind}`))):M("p",{class:"muted fine",text:"Has nothing particular to remember you by."}))})))},w=()=>{const y=s.missions(),R=s.pages(),b={active:0,done:1,failed:2},_=R.filter(B=>B.found);u&&!_.some(B=>B.id===u)&&(u=null);const P=_.find(B=>B.id===u)??_[_.length-1];i.append(M("div",{class:"cols"},be("What is in hand",y.length?M("div",{class:"missions"},[...y].sort((B,O)=>b[B.state]-b[O.state]||Number(O.main)-Number(B.main)).map(B=>M("article",{class:`ms ms-${B.state}`+(B.main?" ms-main":"")},M("header",null,M("h4",{text:B.title}),M("span",{class:"tag "+(B.state==="failed"?"is-bad":B.state==="done"?"is-good":""),text:B.state==="active"?B.main?"the ledger":"a favour":B.state})),M("p",{text:B.summary}),M("ul",{class:"objs"},B.objectives.map(O=>M("li",{class:O.done?"done":""},M("i"),O.text)))))):M("p",{class:"muted",text:"Nothing written here yet."})),be(`Pages of the Vask ledger · ${_.length} of ${R.length}`,_.length?M("div",{class:"pagelist"},_.map(B=>M("button",{type:"button",class:"pg"+(P?.id===B.id?" on":""),text:B.title,onclick:()=>{Fe("page"),u=B.id,I()}}))):null,P?M("article",{class:"leaf"},M("h4",{text:P.title}),M("p",{class:"muted fine",text:P.where}),...P.text.split(/\n+/).map(B=>M("p",{text:B}))):M("p",{class:"muted",text:"Your mother's ledger came to you with pages cut out. They are somewhere on the Shelf — some of them only when the sea allows."}))))},F=()=>{const y=s.sim,R=y.s.player,b=s.player();let _=0;const P=Ce.filter(O=>R.inv[O]>0).map(O=>{const S=R.inv[O]*y.bid("exchange",O);return _+=S,[M("span",null,M("strong",{text:pe[O].name}),M("span",{class:"muted",text:" — "+pe[O].blurb})),String(R.inv[O]),y.bid("exchange",O).toFixed(1),Dt(S)]});i.append(M("div",{class:"statrow"},Rt("Carrying",`${y.invCount()} / ${R.cap}`,y.invCount()>=R.cap?"warn":void 0),Rt("Worth at the Exchange",Dt(_)),Rt("Coin",Dt(R.cash)),Rt("Scrip",Dt(R.scrip)),Rt("Gleaning left this ebb",String(b.gleanLeft)),Rt("Raked and cut, all told",String(R.harvested))),be("In the satchel",Je(["Good","Count","Exchange pays","Worth"],P,{empty:"Empty. The flats are free to anyone who can read a tide table."})));const B=Object.entries(R.store);B.length&&i.append(be("In your lofts",Je(["Loft","Holding","Sill","State"],B.map(([O,S])=>{const N=y.plot(O),v=Ce.filter(C=>S[C]>0).map(C=>`${S[C]} ${pe[C].name.toLowerCase()}`).join(", ")||"empty";return[N?.name??O,v,N?Ue(N.elev):"—",M("span",{class:N?.wet?"is-bad":"",text:N?.wet?"flooded — spoiling":"dry"})]}),{numericFrom:2})))},I=()=>{if(!c)return;const y=s.sim;o.textContent=`day ${y.day} · ${qs(y.s.t)} · sea ${Ue(y.level())}`,bn(n);for(const[b,_,P]of yx)n.append(M("button",{type:"button",role:"tab",class:"book-tab"+(h===b?" on":""),"aria-selected":String(h===b),onclick:()=>{h!==b&&(h=b,Fe("ui_tab"),i.scrollTop=0,I())}},_,P?M("kbd",{class:"key",text:P}):null));const R=i.scrollTop;bn(i),i.dataset.tab=h;try{h==="ledger"?g():h==="almanac"?x():h==="markets"?p():h==="houses"?A():h==="people"?T():h==="journal"?w():h==="satchel"?F():(i.append(l.el),l.refresh())}catch(b){i.append(M("p",{class:"is-bad",text:"This page of the book could not be read."})),console.error(b)}i.scrollTop=R};return s.events.on("simReplaced",()=>d()),s.events.on("missions",()=>{c&&h==="journal"&&I()}),{get open(){return c},toggle(y){if(c&&(!y||y===h)){d();return}y&&(h=y);const R=c;c=!0,a.classList.add("on"),i.scrollTop=0,I(),Fe(R?"ui_tab":"ui_open"),R||e()},close:d}}const bx={exchange:"Exch.",yard:"Yard",quay:"Quay",hulk:"Hulk"};function Mx(s,t,e){const n=M("h2"),i=M("p",{class:"ctx-sub muted"}),o=M("div",{class:"ctx-body"}),r=M("div",{class:"sheet ctx-sheet",role:"dialog","aria-modal":"true"},M("header",{class:"sheet-head"},M("div",null,n,i),Lt("Close",()=>g(),{cls:"ghost",quiet:!0})),o),a=M("div",{class:"overlay ctx"},r);a.addEventListener("mousedown",y=>{y.target===a&&g()}),t.append(a);let l=null,c="coin",h=50,u=5,d=50,f=6;const g=()=>{l&&(l=null,a.classList.remove("on"),Fe("ui_close"),e())},x=y=>{s.report(y),I()},p=y=>{const R=s.sim,b=R.s,_=b.markets[y],P=b.player;n.textContent=_.name,i.textContent=_.tithed?`Tithe ${Ae(b.gov.tithe,1)} to the Reeve on every purchase · dealer's turn ${Ae(_.spread,0)}`:`No tithe, no receipts · dealer's turn ${Ae(_.spread,0)}`;const B=[["coin","Coin",`${Dt(P.cash)} marks`],["scrip","Sluice scrip",`${Dt(P.scrip)} @ ${b.bank.scripRate.toFixed(2)}`],["paper","Your own note",`${R.paperRate().toFixed(2)} on the mark · up to ${Dt(R.paperLimit())}`]],O=M("div",{class:"seg tender",role:"group","aria-label":"Pay with"},B.map(([U,X,tt])=>M("button",{type:"button",class:"seg-b"+(c===U?" on":""),onclick:()=>{Fe("ui_tab"),c=U,I()}},M("strong",{text:X}),M("span",{class:"num",text:tt})))),S=Object.keys(b.markets).filter(U=>U!==y),N=[];for(const U of Ce){if(!R.trades(y,U))continue;const X=R.price(y,U),tt=_.stock[U]/_.target[U],rt=M("span",{class:"else"},S.filter(it=>R.trades(it,U)).map(it=>{const ot=R.price(it,U),yt=ot>X*1.1?"is-good":ot<X*.9?"is-bad":"";return M("span",{class:"else-i "+yt,title:`${b.markets[it].name}: ${ot.toFixed(1)}`},M("em",{text:bx[it]})," ",ot.toFixed(1))})),xt=Vc(R,y,U,1,c),q=P.cap-R.invCount(),Z=_.stock[U]>=1&&q>0;N.push([M("span",{class:"good",title:pe[U].blurb},M("strong",{text:pe[U].name}),M("span",{class:"muted",text:" / "+pe[U].unit})),M("span",{class:"stockcell",title:`${_.stock[U].toFixed(0)} on the boards, ${_.target[U]} is usual`},Ys(Math.min(1,tt/2),{tone:tt<.5?"is-bad":tt>1.4?"is-good":""}),M("span",{class:"num",text:_.stock[U].toFixed(0)})),px(_.hist[U]??[]),R.bid(y,U).toFixed(1),R.ask(y,U).toFixed(1),rt,String(P.inv[U]),M("span",{class:"acts"},Lt("Buy",()=>x(zr(R,y,U,1,c)),{cls:"sm",disabled:!Z,title:`1 for ${xt.toFixed(1)} ${c}`}),Lt("5",()=>x(zr(R,y,U,5,c)),{cls:"sm",disabled:!Z,title:`5 for ${Vc(R,y,U,5,c).toFixed(1)} ${c}`}),Lt("Max",()=>x(zr(R,y,U,99,c)),{cls:"sm",disabled:!Z}),M("i",{class:"gap"}),Lt("Sell",()=>x(Hr(R,y,U,1)),{cls:"sm alt",disabled:P.inv[U]<1}),Lt("5",()=>x(Hr(R,y,U,5)),{cls:"sm alt",disabled:P.inv[U]<1}),Lt("All",()=>x(Hr(R,y,U,P.inv[U])),{cls:"sm alt",disabled:P.inv[U]<1}))])}const v=R.level(),C=R.causewayOpen(),k=Wa(b.t,fi-.1,R.mods);o.append(M("div",{class:"statrow"},Rt("Satchel",`${R.invCount()} / ${P.cap}`,R.invCount()>=P.cap?"warn":void 0),Rt("Dealer's coin",Dt(_.cash),_.cash<80?"bad":void 0),Rt("Sea",Ue(v)),Rt("Causeway",C?`open · shuts in ${Gn(k)}`:`under water · ${Gn(k)}`,C?"good":"bad")),M("div",{class:"tender-row"},M("span",{class:"cap",text:"Pay with"}),O),Je(["Good","On the boards","Trend","They pay","They ask","Elsewhere","You hold",""],N,{cls:"market",numericFrom:3,empty:"Nothing is traded here today."}),M("p",{class:"muted fine",text:"Prices move with every sack bought or sold. Green elsewhere means dearer there — carry it. A note in your own name falls due in three days, in coin."}))},m=(y,R,b,_)=>{const P=Math.max(1,Math.floor(b)),B=Math.min(R,P),O=M("span",{class:"num set-v",text:Dt(B)});return M("label",{class:"set-row"},M("span",{class:"set-l",text:y}),M("input",{type:"range",min:0,max:P,step:P>200?10:5,value:String(B),disabled:b<1,oninput:S=>{const N=Number(S.target.value);O.textContent=Dt(N),_(N)}}),O)},A=()=>{const y=s.sim,R=y.s,b=R.bank,_=R.player;n.textContent="The Sluice Bank",i.textContent="Keeper of the Weir, issuer of scrip. Loans are written and repaid in scrip; liens are paid in coin.",b.failed?o.append(M("div",{class:"banner bad",text:"The window is shut. The Bank has failed; deposits are cut and nothing is being paid out."})):b.run&&o.append(M("div",{class:"banner warn",text:"There is a queue at the window. Holders are turning scrip into coin and the Bank is not lending."}));const P=y.reserveRatio();if(o.append(M("div",{class:"statrow"},Rt("Scrip passes at",b.scripRate.toFixed(2),b.scripRate<.7?"bad":b.scripRate>.95?"good":void 0),Rt("Reserves",Ae(P,0),P<.15?"bad":void 0),Rt("Confidence",Ae(b.confidence,0),b.confidence<.45?"bad":void 0),Rt("Lending rate",Ae(b.rate,1)+" /wk"),Rt("Your coin",Dt(_.cash)),Rt("Your scrip",Dt(_.scrip)),Rt("On deposit",Dt(_.deposit)))),_.lien>0){const C=_.lienDue-R.t;o.append(be("The lien on the Vask house",M("div",{class:"line"},M("span",null,"Owed in coin: ",M("strong",{class:"num",text:Dt(_.lien)}),` · due ${an(_.lienDue)} `,M("span",{class:C<24?"is-bad":"muted",text:C>0?`(${Gn(C)} left)`:"(past due)"})),Lt("Pay the lien",()=>x(av(y)),{cls:"primary",disabled:_.cash<_.lien}))))}const B=y.creditLimit();h=Math.min(h,Math.floor(B));const O=nu(y),S=M("div",{class:"seg"},[3,5,7].map(C=>M("button",{type:"button",class:"seg-b"+(u===C?" on":""),text:`${C} days`,onclick:()=>{Fe("ui_tab"),u=C,I()}}))),N=M("span",{class:"num muted"}),v=()=>{N.textContent=h>=5?`≈ ${Dt(h*Math.pow(1+O/7,u))} scrip to repay`:""};v(),o.append(be("Borrow",M("p",{class:"muted",text:`The Bank will advance you up to ${Dt(B)} in scrip at ${Ae(O,1)} a week, against your deeds, shares, deposit and standing.`}),m("Amount",h,B,C=>{h=C,v()}),M("div",{class:"line"},S,N,Lt("Take the loan",()=>x(sv(y,h,u)),{cls:"primary",disabled:B<5||b.run||b.failed})))),o.append(be("What you owe the Bank",Je(["Loan","Owed (scrip)","In marks today","Rate /wk","Due",""],_.loans.map(C=>[`No. ${C.id}`,Dt(C.principal),Dt(C.principal*b.scripRate),Ae(C.rate,1),M("span",{class:R.t>C.due?"is-bad":"",text:an(C.due)}),M("span",{class:"acts"},Lt("Repay 20",()=>x(Wc(y,C.id,20)),{cls:"sm",disabled:_.scrip<1}),Lt("Repay all",()=>x(Wc(y,C.id,C.principal)),{cls:"sm",disabled:_.scrip<1}))]),{empty:"You owe the Bank nothing."}))),d=Math.max(5,d),o.append(be("At the window",m("Amount",d,Math.max(_.cash,_.deposit,_.scrip,10),C=>{d=C}),M("div",{class:"line wrap"},Lt("Deposit coin",()=>x(ov(y,d)),{disabled:_.cash<1||b.failed,title:`Earns ${Ae(b.rate*.35,1)} a week — while the Bank stands`}),Lt("Withdraw",()=>x(rv(y,d)),{disabled:_.deposit<1}),M("i",{class:"gap"}),Lt("Coin → scrip",()=>x($c(y,!1,d)),{disabled:_.cash<1,title:`1 mark buys ${(.99/b.scripRate).toFixed(2)} scrip`}),Lt("Scrip → coin",()=>x($c(y,!0,d)),{disabled:_.scrip<1,title:`1 scrip pays ${(.99*b.scripRate).toFixed(2)} marks — out of the Bank's reserves`})),M("p",{class:"muted fine",text:"Every scrip you cash drains the Bank's reserves. Enough of that, from enough people, is a run."}))),o.append(be("Notes in your name",Je(["Held by","Face","Due",""],_.paper.map(C=>[y.ownerName(C.holder),Dt(C.amount),M("span",{class:C.defaulted?"is-bad":"",text:C.defaulted?"dishonoured — growing":an(C.due)}),Lt("Redeem now",()=>x(iu(y,C.id)),{cls:"sm",disabled:_.cash<C.amount})]),{empty:"No paper of yours is out."}),M("p",{class:"muted fine",text:`Your name passes at ${y.paperRate().toFixed(2)} on the mark. Notes honoured — early, especially — raise it. One dishonoured undoes five paid.`})))},T=y=>{const R=s.sim,b=R.s,_=R.plot(y),P=b.player;if(!_){n.textContent="Deed post",i.textContent="",o.append(M("p",{class:"muted",text:"The post is bare. No deed is registered here."}));return}n.textContent=_.name;const B=_.owner==="player";i.textContent=`${{home:"Dwelling",shop:"Shop",works:"Works",store:"Store-loft"}[_.kind]} · deed held by ${R.ownerName(_.owner)}`;const O=R.mods,S=eu(b.t,_.elev,O,72),N=Wa(b.t,_.elev,O),v=Zo(b.t,O,24),C=R.plotValue(_),k=b.agents.filter(rt=>rt.home===_.id),U=b.firms.find(rt=>rt.site===_.site);o.append(M("div",{class:"statrow"},Rt("Sill stands at",Ue(_.elev)),Rt("Sea now",Ue(R.level())),Rt("Peak in 24 h",Ue(v),v>_.elev?"bad":v>_.elev-.5?"warn":"good"),Rt("Dry, next 3 days",Ae(S,0),S<.9?"warn":void 0),Rt(_.wet?"Water leaves in":"Next flood",Number.isFinite(N)?Gn(N):"not this moon",_.wet?"bad":void 0)),M("div",{class:"statrow"},Rt("Condition",Ae(_.condition,0),_.condition<.5?"bad":_.condition<.8?"warn":"good"),Rt("Value",Dt(C)),Rt("Rent / day",_.rent>0?_.rent.toFixed(1):"—"),Rt("Times flooded",String(_.floodCount)),Rt("Flood cover",_.insured?"written":"none",_.insured?"good":void 0))),_.wet&&o.append(M("div",{class:"banner bad",text:"The sea is over the sill. Every hour of this costs the house."})),o.append(be(_.kind==="home"?"Who lives here":"Who works here",k.length||U?M("ul",{class:"plain"},U?M("li",null,M("strong",{text:U.name}),U.alive?` — ${U.workers.length} hands`:" — bankrupt"):null,k.map(rt=>M("li",null,rt.met?rt.name:"Someone you have not met",M("span",{class:"muted",text:rt.met?` — ${rt.role}${rt.arrears>1?", behind on rent":""}`:""})))):M("p",{class:"muted",text:"Nobody. The boards are swelling."})));const X=M("div",{class:"line wrap"});if(B){const rt=R.repairCost(_);X.append(Lt(_.condition>.97?"Sound":`Repair · ${rt.timber} timber + ${rt.marks} marks`,()=>x(dv(R,y)),{disabled:_.condition>.97||_.wet}),Lt(_.insured?"Cancel flood cover":`Write flood cover · ${R.premium(_).toFixed(1)} /day`,()=>x(fv(R,y,!_.insured)),{title:"Priced each midnight on the coming day's odds. Pays for repairs when the water leaves."}),Lt(`Sell to the Bank · ${Dt(C*.9)}`,()=>x(uv(R,y)),{cls:"danger"})),_.kind!=="store"&&X.append(M("span",{class:"rentctl"},M("span",{class:"cap",text:"Rent"}),Lt("−",()=>x(Yc(R,y,_.rent-.5)),{cls:"sm",disabled:_.rent<=0}),M("span",{class:"num",text:_.rent.toFixed(1)}),Lt("+",()=>x(Yc(R,y,_.rent+.5)),{cls:"sm",disabled:_.rent>=12})))}else{const rt=fl(R,y);X.append(M("span",null,"Asking ",M("strong",{class:"num",text:Dt(rt)})," marks in coin"),Lt("Buy the deed",()=>x(hv(R,y)),{cls:"primary",disabled:P.cash<rt}))}o.append(be("The deed",X,B&&_.id==="vask"&&P.lien>0?M("p",{class:"is-bad fine",text:`The Bank holds a lien of ${Dt(P.lien)} on this house, due ${an(P.lienDue)}.`}):null));const tt=P.store[y];if(B&&tt){const rt=Ce.reduce((q,Z)=>q+tt[Z],0),xt=Ce.filter(q=>tt[q]>0||P.inv[q]>0).map(q=>[pe[q].name,String(P.inv[q]),String(tt[q]),M("span",{class:"acts"},Lt("Store 1",()=>x(Lo(R,y,q,1)),{cls:"sm",disabled:P.inv[q]<1}),Lt("Store all",()=>x(Lo(R,y,q,P.inv[q])),{cls:"sm",disabled:P.inv[q]<1}),M("i",{class:"gap"}),Lt("Take 1",()=>x(Lo(R,y,q,-1)),{cls:"sm alt",disabled:tt[q]<1}),Lt("Take all",()=>x(Lo(R,y,q,-tt[q])),{cls:"sm alt",disabled:tt[q]<1}))]);o.append(be(`The loft · ${rt} / ${_.storage}`,Je(["Good","Satchel","In the loft",""],xt,{empty:"Empty loft, empty satchel."}),M("p",{class:"muted fine",text:"Goods in a flooded loft spoil by the hour. Buy when the boards are full, sell when the causeway is shut."})))}},w=(y,R)=>{const b=s.sim,_=b.s;n.textContent="Rest",i.textContent=`${y}${R>0?` · ${Dt(R)} marks for the bed`:""}`;const P=M("div",{class:"statrow"}),B=()=>{bn(P);const S=_.t+f,N=b.mods,v=je(S,N),C=di(S,N);P.append(Rt("You wake",an(S)),Rt("The sea then",`${Ue(v)} ${Math.abs(C)<.25?"slack":C>0?"▲":"▼"}`),Rt("Causeway",v<fi-.1?"open":"under water",v<fi-.1?"good":"bad"),Rt("Light",S%24>=6&&S%24<19?"day":"dark"))};B();const O=M("span",{class:"num set-v",text:`${f} h`});o.append(M("p",{text:"The world does not wait while you sleep. Tides turn, wages are paid, notes fall due."}),M("label",{class:"set-row"},M("span",{class:"set-l",text:"Hours"}),M("input",{type:"range",min:1,max:12,step:1,value:String(f),oninput:S=>{f=Number(S.target.value),O.textContent=`${f} h`,B()}}),O),P,M("div",{class:"line"},Lt("Sleep",()=>{const S=s.rest(f);s.report(S),S.ok?g():I()},{cls:"primary",disabled:_.player.cash<R})))},F=()=>{const y=s.sim,R=y.s,b=R.player;n.textContent="The Notice Board",i.textContent="Carrying work, by the tide. And what the Shelf is saying.";const _=R.contracts.map(P=>{const B=R.agents[P.agent],O=P.deadline-R.t,S=b.inv[P.good]>=P.qty;return[M("span",null,M("strong",{text:`${P.qty} × ${pe[P.good].name}`}),M("span",{class:"muted",text:` for ${B?.name??"someone"}`})),rn[P.site]?.label??P.site,M("span",{class:O<6?"is-bad":"",text:`${an(P.deadline)} (${Gn(O)})`}),Dt(P.pay),P.taken?Lt(S?"Hand over":`Need ${P.qty}`,()=>x(su(y,P.id)),{cls:"sm primary",disabled:!S}):Lt("Take the job",()=>{P.taken=!0,x({ok:!0,msg:`Taken: ${P.qty} ${pe[P.good].name.toLowerCase()} to ${rn[P.site]?.label??P.site}.`})},{cls:"sm"})]});o.append(be("Carrying work",Je(["Wanted","Deliver to","By","Pays",""],_,{numericFrom:3,empty:"No work posted. Come back after midnight."}),M("p",{class:"muted fine",text:"A job taken and missed is remembered by the one who posted it."})),be("Heard on the Shelf",R.news.length?M("ul",{class:"news"},[...R.news].reverse().slice(0,24).map(P=>M("li",{class:"n-"+P.kind},M("span",{class:"num muted",text:`d${Math.floor(P.t/24)+1} ${qs(P.t)}`}),M("span",{text:P.text})))):M("p",{class:"muted",text:"Quiet. Give it a day."})))},I=()=>{if(!l)return;const y=o.scrollTop;bn(o);try{l.kind==="market"?p(l.market):l.kind==="bank"?A():l.kind==="plot"?T(l.plot):l.kind==="rest"?w(l.where,l.cost):F()}catch(R){o.append(M("p",{class:"is-bad",text:"This page of the ledger could not be read."})),console.error(R)}o.scrollTop=y};return s.events.on("context",({panel:y})=>{if(!y){g();return}const R=!!l;l=y,a.classList.add("on"),a.dataset.kind=y.kind,o.scrollTop=0,I(),Fe("ui_open"),R||e()}),s.events.on("simReplaced",()=>g()),{get open(){return!!l},close:g}}function Sx(s,t,e){const n=M("div",{class:"dl-name"}),i=M("div",{class:"dl-role"}),o=M("div",{class:"dl-mood"}),r=M("p",{class:"dl-text"}),a=M("div",{class:"dl-opts"}),l=M("div",{class:"dialogue"},M("div",{class:"dl-sheet sheet"},M("header",{class:"dl-head"},M("div",null,n,i),o),r,a));t.append(l);let c=null,h=0;const u=()=>{!h||!c||(window.clearInterval(h),h=0,r.textContent=c.text)},d=f=>{if(n.textContent=f.speaker,i.textContent=f.role,bn(o),f.agentId>=0){const g=s.sim.s.agents[f.agentId];if(g){const x=s.sim.firm(g.firm);o.append(M("span",{class:"dl-m"},M("span",{class:"cap",text:"Thinks of you"}),Ys(g.opinion/100,{centred:!0,title:`${g.opinion.toFixed(0)} of ±100`})),M("span",{class:"dl-m"},M("span",{class:"cap",text:"Getting by"}),Ys(g.wellbeing,{tone:g.wellbeing<.5?"is-bad":"is-good"})),M("span",{class:"dl-m cap",text:x?x.name:"Out of work"}))}}if(window.clearInterval(h),h=0,vx()||f.text.length<4)r.textContent=f.text;else{let g=0;r.textContent="",h=window.setInterval(()=>{g+=3,r.textContent=f.text.slice(0,g),g>=f.text.length&&u()},16)}bn(a),f.options.forEach((g,x)=>{a.append(M("button",{class:"dl-opt",type:"button",disabled:g.disabled,onclick:()=>{Fe("ui_click"),s.choose(g.id)},onmouseenter:()=>Fe("ui_hover")},M("kbd",{class:"key",text:String(x+1)}),M("span",{class:"dl-o-l",text:g.label}),g.hint?M("span",{class:"dl-o-h num",text:g.hint}):null))}),f.options.length||a.append(M("button",{class:"dl-opt",type:"button",onclick:()=>s.closeDialogue()},M("kbd",{class:"key",text:"Esc"}),M("span",{class:"dl-o-l",text:"Leave it there."})))};return s.events.on("dialogue",({view:f})=>{const g=!!c;c=f,l.classList.toggle("on",!!f),f?d(f):u(),g!==!!f&&(Fe(f?"paper":"ui_close"),e())}),l.addEventListener("click",f=>{f.target===r&&u()}),{get open(){return!!c},key(f){if(!c)return!1;if(f.key==="Escape")return s.closeDialogue(),!0;if(/^[1-9]$/.test(f.key)){if(h)return u(),!0;const g=c.options[Number(f.key)-1];return g&&!g.disabled&&(Fe("ui_click"),s.choose(g.id)),!0}return!1}}}const Go=-5.5,Qo=5.5,Ds=s=>`${St((Qo-s)/(Qo-Go)*100,0,100)}%`,Kr=s=>((s+180)%360+360)%360-180;function Tx(s,t){const e=M("div",{class:"g-fill"}),n=M("div",{class:"g-now"},M("span",{class:"num"})),i=M("div",{class:"g-mark g-high"},M("i"),M("span",{class:"num"})),o=M("div",{class:"g-mark g-low"},M("i"),M("span",{class:"num"})),r=M("div",{class:"g-ground",title:"The ground you stand on"},M("i")),a=[],l=[];for(let D=-5;D<=5;D++)a.push(M("div",{class:"g-tick"+(D===0?" g-zero":""),style:`top:${Ds(D)}`})),D%2===0&&l.push(M("span",{class:"g-num num",style:`top:${Ds(D)}`,text:(D>0?"+":D<0?"−":"")+Math.abs(D)}));const c=M("span",{class:"num g-level"}),h=M("span",{class:"g-trend"}),u=M("div",{class:"g-note"}),d=M("div",{class:"gauge-wrap plate"},M("div",{class:"g-head"},M("span",{class:"cap",text:"The Sea"}),c,h),M("div",{class:"gauge"},M("div",{class:"g-track"},e,...a),...l,i,o,n,r),u),f=M("div",{class:"ms-title"}),g=M("div",{class:"ms-obj"}),x=M("div",{class:"mission plate"},M("span",{class:"cap",text:"Ledger"}),f,g),p=["N","NE","E","SE","S","SW","W","NW"].map((D,E)=>({el:M("span",{class:"c-l"+(E%2?" c-minor":""),text:D}),deg:E*45})),m=M("span",{class:"c-mark",title:"Where the ledger points"}),A=M("div",{class:"c-strip"}),T=M("div",{class:"compass"},A,...p.map(D=>D.el),m,M("i",{class:"c-needle"})),w=M("span",{class:"k-day"}),F=M("span",{class:"k-clock num"}),I=M("i",{class:"k-moon"}),y=M("span",{class:"k-phase"}),R=M("span",{class:"k-wx"}),b=M("span",{class:"k-place"}),_=M("div",{class:"clockbox plate"},M("div",{class:"k-row"},w,F),M("div",{class:"k-row k-sub"},I,y,M("b",{text:"·"}),R),b),P=M("span",{class:"num"}),B=M("span",{class:"num"}),O=M("span",{class:"num sub"}),S=M("span",{class:"num"}),N=M("span",{class:"num"}),v=M("span",{class:"num sub"}),C=M("div",{class:"purse plate"},M("div",{class:"p-row p-main"},M("span",{class:"cap",text:"Coin"}),P),M("div",{class:"p-row"},M("span",{class:"cap",text:"Scrip"}),M("span",null,B," ",O)),M("div",{class:"p-row"},M("span",{class:"cap",text:"Your name"}),S),M("div",{class:"p-row"},M("span",{class:"cap",text:"Satchel"}),M("span",null,N," ",v))),k=M("kbd",{class:"key"}),U=M("span"),X=M("div",{class:"prompt"},k,U),tt=M("i"),rt=M("div",{class:"breath"},M("span",{class:"cap",text:"Breath"}),M("span",{class:"meter"},tt)),xt=M("div",{class:"ticker"}),q=M("div",{class:"toasts","aria-live":"polite"}),Z=M("div",{class:"keys-hint"},"Tab",M("span",{text:" book · "}),"M",M("span",{text:" map · "}),"J",M("span",{text:" journal · "}),"L",M("span",{text:" ledger"})),it=M("div",{class:"hud"},M("div",{class:"hud-left"},d,x),T,_,C,M("div",{class:"hud-low"},rt,X),xt,Z),ot=M("div",{class:"cine-title"}),yt=M("div",{class:"cine-cap"}),At=M("i"),Ft=M("div",{class:"cine"},M("div",{class:"bar bar-t"}),M("div",{class:"bar bar-b"}),ot,yt,M("div",{class:"cine-skip"},M("kbd",{class:"key",text:"Space"})," hold to skip",M("span",{class:"meter"},At)));t.append(it,q,Ft),s.events.on("prompt",({text:D,key:E})=>{X.classList.toggle("on",!!D),D&&(k.textContent=E||"E",U.textContent=D)}),s.events.on("toast",({text:D,tone:E})=>{const V=M("div",{class:"toast t-"+E,text:D});for(q.append(V);q.children.length>4;)q.firstElementChild?.remove();requestAnimationFrame(()=>V.classList.add("on")),window.setTimeout(()=>{V.classList.remove("on"),window.setTimeout(()=>V.remove(),300)},4200)});let ee=!1;s.events.on("cinematic",({active:D,title:E,caption:V})=>{ee=D,Ft.classList.toggle("on",D),ot.textContent=E??"",ot.classList.toggle("on",!!E),yt.textContent=V??"",yt.classList.toggle("on",!!V)});let Ot=0;window.addEventListener("keydown",D=>{D.code!=="Space"||!ee||D.repeat||Ot||(At.style.transition="width 0.7s linear",At.style.width="100%",Ot=window.setTimeout(()=>{Ot=0,At.style.transition="none",At.style.width="0",s.skipCinematic()},700))}),window.addEventListener("keyup",D=>{D.code!=="Space"||!Ot||(window.clearTimeout(Ot),Ot=0,At.style.transition="none",At.style.width="0")});let me=0,G=null;const Xe=()=>{G?.(),G=s.sim.events.on("news",D=>{xt.textContent=D.text,xt.className="ticker on n-"+D.kind,window.clearTimeout(me),me=window.setTimeout(()=>xt.classList.remove("on"),9e3)})};s.events.on("simReplaced",Xe);try{Xe()}catch{}const Yt=()=>{Z.classList.toggle("on",s.settings.hints)};let qt=0;const Pt=()=>{const D=s.sim,E=D.s,V=s.player(),Q=D.mods,et=D.level(),J=di(E.t,Q);e.style.height=`${St((et-Go)/(Qo-Go)*100,0,100)}%`,n.style.top=Ds(et),n.firstElementChild.textContent=Ue(et),c.textContent=Ue(et);const vt=Math.abs(J)<.25;h.textContent=vt?"slack":`${J>0?"▲ flooding":"▼ ebbing"} ${Math.abs(J).toFixed(1)} m/h`,h.className="g-trend "+(vt?"":J>0?"is-flood":"is-ebb");const ct=Js(E.t,Q,2);for(const _t of ct){const ut=_t.high?i:o;ut.style.top=Ds(_t.level),ut.lastElementChild.textContent=`${_t.high?"HW":"LW"} ${qs(_t.t)}`}const mt=V.ground>Go&&V.ground<Qo;if(r.style.display=mt?"":"none",r.style.top=Ds(V.ground),V.onSkimmer)u.textContent="Afloat on the skimmer.";else if(V.swimming)u.textContent="Out of your depth.";else if(!mt||V.ground>5.4)u.textContent="High ground. The sea does not come here.";else{const _t=et>=V.ground,ut=Wa(E.t,V.ground,Q);u.textContent=Number.isFinite(ut)?_t?`This ground dries in ${Gn(ut)}`:`This ground floods in ${Gn(ut)}`:_t?"Under water for days.":"Dry for days.",u.classList.toggle("is-bad",!_t&&ut<.75)}w.textContent=`Day ${D.day}`,F.textContent=qs(E.t);const Xt=Ii(E.t);I.style.boxShadow=`inset ${((1-Xt)*.95).toFixed(2)}em 0 0 0 rgba(20,17,15,0.85)`,y.textContent=Xt>.8?"Springs":Xt<.2?"Neaps":Ii(E.t+6)>Xt?"Making":"Taking off";const st=E.weather;R.textContent=st.storm>.3?`Storm · surge ${Ue(st.storm*1.1)}`:st.rain>.3?"Rain":st.fog>.5?"Sea mist":st.wind>.55?"Blowing":"Fair",R.classList.toggle("is-bad",st.storm>.3),b.textContent=V.district;const gt=E.player;P.textContent=Dt(gt.cash),B.textContent=Dt(gt.scrip),O.textContent=`@${E.bank.scripRate.toFixed(2)}`,O.classList.toggle("is-bad",E.bank.scripRate<.7),S.textContent=`${D.paperRate().toFixed(2)} on the mark`,N.textContent=`${D.invCount()}/${gt.cap}`,v.textContent=V.gleanLeft>0?`glean ${V.gleanLeft}`:"",rt.classList.toggle("on",V.swimming||V.breath<.99),tt.style.width=`${St(V.breath,0,1)*100}%`,rt.classList.toggle("is-bad",V.breath<.35);const Ct=s.missions().find(_t=>_t.main&&_t.state==="active")??s.missions().find(_t=>_t.state==="active");x.classList.toggle("on",!!Ct),Ct&&(f.textContent=Ct.title,g.textContent=Ct.objectives.find(_t=>!_t.done)?.text??Ct.summary)},ue=()=>{const D=s.player(),E=Kr(-D.yaw*180/Math.PI),V=T.clientWidth/2||170,Q=V/90;A.style.backgroundPositionX=`${V-E*Q}px`;for(const J of p){const vt=Kr(J.deg-E);J.el.style.opacity=Math.abs(vt)>86?"0":String(1-Math.abs(vt)/130),J.el.style.transform=`translateX(${vt*Q}px) translateX(-50%)`}const et=s.mapMarks().find(J=>J.kind==="mission");if(et){const J=Math.atan2(et.x-D.x,-(et.z-D.z))*180/Math.PI,vt=St(Kr(J-E),-88,88);m.style.display="",m.style.transform=`translateX(${vt*Q}px) translateX(-50%)`,m.classList.toggle("edge",Math.abs(vt)>=88)}else m.style.display="none"},kt=D=>{if(requestAnimationFrame(kt),s.mode==="playing")try{ue(),D-qt>100&&(qt=D,Pt(),Yt())}catch{}};requestAnimationFrame(kt)}function ns(s,t,e,n,i,o,r){const a=M("span",{class:"num set-v",text:o(t)}),l=M("input",{type:"range",min:e,max:n,step:i,value:String(t),"aria-label":s,oninput:c=>{const h=Number(c.target.value);a.textContent=o(h),r(h)}});return M("label",{class:"set-row"},M("span",{class:"set-l",text:s}),l,a)}function ch(s){const t=s.settings,e=(r,a)=>s.setSetting(r,a),n=M("div",{class:"seg",role:"group","aria-label":"Graphics quality"},["low","medium","high"].map(r=>M("button",{type:"button",class:"seg-b"+(t.quality===r?" on":""),text:r,onclick:a=>{Fe("ui_click"),e("quality",r);const l=a.currentTarget;l.parentElement?.querySelectorAll(".seg-b").forEach(c=>c.classList.toggle("on",c===l))}}))),i=(r,a)=>M("label",{class:"set-row set-check"},M("span",{class:"set-l",text:r}),M("input",{type:"checkbox",checked:t[a],onchange:l=>e(a,l.target.checked)})),o=r=>Math.round(r*100)+"%";return M("div",{class:"settings"},M("h3",{class:"sec-t",text:"Picture"}),M("div",{class:"set-row"},M("span",{class:"set-l",text:"Quality"}),n),ns("Field of view",t.fov,50,95,1,r=>r.toFixed(0)+"°",r=>e("fov",r)),M("h3",{class:"sec-t",text:"Sound"}),ns("Master",t.master,0,1,.01,o,r=>e("master",r)),ns("Music",t.music,0,1,.01,o,r=>e("music",r)),ns("Effects",t.sfx,0,1,.01,o,r=>e("sfx",r)),M("h3",{class:"sec-t",text:"Hand & pace"}),ns("Mouse sensitivity",t.sensitivity,.2,3,.05,r=>r.toFixed(2)+"×",r=>e("sensitivity",r)),i("Invert vertical look","invertY"),ns("Speed of the day",t.timeScale,.5,2,.1,r=>r.toFixed(1)+"×",r=>e("timeScale",r)),i("Show key hints","hints"))}function Zr(s,t,e){const n=s.slots(),i=[];for(let o=t==="save"?1:0;o<=3;o++){const r=n[o]??null,a=o===0?"Autosave":`Slot ${o}`,l=r?M("div",{class:"slot-b"},M("strong",{text:r.chapter||"On the Shelf"}),M("span",{class:"num",text:`day ${r.day}, ${r.clock} · worth ${Dt(r.netWorth)}`}),M("span",{class:"muted",text:new Date(r.savedAt).toLocaleString()})):M("div",{class:"slot-b"},M("span",{class:"muted",text:"Empty"})),c=t==="save"?Lt(r?"Overwrite":"Save here",()=>{s.save(o),e()}):Lt("Load",()=>{s.load(o)||s.report({ok:!1,msg:"That save could not be read."}),e()},{disabled:!r});i.push(M("div",{class:"slot"},M("span",{class:"cap",text:a}),l,c))}return M("div",{class:"slots"},i)}const Ex=[["W A S D","walk"],["Shift","run"],["Space","jump"],["Mouse","look"],["E","use / talk / rake"],["F","board the skimmer"],["Tab","the book"],["M · J · L","map · journal · ledger"],["Esc","pause"]];function Ax(){return M("div",{class:"about"},M("p",{text:"You are Ione Vask, come home to a stilt house with a lien on it and a name nobody will take at the counter. On the Shelf the sea decides what is land, what is work and what a promise is worth. Read the tide. Keep your word, or learn exactly what it costs not to."}),M("div",{class:"keys"},Ex.map(([s,t])=>M("div",{class:"keys-r"},M("kbd",{class:"key",text:s}),M("span",{text:t})))),M("p",{class:"muted",text:"An original game. World, simulation, sound and interface generated in code — no borrowed assets."}))}function Rx(s,t){const e=M("nav",{class:"mm-nav"}),n=M("div",{class:"mm-side sheet"}),i=M("div",{class:"screen mainmenu"},M("div",{class:"mm-left"},M("div",{class:"mm-mark"},M("i"),M("i"),M("i")),M("h1",{class:"mm-title",text:"TIDEWRIT"}),M("p",{class:"mm-sub",text:"Ledger of the Long Ebb"}),M("p",{class:"mm-tag",text:"The sea is the clock, the map and the money."}),e),n);let o="none";const r=T=>{o=o===T?"none":T,bn(n),n.classList.toggle("on",o!=="none"),o==="load"?n.append(M("h2",{text:"Load"}),Zr(s,"load",()=>r("none"))):o==="settings"?n.append(M("h2",{text:"Settings"}),ch(s)):o==="about"&&n.append(M("h2",{text:"How it is played"}),Ax()),o!=="none"&&Fe("ui_open")},a=()=>{bn(e),o="none",bn(n),n.classList.remove("on");const T=s.hasSave(),w=F=>()=>{s.audio.unlock(),F()};T&&e.append(Lt("Continue",w(()=>void s.continueGame()),{cls:"mm-b primary"})),e.append(Lt("New game",w(()=>s.newGame()),{cls:"mm-b"+(T?"":" primary")}),Lt("Load",w(()=>r("load")),{cls:"mm-b",disabled:!T}),Lt("Settings",w(()=>r("settings")),{cls:"mm-b"}),Lt("How it is played",w(()=>r("about")),{cls:"mm-b"}))},l=M("i"),c=M("span",{class:"ld-label"}),h=M("div",{class:"screen loading"},M("div",{class:"ld-box"},M("h1",{class:"mm-title small",text:"TIDEWRIT"}),M("div",{class:"ld-bar"},l),c));s.events.on("loading",({progress:T,label:w})=>{l.style.width=`${Math.round(Math.max(0,Math.min(1,T))*100)}%`,c.textContent=w});const u=M("div",{class:"pz-body"}),d=M("div",{class:"screen pause"},M("div",{class:"sheet pz-sheet"},M("h2",{text:"Slack water"}),M("p",{class:"muted",text:"The world is holding its breath."}),u));let f="root";const g=(T="root")=>{if(f=T,bn(u),T==="root"){u.append(M("nav",{class:"pz-nav"},Lt("Resume",()=>s.pause(!1),{cls:"primary"}),Lt("Save",()=>g("save")),Lt("Load",()=>g("load")),Lt("Settings",()=>g("settings")),Lt("Quit to menu",()=>s.quitToMenu(),{cls:"danger"})));return}const w=Lt("← Back",()=>g("root"),{cls:"ghost"});T==="save"?u.append(w,Zr(s,"save",()=>g("save"))):T==="load"?u.append(w,Zr(s,"load",()=>g("root"))):u.append(w,ch(s))},x=M("h1",{class:"end-title"}),p=M("div",{class:"end-text"}),m=M("div",{class:"screen ending"},M("div",{class:"end-box"},M("span",{class:"cap",text:"The ledger closes"}),x,p,Lt("Go on living on the Shelf",()=>{m.classList.remove("on"),s.pause(!1)},{cls:"primary"})));s.events.on("ending",({title:T,text:w})=>{x.textContent=T,bn(p);for(const F of w.split(/\n+/))F.trim()&&p.append(M("p",{text:F.trim()}));m.classList.add("on")}),t.append(i,h,d,m);const A=T=>{i.classList.toggle("on",T==="menu"),h.classList.toggle("on",T==="loading"),d.classList.toggle("on",T==="paused"),T!=="ending"&&m.classList.remove("on"),T==="menu"&&a(),T==="paused"&&g()};return s.events.on("mode",({mode:T})=>A(T)),s.events.on("saved",()=>{s.mode==="paused"&&f==="save"&&g("save")}),A(s.mode),{escape(){return s.mode==="paused"?(f!=="root"?g("root"):s.pause(!1),!0):s.mode==="menu"&&o!=="none"?(r(o),!0):!1}}}function Cx(s){const t=document.getElementById("ui");if(!t)throw new Error("#ui root is missing from index.html");t.classList.add("tw-ui"),t.dataset.mode=s.mode,gx(c=>s.audio.sfx(c));let e=!1,n=!1;const i=()=>{n||(n=!0,queueMicrotask(()=>{n=!1;const c=a.open||r.open||o.open;t.classList.toggle("has-panel",c),c!==e&&(e=c,s.setUiOpen(c))}))};Tx(s,t);const o=Sx(s,t,i),r=Mx(s,t,i),a=wx(s,t,i),l=Rx(s,t);s.events.on("mode",({mode:c})=>{t.dataset.mode=c,c!=="playing"&&(a.close(),r.close())}),s.events.on("context",({panel:c})=>{c&&a.close()}),s.events.on("dialogue",({view:c})=>{c&&a.close()}),window.addEventListener("keydown",c=>{if(c.ctrlKey||c.metaKey||c.altKey)return;const h=s.mode;if(c.key==="Escape"){rh()?document.activeElement.blur():o.key(c)?c.preventDefault():r.open?r.close():a.open?a.close():l.escape()?c.preventDefault():h==="playing"&&s.pause(!0);return}if(h!=="playing"&&h!=="paused"||rh())return;if(o.open){o.key(c)&&c.preventDefault(),c.key==="Tab"&&c.preventDefault();return}if(c.key==="Tab"){c.preventDefault(),h==="playing"&&!r.open&&!c.repeat&&a.toggle();return}if(h!=="playing"||r.open||c.repeat)return;const u=c.key.toLowerCase();u==="m"?a.toggle("map"):u==="j"?a.toggle("journal"):u==="l"&&a.toggle("ledger")})}const kx=document.getElementById("scene"),vl=new dx(kx,Tu());Cx(vl);window.tidewrit=vl;vl.boot();
