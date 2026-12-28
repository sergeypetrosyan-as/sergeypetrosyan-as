(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();let Ur=1931;const zt=()=>(Ur=Math.imul(Ur,1664525)+1013904223|0,(Ur>>>0)/4294967296),ye=()=>zt()*2-1,Ue=Math.PI*2;let Lt=44100;const uh=s=>{Lt=s},Gt=s=>new Float32Array(Math.ceil(s*Lt)),Yt=(s,t=.9)=>{let e=1e-6;for(const n of s)e=Math.max(e,Math.abs(n));for(let n=0;n<s.length;n++)s[n]*=t/e;return s};class Se{a=0;b=0;g=0;y1=0;y2=0;constructor(t,e){this.set(t,e)}set(t,e){const n=Math.exp(-Math.PI*e/Lt);this.a=2*n*Math.cos(Ue*t/Lt),this.b=-n*n,this.g=(1-n*n)*.5}run(t){const e=this.g*t+this.a*this.y1+this.b*this.y2;return this.y2=this.y1,this.y1=e,e}}class Ke{y=0;k;constructor(t){this.k=1-Math.exp(-Ue*t/Lt)}set(t){this.k=1-Math.exp(-Ue*t/Lt)}run(t){return this.y+=(t-this.y)*this.k}}function Oe(s,t,e,n=1){const i=t*Lt|0;for(const[r,a,o]of e){const l=zt()*.6;for(let h=i;h<s.length;h++){const f=(h-i)/Lt,c=Math.exp(-f/a);if(c<6e-4)break;s[h]+=Math.sin(Ue*r*f+l)*c*o*n}}}function Ee(s,t,e,n,i,r=0){const a=new Ke(n),o=new Ke(r||20),l=t*Lt|0,h=e*Lt|0;for(let f=0;f<h&&l+f<s.length;f++){const c=Math.pow(1-f/h,2.4)*Math.min(1,f/40);let u=a.run(ye());r&&(u-=o.run(u)),s[l+f]+=u*c*i}}const ba={a:[760,1220,2550],e:[500,1820,2560],i:[310,2200,2960],o:[480,860,2450],u:[330,780,2300],y:[320,1950,2700]};function uc(s,t={}){const e=t.pitch??120,n=t.rate??1,i=t.breath??.25,r=t.shake??.02,a=[];for(const _ of s.toLowerCase())ba[_]?a.push({k:"v",f:ba[_],d:.105}):"mnlrwgbdvjz".includes(_)?a.push({k:"n",f:[260,1100+_.charCodeAt(0)%5*160,2300],d:.055}):"sfhcx".includes(_)?a.push({k:"s",f:[_==="s"?5200:2400,0,0],d:.07}):"tkpq".includes(_)?a.push({k:"t",f:[_==="t"?3600:1700,0,0],d:.05}):_===" "?a.push({k:"_",f:[500,1500,2500],d:.045}):".,?—;:".includes(_)&&a.push({k:"_",f:[500,1500,2500],d:_===","?.24:.46});const o=a.reduce((_,M)=>_+M.d/n,0),l=Gt(o+.5),h=new Se(500,90),f=new Se(1500,120),c=new Se(2500,170),u=new Se(3e3,1100);let d=0,m=0,v=0,g=[500,1500,2500],p=0;return a.forEach((_,M)=>{const x=_.d/n*(.85+zt()*.3)*Lt|0,A=zt()<.3?1.12:1;for(let E=0;E<x&&d<l.length;E++,d++){const T=E/x,C=_.k==="v"?1:_.k==="n"?.5:0;if(v+=(C-v)*.0022,C&&E%16===0){for(let D=0;D<3;D++)g[D]+=(_.f[D]-g[D])*.028;h.set(g[0],90),f.set(g[1],120),c.set(g[2],170)}p+=ye()*9e-4,p*=.9995;const S=e*A*(1.12-.26*(M/a.length))*(1+p+r*Math.sin(d*Ue*5.3/Lt));m+=S/Lt,m>1&&(m-=1);const y=(m<.42?Math.sin(m/.42*Math.PI)**2:0)-.21,L=(y*(1-i)*2.4+ye()*i*.6)*v;let I=h.run(L)*7+f.run(L)*6+c.run(L)*3.4;_.k==="s"&&(E===0&&u.set(_.f[0],1300),I+=u.run(ye())*1.5*Math.sin(T*Math.PI)),_.k==="t"&&(E===0&&u.set(_.f[0],900),I+=u.run(T>.55?ye()*Math.exp(-(T-.55)*14):0)*3),l[d]=I}}),Yt(l,.8)}function Wo(s,t,e,n={}){const i=Gt(s),r=e.split("").map(a=>ba[a]);for(const a of t)for(let o=0;o<2;o++){const l=1+(zt()-.5)*.012,h=[new Se(500,80),new Se(1200,100),new Se(2500,150)],f=.11+zt()*.12,c=zt()*Ue;let u=zt();for(let d=0;d<i.length;d++){const m=d/Lt;if(d%64===0){const p=m/s*r.length%r.length,_=r[p|0],M=r[((p|0)+1)%r.length],x=p%1;for(let A=0;A<3;A++)h[A].set(_[A]+(M[A]-_[A])*x,70+A*40)}u+=a*l*(1+(n.wob??.006)*Math.sin(Ue*(4.6+o*.7)*m+c))/Lt,u>1&&(u-=1);const v=.55+.45*Math.sin(Ue*f*m+c),g=(u<.4?Math.sin(u/.4*Math.PI):0)-.25+ye()*(n.air??.09);i[d]+=(h[0].run(g)*6+h[1].run(g)*4+h[2].run(g)*2)*v}}return Yt(Xi(i),.8)}function Xi(s,t=.6){const e=t*Lt|0,n=s.slice(0,s.length-e);for(let i=0;i<e;i++){const r=i/e;n[i]=s[i]*Math.sqrt(r)+s[s.length-e+i]*Math.sqrt(1-r)}return n}const dh={step_salt:()=>{const s=Gt(.34);Ee(s,0,.09,380,1.6);for(let t=0;t<16;t++)Ee(s,.005+zt()*zt()*.2,.012+zt()*.02,2600+zt()*5200,.35+zt()*.5,900);return Yt(s,.8)},step_felt:()=>{const s=Gt(.26);return Ee(s,0,.13,210,2.2),Ee(s,.02,.16,900,.22,300),Yt(s,.55)},step_dead:()=>{const s=Gt(.2);return Ee(s,0,.09,150,2),Yt(s,.4)},step_brine:()=>{const s=Gt(.6);Ee(s,0,.32,1500,1,350);for(let t=0;t<9;t++){const e=zt()*.3*Lt|0,n=380+zt()*900,i=.02+zt()*.05;for(let r=0;r<i*Lt*3&&e+r<s.length;r++){const a=r/Lt;s[e+r]+=Math.sin(Ue*(n+a*5200)*a)*Math.exp(-a/i)*.13}}return Yt(s,.8)},knock:s=>{const t=Gt(.9),e=1+(s-1)*.03;return Ee(t,0,.012,7e3,1.4),Oe(t,0,[[96*e,.07,1.5],[418*e,.05,.8],[1130*e,.035,.5],[1893*e,.05,.28],[3240*e,.08,.16],[5120*e,.05,.07]]),Yt(t,.95)},knock_hollow:()=>{const s=Gt(1.4);return Ee(s,0,.014,3500,1),Oe(s,0,[[71,.34,1.6],[143,.26,1.1],[287,.16,.6],[611,.07,.3]]),Yt(s,.95)},knock_coal:()=>{const s=Gt(.5);return Ee(s,0,.02,2200,1.3),Oe(s,0,[[78,.06,1.7],[190,.045,.9],[520,.02,.3]]),Yt(s,.9)},crumble:()=>{const s=Gt(2.6);Ee(s,0,.7,260,3);for(let t=0;t<90;t++)Ee(s,zt()*zt()*2.2,.02+zt()*.05,700+zt()*4200,.7*zt(),200);return Yt(s,.9)},shatter:()=>{const s=Gt(4);Ee(s,0,.4,500,3);for(let t=0;t<150;t++){const e=zt()*zt()*3;Oe(s,e,[[1400+zt()*6200,.03+zt()*.12,.16*(1-e/4)]]),Ee(s,e,.03,6e3,.25,1200)}return Yt(s,.9)},toll_ring:()=>{const s=Gt(6.5),t=87;Oe(s,0,[[t*.5,2.2,.7],[t,1.9,1],[t*1.007,1.8,.8],[t*1.19,1.5,.75],[t*1.503,1.1,.5],[t*2.02,1,.55],[t*2.74,.7,.35],[t*4.21,.4,.25],[t*6.3,.2,.2]]);const e=new Se(620,90),n=new Se(1080,110);let i=0;for(let r=0;r<s.length;r++){const a=r/Lt;i+=t*2*(1-.05*a)*(1+.012*Math.sin(a*31))/Lt,i%=1;const o=(i<.35?1:-.4)*Math.exp(-a*.75)*Math.min(1,a*5);s[r]+=(e.run(o)*5+n.run(o)*3.5)*.9}return Yt(s,.95)},toll_step:()=>{const s=Gt(.5);Ee(s,0,.09,240,2.4);for(let t=0;t<5;t++){const e=.012+t*(.016+zt()*.014);Ee(s,e,.01,3800,.7,700),Oe(s,e,[[900+zt()*900,.012,.25]])}return Yt(s,.8)},toll_creak:()=>{const s=Gt(1.3),t=new Se(520,60),e=new Se(1340,90);let n=0;for(let i=0;i<s.length;i++){const r=i/Lt,a=24+46*Math.sin(r*2.3)**2+ye()*2;n+=a/Lt;let o=0;n>1&&(n-=1,o=.6+zt()*.8),s[i]=(t.run(o*30)+e.run(o*20))*Math.sin(r/1.3*Math.PI)}return Yt(s,.55)},toll_listen:()=>{const s=Gt(3.2),t=new Se(300,160),e=new Se(1500,500);for(let n=0;n<s.length;n++){const i=n/s.length;t.set(260+240*i,150);const r=Math.pow(Math.sin(i*Math.PI),1.6);s[n]=(t.run(ye())*6+e.run(ye())*1.2)*r}return Yt(s,.5)},toll_hunt:()=>{const s=Gt(2.4),t=new Se(500,90),e=new Se(1300,120);let n=0;for(let i=0;i<s.length;i++){const r=i/Lt,a=74+210*Math.pow(r/2.4,2.4);n+=a*(1+.05*Math.sin(r*47)+ye()*.02)/Lt,n%=1,i%32===0&&(t.set(380+r*260,90),e.set(900+r*520,120));const o=(n<.3?1:-.3)+ye()*.5;s[i]=(t.run(o)*5+e.run(o)*4)*Math.min(1,r*6)*(1-Math.pow(r/2.4,9))}return Oe(s,2,[[87,.4,.4]]),Yt(s,.9)},bell_over:()=>{const s=Gt(5);Oe(s,.05,[[43,1.8,1.4],[87,1.4,1],[103,1.2,.6]]);const t=new Ke(220);for(let e=0;e<s.length;e++)s[e]=t.run(s[e]+ye()*.3*Math.exp(-e/Lt*1.5));return Yt(s,.95)},grind:()=>{const s=Gt(.55),t=new Ke(1700),e=new Se(240,120);for(let n=0;n<s.length;n++){const i=n/s.length,r=zt()<.06?ye()*3:ye()*.35;s[n]=(t.run(r)+e.run(r)*2)*Math.pow(Math.sin(i*Math.PI),.6)}return Yt(s,.8)},door:()=>{const s=Gt(3.4),t=new Ke(420),e=new Se(62,24);for(let n=0;n<2.7*Lt;n++){const i=n/Lt,r=ye()*(.5+.5*fh(i*11));s[n]=(t.run(r)*1.6+e.run(r)*4)*Math.min(1,i*5)}return Ee(s,2.7,.35,170,5),Oe(s,2.7,[[48,.25,1.6],[91,.14,.8]]),Yt(s,.9)},latch:()=>{const s=Gt(.5);return Ee(s,0,.03,2200,1),Oe(s,0,[[310,.05,.6],[820,.05,.5],[2210,.09,.3]]),Ee(s,.13,.05,900,1.1),Yt(s,.7)},horn_hear:()=>{const s=Gt(2.6);for(const[t,e]of[[146.8,1],[293.7,.6],[440.5,.45],[587,.25],[881,.14]])for(let n=0;n<s.length;n++){const i=n/Lt;s[n]+=Math.sin(Ue*t*i+Math.sin(i*29)*.12)*e*Math.min(1,i*9)*Math.exp(-i*1.5)}return Yt(s,.6)},gold:()=>{const s=Gt(1.6);Oe(s,0,[[418,.3,.8],[627,.5,.5],[1130,.4,.4],[1893,.3,.25],[96,.1,1]]);const t=Gt(1.9);for(let e=0;e<.4*Lt;e++)t[e]=s[(.4*Lt|0)-e]*Math.pow(e/(.4*Lt),2)*.9;for(let e=0;e<1.45*Lt;e++)t[e+(.4*Lt|0)]+=s[e];return Yt(t,.75)},unpaid:()=>{const s=Gt(3.5);return Oe(s,0,[[58,1.4,1.2],[61.5,1.3,1.1],[173,.8,.6],[184,.8,.6],[367,.4,.3]]),Yt(s,.9)},drip:()=>{const s=Gt(.4),t=900+zt()*900;for(let e=0;e<s.length;e++){const n=e/Lt;s[e]=Math.sin(Ue*(t+n*2600)*n)*Math.exp(-n*32)+Math.sin(Ue*t*2.1*n)*Math.exp(-n*60)*.3}return Yt(s,.5)},tick:()=>{const s=Gt(1.2);for(let t=0;t<5;t++){const e=zt()*.8;Ee(s,e,.006,5e3,.8,1e3),Oe(s,e,[[1700+zt()*2400,.03,.3]])}return Oe(s,.1,[[66,.2,.5]]),Yt(s,.5)},groan:()=>{const s=Gt(5),t=new Se(70,14),e=new Se(148,20);for(let n=0;n<s.length;n++){const i=n/s.length;n%64===0&&(t.set(74-22*i,14),e.set(150-40*i,20));const r=ye()*Math.pow(Math.sin(i*Math.PI),2);s[n]=t.run(r)*5+e.run(r)*2.4}return Yt(s,.7)},air:()=>{const s=Gt(9),t=new Ke(170),e=new Ke(620),n=new Se(212,26);for(let i=0;i<s.length;i++){const r=i/Lt,a=ye();s[i]=t.run(a)*1.6+e.run(a)*.16+n.run(a)*.5*(.5+.5*Math.sin(r*.7))}return Yt(Xi(s,1.5),.5)},whisper:s=>{const t=["she is early, she is early","say it for me, say it","returned, not yet said","who is that behind you","it is your voice, not mine","three, and one, and two"],e=uc(t[s%t.length],{pitch:80,breath:1,rate:.9});return Yt(e,.45)},heart:()=>{const s=Gt(.8);Oe(s,0,[[46,.07,1.2],[71,.04,.5]]),Oe(s,.24,[[52,.055,.8]]);const t=new Ke(150);for(let e=0;e<s.length;e++)s[e]=t.run(s[e]);return Yt(s,.8)},breath:()=>{const s=Gt(1.7),t=new Se(900,700);for(let e=0;e<s.length;e++){const n=e/s.length;t.set(700+700*Math.sin(n*Math.PI),700),s[e]=t.run(ye())*Math.pow(Math.sin(n*Math.PI),1.5)}return Yt(s,.32)},gasp:()=>{const s=Gt(.7),t=new Se(1500,600);for(let e=0;e<s.length;e++){const n=e/s.length;s[e]=t.run(ye())*Math.pow(1-n,.6)*Math.min(1,n*6)}return Yt(s,.5)},page:()=>{const s=Gt(.5);return Ee(s,0,.2,5200,.6,1400),Ee(s,.12,.25,7e3,.8,2e3),Yt(s,.35)},lift:()=>{const s=Gt(6),t=new Ke(130),e=new Se(94,9);let n=0;for(let i=0;i<s.length;i++){const r=i/Lt;n+=8.5/Lt;let a=ye()*.3;n>1&&(n-=1,a+=5),s[i]=t.run(ye())*1.4+e.run(a)*3+t.run(a)*Math.sin(r*4)*.4}return Yt(Xi(s,.8),.6)},clank:()=>{const s=Gt(1.8);return Ee(s,0,.05,1600,2),Oe(s,0,[[132,.3,1],[347,.4,.6],[702,.3,.4],[1411,.35,.25],[2290,.2,.15]]),Yt(s,.8)},organ:()=>{const s=Gt(8.6),t=[55,65.41,82.41,98,116.54,164.81];for(const n of t)for(const[i,r]of[[1,1],[2,.6],[3,.35],[4,.3],[6,.12],[8,.1]]){const a=1+(zt()-.5)*.005,o=zt()*Ue;for(let l=0;l<s.length;l++){const h=l/Lt;s[l]+=Math.sin(Ue*n*i*a*h+o+Math.sin(h*19+o)*.06)*r}}const e=new Ke(2100);for(let n=0;n<s.length;n++)s[n]=e.run(s[n]+ye()*.5);return Yt(Xi(s,.8),.9)},song:()=>Wo(8.6,[130.8,138.6,196,207.7,261.6],"aouo",{wob:.011}),hum:()=>Wo(9.6,[65.4,98,103.8],"uou",{air:.2}),wind:()=>{const s=Gt(8),t=new Ke(500),e=new Ke(90);for(let n=0;n<s.length;n++){const i=n/Lt;t.set(380+240*Math.sin(i*.8));const r=t.run(ye());s[n]=r-e.run(r)}return Yt(Xi(s,1.4),.4)},bird:()=>{const s=Gt(1.4);let t=.05;for(let e=0;e<4;e++){const n=2600+zt()*1500,i=.07+zt()*.09;for(let r=0;r<i*Lt;r++){const a=r/Lt,o=(t*Lt|0)+r;o<s.length&&(s[o]+=Math.sin(Ue*(n+900*Math.sin(a/i*Math.PI))*a)*Math.sin(a/i*Math.PI)*.4)}t+=i+.05+zt()*.12}return s},static:()=>{const s=Gt(5),t=new Ke(2600),e=new Ke(500);for(let n=0;n<s.length;n++){const i=t.run(ye()*(zt()<.004?5:.5));s[n]=i-e.run(i)}return Yt(Xi(s),.35)}};function fh(s){const t=Math.floor(s),e=s-t,n=i=>{const r=Math.sin(i*127.1)*43758.5;return r-Math.floor(r)};return n(t)+(n(t+1)-n(t))*e}const Xo=(s,t)=>{const e=dh[s];if(!e)throw new Error("no sound "+s);return e(t)};function ph(s,t){const e=Gt(t);for(const[n,i]of[[1,1],[2.003,.32],[2.99,.2],[4.02,.07],[5.4,.05]]){const r=zt()*Ue;for(let a=0;a<e.length;a++){const o=a/Lt,l=Math.min(1,o/.35)*Math.pow(Math.max(0,1-o/t),1.6);e[a]+=Math.sin(Ue*s*n*o+r+.09*Math.sin(Ue*4.7*o))*i*l*(1-.3*n*(o/t)*.3)}}return Yt(e,.5)}function mh(s){const t=Math.max(.05,s*1.15),e=[];for(let n=0;n<2;n++){const i=Gt(t),r=new Ke(6e3);for(let a=0;a<i.length;a++){const o=a/Lt;a%256===0&&r.set(6500*Math.exp(-o/s*2.2)+500),i[a]=r.run(ye())*Math.pow(10,-3*o/s)*Math.min(1,o*90+.1)}for(let a=0;a<7;a++){const o=(.008+zt()*.05*s)*Lt|0;o<i.length&&(i[o]+=(zt()-.5)*1.6)}e.push(i)}return[e[0],e[1]]}const Nr={setPos(){},setGain(){},setRate(){},stop(){},alive:!1};class gh{ctx=null;world;send;inner;hush;hushG;master;leftLP;leftG;leftB;conv=[];which=0;irs=new Map;zoneKey="";bufs=new Map;live=new Set;ear=[0,1.6,0];occT=0;volume=.8;deaf=1;hushed=0;occluded=()=>0;caption=null;start(){if(this.ctx){this.ctx.resume();return}const t=this.ctx=new AudioContext({latencyHint:"interactive"});uh(t.sampleRate),this.master=t.createGain(),this.master.gain.value=this.volume;const e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.attack.value=.004,e.release.value=.22,this.master.connect(e).connect(t.destination);const n=t.createChannelSplitter(2),i=t.createChannelMerger(2),r=t.createGain();r.channelCount=2,r.channelCountMode="explicit",this.leftLP=t.createBiquadFilter(),this.leftLP.type="lowpass",this.leftLP.frequency.value=420,this.leftG=t.createGain(),this.leftB=t.createGain(),r.connect(n),n.connect(this.leftLP,0),this.leftLP.connect(this.leftG).connect(i,0,0),n.connect(this.leftB,0),this.leftB.connect(i,0,0),n.connect(i,1,1),i.connect(this.master),this.setDeaf(this.deaf,0),this.hush=t.createBiquadFilter(),this.hush.type="lowpass",this.hush.frequency.value=2e4,this.hushG=t.createGain(),this.hush.connect(this.hushG).connect(r),this.world=t.createGain(),this.world.connect(this.hush),this.send=t.createGain();for(let a=0;a<2;a++){const o=t.createConvolver(),l=t.createGain();l.gain.value=0,this.send.connect(o),o.connect(l).connect(this.hush),this.conv.push({c:o,g:l})}this.inner=t.createGain(),this.inner.connect(r)}get running(){return this.ctx?.state==="running"}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}setVolume(t){this.volume=t,this.ctx&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}setDeaf(t,e=1){if(this.deaf=t,!this.ctx)return;const n=this.ctx.currentTime,i=Math.max(.01,e/3);this.leftG.gain.setTargetAtTime(t*.42,n,i),this.leftB.gain.setTargetAtTime(1-t,n,i)}setHush(t){if(!this.ctx||Math.abs(t-this.hushed)<.01)return;this.hushed=t;const e=this.ctx.currentTime;this.hush.frequency.setTargetAtTime(t>.5?130:2e4,e,.05),this.hushG.gain.setTargetAtTime(t>.5?.14:1,e,.06)}duck(t,e=.5){this.ctx&&(this.world.gain.setTargetAtTime(t,this.ctx.currentTime,e/3),this.send.gain.setTargetAtTime(t,this.ctx.currentTime,e/3))}setRoom(t,e,n){if(!this.ctx||t===this.zoneKey)return;this.zoneKey=t;const i=this.ctx.currentTime;if(this.conv[this.which].g.gain.setTargetAtTime(0,i,.35),e<=0)return;this.which^=1;let r=this.irs.get(n);if(!r){const[a,o]=mh(n);r=this.ctx.createBuffer(2,a.length,this.ctx.sampleRate),r.getChannelData(0).set(a),r.getChannelData(1).set(o),this.irs.set(n,r)}this.conv[this.which].c.buffer=r,this.conv[this.which].g.gain.setTargetAtTime(e,i,.3)}buffer(t,e){let n=this.bufs.get(t);if(!n){const i=e();n=this.ctx.createBuffer(1,i.length,this.ctx.sampleRate),n.getChannelData(0).set(i),this.bufs.set(t,n)}return n}warm(t){if(this.ctx)for(const[e,n]of t)for(let i=0;i<n;i++)this.buffer(e+i,()=>Xo(e,i))}play(t,e={}){if(!this.ctx)return Nr;const n=e.variants?Math.random()*e.variants|0:0;return this.out(this.buffer(t+n,()=>Xo(t,n)),t+n,e)}say(t,e,n={}){return this.ctx?this.out(this.buffer("say:"+t,()=>uc(t,e)),"say:"+t,n):Nr}tone(t,e,n={}){if(!this.ctx)return Nr;const i=`n${t.toFixed(1)}:${e}`;return this.out(this.buffer(i,()=>ph(t,e)),i,n)}out(t,e,n){const i=this.ctx;if(n.reverse){const u=t;t=this.buffer("rev:"+e,()=>u.getChannelData(0).slice().reverse())}const r=i.createBufferSource();r.buffer=t,r.loop=!!n.loop,r.playbackRate.value=n.rate??1;const a=i.createGain(),o=i.createBiquadFilter();o.type="lowpass",o.frequency.value=n.lowpass??2e4,r.connect(o).connect(a);let l=null;if(n.inner)a.connect(this.inner);else{n.pos?(l=i.createPanner(),l.panningModel="HRTF",l.distanceModel="linear",l.rolloffFactor=0,a.connect(l).connect(this.world)):a.connect(this.world);const u=i.createGain();u.gain.value=n.wet??.6,a.connect(u).connect(this.send)}const h={pos:n.pos?[...n.pos]:null,base:n.gain??1,ref:n.ref??2.4,g:a,lp:o,pan:l,cap:n.lowpass??2e4,user:1,loop:!!n.loop,oc:0,at:-1};this.place(h,0),this.live.add(h);let f=!0;r.onended=()=>{f=!1,this.live.delete(h),a.disconnect(),l?.disconnect()},r.start(i.currentTime+(n.delay??0));const c=this;return{get alive(){return f},setPos(u){h.pos=[u[0],u[1],u[2]]},setRate(u){r.playbackRate.setTargetAtTime(u,i.currentTime,.1)},setGain(u,d=.1){h.user=u,c.place(h,d)},stop(u=.05){f&&(a.gain.cancelScheduledValues(i.currentTime),a.gain.setTargetAtTime(0,i.currentTime,u/3),r.stop(i.currentTime+u+.05))}}}place(t,e){const n=this.ctx.currentTime;let i=t.base*t.user;if(t.pos&&t.pan){const r=Math.hypot(t.pos[0]-this.ear[0],t.pos[1]-this.ear[1],t.pos[2]-this.ear[2]);(n-t.at>.28||t.at<0)&&(t.at=n-Math.random()*.08,t.oc=r>.8?this.occluded(this.ear,t.pos):0);const a=t.oc;i*=t.ref/(t.ref+Math.max(0,r-1))*(1-a*.5);const o=Math.min(t.cap,a>0?900-350*a:2e4/(1+r*.06));if(e?t.lp.frequency.setTargetAtTime(o,n,e):t.lp.frequency.value=o,t.pan.positionX){const l=t.pan;l.positionX.setTargetAtTime(t.pos[0],n,.02),l.positionY.setTargetAtTime(t.pos[1],n,.02),l.positionZ.setTargetAtTime(t.pos[2],n,.02),e||(l.positionX.value=t.pos[0],l.positionY.value=t.pos[1],l.positionZ.value=t.pos[2])}}e?t.g.gain.setTargetAtTime(i,n,e):t.g.gain.value=i}listen(t,e,n){if(!this.ctx)return;this.ear=t;const i=this.ctx.listener,r=this.ctx.currentTime;if(i.positionX?(i.positionX.setTargetAtTime(t[0],r,.015),i.positionY.setTargetAtTime(t[1],r,.015),i.positionZ.setTargetAtTime(t[2],r,.015),i.forwardX.setTargetAtTime(e[0],r,.015),i.forwardY.setTargetAtTime(e[1],r,.015),i.forwardZ.setTargetAtTime(e[2],r,.015)):(i.setPosition(...t),i.setOrientation(...e,0,1,0)),this.occT-=n,this.occT<=0){this.occT=.09;for(const a of this.live)a.pos&&this.place(a,.06)}}}const J=new gh;function lr(s,t=.5){return{title:[[146.8,0,6],[146.8,1.6,6],[138.6,3.2,8],[110,7.2,9],[174.6,11.4,7],[164.8,13,10],[73.4,0,14]],reveal:[[73.4,0,9],[77.8,.3,9],[220,1.2,5],[233.1,2,6],[311.1,3.2,7]],end:[[146.8,0,7],[146.8,1.8,7],[174.6,3.6,8],[220,7.4,9],[196,11.2,8],[174.6,13.4,12],[73.4,0,12],[87.3,11,14]],dread:[[55,0,10],[58.3,1.5,10],[116.5,4,7]]}[s].map(([n,i,r])=>J.tone(n,r,{gain:t,delay:i,wet:1}))}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const po="170",vh=0,qo=1,_h=2,dc=1,fc=2,Hn=3,$n=0,Je=1,Rn=2,hi=0,Ki=1,bs=2,Yo=3,$o=4,xh=5,wi=100,Mh=101,yh=102,wh=103,Sh=104,bh=200,Eh=201,Th=202,Ah=203,Ea=204,Ta=205,Rh=206,Ch=207,Ph=208,Lh=209,Dh=210,Ih=211,Uh=212,Nh=213,Fh=214,Aa=0,Ra=1,Ca=2,Ji=3,Pa=4,La=5,Da=6,Ia=7,pc=0,Oh=1,kh=2,qn=0,zh=1,Bh=2,Hh=3,Gh=4,Vh=5,Wh=6,Xh=7,mc=300,Qi=301,ts=302,Ua=303,Na=304,Tr=306,_r=1e3,bi=1001,Fa=1002,an=1003,qh=1004,Us=1005,Sn=1006,Fr=1007,ci=1008,Ln=1009,gc=1010,vc=1011,Es=1012,mo=1013,ui=1014,Wn=1015,di=1016,go=1017,vo=1018,es=1020,_c=35902,xc=1021,Mc=1022,dn=1023,yc=1024,wc=1025,ji=1026,ns=1027,Sc=1028,_o=1029,bc=1030,xo=1031,Mo=1033,cr=33776,hr=33777,ur=33778,dr=33779,Oa=35840,ka=35841,za=35842,Ba=35843,Ha=36196,Ga=37492,Va=37496,Wa=37808,Xa=37809,qa=37810,Ya=37811,$a=37812,Ka=37813,ja=37814,Za=37815,Ja=37816,Qa=37817,to=37818,eo=37819,no=37820,io=37821,fr=36492,so=36494,ro=36495,Ec=36283,ao=36284,oo=36285,lo=36286,Yh=3200,$h=3201,Tc=0,Kh=1,oi="",rn="srgb",Ei="srgb-linear",Ar="linear",he="srgb",Ri=7680,Ko=519,jh=512,Zh=513,Jh=514,Ac=515,Qh=516,tu=517,eu=518,nu=519,jo=35044,Zo="300 es",Xn=2e3,xr=2001;class rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Or=Math.PI/180,Mr=180/Math.PI;function Cs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ze(s,t,e){return Math.max(t,Math.min(e,s))}function iu(s,t){return(s%t+t)%t}function kr(s,t,e){return(1-e)*s+e*t}function us(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,n,i,r,a,o,l,h){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h)}set(t,e,n,i,r,a,o,l,h){const f=this.elements;return f[0]=t,f[1]=i,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],f=n[4],c=n[7],u=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],_=i[1],M=i[4],x=i[7],A=i[2],E=i[5],T=i[8];return r[0]=a*v+o*_+l*A,r[3]=a*g+o*M+l*E,r[6]=a*p+o*x+l*T,r[1]=h*v+f*_+c*A,r[4]=h*g+f*M+c*E,r[7]=h*p+f*x+c*T,r[2]=u*v+d*_+m*A,r[5]=u*g+d*M+m*E,r[8]=u*p+d*x+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*l+i*r*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8],c=f*a-o*h,u=o*l-f*r,d=h*r-a*l,m=e*c+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=c*v,t[1]=(i*h-f*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(f*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zr.makeScale(t,e)),this}rotate(t){return this.premultiply(zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new Ft;function Rc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function su(){const s=yr("canvas");return s.style.display="block",s}const Jo={};function Ms(s){s in Jo||(Jo[s]=!0,console.warn(s))}function ru(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function au(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ou(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Ar:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Qo=[.64,.33,.3,.6,.15,.06],tl=[.2126,.7152,.0722],el=[.3127,.329],nl=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[Ei]:{primaries:Qo,whitePoint:el,transfer:Ar,toXYZ:nl,fromXYZ:il,luminanceCoefficients:tl,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:Qo,whitePoint:el,transfer:he,toXYZ:nl,fromXYZ:il,luminanceCoefficients:tl,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});let Ci;class lu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=yr("canvas")),Ci.width=t.width,Ci.height=t.height;const n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cu=0;class Cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Br(i[a].image)):r.push(Br(i[a]))}else r=Br(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Br(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hu=0;class Ye extends rs{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=bi,i=bi,r=Sn,a=ci,o=dn,l=Ln,h=Ye.DEFAULT_ANISOTROPY,f=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Cs(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _r:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _r:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=mc;Ye.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,i=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,h=l[0],f=l[4],c=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(c-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(c+v)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(h+1)/2,x=(d+1)/2,A=(p+1)/2,E=(f+u)/4,T=(c+v)/4,C=(m+g)/4;return M>x&&M>A?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=E/n,r=T/n):x>A?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=C/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=C/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(c-v)*(c-v)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(c-v)/_,this.z=(u-f)/_,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uu extends rs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ye(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Cc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends uu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Pc extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class du extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=an,this.minFilter=an,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],f=n[i+2],c=n[i+3];const u=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=f,t[e+3]=c;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(c!==v||l!==u||h!==d||f!==m){let g=1-o;const p=l*u+h*d+f*m+c*v,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const A=Math.sqrt(M),E=Math.atan2(A,p*_);g=Math.sin(g*E)/A,o=Math.sin(o*E)/A}const x=o*_;if(l=l*g+u*x,h=h*g+d*x,f=f*g+m*x,c=c*g+v*x,g===1-o){const A=1/Math.sqrt(l*l+h*h+f*f+c*c);l*=A,h*=A,f*=A,c*=A}}t[e]=l,t[e+1]=h,t[e+2]=f,t[e+3]=c}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],h=n[i+2],f=n[i+3],c=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+f*c+l*d-h*u,t[e+1]=l*m+f*u+h*c-o*d,t[e+2]=h*m+f*d+o*u-l*c,t[e+3]=f*m-o*c-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),f=o(i/2),c=o(r/2),u=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*f*c+h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c-u*d*m;break;case"YXZ":this._x=u*f*c+h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c+u*d*m;break;case"ZXY":this._x=u*f*c-h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c-u*d*m;break;case"ZYX":this._x=u*f*c-h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c+u*d*m;break;case"YZX":this._x=u*f*c+h*d*m,this._y=h*d*c+u*f*m,this._z=h*f*m-u*d*c,this._w=h*f*c-u*d*m;break;case"XZY":this._x=u*f*c-h*d*m,this._y=h*d*c-u*f*m,this._z=h*f*m+u*d*c,this._w=h*f*c+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],f=e[6],c=e[10],u=n+o+c;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-h)*d,this._z=(a-i)*d}else if(n>o&&n>c){const d=2*Math.sqrt(1+n-o-c);this._w=(f-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+h)/d}else if(o>c){const d=2*Math.sqrt(1+o-n-c);this._w=(r-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+f)/d}else{const d=2*Math.sqrt(1+c-n-o);this._w=(a-i)/d,this._x=(r+h)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+i*h-r*l,this._y=i*f+a*l+r*o-n*h,this._z=r*f+a*h+n*l-i*o,this._w=a*f-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),f=Math.atan2(h,o),c=Math.sin((1-e)*f)/h,u=Math.sin(e*f)/h;return this._w=a*c+this._w*u,this._x=n*c+this._x*u,this._y=i*c+this._y*u,this._z=r*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),f=2*(o*e-r*i),c=2*(r*n-a*e);return this.x=e+l*h+a*c-o*f,this.y=n+l*f+o*h-r*c,this.z=i+l*c+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hr.copy(this).projectOnVector(t),this.sub(Hr)}reflect(t){return this.sub(Hr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hr=new P,sl=new Cn;class Ps{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ns.copy(n.boundingBox)),Ns.applyMatrix4(t.matrixWorld),this.union(Ns)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),Fs.subVectors(this.max,ds),Pi.subVectors(t.a,ds),Li.subVectors(t.b,ds),Di.subVectors(t.c,ds),Qn.subVectors(Li,Pi),ti.subVectors(Di,Li),pi.subVectors(Pi,Di);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-pi.z,pi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,pi.z,0,-pi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-pi.y,pi.x,0];return!Gr(e,Pi,Li,Di,Fs)||(e=[1,0,0,0,1,0,0,0,1],!Gr(e,Pi,Li,Di,Fs))?!1:(Os.crossVectors(Qn,ti),e=[Os.x,Os.y,Os.z],Gr(e,Pi,Li,Di,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new P,new P,new P,new P,new P,new P,new P,new P],vn=new P,Ns=new Ps,Pi=new P,Li=new P,Di=new P,Qn=new P,ti=new P,pi=new P,ds=new P,Fs=new P,Os=new P,mi=new P;function Gr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){mi.fromArray(s,r);const o=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),l=t.dot(mi),h=e.dot(mi),f=n.dot(mi);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}const fu=new Ps,fs=new P,Vr=new P;class Rr{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);const e=fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(Vr)),this.expandByPoint(fs.copy(t.center).sub(Vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new P,Wr=new P,ks=new P,ei=new P,Xr=new P,zs=new P,qr=new P;class Lc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wr.copy(t).add(e).multiplyScalar(.5),ks.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(Wr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ks),o=ei.dot(this.direction),l=-ei.dot(ks),h=ei.lengthSq(),f=Math.abs(1-a*a);let c,u,d,m;if(f>0)if(c=a*l-o,u=a*o-l,m=r*f,c>=0)if(u>=-m)if(u<=m){const v=1/f;c*=v,u*=v,d=c*(c+a*u+2*o)+u*(a*c+u+2*l)+h}else u=r,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u=-r,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u<=-m?(c=Math.max(0,-(-a*r+o)),u=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+u*(u+2*l)+h):u<=m?(c=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(c=Math.max(0,-(a*r+o)),u=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+u*(u+2*l)+h);else u=a>0?-r:r,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),i&&i.copy(Wr).addScaledVector(ks,u),d}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),i=On.dot(On)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const h=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,i=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,i=(t.min.x-u.x)*h),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),c>=0?(o=(t.min.z-u.z)*c,l=(t.max.z-u.z)*c):(o=(t.max.z-u.z)*c,l=(t.min.z-u.z)*c),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,i,r){Xr.subVectors(e,t),zs.subVectors(n,t),qr.crossVectors(Xr,zs);let a=this.direction.dot(qr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,t);const l=o*this.direction.dot(zs.crossVectors(ei,zs));if(l<0)return null;const h=o*this.direction.dot(Xr.cross(ei));if(h<0||l+h>a)return null;const f=-o*ei.dot(qr);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,n,i,r,a,o,l,h,f,c,u,d,m,v,g){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h,f,c,u,d,m,v,g)}set(t,e,n,i,r,a,o,l,h,f,c,u,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=f,p[10]=c,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ii.setFromMatrixColumn(t,0).length(),r=1/Ii.setFromMatrixColumn(t,1).length(),a=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),f=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){const u=a*f,d=a*c,m=o*f,v=o*c;e[0]=l*f,e[4]=-l*c,e[8]=h,e[1]=d+m*h,e[5]=u-v*h,e[9]=-o*l,e[2]=v-u*h,e[6]=m+d*h,e[10]=a*l}else if(t.order==="YXZ"){const u=l*f,d=l*c,m=h*f,v=h*c;e[0]=u+v*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*c,e[5]=a*f,e[9]=-o,e[2]=d*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*f,d=l*c,m=h*f,v=h*c;e[0]=u-v*o,e[4]=-a*c,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*f,e[9]=v-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*f,d=a*c,m=o*f,v=o*c;e[0]=l*f,e[4]=m*h-d,e[8]=u*h+v,e[1]=l*c,e[5]=v*h+u,e[9]=d*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*h,m=o*l,v=o*h;e[0]=l*f,e[4]=v-u*c,e[8]=m*c+d,e[1]=c,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=d*c+m,e[10]=u-v*c}else if(t.order==="XZY"){const u=a*l,d=a*h,m=o*l,v=o*h;e[0]=l*f,e[4]=-c,e[8]=h*f,e[1]=u*c+v,e[5]=a*f,e[9]=d*c-m,e[2]=m*c-d,e[6]=o*f,e[10]=v*c+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pu,t,mu)}lookAt(t,e,n){const i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ni.crossVectors(n,tn),ni.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ni.crossVectors(n,tn)),ni.normalize(),Bs.crossVectors(tn,ni),i[0]=ni.x,i[4]=Bs.x,i[8]=tn.x,i[1]=ni.y,i[5]=Bs.y,i[9]=tn.y,i[2]=ni.z,i[6]=Bs.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],f=n[1],c=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],M=n[7],x=n[11],A=n[15],E=i[0],T=i[4],C=i[8],S=i[12],y=i[1],L=i[5],I=i[9],D=i[13],N=i[2],V=i[6],W=i[10],tt=i[14],X=i[3],rt=i[7],ht=i[11],gt=i[15];return r[0]=a*E+o*y+l*N+h*X,r[4]=a*T+o*L+l*V+h*rt,r[8]=a*C+o*I+l*W+h*ht,r[12]=a*S+o*D+l*tt+h*gt,r[1]=f*E+c*y+u*N+d*X,r[5]=f*T+c*L+u*V+d*rt,r[9]=f*C+c*I+u*W+d*ht,r[13]=f*S+c*D+u*tt+d*gt,r[2]=m*E+v*y+g*N+p*X,r[6]=m*T+v*L+g*V+p*rt,r[10]=m*C+v*I+g*W+p*ht,r[14]=m*S+v*D+g*tt+p*gt,r[3]=_*E+M*y+x*N+A*X,r[7]=_*T+M*L+x*V+A*rt,r[11]=_*C+M*I+x*W+A*ht,r[15]=_*S+M*D+x*tt+A*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],f=t[2],c=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*c-i*h*c-r*o*u+n*h*u+i*o*d-n*l*d)+v*(+e*l*d-e*h*u+r*a*u-i*a*d+i*h*f-r*l*f)+g*(+e*h*c-e*o*d-r*a*c+n*a*d+r*o*f-n*h*f)+p*(-i*o*f-e*l*c+e*o*u+i*a*c-n*a*u+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8],c=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=c*g*h-v*u*h+v*l*d-o*g*d-c*l*p+o*u*p,M=m*u*h-f*g*h-m*l*d+a*g*d+f*l*p-a*u*p,x=f*v*h-m*c*h+m*o*d-a*v*d-f*o*p+a*c*p,A=m*c*l-f*v*l-m*o*u+a*v*u+f*o*g-a*c*g,E=e*_+n*M+i*x+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=_*T,t[1]=(v*u*r-c*g*r-v*i*d+n*g*d+c*i*p-n*u*p)*T,t[2]=(o*g*r-v*l*r+v*i*h-n*g*h-o*i*p+n*l*p)*T,t[3]=(c*l*r-o*u*r-c*i*h+n*u*h+o*i*d-n*l*d)*T,t[4]=M*T,t[5]=(f*g*r-m*u*r+m*i*d-e*g*d-f*i*p+e*u*p)*T,t[6]=(m*l*r-a*g*r-m*i*h+e*g*h+a*i*p-e*l*p)*T,t[7]=(a*u*r-f*l*r+f*i*h-e*u*h-a*i*d+e*l*d)*T,t[8]=x*T,t[9]=(m*c*r-f*v*r-m*n*d+e*v*d+f*n*p-e*c*p)*T,t[10]=(a*v*r-m*o*r+m*n*h-e*v*h-a*n*p+e*o*p)*T,t[11]=(f*o*r-a*c*r-f*n*h+e*c*h+a*n*d-e*o*d)*T,t[12]=A*T,t[13]=(f*v*i-m*c*i+m*n*u-e*v*u-f*n*g+e*c*g)*T,t[14]=(m*o*i-a*v*i-m*n*l+e*v*l+a*n*g-e*o*g)*T,t[15]=(a*c*i-f*o*i+f*n*l-e*c*l-a*n*u+e*o*u)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,f*o+n,f*l-i*a,0,h*l-i*o,f*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,f=a+a,c=o+o,u=r*h,d=r*f,m=r*c,v=a*f,g=a*c,p=o*c,_=l*h,M=l*f,x=l*c,A=n.x,E=n.y,T=n.z;return i[0]=(1-(v+p))*A,i[1]=(d+x)*A,i[2]=(m-M)*A,i[3]=0,i[4]=(d-x)*E,i[5]=(1-(u+p))*E,i[6]=(g+_)*E,i[7]=0,i[8]=(m+M)*T,i[9]=(g-_)*T,i[10]=(1-(u+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ii.set(i[0],i[1],i[2]).length();const a=Ii.set(i[4],i[5],i[6]).length(),o=Ii.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],_n.copy(this);const h=1/r,f=1/a,c=1/o;return _n.elements[0]*=h,_n.elements[1]*=h,_n.elements[2]*=h,_n.elements[4]*=f,_n.elements[5]*=f,_n.elements[6]*=f,_n.elements[8]*=c,_n.elements[9]*=c,_n.elements[10]*=c,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Xn){const l=this.elements,h=2*r/(e-t),f=2*r/(n-i),c=(e+t)/(e-t),u=(n+i)/(n-i);let d,m;if(o===Xn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===xr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Xn){const l=this.elements,h=1/(e-t),f=1/(n-i),c=1/(a-r),u=(e+t)*h,d=(n+i)*f;let m,v;if(o===Xn)m=(a+r)*c,v=-2*c;else if(o===xr)m=r*c,v=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ii=new P,_n=new $t,pu=new P(0,0,0),mu=new P(1,1,1),ni=new P,Bs=new P,tn=new P,rl=new $t,al=new Cn;class fn{constructor(t=0,e=0,n=0,i=fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],f=i[9],c=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return al.setFromEuler(this),this.setFromQuaternion(al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fn.DEFAULT_ORDER="XYZ";class Dc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gu=0;const ol=new P,Ui=new Cn,kn=new $t,Hs=new P,ps=new P,vu=new P,_u=new Cn,ll=new P(1,0,0),cl=new P(0,1,0),hl=new P(0,0,1),ul={type:"added"},xu={type:"removed"},Ni={type:"childadded",child:null},Yr={type:"childremoved",child:null};class Fe extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new P,e=new fn,n=new Cn,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Ft}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(hl,t)}translateOnAxis(t,e){return ol.copy(t).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hs.copy(t):Hs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(ps,Hs,this.up):kn.lookAt(Hs,ps,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),Ui.setFromRotationMatrix(kn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ul),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xu),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ul),Ni.child=t,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,_u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){const c=l[h];r(t.shapes,c)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),f=a(t.images),c=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),c.length>0&&(n.shapes=c),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const h in o){const f=o[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Fe.DEFAULT_UP=new P(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new P,zn=new P,$r=new P,Bn=new P,Fi=new P,Oi=new P,dl=new P,Kr=new P,jr=new P,Zr=new P,Jr=new te,Qr=new te,ta=new te;class wn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xn.subVectors(t,e),i.cross(xn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){xn.subVectors(i,e),zn.subVectors(n,e),$r.subVectors(t,e);const a=xn.dot(xn),o=xn.dot(zn),l=xn.dot($r),h=zn.dot(zn),f=zn.dot($r),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;const u=1/c,d=(h*l-o*f)*u,m=(a*f-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Jr.setScalar(0),Qr.setScalar(0),ta.setScalar(0),Jr.fromBufferAttribute(t,e),Qr.fromBufferAttribute(t,n),ta.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Jr,r.x),a.addScaledVector(Qr,r.y),a.addScaledVector(ta,r.z),a}static isFrontFacing(t,e,n,i){return xn.subVectors(n,e),zn.subVectors(t,e),xn.cross(zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),xn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Fi.subVectors(i,n),Oi.subVectors(r,n),Kr.subVectors(t,n);const l=Fi.dot(Kr),h=Oi.dot(Kr);if(l<=0&&h<=0)return e.copy(n);jr.subVectors(t,i);const f=Fi.dot(jr),c=Oi.dot(jr);if(f>=0&&c<=f)return e.copy(i);const u=l*c-f*h;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(Fi,a);Zr.subVectors(t,r);const d=Fi.dot(Zr),m=Oi.dot(Zr);if(m>=0&&d<=m)return e.copy(r);const v=d*h-l*m;if(v<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(Oi,o);const g=f*m-d*c;if(g<=0&&c-f>=0&&d-m>=0)return dl.subVectors(r,i),o=(c-f)/(c-f+(d-m)),e.copy(i).addScaledVector(dl,o);const p=1/(g+v+u);return a=v*p,o=u*p,e.copy(n).addScaledVector(Fi,a).addScaledVector(Oi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function ea(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=iu(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ea(a,r,t+1/3),this.g=ea(a,r,t),this.b=ea(a,r,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){const n=Ic[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ne.fromWorkingColorSpace(We.copy(this),t),Math.round(ze(We.r*255,0,255))*65536+Math.round(ze(We.g*255,0,255))*256+Math.round(ze(We.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(We.copy(this),e);const n=We.r,i=We.g,r=We.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,h;const f=(o+a)/2;if(o===a)l=0,h=0;else{const c=a-o;switch(h=f<=.5?c/(a+o):c/(2-a-o),a){case n:l=(i-r)/c+(i<r?6:0);break;case i:l=(r-n)/c+2;break;case r:l=(n-i)/c+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=rn){ne.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Gs);const n=kr(ii.h,Gs.h,e),i=kr(ii.s,Gs.s,e),r=kr(ii.l,Gs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new Pt;Pt.NAMES=Ic;let Mu=0;class as extends rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Cs(),this.name="",this.blending=Ki,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Ta,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ko,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ea&&(n.blendSrc=this.blendSrc),this.blendDst!==Ta&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ko&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Uc extends as{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new P,Vs=new dt;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jo,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vs.fromBufferAttribute(this,e),Vs.applyMatrix3(t),this.setXY(e,Vs.x,Vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jo&&(t.usage=this.usage),t}}class fl extends we{constructor(t,e,n){super(new Uint8Array(t),e,n)}}class Nc extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fc extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yu=0;const cn=new $t,na=new Fe,ki=new P,en=new Ps,ms=new Ps,De=new P;class Ae extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rc(t)?Fc:Nc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return na.lookAt(t),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(en.min,ms.min),en.expandByPoint(De),De.addVectors(en.max,ms.max),en.expandByPoint(De)):(en.expandByPoint(ms.min),en.expandByPoint(ms.max))}en.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)De.fromBufferAttribute(o,h),l&&(ki.fromBufferAttribute(t,h),De.add(ki)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;const h=new P,f=new P,c=new P,u=new dt,d=new dt,m=new dt,v=new P,g=new P;function p(C,S,y){h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,S),c.fromBufferAttribute(n,y),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),f.sub(h),c.sub(h),d.sub(u),m.sub(u);const L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(c,-d.y).multiplyScalar(L),g.copy(c).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(L),o[C].add(v),o[S].add(v),o[y].add(v),l[C].add(g),l[S].add(g),l[y].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,S=_.length;C<S;++C){const y=_[C],L=y.start,I=y.count;for(let D=L,N=L+I;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new P,x=new P,A=new P,E=new P;function T(C){A.fromBufferAttribute(i,C),E.copy(A);const S=o[C];M.copy(S),M.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(E,S);const L=x.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,L)}for(let C=0,S=_.length;C<S;++C){const y=_[C],L=y.start,I=y.count;for(let D=L,N=L+I;D<N;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new P,r=new P,a=new P,o=new P,l=new P,h=new P,f=new P,c=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),c.subVectors(i,r),f.cross(c),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,g),o.add(f),l.add(f),h.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),c.subVectors(i,r),f.cross(c),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){const h=o.array,f=o.itemSize,c=o.normalized,u=new h.constructor(l.length*f);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let p=0;p<f;p++)u[m++]=h[d++]}return new we(u,f,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let f=0,c=h.length;f<c;f++){const u=h[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],f=[];for(let c=0,u=h.length;c<u;c++){const d=h[c];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const f=i[h];this.setAttribute(h,f.clone(e))}const r=t.morphAttributes;for(const h in r){const f=[],c=r[h];for(let u=0,d=c.length;u<d;u++)f.push(c[u].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,f=a.length;h<f;h++){const c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pl=new $t,gi=new Lc,Ws=new Rr,ml=new P,Xs=new P,qs=new P,Ys=new P,ia=new P,$s=new P,gl=new P,Ks=new P;class qt extends Fe{constructor(t=new Ae,e=new Uc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){$s.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const f=o[l],c=r[l];f!==0&&(ia.fromBufferAttribute(c,t),a?$s.addScaledVector(ia,f):$s.addScaledVector(ia.sub(e),f))}e.add($s)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(Ws.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Ws,ml)===null||gi.origin.distanceToSquared(ml)>(t.far-t.near)**2))&&(pl.copy(r).invert(),gi.copy(t.ray).applyMatrix4(pl),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,c=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,A=M;x<A;x+=3){const E=o.getX(x),T=o.getX(x+1),C=o.getX(x+2);i=js(this,p,t,n,h,f,c,E,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);i=js(this,a,t,n,h,f,c,_,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,A=M;x<A;x+=3){const E=x,T=x+1,C=x+2;i=js(this,p,t,n,h,f,c,E,T,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=g,M=g+1,x=g+2;i=js(this,a,t,n,h,f,c,_,M,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function wu(s,t,e,n,i,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===$n,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Ks);return h<e.near||h>e.far?null:{distance:h,point:Ks.clone(),object:s}}function js(s,t,e,n,i,r,a,o,l,h){s.getVertexPosition(o,Xs),s.getVertexPosition(l,qs),s.getVertexPosition(h,Ys);const f=wu(s,t,e,n,Xs,qs,Ys,gl);if(f){const c=new P;wn.getBarycoord(gl,Xs,qs,Ys,c),i&&(f.uv=wn.getInterpolatedAttribute(i,o,l,h,c,new dt)),r&&(f.uv1=wn.getInterpolatedAttribute(r,o,l,h,c,new dt)),a&&(f.normal=wn.getInterpolatedAttribute(a,o,l,h,c,new P),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a:o,b:l,c:h,normal:new P,materialIndex:0};wn.getNormal(Xs,qs,Ys,u.normal),f.face=u,f.barycoord=c}return f}class Ti extends Ae{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],f=[],c=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(c,2));function m(v,g,p,_,M,x,A,E,T,C,S){const y=x/T,L=A/C,I=x/2,D=A/2,N=E/2,V=T+1,W=C+1;let tt=0,X=0;const rt=new P;for(let ht=0;ht<W;ht++){const gt=ht*L-D;for(let Dt=0;Dt<V;Dt++){const jt=Dt*y-I;rt[v]=jt*_,rt[g]=gt*M,rt[p]=N,h.push(rt.x,rt.y,rt.z),rt[v]=0,rt[g]=0,rt[p]=E>0?1:-1,f.push(rt.x,rt.y,rt.z),c.push(Dt/T),c.push(1-ht/C),tt+=1}}for(let ht=0;ht<C;ht++)for(let gt=0;gt<T;gt++){const Dt=u+gt+V*ht,jt=u+gt+V*(ht+1),Y=u+(gt+1)+V*(ht+1),Q=u+(gt+1)+V*ht;l.push(Dt,jt,Q),l.push(jt,Y,Q),X+=6}o.addGroup(d,X,S),d+=X,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function is(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(s){const t={};for(let e=0;e<s.length;e++){const n=is(s[e]);for(const i in n)t[i]=n[i]}return t}function Su(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Oc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const kc={clone:is,merge:$e};var bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends as{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bu,this.fragmentShader=Eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zc extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new P,vl=new dt,_l=new dt;class Xe extends zc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,vl,_l),e.subVectors(_l,vl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Or*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const zi=-90,Bi=1;class Tu extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xe(zi,Bi,t,e);i.layers=this.layers,this.add(i);const r=new Xe(zi,Bi,t,e);r.layers=this.layers,this.add(r);const a=new Xe(zi,Bi,t,e);a.layers=this.layers,this.add(a);const o=new Xe(zi,Bi,t,e);o.layers=this.layers,this.add(o);const l=new Xe(zi,Bi,t,e);l.layers=this.layers,this.add(l);const h=new Xe(zi,Bi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,f]=this.children,c=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,f),t.setRenderTarget(c,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Bc extends Ye{constructor(t,e,n,i,r,a,o,l,h,f){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,i,r,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Au extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ti(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:hi});r.uniforms.tEquirect.value=e;const a=new qt(i,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=Sn),new Tu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const sa=new P,Ru=new P,Cu=new Ft;class ai{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=sa.subVectors(n,e).cross(Ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(sa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Cu.getNormalMatrix(t),i=this.coplanarPoint(sa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new Rr,Zs=new P;class yo{constructor(t=new ai,e=new ai,n=new ai,i=new ai,r=new ai,a=new ai){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],h=i[4],f=i[5],c=i[6],u=i[7],d=i[8],m=i[9],v=i[10],g=i[11],p=i[12],_=i[13],M=i[14],x=i[15];if(n[0].setComponents(l-r,u-h,g-d,x-p).normalize(),n[1].setComponents(l+r,u+h,g+d,x+p).normalize(),n[2].setComponents(l+a,u+f,g+m,x+_).normalize(),n[3].setComponents(l-a,u-f,g-m,x-_).normalize(),n[4].setComponents(l-o,u-c,g-v,x-M).normalize(),e===Xn)n[5].setComponents(l+o,u+c,g+v,x+M).normalize();else if(e===xr)n[5].setComponents(o,c,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Zs.x=i.normal.x>0?t.max.x:t.min.x,Zs.y=i.normal.y>0?t.max.y:t.min.y,Zs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Pu(s){const t=new WeakMap;function e(o,l){const h=o.array,f=o.usage,c=h.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,h,f),o.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,l,h){const f=l.array,c=l.updateRanges;if(s.bindBuffer(h,o),c.length===0)s.bufferSubData(h,0,f);else{c.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<c.length;d++){const m=c[u],v=c[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,c[u]=v)}c.length=u+1;for(let d=0,m=c.length;d<m;d++){const v=c[d];s.bufferSubData(h,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:r,update:a}}class os extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,f=l+1,c=t/o,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<f;p++){const _=p*u-a;for(let M=0;M<h;M++){const x=M*c-r;m.push(x,-_,0),v.push(0,0,1),g.push(M/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const M=_+h*p,x=_+h*(p+1),A=_+1+h*(p+1),E=_+1+h*p;d.push(M,x,E),d.push(x,A,E)}this.setIndex(d),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.width,t.height,t.widthSegments,t.heightSegments)}}var Lu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Du=`#ifdef USE_ALPHAHASH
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
#endif`,Iu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ou=`#ifdef USE_AOMAP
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
#endif`,ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zu=`#ifdef USE_BATCHING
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
#endif`,Bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wu=`#ifdef USE_IRIDESCENCE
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
#endif`,Xu=`#ifdef USE_BUMPMAP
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,td=`#define PI 3.141592653589793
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
} // validated`,ed=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nd=`vec3 transformedNormal = objectNormal;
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
#endif`,id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,od="gl_FragColor = linearToOutputTexel( gl_FragColor );",ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ud=`#ifdef USE_ENVMAP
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
#endif`,dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_d=`#ifdef USE_GRADIENTMAP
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
}`,xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Md=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wd=`uniform bool receiveShadow;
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
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Td=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rd=`PhysicalMaterial material;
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
#endif`,Cd=`struct PhysicalMaterial {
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
}`,Pd=`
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Id=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Od=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bd=`#if defined( USE_POINTS_UV )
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
#endif`,Hd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`#ifdef USE_MORPHTARGETS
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
#endif`,Yd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qd=`#ifdef USE_NORMALMAP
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
#endif`,tf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,of=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gf=`float getShadowMask() {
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
}`,vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_f=`#ifdef USE_SKINNING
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
#endif`,xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mf=`#ifdef USE_SKINNING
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
#endif`,yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ef=`#ifdef USE_TRANSMISSION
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
#endif`,Tf=`#ifdef USE_TRANSMISSION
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Df=`uniform sampler2D t2D;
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ff=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`#include <common>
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
}`,kf=`#if DEPTH_PACKING == 3200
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
}`,zf=`#define DISTANCE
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
}`,Bf=`#define DISTANCE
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`uniform float scale;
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Xf=`#include <common>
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
}`,qf=`uniform vec3 diffuse;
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
}`,Yf=`#define LAMBERT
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
}`,$f=`#define LAMBERT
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
}`,Kf=`#define MATCAP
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
}`,jf=`#define MATCAP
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
}`,Zf=`#define NORMAL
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
}`,Jf=`#define NORMAL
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
}`,Qf=`#define PHONG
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
}`,tp=`#define PHONG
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
}`,ep=`#define STANDARD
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
}`,np=`#define STANDARD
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
}`,ip=`#define TOON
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
}`,sp=`#define TOON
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
}`,rp=`uniform float size;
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
}`,ap=`uniform vec3 diffuse;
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
}`,op=`#include <common>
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
}`,lp=`uniform vec3 color;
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
}`,cp=`uniform float rotation;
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
}`,hp=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Lu,alphahash_pars_fragment:Du,alphamap_fragment:Iu,alphamap_pars_fragment:Uu,alphatest_fragment:Nu,alphatest_pars_fragment:Fu,aomap_fragment:Ou,aomap_pars_fragment:ku,batching_pars_vertex:zu,batching_vertex:Bu,begin_vertex:Hu,beginnormal_vertex:Gu,bsdfs:Vu,iridescence_fragment:Wu,bumpmap_pars_fragment:Xu,clipping_planes_fragment:qu,clipping_planes_pars_fragment:Yu,clipping_planes_pars_vertex:$u,clipping_planes_vertex:Ku,color_fragment:ju,color_pars_fragment:Zu,color_pars_vertex:Ju,color_vertex:Qu,common:td,cube_uv_reflection_fragment:ed,defaultnormal_vertex:nd,displacementmap_pars_vertex:id,displacementmap_vertex:sd,emissivemap_fragment:rd,emissivemap_pars_fragment:ad,colorspace_fragment:od,colorspace_pars_fragment:ld,envmap_fragment:cd,envmap_common_pars_fragment:hd,envmap_pars_fragment:ud,envmap_pars_vertex:dd,envmap_physical_pars_fragment:Sd,envmap_vertex:fd,fog_vertex:pd,fog_pars_vertex:md,fog_fragment:gd,fog_pars_fragment:vd,gradientmap_pars_fragment:_d,lightmap_pars_fragment:xd,lights_lambert_fragment:Md,lights_lambert_pars_fragment:yd,lights_pars_begin:wd,lights_toon_fragment:bd,lights_toon_pars_fragment:Ed,lights_phong_fragment:Td,lights_phong_pars_fragment:Ad,lights_physical_fragment:Rd,lights_physical_pars_fragment:Cd,lights_fragment_begin:Pd,lights_fragment_maps:Ld,lights_fragment_end:Dd,logdepthbuf_fragment:Id,logdepthbuf_pars_fragment:Ud,logdepthbuf_pars_vertex:Nd,logdepthbuf_vertex:Fd,map_fragment:Od,map_pars_fragment:kd,map_particle_fragment:zd,map_particle_pars_fragment:Bd,metalnessmap_fragment:Hd,metalnessmap_pars_fragment:Gd,morphinstance_vertex:Vd,morphcolor_vertex:Wd,morphnormal_vertex:Xd,morphtarget_pars_vertex:qd,morphtarget_vertex:Yd,normal_fragment_begin:$d,normal_fragment_maps:Kd,normal_pars_fragment:jd,normal_pars_vertex:Zd,normal_vertex:Jd,normalmap_pars_fragment:Qd,clearcoat_normal_fragment_begin:tf,clearcoat_normal_fragment_maps:ef,clearcoat_pars_fragment:nf,iridescence_pars_fragment:sf,opaque_fragment:rf,packing:af,premultiplied_alpha_fragment:of,project_vertex:lf,dithering_fragment:cf,dithering_pars_fragment:hf,roughnessmap_fragment:uf,roughnessmap_pars_fragment:df,shadowmap_pars_fragment:ff,shadowmap_pars_vertex:pf,shadowmap_vertex:mf,shadowmask_pars_fragment:gf,skinbase_vertex:vf,skinning_pars_vertex:_f,skinning_vertex:xf,skinnormal_vertex:Mf,specularmap_fragment:yf,specularmap_pars_fragment:wf,tonemapping_fragment:Sf,tonemapping_pars_fragment:bf,transmission_fragment:Ef,transmission_pars_fragment:Tf,uv_pars_fragment:Af,uv_pars_vertex:Rf,uv_vertex:Cf,worldpos_vertex:Pf,background_vert:Lf,background_frag:Df,backgroundCube_vert:If,backgroundCube_frag:Uf,cube_vert:Nf,cube_frag:Ff,depth_vert:Of,depth_frag:kf,distanceRGBA_vert:zf,distanceRGBA_frag:Bf,equirect_vert:Hf,equirect_frag:Gf,linedashed_vert:Vf,linedashed_frag:Wf,meshbasic_vert:Xf,meshbasic_frag:qf,meshlambert_vert:Yf,meshlambert_frag:$f,meshmatcap_vert:Kf,meshmatcap_frag:jf,meshnormal_vert:Zf,meshnormal_frag:Jf,meshphong_vert:Qf,meshphong_frag:tp,meshphysical_vert:ep,meshphysical_frag:np,meshtoon_vert:ip,meshtoon_frag:sp,points_vert:rp,points_frag:ap,shadow_vert:op,shadow_frag:lp,sprite_vert:cp,sprite_frag:hp},st={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Tn={basic:{uniforms:$e([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:$e([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:$e([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:$e([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:$e([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:$e([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:$e([st.points,st.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:$e([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:$e([st.common,st.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:$e([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:$e([st.sprite,st.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:$e([st.common,st.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:$e([st.lights,st.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Tn.physical={uniforms:$e([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Js={r:0,b:0,g:0},_i=new fn,up=new $t;function dp(s,t,e,n,i,r,a){const o=new Pt(0);let l=r===!0?0:1,h,f,c=null,u=0,d=null;function m(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function v(_){let M=!1;const x=m(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),M=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,M){const x=m(M);x&&(x.isCubeTexture||x.mapping===Tr)?(f===void 0&&(f=new qt(new Ti(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:is(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),_i.copy(M.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),f.material.uniforms.envMap.value=x,f.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(up.makeRotationFromEuler(_i)),f.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,(c!==x||u!==x.version||d!==s.toneMapping)&&(f.material.needsUpdate=!0,c=x,u=x.version,d=s.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new qt(new os(2,2),new pn({name:"BackgroundMaterial",uniforms:is(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=ne.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||u!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,c=x,u=x.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function p(_,M){_.getRGB(Js,Oc(s)),n.buffers.color.setClear(Js.r,Js.g,Js.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:g}}function fp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(y,L,I,D,N){let V=!1;const W=c(D,I,L);r!==W&&(r=W,h(r.object)),V=d(y,D,I,N),V&&m(y,D,I,N),N!==null&&t.update(N,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(y,L,I,D),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return s.createVertexArray()}function h(y){return s.bindVertexArray(y)}function f(y){return s.deleteVertexArray(y)}function c(y,L,I){const D=I.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let V=N[L.id];V===void 0&&(V={},N[L.id]=V);let W=V[D];return W===void 0&&(W=u(l()),V[D]=W),W}function u(y){const L=[],I=[],D=[];for(let N=0;N<e;N++)L[N]=0,I[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:D,object:y,attributes:{},index:null}}function d(y,L,I,D){const N=r.attributes,V=L.attributes;let W=0;const tt=I.getAttributes();for(const X in tt)if(tt[X].location>=0){const ht=N[X];let gt=V[X];if(gt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),ht===void 0||ht.attribute!==gt||gt&&ht.data!==gt.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function m(y,L,I,D){const N={},V=L.attributes;let W=0;const tt=I.getAttributes();for(const X in tt)if(tt[X].location>=0){let ht=V[X];ht===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));const gt={};gt.attribute=ht,ht&&ht.data&&(gt.data=ht.data),N[X]=gt,W++}r.attributes=N,r.attributesNum=W,r.index=D}function v(){const y=r.newAttributes;for(let L=0,I=y.length;L<I;L++)y[L]=0}function g(y){p(y,0)}function p(y,L){const I=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;I[y]=1,D[y]===0&&(s.enableVertexAttribArray(y),D[y]=1),N[y]!==L&&(s.vertexAttribDivisor(y,L),N[y]=L)}function _(){const y=r.newAttributes,L=r.enabledAttributes;for(let I=0,D=L.length;I<D;I++)L[I]!==y[I]&&(s.disableVertexAttribArray(I),L[I]=0)}function M(y,L,I,D,N,V,W){W===!0?s.vertexAttribIPointer(y,L,I,N,V):s.vertexAttribPointer(y,L,I,D,N,V)}function x(y,L,I,D){v();const N=D.attributes,V=I.getAttributes(),W=L.defaultAttributeValues;for(const tt in V){const X=V[tt];if(X.location>=0){let rt=N[tt];if(rt===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){const ht=rt.normalized,gt=rt.itemSize,Dt=t.get(rt);if(Dt===void 0)continue;const jt=Dt.buffer,Y=Dt.type,Q=Dt.bytesPerElement,vt=Y===s.INT||Y===s.UNSIGNED_INT||rt.gpuType===mo;if(rt.isInterleavedBufferAttribute){const it=rt.data,_t=it.stride,Et=rt.offset;if(it.isInstancedInterleavedBuffer){for(let Wt=0;Wt<X.locationSize;Wt++)p(X.location+Wt,it.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Wt=0;Wt<X.locationSize;Wt++)g(X.location+Wt);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let Wt=0;Wt<X.locationSize;Wt++)M(X.location+Wt,gt/X.locationSize,Y,ht,_t*Q,(Et+gt/X.locationSize*Wt)*Q,vt)}else{if(rt.isInstancedBufferAttribute){for(let it=0;it<X.locationSize;it++)p(X.location+it,rt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let it=0;it<X.locationSize;it++)g(X.location+it);s.bindBuffer(s.ARRAY_BUFFER,jt);for(let it=0;it<X.locationSize;it++)M(X.location+it,gt/X.locationSize,Y,ht,gt*Q,gt/X.locationSize*it*Q,vt)}}else if(W!==void 0){const ht=W[tt];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(X.location,ht);break;case 3:s.vertexAttrib3fv(X.location,ht);break;case 4:s.vertexAttrib4fv(X.location,ht);break;default:s.vertexAttrib1fv(X.location,ht)}}}}_()}function A(){C();for(const y in n){const L=n[y];for(const I in L){const D=L[I];for(const N in D)f(D[N].object),delete D[N];delete L[I]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const I in L){const D=L[I];for(const N in D)f(D[N].object),delete D[N];delete L[I]}delete n[y.id]}function T(y){for(const L in n){const I=n[L];if(I[y.id]===void 0)continue;const D=I[y.id];for(const N in D)f(D[N].object),delete D[N];delete I[y.id]}}function C(){S(),a=!0,r!==i&&(r=i,h(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function pp(s,t,e){let n;function i(h){n=h}function r(h,f){s.drawArrays(n,h,f),e.update(f,n,1)}function a(h,f,c){c!==0&&(s.drawArraysInstanced(n,h,f,c),e.update(f,n,c))}function o(h,f,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,c);let d=0;for(let m=0;m<c;m++)d+=f[m];e.update(d,n,1)}function l(h,f,c,u){if(c===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<h.length;m++)a(h[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,f,0,u,0,c);let m=0;for(let v=0;v<c;v++)m+=f[v]*u[v];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==dn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ln&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Wn&&!C)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);const c=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function gp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new ai,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){const d=c.length!==0||u||n!==0||i;return i=u,n=c.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,u){e=f(c,u,0)},this.setState=function(c,u,d){const m=c.clippingPlanes,v=c.clipIntersection,g=c.clipShadows,p=s.get(c);if(!i||m===null||m.length===0||r&&!g)r?f(null):h();else{const _=r?0:n,M=_*4;let x=p.clippingState||null;l.value=x,x=f(m,u,M,d);for(let A=0;A!==M;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(c,u,d,m){const v=c!==null?c.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,x=d;M!==v;++M,x+=4)a.copy(c[M]).applyMatrix4(_,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function vp(s){let t=new WeakMap;function e(a,o){return o===Ua?a.mapping=Qi:o===Na&&(a.mapping=ts),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ua||o===Na)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Au(l.height);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Gc extends zc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Yi=4,xl=[.125,.215,.35,.446,.526,.582],Si=20,ra=new Gc,Ml=new Pt;let aa=null,oa=0,la=0,ca=!1;const yi=(1+Math.sqrt(5))/2,Hi=1/yi,yl=[new P(-yi,Hi,0),new P(yi,Hi,0),new P(-Hi,0,yi),new P(Hi,0,yi),new P(0,yi,-Hi),new P(0,yi,Hi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class wl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){aa=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(aa,oa,la),this._renderer.xr.enabled=ca,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),aa=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:di,format:dn,colorSpace:Ei,depthBuffer:!1},i=Sl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_p(r)),this._blurMaterial=xp(r,t,e)}return i}_compileMaterial(t){const e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,ra)}_sceneToCubeUV(t,e,n,i){const o=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,c=f.autoClear,u=f.toneMapping;f.getClearColor(Ml),f.toneMapping=qn,f.autoClear=!1;const d=new Uc({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),m=new qt(new Ti,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(Ml),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));const M=this._cubeSize;Qs(i,_*M,p>2?M:0,M,M),f.setRenderTarget(i),v&&f.render(m,o),f.render(t,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=c,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Qi||t.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Qs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ra)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yl[(i-r-1)%yl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,c=new qt(this._lodPlanes[i],h),u=h.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Si-1),v=r/m,g=isFinite(r)?1+Math.floor(f*v):Si;g>Si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Si}`);const p=[];let _=0;for(let T=0;T<Si;++T){const C=T/v,S=Math.exp(-C*C/2);p.push(S),T===0?_+=S:T<g&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-n;const x=this._sizeLods[i],A=3*x*(i>M-Yi?i-M+Yi:0),E=4*(this._cubeSize-x);Qs(e,A,E,3*x,2*x),l.setRenderTarget(e),l.render(c,ra)}}function _p(s){const t=[],e=[],n=[];let i=s;const r=s-Yi+1+xl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Yi?l=xl[a-s+Yi-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),f=-h,c=1+h,u=[f,f,c,f,c,c,f,f,c,c,f,c],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),M=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let E=0;E<d;E++){const T=E%3*2/3-1,C=E>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];_.set(S,v*m*E),M.set(u,g*m*E);const y=[E,E,E,E,E,E];x.set(y,p*m*E)}const A=new Ae;A.setAttribute("position",new we(_,v)),A.setAttribute("uv",new we(M,g)),A.setAttribute("faceIndex",new we(x,p)),t.push(A),i>Yi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sl(s,t,e){const n=new bn(s,t,e);return n.texture.mapping=Tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function xp(s,t,e){const n=new Float32Array(Si),i=new P(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wo(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function bl(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wo(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function El(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function wo(){return`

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
	`}function Mp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Ua||l===Na,f=l===Qi||l===ts;if(h||f){let c=t.get(o);const u=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new wl(s)),c=h?e.fromEquirectangular(o,c):e.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),c.texture;if(c!==void 0)return c.texture;{const d=o.image;return h&&d&&d.height>0||f&&d&&i(d)?(e===null&&(e=new wl(s)),c=h?e.fromEquirectangular(o):e.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),o.addEventListener("dispose",r),c.texture):null}}}return o}function i(o){let l=0;const h=6;for(let f=0;f<h;f++)o[f]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function yp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wp(s,t,e,n){const i={},r=new WeakMap;function a(c){const u=c.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}u.removeEventListener("dispose",a),delete i[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(c,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(c){const u=c.attributes;for(const m in u)t.update(u[m],s.ARRAY_BUFFER);const d=c.morphAttributes;for(const m in d){const v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],s.ARRAY_BUFFER)}}function h(c){const u=[],d=c.index,m=c.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let M=0,x=_.length;M<x;M+=3){const A=_[M+0],E=_[M+1],T=_[M+2];u.push(A,E,E,T,T,A)}}else if(m!==void 0){const _=m.array;v=m.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const A=M+0,E=M+1,T=M+2;u.push(A,E,E,T,T,A)}}else return;const g=new(Rc(u)?Fc:Nc)(u,1);g.version=v;const p=r.get(c);p&&t.remove(p),r.set(c,g)}function f(c){const u=r.get(c);if(u){const d=c.index;d!==null&&u.version<d.version&&h(c)}else h(c);return r.get(c)}return{get:o,update:l,getWireframeAttribute:f}}function Sp(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function h(u,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function f(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function c(u,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)h(u[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*v[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=c}function bp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Ep(s,t,e){const n=new WeakMap,i=new te;function r(a,o,l){const h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=f!==void 0?f.length:0;let u=n.get(o);if(u===void 0||u.count!==c){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const E=new Float32Array(x*A*4*c),T=new Pc(E,x,A,c);T.type=Wn,T.needsUpdate=!0;const C=M*4;for(let y=0;y<c;y++){const L=g[y],I=p[y],D=_[y],N=x*A*4*y;for(let V=0;V<L.count;V++){const W=V*C;d===!0&&(i.fromBufferAttribute(L,V),E[N+W+0]=i.x,E[N+W+1]=i.y,E[N+W+2]=i.z,E[N+W+3]=0),m===!0&&(i.fromBufferAttribute(I,V),E[N+W+4]=i.x,E[N+W+5]=i.y,E[N+W+6]=i.z,E[N+W+7]=0),v===!0&&(i.fromBufferAttribute(D,V),E[N+W+8]=i.x,E[N+W+9]=i.y,E[N+W+10]=i.z,E[N+W+11]=D.itemSize===4?i.w:1)}}u={count:c,texture:T,size:new dt(x,A)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<h.length;v++)d+=h[v];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Tp(s,t,e,n){let i=new WeakMap;function r(l){const h=n.render.frame,f=l.geometry,c=t.get(l,f);if(i.get(c)!==h&&(t.update(c),i.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==h&&(u.update(),i.set(u,h))}return c}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}class So extends Ye{constructor(t,e,n,i,r,a,o,l,h,f=ji){if(f!==ji&&f!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===ji&&(n=ui),n===void 0&&f===ns&&(n=es),super(null,i,r,a,o,l,f,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Vc=new Ye,Tl=new So(1,1),Wc=new Pc,Xc=new du,qc=new Bc,Al=[],Rl=[],Cl=new Float32Array(16),Pl=new Float32Array(9),Ll=new Float32Array(4);function ls(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Al[i];if(r===void 0&&(r=new Float32Array(i),Al[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Cr(s,t){let e=Rl[t];e===void 0&&(e=new Int32Array(t),Rl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ap(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Cp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function Lp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Ll.set(n),s.uniformMatrix2fv(this.addr,!1,Ll),Le(e,n)}}function Dp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Pl.set(n),s.uniformMatrix3fv(this.addr,!1,Pl),Le(e,n)}}function Ip(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Cl.set(n),s.uniformMatrix4fv(this.addr,!1,Cl),Le(e,n)}}function Up(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Np(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function Fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function Op(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function kp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function Bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Gp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Tl.compareFunction=Ac,r=Tl):r=Vc,e.setTexture2D(t||r,i)}function Vp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Xc,i)}function Wp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||qc,i)}function Xp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Wc,i)}function qp(s){switch(s){case 5126:return Ap;case 35664:return Rp;case 35665:return Cp;case 35666:return Pp;case 35674:return Lp;case 35675:return Dp;case 35676:return Ip;case 5124:case 35670:return Up;case 35667:case 35671:return Np;case 35668:case 35672:return Fp;case 35669:case 35673:return Op;case 5125:return kp;case 36294:return zp;case 36295:return Bp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Gp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Xp}}function Yp(s,t){s.uniform1fv(this.addr,t)}function $p(s,t){const e=ls(t,this.size,2);s.uniform2fv(this.addr,e)}function Kp(s,t){const e=ls(t,this.size,3);s.uniform3fv(this.addr,e)}function jp(s,t){const e=ls(t,this.size,4);s.uniform4fv(this.addr,e)}function Zp(s,t){const e=ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Jp(s,t){const e=ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Qp(s,t){const e=ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function t0(s,t){s.uniform1iv(this.addr,t)}function e0(s,t){s.uniform2iv(this.addr,t)}function n0(s,t){s.uniform3iv(this.addr,t)}function i0(s,t){s.uniform4iv(this.addr,t)}function s0(s,t){s.uniform1uiv(this.addr,t)}function r0(s,t){s.uniform2uiv(this.addr,t)}function a0(s,t){s.uniform3uiv(this.addr,t)}function o0(s,t){s.uniform4uiv(this.addr,t)}function l0(s,t,e){const n=this.cache,i=t.length,r=Cr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Vc,r[a])}function c0(s,t,e){const n=this.cache,i=t.length,r=Cr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Xc,r[a])}function h0(s,t,e){const n=this.cache,i=t.length,r=Cr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||qc,r[a])}function u0(s,t,e){const n=this.cache,i=t.length,r=Cr(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Wc,r[a])}function d0(s){switch(s){case 5126:return Yp;case 35664:return $p;case 35665:return Kp;case 35666:return jp;case 35674:return Zp;case 35675:return Jp;case 35676:return Qp;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}class f0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qp(e.type)}}class p0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d0(e.type)}}class m0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const ha=/(\w+)(\])?(\[|\.)?/g;function Dl(s,t){s.seq.push(t),s.map[t.id]=t}function g0(s,t,e){const n=s.name,i=n.length;for(ha.lastIndex=0;;){const r=ha.exec(n),a=ha.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){Dl(e,h===void 0?new f0(o,s,t):new p0(o,s,t));break}else{let c=e.map[o];c===void 0&&(c=new m0(o),Dl(e,c)),e=c}}}class pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);g0(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Il(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const v0=37297;let _0=0;function x0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ul=new Ft;function M0(s){ne._getMatrix(Ul,ne.workingColorSpace,s);const t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case Ar:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Nl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+x0(s.getShaderSource(t),a)}else return i}function y0(s,t){const e=M0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function w0(s,t){let e;switch(t){case zh:e="Linear";break;case Bh:e="Reinhard";break;case Hh:e="Cineon";break;case Gh:e="ACESFilmic";break;case Wh:e="AgX";break;case Xh:e="Neutral";break;case Vh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tr=new P;function S0(){ne.getLuminanceCoefficients(tr);const s=tr.x.toFixed(4),t=tr.y.toFixed(4),e=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function E0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ys(s){return s!==""}function Fl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ol(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(s){return s.replace(A0,C0)}const R0=new Map;function C0(s,t){let e=Vt[t];if(e===void 0){const n=R0.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return co(e)}const P0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(s){return s.replace(P0,L0)}function L0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function D0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function I0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function U0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function N0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pc:t="ENVMAP_BLENDING_MULTIPLY";break;case Oh:t="ENVMAP_BLENDING_MIX";break;case kh:t="ENVMAP_BLENDING_ADD";break}return t}function F0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function O0(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=D0(e),h=I0(e),f=U0(e),c=N0(e),u=F0(e),d=b0(e),m=E0(r),v=i.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(g=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+c:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==qn?w0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,y0("linearToOutputTexel",e.outputColorSpace),S0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),a=co(a),a=Fl(a,e),a=Ol(a,e),o=co(o),o=Fl(o,e),o=Ol(o,e),a=kl(a),o=kl(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+g+a,x=_+p+o,A=Il(i,i.VERTEX_SHADER,M),E=Il(i,i.FRAGMENT_SHADER,x);i.attachShader(v,A),i.attachShader(v,E),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(L){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(v).trim(),D=i.getShaderInfoLog(A).trim(),N=i.getShaderInfoLog(E).trim();let V=!0,W=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,E);else{const tt=Nl(i,A,"vertex"),X=Nl(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+tt+`
`+X)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||N==="")&&(W=!1);W&&(L.diagnostics={runnable:V,programLog:I,vertexShader:{log:D,prefix:g},fragmentShader:{log:N,prefix:p}})}i.deleteShader(A),i.deleteShader(E),C=new pr(i,v),S=T0(i,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,v0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}let k0=0;class z0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new B0(t),e.set(t,n)),n}}class B0{constructor(t){this.id=k0++,this.code=t,this.usedTimes=0}}function H0(s,t,e,n,i,r,a){const o=new Dc,l=new z0,h=new Set,f=[],c=i.logarithmicDepthBuffer,u=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return h.add(S),S===0?"uv":`uv${S}`}function g(S,y,L,I,D){const N=I.fog,V=D.geometry,W=S.isMeshStandardMaterial?I.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),X=tt&&tt.mapping===Tr?tt.image.height:null,rt=m[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const ht=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,gt=ht!==void 0?ht.length:0;let Dt=0;V.morphAttributes.position!==void 0&&(Dt=1),V.morphAttributes.normal!==void 0&&(Dt=2),V.morphAttributes.color!==void 0&&(Dt=3);let jt,Y,Q,vt;if(rt){const ce=Tn[rt];jt=ce.vertexShader,Y=ce.fragmentShader}else jt=S.vertexShader,Y=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),vt=l.getFragmentShaderID(S);const it=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),Et=D.isInstancedMesh===!0,Wt=D.isBatchedMesh===!0,ue=!!S.map,Kt=!!S.matcap,me=!!tt,k=!!S.aoMap,on=!!S.lightMap,Zt=!!S.bumpMap,Jt=!!S.normalMap,At=!!S.displacementMap,ge=!!S.emissiveMap,Tt=!!S.metalnessMap,R=!!S.roughnessMap,w=S.anisotropy>0,z=S.clearcoat>0,K=S.dispersion>0,Z=S.iridescence>0,$=S.sheen>0,wt=S.transmission>0,ot=w&&!!S.anisotropyMap,ft=z&&!!S.clearcoatMap,ee=z&&!!S.clearcoatNormalMap,et=z&&!!S.clearcoatRoughnessMap,pt=Z&&!!S.iridescenceMap,Ct=Z&&!!S.iridescenceThicknessMap,It=$&&!!S.sheenColorMap,mt=$&&!!S.sheenRoughnessMap,Qt=!!S.specularMap,Ht=!!S.specularColorMap,fe=!!S.specularIntensityMap,U=wt&&!!S.transmissionMap,at=wt&&!!S.thicknessMap,q=!!S.gradientMap,j=!!S.alphaMap,ut=S.alphaTest>0,lt=!!S.alphaHash,Ot=!!S.extensions;let be=qn;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(be=s.toneMapping);const Ge={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:jt,fragmentShader:Y,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:vt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&D._colorsTexture!==null,instancing:Et,instancingColor:Et&&D.instanceColor!==null,instancingMorph:Et&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ei,alphaToCoverage:!!S.alphaToCoverage,map:ue,matcap:Kt,envMap:me,envMapMode:me&&tt.mapping,envMapCubeUVHeight:X,aoMap:k,lightMap:on,bumpMap:Zt,normalMap:Jt,displacementMap:u&&At,emissiveMap:ge,normalMapObjectSpace:Jt&&S.normalMapType===Kh,normalMapTangentSpace:Jt&&S.normalMapType===Tc,metalnessMap:Tt,roughnessMap:R,anisotropy:w,anisotropyMap:ot,clearcoat:z,clearcoatMap:ft,clearcoatNormalMap:ee,clearcoatRoughnessMap:et,dispersion:K,iridescence:Z,iridescenceMap:pt,iridescenceThicknessMap:Ct,sheen:$,sheenColorMap:It,sheenRoughnessMap:mt,specularMap:Qt,specularColorMap:Ht,specularIntensityMap:fe,transmission:wt,transmissionMap:U,thicknessMap:at,gradientMap:q,opaque:S.transparent===!1&&S.blending===Ki&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:ut,alphaHash:lt,combine:S.combine,mapUv:ue&&v(S.map.channel),aoMapUv:k&&v(S.aoMap.channel),lightMapUv:on&&v(S.lightMap.channel),bumpMapUv:Zt&&v(S.bumpMap.channel),normalMapUv:Jt&&v(S.normalMap.channel),displacementMapUv:At&&v(S.displacementMap.channel),emissiveMapUv:ge&&v(S.emissiveMap.channel),metalnessMapUv:Tt&&v(S.metalnessMap.channel),roughnessMapUv:R&&v(S.roughnessMap.channel),anisotropyMapUv:ot&&v(S.anisotropyMap.channel),clearcoatMapUv:ft&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:It&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:mt&&v(S.sheenRoughnessMap.channel),specularMapUv:Qt&&v(S.specularMap.channel),specularColorMapUv:Ht&&v(S.specularColorMap.channel),specularIntensityMapUv:fe&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:at&&v(S.thicknessMap.channel),alphaMapUv:j&&v(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Jt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(ue||j),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:ue&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Rn,flipSided:S.side===Je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ge.vertexUv1s=h.has(1),Ge.vertexUv2s=h.has(2),Ge.vertexUv3s=h.has(3),h.clear(),Ge}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)y.push(L),y.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(y,S),M(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const y=m[S.type];let L;if(y){const I=Tn[y];L=kc.clone(I.uniforms)}else L=S.uniforms;return L}function A(S,y){let L;for(let I=0,D=f.length;I<D;I++){const N=f[I];if(N.cacheKey===y){L=N,++L.usedTimes;break}}return L===void 0&&(L=new O0(s,y,S,r),f.push(L)),L}function E(S){if(--S.usedTimes===0){const y=f.indexOf(S);f[y]=f[f.length-1],f.pop(),S.destroy()}}function T(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:f,dispose:C}}function G0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function V0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Bl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(c,u,d,m,v,g){let p=s[t];return p===void 0?(p={id:c.id,object:c,geometry:u,material:d,groupOrder:m,renderOrder:c.renderOrder,z:v,group:g},s[t]=p):(p.id=c.id,p.object=c,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=c.renderOrder,p.z=v,p.group=g),t++,p}function o(c,u,d,m,v,g){const p=a(c,u,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(c,u,d,m,v,g){const p=a(c,u,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function h(c,u){e.length>1&&e.sort(c||V0),n.length>1&&n.sort(u||Bl),i.length>1&&i.sort(u||Bl)}function f(){for(let c=t,u=s.length;c<u;c++){const d=s[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:f,sort:h}}function W0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Hl,s.set(n,[a])):i>=r.length?(a=new Hl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function X0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Pt};break;case"SpotLight":e={position:new P,direction:new P,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function q0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Y0=0;function $0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function K0(s){const t=new X0,e=q0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new P);const i=new P,r=new $t,a=new $t;function o(h){let f=0,c=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,M=0,x=0,A=0,E=0,T=0;h.sort($0);for(let S=0,y=h.length;S<y;S++){const L=h[S],I=L.color,D=L.intensity,N=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=I.r*D,c+=I.g*D,u+=I.b*D;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],D);T++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const tt=L.shadow,X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=W,d++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(I).multiplyScalar(D),W.distance=N,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[v]=W;const tt=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,tt.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[v]=tt.matrix,L.castShadow){const X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=V,x++}v++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(I).multiplyScalar(D),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=W,g++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const tt=L.shadow,X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,X.shadowCameraNear=tt.camera.near,X.shadowCameraFar=tt.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=L.shadow.matrix,M++}n.point[m]=W,m++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(D),W.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[p]=W,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=c,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==A||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=A,C.numLightProbes=T,n.version=Y0++)}function l(h,f){let c=0,u=0,d=0,m=0,v=0;const g=f.matrixWorldInverse;for(let p=0,_=h.length;p<_;p++){const M=h[p];if(M.isDirectionalLight){const x=n.directional[c];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),c++}else if(M.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Gl(s){const t=new K0(s),e=[],n=[];function i(f){h.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function l(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function j0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Gl(s),t.set(i,[o])):r>=a.length?(o=new Gl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Z0 extends as{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class J0 extends as{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tm=`uniform sampler2D shadow_pass;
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
}`;function em(s,t,e){let n=new yo;const i=new dt,r=new dt,a=new te,o=new Z0({depthPacking:$h}),l=new J0,h={},f=e.maxTextureSize,c={[$n]:Je,[Je]:$n,[Rn]:Rn},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Q0,fragmentShader:tm}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ae;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new qt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(E,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),I=s.state;I.setBlending(hi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const D=p!==Hn&&this.type===Hn,N=p===Hn&&this.type!==Hn;for(let V=0,W=E.length;V<W;V++){const tt=E[V],X=tt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const rt=X.getFrameExtents();if(i.multiply(rt),r.copy(X.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/rt.x),i.x=r.x*rt.x,X.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/rt.y),i.y=r.y*rt.y,X.mapSize.y=r.y)),X.map===null||D===!0||N===!0){const gt=this.type!==Hn?{minFilter:an,magFilter:an}:{};X.map!==null&&X.map.dispose(),X.map=new bn(i.x,i.y,gt),X.map.texture.name=tt.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ht=X.getViewportCount();for(let gt=0;gt<ht;gt++){const Dt=X.getViewport(gt);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),I.viewport(a),X.updateMatrices(tt,gt),n=X.getFrustum(),x(T,C,X.camera,tt,this.type)}X.isPointLightShadow!==!0&&this.type===Hn&&_(X,C),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,y,L)};function _(E,T){const C=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new bn(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,C,u,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,C,d,v,null)}function M(E,T,C,S){let y=null;const L=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)y=L;else if(y=C.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=y.uuid,D=T.uuid;let N=h[I];N===void 0&&(N={},h[I]=N);let V=N[D];V===void 0&&(V=y.clone(),N[D]=V,T.addEventListener("dispose",A)),y=V}if(y.visible=T.visible,y.wireframe=T.wireframe,S===Hn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:c[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=s.properties.get(y);I.light=C}return y}function x(E,T,C,S,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Hn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const D=t.update(E),N=E.material;if(Array.isArray(N)){const V=D.groups;for(let W=0,tt=V.length;W<tt;W++){const X=V[W],rt=N[X.materialIndex];if(rt&&rt.visible){const ht=M(E,rt,S,y);E.onBeforeShadow(s,E,T,C,D,ht,X),s.renderBufferDirect(C,null,D,ht,E,X),E.onAfterShadow(s,E,T,C,D,ht,X)}}}else if(N.visible){const V=M(E,N,S,y);E.onBeforeShadow(s,E,T,C,D,V,null),s.renderBufferDirect(C,null,D,V,E,null),E.onAfterShadow(s,E,T,C,D,V,null)}}const I=E.children;for(let D=0,N=I.length;D<N;D++)x(I[D],T,C,S,y)}function A(E){E.target.removeEventListener("dispose",A);for(const C in h){const S=h[C],y=E.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const nm={[Aa]:Ra,[Ca]:Da,[Pa]:Ia,[Ji]:La,[Ra]:Aa,[Da]:Ca,[Ia]:Pa,[La]:Ji};function im(s,t){function e(){let U=!1;const at=new te;let q=null;const j=new te(0,0,0,0);return{setMask:function(ut){q!==ut&&!U&&(s.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){U=ut},setClear:function(ut,lt,Ot,be,Ge){Ge===!0&&(ut*=be,lt*=be,Ot*=be),at.set(ut,lt,Ot,be),j.equals(at)===!1&&(s.clearColor(ut,lt,Ot,be),j.copy(at))},reset:function(){U=!1,q=null,j.set(-1,0,0,0)}}}function n(){let U=!1,at=!1,q=null,j=null,ut=null;return{setReversed:function(lt){if(at!==lt){const Ot=t.get("EXT_clip_control");at?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const be=ut;ut=null,this.setClear(be)}at=lt},getReversed:function(){return at},setTest:function(lt){lt?it(s.DEPTH_TEST):_t(s.DEPTH_TEST)},setMask:function(lt){q!==lt&&!U&&(s.depthMask(lt),q=lt)},setFunc:function(lt){if(at&&(lt=nm[lt]),j!==lt){switch(lt){case Aa:s.depthFunc(s.NEVER);break;case Ra:s.depthFunc(s.ALWAYS);break;case Ca:s.depthFunc(s.LESS);break;case Ji:s.depthFunc(s.LEQUAL);break;case Pa:s.depthFunc(s.EQUAL);break;case La:s.depthFunc(s.GEQUAL);break;case Da:s.depthFunc(s.GREATER);break;case Ia:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=lt}},setLocked:function(lt){U=lt},setClear:function(lt){ut!==lt&&(at&&(lt=1-lt),s.clearDepth(lt),ut=lt)},reset:function(){U=!1,q=null,j=null,ut=null,at=!1}}}function i(){let U=!1,at=null,q=null,j=null,ut=null,lt=null,Ot=null,be=null,Ge=null;return{setTest:function(ce){U||(ce?it(s.STENCIL_TEST):_t(s.STENCIL_TEST))},setMask:function(ce){at!==ce&&!U&&(s.stencilMask(ce),at=ce)},setFunc:function(ce,mn,Un){(q!==ce||j!==mn||ut!==Un)&&(s.stencilFunc(ce,mn,Un),q=ce,j=mn,ut=Un)},setOp:function(ce,mn,Un){(lt!==ce||Ot!==mn||be!==Un)&&(s.stencilOp(ce,mn,Un),lt=ce,Ot=mn,be=Un)},setLocked:function(ce){U=ce},setClear:function(ce){Ge!==ce&&(s.clearStencil(ce),Ge=ce)},reset:function(){U=!1,at=null,q=null,j=null,ut=null,lt=null,Ot=null,be=null,Ge=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,h=new WeakMap;let f={},c={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,M=null,x=null,A=null,E=null,T=new Pt(0,0,0),C=0,S=!1,y=null,L=null,I=null,D=null,N=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,tt=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=tt>=2);let rt=null,ht={};const gt=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),jt=new te().fromArray(gt),Y=new te().fromArray(Dt);function Q(U,at,q,j){const ut=new Uint8Array(4),lt=s.createTexture();s.bindTexture(U,lt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<q;Ot++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(at+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return lt}const vt={};vt[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(s.DEPTH_TEST),a.setFunc(Ji),Zt(!1),Jt(qo),it(s.CULL_FACE),k(hi);function it(U){f[U]!==!0&&(s.enable(U),f[U]=!0)}function _t(U){f[U]!==!1&&(s.disable(U),f[U]=!1)}function Et(U,at){return c[U]!==at?(s.bindFramebuffer(U,at),c[U]=at,U===s.DRAW_FRAMEBUFFER&&(c[s.FRAMEBUFFER]=at),U===s.FRAMEBUFFER&&(c[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Wt(U,at){let q=d,j=!1;if(U){q=u.get(at),q===void 0&&(q=[],u.set(at,q));const ut=U.textures;if(q.length!==ut.length||q[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Ot=ut.length;lt<Ot;lt++)q[lt]=s.COLOR_ATTACHMENT0+lt;q.length=ut.length,j=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,j=!0);j&&s.drawBuffers(q)}function ue(U){return m!==U?(s.useProgram(U),m=U,!0):!1}const Kt={[wi]:s.FUNC_ADD,[Mh]:s.FUNC_SUBTRACT,[yh]:s.FUNC_REVERSE_SUBTRACT};Kt[wh]=s.MIN,Kt[Sh]=s.MAX;const me={[bh]:s.ZERO,[Eh]:s.ONE,[Th]:s.SRC_COLOR,[Ea]:s.SRC_ALPHA,[Dh]:s.SRC_ALPHA_SATURATE,[Ph]:s.DST_COLOR,[Rh]:s.DST_ALPHA,[Ah]:s.ONE_MINUS_SRC_COLOR,[Ta]:s.ONE_MINUS_SRC_ALPHA,[Lh]:s.ONE_MINUS_DST_COLOR,[Ch]:s.ONE_MINUS_DST_ALPHA,[Ih]:s.CONSTANT_COLOR,[Uh]:s.ONE_MINUS_CONSTANT_COLOR,[Nh]:s.CONSTANT_ALPHA,[Fh]:s.ONE_MINUS_CONSTANT_ALPHA};function k(U,at,q,j,ut,lt,Ot,be,Ge,ce){if(U===hi){v===!0&&(_t(s.BLEND),v=!1);return}if(v===!1&&(it(s.BLEND),v=!0),U!==xh){if(U!==g||ce!==S){if((p!==wi||x!==wi)&&(s.blendEquation(s.FUNC_ADD),p=wi,x=wi),ce)switch(U){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bs:s.blendFunc(s.ONE,s.ONE);break;case Yo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $o:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $o:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,M=null,A=null,E=null,T.set(0,0,0),C=0,g=U,S=ce}return}ut=ut||at,lt=lt||q,Ot=Ot||j,(at!==p||ut!==x)&&(s.blendEquationSeparate(Kt[at],Kt[ut]),p=at,x=ut),(q!==_||j!==M||lt!==A||Ot!==E)&&(s.blendFuncSeparate(me[q],me[j],me[lt],me[Ot]),_=q,M=j,A=lt,E=Ot),(be.equals(T)===!1||Ge!==C)&&(s.blendColor(be.r,be.g,be.b,Ge),T.copy(be),C=Ge),g=U,S=!1}function on(U,at){U.side===Rn?_t(s.CULL_FACE):it(s.CULL_FACE);let q=U.side===Je;at&&(q=!q),Zt(q),U.blending===Ki&&U.transparent===!1?k(hi):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const j=U.stencilWrite;o.setTest(j),j&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):_t(s.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function Jt(U){U!==vh?(it(s.CULL_FACE),U!==L&&(U===qo?s.cullFace(s.BACK):U===_h?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_t(s.CULL_FACE),L=U}function At(U){U!==I&&(W&&s.lineWidth(U),I=U)}function ge(U,at,q){U?(it(s.POLYGON_OFFSET_FILL),(D!==at||N!==q)&&(s.polygonOffset(at,q),D=at,N=q)):_t(s.POLYGON_OFFSET_FILL)}function Tt(U){U?it(s.SCISSOR_TEST):_t(s.SCISSOR_TEST)}function R(U){U===void 0&&(U=s.TEXTURE0+V-1),rt!==U&&(s.activeTexture(U),rt=U)}function w(U,at,q){q===void 0&&(rt===null?q=s.TEXTURE0+V-1:q=rt);let j=ht[q];j===void 0&&(j={type:void 0,texture:void 0},ht[q]=j),(j.type!==U||j.texture!==at)&&(rt!==q&&(s.activeTexture(q),rt=q),s.bindTexture(U,at||vt[U]),j.type=U,j.texture=at)}function z(){const U=ht[rt];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(U){jt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),jt.copy(U))}function mt(U){Y.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function Qt(U,at){let q=h.get(at);q===void 0&&(q=new WeakMap,h.set(at,q));let j=q.get(U);j===void 0&&(j=s.getUniformBlockIndex(at,U.name),q.set(U,j))}function Ht(U,at){const j=h.get(at).get(U);l.get(at)!==j&&(s.uniformBlockBinding(at,j,U.__bindingPointIndex),l.set(at,j))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},rt=null,ht={},c={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,M=null,x=null,A=null,E=null,T=new Pt(0,0,0),C=0,S=!1,y=null,L=null,I=null,D=null,N=null,jt.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:_t,bindFramebuffer:Et,drawBuffers:Wt,useProgram:ue,setBlending:k,setMaterial:on,setFlipSided:Zt,setCullFace:Jt,setLineWidth:At,setPolygonOffset:ge,setScissorTest:Tt,activeTexture:R,bindTexture:w,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:pt,texImage3D:Ct,updateUBOMapping:Qt,uniformBlockBinding:Ht,texStorage2D:ee,texStorage3D:et,texSubImage2D:$,texSubImage3D:wt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:It,viewport:mt,reset:fe}}function Vl(s,t,e,n){const i=sm(n);switch(e){case xc:return s*t;case yc:return s*t;case wc:return s*t*2;case Sc:return s*t/i.components*i.byteLength;case _o:return s*t/i.components*i.byteLength;case bc:return s*t*2/i.components*i.byteLength;case xo:return s*t*2/i.components*i.byteLength;case Mc:return s*t*3/i.components*i.byteLength;case dn:return s*t*4/i.components*i.byteLength;case Mo:return s*t*4/i.components*i.byteLength;case cr:case hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ur:case dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ka:case Ba:return Math.max(s,16)*Math.max(t,8)/4;case Oa:case za:return Math.max(s,8)*Math.max(t,8)/2;case Ha:case Ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case qa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Za:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case to:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case eo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case no:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case io:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fr:case so:case ro:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ec:case ao:return Math.ceil(s/4)*Math.ceil(t/4)*8;case oo:case lo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sm(s){switch(s){case Ln:case gc:return{byteLength:1,components:1};case Es:case vc:case di:return{byteLength:2,components:1};case go:case vo:return{byteLength:2,components:4};case ui:case mo:case Wn:return{byteLength:4,components:1};case _c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function rm(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new dt,f=new WeakMap;let c;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return d?new OffscreenCanvas(R,w):yr("canvas")}function v(R,w,z){let K=1;const Z=Tt(R);if((Z.width>z||Z.height>z)&&(K=z/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const $=Math.floor(K*Z.width),wt=Math.floor(K*Z.height);c===void 0&&(c=m($,wt));const ot=w?m($,wt):c;return ot.width=$,ot.height=wt,ot.getContext("2d").drawImage(R,0,0,$,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+$+"x"+wt+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,w,z,K,Z=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=w;if(w===s.RED&&(z===s.FLOAT&&($=s.R32F),z===s.HALF_FLOAT&&($=s.R16F),z===s.UNSIGNED_BYTE&&($=s.R8)),w===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.R8UI),z===s.UNSIGNED_SHORT&&($=s.R16UI),z===s.UNSIGNED_INT&&($=s.R32UI),z===s.BYTE&&($=s.R8I),z===s.SHORT&&($=s.R16I),z===s.INT&&($=s.R32I)),w===s.RG&&(z===s.FLOAT&&($=s.RG32F),z===s.HALF_FLOAT&&($=s.RG16F),z===s.UNSIGNED_BYTE&&($=s.RG8)),w===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RG8UI),z===s.UNSIGNED_SHORT&&($=s.RG16UI),z===s.UNSIGNED_INT&&($=s.RG32UI),z===s.BYTE&&($=s.RG8I),z===s.SHORT&&($=s.RG16I),z===s.INT&&($=s.RG32I)),w===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGB8UI),z===s.UNSIGNED_SHORT&&($=s.RGB16UI),z===s.UNSIGNED_INT&&($=s.RGB32UI),z===s.BYTE&&($=s.RGB8I),z===s.SHORT&&($=s.RGB16I),z===s.INT&&($=s.RGB32I)),w===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGBA8UI),z===s.UNSIGNED_SHORT&&($=s.RGBA16UI),z===s.UNSIGNED_INT&&($=s.RGBA32UI),z===s.BYTE&&($=s.RGBA8I),z===s.SHORT&&($=s.RGBA16I),z===s.INT&&($=s.RGBA32I)),w===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),w===s.RGBA){const wt=Z?Ar:ne.getTransfer(K);z===s.FLOAT&&($=s.RGBA32F),z===s.HALF_FLOAT&&($=s.RGBA16F),z===s.UNSIGNED_BYTE&&($=wt===he?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(R,w){let z;return R?w===null||w===ui||w===es?z=s.DEPTH24_STENCIL8:w===Wn?z=s.DEPTH32F_STENCIL8:w===Es&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ui||w===es?z=s.DEPTH_COMPONENT24:w===Wn?z=s.DEPTH_COMPONENT32F:w===Es&&(z=s.DEPTH_COMPONENT16),z}function A(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==Sn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function E(R){const w=R.target;w.removeEventListener("dispose",E),C(w),w.isVideoTexture&&f.delete(w)}function T(R){const w=R.target;w.removeEventListener("dispose",T),y(w)}function C(R){const w=n.get(R);if(w.__webglInit===void 0)return;const z=R.source,K=u.get(z);if(K){const Z=K[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(R),Object.keys(K).length===0&&u.delete(z)}n.remove(R)}function S(R){const w=n.get(R);s.deleteTexture(w.__webglTexture);const z=R.source,K=u.get(z);delete K[w.__cacheKey],a.memory.textures--}function y(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let Z=0;Z<w.__webglFramebuffer[K].length;Z++)s.deleteFramebuffer(w.__webglFramebuffer[K][Z]);else s.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)s.deleteFramebuffer(w.__webglFramebuffer[K]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const z=R.textures;for(let K=0,Z=z.length;K<Z;K++){const $=n.get(z[K]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(z[K])}n.remove(R)}let L=0;function I(){L=0}function D(){const R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function N(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function V(R,w){const z=n.get(R);if(R.isVideoTexture&&At(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,R,w);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+w)}function W(R,w){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+w)}function tt(R,w){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,w);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+w)}function X(R,w){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Q(z,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+w)}const rt={[_r]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[Fa]:s.MIRRORED_REPEAT},ht={[an]:s.NEAREST,[qh]:s.NEAREST_MIPMAP_NEAREST,[Us]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[Fr]:s.LINEAR_MIPMAP_NEAREST,[ci]:s.LINEAR_MIPMAP_LINEAR},gt={[jh]:s.NEVER,[nu]:s.ALWAYS,[Zh]:s.LESS,[Ac]:s.LEQUAL,[Jh]:s.EQUAL,[eu]:s.GEQUAL,[Qh]:s.GREATER,[tu]:s.NOTEQUAL};function Dt(R,w){if(w.type===Wn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Sn||w.magFilter===Fr||w.magFilter===Us||w.magFilter===ci||w.minFilter===Sn||w.minFilter===Fr||w.minFilter===Us||w.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,rt[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,rt[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,rt[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ht[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ht[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===an||w.minFilter!==Us&&w.minFilter!==ci||w.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function jt(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",E));const K=w.source;let Z=u.get(K);Z===void 0&&(Z={},u.set(K,Z));const $=N(w);if($!==R.__cacheKey){Z[$]===void 0&&(Z[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[$].usedTimes++;const wt=Z[R.__cacheKey];wt!==void 0&&(Z[R.__cacheKey].usedTimes--,wt.usedTimes===0&&S(w)),R.__cacheKey=$,R.__webglTexture=Z[$].texture}return z}function Y(R,w,z){let K=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=s.TEXTURE_3D);const Z=jt(R,w),$=w.source;e.bindTexture(K,R.__webglTexture,s.TEXTURE0+z);const wt=n.get($);if($.version!==wt.__version||Z===!0){e.activeTexture(s.TEXTURE0+z);const ot=ne.getPrimaries(ne.workingColorSpace),ft=w.colorSpace===oi?null:ne.getPrimaries(w.colorSpace),ee=w.colorSpace===oi||ot===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let et=v(w.image,!1,i.maxTextureSize);et=ge(w,et);const pt=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type);let It=M(w.internalFormat,pt,Ct,w.colorSpace,w.isVideoTexture);Dt(K,w);let mt;const Qt=w.mipmaps,Ht=w.isVideoTexture!==!0,fe=wt.__version===void 0||Z===!0,U=$.dataReady,at=A(w,et);if(w.isDepthTexture)It=x(w.format===ns,w.type),fe&&(Ht?e.texStorage2D(s.TEXTURE_2D,1,It,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,It,et.width,et.height,0,pt,Ct,null));else if(w.isDataTexture)if(Qt.length>0){Ht&&fe&&e.texStorage2D(s.TEXTURE_2D,at,It,Qt[0].width,Qt[0].height);for(let q=0,j=Qt.length;q<j;q++)mt=Qt[q],Ht?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,mt.width,mt.height,pt,Ct,mt.data):e.texImage2D(s.TEXTURE_2D,q,It,mt.width,mt.height,0,pt,Ct,mt.data);w.generateMipmaps=!1}else Ht?(fe&&e.texStorage2D(s.TEXTURE_2D,at,It,et.width,et.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,pt,Ct,et.data)):e.texImage2D(s.TEXTURE_2D,0,It,et.width,et.height,0,pt,Ct,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ht&&fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,It,Qt[0].width,Qt[0].height,et.depth);for(let q=0,j=Qt.length;q<j;q++)if(mt=Qt[q],w.format!==dn)if(pt!==null)if(Ht){if(U)if(w.layerUpdates.size>0){const ut=Vl(mt.width,mt.height,w.format,w.type);for(const lt of w.layerUpdates){const Ot=mt.data.subarray(lt*ut/mt.data.BYTES_PER_ELEMENT,(lt+1)*ut/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,lt,mt.width,mt.height,1,pt,Ot)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,mt.width,mt.height,et.depth,pt,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,It,mt.width,mt.height,et.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,mt.width,mt.height,et.depth,pt,Ct,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,It,mt.width,mt.height,et.depth,0,pt,Ct,mt.data)}else{Ht&&fe&&e.texStorage2D(s.TEXTURE_2D,at,It,Qt[0].width,Qt[0].height);for(let q=0,j=Qt.length;q<j;q++)mt=Qt[q],w.format!==dn?pt!==null?Ht?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,It,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,mt.width,mt.height,pt,Ct,mt.data):e.texImage2D(s.TEXTURE_2D,q,It,mt.width,mt.height,0,pt,Ct,mt.data)}else if(w.isDataArrayTexture)if(Ht){if(fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,It,et.width,et.height,et.depth),U)if(w.layerUpdates.size>0){const q=Vl(et.width,et.height,w.format,w.type);for(const j of w.layerUpdates){const ut=et.data.subarray(j*q/et.data.BYTES_PER_ELEMENT,(j+1)*q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,pt,Ct,ut)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,pt,Ct,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,It,et.width,et.height,et.depth,0,pt,Ct,et.data);else if(w.isData3DTexture)Ht?(fe&&e.texStorage3D(s.TEXTURE_3D,at,It,et.width,et.height,et.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,pt,Ct,et.data)):e.texImage3D(s.TEXTURE_3D,0,It,et.width,et.height,et.depth,0,pt,Ct,et.data);else if(w.isFramebufferTexture){if(fe)if(Ht)e.texStorage2D(s.TEXTURE_2D,at,It,et.width,et.height);else{let q=et.width,j=et.height;for(let ut=0;ut<at;ut++)e.texImage2D(s.TEXTURE_2D,ut,It,q,j,0,pt,Ct,null),q>>=1,j>>=1}}else if(Qt.length>0){if(Ht&&fe){const q=Tt(Qt[0]);e.texStorage2D(s.TEXTURE_2D,at,It,q.width,q.height)}for(let q=0,j=Qt.length;q<j;q++)mt=Qt[q],Ht?U&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,pt,Ct,mt):e.texImage2D(s.TEXTURE_2D,q,It,pt,Ct,mt);w.generateMipmaps=!1}else if(Ht){if(fe){const q=Tt(et);e.texStorage2D(s.TEXTURE_2D,at,It,q.width,q.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,Ct,et)}else e.texImage2D(s.TEXTURE_2D,0,It,pt,Ct,et);g(w)&&p(K),wt.__version=$.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Q(R,w,z){if(w.image.length!==6)return;const K=jt(R,w),Z=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const $=n.get(Z);if(Z.version!==$.__version||K===!0){e.activeTexture(s.TEXTURE0+z);const wt=ne.getPrimaries(ne.workingColorSpace),ot=w.colorSpace===oi?null:ne.getPrimaries(w.colorSpace),ft=w.colorSpace===oi||wt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const ee=w.isCompressedTexture||w.image[0].isCompressedTexture,et=w.image[0]&&w.image[0].isDataTexture,pt=[];for(let j=0;j<6;j++)!ee&&!et?pt[j]=v(w.image[j],!0,i.maxCubemapSize):pt[j]=et?w.image[j].image:w.image[j],pt[j]=ge(w,pt[j]);const Ct=pt[0],It=r.convert(w.format,w.colorSpace),mt=r.convert(w.type),Qt=M(w.internalFormat,It,mt,w.colorSpace),Ht=w.isVideoTexture!==!0,fe=$.__version===void 0||K===!0,U=Z.dataReady;let at=A(w,Ct);Dt(s.TEXTURE_CUBE_MAP,w);let q;if(ee){Ht&&fe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Qt,Ct.width,Ct.height);for(let j=0;j<6;j++){q=pt[j].mipmaps;for(let ut=0;ut<q.length;ut++){const lt=q[ut];w.format!==dn?It!==null?Ht?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,0,0,lt.width,lt.height,It,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,Qt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,0,0,lt.width,lt.height,It,mt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,Qt,lt.width,lt.height,0,It,mt,lt.data)}}}else{if(q=w.mipmaps,Ht&&fe){q.length>0&&at++;const j=Tt(pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Qt,j.width,j.height)}for(let j=0;j<6;j++)if(et){Ht?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pt[j].width,pt[j].height,It,mt,pt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qt,pt[j].width,pt[j].height,0,It,mt,pt[j].data);for(let ut=0;ut<q.length;ut++){const Ot=q[ut].image[j].image;Ht?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,0,0,Ot.width,Ot.height,It,mt,Ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,Qt,Ot.width,Ot.height,0,It,mt,Ot.data)}}else{Ht?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,It,mt,pt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qt,It,mt,pt[j]);for(let ut=0;ut<q.length;ut++){const lt=q[ut];Ht?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,0,0,It,mt,lt.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,Qt,It,mt,lt.image[j])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),$.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function vt(R,w,z,K,Z,$){const wt=r.convert(z.format,z.colorSpace),ot=r.convert(z.type),ft=M(z.internalFormat,wt,ot,z.colorSpace),ee=n.get(w),et=n.get(z);if(et.__renderTarget=w,!ee.__hasExternalTextures){const pt=Math.max(1,w.width>>$),Ct=Math.max(1,w.height>>$);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,$,ft,pt,Ct,w.depth,0,wt,ot,null):e.texImage2D(Z,$,ft,pt,Ct,0,wt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Jt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Z,et.__webglTexture,0,Zt(w)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,Z,et.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(R,w,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const K=w.depthTexture,Z=K&&K.isDepthTexture?K.type:null,$=x(w.stencilBuffer,Z),wt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=Zt(w);Jt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,$,w.width,w.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,$,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,$,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,R)}else{const K=w.textures;for(let Z=0;Z<K.length;Z++){const $=K[Z],wt=r.convert($.format,$.colorSpace),ot=r.convert($.type),ft=M($.internalFormat,wt,ot,$.colorSpace),ee=Zt(w);z&&Jt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,ft,w.width,w.height):Jt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,ft,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ft,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _t(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const Z=K.__webglTexture,$=Zt(w);if(w.depthTexture.format===ji)Jt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(w.depthTexture.format===ns)Jt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Et(R){const w=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=K}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");_t(w.__webglFramebuffer,R)}else if(z){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=s.createRenderbuffer(),it(w.__webglDepthbuffer[K],R,!1);else{const Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),it(w.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(R,w,z){const K=n.get(R);w!==void 0&&vt(K.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Et(R)}function ue(R){const w=R.texture,z=n.get(R),K=n.get(w);R.addEventListener("dispose",T);const Z=R.textures,$=R.isWebGLCubeRenderTarget===!0,wt=Z.length>1;if(wt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=w.version,a.memory.textures++),$){z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[ot]=[];for(let ft=0;ft<w.mipmaps.length;ft++)z.__webglFramebuffer[ot][ft]=s.createFramebuffer()}else z.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let ot=0;ot<w.mipmaps.length;ot++)z.__webglFramebuffer[ot]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(wt)for(let ot=0,ft=Z.length;ot<ft;ot++){const ee=n.get(Z[ot]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Jt(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ot=0;ot<Z.length;ot++){const ft=Z[ot];z.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ot]);const ee=r.convert(ft.format,ft.colorSpace),et=r.convert(ft.type),pt=M(ft.internalFormat,ee,et,ft.colorSpace,R.isXRRenderTarget===!0),Ct=Zt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,pt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,z.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),it(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Dt(s.TEXTURE_CUBE_MAP,w);for(let ot=0;ot<6;ot++)if(w.mipmaps&&w.mipmaps.length>0)for(let ft=0;ft<w.mipmaps.length;ft++)vt(z.__webglFramebuffer[ot][ft],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else vt(z.__webglFramebuffer[ot],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(w)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ot=0,ft=Z.length;ot<ft;ot++){const ee=Z[ot],et=n.get(ee);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),Dt(s.TEXTURE_2D,ee),vt(z.__webglFramebuffer,R,ee,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),g(ee)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,K.__webglTexture),Dt(ot,w),w.mipmaps&&w.mipmaps.length>0)for(let ft=0;ft<w.mipmaps.length;ft++)vt(z.__webglFramebuffer[ft],R,w,s.COLOR_ATTACHMENT0,ot,ft);else vt(z.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,ot,0);g(w)&&p(ot),e.unbindTexture()}R.depthBuffer&&Et(R)}function Kt(R){const w=R.textures;for(let z=0,K=w.length;z<K;z++){const Z=w[z];if(g(Z)){const $=_(R),wt=n.get(Z).__webglTexture;e.bindTexture($,wt),p($),e.unbindTexture()}}}const me=[],k=[];function on(R){if(R.samples>0){if(Jt(R)===!1){const w=R.textures,z=R.width,K=R.height;let Z=s.COLOR_BUFFER_BIT;const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(R),ot=w.length>1;if(ot)for(let ft=0;ft<w.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let ft=0;ft<w.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[ft]);const ee=n.get(w[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,z,K,0,0,z,K,Z,s.NEAREST),l===!0&&(me.length=0,k.length=0,me.push(s.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.resolveDepthBuffer===!1&&(me.push($),k.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<w.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,wt.__webglColorRenderbuffer[ft]);const ee=n.get(w[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,ee,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Zt(R){return Math.min(i.maxSamples,R.samples)}function Jt(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function At(R){const w=a.render.frame;f.get(R)!==w&&(f.set(R,w),R.update())}function ge(R,w){const z=R.colorSpace,K=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Ei&&z!==oi&&(ne.getTransfer(z)===he?(K!==dn||Z!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function Tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=tt,this.setTextureCube=X,this.rebindTextures=Wt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Jt}function am(s,t){function e(n,i=oi){let r;const a=ne.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===go)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return s.BYTE;if(n===vc)return s.SHORT;if(n===Es)return s.UNSIGNED_SHORT;if(n===mo)return s.INT;if(n===ui)return s.UNSIGNED_INT;if(n===Wn)return s.FLOAT;if(n===di)return s.HALF_FLOAT;if(n===xc)return s.ALPHA;if(n===Mc)return s.RGB;if(n===dn)return s.RGBA;if(n===yc)return s.LUMINANCE;if(n===wc)return s.LUMINANCE_ALPHA;if(n===ji)return s.DEPTH_COMPONENT;if(n===ns)return s.DEPTH_STENCIL;if(n===Sc)return s.RED;if(n===_o)return s.RED_INTEGER;if(n===bc)return s.RG;if(n===xo)return s.RG_INTEGER;if(n===Mo)return s.RGBA_INTEGER;if(n===cr||n===hr||n===ur||n===dr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===ka||n===za||n===Ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Ga||n===Va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Ga)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Ka||n===ja||n===Za||n===Ja||n===Qa||n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Za)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===to)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===no)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===so||n===ro)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fr)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===ao||n===oo||n===lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class om extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Be extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lm={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(h,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],u=f.position.distanceTo(c.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const cm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hm=`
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

}`;class um{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ye,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new pn({vertexShader:cm,fragmentShader:hm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dm extends rs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,h=null,f=null,c=null,u=null,d=null,m=null;const v=new um,g=e.getContextAttributes();let p=null,_=null;const M=[],x=[],A=new dt;let E=null;const T=new Xe;T.viewport=new te;const C=new Xe;C.viewport=new te;const S=[T,C],y=new om;let L=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=M[Y];return Q===void 0&&(Q=new ua,M[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=M[Y];return Q===void 0&&(Q=new ua,M[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=M[Y];return Q===void 0&&(Q=new ua,M[Y]=Q),Q.getHandSpace()};function D(Y){const Q=x.indexOf(Y.inputSource);if(Q===-1)return;const vt=M[Q];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,h||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<M.length;Y++){const Q=x[Y];Q!==null&&(x[Y]=null,M[Y].disconnect(Q))}L=null,I=null,v.reset(),t.setRenderTarget(p),d=null,u=null,c=null,i=null,_=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",N),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){const Q={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new bn(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,vt=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?ns:ji,vt=g.stencil?es:ui);const _t={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};c=new XRWebGLBinding(i,e),u=c.createProjectionLayer(_t),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new bn(u.textureWidth,u.textureHeight,{format:dn,type:Ln,depthTexture:new So(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Y){for(let Q=0;Q<Y.removed.length;Q++){const vt=Y.removed[Q],it=x.indexOf(vt);it>=0&&(x[it]=null,M[it].disconnect(vt))}for(let Q=0;Q<Y.added.length;Q++){const vt=Y.added[Q];let it=x.indexOf(vt);if(it===-1){for(let Et=0;Et<M.length;Et++)if(Et>=x.length){x.push(vt),it=Et;break}else if(x[Et]===null){x[Et]=vt,it=Et;break}if(it===-1)break}const _t=M[it];_t&&_t.connect(vt)}}const W=new P,tt=new P;function X(Y,Q,vt){W.setFromMatrixPosition(Q.matrixWorld),tt.setFromMatrixPosition(vt.matrixWorld);const it=W.distanceTo(tt),_t=Q.projectionMatrix.elements,Et=vt.projectionMatrix.elements,Wt=_t[14]/(_t[10]-1),ue=_t[14]/(_t[10]+1),Kt=(_t[9]+1)/_t[5],me=(_t[9]-1)/_t[5],k=(_t[8]-1)/_t[0],on=(Et[8]+1)/Et[0],Zt=Wt*k,Jt=Wt*on,At=it/(-k+on),ge=At*-k;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ge),Y.translateZ(At),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),_t[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Tt=Wt+At,R=ue+At,w=Zt-ge,z=Jt+(it-ge),K=Kt*ue/R*Tt,Z=me*ue/R*Tt;Y.projectionMatrix.makePerspective(w,z,K,Z,Tt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function rt(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Q=Y.near,vt=Y.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(vt=v.depthFar)),y.near=C.near=T.near=Q,y.far=C.far=T.far=vt,(L!==y.near||I!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,I=y.far),T.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,y.layers.mask=T.layers.mask|C.layers.mask;const it=Y.parent,_t=y.cameras;rt(y,it);for(let Et=0;Et<_t.length;Et++)rt(_t[Et],it);_t.length===2?X(y,T,C):y.projectionMatrix.copy(T.projectionMatrix),ht(Y,y,it)};function ht(Y,Q,vt){vt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Mr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let gt=null;function Dt(Y,Q){if(f=Q.getViewerPose(h||a),m=Q,f!==null){const vt=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let it=!1;vt.length!==y.cameras.length&&(y.cameras.length=0,it=!0);for(let Et=0;Et<vt.length;Et++){const Wt=vt[Et];let ue=null;if(d!==null)ue=d.getViewport(Wt);else{const me=c.getViewSubImage(u,Wt);ue=me.viewport,Et===0&&(t.setRenderTargetTextures(_,me.colorTexture,u.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(_))}let Kt=S[Et];Kt===void 0&&(Kt=new Xe,Kt.layers.enable(Et),Kt.viewport=new te,S[Et]=Kt),Kt.matrix.fromArray(Wt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Wt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ue.x,ue.y,ue.width,ue.height),Et===0&&(y.matrix.copy(Kt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),it===!0&&y.cameras.push(Kt)}const _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")){const Et=c.getDepthInformation(vt[0]);Et&&Et.isValid&&Et.texture&&v.init(t,Et,i.renderState)}}for(let vt=0;vt<M.length;vt++){const it=x[vt],_t=M[vt];it!==null&&_t!==void 0&&_t.update(it,Q,h||a)}gt&&gt(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}const jt=new Hc;jt.setAnimationLoop(Dt),this.setAnimationLoop=function(Y){gt=Y},this.dispose=function(){}}}const xi=new fn,fm=new $t;function pm(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Oc(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),c(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,M):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),M=_.envMap,x=_.envMapRotation;M&&(g.envMap.value=M,xi.copy(x),xi.x*=-1,xi.y*=-1,xi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),g.envMapRotation.value.setFromMatrix4(fm.makeRotationFromEuler(xi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function c(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mm(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const x=M.program;n.uniformBlockBinding(_,x)}function h(_,M){let x=i[_.id];x===void 0&&(m(_),x=f(_),i[_.id]=x,_.addEventListener("dispose",g));const A=M.program;n.updateUBOMapping(_,A);const E=t.render.frame;r[_.id]!==E&&(u(_),r[_.id]=E)}function f(_){const M=c();_.__bindingPointIndex=M;const x=s.createBuffer(),A=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,x),x}function c(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const M=i[_.id],x=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,T=x.length;E<T;E++){const C=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,y=C.length;S<y;S++){const L=C[S];if(d(L,E,S,A)===!0){const I=L.__offset,D=Array.isArray(L.value)?L.value:[L.value];let N=0;for(let V=0;V<D.length;V++){const W=D[V],tt=v(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,I+N,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,N),N+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,M,x,A){const E=_.value,T=M+"_"+x;if(A[T]===void 0)return typeof E=="number"||typeof E=="boolean"?A[T]=E:A[T]=E.clone(),!0;{const C=A[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return A[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(_){const M=_.uniforms;let x=0;const A=16;for(let T=0,C=M.length;T<C;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,L=S.length;y<L;y++){const I=S[y],D=Array.isArray(I.value)?I.value:[I.value];for(let N=0,V=D.length;N<V;N++){const W=D[N],tt=v(W),X=x%A,rt=X%tt.boundary,ht=X+rt;x+=rt,ht!==0&&A-ht<tt.storage&&(x+=A-ht),I.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=tt.storage}}}const E=x%A;return E>0&&(x+=A-E),_.__size=x,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){const M=_.target;M.removeEventListener("dispose",g);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:h,dispose:p}}class gm{constructor(t={}){const{canvas:e=su(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=qn,this.toneMappingExposure=1;const x=this;let A=!1,E=0,T=0,C=null,S=-1,y=null;const L=new te,I=new te;let D=null;const N=new Pt(0);let V=0,W=e.width,tt=e.height,X=1,rt=null,ht=null;const gt=new te(0,0,W,tt),Dt=new te(0,0,W,tt);let jt=!1;const Y=new yo;let Q=!1,vt=!1;const it=new $t,_t=new $t,Et=new P,Wt=new te,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function me(){return C===null?X:1}let k=n;function on(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${po}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",lt,!1),k===null){const F="webgl2";if(k=on(F,b),k===null)throw on(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Zt,Jt,At,ge,Tt,R,w,z,K,Z,$,wt,ot,ft,ee,et,pt,Ct,It,mt,Qt,Ht,fe,U;function at(){Zt=new yp(k),Zt.init(),Ht=new am(k,Zt),Jt=new mp(k,Zt,t,Ht),At=new im(k,Zt),Jt.reverseDepthBuffer&&u&&At.buffers.depth.setReversed(!0),ge=new bp(k),Tt=new G0,R=new rm(k,Zt,At,Tt,Jt,Ht,ge),w=new vp(x),z=new Mp(x),K=new Pu(k),fe=new fp(k,K),Z=new wp(k,K,ge,fe),$=new Tp(k,Z,K,ge),It=new Ep(k,Jt,R),et=new gp(Tt),wt=new H0(x,w,z,Zt,Jt,fe,et),ot=new pm(x,Tt),ft=new W0,ee=new j0(Zt),Ct=new dp(x,w,z,At,$,d,l),pt=new em(x,$,Jt),U=new mm(k,ge,Jt,At),mt=new pp(k,Zt,ge),Qt=new Sp(k,Zt,ge),ge.programs=wt.programs,x.capabilities=Jt,x.extensions=Zt,x.properties=Tt,x.renderLists=ft,x.shadowMap=pt,x.state=At,x.info=ge}at();const q=new dm(x,k);this.xr=q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const b=Zt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Zt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(W,tt,!1))},this.getSize=function(b){return b.set(W,tt)},this.setSize=function(b,F,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,tt=F,e.width=Math.floor(b*X),e.height=Math.floor(F*X),H===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(W*X,tt*X).floor()},this.setDrawingBufferSize=function(b,F,H){W=b,tt=F,X=H,e.width=Math.floor(b*H),e.height=Math.floor(F*H),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(gt)},this.setViewport=function(b,F,H,G){b.isVector4?gt.set(b.x,b.y,b.z,b.w):gt.set(b,F,H,G),At.viewport(L.copy(gt).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(Dt)},this.setScissor=function(b,F,H,G){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,F,H,G),At.scissor(I.copy(Dt).multiplyScalar(X).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(b){At.setScissorTest(jt=b)},this.setOpaqueSort=function(b){rt=b},this.setTransparentSort=function(b){ht=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(b=!0,F=!0,H=!0){let G=0;if(b){let O=!1;if(C!==null){const nt=C.texture.format;O=nt===Mo||nt===xo||nt===_o}if(O){const nt=C.texture.type,ct=nt===Ln||nt===ui||nt===Es||nt===es||nt===go||nt===vo,xt=Ct.getClearColor(),Mt=Ct.getClearAlpha(),Ut=xt.r,kt=xt.g,yt=xt.b;ct?(m[0]=Ut,m[1]=kt,m[2]=yt,m[3]=Mt,k.clearBufferuiv(k.COLOR,0,m)):(v[0]=Ut,v[1]=kt,v[2]=yt,v[3]=Mt,k.clearBufferiv(k.COLOR,0,v))}else G|=k.COLOR_BUFFER_BIT}F&&(G|=k.DEPTH_BUFFER_BIT),H&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ft.dispose(),ee.dispose(),Tt.dispose(),w.dispose(),z.dispose(),$.dispose(),fe.dispose(),U.dispose(),wt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Fo),q.removeEventListener("sessionend",Oo),fi.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=ge.autoReset,F=pt.enabled,H=pt.autoUpdate,G=pt.needsUpdate,O=pt.type;at(),ge.autoReset=b,pt.enabled=F,pt.autoUpdate=H,pt.needsUpdate=G,pt.type=O}function lt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ot(b){const F=b.target;F.removeEventListener("dispose",Ot),be(F)}function be(b){Ge(b),Tt.remove(b)}function Ge(b){const F=Tt.get(b).programs;F!==void 0&&(F.forEach(function(H){wt.releaseProgram(H)}),b.isShaderMaterial&&wt.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,H,G,O,nt){F===null&&(F=ue);const ct=O.isMesh&&O.matrixWorld.determinant()<0,xt=lh(b,F,H,G,O);At.setMaterial(G,ct);let Mt=H.index,Ut=1;if(G.wireframe===!0){if(Mt=Z.getWireframeAttribute(H),Mt===void 0)return;Ut=2}const kt=H.drawRange,yt=H.attributes.position;let ie=kt.start*Ut,pe=(kt.start+kt.count)*Ut;nt!==null&&(ie=Math.max(ie,nt.start*Ut),pe=Math.min(pe,(nt.start+nt.count)*Ut)),Mt!==null?(ie=Math.max(ie,0),pe=Math.min(pe,Mt.count)):yt!=null&&(ie=Math.max(ie,0),pe=Math.min(pe,yt.count));const ve=pe-ie;if(ve<0||ve===1/0)return;fe.setup(O,G,xt,H,Mt);let je,re=mt;if(Mt!==null&&(je=K.get(Mt),re=Qt,re.setIndex(je)),O.isMesh)G.wireframe===!0?(At.setLineWidth(G.wireframeLinewidth*me()),re.setMode(k.LINES)):re.setMode(k.TRIANGLES);else if(O.isLine){let St=G.linewidth;St===void 0&&(St=1),At.setLineWidth(St*me()),O.isLineSegments?re.setMode(k.LINES):O.isLineLoop?re.setMode(k.LINE_LOOP):re.setMode(k.LINE_STRIP)}else O.isPoints?re.setMode(k.POINTS):O.isSprite&&re.setMode(k.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const St=O._multiDrawStarts,Nn=O._multiDrawCounts,ae=O._multiDrawCount,gn=Mt?K.get(Mt).bytesPerElement:1,Ai=Tt.get(G).currentProgram.getUniforms();for(let Qe=0;Qe<ae;Qe++)Ai.setValue(k,"_gl_DrawID",Qe),re.render(St[Qe]/gn,Nn[Qe])}else if(O.isInstancedMesh)re.renderInstances(ie,ve,O.count);else if(H.isInstancedBufferGeometry){const St=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Nn=Math.min(H.instanceCount,St);re.renderInstances(ie,ve,Nn)}else re.render(ie,ve)};function ce(b,F,H){b.transparent===!0&&b.side===Rn&&b.forceSinglePass===!1?(b.side=Je,b.needsUpdate=!0,Is(b,F,H),b.side=$n,b.needsUpdate=!0,Is(b,F,H),b.side=Rn):Is(b,F,H)}this.compile=function(b,F,H=null){H===null&&(H=b),p=ee.get(H),p.init(F),M.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==H&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const nt=O.material;if(nt)if(Array.isArray(nt))for(let ct=0;ct<nt.length;ct++){const xt=nt[ct];ce(xt,H,O),G.add(xt)}else ce(nt,H,O),G.add(nt)}),M.pop(),p=null,G},this.compileAsync=function(b,F,H=null){const G=this.compile(b,F,H);return new Promise(O=>{function nt(){if(G.forEach(function(ct){Tt.get(ct).currentProgram.isReady()&&G.delete(ct)}),G.size===0){O(b);return}setTimeout(nt,10)}Zt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let mn=null;function Un(b){mn&&mn(b)}function Fo(){fi.stop()}function Oo(){fi.start()}const fi=new Hc;fi.setAnimationLoop(Un),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(b){mn=b,q.setAnimationLoop(b),b===null?fi.stop():fi.start()},q.addEventListener("sessionstart",Fo),q.addEventListener("sessionend",Oo),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,F,C),p=ee.get(b,M.length),p.init(F),M.push(p),_t.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(_t),vt=this.localClippingEnabled,Q=et.init(this.clippingPlanes,vt),g=ft.get(b,_.length),g.init(),_.push(g),q.enabled===!0&&q.isPresenting===!0){const nt=x.xr.getDepthSensingMesh();nt!==null&&Ir(nt,F,-1/0,x.sortObjects)}Ir(b,F,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(rt,ht),Kt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Kt&&Ct.addToRenderList(g,b),this.info.render.frame++,Q===!0&&et.beginShadows();const H=p.state.shadowsArray;pt.render(H,b,F),Q===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const nt=F.cameras;if(O.length>0)for(let ct=0,xt=nt.length;ct<xt;ct++){const Mt=nt[ct];zo(G,O,b,Mt)}Kt&&Ct.render(b);for(let ct=0,xt=nt.length;ct<xt;ct++){const Mt=nt[ct];ko(g,b,Mt,Mt.viewport)}}else O.length>0&&zo(G,O,b,F),Kt&&Ct.render(b),ko(g,b,F);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(x,b,F),fe.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],Q===!0&&et.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Ir(b,F,H,G){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){G&&Wt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_t);const ct=$.update(b),xt=b.material;xt.visible&&g.push(b,ct,xt,H,Wt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const ct=$.update(b),xt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Wt.copy(b.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Wt.copy(ct.boundingSphere.center)),Wt.applyMatrix4(b.matrixWorld).applyMatrix4(_t)),Array.isArray(xt)){const Mt=ct.groups;for(let Ut=0,kt=Mt.length;Ut<kt;Ut++){const yt=Mt[Ut],ie=xt[yt.materialIndex];ie&&ie.visible&&g.push(b,ct,ie,H,Wt.z,yt)}}else xt.visible&&g.push(b,ct,xt,H,Wt.z,null)}}const nt=b.children;for(let ct=0,xt=nt.length;ct<xt;ct++)Ir(nt[ct],F,H,G)}function ko(b,F,H,G){const O=b.opaque,nt=b.transmissive,ct=b.transparent;p.setupLightsView(H),Q===!0&&et.setGlobalState(x.clippingPlanes,H),G&&At.viewport(L.copy(G)),O.length>0&&Ds(O,F,H),nt.length>0&&Ds(nt,F,H),ct.length>0&&Ds(ct,F,H),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function zo(b,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new bn(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?di:Ln,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const nt=p.state.transmissionRenderTarget[G.id],ct=G.viewport||L;nt.setSize(ct.z,ct.w);const xt=x.getRenderTarget();x.setRenderTarget(nt),x.getClearColor(N),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&Ct.render(H);const Mt=x.toneMapping;x.toneMapping=qn;const Ut=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Q===!0&&et.setGlobalState(x.clippingPlanes,G),Ds(b,H,G),R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let yt=0,ie=F.length;yt<ie;yt++){const pe=F[yt],ve=pe.object,je=pe.geometry,re=pe.material,St=pe.group;if(re.side===Rn&&ve.layers.test(G.layers)){const Nn=re.side;re.side=Je,re.needsUpdate=!0,Bo(ve,H,G,je,re,St),re.side=Nn,re.needsUpdate=!0,kt=!0}}kt===!0&&(R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt))}x.setRenderTarget(xt),x.setClearColor(N,V),Ut!==void 0&&(G.viewport=Ut),x.toneMapping=Mt}function Ds(b,F,H){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,nt=b.length;O<nt;O++){const ct=b[O],xt=ct.object,Mt=ct.geometry,Ut=G===null?ct.material:G,kt=ct.group;xt.layers.test(H.layers)&&Bo(xt,F,H,Mt,Ut,kt)}}function Bo(b,F,H,G,O,nt){b.onBeforeRender(x,F,H,G,O,nt),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(x,F,H,G,b,nt),O.transparent===!0&&O.side===Rn&&O.forceSinglePass===!1?(O.side=Je,O.needsUpdate=!0,x.renderBufferDirect(H,F,G,O,b,nt),O.side=$n,O.needsUpdate=!0,x.renderBufferDirect(H,F,G,O,b,nt),O.side=Rn):x.renderBufferDirect(H,F,G,O,b,nt),b.onAfterRender(x,F,H,G,O,nt)}function Is(b,F,H){F.isScene!==!0&&(F=ue);const G=Tt.get(b),O=p.state.lights,nt=p.state.shadowsArray,ct=O.state.version,xt=wt.getParameters(b,O.state,nt,F,H),Mt=wt.getProgramCacheKey(xt);let Ut=G.programs;G.environment=b.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(b.isMeshStandardMaterial?z:w).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Ot),Ut=new Map,G.programs=Ut);let kt=Ut.get(Mt);if(kt!==void 0){if(G.currentProgram===kt&&G.lightsStateVersion===ct)return Go(b,xt),kt}else xt.uniforms=wt.getUniforms(b),b.onBeforeCompile(xt,x),kt=wt.acquireProgram(xt,Mt),Ut.set(Mt,kt),G.uniforms=xt.uniforms;const yt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(yt.clippingPlanes=et.uniform),Go(b,xt),G.needsLights=hh(b),G.lightsStateVersion=ct,G.needsLights&&(yt.ambientLightColor.value=O.state.ambient,yt.lightProbe.value=O.state.probe,yt.directionalLights.value=O.state.directional,yt.directionalLightShadows.value=O.state.directionalShadow,yt.spotLights.value=O.state.spot,yt.spotLightShadows.value=O.state.spotShadow,yt.rectAreaLights.value=O.state.rectArea,yt.ltc_1.value=O.state.rectAreaLTC1,yt.ltc_2.value=O.state.rectAreaLTC2,yt.pointLights.value=O.state.point,yt.pointLightShadows.value=O.state.pointShadow,yt.hemisphereLights.value=O.state.hemi,yt.directionalShadowMap.value=O.state.directionalShadowMap,yt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,yt.spotShadowMap.value=O.state.spotShadowMap,yt.spotLightMatrix.value=O.state.spotLightMatrix,yt.spotLightMap.value=O.state.spotLightMap,yt.pointShadowMap.value=O.state.pointShadowMap,yt.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=kt,G.uniformsList=null,kt}function Ho(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=pr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Go(b,F){const H=Tt.get(b);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function lh(b,F,H,G,O){F.isScene!==!0&&(F=ue),R.resetTextureUnits();const nt=F.fog,ct=G.isMeshStandardMaterial?F.environment:null,xt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ei,Mt=(G.isMeshStandardMaterial?z:w).get(G.envMap||ct),Ut=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),yt=!!H.morphAttributes.position,ie=!!H.morphAttributes.normal,pe=!!H.morphAttributes.color;let ve=qn;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ve=x.toneMapping);const je=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,re=je!==void 0?je.length:0,St=Tt.get(G),Nn=p.state.lights;if(Q===!0&&(vt===!0||b!==y)){const ln=b===y&&G.id===S;et.setState(G,b,ln)}let ae=!1;G.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Nn.state.version||St.outputColorSpace!==xt||O.isBatchedMesh&&St.batching===!1||!O.isBatchedMesh&&St.batching===!0||O.isBatchedMesh&&St.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&St.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&St.instancing===!1||!O.isInstancedMesh&&St.instancing===!0||O.isSkinnedMesh&&St.skinning===!1||!O.isSkinnedMesh&&St.skinning===!0||O.isInstancedMesh&&St.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&St.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&St.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&St.instancingMorph===!1&&O.morphTexture!==null||St.envMap!==Mt||G.fog===!0&&St.fog!==nt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==et.numPlanes||St.numIntersection!==et.numIntersection)||St.vertexAlphas!==Ut||St.vertexTangents!==kt||St.morphTargets!==yt||St.morphNormals!==ie||St.morphColors!==pe||St.toneMapping!==ve||St.morphTargetsCount!==re)&&(ae=!0):(ae=!0,St.__version=G.version);let gn=St.currentProgram;ae===!0&&(gn=Is(G,F,O));let Ai=!1,Qe=!1,cs=!1;const _e=gn.getUniforms(),En=St.uniforms;if(At.useProgram(gn.program)&&(Ai=!0,Qe=!0,cs=!0),G.id!==S&&(S=G.id,Qe=!0),Ai||y!==b){At.buffers.depth.getReversed()?(it.copy(b.projectionMatrix),au(it),ou(it),_e.setValue(k,"projectionMatrix",it)):_e.setValue(k,"projectionMatrix",b.projectionMatrix),_e.setValue(k,"viewMatrix",b.matrixWorldInverse);const Zn=_e.map.cameraPosition;Zn!==void 0&&Zn.setValue(k,Et.setFromMatrixPosition(b.matrixWorld)),Jt.logarithmicDepthBuffer&&_e.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_e.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Qe=!0,cs=!0)}if(O.isSkinnedMesh){_e.setOptional(k,O,"bindMatrix"),_e.setOptional(k,O,"bindMatrixInverse");const ln=O.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),_e.setValue(k,"boneTexture",ln.boneTexture,R))}O.isBatchedMesh&&(_e.setOptional(k,O,"batchingTexture"),_e.setValue(k,"batchingTexture",O._matricesTexture,R),_e.setOptional(k,O,"batchingIdTexture"),_e.setValue(k,"batchingIdTexture",O._indirectTexture,R),_e.setOptional(k,O,"batchingColorTexture"),O._colorsTexture!==null&&_e.setValue(k,"batchingColorTexture",O._colorsTexture,R));const hs=H.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&It.update(O,H,gn),(Qe||St.receiveShadow!==O.receiveShadow)&&(St.receiveShadow=O.receiveShadow,_e.setValue(k,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(En.envMap.value=Mt,En.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(En.envMapIntensity.value=F.environmentIntensity),Qe&&(_e.setValue(k,"toneMappingExposure",x.toneMappingExposure),St.needsLights&&ch(En,cs),nt&&G.fog===!0&&ot.refreshFogUniforms(En,nt),ot.refreshMaterialUniforms(En,G,X,tt,p.state.transmissionRenderTarget[b.id]),pr.upload(k,Ho(St),En,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(pr.upload(k,Ho(St),En,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_e.setValue(k,"center",O.center),_e.setValue(k,"modelViewMatrix",O.modelViewMatrix),_e.setValue(k,"normalMatrix",O.normalMatrix),_e.setValue(k,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const ln=G.uniformsGroups;for(let Zn=0,Jn=ln.length;Zn<Jn;Zn++){const Vo=ln[Zn];U.update(Vo,gn),U.bind(Vo,gn)}}return gn}function ch(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function hh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,F,H){Tt.get(b.texture).__webglTexture=F,Tt.get(b.depthTexture).__webglTexture=H;const G=Tt.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const H=Tt.get(b);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,H=0){C=b,E=F,T=H;let G=!0,O=null,nt=!1,ct=!1;if(b){const Mt=Tt.get(b);if(Mt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(k.FRAMEBUFFER,null),G=!1;else if(Mt.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(Mt.__hasExternalTextures)R.rebindTextures(b,Tt.get(b.texture).__webglTexture,Tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const yt=b.depthTexture;if(Mt.__boundDepthTexture!==yt){if(yt!==null&&Tt.has(yt)&&(b.width!==yt.image.width||b.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}const Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ct=!0);const kt=Tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[F])?O=kt[F][H]:O=kt[F],nt=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?O=Tt.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?O=kt[H]:O=kt,L.copy(b.viewport),I.copy(b.scissor),D=b.scissorTest}else L.copy(gt).multiplyScalar(X).floor(),I.copy(Dt).multiplyScalar(X).floor(),D=jt;if(At.bindFramebuffer(k.FRAMEBUFFER,O)&&G&&At.drawBuffers(b,O),At.viewport(L),At.scissor(I),At.setScissorTest(D),nt){const Mt=Tt.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,H)}else if(ct){const Mt=Tt.get(b.texture),Ut=F||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.__webglTexture,H||0,Ut)}S=-1},this.readRenderTargetPixels=function(b,F,H,G,O,nt,ct){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ct!==void 0&&(xt=xt[ct]),xt){At.bindFramebuffer(k.FRAMEBUFFER,xt);try{const Mt=b.texture,Ut=Mt.format,kt=Mt.type;if(!Jt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-G&&H>=0&&H<=b.height-O&&k.readPixels(F,H,G,O,Ht.convert(Ut),Ht.convert(kt),nt)}finally{const Mt=C!==null?Tt.get(C).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(b,F,H,G,O,nt,ct){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ct!==void 0&&(xt=xt[ct]),xt){const Mt=b.texture,Ut=Mt.format,kt=Mt.type;if(!Jt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-G&&H>=0&&H<=b.height-O){At.bindFramebuffer(k.FRAMEBUFFER,xt);const yt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,yt),k.bufferData(k.PIXEL_PACK_BUFFER,nt.byteLength,k.STREAM_READ),k.readPixels(F,H,G,O,Ht.convert(Ut),Ht.convert(kt),0);const ie=C!==null?Tt.get(C).__webglFramebuffer:null;At.bindFramebuffer(k.FRAMEBUFFER,ie);const pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ru(k,pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,yt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,nt),k.deleteBuffer(yt),k.deleteSync(pe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,H=0){b.isTexture!==!0&&(Ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const G=Math.pow(2,-H),O=Math.floor(b.image.width*G),nt=Math.floor(b.image.height*G),ct=F!==null?F.x:0,xt=F!==null?F.y:0;R.setTexture2D(b,0),k.copyTexSubImage2D(k.TEXTURE_2D,H,0,0,ct,xt,O,nt),At.unbindTexture()},this.copyTextureToTexture=function(b,F,H=null,G=null,O=0){b.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],F=arguments[2],O=arguments[3]||0,H=null);let nt,ct,xt,Mt,Ut,kt,yt,ie,pe;const ve=b.isCompressedTexture?b.mipmaps[O]:b.image;H!==null?(nt=H.max.x-H.min.x,ct=H.max.y-H.min.y,xt=H.isBox3?H.max.z-H.min.z:1,Mt=H.min.x,Ut=H.min.y,kt=H.isBox3?H.min.z:0):(nt=ve.width,ct=ve.height,xt=ve.depth||1,Mt=0,Ut=0,kt=0),G!==null?(yt=G.x,ie=G.y,pe=G.z):(yt=0,ie=0,pe=0);const je=Ht.convert(F.format),re=Ht.convert(F.type);let St;F.isData3DTexture?(R.setTexture3D(F,0),St=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),St=k.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),St=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const Nn=k.getParameter(k.UNPACK_ROW_LENGTH),ae=k.getParameter(k.UNPACK_IMAGE_HEIGHT),gn=k.getParameter(k.UNPACK_SKIP_PIXELS),Ai=k.getParameter(k.UNPACK_SKIP_ROWS),Qe=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ve.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ve.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Mt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ut),k.pixelStorei(k.UNPACK_SKIP_IMAGES,kt);const cs=b.isDataArrayTexture||b.isData3DTexture,_e=F.isDataArrayTexture||F.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const En=Tt.get(b),hs=Tt.get(F),ln=Tt.get(En.__renderTarget),Zn=Tt.get(hs.__renderTarget);At.bindFramebuffer(k.READ_FRAMEBUFFER,ln.__webglFramebuffer),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Jn=0;Jn<xt;Jn++)cs&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.get(b).__webglTexture,O,kt+Jn),b.isDepthTexture?(_e&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,O,pe+Jn),k.blitFramebuffer(Mt,Ut,nt,ct,yt,ie,nt,ct,k.DEPTH_BUFFER_BIT,k.NEAREST)):_e?k.copyTexSubImage3D(St,O,yt,ie,pe+Jn,Mt,Ut,nt,ct):k.copyTexSubImage2D(St,O,yt,ie,pe+Jn,Mt,Ut,nt,ct);At.bindFramebuffer(k.READ_FRAMEBUFFER,null),At.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else _e?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(St,O,yt,ie,pe,nt,ct,xt,je,re,ve.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(St,O,yt,ie,pe,nt,ct,xt,je,ve.data):k.texSubImage3D(St,O,yt,ie,pe,nt,ct,xt,je,re,ve):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,O,yt,ie,nt,ct,je,re,ve.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,O,yt,ie,ve.width,ve.height,je,ve.data):k.texSubImage2D(k.TEXTURE_2D,O,yt,ie,nt,ct,je,re,ve);k.pixelStorei(k.UNPACK_ROW_LENGTH,Nn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ae),k.pixelStorei(k.UNPACK_SKIP_PIXELS,gn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ai),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Qe),O===0&&F.generateMipmaps&&k.generateMipmap(St),At.unbindTexture()},this.copyTextureToTexture3D=function(b,F,H=null,G=null,O=0){return b.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,b=arguments[2],F=arguments[3],O=arguments[4]||0),Ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,H,G,O)},this.initRenderTarget=function(b){Tt.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),At.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,At.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class Wl extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vm extends Ye{constructor(t=null,e=1,n=1,i,r,a,o,l,h=an,f=an,c,u){super(null,a,o,l,h,f,i,r,c,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _m extends as{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xl=new $t,ho=new Lc,er=new Rr,nr=new P;class ql extends Fe{constructor(t=new Ae,e=new _m){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(i),er.radius+=r,t.ray.intersectsSphere(er)===!1)return;Xl.copy(i).invert(),ho.copy(t.ray).applyMatrix4(Xl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,c=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=u,v=d;m<v;m++){const g=h.getX(m);nr.fromBufferAttribute(c,g),Yl(nr,g,l,i,t,e,this)}}else{const u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,v=d;m<v;m++)nr.fromBufferAttribute(c,m),Yl(nr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Yl(s,t,e,n,i,r,a){const o=ho.distanceSqToPoint(s);if(o<e){const l=new P;ho.closestPointToPoint(s,l),l.applyMatrix4(n);const h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class xm extends Ye{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const f=n[i],u=n[i+1]-f,d=(a-f)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new dt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],r=[],a=[],o=new P,l=new $t;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let h=Number.MAX_VALUE;const f=Math.abs(i[0].x),c=Math.abs(i[0].y),u=Math.abs(i[0].z);f<=h&&(h=f,n.set(1,0,0)),c<=h&&(h=c,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ze(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(ze(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Yc extends Kn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*f-d*c+this.aX,h=u*c+d*f+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mm extends Yc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function bo(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){i(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,f,c){let u=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+c)+(l-o)/c;u*=f,d*=f,i(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const ir=new P,da=new bo,fa=new bo,pa=new bo;class $c extends Kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,f;this.closed||o>0?h=i[(o-1)%r]:(ir.subVectors(i[0],i[1]).add(i[0]),h=ir);const c=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?f=i[(o+2)%r]:(ir.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=ir),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(h.distanceToSquared(c),d),v=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),da.initNonuniformCatmullRom(h.x,c.x,u.x,f.x,m,v,g),fa.initNonuniformCatmullRom(h.y,c.y,u.y,f.y,m,v,g),pa.initNonuniformCatmullRom(h.z,c.z,u.z,f.z,m,v,g)}else this.curveType==="catmullrom"&&(da.initCatmullRom(h.x,c.x,u.x,f.x,this.tension),fa.initCatmullRom(h.y,c.y,u.y,f.y,this.tension),pa.initCatmullRom(h.z,c.z,u.z,f.z,this.tension));return n.set(da.calc(l),fa.calc(l),pa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $l(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function ym(s,t){const e=1-s;return e*e*t}function wm(s,t){return 2*(1-s)*s*t}function Sm(s,t){return s*s*t}function ws(s,t,e,n){return ym(s,t)+wm(s,e)+Sm(s,n)}function bm(s,t){const e=1-s;return e*e*e*t}function Em(s,t){const e=1-s;return 3*e*e*s*t}function Tm(s,t){return 3*(1-s)*s*s*t}function Am(s,t){return s*s*s*t}function Ss(s,t,e,n,i){return bm(s,t)+Em(s,e)+Tm(s,n)+Am(s,i)}class Rm extends Kn{constructor(t=new dt,e=new dt,n=new dt,i=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new dt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,i.x,r.x,a.x,o.x),Ss(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cm extends Kn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,i.x,r.x,a.x,o.x),Ss(t,i.y,r.y,a.y,o.y),Ss(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pm extends Kn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lm extends Kn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dm extends Kn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ws(t,i.x,r.x,a.x),ws(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kc extends Kn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ws(t,i.x,r.x,a.x),ws(t,i.y,r.y,a.y),ws(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Im extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],h=i[a],f=i[a>i.length-2?i.length-1:a+1],c=i[a>i.length-3?i.length-1:a+2];return n.set($l(o,l.x,h.x,f.x,c.x),$l(o,l.y,h.y,f.y,c.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new dt().fromArray(i))}return this}}var Um=Object.freeze({__proto__:null,ArcCurve:Mm,CatmullRomCurve3:$c,CubicBezierCurve:Rm,CubicBezierCurve3:Cm,EllipseCurve:Yc,LineCurve:Pm,LineCurve3:Lm,QuadraticBezierCurve:Dm,QuadraticBezierCurve3:Kc,SplineCurve:Im});class Eo extends Ae{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ze(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],h=[],f=1/e,c=new P,u=new dt,d=new P,m=new P,v=new P;let g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){const M=n+_*f*i,x=Math.sin(M),A=Math.cos(M);for(let E=0;E<=t.length-1;E++){c.x=t[E].x*x,c.y=t[E].y,c.z=t[E].x*A,a.push(c.x,c.y,c.z),u.x=_/e,u.y=E/(t.length-1),o.push(u.x,u.y);const T=l[3*E+0]*x,C=l[3*E+1],S=l[3*E+0]*A;h.push(T,C,S)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){const x=M+_*t.length,A=x,E=x+t.length,T=x+t.length+1,C=x+1;r.push(A,E,C),r.push(T,C,E)}this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("uv",new le(o,2)),this.setAttribute("normal",new le(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.points,t.segments,t.phiStart,t.phiLength)}}class Pr extends Ae{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),r=Math.floor(r);const f=[],c=[],u=[],d=[];let m=0;const v=[],g=n/2;let p=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(d,2));function _(){const x=new P,A=new P;let E=0;const T=(e-t)/n;for(let C=0;C<=r;C++){const S=[],y=C/r,L=y*(e-t)+t;for(let I=0;I<=i;I++){const D=I/i,N=D*l+o,V=Math.sin(N),W=Math.cos(N);A.x=L*V,A.y=-y*n+g,A.z=L*W,c.push(A.x,A.y,A.z),x.set(V,T,W).normalize(),u.push(x.x,x.y,x.z),d.push(D,1-y),S.push(m++)}v.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){const y=v[S][C],L=v[S+1][C],I=v[S+1][C+1],D=v[S][C+1];(t>0||S!==0)&&(f.push(y,L,D),E+=3),(e>0||S!==r-1)&&(f.push(L,I,D),E+=3)}h.addGroup(p,E,0),p+=E}function M(x){const A=m,E=new dt,T=new P;let C=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let I=1;I<=i;I++)c.push(0,g*y,0),u.push(0,y,0),d.push(.5,.5),m++;const L=m;for(let I=0;I<=i;I++){const N=I/i*l+o,V=Math.cos(N),W=Math.sin(N);T.x=S*W,T.y=g*y,T.z=S*V,c.push(T.x,T.y,T.z),u.push(0,y,0),E.x=V*.5+.5,E.y=W*.5*y+.5,d.push(E.x,E.y),m++}for(let I=0;I<i;I++){const D=A+I,N=L+I;x===!0?f.push(N,N+1,D):f.push(N+1,N,D),C+=3}h.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class To extends Pr{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new To(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lr extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),h(n),f(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new P,x=new P,A=new P;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],x),d(e[E+2],A),l(M,x,A,_)}function l(_,M,x,A){const E=A+1,T=[];for(let C=0;C<=E;C++){T[C]=[];const S=_.clone().lerp(x,C/E),y=M.clone().lerp(x,C/E),L=E-C;for(let I=0;I<=L;I++)I===0&&C===E?T[C][I]=S:T[C][I]=S.clone().lerp(y,I/L)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){const y=Math.floor(S/2);S%2===0?(u(T[C][y+1]),u(T[C+1][y]),u(T[C][y])):(u(T[C][y+1]),u(T[C+1][y+1]),u(T[C+1][y]))}}function h(_){const M=new P;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(_),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function f(){const _=new P;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const x=g(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;a.push(x,1-A)}m(),c()}function c(){for(let _=0;_<a.length;_+=6){const M=a[_+0],x=a[_+2],A=a[_+4],E=Math.max(M,x,A),T=Math.min(M,x,A);E>.9&&T<.1&&(M<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,M){const x=_*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function m(){const _=new P,M=new P,x=new P,A=new P,E=new dt,T=new dt,C=new dt;for(let S=0,y=0;S<r.length;S+=9,y+=6){_.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),E.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),C.set(a[y+4],a[y+5]),A.copy(_).add(M).add(x).divideScalar(3);const L=g(A);v(E,y+0,_,L),v(T,y+2,M,L),v(C,y+4,x,L)}}function v(_,M,x,A){A<0&&_.x===1&&(a[M]=_.x-1),x.x===0&&x.z===0&&(a[M]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.vertices,t.indices,t.radius,t.details)}}class Ao extends Lr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ao(t.radius,t.detail)}}class Ro extends Lr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ro(t.radius,t.detail)}}class Co extends Ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const f=[],c=new P,u=new P,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const _=[],M=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const E=A/e;c.x=-t*Math.cos(i+E*r)*Math.sin(a+M*o),c.y=t*Math.cos(a+M*o),c.z=t*Math.sin(i+E*r)*Math.sin(a+M*o),m.push(c.x,c.y,c.z),u.copy(c).normalize(),v.push(u.x,u.y,u.z),g.push(E+x,1-M),_.push(h++)}f.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const M=f[p][_+1],x=f[p][_],A=f[p+1][_],E=f[p+1][_+1];(p!==0||a>0)&&d.push(M,x,E),(p!==n-1||l<Math.PI)&&d.push(x,A,E)}this.setIndex(d),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Po extends Ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],h=[],f=new P,c=new P,u=new P;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const v=m/i*r,g=d/n*Math.PI*2;c.x=(t+e*Math.cos(g))*Math.cos(v),c.y=(t+e*Math.cos(g))*Math.sin(v),c.z=e*Math.sin(g),o.push(c.x,c.y,c.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),u.subVectors(c,f).normalize(),l.push(u.x,u.y,u.z),h.push(m/i),h.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const v=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Lo extends Ae{constructor(t=new Kc(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new P,l=new P,h=new dt;let f=new P;const c=[],u=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(d,2));function v(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),_(),p()}function g(M){f=t.getPointAt(M/e,f);const x=a.normals[M],A=a.binormals[M];for(let E=0;E<=i;E++){const T=E/i*Math.PI*2,C=Math.sin(T),S=-Math.cos(T);l.x=S*x.x+C*A.x,l.y=S*x.y+C*A.y,l.z=S*x.z+C*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,c.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let x=1;x<=i;x++){const A=(i+1)*(M-1)+(x-1),E=(i+1)*M+(x-1),T=(i+1)*M+x,C=(i+1)*(M-1)+x;m.push(A,E,C),m.push(E,T,C)}}function _(){for(let M=0;M<=e;M++)for(let x=0;x<=i;x++)h.x=M/e,h.y=x/i,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Lo(new Um[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Nm extends as{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Do extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const ma=new $t,Kl=new P,jl=new P;class jc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kl),jl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jl),e.updateMatrixWorld(),ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ma),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Fm extends jc{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Mr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Om extends Do{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Fm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Zl=new $t,gs=new P,ga=new P;class km extends jc{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(gs),ga.copy(n.position),ga.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ga),n.updateMatrixWorld(),i.makeTranslation(-gs.x,-gs.y,-gs.z),Zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl)}}class uo extends Do{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new km}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class zm extends Do{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:po}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=po);const Ts={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",run:"ShiftLeft",crouch:"KeyC",knock:"Mouse0",cover:"Mouse2",use:"KeyE",lamp:"KeyF",journal:"KeyJ"},Bm={forward:"Forward",back:"Back",left:"Left",right:"Right",run:"Run",crouch:"Go quietly",knock:"Knock",cover:"Stop your ears",use:"Use",lamp:"Shutter the lamp",journal:"Papers"},Hm=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Jl={quality:"medium",auto:!0,volume:.8,sens:1,invert:!1,fov:72,bob:Hm?0:1,gamma:1,captions:!1,balanced:!1,mercy:"just",keys:{...Ts}},Zc="antephon.settings",Xt=Gm();function Gm(){try{const s=JSON.parse(localStorage.getItem(Zc)??"{}");return{...Jl,...s,keys:{...Ts,...s.keys}}}catch{return{...Jl,keys:{...Ts}}}}function Ql(){try{localStorage.setItem(Zc,JSON.stringify(Xt))}catch{}}function sr(s){return{Mouse0:"Left click",Mouse1:"Middle click",Mouse2:"Right click",ShiftLeft:"Shift",ShiftRight:"Right Shift",ControlLeft:"Ctrl",Space:"Space",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→"}[s]??s.replace(/^Key|^Digit/,"")}class Vm{constructor(t){this.el=t;const e=n=>{if(this.capture){const i=this.capture;this.capture=null,i(n);return}this.held.has(n)||this.hit.add(n),this.held.add(n)};window.addEventListener("keydown",n=>{if(n.code==="Escape"){if(this.capture){this.capture=null;return}this.onEscape?.();return}n.repeat||(this.enabled&&(n.code==="Tab"||n.code==="Space")&&n.preventDefault(),e(n.code))}),window.addEventListener("keyup",n=>this.held.delete(n.code)),window.addEventListener("blur",()=>this.held.clear()),window.addEventListener("mousedown",n=>{(this.enabled||this.capture)&&e("Mouse"+n.button)}),window.addEventListener("mouseup",n=>this.held.delete("Mouse"+n.button)),window.addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("mousemove",n=>{!this.locked||!this.enabled||Math.abs(n.movementX)>400||Math.abs(n.movementY)>400||(this.mx+=n.movementX,this.my+=n.movementY)}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.el,this.onLock?.(this.locked)})}held=new Set;hit=new Set;mx=0;my=0;locked=!1;enabled=!1;onLock=null;onEscape=null;capture=null;lock(){try{this.el.requestPointerLock()?.catch?.(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}down(t){return this.enabled&&this.held.has(Xt.keys[t])}pressed(t){return this.enabled&&this.hit.has(Xt.keys[t])}anyPressed(){return this.hit.size>0}flush(){this.hit.clear(),this.mx=this.my=0}clear(){this.held.clear(),this.flush()}}const Io="antephon.save",Jc="antephon.meta",fo=()=>({v:1,cp:"landing",flags:{},stats:{knocks:0,steps:0,returns:0,deaths:0,time:0},papers:["letter"],niches:[],fooled:0,echoes:[],trail:[],trailKnocks:[]});function tc(s){try{return localStorage.setItem(Io,JSON.stringify(s)),!0}catch{return!1}}function rr(){try{const s=JSON.parse(localStorage.getItem(Io)??"null");return s&&s.v===1&&s.stats&&Array.isArray(s.trail)?{...fo(),...s}:null}catch{return null}}function Wm(){try{localStorage.removeItem(Io)}catch{}}function Qc(){try{return JSON.parse(localStorage.getItem(Jc)??"[]")}catch{return[]}}function Xm(s){const t=new Set(Qc());t.add(s);try{localStorage.setItem(Jc,JSON.stringify([...t]))}catch{}}class Dr extends qt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Xe;const n=this,i=e.color!==void 0?new Pt(e.color):new Pt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||Dr.ReflectorShader,h=e.multisample!==void 0?e.multisample:4,f=new ai,c=new P,u=new P,d=new P,m=new $t,v=new P(0,0,-1),g=new te,p=new P,_=new P,M=new te,x=new $t,A=this.camera,E=new bn(r,a,{samples:h,type:di}),T=new pn({name:l.name!==void 0?l.name:"unspecified",uniforms:kc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=E.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=x,this.material=T,this.onBeforeRender=function(C,S,y){if(u.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(y.matrixWorld),m.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(m),p.subVectors(u,d),p.dot(c)>0)return;p.reflect(c).negate(),p.add(u),m.extractRotation(y.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(d),_.subVectors(u,v),_.reflect(c).negate(),_.add(u),A.position.copy(p),A.up.set(0,1,0),A.up.applyMatrix4(m),A.up.reflect(c),A.lookAt(_),A.far=y.far,A.updateMatrixWorld(),A.projectionMatrix.copy(y.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(A.projectionMatrix),x.multiply(A.matrixWorldInverse),x.multiply(n.matrixWorld),f.setFromNormalAndCoplanarPoint(c,u),f.applyMatrix4(A.matrixWorldInverse),g.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const L=A.projectionMatrix;M.x=(Math.sign(g.x)+L.elements[8])/L.elements[0],M.y=(Math.sign(g.y)+L.elements[9])/L.elements[5],M.z=-1,M.w=(1+L.elements[10])/L.elements[14],g.multiplyScalar(2/g.dot(M)),L.elements[2]=g.x,L.elements[6]=g.y,L.elements[10]=g.z+1-o,L.elements[14]=g.w,n.visible=!1;const I=C.getRenderTarget(),D=C.xr.enabled,N=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(E),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,A),C.xr.enabled=D,C.shadowMap.autoUpdate=N,C.setRenderTarget(I);const V=y.viewport;V!==void 0&&C.state.viewport(V),n.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}}Dr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Pn=12,de={uTime:{value:0},uNoise:{value:null},uWaves:{value:Array.from({length:Pn},()=>new te(0,0,0,-1))},uWaveC:{value:Array.from({length:Pn},()=>new te)},uBake:{value:1},uAmb:{value:new Pt(.05,.045,.05)},uLamp:{value:new te(0,0,0,1)},uBleach:{value:0}};function qm(s=256){const t=s,e=new Float32Array(t*t),n=new Float32Array(t*t);let i=7;const r=()=>((i=Math.imul(i^i>>>15,2246822519)^Math.imul(i^i>>>13,3266489917))>>>0)/4294967296;for(let d=2,m=.5;d<=6;d++,m*=.55){const v=1<<d,g=Float32Array.from({length:v*v},r);for(let p=0;p<t;p++)for(let _=0;_<t;_++){const M=_/t*v,x=p/t*v,A=M|0,E=x|0;let T=M-A,C=x-E;T=T*T*(3-2*T),C=C*C*(3-2*C);const S=g[E*v+A],y=g[E*v+(A+1)%v],L=g[(E+1)%v*v+A],I=g[(E+1)%v*v+(A+1)%v],D=S+(y-S)*T+(L-S)*C+(S-y-L+I)*T*C;e[p*t+_]+=m*(d>3?Math.abs(D*2-1):D)}}const a=26,o=[];for(let d=0;d<a;d++)for(let m=0;m<a;m++)o.push([(m+r())/a,(d+r())/a,r()]);for(let d=0;d<t;d++)for(let m=0;m<t;m++){const v=m/t,g=d/t,p=v*a|0,_=g*a|0;let M=9,x=0;for(let A=-1;A<=1;A++)for(let E=-1;E<=1;E++){const T=o[(_+A+a)%a*a+(p+E+a)%a];let C=Math.abs(T[0]-v),S=Math.abs(T[1]-g);C=Math.min(C,1-C),S=Math.min(S,1-S);const y=C*C+S*S;y<M&&(M=y,x=T[2])}n[d*t+m]=x}let l=9,h=-9;for(const d of e)l=Math.min(l,d),h=Math.max(h,d);const f=new Uint8Array(t*t*4),c=(d,m)=>(e[(m+t)%t*t+(d+t)%t]-l)/(h-l);for(let d=0;d<t;d++)for(let m=0;m<t;m++){const v=(d*t+m)*4;f[v]=c(m,d)*255,f[v+1]=Math.max(0,Math.min(255,128+(c(m+1,d)-c(m-1,d))*640)),f[v+2]=Math.max(0,Math.min(255,128+(c(m,d+1)-c(m,d-1))*640)),f[v+3]=n[d*t+m]*255}const u=new vm(f,t,t,dn);return u.wrapS=u.wrapT=_r,u.magFilter=Sn,u.minFilter=ci,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u}const Ym=`
attribute vec4 bake; attribute vec4 pm;
varying vec4 vBake; varying vec4 vPm; varying vec3 vWp; varying vec3 vWn; varying vec3 vGp; varying vec3 vGn;
`,$m=`
vBake = bake; vPm = pm;
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWn = normalize(mat3(modelMatrix) * objectNormal);
#ifdef DYN
vGp = position; vGn = normal;
#else
vGp = vWp; vGn = vWn;
#endif
`,Km=`
varying vec4 vBake; varying vec4 vPm; varying vec3 vWp; varying vec3 vWn; varying vec3 vGp; varying vec3 vGn;
#ifdef DYN
uniform mat3 normalMatrix;
#endif
uniform sampler2D uNoise; uniform float uTime, uBake, uBleach, uHollow, uGlow; uniform vec3 uAmb, uDyn; uniform vec4 uLamp;
uniform vec4 uWaves[${Pn}]; uniform vec4 uWaveC[${Pn}];
vec4 tri(vec3 p, vec3 w){ return texture2D(uNoise, p.zy) * w.x + texture2D(uNoise, p.xz) * w.y + texture2D(uNoise, p.xy) * w.z; }
vec3 triN(vec3 p, vec3 w){
  vec2 a = texture2D(uNoise, p.zy).gb - 0.502, b = texture2D(uNoise, p.xz).gb - 0.502, c = texture2D(uNoise, p.xy).gb - 0.502;
  return vec3(0.0, a.y, a.x) * w.x + vec3(b.x, 0.0, b.y) * w.y + vec3(c.x, c.y, 0.0) * w.z;
}
float gRough, gMetal, gEmis, gSpark; vec3 gW; vec3 gBump;
vec3 strata(vec3 p, out float dark){
  float w1 = texture2D(uNoise, p.xz * 0.013 + p.y * 0.01).r, w2 = texture2D(uNoise, p.zx * 0.041 + 0.37).r;
  float v = p.y * 0.62 + w1 * 6.5 + w2 * 1.3 + p.x * 0.05 - p.z * 0.03;
  float s1 = 0.5 + 0.5 * sin(v * 3.1), s2 = 0.5 + 0.5 * sin(v * 8.3 + w2 * 5.0), s3 = 0.5 + 0.5 * sin(v * 19.0);
  vec3 ivory = vec3(0.60, 0.555, 0.53), rose = vec3(0.40, 0.235, 0.235), rust = vec3(0.17, 0.066, 0.058), ink = vec3(0.055, 0.045, 0.06);
  vec3 c = mix(ivory, rose, smoothstep(0.25, 0.85, s1));
  c = mix(c, rust, smoothstep(0.5, 1.0, s2 + (texture2D(uNoise, vec2(p.x - p.z, p.y * 2.0) * 0.33).r - 0.5) * 0.5) * 0.85);
  float fr = texture2D(uNoise, vec2(p.x + p.z, p.y * 3.0) * 0.21).r; dark = smoothstep(0.62, 1.0, s3 * (0.45 + 0.35 * s1 + 0.35 * fr)) * (0.35 + 0.9 * fr);
  return mix(c, ink, dark * 0.85);
}
vec3 waves(vec3 p, vec3 n, float cell){
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${Pn}; i++) {
    float k = uWaveC[i].w; if (k <= 0.001) continue;
    vec3 dv = p - uWaves[i].xyz; float d = length(dv), r = uWaves[i].w;
    float ring = exp(-pow((d - r) * 1.5, 2.0)), tail = step(d, r) * exp(-(r - d) * 0.34);
    float facing = 0.3 + 0.7 * max(0.0, dot(n, -dv / max(d, 0.05)));
    float lines = smoothstep(0.75, 1.0, sin(d * 9.0) * 0.5 + 0.5);
    float e = ring * (0.6 + 0.95 * cell) + tail * (0.07 + 0.2 * lines + 0.13 * smoothstep(0.6, 1.0, cell));
    sum += uWaveC[i].rgb * e * facing * k * min(1.0, 0.3 + d * 0.35) / (1.0 + d * 0.13);
  }
  return sum;
}
`;function He(s,t={}){const e=new Nm({roughness:.7,metalness:0,vertexColors:s!=="salt",side:t.side??$n,map:t.map??null});return e.u={uDyn:{value:new Pt(0,0,0)},uHollow:{value:t.hollow?1:0},uGlow:{value:1}},e.defines={...e.defines,...t.dynamic?{DYN:""}:{}},e.onBeforeCompile=n=>{Object.assign(n.uniforms,de,e.u),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Ym).replace("#include <project_vertex>",`#include <project_vertex>
`+$m);const i=`
      gW = pow(abs(vGn), vec3(4.0)); gW /= (gW.x + gW.y + gW.z);
      vec4 n1 = tri(vGp * 0.31, gW), n2 = tri(vGp * 1.35, gW), n3 = tri(vGp * 5.3, gW);
      gBump = triN(vGp * 0.31, gW) * 1.6 + triN(vGp * 1.35, gW) * 1.25 + triN(vGp * 5.3, gW) * 0.8;
      float dk; vec3 c = strata(vGp, dk);
      float up = smoothstep(0.75, 0.95, vWn.y);
      c = mix(c, vec3(0.30, 0.235, 0.215) * (0.7 + 0.6 * n1.r), up * 0.72);        // trodden floor
      c *= (0.5 + 0.62 * n2.r + 0.3 * (n1.a - 0.5)) * (0.62 + 0.6 * n3.r + 0.35 * (n3.a - 0.5));
      c = mix(c, vec3(0.9, 0.88, 0.86), uBleach * 0.85);
      gSpark = n2.a; gMetal = 0.0; gEmis = 0.0;
      gRough = mix(0.62, 0.86, n1.r) - up * 0.08; gRough = mix(gRough, 0.16, max(smoothstep(0.93, 0.97, n2.a), smoothstep(0.9, 0.96, n3.a)) * (1.0 - dk));
      diffuseColor.rgb = c;`,r=`
      gW = pow(abs(vGn), vec3(4.0)); gW /= (gW.x + gW.y + gW.z);
      float ty = vPm.w * 10.0 + 0.5; vec3 c = vColor; gBump = vec3(0.0); gSpark = 0.4;
      #ifdef USE_MAP
      c *= texture2D(map, vMapUv).rgb;
      #endif
      gRough = vPm.x; gMetal = vPm.y; gEmis = vPm.z * 10.0;
      if (ty < 1.0) { vec4 n = tri(vGp * 0.9, gW); c *= 0.8 + 0.4 * n.r; }
      else if (ty < 2.0) { vec4 n = tri(vGp * vec3(2.2, 0.35, 2.2), gW); float g = 0.5 + 0.5 * sin(n.r * 26.0); c *= 0.55 + 0.6 * n.r - 0.18 * g; gRough += 0.15 * g; gBump = triN(vGp * vec3(2.2, 0.35, 2.2), gW) * 0.8; }
      else if (ty < 3.0) { vec4 n = tri(vGp * 1.1, gW), q = tri(vGp * 0.35, gW); float v = smoothstep(0.62, 0.86, n.r * 0.6 + q.r * 0.6 + (1.0 - vBake.a) * 0.3); c = mix(c, vec3(0.12, 0.19, 0.15), v * 0.6); gRough = mix(gRough, 0.85, v); gMetal *= 1.0 - v * 0.8; gBump = triN(vGp * 1.1, gW) * 0.5; }
      else if (ty < 4.0) { vec4 n = tri(vGp * 5.0, gW), q = tri(vGp * 0.4, gW); c *= 0.55 + 0.5 * n.r + 0.35 * q.r; gBump = triN(vGp * 5.0, gW) * 1.1; }
      else if (ty < 5.0) { vec4 n = tri(vGp * 1.3, gW); c = mix(c, vec3(0.115, 0.058, 0.036), smoothstep(0.35, 1.0, n.r)); gRough = mix(gRough, 0.95, n.r); gBump = triN(vGp * 1.3, gW) * 0.8; }
      else if (ty < 6.0) { vec4 n = tri(vGp * 1.7, gW), q = tri(vGp * 6.0, gW); c *= 0.6 + 0.5 * n.r + 0.2 * q.r; gSpark = q.a; gRough = mix(gRough, 0.2, smoothstep(0.93, 0.98, q.a)); gBump = triN(vGp * 1.7, gW) * 1.1 + triN(vGp * 6.0, gW) * 0.5; }
      else { vec4 n = tri(vGp * 0.8, gW), q = tri(vGp * 3.0, gW); c *= 0.7 + 0.45 * n.r; c = mix(c, vec3(0.23, 0.12, 0.07), smoothstep(0.55, 0.9, q.r * n.r * 1.7) * 0.4); }
      diffuseColor.rgb = c;`;n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Km).replace("#include <color_fragment>",s==="salt"?i:r).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(gRough, 0.06, 1.0);").replace("#include <metalnessmap_fragment>","float metalnessFactor = gMetal;").replace("#include <normal_fragment_maps>",`
        { vec3 b = gBump - vGn * dot(gBump, vGn);
        #ifdef DYN
          normal = normalize(normal - normalMatrix * b * faceDirection);
        #else
          normal = normalize(normal - mat3(viewMatrix) * b);
        #endif
        }`).replace("#include <emissivemap_fragment>",`
        vec3 wn = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
        vec3 wv = waves(vWp, wn, gSpark);
        if (uHollow > 0.5) { float l = dot(wv, vec3(0.33)); wv = vec3(0.95, 0.12, 0.5) * l * 1.9; diffuseColor.rgb *= 0.82; }
        totalEmissiveRadiance += wv * (0.35 + 0.65 * diffuseColor.rgb + 0.2) + vColorE() * gEmis * uGlow;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        { vec3 bk = vBake.rgb * vBake.rgb * 1.55 * uBake + uDyn * 0.55;
          vec3 dl = uLamp.xyz - vWp; float ld = dot(dl, dl);
          vec3 sss = ${s==="prop"?"vec3(0.0)":"vec3(1.0, 0.46, 0.33) * uLamp.w * 0.32 * exp(-ld * 0.7)"};
          float bumpAO = clamp(1.0 + dot(gBump, vec3(0.3, 1.0, 0.2)) * 0.8, 0.5, 1.4);
          reflectedLight.indirectDiffuse += (bk * bumpAO + uAmb * (0.5 + 0.5 * wn.y * 0.6 + 0.2) * vBake.a + sss) * diffuseColor.rgb * (1.0 - 0.6 * gMetal);
          // Baked light still glances off polished things.
          float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0);
          reflectedLight.indirectSpecular += bk * (fr * 0.5 * (1.0 - gRough) + gMetal * 0.35) * mix(vec3(0.5), diffuseColor.rgb, gMetal);
          reflectedLight.directDiffuse *= 0.35 + 0.65 * vBake.a; reflectedLight.directDiffuse /= 1.0 + 0.75 * max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g);
        }`).replace("void main() {",`${s==="salt"?"vec3 vColorE(){ return vec3(0.0); }":"vec3 vColorE(){ return vColor; }"}
void main() {`)},e.customProgramCacheKey=()=>s+(t.dynamic?"d":"")+(t.map?"m":""),e}class jm{motes;burst;bp;bv;bl;n=0;N=260;constructor(t){const n=new Float32Array(1560);for(let o=0;o<n.length;o++)n[o]=Math.random()*14;const i=new Ae;i.setAttribute("position",new we(n,3));const r="varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * vA * smoothstep(0.5, 0.05, d), 1.0); }";this.motes=new ql(i,new pn({uniforms:{uTime:de.uTime,uLamp:de.uLamp},transparent:!0,depthWrite:!1,blending:bs,fragmentShader:r,vertexShader:`
      uniform float uTime; uniform vec4 uLamp; varying float vA; varying vec3 vC;
      void main(){ vec3 d = vec3(sin(uTime * 0.11 + position.y), -0.04 * uTime * 1.0 + 0.2 * sin(uTime * 0.2 + position.x), cos(uTime * 0.09 + position.z * 1.3)) * 0.6;
        vec3 q = mod(position + d - cameraPosition, 14.0) - 7.0 + cameraPosition; vec4 v = viewMatrix * vec4(q, 1.0); float l = distance(q, uLamp.xyz);
        vA = uLamp.w * 0.9 / (0.35 + l * l) * smoothstep(0.25, 0.8, -v.z) + 0.006; vC = vec3(1.0, 0.72, 0.5); gl_Position = projectionMatrix * v; gl_PointSize = clamp(9.0 / max(-v.z, 0.2), 1.0, 5.0); }`})),this.motes.frustumCulled=!1,t.add(this.motes),this.bp=new Float32Array(this.N*3).fill(-99),this.bv=new Float32Array(this.N*3),this.bl=new Float32Array(this.N);const a=new Ae;a.setAttribute("position",new we(this.bp,3)),a.setAttribute("life",new we(this.bl,1)),this.burst=new ql(a,new pn({uniforms:{uLamp:de.uLamp},transparent:!0,depthWrite:!1,blending:bs,fragmentShader:r,vertexShader:"attribute float life; uniform vec4 uLamp; varying float vA; varying vec3 vC; void main(){ vec4 v = viewMatrix * vec4(position, 1.0); float l = distance(position, uLamp.xyz); vA = life * (0.05 + uLamp.w * 0.5 / (0.5 + l * l)); vC = vec3(1.0, 0.8, 0.68); gl_Position = projectionMatrix * v; gl_PointSize = (3.0 + 26.0 * (1.0 - life)) / max(-v.z, 0.3); }"})),this.burst.frustumCulled=!1,t.add(this.burst)}puff(t,e,n=.4,i=.5){for(let r=0;r<e;r++){const a=this.n++%this.N;for(let o=0;o<3;o++)this.bp[a*3+o]=t[o]+(Math.random()-.5)*n*1.4,this.bv[a*3+o]=(Math.random()-.5)*1.3+(o===1?i:0);this.bl[a]=1}}update(t){let e=!1;for(let n=0;n<this.N;n++)if(!(this.bl[n]<=0)){e=!0,this.bl[n]=Math.max(0,this.bl[n]-t*.45);for(let i=0;i<3;i++)this.bv[n*3+i]*=Math.exp(-t*2.4),this.bp[n*3+i]+=this.bv[n*3+i]*t;this.bp[n*3+1]-=t*.12}this.burst.visible=e,e&&(this.burst.geometry.attributes.position.needsUpdate=!0,this.burst.geometry.attributes.life.needsUpdate=!0)}}function Zm(s){const t={name:"Brine",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uNoise:{value:null},uMirror:{value:1},uWaves:{value:[]},uWaveC:{value:[]}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv = textureMatrix * vec4(position, 1.0); vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse, uNoise; uniform vec3 color; uniform float uTime, uMirror; uniform vec4 uWaves[${Pn}], uWaveC[${Pn}]; varying vec4 vUv; varying vec3 vW;
      void main(){ vec2 n = texture2D(uNoise, vW.xz * 0.11 + uTime * 0.006).gb + texture2D(uNoise, vW.zx * 0.23 - uTime * 0.009).gb - 1.004; vec3 glow = vec3(0.0);
        for (int i = 0; i < ${Pn}; i++) { if (uWaveC[i].w <= 0.001) continue; vec2 dv = vW.xz - uWaves[i].xz; float d = length(vec3(dv, vW.y - uWaves[i].y)); float r = exp(-pow((d - uWaves[i].w) * 1.6, 2.0)); n += normalize(dv + 0.001) * r * 0.5 * sin((d - uWaves[i].w) * 9.0) * uWaveC[i].w; glow += uWaveC[i].rgb * r * uWaveC[i].w * 0.35; }
        vec3 v = normalize(cameraPosition - vW); float f = 0.06 + 0.94 * pow(1.0 - clamp(v.y, 0.0, 1.0), 3.2); vec4 uv = vUv; uv.xy += n * 0.10 * uv.w;
        vec3 refl = uMirror > 0.5 ? texture2DProj(tDiffuse, uv).rgb : vec3(0.05, 0.028, 0.022) * (1.0 + n.x * 3.0); gl_FragColor = vec4(vec3(0.004, 0.003, 0.005) + color * 0.0 + refl * f * 0.9 + glow, 1.0); }`},e=new os(12.9,18.2),n=new Dr(e,{textureWidth:s,textureHeight:s,clipBias:.01,shader:t,multisample:0});n.rotation.x=-Math.PI/2,n.position.set(0,-.13,-101);const i=n.material;i.uniforms.uTime=de.uTime,i.uniforms.uNoise=de.uNoise,i.uniforms.uWaves=de.uWaves,i.uniforms.uWaveC=de.uWaveC;const r=n.onBeforeRender;let a=!0;return n.onBeforeRender=(...o)=>{a&&r.apply(n,o)},{mesh:n,setQuality(o){a=o,i.uniforms.uMirror.value=o?1:0}}}const Jm=new Gc(-1,1,1,-1,0,1);class Qm extends Ae{constructor(){super(),this.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new le([0,2,0,0,2,0],2))}}const tg=new Qm;class eg{constructor(t){this._mesh=new qt(tg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const vs=6,ng="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",_s=(s,t,e={})=>new pn({vertexShader:ng,fragmentShader:s,uniforms:t,defines:e,depthTest:!1,depthWrite:!1}),ec=`
uniform sampler2D tDepth; uniform mat4 uInvProj, uInvView; varying vec2 vUv;
vec3 viewPos(vec2 uv){ float d = texture2D(tDepth, uv).x; vec4 p = uInvProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
`;class ig{gl;scene=new Wl;camera=new Xe(70,1,.05,90);hands=new Wl;handCam=new Xe(56,1,.02,6);quality="medium";scale=1;autoScale=!0;w=1;h=1;slow=0;fast=0;rt;half;blooms=[];lum=new bn(1,1,{type:Ln});lumPx=new Uint8Array(4);frame=0;exposure=1;exposureBias=1;quad=new eg;fog={uL:{value:Array.from({length:vs},()=>new te)},uC:{value:Array.from({length:vs},()=>new P)},uDensity:{value:.03},uTint:{value:new Pt(.4,.35,.35)}};look={uGrain:{value:.06},uVig:{value:1},uSat:{value:1},uFade:{value:0},uFadeC:{value:new Pt(0,0,0)},uHush:{value:0},uWarp:{value:0},uDof:{value:new dt(4,0)},uGamma:{value:1},uSalt:{value:0},uBars:{value:0}};mFog;mDown;mUp;mOut;mLum;constructor(t){this.gl=new gm({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=fc,this.gl.shadowMap.autoUpdate=!0,this.gl.toneMapping=qn,this.gl.outputColorSpace=Ei,this.gl.autoClear=!1,this.gl.info.autoReset=!1,this.scene.matrixWorldAutoUpdate=!0;const e={tDepth:{value:null},uInvProj:{value:new $t},uInvView:{value:new $t}};this.mFog=_s(`${ec}
      uniform sampler2D uNoise; uniform float uTime, uDensity; uniform vec3 uTint; uniform vec4 uL[${vs}]; uniform vec3 uC[${vs}]; uniform vec2 uRes; uniform mat4 uProj; uniform vec4 uWaves[4]; uniform vec4 uWaveC[4];
      void main(){
        vec3 vp = viewPos(vUv); vec3 ro = uInvView[3].xyz, wp = (uInvView * vec4(vp, 1.0)).xyz;
        vec3 rd = wp - ro; float L = min(length(rd), 60.0); rd = normalize(rd);
        vec3 col = vec3(0.0);
        float drift = texture2D(uNoise, (ro.xz + rd.xz * min(L, 6.0)) * 0.045 + vec2(uTime * 0.006, uTime * 0.004) + rd.y * 0.1).r;
        float dust = 0.55 + 0.9 * drift;
        for (int i = 0; i < ${vs}; i++) {
          if (uL[i].w <= 0.0) continue;
          vec3 q = ro - uL[i].xyz; float b = dot(rd, q), c = sqrt(max(dot(q, q) - b * b, 0.0) + 0.05);
          float s = (atan((L + b) / c) - atan(b / c)) / c;           // closed form of the scattering integral
          col += uC[i] * s;
        }
        col *= uDensity * dust * 0.95;
        float fogA = 1.0 - exp(-L * uDensity * 0.9);
        col += uTint * fogA * uDensity * 0.22 * dust;
        float ao = 1.0;
        #if SAMPLES > 0
          vec2 px = 1.0 / uRes;
          vec3 dx = viewPos(vUv + vec2(px.x, 0.0)) - vp, dy = viewPos(vUv + vec2(0.0, px.y)) - vp; vec3 n = normalize(cross(dx, dy));
          float a = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)))) * 6.283, occ = 0.0;
          float rad = 0.55;
          for (int i = 0; i < SAMPLES; i++) {
            float fi = (float(i) + 0.5) / float(SAMPLES), an = a + float(i) * 2.4;
            vec2 o = vec2(cos(an), sin(an)) * sqrt(fi) * rad * 0.7 / max(-vp.z, 0.3) * vec2(uProj[0][0], uProj[1][1]) * 0.5;
            vec3 s = viewPos(vUv + o) - vp; float l = length(s);
            occ += max(0.0, dot(s, n) / (l + 0.02) - 0.12) * smoothstep(rad * 1.6, 0.0, l);
          }
          ao = clamp(1.0 - occ * 2.1 / float(SAMPLES), 0.0, 1.0);
        #endif
        gl_FragColor = vec4(col, ao);
      }`,{...e,uNoise:de.uNoise,uTime:de.uTime,...this.fog,uRes:{value:new dt},uProj:{value:new $t},uWaves:de.uWaves,uWaveC:de.uWaveC},{SAMPLES:8}),this.mDown=_s(`uniform sampler2D tA, tB; uniform vec2 uPx; uniform float uFirst; varying vec2 vUv;
      vec3 g(vec2 o){ vec3 c = texture2D(tA, vUv + o * uPx).rgb; if (uFirst > 0.5) { c += texture2D(tB, vUv).rgb; float l = max(c.r, max(c.g, c.b)); c *= smoothstep(0.55, 1.6, l); c = min(c, vec3(8.0)); } return c; }
      void main(){ gl_FragColor = vec4((g(vec2(0.0)) * 4.0 + g(vec2(1.0)) + g(vec2(-1.0)) + g(vec2(1.0, -1.0)) + g(vec2(-1.0, 1.0))) / 8.0, 1.0); }`,{tA:{value:null},tB:{value:null},uPx:{value:new dt},uFirst:{value:0}}),this.mUp=_s(`uniform sampler2D tA; uniform vec2 uPx; varying vec2 vUv;
      void main(){ vec3 c = vec3(0.0); for (int i = 0; i < 8; i++) { float a = float(i) * 0.7854; c += texture2D(tA, vUv + vec2(cos(a), sin(a)) * uPx * 1.6).rgb; } gl_FragColor = vec4(c / 8.0, 1.0); }`,{tA:{value:null},uPx:{value:new dt}}),this.mUp.blending=bs,this.mUp.transparent=!0,this.mLum=_s("uniform sampler2D tA; varying vec2 vUv; void main(){ float s = 0.0; for (int y = 0; y < 5; y++) for (int x = 0; x < 7; x++) { vec3 c = texture2D(tA, vec2(0.14 + float(x) * 0.12, 0.14 + float(y) * 0.18)).rgb; s += log(0.004 + dot(c, vec3(0.3, 0.55, 0.15))); } gl_FragColor = vec4(clamp(exp(s / 35.0) * 2.0, 0.0, 1.0)); }",{tA:{value:null}}),this.mOut=_s(`${ec}
      uniform sampler2D tScene, tHalf, tBloom, uNoise; uniform vec2 uRes, uDof; uniform float uTime, uExp, uGrain, uVig, uSat, uFade, uHush, uWarp, uGamma, uSalt, uBars, uFogD; uniform vec3 uFadeC;
      vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
      vec3 scn(vec2 uv){ return texture2D(tScene, uv).rgb; }
      vec3 fxaa(vec2 uv){
        vec2 px = 1.0 / uRes; vec3 L = vec3(0.3, 0.59, 0.11);
        vec3 m = scn(uv); float lm = sqrt(dot(m, L)), a = sqrt(dot(scn(uv + px * vec2(-1.0, -1.0)), L)), b = sqrt(dot(scn(uv + px * vec2(1.0, -1.0)), L)), c = sqrt(dot(scn(uv + px * vec2(-1.0, 1.0)), L)), d = sqrt(dot(scn(uv + px), L));
        float mn = min(lm, min(min(a, b), min(c, d))), mx = max(lm, max(max(a, b), max(c, d)));
        if (mx - mn < max(0.03, mx * 0.12)) return m;
        vec2 dir = vec2(-((a + b) - (c + d)), (a + c) - (b + d));
        dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + max((a + b + c + d) * 0.03, 0.008)), -6.0, 6.0) * px;
        vec3 r1 = 0.5 * (scn(uv + dir * -0.1667) + scn(uv + dir * 0.1667)), r2 = r1 * 0.5 + 0.25 * (scn(uv - dir * 0.5) + scn(uv + dir * 0.5));
        float l2 = sqrt(dot(r2, L)); return (l2 < mn || l2 > mx) ? r1 : r2;
      }
      void main(){
        vec2 uv = vUv, c = uv - 0.5; float r2 = dot(c, c);
        uv += uWarp * 0.022 * vec2(sin(uv.y * 13.0 + uTime * 2.1), cos(uv.x * 11.0 - uTime * 1.7)) * (0.35 + r2 * 3.0);
        uv = 0.5 + (uv - 0.5) * (1.0 - uWarp * 0.05 * sin(uTime * 1.3));
        vec3 vp = viewPos(uv); float L = length(vp);
        vec3 col;
        float coc = uDof.y > 0.001 ? clamp(abs(1.0 / uDof.x - 1.0 / max(-vp.z, 0.1)) * uDof.x * uDof.y, 0.0, 1.0) : 0.0;
        if (coc > 0.04) {
          col = vec3(0.0); float ws = 0.0;
          for (int i = 0; i < 18; i++) { float a = float(i) * 2.39996, q = sqrt((float(i) + 0.5) / 18.0) * coc * 11.0; vec3 s = scn(uv + vec2(cos(a), sin(a)) * q / uRes * (uRes.y / 720.0)); float w = 1.0 + dot(s, vec3(0.4)); col += s * w; ws += w; } col /= ws;
        } else col = fxaa(uv);
        float ca = 0.0016 + uWarp * 0.004; col.r = mix(col.r, scn(uv + c * ca * 2.0).r, 0.7); col.b = mix(col.b, scn(uv - c * ca * 2.0).b, 0.7);
        vec4 hf = texture2D(tHalf, uv);
        col = col * hf.a * exp(-L * uFogD * 0.55) + hf.rgb;
        col += texture2D(tBloom, uv).rgb * 0.13;
        col *= uExp;
        // Grade: lifted oxblood shadows, ivory highlights, nothing pure black but the unknown.
        float l = dot(col, vec3(0.28, 0.6, 0.12));
        col = mix(vec3(l), col, uSat * (1.0 - uHush * 0.75));
        col = max(vec3(0.0), col - 0.0035); col = aces(col * 1.05); col = mix(col, col * col * (3.0 - 2.0 * col), 0.35);
        col = mix(col, col * vec3(1.05, 0.98, 0.94), smoothstep(0.1, 0.8, l)); col += vec3(0.010, 0.004, 0.007) * (1.0 - l);
        float vig = 1.0 - smoothstep(0.12, 0.62, r2 * (1.1 + uHush * 2.4)) * (0.62 + 0.38 * uHush) * uVig; col *= vig;
        // Salt growing across the eye.
        if (uSalt > 0.001) { vec4 s = texture2D(uNoise, uv * vec2(1.7, 1.0) * 1.3); vec4 s2 = texture2D(uNoise, uv * vec2(1.7, 1.0) * 4.0); float e = smoothstep(0.0, 0.25, uSalt * 1.6 - (1.0 - r2 * 2.0) * 0.8 - s.r * 0.45); col = mix(col, vec3(0.62, 0.52, 0.47) * (0.35 + 0.8 * s2.a) * (0.5 + s.r * 0.6), e); }
        col = pow(col, vec3(1.0 / (2.2 * uGamma)));
        float gr = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 91.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5; col += gr * uGrain * (1.0 - 0.6 * l);
        col = mix(col, uFadeC, uFade);
        if (abs(vUv.y - 0.5) > 0.5 - uBars * 0.11) col = vec3(0.0);
        gl_FragColor = vec4(col, 1.0);
      }`,{...e,tScene:{value:null},tHalf:{value:null},tBloom:{value:null},uNoise:de.uNoise,uRes:{value:new dt},uTime:de.uTime,uExp:{value:1},uFogD:this.fog.uDensity,...this.look}),this.setQuality("medium")}setQuality(t){this.quality=t,this.scale=t==="high"?1:t==="medium"?.85:.65,this.mFog.defines.SAMPLES=t==="high"?10:t==="medium"?6:0,this.mFog.needsUpdate=!0,this.resize(this.w,this.h)}get shadowSize(){return this.quality==="high"?1024:this.quality==="medium"?768:512}resize(t,e){this.w=t,this.h=e;const n=Math.min(window.devicePixelRatio||1,this.quality==="high"?1.5:1);this.gl.setPixelRatio(1),this.gl.setSize(Math.max(1,Math.round(t*n)),Math.max(1,Math.round(e*n)),!1);const i=Math.max(2,Math.round(t*n*this.scale)),r=Math.max(2,Math.round(e*n*this.scale));this.camera.aspect=this.handCam.aspect=t/e,this.camera.updateProjectionMatrix(),this.handCam.updateProjectionMatrix();for(const o of[this.rt,this.half,...this.blooms])o?.dispose();this.rt=new bn(i,r,{type:di,depthTexture:new So(i,r,ui)});const a=o=>new bn(Math.max(1,i>>o),Math.max(1,r>>o),{type:di,depthBuffer:!1});this.half=a(1),this.blooms=[a(1),a(2),a(3),a(4)]}govern(t){if(!this.autoScale)return;t>1/40&&t<.2?(this.slow++,this.fast=0):t<1/56&&(this.fast++,this.slow=Math.max(0,this.slow-1));const e=this.quality==="high"?1:this.quality==="medium"?.85:.65;this.slow>45&&this.scale>.45?(this.scale=Math.max(.45,this.scale-.1),this.slow=0,this.resize(this.w,this.h)):this.fast>900&&this.scale<e&&(this.scale=Math.min(e,this.scale+.05),this.fast=0,this.resize(this.w,this.h))}pass(t,e){this.quad.material=t,this.gl.setRenderTarget(e),this.quad.render(this.gl)}render(t){const e=this.gl,n=this.camera;if(e.info.reset(),n.updateMatrixWorld(),e.setRenderTarget(this.rt),e.setClearColor(0,1),e.clear(),e.render(this.scene,n),this.hands.visible){const o=e.getContext();o.depthRange(0,.02),e.render(this.hands,this.handCam),o.depthRange(0,1)}for(const o of[this.mFog,this.mOut])o.uniforms.tDepth.value=this.rt.depthTexture,o.uniforms.uInvProj.value.copy(n.projectionMatrixInverse),o.uniforms.uInvView.value.copy(n.matrixWorld),o.uniforms.uRes.value.set(this.rt.width,this.rt.height);this.mFog.uniforms.uProj.value.copy(n.projectionMatrix),this.pass(this.mFog,this.half);let i=this.rt;this.blooms.forEach((o,l)=>{const h=this.mDown.uniforms;h.tA.value=i.texture,h.tB.value=this.half.texture,h.uFirst.value=l===0?1:0,h.uPx.value.set(1/i.width,1/i.height),this.pass(this.mDown,o),i=o}),e.autoClear=!1;for(let o=this.blooms.length-1;o>0;o--){const l=this.blooms[o];this.mUp.uniforms.tA.value=l.texture,this.mUp.uniforms.uPx.value.set(1/l.width,1/l.height),this.pass(this.mUp,this.blooms[o-1])}this.frame++%12===0&&(this.mLum.uniforms.tA.value=this.blooms[1]?this.rt.texture:null,this.pass(this.mLum,this.lum),e.readRenderTargetPixels(this.lum,0,0,1,1,this.lumPx));const r=Math.max(.6,Math.min(1.45,.062/(this.lumPx[0]/510+.034)));this.exposure+=(r-this.exposure)*Math.min(1,t*(r<this.exposure?2.2:.7));const a=this.mOut.uniforms;a.tScene.value=this.rt.texture,a.tHalf.value=this.half.texture,a.tBloom.value=this.blooms[0].texture,a.uExp.value=this.exposure*this.exposureBias,this.pass(this.mOut,null)}}const Gi={rules:[{t:"RULES OF THE HOUSE",s:46},{t:" ",s:14},{t:"I. Speak once.",s:36},{t:"II. Do not answer yourself.",s:36},{t:"III. What is returned",s:36},{t:"is not addressed to you.",s:36},{t:"IV. When the bell walks,",s:36},{t:"be no one.",s:36},{t:"V. If you hear a sound",s:36},{t:"you have not made,",s:36},{t:"make it.",s:36},{t:" ",s:14},{t:"O. Thole, Precentor. 1913",s:26,i:!0}],horn:[{t:"The horn does not hear you.",s:30},{t:"It hears what is returned.",s:30},{t:"Knock beside it, and wait.",s:26,i:!0}],shoes:[{t:"VISITORS WILL REMOVE THEIR SHOES",s:28},{t:"They will be kept for you.",s:26,i:!0}],unison:[{t:"THIS DOOR WANTS TWO",s:38},{t:"One horn returned, one horn live, together.",s:27},{t:"Brothers working alone will need to hurry.",s:24,i:!0}],nave:[{t:"IN THE NAVE",s:38},{t:"THE SERVICE IS CONTINUOUS",s:34},{t:"Do not let it lapse.",s:28,i:!0}],ante:[{t:"BEYOND HERE THE ORDER IS NOT KEPT",s:36},{t:"What you hear is owed.",s:30},{t:"Make it, there, in that number, before it lapses.",s:27,i:!0}]},Vi=Math.PI/2,th=[{id:"pruitt",pos:[-6.45,0,-53],ry:Vi,name:"Adela Pruitt",dates:"spoken 9 March 1912 · died 9 March 1912",text:"Tell Hal the blue cup is his. Tell him I did hear him come in.",voice:{pitch:185,rate:.85,breath:.45,shake:.03}},{id:"sayle",pos:[6.45,0,-53],ry:-Vi,name:"Edwin Sayle",dates:"returned 2 June 1913 · died 14 June 1913",text:"The stairs. Who has put out the lamp on the stairs?",voice:{pitch:112,rate:1,breath:.2},after:"Twelve days. He said it, and then he had twelve days to go and say it."},{id:"lottie",pos:[-6.45,0,-67],ry:Vi,name:"Lottie Marsh, aged six",dates:"returned 1 November 1913 · died 3 December 1913",text:"Eighteen, nineteen, twenty. Coming, ready or not. Brother? You are meant to be hiding.",voice:{pitch:310,rate:1.05,breath:.2},after:"Somebody took her down here and played a game with her. To make it come out right."},{id:"wife",pos:[7.95,0,-67],ry:Vi,name:"Mrs. J. Orrell",dates:"returned 1915 · completed 1919",text:"That is not my husband. My husband is at home. That is only his voice. Please, I should like to go up now.",voice:{pitch:205,rate:1.1,breath:.25,shake:.035},after:"Completed. They wrote completed."},{id:"thole",pos:[20.3,0,-53],ry:-Vi,name:"Osric Thole, Precentor",dates:"returned 1913 · not yet said",text:"(A breath, drawn in. As if to speak. Nothing follows it.)",voice:null,after:"He heard his own last word and he has not said it. He just has not said it."},{id:"maud",pos:[-20.3,0,-67],ry:Vi,name:"M. Vesterling",dates:"returned 1931 · not yet said",text:"(Knocking. Three. One. Two.)",voice:null,after:"I was nineteen in 1931. I had never heard of this place."}],wr=[{id:"letter",title:"From Pell & Anstey, solicitors",body:["14 January 1958","Dear Miss Vesterling,","You come recommended as a sounder: a person who can tell by knocking what is behind a wall. Our client wishes the salt workings at Low Quill sounded for voids before they are flooded in March.","We enclose an item from the house’s stores which we believe to be yours. It is a wax cylinder. The label is dated 1931. We have played it. It is a woman’s voice, and she gives your name, and says that she is behind the wall.","We should be glad to know how you would like it returned."]},{id:"guest",title:"The visitors’ book",pos:[-3.95,1.18,-9.1],label:"Read the visitors’ book",body:["Two columns: Went down. Came up.","The first column is full on every page. The second column stops in the autumn of 1913.","Someone has gone on ruling the lines for it.","The last entry is today’s date. The ink is dry and has been dry for a long time. Under Went down it says: M. Vesterling, sounder. Deaf on the left. She will not mention it."]},{id:"roster",title:"Attendant’s roster",pos:[9.7,.8,-54.3],label:"Read the roster",body:["For the brother on nights.","It cannot see and it does not reason. It has lost a sound and it goes to every sound to find out if that is the one. So: let it go to one that is not you.","You have fourteen seconds between a thing and its return. That is long enough to be elsewhere.","It listens with the mouth of the bell to the floor. When it does that, do not shift your weight.","In the felt cells it cannot hear you at all. Do not stay. You will want to.","Do not lead it about too often. Brother Amis did it every night for a week and on the seventh it did not go to the sound. It went to where he had gone after."]},{id:"service",title:"Order of continuous service",pos:[2.2,.75,-116.2],label:"Read the order of service",body:["The congregation was promised that the service would not stop. It has been explained to them that it has not stopped.","They will keep their places so long as they can hear something. It need not be music. Walking will do. A knock will do, and its return will do again fourteen seconds after, which is a mercy to a man with his hands full.","If it falls quiet they will come forward to see what is the matter.","Three stops, west aisle, east aisle, and the desk. Draw all three and she will play herself. The east gate opens to her return, not before."]},{id:"memo",title:"Thole, to the brothers",pos:[34.6,1.06,-108.6],label:"Read the memorandum",body:["3 June 1913","Mr. Sayle’s last words were returned to us last night in the ordinary way. Mr. Sayle is upstairs having his breakfast.","I have thought about what is owed. If the salt has given back a sound that no one ever makes, then there is a hole in things the exact shape of that sound, and I do not think a hole of that kind stays where it is.","I propose that Mr. Sayle be shown the stairs."]},{id:"slype",title:"A page folded small",pos:[6.4,.5,-37.2],label:"Read the folded page",body:["In your own handwriting, which you have not written:","She is early. She always looks smaller than you remember being.","Do not call out. She will hear it, and she will tell no one, and you know exactly what that costs because you are what it costs.","Three. One. Two. Then she goes on, and so do you."]},{id:"cochlea",title:"Scratched into a brass rib",pos:[0,0,0],label:"Read the scratches",body:["He said there was one room it could not hear and that he would go there when his word came for him.","He never went. He is afraid of what he would hear in it with the salt not talking.","He makes other people say things instead. He thinks if enough of them do, one of them will say his."]},{id:"deadroom",title:"A sounder’s card, 1953",pos:[52.4,-5.46,-64.9],label:"Read the card",body:["HARROW DEEP. 11 November 1953. Fall at the east heading.","Men unaccounted for: eleven.","Sounder: M. Vesterling. Position: rescue side, left ear to the rock.","Time listened: 45 seconds.","Heard: nothing","The last word has been written over so many times that it has gone through the card."]}];function sg(s){const t=(e,n,i)=>`${e} ${e===1?n:i}`;return{title:"Returned, Not Yet Said",body:["The hand is Thole’s and the ink is from 1931.","VESTERLING, Maud. Sounder. Entered by the lift, in felt.",`Item: ${t(s.knocks,"knock","knocks")} of a small hammer, to this page. Item: ${t(s.steps,"footfall","footfalls")}. ${s.returns?`Item: ${t(s.returns,"return","returns")}, which she listened to as though they might be someone else.`:""}`,s.deaths?`Item: ${t(s.deaths,"breath, interrupted","breaths, interrupted")}. Paid on account.`:"Item: no breath interrupted. She has been careful. It makes no difference to the total.",s.secrets?`Item: ${t(s.secrets,"wall","walls")} opened that we had closed.`:"Item: she has walked past our closed walls and not asked about them.","Item: one breath, just now, on reading her own name.","OUTSTANDING: three knocks, one, two. To be given at the room that does not hear. To be heard at Harrow Deep, 11 November 1953, by herself. Not yet said."]}}const oe={start:"Fourteen seconds. The solicitor said it like a joke. Whatever you do down there, it does again.",firstReturn:"That was me. That was my own foot.",hornWait:"It wants the return. Knock beside it, then keep still and let it come back.",figure:"There is somebody at the end with a lamp.",figure2:"Three. One. Two. That is not in the code book.",figureGone:"The other side of the bars. Warm. Nobody.",words:"All these little rooms.",tollSeen:"It walked past on its hands.",tollRule:"It went to where I was. Not to where I am.",tollLearn:"It did not go to the sound. It went to where I went after.",hollow:"Hollow. There is a room behind that. Three good ones will bring it down.",timed:"The door listens from here and opens over there. Fourteen seconds, and then it will not wait.",reed:"A reed for a horn. Bent brass. It still tastes of somebody.",shut:"It has shut behind me. Nothing comes through that. I can wait, and listen, and lift it when I like.",needReed:"This horn has no reed. It cannot hear a thing.",fitted:"Now one of me here and one of me there. Knock at one, walk, and knock at the other on the return.",nave:"They have been sitting so quietly.",naveMove:"They only stop when there is something to hear.",stop:"It is moving. Slowly, slowly.",organ:"The gate wants her return. Fourteen seconds.",ledger:"This was written in 1931.",ante:"That was a knock. I have not knocked.",ante2:"It is owed. Then I had better pay it.",slype:"I know this gallery. I know those bars.",slypeHer:"That is my coat.",slypeDone:"She stopped. She is writing it down as nothing.",precentor:"Do not listen. Do not listen to it.",dead:"Oh. I can hear out of it. I can hear out of the left.",dead2:"It does not come back in here. Nothing comes back.",hintMove:"Move with {move}. Look with the mouse.",hintKnock:"{knock} to knock. Sound is the only honest light down here.",hintCrouch:"Hold {crouch} to go quietly. Felt is quieter still.",hintRun:"Hold {run} to run. It will come back as running.",hintCover:"Hold {cover} to stop your ears.",hintBooth:"Felt. Nothing carries from here.",hintOwed:"Owed: {n}, at the gold."},rg={toll:{lines:["It lowered the bell over you","and inside it was quiet, and there was room."],under:"It was not the sound it had lost. It kept it anyway."},pew:{lines:["They made a space for you","in the second row."],under:"The service is continuous."},precentor:{lines:["He opened your mouth","and it was not his word either."],under:"He will ask the next one."}},ag=["ANTEPHON","","Conceived, written, built, lit and scored","in code, with no recorded sound","and no borrowed picture","","Set in IM Fell English,","cut for Dr. John Fell, revived by Igino Marini","","Three.js for the light","","With thanks to every sounder","who said what they heard"],Rt=(s,t={},...e)=>{const n=document.createElement(s);for(const i in t)n.setAttribute(i,t[i]);return n.append(...e),n};class og{constructor(t,e){this.root=t,this.input=e,this.p={};for(const n of["title","pause","settings","read","death","credits","papers","confirm"])this.p[n]=Rt("section",{id:n,class:"panel"});for(const n of["dot","voice","think","hint","prompt","owed","caps","card","saved"])this.bits[n]=Rt("div",{id:n}),t.append(this.bits[n]);this.bits.think.setAttribute("role","status"),t.append(...Object.values(this.p))}p;bits={};timers={};from="title";on=null;item(t,e,n=!1){const i=Rt("button",{"data-t":t,type:"button"},t);i.disabled=n;const r=()=>{J.play("knock",{gain:.09,variants:3,inner:!0,rate:1.2,lowpass:2600}),window.setTimeout(()=>{i.classList.remove("back"),i.offsetWidth,i.classList.add("back"),J.play("knock",{gain:.04,variants:3,inner:!0,rate:1.1,lowpass:900})},1400)};return i.addEventListener("mouseenter",()=>{i.disabled||r()}),i.addEventListener("click",()=>{J.play("latch",{gain:.25,inner:!0}),e()}),Rt("li",{},i)}menu(...t){return Rt("ul",{class:"menu"},...t)}show(t){for(const e in this.p)this.p[e].classList.toggle("on",e===t);t&&window.setTimeout(()=>this.p[t].querySelector("button:not([disabled])")?.focus({preventScroll:!0}),60)}get panel(){return Object.keys(this.p).find(t=>this.p[t].classList.contains("on"))??null}hideAll(){this.show(null)}title(){this.from="title";const t=Rt("h1",{class:"logo","aria-label":"ANTEPHON"});"Antephon".split("").forEach((a,o)=>t.append(Rt("span",{"data-c":a,style:`--i:${o}`,"aria-hidden":"true"},a)));const e=Qc(),n=this.on.hasSave(),i={paid:"Paid",arrears:"In Arrears",unsaid:"Unsaid"},r=Rt("div",{class:"ends"});if(e.length){r.append("Entries closed:");for(const a of["paid","arrears","unsaid"])r.append(e.includes(a)?Rt("b",{},i[a]):Rt("span",{},"—"))}this.p.title.replaceChildren(Rt("div",{class:"in"},Rt("div",{},t),this.menu(...n?[this.item("Continue",()=>this.on.play(!0))]:[],this.item(n?"New Game":"Go Down",()=>n?this.confirm():this.on.play(!1)),this.item("Settings",()=>this.settings()),this.item("Credits",()=>this.credits())),Rt("p",{class:"tag"},"Wear headphones. She is deaf in the left ear, and so are you."),r)),this.show("title")}confirm(){this.p.confirm.replaceChildren(Rt("div",{},Rt("h2",{},"Begin again?"),Rt("p",{class:"tag"},"The salt will let go of the descent you have already made."),this.menu(this.item("Begin again",()=>this.on.play(!1)),this.item("Keep it",()=>this.title())))),this.show("confirm")}pause(){this.from="pause",this.p.pause.replaceChildren(Rt("div",{},Rt("h2",{},"Be still"),this.menu(this.item("Go on",()=>this.on.resume()),this.item("Papers",()=>this.papers()),this.item("Settings",()=>this.settings()),this.item("Leave for the surface",()=>this.on.quit())))),this.show("pause")}papers(){const t=this.on.papers();this.p.papers.replaceChildren(Rt("div",{class:"sheet"},Rt("h2",{},"Papers"),this.menu(...wr.filter(e=>t.includes(e.id)).map(e=>this.item(e.title,()=>this.on.openPaper(e.id))),this.item("Back",()=>this.pause())))),this.show("papers")}credits(){this.p.credits.replaceChildren(Rt("div",{},Rt("div",{class:"roll"},ag.join(`
`)),Rt("p"),this.menu(this.item("Back",()=>this.title())))),this.show("credits")}back(){Ql(),this.from==="title"?this.title():this.pause()}escape(){const t=this.panel;return t==="settings"?(this.back(),!0):t==="papers"?(this.pause(),!0):t==="credits"||t==="confirm"?(this.title(),!0):!1}settings(){const t=Xt,e=l=>{Ql(),this.on.changed(l)},n=(l,h,f,c,u,d)=>{const m=Rt("output",{},d(t[h])),v=Rt("input",{type:"range",min:`${f}`,max:`${c}`,step:`${u}`,value:`${t[h]}`,"aria-label":l});return v.addEventListener("input",()=>{t[h]=+v.value,m.textContent=d(t[h]),e(h)}),Rt("div",{class:"row"},Rt("span",{},l),m,v)},i=(l,h,f,c)=>{const u=()=>f.find(m=>m[0]===t[h])??f[0],d=Rt("button",{class:"v",type:"button"},u()[1]);return d.addEventListener("click",()=>{const m=f.indexOf(u());t[h]=f[(m+1)%f.length][0],d.textContent=u()[1],e(h)}),Rt("div",{class:"row"},Rt("span",{},l),d,...c?[Rt("small",{},c)]:[])},r=[[!1,"Off"],[!0,"On"]],a=l=>`${Math.round(l*100)}%`,o=l=>{const h=Rt("button",{class:"v",type:"button"},sr(t.keys[l]));return h.addEventListener("click",()=>{h.textContent="press a key",window.setTimeout(()=>{this.input.capture=f=>{const c=Object.keys(t.keys).find(u=>t.keys[u]===f);c&&c!==l&&(t.keys[c]=t.keys[l]),t.keys[l]=f,e("keys"),this.settings()}},60)}),Rt("div",{class:"row"},Rt("span",{},Bm[l]),h)};this.p.settings.replaceChildren(Rt("div",{class:"sheet"},Rt("h2",{},"Settings"),Rt("div",{class:"cols"},Rt("div",{},i("Quality","quality",[["low","Low"],["medium","Medium"],["high","High"]]),i("Adaptive resolution","auto",r),n("Brightness","gamma",.7,1.6,.05,a),n("Field of view","fov",55,95,1,l=>`${l}°`),n("Head movement","bob",0,1.5,.1,a),n("Volume","volume",0,1,.02,a),i("Sound captions","captions",r,"Names a sound and the side it came from."),i("Balanced hearing","balanced",r,"Restores the left ear for the whole game."),i("The house is","mercy",[["merciful","Merciful"],["just","Just"],["strict","Strict"]],"How well things hear, and how long you have to pay.")),Rt("div",{},n("Mouse speed","sens",.2,3,.05,a),i("Invert look","invert",r),...Object.keys(Ts).map(o))),Rt("p"),this.menu(this.item("Default keys",()=>{t.keys={...Ts},e("keys"),this.settings()}),this.item("Back",()=>this.back())))),this.show("settings")}read(t,e){const n=Rt("div",{class:"sheet paper"},Rt("h3",{},t),...e.map(r=>Rt("p",r.startsWith("OUTSTANDING")?{class:"owed"}:{},r))),i=Rt("button",{type:"button"},"Put it down");i.addEventListener("click",()=>this.on.closeRead()),n.append(i),this.p.read.replaceChildren(n),this.show("read")}death(t,e,n){this.p.death.replaceChildren(Rt("div",{},...t.map(i=>Rt("p",{},i)),Rt("small",{},e,Rt("br"),n),this.menu(this.item("Go back down",()=>this.on.again()),this.item("Leave for the surface",()=>this.on.quit())))),this.show("death")}flash(t,e,n,i=""){const r=this.bits[t];window.clearTimeout(this.timers[t]),e!==null&&(r.innerHTML=e,r.className="on "+i),this.timers[t]=window.setTimeout(()=>r.classList.remove("on"),n*1e3)}think(t,e=4.5){this.flash("think",Mi(t),e)}voice(t,e,n=!1,i=6.5){this.flash("voice",`<i>${Mi(t)}</i>${Mi(e)}`,i,n?"gold":"")}hint(t,e=7){const n=Xt.keys,i=r=>`<kbd>${sr(n[r])}</kbd>`;this.flash("hint",Mi(oe[t]).replace("{move}",`<kbd>${["forward","left","back","right"].map(r=>sr(n[r])).join(" ")}</kbd>`).replace(/\{(\w+)\}/g,(r,a)=>i(a)),e)}hintRaw(t){t===null?this.bits.hint.classList.remove("on"):this.flash("hint",Mi(t),5)}saved(){this.flash("saved","The salt has this.",2.2)}card(t,e=""){const n=this.bits.card;t===null?n.classList.remove("on"):(n.innerHTML=t,n.className="on "+e)}lastPrompt="";prompt(t,e=0){const n=this.bits.prompt;if(!t){n.classList.remove("on");return}const i=`<kbd>${sr(Xt.keys.use)}</kbd> ${Mi(t)}`;i!==this.lastPrompt&&(this.lastPrompt=i,n.innerHTML=i+"<i></i>"),n.classList.add("on"),n.lastElementChild.style.width=`${e*100}%`}dot(t){this.bits.dot.classList.toggle("on",t)}owed(t,e=1){const n=this.bits.owed;if(t===null){n.classList.remove("on");return}n.dataset.n!==t&&(n.dataset.n=t,n.innerHTML=`Owed: ${Mi(t)}<i></i>`),n.classList.add("on"),n.lastElementChild.style.transform=`scaleX(${e})`}caption(t){const e=this.bits.caps;if(e.lastElementChild?.textContent===t)return;const n=Rt("div",{},t);for(e.append(n);e.children.length>4;)e.firstElementChild.remove();window.setTimeout(()=>n.remove(),2600)}quiet(){for(const t of["think","voice","hint","prompt","owed","dot"])this.bits[t].classList.remove("on")}get host(){return this.root}}const Mi=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;"),xs=new P;function hn(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;xs.copy(t),xs[n]=0,xs.normalize();const h=.5*a/(a+o),f=1-xs.angleTo(s)/l;return Math.sign(xs[e])===1?f*h:o/(a+o)+h+h*(1-f)}class lg extends Ti{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new P,l=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,d=f.length/6,m=new P,v=.5/i;for(let g=0,p=0;g<f.length;g+=3,p+=2)switch(o.fromArray(f,g),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),f[g+0]=h.x*Math.sign(o.x)+l.x*r,f[g+1]=h.y*Math.sign(o.y)+l.y*r,f[g+2]=h.z*Math.sign(o.z)+l.z*r,c[g+0]=l.x,c[g+1]=l.y,c[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[p+0]=hn(m,l,"z","y",r,n),u[p+1]=1-hn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[p+0]=1-hn(m,l,"z","y",r,n),u[p+1]=1-hn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[p+0]=1-hn(m,l,"x","z",r,t),u[p+1]=hn(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[p+0]=1-hn(m,l,"x","z",r,t),u[p+1]=1-hn(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[p+0]=1-hn(m,l,"x","y",r,t),u[p+1]=1-hn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[p+0]=hn(m,l,"x","y",r,t),u[p+1]=1-hn(m,l,"y","x",r,e);break}}}const B={oak:{c:4860956,r:.62,t:1},oakDark:{c:2758674,r:.55,t:1},deal:{c:8017462,r:.75,t:1},brass:{c:12159550,r:.34,m:.9,t:2},brassBright:{c:14067026,r:.24,m:.95,t:2},felt:{c:5902872,r:.98,t:3},feltDark:{c:2886415,r:1,t:3},iron:{c:2828844,r:.6,m:.7,t:4},paper:{c:13218956,r:.92,t:6},enamel:{c:14275264,r:.25,t:6},ink:{c:854797,r:.5,t:0},salt:{c:10125432,r:.7,t:5},saltWhite:{c:6180940,r:.62,t:5},coal:{c:1315606,r:.42,t:5},bone:{c:13086870,r:.58,t:5},amber:{c:16747066,r:.6,e:3.2,t:5},rose:{c:16736832,r:.6,e:2.4,t:5},flame:{c:16760944,r:1,e:9,t:0},leather:{c:2759188,r:.62,t:6},wool:{c:2303790,r:.98,t:3},cloth:{c:7035980,r:.96,t:3},wax:{c:13615264,r:.4,t:0}},va=new $t,cg=new Cn,hg=new fn,ug=new P,dg=new P(1,1,1),nc=new Ft,ar=new Pt;class Ne{pos=[];nor=[];col=[];pm=[];idx=[];ao=[];frame=new $t;at(t,e,n,i=0,r){const a=this.frame.clone();return this.frame.multiply(new $t().makeRotationY(i).setPosition(t,e,n)),r&&(r(),this.frame=a),this}add(t,e,n=0,i=0,r=0,a=0,o=0,l=0,h=1,f=h,c=h){va.compose(ug.set(n,i,r),cg.setFromEuler(hg.set(a,o,l,"YXZ")),dg.set(h,f,c)).premultiply(this.frame),nc.getNormalMatrix(va),ar.setHex(e.c);const u=t.attributes.position,d=t.attributes.normal,m=t.attributes.color,v=t.attributes.bake,g=t.attributes.pm,p=this.pos.length/3,_=new P;for(let M=0;M<u.count;M++)_.fromBufferAttribute(u,M).applyMatrix4(va),this.pos.push(_.x,_.y,_.z),_.fromBufferAttribute(d,M).applyMatrix3(nc).normalize(),this.nor.push(_.x,_.y,_.z),m?this.col.push(m.getX(M),m.getY(M),m.getZ(M)):this.col.push(ar.r,ar.g,ar.b),g?this.pm.push(g.getX(M)*255,g.getY(M)*255,g.getZ(M)*255,g.getW(M)*255):this.pm.push(e.r*255,(e.m??0)*255,Math.min(255,(e.e??0)/10*255),e.t/10*255),this.ao.push(v?v.getW(M):1);if(t.index)for(let M=0;M<t.index.count;M++)this.idx.push(p+t.index.getX(M));else for(let M=0;M<u.count;M++)this.idx.push(p+M);return this}box(t,e,n,i,r,a,o,l=0,h=0,f=0){const c=Math.min(i,r,a),u=c>.05?new lg(i,r,a,1,Math.min(.018,c*.2)):new Ti(i,r,a);return this.add(u,o,t,e,n,h,l,f),u.dispose(),this}cyl(t,e,n,i,r,a,o,l=12,h=0,f=0,c=0){const u=new Pr(r,i,a,l,1);return this.add(u,o,t,e,n,h,c,f),u.dispose(),this}ball(t,e,n,i,r,a=1,o=12){const l=new Co(i,o,Math.max(6,o>>1));return this.add(l,r,t,e,n,0,0,0,1,a,1),l.dispose(),this}lathe(t,e,n,i,r,a=0,o=0,l=0,h=20){const f=new Eo(t.map(([c,u])=>new dt(c,u)),h);return this.add(f,e,n,i,r,a,o,l),f.dispose(),this}ring(t,e,n,i,r,a,o=0,l=0){const h=new Po(i,r,6,22);return this.add(h,a,t,e,n,o,l),h.dispose(),this}tube(t,e,n,i=16,r=6){const a=new Lo(new $c(t.map(o=>new P(...o))),i,e,r);return this.add(a,n),a.dispose(),this}get empty(){return!this.idx.length}build(){const t=new Ae,e=this.pos.length/3,n=new Uint8Array(e*4);for(let i=0;i<e;i++)n[i*4+3]=this.ao[i]*255;return t.setAttribute("position",new le(this.pos,3)),t.setAttribute("normal",new le(this.nor,3)),t.setAttribute("color",new le(this.col,3)),t.setAttribute("pm",new fl(this.pm,4,!0)),t.setAttribute("bake",new fl(n,4,!0)),t.setIndex(this.idx),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function fg(s,t,e,n,i,r,a,o,l){const h=i+2,f=r+2,c=a+2,u=new Float32Array(h*f*c);let d=!1,m=!1,v=0;for(let I=0;I<c;I++)for(let D=0;D<f;D++)for(let N=0;N<h;N++){const V=s(t+N*o,e+D*o,n+I*o);u[v++]=V,V<0?d=!0:m=!0}if(!d||!m)return null;const g=(I,D,N)=>u[I+h*(D+f*N)],p=i+1,_=r+1,M=a+1,x=new Int32Array(p*_*M).fill(-1),A=[],E=[],T=[],C=1,S=o*.45;for(let I=0;I<M;I++)for(let D=0;D<_;D++)for(let N=0;N<p;N++){const V=[g(N,D,I),g(N+1,D,I),g(N,D+1,I),g(N+1,D+1,I),g(N,D,I+1),g(N+1,D,I+1),g(N,D+1,I+1),g(N+1,D+1,I+1)];let W=0;for(let _t=0;_t<8;_t++)V[_t]<0&&(W|=1<<_t);if(W===0||W===255)continue;let tt=0,X=0,rt=0,ht=0;for(let _t=0;_t<3;_t++)for(let Et=0;Et<8;Et++){if(Et&1<<_t)continue;const Wt=Et|1<<_t,ue=V[Et],Kt=V[Wt];if(ue<0==Kt<0)continue;const me=ue/(ue-Kt);tt+=(Et&1)+(_t===0?me:0),X+=(Et>>1&1)+(_t===1?me:0),rt+=(Et>>2&1)+(_t===2?me:0),ht++}const gt=t+(N+tt/ht)*o,Dt=e+(D+X/ht)*o,jt=n+(I+rt/ht)*o;let Y=s(gt+S,Dt,jt)-s(gt-S,Dt,jt),Q=s(gt,Dt+S,jt)-s(gt,Dt-S,jt),vt=s(gt,Dt,jt+S)-s(gt,Dt,jt-S);const it=(Math.hypot(Y,Q,vt)||1)*C;Y/=it,Q/=it,vt/=it,x[N+p*(D+_*I)]=A.length/3,A.push(gt,Dt,jt),E.push(Y,Q,vt)}const y=(I,D,N)=>x[I+p*(D+_*N)],L=(I,D,N,V,W)=>{I<0||D<0||N<0||V<0||(W?T.push(I,N,D,I,V,N):T.push(I,D,N,I,N,V))};for(let I=0;I<M;I++)for(let D=0;D<_;D++)for(let N=0;N<p;N++){const V=g(N,D,I)<0;D>0&&I>0&&N<i&&V!==g(N+1,D,I)<0&&L(y(N,D-1,I-1),y(N,D,I-1),y(N,D,I),y(N,D-1,I),V===l),N>0&&I>0&&D<r&&V!==g(N,D+1,I)<0&&L(y(N-1,D,I-1),y(N-1,D,I),y(N,D,I),y(N,D,I-1),V===l),N>0&&D>0&&I<a&&V!==g(N,D,I+1)<0&&L(y(N-1,D-1,I),y(N,D-1,I),y(N,D,I),y(N-1,D,I),V===l)}return{pos:new Float32Array(A),nor:new Float32Array(E),idx:new Uint32Array(T)}}const Vn=Math.PI*2;function ri(s,t,e){let n=Math.imul(s,374761393)^Math.imul(t,668265263)^Math.imul(e,506952120);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function As(s,t,e){const n=Math.floor(s),i=Math.floor(t),r=Math.floor(e);let a=s-n,o=t-i,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);const h=ri(n,i,r),f=ri(n+1,i,r),c=ri(n,i+1,r),u=ri(n+1,i+1,r),d=ri(n,i,r+1),m=ri(n+1,i,r+1),v=ri(n,i+1,r+1),g=ri(n+1,i+1,r+1),p=h+(f-h)*a,_=c+(u-c)*a,M=d+(m-d)*a,x=v+(g-v)*a,A=p+(_-p)*o,E=M+(x-M)*o;return A+(E-A)*l}const Sr=(s,t,e)=>s<t?t:s>e?e:s;function _a(s,t,e,n,i,r){if(t<=n){const o=s-e,l=-t;return o>0&&l>0?Math.hypot(o,l):Math.max(o,l)}if(i<=.01){const o=s-e,l=t-n;return o>0?Math.hypot(o,l):Math.max(o,l)}return(Math.pow(Math.pow(s/e,r)+Math.pow((t-n)/i,r),1/r)-1)*Math.min(e,i)}function pg(s,t){const e=t*Vn,n=s.r0-s.step*t,i=Math.PI+e,r=s.c[0]+n*Math.cos(i),a=s.c[2]+n*Math.sin(i),o=-s.step/Vn,l=o*Math.cos(i)-n*Math.sin(i),h=o*Math.sin(i)+n*Math.cos(i);return{x:r,z:a,y:s.c[1]-s.drop*(t/s.turns),yaw:Math.atan2(-l,-h),w:eh(s,t)}}function eh(s,t){let e=s.w;const n=s.r0-s.step*t;for(const[i,r]of s.bulges){const a=Math.abs(t-i)*Vn*n,o=Sr(1-(a-3)/3,0,1);e=Math.max(e,s.w+(r-s.w)*o*o*(3-2*o))}return e}let mr=0;function mg(s,t,e,n){if(s.t==="hall"){const v=s.a[0],g=s.a[2],p=s.b[0]-v,_=s.b[2]-g,M=Math.hypot(p,_)||1e-5,x=p/M,A=_/M,E=t-v,T=n-g,C=E*x+T*A,S=Math.abs(E*A-T*x),y=s.a[1]+(s.b[1]-s.a[1])*Sr(C/M,0,1);mr=y;let L=s.w,I=s.h;s.rib&&Math.abs((C/s.rib%1+1)%1-.5)*s.rib<.34&&(L-=.26,I-=.2);const D=_a(S,e-y,L,I,s.rise??0,s.p??2),N=s.cap??0,V=Math.max(-C-N,C-M-N);return D>0&&V>0?Math.hypot(D,V):Math.max(D,V)}if(s.t==="dome")return mr=s.c[1],_a(Math.hypot(t-s.c[0],n-s.c[2]),e-s.c[1],s.r,s.h,s.rise,s.p??2);const i=t-s.c[0],r=n-s.c[2],a=Math.hypot(i,r);let o=(Math.atan2(r,i)-Math.PI)%Vn;o<0&&(o+=Vn);let l=1e9,h=0;for(let v=-1;v<3;v++){const g=(o+v*Vn)/Vn,p=Sr(g,0,s.turns);let _;if(p===g)_=Math.abs(a-(s.r0-s.step*g));else{const M=s.r0-s.step*p,x=Math.PI+p*Vn;_=Math.hypot(i-M*Math.cos(x),r-M*Math.sin(x))}_<l&&(l=_,h=p)}const f=s.c[1]-s.drop*(h/s.turns);mr=f;let c=eh(s,h),u=s.h;const d=h*Vn*s.r0*.7;return Math.abs(d/3%1-.5)*3<.3&&(c-=.22,u-=.18),_a(l,e-f,c,u,s.rise*(c/s.w),1.5)}function nh(s){if(s.t==="hall"){const e=s.w+(s.cap??0)+.2;return{x0:Math.min(s.a[0],s.b[0])-e,x1:Math.max(s.a[0],s.b[0])+e,z0:Math.min(s.a[2],s.b[2])-e,z1:Math.max(s.a[2],s.b[2])+e,y0:Math.min(s.a[1],s.b[1]),y1:Math.max(s.a[1],s.b[1])+s.h+(s.rise??0)}}if(s.t==="dome")return{x0:s.c[0]-s.r,x1:s.c[0]+s.r,z0:s.c[2]-s.r,z1:s.c[2]+s.r,y0:s.c[1],y1:s.c[1]+s.h+s.rise};const t=s.r0+4;return{x0:s.c[0]-t,x1:s.c[0]+t,z0:s.c[2]-t,z1:s.c[2]+t,y0:s.c[1]-s.drop,y1:s.c[1]+s.h+s.rise*2}}function gg(s){if(s.t==="col"){const t=s.r+s.flare;return{x0:s.c[0]-t,x1:s.c[0]+t,z0:s.c[2]-t,z1:s.c[2]+t,y0:s.c[1],y1:s.top}}return{x0:s.c[0]-s.s[0],x1:s.c[0]+s.s[0],y0:s.c[1]-s.s[1],y1:s.c[1]+s.s[1],z0:s.c[2]-s.s[2],z1:s.c[2]+s.s[2]}}function vg(s,t,e){const n=i=>i.x0-e<t.x1&&i.x1+e>t.x0&&i.y0-e<t.y1&&i.y1+e>t.y0&&i.z0-e<t.z1&&i.z1+e>t.z0;return{airs:s.airs.filter(i=>n(nh(i))),solids:s.solids.filter(i=>n(gg(i)))}}function _g(s,t,e,n){if(s.t==="col"){const o=Sr((e-s.c[1])/(s.top-s.c[1]),0,1),l=Math.abs(o-.42)/.58,h=s.r+s.flare*Math.pow(l,2.6),f=Math.atan2(n-s.c[2],t-s.c[0]);return(Math.hypot(t-s.c[0],n-s.c[2])-h-Math.sin(f*9+e*.35)*.07)*.85}const i=Math.abs(t-s.c[0])-s.s[0],r=Math.abs(e-s.c[1])-s.s[1],a=Math.abs(n-s.c[2])-s.s[2];return Math.min(Math.max(i,r,a),0)+Math.hypot(Math.max(i,0),Math.max(r,0),Math.max(a,0))}let ih=0;function un(s,t,e,n){let i=1e3,r=0;for(const a of s.airs){const o=mg(a,t,e,n);o<i&&(i=o,r=mr)}for(const a of s.solids)i=Math.max(i,-_g(a,t,e,n));return ih=r,i}function xg(){return ih}function ic(s,t,e,n){let i=e;for(let r=0;r<40;r++){const a=-un(s,t,i,n);if(a<.012)return i-Math.max(a,0);if(i-=Math.max(a*.9,.012),i<e-6)break}return i}const se=(s,t,e,n,i,r,a)=>{const o=i[0]-n[0],l=i[1]-n[1],h=i[2]-n[2],f=s-n[0],c=t-n[1],u=e-n[2],d=Math.max(0,Math.min(1,(f*o+c*l+u*h)/(o*o+l*l+h*h+1e-6)));return Math.hypot(f-o*d,c-l*d,u-h*d)-(r+(a-r)*d)},qe=(s,t,e,n,i)=>(Math.hypot((s-n[0])/i[0],(t-n[1])/i[1],(e-n[2])/i[2])-1)*Math.min(i[0],i[1],i[2]),Bt=(s,t,e)=>{const n=Math.max(e-Math.abs(s-t),0)/e;return Math.min(s,t)-n*n*e*.25},ss=(s,t,e)=>-Bt(-s,-t,e),Dn=(s,t,e,n,i,r)=>{let a=1e3;for(let o=0;o+1<n.length;o++)a=Bt(a,se(s,t,e,n[o],n[o+1],i[o],i[o+1]),r);return a},Ls={base:10259325,deep:2889236,high:13616312,type:5,rough:.6},Mg={base:9666424,deep:3350559,high:13221561,type:5,rough:.62},yg={base:2830392,deep:789776,high:4936026,type:3,rough:.97},wg={base:6116162,deep:1313801,high:10326136,type:6,rough:.94},Sg={base:6968904,deep:1511436,high:9404268,type:6,rough:.6};function In(s,t,e,n){const i=[0,1,2].map(v=>Math.ceil((t[1][v]-t[0][v])/e)),r=fg(s,t[0][0],t[0][1],t[0][2],i[0],i[1],i[2],e,!1),a=r.pos.length/3,o=new Float32Array(a*3),l=new Uint8Array(a*4),h=new Uint8Array(a*4),f=new Pt(n.base),c=new Pt(n.deep),u=new Pt(n.high),d=new Pt;for(let v=0;v<a;v++){const g=r.pos[v*3],p=r.pos[v*3+1],_=r.pos[v*3+2],M=r.nor[v*3],x=r.nor[v*3+1],A=r.nor[v*3+2];let E=0,T=1;for(let y=1;y<=4;y++){const L=e*1.6*y;E+=Math.max(0,L-Math.max(0,s(g+M*L,p+x*L,_+A*L)))*T,T*=.7}const C=Math.max(0,1-E/e*.13),S=s(g-M*e*2,p-x*e*2,_-A*e*2)+e*2;d.copy(c).lerp(f,Math.min(1,C*1.15)).lerp(u,Math.max(0,Math.min(1,S/e*.5))*C),o.set([d.r,d.g,d.b],v*3),l[v*4+3]=C*255,h.set([n.rough*255,0,0,n.type/10*255],v*4)}const m=new Ae;return m.setAttribute("position",new we(r.pos,3)),m.setAttribute("normal",new we(r.nor,3)),m.setAttribute("color",new we(o,3)),m.setAttribute("bake",new we(l,4,!0)),m.setAttribute("pm",new we(h,4,!0)),m.setIndex(new we(r.idx,1)),m.computeBoundingSphere(),m}function Uo(s,t,e,n=1){let i=qe(s,t,e,[0,.03,.01],[.082,.105,.1]);return i=Bt(i,qe(s,t,e,[0,-.07-n*.015,-.03],[.05,.05+n*.012,.055]),.05),i=Bt(i,se(s,t,e,[0,.03,-.09],[0,-.012,-.108],.012,.017),.03),i=ss(i,-qe(s,t,e,[0,-.072-n*.02,-.09],[.024,.02+n*.026,.055]),.014),i=ss(i,-Math.min(qe(s,t,e,[.034,.032,-.098],[.021,.013,.026]),qe(s,t,e,[-.034,.032,-.098],[.021,.013,.026])),.018),i}const jn=(s,t,e,n)=>(As(s*9,t*9,e*9)-.5)*n+(As(s*27,t*27,e*27)-.5)*n*.45;function $i(s){const t=s==="kneel",e=t?1.16:s==="bow"?1.42:1.6,n=t?-.04:s==="bow"?-.24:s==="reach"?-.14:0,i=[.19,e-.23,n+.09],r=t?[.25,.72,-.12]:s==="ears"?[.36,e-.2,-.08]:s==="reach"?[.22,e-.32,-.4]:[.24,.95,-.02],a=t?[.03,.86,-.3]:s==="ears"?[.115,e+.01,-.02]:s==="reach"?[.13,e-.12,-.78]:[.1,.72,-.26];return In((l,h,f)=>{const c=Math.abs(l),u=Math.sin(Math.atan2(l,f)*9+h*2.2)*.022*Math.max(0,1-h);let d=t?Bt(se(l,h,f,[0,.17,.12],[0,.5,.12],.27,.2),se(l,h,f,[0,.13,-.12],[0,.12,.35],.2,.16),.14):se(l,h,f,[0,.12,.04],[0,.85,.05],.27,.165);d+=u,d=Bt(d,se(l,h,f,[0,t?.5:.85,.08],[0,e-.3,n+.09],.17,.165),.1),d=Bt(d,se(c,h,f,[.02,e-.22,n+.08],i,.09,.07),.07),d=Bt(d,Dn(c,h,f,[i,r,a],[.07,.052,.034],.03),.04),d=Bt(d,se(c,h,f,a,[a[0]*.8,a[1]+(s==="reach"?.03:.09),a[2]-(s==="reach"?.12:.01)],.032,.014),.03),d=Bt(d,se(l,h,f,[0,e-.2,n+.07],[0,e-.05,n+.03],.058,.052),.05);const m=ss(qe(l,h,f,[0,e+.03,n+.03],[.145,.185,.165]),-qe(l,h,f,[0,e-.01,n-.1],[.098,.15,.13]),.035);d=Bt(d,m,.03),d=Math.min(d,Uo(l,h-e,f-n-.02,1.7));const v=Math.pow(Math.max(0,As(l*14,h*1.4,f*14)-.55),1)*.09;return d-v+jn(l,h,f,.03)},[[-.48,-.06,s==="reach"?-1.02:-.55],[.48,e+.26,.62]],.029,Mg)}function bg(){return In((t,e,n)=>{const i=Math.abs(t);let r=se(i,e,n,[.09,.06,0],[.09,.5,.01],.06,.07);return r=Bt(r,se(i,e,n,[.09,.03,.02],[.095,.03,-.13],.045,.04),.03),r=Bt(r,se(t,e,n,[0,.52,.01],[0,1,0],.21,.15)+Math.sin(Math.atan2(t,n)*7)*.012,.05),r=Bt(r,se(t,e,n,[0,1,0],[0,1.3,.01],.15,.15),.08),r=Bt(r,se(i,e,n,[0,1.36,.02],[.17,1.33,.02],.08,.065),.05),r=Bt(r,Dn(t,e,n,[[-.18,1.33,.02],[-.24,1.06,0],[-.22,.98,-.26]],[.06,.05,.04],.03),.03),r=Bt(r,Dn(t,e,n,[[.18,1.33,.02],[.25,1.06,.04],[.24,.8,-.06]],[.06,.05,.04],.03),.03),r=Bt(r,se(t,e,n,[0,1.4,.02],[0,1.52,.01],.05,.05),.04),r=Math.min(r,Uo(t,e-1.6,n,0)),r=Bt(r,qe(t,e,n,[0,1.67,.015],[.1,.07,.115]),.02),r+jn(t,e,n,.008)},[[-.4,-.04,-.38],[.4,1.82,.3]],.026,yg)}function Eg(){const s=e=>.3+.13*Math.sin(Math.min(1,e*1.15)*2.6)+.27*Math.pow(1-e,2.6)-.24*Math.pow(e,7);return In((e,n,i)=>{const r=Math.max(0,Math.min(1,n/1.22)),a=Math.hypot(e,i),o=Math.atan2(e,-i);let l=Math.abs(a-s(r))-.03-.03*Math.pow(1-r,6);l=Math.max(l,-n,n-1.24);const h=n+Math.cos(o)*.09,f=Math.sin(h*27),c=Math.max(-(f*.05+.02),Math.max(.13-n,n-1.03),.17-Math.abs(Math.sin(o)));let u=ss(l,-c,.02);for(let v=0;v<9;v++)u=Bt(u,qe(e,n,i,[0,.22+v*.125,s((.22+v*.125)/1.22)+.03],[.05,.042,.075]),.035);u=Bt(u,qe(e,n,i,[0,1.2,.02],[.25,.14,.25]),.1);const d=Math.abs(e),m=Math.abs(i);return u=Bt(u,se(d,n,m,[.1,1.16,.1],[.36,1.1,.3],.13,.1),.09),u=Bt(u,Dn(e,n,i,[[0,1.26,0],[.05,1.42,.05],[-.02,1.52,.16]],[.07,.05,.02],.04),.08),u+jn(e,n,i,.022)},[[-.75,-.08,-.75],[.75,1.62,.75]],.03,Ls)}function Tg(){return In((t,e,n)=>{const i=Math.abs(t);let r=se(i,e,n,[.03,.02,.05],[.055,-.2,-.16],.042,.06);r=Bt(r,se(i,e,n,[.055,-.2,-.16],[.075,-.4,.05],.066,.092),.04),r=Bt(r,se(t,e,n,[0,-.42,.06],[0,-.92,.02],.135,.155)+Math.sin(Math.atan2(t,n)*8+e*5)*.009,.07),r=Bt(r,se(i,e,n,[.05,-.95,.02],[.155,-.93,.01],.07,.06),.05),r=Bt(r,Dn(i,e,n,[[.16,-.95,0],[.2,-1.2,-.05],[.13,-1.45,-.03]],[.052,.038,.024],.03),.03);for(const a of[-.02,0,.02])r=Bt(r,se(i,e,n,[.13+a,-1.47,-.03],[.125+a*1.7,-1.58,-.035],.017,.013),.014);r=Bt(r,se(t,e,n,[0,-.98,.02],[0,-1.1,.01],.05,.045),.04),r=Math.min(r,Uo(t,-(e+1.2),n,2.4));for(const a of[-.1,-.52,-.62,-.78]){const o=Math.hypot(t,n-.03)-(a<-.3?.165:.1);r=Math.min(r,Math.hypot(o,e-a-t*.2)-.013)}return r+jn(t,e,n,.01)},[[-.3,-1.64,-.32],[.3,.1,.3]],.02,{base:10721936,deep:2761248,high:14208186,type:5,rough:.8})}function Ag(s){return In((t,e,n)=>{let i=Dn(t,e,n,[[0,0,0],[.02,-.392,.01],[0,-1.12,0]],[.1,.062,.05],.05);return i=Bt(i,qe(t,e,n,[0,-1.12,.012],[.062,.075,.07]),.04),i+Math.sin(Math.atan2(t,n)*5+e*3)*.006+jn(t,e,n,.02)},[[-.18,-1.12-.14,-.18],[.18,.14,.18]],.024,Ls)}function Rg(s){return In((t,e,n)=>{let i=Bt(se(t,e,n,[.02,0,0],[.016,-1.4,0],.05,.026),se(t,e,n,[-.024,0,.01],[-.018,-1.4,.004],.045,.022),.012);return i=Bt(i,se(t,e,n,[0,-.05,0],[0,-1.4*.42,.012],.055,.03),.04),i+jn(t,e,n,.016)},[[-.13,-1.4-.08,-.13],[.13,.1,.13]],.021,Ls)}function Cg(){return In((s,t,e)=>{let n=qe(s,t,e,[0,-.02,-.02],[.06,.035,.07]);n=Bt(n,se(s,t,e,[0,.06,.01],[0,0,0],.03,.036),.03);const i=[[-1.5,.17],[-.62,.27],[-.18,.31],[.25,.29],[.7,.24]];for(const[r,a]of i){const o=Math.sin(r),l=-Math.cos(r);n=Bt(n,Dn(s,t,e,[[o*.05,-.02,l*.05],[o*a*.55,.035,l*a*.55],[o*a*.85,-.02,l*a*.85],[o*a,-.055,l*a]],[.022,.017,.014,.008],.008),.018)}return n+jn(s,t,e,.007)},[[-.34,-.09,-.36],[.28,.12,.12]],.0155,Ls)}function Pg(){return In((s,t,e)=>{const n=Math.atan2(s,e),i=Math.max(0,Math.min(1,(t-.2)/1.75)),r=.17+.3*Math.pow(1-i,1.5)+.05*Math.sin(i*3)+Math.sin(n*11+t*1.5)*.028*(1-i*.6);let a=Math.abs(Math.hypot(s,e*1.15)-r)-.03;a=Math.max(a,.2+As(Math.sin(n)*4,3,Math.cos(n)*4)*.42-t,t-1.95),a=ss(a,-Math.max(Math.abs(s)-.035-(1-i)*.13,e),.02),a=Bt(a,se(Math.abs(s),t,e,[.1,1.84,0],[.33,1.72,.02],.1,.075),.06),a=Bt(a,Dn(Math.abs(s),t,e,[[.33,1.72,.02],[.42,1.25,-.05],[.3,.98,-.25]],[.075,.085,.11],.04),.03);const o=Math.max(Math.abs(t-1.95-Math.sin(n*14)*.03)-.018,Math.hypot(s,e)-.32,.1-Math.hypot(s,e));return Math.min(a,o)+jn(s,t,e,.01)},[[-.62,.1,-.6],[.62,2.12,.6]],.029,wg)}function Lg(){return In((s,t,e)=>{let n=se(s,t,e,[0,0,0],[0,.72,0],.052,.043)+Math.sin(t*62)*.004;return n=Bt(n,qe(s,t,e,[0,.86,-.005],[.072,.1,.075]),.05),n=Bt(n,qe(s,t,e,[0,.9,-.055],[.05,.062,.04]),.02),n=ss(n,-qe(s,t,e,[0,.9,-.085],[.034,.05,.06]),.012),n+jn(s,t,e,.007)},[[-.12,-.07,-.15],[.12,1.02,.12]],.0165,{...Ls,base:11109235,deep:2755340})}function Dg(){return In((s,t,e)=>{let n=qe(s,t,e,[0,-.006,.034],[.043,.024,.036]);for(let r=0;r<4;r++){const a=-.0315+r*.021,o=[.9,1,1.02,.94][r];n=Bt(n,Dn(s,t,e,[[a,.012,.048],[a*1.02,.031*o,.012],[a,.02,-.022*o],[a*.96,-.014,-.02]],[.0105,.0108,.0096,.0088],.003),.0035)}n=Bt(n,Dn(s,t,e,[[.04,-.014,.046],[.05,0,.012],[.03,.006,-.026]],[.013,.0112,.01],.004),.007),n=Bt(n,se(s,t,e,[.002,-.012,.062],[.003,-.034,.15],.0235,.026),.018);const i=se(s,t,e,[.003,-.03,.128],[.003,-.052,.21],.032,.041);return n=Math.min(n,i+Math.sin(e*260)*7e-4),n=Math.min(n,se(s,t,e,[.003,-.047,.19],[.003,-.1,.4],.037,.05)+Math.sin(Math.atan2(s,t+.06)*6+e*30)*.0016),n+(As(s*80,t*80,e*80)-.5)*.0026},[[-.075,-.17,-.045],[.075,.055,.42]],.0042,Sg)}const No={t:"spiral",c:[53,0,-64],r0:21,step:8,turns:1.8125,drop:6,w:1.75,h:2.3,rise:1.3,bulges:[[.42,3.3],[.95,3.3],[1.45,3.2]]},Ce=s=>pg(No,s),xe=(s,t,e,n,i=0,r={})=>({t:"hall",a:s,b:t,w:e,h:n,rise:i,...r}),nn=(s,t,e=1.9,n=2.2)=>xe([s,0,t+n],[s,0,t-n],e,2.1,.9,{p:1.6}),ke=(s,t,e,n,i=.75,r=2)=>xe([s,0,t],[e,0,n],i,r,.35),Ig=[xe([0,0,3.2],[0,0,7.2],1.75,36),xe([0,0,4.6],[0,0,-10.6],5,2.9,1.9,{p:1.6,rib:3.5}),ke(-4,-4,-8,-4,.95),xe([-7.2,0,-4],[-13,0,-4],2.7,2.3,1,{p:1.6}),xe([0,0,-10],[0,0,-13.2],1.25,2.5,.6),xe([0,0,-12.8],[0,0,-38.6],1.75,2.5,1.3,{p:1.5,rib:3}),xe([0,0,-38],[0,0,-42.6],1.2,2.5,.5),xe([0,0,-42],[0,0,-48],3,2.8,1.3,{p:1.6}),...[-46,-60,-74].map(s=>xe([-14,0,s],[14,0,s],1.7,2.5,1.2,{p:1.5,rib:3.5,cap:1.7})),...[-14,0,14].map(s=>xe([s,0,-46],[s,0,-74],1.7,2.5,1.2,{p:1.5,rib:3.5,cap:1.7})),nn(-4.8,-53),ke(-3.9,-53,-1,-53),nn(-9.4,-53,1.6),ke(-10.4,-53,-13,-53),nn(4.8,-53),ke(3.9,-53,1,-53),nn(9.4,-53,1.6),ke(10.4,-53,13,-53),nn(-4.8,-67),ke(-3.9,-67,-1,-67),nn(-9.4,-67,1.6),ke(-10.4,-67,-13,-67),nn(4.8,-67,1.8),ke(3.9,-67,1,-67),nn(9.4,-67,1.6),ke(10.4,-67,13,-67),nn(-18.6,-53),ke(-17.7,-53,-15,-53),nn(-18.6,-67),ke(-17.7,-67,-15,-67),nn(18.6,-53),ke(17.7,-53,15,-53),nn(18.6,-67),ke(17.7,-67,15,-67),nn(-18.6,-60,1.5,1.5),ke(-18.6,-60.3,-18.6,-65.2,.7,1.9),xe([0,0,-75],[0,0,-81.5],1.4,2.6,.8),xe([0,0,-80],[0,0,-120],15,7,7,{p:1.7,rib:7}),xe([0,-.45,-92],[0,-.45,-110],6.4,2),ke(-14,-100,-20,-100,.7,1.9),xe([-19,0,-98],[-19,0,-102],1.9,2,1,{p:1.6}),xe([14,0,-112],[28,0,-108],1.35,2.5,.8,{rib:3}),xe([32,0,-98],[32,0,-113],5.4,3,1.7,{p:1.5,rib:3.75}),ke(36.4,-105,41,-105,.7,1.9),xe([41.5,0,-103],[41.5,0,-107],1.8,2,1,{p:1.6}),xe([28.5,0,-99],[27,0,-92],1.4,2.5,.8),xe([27.2,0,-93],[26.5,0,-64],1.5,2.5,1,{p:1.5,rib:3}),{t:"dome",c:[26.5,0,-64],r:3.1,h:2.6,rise:2},xe([26.5,0,-64],[32.4,0,-64],1.4,2.4,.7),xe([26.5,0,-62],[25.45,0,-37.9],.95,2.2,.5),xe([26.5,0,-39.2],[9,0,-35.8],.95,2.2,.5),xe([10,0,-36],[4.2,0,-36],1.5,2.3,.7),ke(5,-36,1,-36,.8,1.9),No,xe([50.5,-6,-58.2],[51.6,-6,-61.4],.95,2.1,.4),{t:"dome",c:[53,-6,-64],r:3.5,h:2.6,rise:1.8}],sh=[{t:"block",c:[0,-.4,-101],s:[1.35,.4,10]},{t:"block",c:[0,.3,-117.2],s:[4.2,.3,2.6]},{t:"block",c:[0,.15,-114.2],s:[2.6,.15,.6]}];for(const s of[-85.5,-93,-100.5,-108,-115])for(const t of[-9.2,9.2])sh.push({t:"col",c:[t,0,s],r:.72,flare:2.6,top:13.5});const xa={airs:Ig,solids:sh},Te=[1,.62,.33],Me=[1,.46,.38],qi=[.75,.82,.9],Nt=(s,t,e,n,i,r=10,a="lamp")=>({p:[s,t,e],c:n,i,r,kind:a}),Rs=[Nt(0,2.6,4.7,qi,1.6,8,"none"),Nt(-4.2,1.9,0,Te,3.4),Nt(4.2,1.9,-5,Te,3.4),Nt(-3.2,1.25,-9.4,Me,1.8,8),Nt(-10.5,1.9,-6.1,Me,2.2,8),Nt(1.35,2.1,-15.5,Te,1.8,8),Nt(-1.35,2.1,-24.5,Te,1.5,8),Nt(-1.35,2.1,-36.6,Me,1,7),Nt(-2.5,1.9,-43.4,Te,2.4,9),Nt(0,3.1,-60,Me,3.4,12),Nt(-14,3,-46,Te,2.2,10),Nt(14,3,-60,Te,2.4,11),Nt(-14,3,-74,Me,2.4,11),Nt(14,3,-74,Te,1.6,9),Nt(0,2.4,-75.4,Te,2.4,9),Nt(14,3,-46,Me,1.6,9),Nt(-6.2,.9,-54.6,Me,1.2,6),Nt(6.2,.9,-51.4,Me,1.2,6),Nt(-6.2,.9,-68.6,Me,1.1,6),Nt(10.4,.9,-65.3,Me,1.1,6),Nt(-19.8,1.8,-51.6,Te,1.8,7),Nt(19.8,.9,-51.4,Me,1.4,6),Nt(19.9,1.8,-68.4,Te,1.8,7),Nt(-19.6,.9,-68.6,Me,.9,6),Nt(-18.6,.5,-59.2,qi,.9,5,"none"),Nt(-13.2,1.6,-84,Te,4,14),Nt(13.2,1.6,-90,Te,4,14),Nt(-13.2,1.6,-106,Me,5,15),Nt(12.6,1.8,-109,Te,5,15),Nt(-3,2.2,-118.4,Me,6,18),Nt(3,2.2,-118.4,Me,6,18),Nt(0,11,-101,qi,9,22,"none"),Nt(-19.6,.5,-100,qi,.9,5,"none"),Nt(20,2.2,-111.2,Te,1.4,8),Nt(32,1.25,-105.5,Te,3.2,11),Nt(36.6,2.1,-99.6,Me,2,8),Nt(27.4,2.1,-111.6,Me,2,8),Nt(42,.5,-105,qi,.9,5,"none"),Nt(28.1,2.1,-86,Te,1.2,8),Nt(25.4,2.1,-72,Te,1.2,8),Nt(26.5,3.4,-64,Me,2.2,9),Nt(26.4,1.9,-46,Me,.8,7),Nt(8.6,1.7,-34.8,Te,.9,6)];for(const[s,t,e]of[[.06,Te,1.4],[.24,Me,1.2],[.42,Me,3],[.6,Te,1.1],[.78,Me,1],[.95,Me,3],[1.13,Te,.9],[1.3,Me,.8],[1.45,Me,3],[1.65,qi,.9]]){const n=Ce(s);Rs.push(Nt(n.x,n.y+2.9,n.z,t,e,9))}const Gn=(s,t,e,n,i,r,a,o,l=1)=>({id:s,name:t,box:e,wet:n,decay:i,fog:r,tint:a,ambient:o,loud:l}),br=[Gn("landing","The Landing",[-14.5,6,-11.6,9],.35,1.8,.018,[.5,.36,.32],.34),Gn("gallery","The Listening Gallery",[-2.6,2.6,-41,-11.6],.6,3.4,.03,[.42,.34,.36],.24),Gn("slype","The Slype",[2.6,28.4,-61,-33],.4,1.6,.03,[.38,.33,.4],.2),Gn("words","The Galleries of Last Words",[-22,22,-77.4,-41],.55,2.8,.032,[.44,.33,.32],.24),Gn("nave","The Nave",[-22,17.2,-121,-77.4],.85,6.5,.013,[.36,.34,.42],.3),Gn("office","The Scriptorium",[17.2,44,-114,-96],.25,1.1,.02,[.5,.37,.28],.3),Gn("junction","The Turning",[23,30,-96,-60.6],.45,2.2,.026,[.42,.34,.36],.24),Gn("cochlea","The Cochlea",[29.6,78,-90,-40],.75,4.2,.034,[.4,.31,.38],.22)],Ug=Gn("dead","The Dead Room",[49,57,-68,-60],0,.1,.002,[.3,.22,.2],.3,.05);function sc(s,t){if(Math.hypot(s-53,t+64)<4)return Ug;for(const e of br)if(s>=e.box[0]&&s<=e.box[1]&&t>=e.box[2]&&t<=e.box[3])return e;return br[0]}const rh=[[-1.3,1.3,-10,2.8,0],[-.8,.8,-22,-13.4,0],[-.8,.8,-38,-31,0],[-10.9,-7.9,-55,-51,0],[3.1,6.5,-69,-65,0],[-13.2,-4,-60.9,-59.1,0],[13.2,14.8,-72,-62.5,0],[-14.8,-13.2,-58,-48,0],[28.5,35.5,-109,-101,0]];function gr(s,t,e){if(Math.hypot(s-53,e+64)<3.8)return"dead";if(t<-.15&&t>-1&&s<17&&e<-90)return"brine";for(const n of rh)if(s>n[0]&&s<n[1]&&e>n[2]&&e<n[3])return"felt";return"salt"}const Ng=[{x:-9.4,z:-53,r:2.3},{x:4.8,z:-67,r:2.4}],Ma=(s,t)=>Ng.some(e=>Math.hypot(e.x-s,e.z-t)<e.r),yn=[56.1,-5,-64];function sn(s,t,e,n={}){const i=document.createElement("canvas");i.width=t,i.height=e;const r=i.getContext("2d");r.fillStyle=n.bg??"#e9e2d0",r.fillRect(0,0,t,e);const a=n.fg??"#1c1316";r.strokeStyle=r.fillStyle=a,n.border&&(r.lineWidth=5,r.strokeRect(14,14,t-28,e-28),r.lineWidth=1.5,r.strokeRect(23,23,t-46,e-46)),n.draw?.(r,t,e),r.fillStyle=a,r.textAlign=n.align??"center",r.textBaseline="middle";const o=n.size??30,l=s.map(u=>typeof u=="string"?{t:u}:u),h=l.reduce((u,d)=>u+(d.s??o)*1.32,0);let f=(e-h)/2;for(const u of l){const d=u.s??o;f+=d*.66,r.fillStyle=u.c??a,r.font=`${u.i?"italic ":""}${d}px "IM Fell English", Georgia, serif`,r.fillText(u.t,r.textAlign==="left"?44:t/2,f),f+=d*.66}if(n.stain!==!1)for(let u=0;u<60;u++)r.fillStyle=`rgba(70,35,20,${Math.random()*.06})`,r.beginPath(),r.ellipse(Math.random()*t,Math.random()*e,Math.random()*70,Math.random()*50,Math.random()*3,0,7),r.fill();const c=new xm(i);return c.colorSpace=rn,c.anisotropy=4,c}async function Fg(s,t){const e=new Map(br.map(c=>[c.id,new Ne]));e.set("dead",new Ne);const n=c=>e.get(c),i=[],r=(c,u,d,m,v,g,p,_=0,M=B.enamel)=>{const x=new Ne,A=new os(v,g,3,3),E=A.attributes.uv;x.add(A,{...M,c:16777215},u,d,m,_,p);const T=x.build();T.setAttribute("uv",E.clone()),i.push({tex:c,g:T})},a=(c,u,d,m,v,g,p,_)=>{c.box(d,m,v,g+.06,p+.06,.03,B.brass,_),r(u,d+Math.sin(_)*.022,m,v+Math.cos(_)*.022,g,p,_)};for(const c of Rs){if(c.kind==="none")continue;const u=rc(c.p[0],c.p[2]),d=n(u),m=c.i>2.2?1.25:.95,v=c.c[1]>.45?B.amber:B.rose,[g,p,_]=c.p,M=s.floor(g,p,_);d.at(g,p,_,g*1.7+_,()=>{const x=new Ro(.115*m,1),A=x.attributes.position;for(let E=0;E<A.count;E++){const T=.8+.42*Math.abs(Math.sin(A.getX(E)*43+A.getY(E)*71+A.getZ(E)*57));A.setXYZ(E,A.getX(E)*T,A.getY(E)*T*1.25,A.getZ(E)*T)}x.computeVertexNormals(),d.add(x,v),d.cyl(0,-.16*m,0,.1*m,.13*m,.04,B.brass,10);for(let E=0;E<3;E++){const T=E*2.09;d.cyl(Math.cos(T)*.125*m,0,Math.sin(T)*.125*m,.006,.006,.36*m,B.brass,5)}p-M<1?d.cyl(0,(M-p-.18)/2,0,.035,.03,p-M-.18,B.oakDark,7):p-M>2.05?(d.cyl(0,.55,0,.008,.008,.8,B.iron,5),d.cyl(0,.18*m,0,.12*m,.03,.05,B.brass,10)):d.lathe([[.12,0],[.05,.05],[.028,.2],[.03,p-M-.4],[.09,p-M-.2]],B.brass,0,M-p,0,0,0,0,10)})}for(const c of rh){const u=n(rc((c[0]+c[1])/2,(c[2]+c[3])/2));u.box((c[0]+c[1])/2,c[4]+.008,(c[2]+c[3])/2,c[1]-c[0],.02,c[3]-c[2],B.felt);for(const d of[0,1])c[3]-c[2]>c[1]-c[0]?u.box(c[d]+(d?-.05:.05),c[4]+.02,(c[2]+c[3])/2,.03,.008,c[3]-c[2],B.brass):u.box((c[0]+c[1])/2,c[4]+.02,c[2+d]+(d?-.05:.05),c[1]-c[0],.008,.03,B.brass)}{const c=n("landing");c.at(-3.6,0,-8.4,Math.PI/2-.02,()=>{c.box(0,.52,0,2.6,1.04,.62,B.oak),c.box(0,1.07,0,2.8,.07,.78,B.oakDark);for(let u=-2;u<=2;u++)c.box(u*.5,.5,.32,.4,.74,.03,B.oakDark);c.box(.7,1.13,0,.52,.05,.38,B.leather,.12),c.box(.7,1.16,0,.48,.03,.34,B.paper,.12),c.lathe([[.001,.1],[.05,.09],[.075,.03],[.08,0]],B.brassBright,-.2,1.1,.1)}),s.addBox(-3.6,-8.4,1.4,.4,Math.PI/2),c.box(4.72,1.8,-7.6,.06,.2,4.4,B.oakDark);for(let u=0;u<11;u++){const d=-9.6+u*.4;c.cyl(4.66,1.8,d,.012,.012,.12,B.brass,6,0,Math.PI/2),u!==6&&c.at(4.56,0,d,0,()=>{c.lathe([[.02,1.78],[.09,1.7],[.13,1.45],[.14,1],[.18,.62],[.17,.6],[.12,1]],B.wool,0,0,0,0,u,0,9)})}for(const u of[-1.2,1.2])c.at(4.1,0,u,0,()=>{c.box(0,.44,0,.42,.06,1.7,B.oak);for(const d of[-.7,.7])c.box(0,.2,d,.36,.42,.07,B.oakDark);c.box(.19,.85,0,.05,.5,1.7,B.oak,0,0,-.08)}),s.addBox(4.1,u,.25,.88);a(c,sn(Gi.rules,640,860,{border:!0,size:34}),-2.7,1.85,-10.42,.86,1.16,0),a(c,sn([{t:"THE REVERBERATORY",s:54},{t:"AT LOW QUILL",s:34},{t:"What is given to the salt is kept",s:28,i:!0}],1024,256,{bg:"#4a1016",fg:"#dcbf86",border:!0}),0,3.42,-10.38,2.7,.62,0),a(c,sn(Gi.horn,512,220,{size:27,border:!0}),3.08,1.38,-10.42,.78,.335,0);for(const u of[-1.6,1.6])c.box(u,1.5,3.3,.16,3.1,.2,B.iron);c.box(0,3,3.3,3.4,.22,.24,B.iron);for(let u=0;u<9;u++)for(const d of[-.06,.06]){const m=-8.4-u*.42;c.at(m+d,0,-1.72,.06*Math.sin(u*7),()=>{c.box(0,.05,0,.085,.09,.26,B.leather),c.box(0,.11,.08,.08,.1,.1,B.leather)})}a(c,sn(Gi.shoes,512,200,{size:30,border:!0}),-10,1.55,-1.5,.7,.27,Math.PI),c.box(-12.3,.45,-4,.7,.9,1.6,B.oak),c.box(-12.3,.92,-4,.8,.05,1.7,B.oakDark),s.addBox(-12.3,-4,.4,.85),c.lathe([[.16,0],[.16,.05],[.03,.07],[.03,.16]],B.brass,-12.25,.95,-4.3),c.cyl(-12.25,1.2,-4.3,.05,.05,.17,B.wax,12,0,Math.PI/2),c.lathe([[.012,0],[.02,.18],[.07,.34],[.17,.42]],B.brassBright,-12.25,1.22,-4.2,.9)}{const c=n("gallery");for(let u=0;u<9;u++)for(const d of[-1,1]){if(d>0&&u===8)continue;const m=-14.3-u*2.85,v=1.35+.35*Math.sin(u*2.3+d);c.at(d*1.72,v,m,d>0?-Math.PI/2:Math.PI/2,()=>c.lathe([[.02,-.2],[.03,0],[.05,.14],[.1,.24],[.2+.05*Math.sin(u*5),.31],[.19,.31],[.09,.22],[.02,.02]],B.brass,0,0,0,Math.PI/2,0,0,18))}for(let u=0;u<6;u++)c.cyl(2.35,.98,-36.65+u*.26,.022,.022,2.2,B.iron,7);for(const u of[.25,1.1,1.85])c.box(2.35,u,-36,.05,.05,1.6,B.iron);s.addBox(2.35,-36,.08,.95)}{const c=n("words");a(c,sn([{t:"GALLERIES OF LAST WORDS",s:44},{t:"Knock once at the niche and be still",s:28,i:!0}],900,200,{bg:"#4a1016",fg:"#dcbf86",border:!0}),-1.85,2,-47.85,1.3,.3,0);for(const u of th){const[d,,m]=u.pos;c.at(d,0,m,u.ry,()=>{c.box(0,1,.02,.95,.08,.34,B.salt),c.box(-.5,1.45,.02,.09,.98,.3,B.salt),c.box(.5,1.45,.02,.09,.98,.3,B.salt),c.box(0,1.97,.02,1.12,.1,.36,B.salt),c.lathe([[.02,-.12],[.05,0],[.12,.08],[.2,.12],[.19,.12],[.03,0]],B.brass,0,1.55,-.06,Math.PI/2,0,0,18),c.box(.34,1.08,.08,.05,.1,.05,B.wax),c.box(-.34,1.07,.1,.05,.07,.05,B.wax)});const v=Math.sin(u.ry),g=Math.cos(u.ry);a(c,sn([{t:u.name,s:40},{t:u.dates,s:28,i:!0}],560,150,{border:!0,size:30}),d+v*.2,.84,m+g*.2,.62,.166,u.ry)}for(const[u,d]of[[-9.4,-53],[4.8,-67]]){for(let m=0;m<22;m++){const v=m/22*6.283,g=u<0?1.45:1.62,p=Math.max(-1,Math.min(1,Math.cos(v)*1.4))*g,_=Math.max(-1,Math.min(1,Math.sin(v)*1.4))*2;u<0,!(p<-g*.9&&Math.abs(_)<1)&&c.lathe([[.17,.02],[.13,1.2],[.15,2.3],[.02,2.36]],B.felt,u+p,0,d+_,0,m,0,7)}c.box(u+.5,.42,d,.5,.08,1.3,B.feltDark),c.box(u+.5,.2,d,.4,.38,1.1,B.oakDark),s.addBox(u+.5,d,.25,.65)}c.at(9.5,0,-54.3,0,()=>{c.box(0,.74,0,1.3,.06,.6,B.oak);for(const u of[-.58,.58])c.box(u,.36,0,.07,.74,.5,B.oakDark);c.box(.2,.785,0,.3,.02,.22,B.paper,.2)}),s.addBox(9.5,-54.3,.65,.3),c.at(9,0,-51.4,0,()=>{c.box(0,.36,0,1.9,.14,.8,B.cloth),c.box(0,.24,0,2,.08,.86,B.iron),c.box(-.75,.47,0,.32,.1,.55,B.paper);for(const u of[-.95,.95])c.box(u,.4,0,.05,.8,.86,B.iron)}),s.addBox(9,-51.4,1,.42);for(let u=0;u<3;u++){c.box(19.95,.7+u*.5,-66.6,.42,.05,2.6,B.oak);for(let d=0;d<7;d++)(u*7+d)%4&&c.cyl(19.95,.86+u*.5,-65.6-d*.34,.035,.05,.26,B.brass,9)}s.addBox(20,-66.6,.3,1.35);for(const[u,d,m]of[[-3.5,-72.9,.05],[10.2,-72.8,-.08],[-12.6,-47.1,.1],[6.5,-44.8,0]])c.at(u,0,d,m,()=>{c.box(0,.44,0,1.7,.06,.38,B.oak);for(const v of[-.7,.7])c.box(v,.2,0,.07,.42,.34,B.oakDark)}),s.addBox(u,d,.85,.2,m);a(c,sn(Gi.unison,640,250,{size:30,border:!0}),2.35,1.6,-75.42,.8,.31,0),a(c,sn(Gi.nave,640,250,{size:31,border:!0,bg:"#4a1016",fg:"#dcbf86"}),-2.35,1.6,-75.42,.8,.31,0),r(sn([{t:"II",s:170,c:"#c8703a"},{t:"she knows two",s:40,i:!0,c:"#c8703a"}],512,420,{bg:"#2c1b1a",stain:!1}),-18.6,1.35,-58.52,1.1,.9,Math.PI+Math.PI,0,B.salt)}{const c=n("nave");for(let u=-11;u<=11;u++){const d=9.5-Math.abs(u)*.42+(u%2?.7:0),m=.15-Math.abs(u)*.004;c.at(u*.36,.6,-119.05,0,()=>{c.cyl(0,1.3+d/2,0,m*.9,m,d,u%3?B.brass:B.bone,12),c.cyl(0,.9,0,.03,m*.9,.85,B.brass,10),c.box(0,1.75,m*.86,m*1.1,.16,.05,B.ink),c.lathe([[m,0],[m*1.7,.18],[m*1.6,.18],[m*.7,-.05]],B.brass,0,1.3+d,0,0,0,0,12)})}c.box(0,1.15,-118.3,2.6,1.1,.8,B.oak),c.box(0,1.74,-118.05,2.8,.08,1.1,B.oakDark);for(let u=0;u<28;u++)c.box(-.95+u*.07,1.8,-117.72,.06,.03,.3,u%7&&u%3?B.bone:B.ink);s.addBox(0,-118.4,1.5,.75),s.addBox(0,-119.1,4.4,.4);for(let u=0;u<4;u++)for(const d of[-1,1]){const m=d*5.4,v=-83.2-u*2.05;c.at(m,0,v,0,()=>{c.box(0,.45,0,4.2,.06,.42,B.oak),c.box(0,.85,.22,4.2,.62,.05,B.oakDark,0,.1);for(const g of[-2.05,0,2.05])c.box(g,.45,.02,.07,.9,.5,B.oakDark)}),s.addBox(m,v,2.1,.25)}for(let u=0;u<70;u++){const d=u%2?1:-1,m=u*2.4,v=.25+u%9*.14,g=d*13.1+Math.cos(m)*v,p=(u%4<2?-106:u%8<4?-84:-90)+Math.sin(m)*v;if(Math.abs(g)>14)continue;const _=.06+u*37%13*.018;c.cyl(g,_/2,p,.035,.028,_,B.wax,7),u%5&&c.ball(g,_+.025,p,.009,B.flame,2.2,6)}r(sn([{t:"I",s:170,c:"#c8703a"},{t:"then only one, so they have to lean in",s:30,i:!0,c:"#c8703a"}],512,420,{bg:"#2c1b1a",stain:!1}),-20.72,1.35,-100,1.1,.9,Math.PI/2,0,B.salt)}{const c=n("office");for(const d of[-1,1])for(let m=0;m<4;m++){const v=32+d*4.95,g=d>0?[-100,-102.6,-108.4,0][m]:-100.8-m*3.1;d<0&&m>1||d>0&&m===3||(c.at(v,0,g,0,()=>{c.box(d*.2,1.35,0,.05,2.7,2.3,B.oakDark);for(let p=0;p<6;p++)if(c.box(0,.1+p*.5,0,.44,.045,2.3,B.oak),p<5)for(let _=0;_<17;_++){const M=.28+(p*31+_*17+m*7)%11*.012;(p*13+_*7+m)%19!==0&&c.box(-d*.02,.13+M/2+p*.5,-1.05+_*.131,.3,M,.1,[B.leather,B.feltDark,B.oakDark,B.leather][(p+_*3+m)%4],0,(_*7+p)%9===0?.12:0)}for(const p of[-1.15,1.15])c.box(0,1.35,p,.46,2.7,.05,B.oakDark)}),s.addBox(v,g,.25,1.2))}c.at(32,0,-105.6,0,()=>{c.box(0,.76,0,2.6,.08,1.2,B.oak);for(const d of[-1.1,1.1])c.box(d,.36,0,.4,.74,1,B.oakDark);c.box(0,.86,.12,.96,.07,.62,B.leather,0,.1),c.box(-.23,.915,.12,.44,.04,.56,B.paper,0,.1,.03),c.box(.23,.915,.12,.44,.04,.56,B.paper,0,.1,-.03),c.cyl(.9,.86,.1,.05,.04,.1,B.ink,10)}),s.addBox(32,-105.6,1.35,.62),a(c,sn([],900,640,{border:!0,bg:"#d8c49a",draw:d=>{d.lineWidth=3,d.strokeStyle="#3a1d16",d.beginPath();for(let m=0;m<200;m++){const v=m/200,g=Math.PI+v*1.81*6.283,p=165-v*118;d.lineTo(640+p*Math.cos(g),300+p*Math.sin(g))}d.stroke(),d.strokeRect(300,170,150,230);for(const m of[335,375,415])d.beginPath(),d.moveTo(m,170),d.lineTo(m,400),d.stroke();d.beginPath(),d.moveTo(90,520),d.bezierCurveTo(140,470,210,430,375,400),d.stroke(),d.beginPath(),d.ellipse(375,110,105,56,0,0,7),d.stroke(),d.beginPath(),d.moveTo(480,120),d.quadraticCurveTo(530,180,475,300),d.stroke(),d.fillStyle="#3a1d16",d.font='italic 25px "IM Fell English", Georgia',d.fillText("canal",100,560),d.fillText("ossicles",330,432),d.fillText("drum",345,118),d.fillText("cochlea",600,510),d.fillText("and here it does not hear",560,306),d.font='30px "IM Fell English", Georgia',d.fillText("We did not build a house. We uncovered one.",180,610)}}),32,2,-98.32,1.7,1.2,Math.PI),r(sn([{t:"IIII",s:150,c:"#c8703a"},{t:"then four, for dig, and she will. She will.",s:28,i:!0,c:"#c8703a"}],512,420,{bg:"#2c1b1a",stain:!1}),43.12,1.35,-105,1.1,.9,-Math.PI/2,0,B.salt);const u=$i("bow");c.at(29.3,0,-112.2,2.6,()=>c.add(u,B.salt)),s.addCircle(29.3,-112.2,.4)}{const c=n("slype");for(let u=0;u<6;u++)c.box(26.2-u*.05,.06,-58+u*3.4,.5,.05,.34,B.deal,u);c.box(6.4,.45,-37.2,1.1,.06,.34,B.oak);for(const u of[-.45,.45])c.box(6.4+u,.22,-37.2,.06,.44,.3,B.oakDark);s.addBox(6.4,-37.2,.55,.2)}{const c=n("junction");a(c,sn(Gi.ante,760,300,{size:32,border:!0,bg:"#4a1016",fg:"#dcbf86"}),29.02,1.55,-62.42,.9,.355,-Math.PI/2-.55)}{const c=n("cochlea");for(let d=.02;d<1.8;d+=.045){const m=Ce(d),v=Ce(d+.045);for(const g of[-.5,0,.5]){const p=Math.cos(m.yaw)*g,_=-Math.sin(m.yaw)*g;c.tube([[m.x+p,m.y+3.15-Math.abs(g)*.4,m.z+_],[(m.x+v.x)/2+p,(m.y+v.y)/2+3-Math.abs(g)*.4,(m.z+v.z)/2+_],[v.x+p,v.y+3.15-Math.abs(g)*.4,v.z+_]],.018,B.brass,5,4)}}const u=$i("ears");for(const d of[.2,.68,.72,1.2,1.26,1.7]){const m=Ce(d),v=d*100%2<1?1:-1,g=m.w-.42;c.at(m.x+Math.cos(m.yaw)*v*g,m.y,m.z-Math.sin(m.yaw)*v*g,m.yaw+(v>0?Math.PI/2:-Math.PI/2),()=>c.add(u,B.salt)),s.addCircle(m.x+Math.cos(m.yaw)*v*g,m.z-Math.sin(m.yaw)*v*g,.3,m.y-1,m.y+2)}}{const c=n("dead"),u=new To(.21,.42,4,1);u.rotateY(Math.PI/4);for(let v=0;v<9;v++){const g=-5.8+v*.4,p=44;for(let _=0;_<p;_++){const M=_/p*6.283,x=Math.max(0,(g+3.4)/1.8),A=3.42*Math.sqrt(Math.max(.03,1-x*x));Math.abs((M+3.1416)%6.283-3.1416)<.52&&g<-3.4||Math.abs((M-4.24+9.4248)%6.283-3.1416)<.34&&g<-3.6||(c.add(u,(_+v)%2?B.felt:B.feltDark,53+Math.cos(M)*A,g,-64+Math.sin(M)*A,0,-M+Math.PI/2,0,1.12),c.add(u,B.feltDark,53+Math.cos(M)*(A-.1),g,-64+Math.sin(M)*(A-.1),Math.PI/2,-M-Math.PI/2,0,1))}}let d=5;const m=()=>(d=d*16807%2147483647)/2147483647;for(let v=0;v<95;v++){const g=m()*2.6,p=(m()-.5)*3.4,_=.22+m()*.34;c.add(new Ao(_,0),B.coal,56.15+m()*.35-(2.6-g)*.12,-6+g,-64+p,m()*3,m()*3,m()*3,1,.75,1)}c.box(55.75,-4.7,-65.35,.2,2.7,.2,B.deal,0,0,.06),c.box(55.75,-4.7,-62.65,.2,2.7,.2,B.deal,0,0,-.05),c.box(55.72,-3.38,-64,.22,.22,3.1,B.deal,0,.05),s.addBox(56.3,-64,.55,1.9),c.box(53,-5.985,-64,4.6,.02,4.6,B.feltDark),c.box(52.4,-5.75,-64.9,.46,.5,.46,B.oakDark),s.addBox(52.4,-64.9,.25,.25,0,-7,0)}let o=0;const l=[],h=()=>t(++o/f),f=[...e.values()].filter(c=>!c.empty).length+i.length;for(const c of e.values())c.empty||l.push(s.addProps(c.build()).then(h));for(const c of i)l.push(s.addProps(c.g,He("prop",{map:c.tex})).then(h));await Promise.all(l)}function rc(s,t){if(Math.hypot(s-53,t+64)<4)return"dead";for(const e of br)if(s>=e.box[0]&&s<=e.box[1]&&t>=e.box[2]&&t<=e.box[3])return e.id;return"landing"}class Og{ws=[];q=[];idle=[];wait=new Map;n=0;constructor(){const t=Math.max(2,Math.min(6,(navigator.hardwareConcurrency||4)-2));for(let e=0;e<t;e++){const n=new Worker(new URL(""+new URL("mesher.worker-5U_9OYS6.js",import.meta.url).href,import.meta.url),{type:"module"});n.onmessage=i=>{const r=this.wait.get(i.data.id);this.wait.delete(i.data.id),this.idle.push(n),this.pump(),r(i.data)},n.onerror=i=>{console.error("mesher",i.message),this.fail?.(new Error("mesher: "+i.message))},this.ws.push(n),this.idle.push(n)}}fail=null;run(t,e=[]){return new Promise(n=>{t.id=this.n++,this.q.push({job:t,tr:e,res:n}),this.pump()})}pump(){for(;this.idle.length&&this.q.length;){const t=this.q.shift(),e=this.idle.pop();this.wait.set(t.job.id,t.res),e.postMessage(t.job,t.tr)}}close(){this.ws.forEach(t=>t.terminate())}}const bt={x0:-26,z0:-124,c:.5,w:208,h:268},ac=Array.from({length:16},(s,t)=>[Math.cos(t*Math.PI/8),Math.sin(t*Math.PI/8)]);class kg{group=new Be;salt=He("salt");prop=He("prop");colliders=[];culled=[];clear=new Float32Array(bt.w*bt.h);floorY=new Float32Array(bt.w*bt.h);block=new Uint8Array(bt.w*bt.h);tiles=new Map;pool=new Og;near(t,e){const n=Math.floor(t/6)*1e3+Math.floor(e/6);let i=this.tiles.get(n);if(!i){const r=Math.floor(t/6)*6,a=Math.floor(e/6)*6;i=vg(xa,{x0:r,z0:a,x1:r+6,z1:a+6,y0:-9,y1:40},2.5),i.airs.length||(i=xa),this.tiles.set(n,i)}return i}async build(t){const n=new Set;for(const l of xa.airs){const h=nh(l);for(let f=Math.floor((h.x0-.6)/8);f<=Math.floor((h.x1+.6)/8);f++)for(let c=Math.floor((h.y0-.6)/8);c<=Math.floor((h.y1+.6)/8);c++)for(let u=Math.floor((h.z0-.6)/8);u<=Math.floor((h.z1+.6)/8);u++)n.add(`${f},${c},${u}`)}let i=0;const r=[...n].map(l=>l.split(",").map(Number)),a=new Promise((l,h)=>{this.pool.fail=h}),o=Promise.all(r.map(async([l,h,f])=>{const c=await this.pool.run({kind:"chunk",id:0,x:l,y:h,z:f});if(t(++i/r.length),!c.pos||!c.idx.length)return;const u=new Ae;u.setAttribute("position",new we(c.pos,3)),u.setAttribute("normal",new we(c.nor,3)),u.setAttribute("bake",new we(c.bake,4,!0)),u.setIndex(new we(c.idx,1));const d=new qt(u,this.salt);d.castShadow=d.receiveShadow=!0,this.addStatic(d)}));this.buildNav(),await Promise.race([o,a])}addStatic(t){t.geometry.computeBoundingBox(),t.geometry.computeBoundingSphere(),t.matrixAutoUpdate=!1,t.updateMatrix(),this.group.add(t),this.culled.push({m:t,b:t.geometry.boundingBox.clone().applyMatrix4(t.matrix)})}async addProps(t,e=this.prop){const n=t.attributes.position.array.slice(),i=t.attributes.normal.array.slice(),r=await this.pool.run({kind:"bake",id:0,pos:n,nor:i},[n.buffer,i.buffer]),a=t.attributes.bake?.array;if(a)for(let l=3;l<a.length;l+=4)r.bake[l]=r.bake[l]*a[l]/255;t.setAttribute("bake",new we(r.bake,4,!0));const o=new qt(t,e);return o.castShadow=o.receiveShadow=!0,this.addStatic(o),o}finish(){this.pool.close();for(const t of this.colliders)for(let e=0;e<bt.h;e++){const n=bt.z0+(e+.5)*bt.c;if(!(Math.abs(n-t.z)>t.r+t.hx+t.hz+.3))for(let i=0;i<bt.w;i++){const r=bt.x0+(i+.5)*bt.c,a=r-t.x,o=n-t.z;(t.r?Math.hypot(a,o)-t.r:Math.hypot(Math.max(0,Math.abs(a*t.cos-o*t.sin)-t.hx),Math.max(0,Math.abs(a*t.sin+o*t.cos)-t.hz)))<.27&&this.block[e*bt.w+i]++}}}cull(t,e){const n=e*e;for(const i of this.culled)i.m.visible=i.b.distanceToPoint(t)**2<n}floor(t,e,n){return ic(this.near(t,n),t,e,n)}addCircle(t,e,n,i=-10,r=20){const a={x:t,z:e,r:n,hx:0,hz:0,cos:1,sin:0,on:!0,y0:i,y1:r};return this.colliders.push(a),a}addBox(t,e,n,i,r=0,a=-10,o=20){const l={x:t,z:e,r:0,hx:n,hz:i,cos:Math.cos(r),sin:Math.sin(r),on:!0,y0:a,y1:o};return this.colliders.push(l),l}collide(t,e){for(let n=0;n<3;n++){const i=this.near(t.x,t.z);for(const r of[.55,1.35]){const a=t.y+r,o=e+.14,l=un(i,t.x,a,t.z);if(l>0){let f=un(i,t.x+.05,a,t.z)-un(i,t.x-.05,a,t.z),c=un(i,t.x,a,t.z+.05)-un(i,t.x,a,t.z-.05);const u=Math.hypot(f,c);u>1e-5&&(f/=u,c/=u,t.x-=f*Math.min(l+.05,.3),t.z-=c*Math.min(l+.05,.3))}else if(-l<o){let h=0,f=0,c=0;for(const u of ac){const d=un(i,t.x+u[0]*o,a,t.z+u[1]*o);d>c&&(c=d,h=u[0],f=u[1])}t.x-=h*Math.min(c,.2),t.z-=f*Math.min(c,.2)}}for(const r of this.colliders){if(!r.on||t.y>r.y1||t.y+1.6<r.y0)continue;const a=t.x-r.x,o=t.z-r.z;if(r.r){const p=Math.hypot(a,o),_=r.r+e;p<_&&p>1e-5&&(t.x=r.x+a/p*_,t.z=r.z+o/p*_);continue}if(Math.abs(a)>r.hx+r.hz+e||Math.abs(o)>r.hx+r.hz+e)continue;const l=a*r.cos-o*r.sin,h=a*r.sin+o*r.cos,f=Math.max(-r.hx,Math.min(r.hx,l)),c=Math.max(-r.hz,Math.min(r.hz,h));let u=l-f,d=h-c;const m=Math.hypot(u,d);if(m>=e)continue;m>1e-5?(u*=e/m,d*=e/m):r.hx-Math.abs(l)<r.hz-Math.abs(h)?(u=(Math.sign(l)||1)*(r.hx+e),d=h):(u=l,d=(Math.sign(h)||1)*(r.hz+e));const v=m>1e-5?f+u:u,g=m>1e-5?c+d:d;t.x=r.x+v*r.cos+g*r.sin,t.z=r.z-v*r.sin+g*r.cos}}}los(t,e){const n=e[0]-t[0],i=e[1]-t[1],r=e[2]-t[2],a=Math.hypot(n,i,r);let o=.05;for(let l=0;l<64&&o<a-.1;l++){const h=o/a,f=t[0]+n*h,c=t[2]+r*h,u=-un(this.near(f,c),f,t[1]+i*h,c);if(u<.01)return!1;o+=Math.max(Math.min(u,2.4)*.9,.06)}return!0}occlusion=(t,e)=>this.los(t,e)?this.doorBetween(t,e)?.9:0:this.los([t[0],t[1]+.6,t[2]],[e[0]+.9,e[1]+.4,e[2]+.9])||this.los(t,[e[0]-.9,e[1]+.4,e[2]-.9])?.45:1;cast(t,e,n){let i=0;const r=this.near(t[0],t[2]);for(let a=0;a<40;a++){const o=-un(r,t[0]+e[0]*i,t[1]+e[1]*i,t[2]+e[2]*i);if(o<.03)return i;if(i+=o*.9,i>n)break}return 1/0}room(t,e,n,i){const r=-un(t,e,n,i);if(r<=0||r>1.2)return r;let a=1.2;for(const o of ac){let l=r;for(let h=0;h<24&&l<a;h++){const f=-un(t,e+o[0]*l,n,i+o[1]*l);if(f<.01)break;l+=Math.max(f,.03)}a=Math.min(a,l)}return a}buildNav(){for(let t=0;t<bt.h;t++)for(let e=0;e<bt.w;e++){const n=bt.x0+(e+.5)*bt.c,i=bt.z0+(t+.5)*bt.c,r=this.near(n,i),a=t*bt.w+e;un(r,n,1,i);let o=xg();o<-.4&&o>-.5&&(o=0);const l=this.room(r,n,o+1,i);this.clear[a]=l,this.floorY[a]=l>.2?ic(r,n,o+1,i):o}}doors=[];doorBetween(t,e){return this.doors.some(n=>{if(!n.closed)return!1;const i=e[0]-t[0],r=e[2]-t[2],a=i*i+r*r||1,o=Math.max(0,Math.min(1,((n.x-t[0])*i+(n.z-t[2])*r)/a));return o>.02&&o<.98&&Math.hypot(t[0]+i*o-n.x,t[2]+r*o-n.z)<n.r})}setBlocked(t,e,n,i){for(let r=0;r<bt.h;r++)for(let a=0;a<bt.w;a++){const o=bt.x0+(a+.5)*bt.c,l=bt.z0+(r+.5)*bt.c;if(Math.hypot(o-t,l-e)<n){const h=r*bt.w+a;this.block[h]=Math.max(0,this.block[h]+(i?1:-1))}}}cellOf(t,e){const n=Math.floor((t-bt.x0)/bt.c),i=Math.floor((e-bt.z0)/bt.c);return n<0||i<0||n>=bt.w||i>=bt.h?-1:i*bt.w+n}open(t,e,n){const i=this.cellOf(t,e);if(i>=0&&this.clear[i]>n&&!this.block[i])return i;const r=Math.floor((t-bt.x0)/bt.c),a=Math.floor((e-bt.z0)/bt.c);let o=-1,l=1e9;for(let h=-6;h<=6;h++)for(let f=-6;f<=6;f++){const c=r+f,u=a+h;if(c<0||u<0||c>=bt.w||u>=bt.h)continue;const d=u*bt.w+c,m=f*f+h*h;this.clear[d]>n&&!this.block[d]&&m<l&&(l=m,o=d)}return o}g=new Float32Array(bt.w*bt.h);from=new Int32Array(bt.w*bt.h);stamp=new Int32Array(bt.w*bt.h);run=0;path(t,e,n,i,r=.42){const a=this.open(t,e,r),o=this.open(n,i,r);if(a<0||o<0)return{pts:[],len:0,reached:!1};const l=bt.w,h=[],f=++this.run,c=o%l,u=o/l|0,d=x=>Math.hypot(x%l-c,(x/l|0)-u),m=(x,A)=>{h.push([x,A]);let E=h.length-1;for(;E;){const T=E-1>>1;if(h[T][0]<=h[E][0])break;[h[T],h[E]]=[h[E],h[T]],E=T}},v=()=>{const x=h[0],A=h.pop();if(h.length){h[0]=A;let E=0;for(;;){let T=E;const C=2*E+1,S=C+1;if(C<h.length&&h[C][0]<h[T][0]&&(T=C),S<h.length&&h[S][0]<h[T][0]&&(T=S),T===E)break;[h[T],h[E]]=[h[E],h[T]],E=T}}return x[1]};this.g[a]=0,this.from[a]=-1,this.stamp[a]=f,m(d(a),a);let g=a,p=d(a),_=0;for(;h.length&&_++<16e3;){const x=v();if(x===o){g=o;break}const A=d(x);A<p&&(p=A,g=x);const E=x%l,T=x/l|0;for(let C=0;C<8;C++){const S=[1,-1,0,0,1,1,-1,-1][C],y=[0,0,1,-1,1,-1,1,-1][C],L=E+S,I=T+y;if(L<0||I<0||L>=l||I>=bt.h)continue;const D=I*l+L,N=this.clear[D];if(N<=r||this.block[D]||Math.abs(this.floorY[D]-this.floorY[x])>.7||C>3&&(this.clear[T*l+L]<=r*.6||this.clear[I*l+E]<=r*.6))continue;const V=this.g[x]+(C>3?1.414:1)*(1+Math.max(0,1.1-N)*1.2);this.stamp[D]===f&&this.g[D]<=V||(this.stamp[D]=f,this.g[D]=V,this.from[D]=x,m(V+d(D),D))}}const M=[];for(let x=g;x>=0;x=this.from[x])M.push([bt.x0+(x%l+.5)*bt.c,bt.z0+((x/l|0)+.5)*bt.c]);return M.reverse(),{pts:M,len:M.length*bt.c,reached:g===o}}lightAt(t,e,n,i){i.setRGB(0,0,0);for(const r of Rs){const a=Math.hypot(r.p[0]-t,r.p[1]-e,r.p[2]-n);if(a>r.r||!this.los([t,e,n],r.p))continue;const o=(1-(a/r.r)**2)**2/(a*a*.55+.5)*r.i*.6;i.r+=o*r.c[0],i.g+=o*r.c[1],i.b+=o*r.c[2]}return i.multiplyScalar(de.uBake.value)}}const or=[{u:.42,gate:"g1",cp:"coil1",debts:[{horn:"a1",n:2}],him:.52},{u:.95,gate:"g2",cp:"coil2",debts:[{horn:"a2",n:3},{horn:"a3",n:1}],him:1.065},{u:1.45,gate:"g3",cp:"coil2",debts:[{horn:"a4",n:3},{horn:"a5",n:1},{horn:"a6",n:2}],him:1.565}],zg=["none","one knock","two knocks","three knocks"],oc=Array.from({length:30},(s,t)=>{const e=Ce(.05+t*.05);return[e.x,e.z]}),Bg=[[-12,-84],[12,-84],[-12.5,-101],[12.5,-99],[0,-89],[0,-113],[-11,-114],[11,-110]];class Hg{constructor(t){this.g=t,t.sound.on(e=>{e.kind==="return"&&e.what==="step"&&t.mode==="play"&&e.loud>1&&t.once("firstReturn",()=>t.after(.6,()=>t.think(oe.firstReturn,5)))})}trailT=0;fig=0;groups=[];last=-9;ch=-1;debt=0;left=0;callT=0;count=0;countAt=-9;slype=0;slT=0;organT=-1;loop=null;loopR=null;hints=0;tollScript=0;reset(){this.fig=this.slype=0,this.groups=[],this.ch=-1,this.debt=0,this.organT=-1,this.loop?.stop(.3),this.loopR?.stop(.3),this.loop=this.loopR=null,this.tollScript=0,this.g.ui?.owed(null)}enter(t){const e=this.g,n=e.save.flags;e.flock.reset(t==="nave"),t==="words"&&n.tollSeen&&this.releaseToll(14,-74),t==="reed"&&!n.d4&&this.releaseToll(-14,-46),t==="landing"&&(this.hints=0)}releaseToll(t,e){const n=this.g.toll;n.nodes=this.g.grid,n.place(t,e,0,"patrol")}update(t){const e=this.g,n=e.player.pos,i=e.save.flags,r=e.save.cp;if(e.time,!i.d2&&n.z<3.2&&(this.trailT-=t,this.trailT<0)){this.trailT=.1;const a=e.save.trail;a.push(Math.round(n.x*100),Math.round(n.z*100),Math.round(e.player.yaw*100)),a.length>2700&&a.splice(0,3)}if(r==="landing"&&(this.hints===0&&(this.hints=1,e.after(1.5,()=>{e.think(oe.start,6.5),e.ui.hint("hintMove",7)}),e.after(11,()=>e.ui.hint("hintKnock",7)),e.after(24,()=>e.ui.hint("hintCrouch",6))),this.fig===0&&n.z<-13.6&&(this.fig=1,e.later.stand(5.6,-36,Math.PI/2),e.later.lampOn=!0),this.fig===1&&n.z<-19&&(this.fig=2,e.think(oe.figure,4),e.after(2.4,()=>this.pattern([2.55,1.25,-35.5],"echo",.7)),e.after(8.2,()=>e.think(oe.figure2,5)),e.after(10.5,()=>{e.later.lampOn=!1}),e.after(12,()=>{e.later.hide(),this.fig=3})),this.fig===2&&n.z<-31.5&&(e.later.lampOn=!1),this.fig>=2&&n.z<-34.6&&!e.later.lampOn&&e.once("figGone",()=>{e.later.hide(),this.fig=3,e.think(oe.figureGone,5)}),n.z<-42.6&&(e.later.hide(),e.think(oe.words,3.5),e.checkpoint("words"))),r==="words"&&!i.tollSeen&&this.tollScript===0&&n.z<-43.4&&(this.tollScript=1,e.after(3,()=>{i.tollSeen||(e.toll.place(-12.5,-60,-Math.PI/2,"script"),e.toll.nodes=e.grid,e.toll.ring(.8),this.tollScript=2,e.ui.hint("hintCrouch",8))})),this.tollScript===2&&e.toll.state==="script"){const a=e.toll.stroll(12.5,-60,1.55,t);e.toll.pos.x>.8&&e.once("tollSeen",()=>e.think(oe.tollSeen,5)),(a||e.toll.dist()<6.5)&&(i.tollSeen=!0,this.tollScript=3,e.toll.state="patrol",e.persist())}!e.level.inNave()&&n.z>-78&&n.z<-44&&Math.abs(n.x)<20&&e.player.breathLoud()===0&&e.once("booth",()=>e.ui.hint("hintBooth",5)),(r==="reed"||r==="words")&&n.z<-81.2&&Math.abs(n.x)<14&&(e.level.doors.get("d4").set(!1),e.toll.remove(),e.flock.reset(!0),e.checkpoint("nave"),e.think(oe.nave,5),J.play("groan",{pos:[0,6,-100],gain:.9,ref:9})),this.organT>=0&&this.playOrgan(t),r==="nave"&&n.x>21&&(e.level.doors.get("n1").set(!1),e.toll.remove(),this.organT=-1,e.sound.mask=0,this.loop?.stop(1.5),this.loopR?.stop(1.5),i.n1=!0,e.flock.reset(!1),e.checkpoint("office")),r==="office"&&i.ledger&&n.z>-69&&(e.checkpoint("turning"),this.slT=2),r==="turning"&&!i.slype&&this.doSlype(t),i.slype&&n.x>28&&this.coil(t),r==="coil2"&&i.g3&&Math.hypot(n.x-53,n.z+64)<2.6&&n.y<-5?(e.checkpoint("dead"),e.scenes.deadRoom()):r==="dead"&&!e.scenes.finaleOn&&e.scenes.deadRoom()}pattern(t,e,n=.8,i="knock"){for(const r of[0,.42,.84,1.9,2.95,3.37])this.g.after(r,()=>this.g.sound.emit({what:e==="ante"?"owed":"later",snd:i,pos:t,loud:e==="ante"?14:5,gain:n,variants:e==="ante"?1:3,wave:13},e))}organ(){const t=this.g;this.organT>=0||(this.organT=0,t.save.flags.organ=!0,this.loop=J.play("organ",{pos:[0,6,-118],gain:1.5,loop:!0,ref:14,wet:1.2}),t.player.shake(.7),t.think(oe.organ,6),t.after(3.5,()=>{t.save.cp==="nave"&&(t.level.doors.get("d4").set(!0),t.toll.nodes=Bg,t.toll.place(0,-78.6,0,"patrol"),t.toll.ring(.9),t.toll.summon([0,0,-106]))}))}playOrgan(t){const e=this.g,n=this.organT;this.organT+=t;const i=this.organT,r=i<12||i>14&&i<27;if(e.sound.mask=r?1:0,Math.floor(n*1.4)!==Math.floor(i*1.4)&&r){const a=i>14;e.sound.emit({what:"organ",snd:"",quiet:!0,keep:!1,pos:[0,5,-117.5],loud:60,wave:42},a?"return":"live"),i<27&&e.player.shake(.12)}n<12&&i>=12&&(this.loop?.stop(.25),this.loop=null),n<14&&i>=14&&(this.loopR=J.play("organ",{pos:[0,6,-118],gain:1.35,loop:!0,ref:14,wet:1.8,rate:.93,lowpass:2600}),e.save.flags.n1=!0,e.level.doors.get("n1").set(!0)),n<27&&i>=27&&(this.loopR?.stop(1.2),this.loopR=null),i>60&&(this.organT=28)}ledgerRead(){const t=this.g;t.save.flags.ledger||(t.save.flags.ledger=!0,t.dim=.12,t.think(oe.ledger,5),t.themes("reveal",.4),t.after(1.2,()=>{const e=t.player.yaw+Math.PI/2,n=t.player.head;J.play("whisper",{pos:[n[0]-Math.sin(e)*.5,n[1],n[2]-Math.cos(e)*.5],gain:1.4,wet:.1})}),t.after(3,()=>{t.precentor.appear([28.9,0,-99.6],!1)}),t.after(4.4,()=>{t.dim=1}),t.after(6.4,()=>{t.dim=.05}),t.after(7.1,()=>{t.precentor.hide(),t.dim=1,t.level.doors.get("o1").set(!0),t.persist()}))}doSlype(t){const e=this.g,n=e.player.pos;this.slT-=t;const i=[2.6,1.25,-35.6],r=n.x<11&&n.z>-39;if(this.slype===0&&(this.slT<0&&(this.slT=10,this.pattern([n.x<24?3:25.6,1.3,n.x<24?-35.8:-46],"ante",r?.7:1,"gold"),e.once("ante",()=>e.after(4.2,()=>e.think(oe.ante,5)))),r)){this.slype=1,this.slT=5,e.think(oe.slype,5);const a=e.save.trail;let o=0;for(let h=a.length/3-1;h>0;h--)if(a[h*3+1]>-1250){o=h;break}const l=a.length/3-o>40?a:Gg();e.later.walk(l,l===a?o:0),e.later.speed=.85,this.groups=[],e.after(6,()=>e.think(oe.slypeHer,5)),e.later.onEnd=()=>{this.slype===1&&e.later.walk(l,l===a?o:0)}}if(this.slype===1&&(this.slT<0&&(this.slT=9,this.pattern(i,"ante",.75,"gold")),e.ui.owed("three, then one, then two",1),this.groups.length&&e.sound.time-this.last>1.15)){const a=this.groups.join("");a==="312"?this.slypePaid():(this.groups.length>=3||!"312".startsWith(a))&&(this.groups=[])}}slypePaid(){const t=this.g;this.slype=2,t.ui.owed(null),t.save.flags.slype=!0,t.later.speed=0,J.play("horn_hear",{gain:.5,wet:1}),t.after(3,()=>t.think(oe.slypeDone,6)),t.after(6,()=>{t.later.speed=.8,t.later.onEnd=()=>t.later.hide()}),t.after(4,()=>t.level.doors.get("g0").set(!0)),t.after(14,()=>t.later.hide()),t.persist()}coil(t){const e=this.g,n=e.player.pos,i=e.save.flags,r=or.findIndex(u=>!i[u.gate]);if(r<0)return;const a=or[r],o=Ce(a.u),l=Math.hypot(n.x-o.x,n.z-o.z)<7.2&&Math.abs(n.y-o.y)<1.6;if(this.ch!==r){if(!l)return;this.ch=r,this.debt=0,this.newDebt(4);const u=Ce(a.him);e.precentor.appear([u.x,u.y,u.z],r>0),r===0&&e.after(5,()=>{e.precentor.show&&!e.precentor.active&&(e.dim=.1)}),r===0&&e.after(5.6,()=>{e.precentor.active||e.precentor.hide(),e.dim=1}),r>0&&(e.toll.nodes=oc)}const h=a.debts[this.debt],f=e.level.horns.get(h.horn);this.callT-=t;const c=this.limit;if(l&&(this.left-=t),e.ui.owed(zg[h.n],Math.max(0,this.left/c)),this.callT<0){this.callT=2.6+3.2*Math.max(0,this.left/c),f.glow=1;for(let u=0;u<h.n;u++)e.after(u*.42,()=>e.sound.emit({what:"owed",snd:"gold",pos:f.pos,loud:14,gain:.85,wave:12},"ante"));e.once("ante2",()=>e.after(2,()=>e.think(oe.ante2,5)))}if(this.count>0&&e.sound.time-this.countAt>1.05){const u=this.count===h.n;this.count=0,u?this.paid(a,f.pos):this.unpaid(f.pos)}this.left<=0&&this.unpaid(f.pos)}get limit(){return Xt.mercy==="merciful"?50:Xt.mercy==="strict"?24:34}newDebt(t=1.6){this.left=this.limit,this.callT=t,this.count=0}paid(t,e){const n=this.g;if(J.play("horn_hear",{pos:e,gain:1,rate:1.33,wet:1}),n.sound.wave(e,20,"ante",24,1.2),n.precentor.recoil(),this.debt++,this.debt<t.debts.length){this.newDebt(2.4);return}n.save.flags[t.gate]=!0,n.ui.owed(null),this.ch=-1,t.gate==="g3"?n.scenes.shatter().then(()=>{n.level.doors.get("g3").set(!0),n.checkpoint("coil2")}):n.after(1.2,()=>{n.precentor.hide(),n.level.doors.get(t.gate).set(!0),n.checkpoint(t.cp)})}unpaid(t){const e=this.g;J.play("unpaid",{pos:t,gain:1,wet:1,ref:6}),e.player.shake(.4),this.newDebt(5),e.think("Unpaid. It has been told where.",4.5);const n=or[this.ch];if(!e.toll.active||e.toll.dist()>24){const i=Ce(Math.max(.03,n.u-.2));e.toll.nodes=oc,e.toll.place(i.x,i.z,i.yaw,"patrol",i.y),e.toll.ring(.9)}e.toll.summon(t)}knocked(t,e){const n=this.g,i=n.sound.time;if(n.scenes.knocked(e),this.slype===1&&n.player.pos.x<6.5&&n.player.pos.z>-39&&(i-this.last>.78||!this.groups.length?this.groups.push(1):this.groups[this.groups.length-1]++,this.last=i),this.ch>=0){const r=or[this.ch].debts[this.debt];r&&n.level.horns.get(r.horn).near(t,2.6)&&(this.count++,this.countAt=i)}}get state(){return{ch:this.ch,debt:this.debt,left:this.left,slype:this.slype,organ:this.organT,turns:No.turns}}}function Gg(){const s=[];for(let t=0;t<160;t++)s.push(Math.round(Math.sin(t*.05)*25),Math.round((-13-t*.16)*100),0);return s}const An=Math.sin,li=Math.cos;class Vg{constructor(t,e,n,i,r,a,o,l,h="slab"){if(this.g=t,this.id=e,this.x=n,this.y=i,this.z=r,this.ry=a,this.hw=o,this.h=l,this.kind=h,this.mat=He("prop",{dynamic:!0}),h==="slab"){const f=new Ne,c=o*2+.5;f.box(0,l/2,0,c,l,.42,B.saltWhite);for(const d of[-1,1])for(const m of[.35,l*.72])f.box(0,m,d*.215,c,.09,.02,B.brass);for(const d of[-1,1]){let m=.34;const v=[];for(let g=0;g<34;g++){const p=g*.36;v.push([li(p)*m,1.45+An(p)*m,d*.225]),m*=.95}f.tube(v,.017,B.brass,60,5)}const u=new qt(f.build(),this.mat);u.castShadow=u.receiveShadow=!0,this.group.add(u)}else for(const f of[-1,1]){const c=new Ne,u=o+.12;c.box(-f*u/2,l/2,0,u,l,.09,B.oakDark);for(const v of[.45,1.3,2.2])c.box(-f*u/2,v,.05,u*.86,.1,.03,B.brass);c.ball(-f*(u-.12),1.15,.09,.045,B.brassBright);const d=new Be;d.position.x=f*u;const m=new qt(c.build(),this.mat);m.castShadow=m.receiveShadow=!0,d.add(m),d.userData.s=f,this.leaves.push(d),this.group.add(d)}this.group.position.set(n,i,r),this.group.rotation.y=a,t.pipe.scene.add(this.group),this.col=t.world.addBox(n,r,o+.3,.22,a,i-.5,i+3),this.entry={x:n,z:r,r:o+.2,closed:!0},t.world.doors.push(this.entry),t.world.setBlocked(n,r,Math.max(.75,o*.75),!0)}group=new Be;open=0;want=0;col;nav=!0;mat;leaves=[];entry;hold=0;lit=!1;set(t,e=!1){this.want===+t&&!e||(this.want=+t,e?(this.open=this.want,this.hold=0):(J.play(this.kind==="oak"?"latch":"door",{pos:[this.x,this.y+1,this.z],gain:.95,wet:.9,ref:4}),this.g.sound.emit({what:"door",snd:"door",pos:[this.x,this.y+.5,this.z],loud:8,quiet:!0,keep:!1},"world"),Math.hypot(this.x-this.g.player.pos.x,this.z-this.g.player.pos.z)<9&&this.g.player.shake(.25)),this.nav!==!t&&(this.nav=!t,this.entry.closed=!t,this.g.world.setBlocked(this.x,this.z,Math.max(.75,this.hw*.75),!t)))}update(t){this.hold>0&&(this.hold-=t,this.hold<=0&&this.set(!1));const e=this.kind==="oak"?1.3:.5;this.open+=Math.max(-t*e*1.3,Math.min(t*e,this.want-this.open));const n=this.open*this.open*(3-2*this.open);if(this.kind==="slab")this.group.position.y=this.y-n*(this.h+.1)+(this.open>0&&this.open<1?An(this.g.time*60)*.004:0);else for(const i of this.leaves)i.rotation.y=-i.userData.s*n*1.75;this.col.on=this.open<.62,this.group.visible=this.kind==="oak"||this.open<.995,this.lit||(this.lit=!0,this.relight())}relight(){const t=new Pt,e=new Pt;for(const n of[-.9,.9])this.g.world.lightAt(this.x+An(this.ry)*n,this.y+1.5,this.z+li(this.ry)*n,t),t.r>e.r&&e.copy(t);this.mat.u.uDyn.value.copy(e).multiplyScalar(.5)}}class Wg{constructor(t,e,n,i,r=!1){this.g=t,this.id=e,this.pos=n,this.ry=i,this.gold=r,this.mat=He("prop",{dynamic:!0}),this.bead=He("prop",{dynamic:!0});const a=new Ne;a.lathe([[.05,-.22],[.045,0],[.06,.12],[.1,.22],[.19,.31],[.33,.37],[.34,.38],[.32,.375],[.18,.3],[.08,.2],[.03,.05]],B.brassBright,0,0,0,Math.PI/2,0,0,30),a.ring(0,0,.375,.335,.014,B.brass),a.box(0,0,-.02,.3,.3,.06,B.oakDark),a.box(0,.4,0,.09,.32,.05,B.brass);const o=new Ne().ball(0,.6,.02,.045,{...B.amber,e:2.5},1,14);a.ring(0,.6,.02,.06,.012,B.brass);const l=new qt(a.build(),this.mat);l.castShadow=!0,this.mesh.add(l,new qt(o.build(),this.bead)),this.mesh.position.set(...n),this.mesh.rotation.y=i,t.pipe.scene.add(this.mesh),this.bead.u.uGlow.value=.04,this.tint}heardLive=-99;heardReturn=-99;glow=0;mat;bead;mesh=new Be;mute=!1;tint=new Pt(1,.55,.2);lit=!1;near(t,e=2.3){return Math.hypot(t[0]-this.pos[0],t[2]-this.pos[2])<e}update(t){this.lit||(this.lit=!0,this.g.world.lightAt(this.pos[0]+An(this.ry)*.6,this.pos[1]+.2,this.pos[2]+li(this.ry)*.6,this.mat.u.uDyn.value)),this.glow=Math.max(0,this.glow-t*.55),this.bead.u.uGlow.value=.05+this.glow*1.6}sing(t=.7){this.glow=1,J.play("horn_hear",{pos:this.pos,gain:t,wet:.9,ref:4})}}class Xg{constructor(t){this.g=t;const e=(l,h,f,c,u,d,m,v)=>this.doors.set(l,new Vg(t,l,h,f,c,u,d,m,v)),n=Math.PI/2;e("d1",0,0,-11.9,0,1.25,3.2),e("d2",0,0,-40.6,0,1.2,3,"oak"),e("d3",16.4,0,-67,n,.75,2.5),e("d4",0,0,-78,0,1.4,3.4),e("n1",17.6,0,-110.97,n-.28,1.35,3.3),e("o1",27.8,0,-95.6,-.21,1.4,3.3),e("g0",30,0,-64,n,1.4,3.2),[.56,1.1,1.6].forEach((l,h)=>{const f=Ce(l);e("g"+(h+1),f.x,f.y,f.z,f.yaw,1.75,3.6)}),e("g4",51,-6,-59.7,-.33,.95,2.6);const i=(l,h,f,c=!1)=>this.horns.set(l,new Wg(t,l,h,f,c));i("h1",[2.25,1.35,-10.45],0),i("h2",[-20.25,1.4,-53],n),i("h3",[-7,1.4,-75.5],0),i("h4",[7,1.4,-75.5],0);const r=(l,h,f)=>{const c=Ce(h),u=(c.w-.18)*f;i(l,[c.x+li(c.yaw)*u,c.y+1.35,c.z-An(c.yaw)*u],c.yaw-f*n,!0)};r("a1",.42,1),r("a2",.915,1),r("a3",.985,-1),r("a4",1.405,1),r("a5",1.45,-1),r("a6",1.495,1),this.hollow("s1",-18.6,-64.1,0,.95),this.hollow("s2",-15.3,-100,n,.95),this.hollow("s3",37.75,-105,n,.95);const a=He("prop",{dynamic:!0});t.world.lightAt(19,1.2,-67.5,a.u.uDyn.value),this.reedMesh=new qt(new Ne().box(0,0,0,.05,.012,.3,B.brassBright).box(0,.02,-.1,.07,.03,.08,B.brass).build(),a),this.reedMesh.position.set(19.75,1.27,-66.75),this.reedMesh.rotation.y=.5,t.pipe.scene.add(this.reedMesh);const o=He("prop",{dynamic:!0});this.fitMesh=new qt(new Ne().box(0,0,.2,.05,.3,.012,B.brassBright).build(),o),this.fitMesh.position.set(7,1.4,-75.5),o.u.uDyn.value.setRGB(.4,.22,.1),t.pipe.scene.add(this.fitMesh);for(const[l,h,f]of[["stopW",[-13.6,1.25,-108.6],n],["stopE",[13.6,1.25,-96.8],-n],["stopD",[.9,1.5,-117.62],0]]){const c=He("prop",{dynamic:!0}),u=new Ne;l!=="stopD"&&(u.box(0,-.62,-.06,.36,1.25,.24,B.oakDark),u.box(0,.1,-.02,.42,.42,.2,B.oak)),t.world.lightAt(h[0]+An(f)*.6,h[1],h[2]+li(f)*.6,c.u.uDyn.value);const d=new qt(u.empty?new Ae:u.build(),c),m=new qt(new Ne().cyl(0,0,.06,.018,.018,.2,B.oak,8,n).ball(0,0,.18,.05,B.bone,1,12).build(),c),v=new Be;v.add(d,m),v.position.set(...h),v.rotation.y=f,t.pipe.scene.add(v),this.stops.push({id:l,m,p:h,ry:f}),l!=="stopD"&&t.world.addCircle(h[0],h[2],.25)}this.fillUses(),t.sound.on(l=>this.heard(l))}doors=new Map;horns=new Map;hollows=[];uses=[];reedMesh;fitMesh;stops=[];nicheBusy=0;hollow(t,e,n,i,r){const a=He("prop",{hollow:!0}),o=new Ne;o.frame.makeRotationY(i).setPosition(e,0,n),o.box(0,1.2,0,r*2,2.5,.2,B.salt);for(let h=0;h<11;h++)o.box(An(h*9.1)*r*.8,.2+h/11*2.2,0,.3+h%3*.12,.22,.25+h%4*.02,B.salt);const l=new qt(o.build(),a);this.g.world.group.add(l),this.g.world.lightAt(e+An(i)*.7*(t==="s2"?1:-1),1.4,n+li(i)*.7*(t==="s1"?-1:1),a.u.uDyn.value),this.hollows.push({id:t,x:e,z:n,ry:i,hits:0,mesh:l,mat:a,col:this.g.world.addBox(e,n,r,.18,i),open:!1}),this.g.world.setBlocked(e,n,.8,!0)}solidHit(t,e,n){let i=1/0;const r=(a,o,l,h)=>{const f=An(l),c=li(l),u=e[0]*f+e[2]*c;if(Math.abs(u)<.05)return;const d=((a-t[0])*f+(o-t[2])*c)/u-.22/Math.abs(u);if(d<0||d>n)return;const m=t[0]+e[0]*d-a,v=t[2]+e[2]*d-o;Math.abs(m*c-v*f)<h+.2&&(i=Math.min(i,d))};for(const a of this.doors.values())a.open<.5&&r(a.x,a.z,a.ry,a.hw);for(const a of this.hollows)a.open||r(a.x,a.z,a.ry,.9);return i}struckHollow(t){const e=this.hollows.find(i=>!i.open&&Math.hypot(i.x-t[0],i.z-t[2])<1.15);if(!e)return!1;e.hits++;const n=this.g;return n.once("hollow",()=>n.think(oe.hollow,5)),e.hits>=3?(e.open=!0,n.save.flags[e.id]=!0,this.breakHollow(e),J.play("crumble",{pos:[e.x,1,e.z],gain:1,wet:.7}),n.sound.emit({what:"fall",snd:"crumble",pos:[e.x,.6,e.z],loud:16,quiet:!0},"live"),n.dust([e.x,1.1,e.z],60),n.player.shake(.4),n.persist()):n.dust([t[0],t[1],t[2]],14),!0}breakHollow(t){t.mesh.visible=!1,t.col.on=!1,this.g.world.setBlocked(t.x,t.z,.8,!1)}fillUses(){const t=this.g,e=()=>t.save.flags;this.uses.push({pos:[0,1.15,-40.6],r:2.1,label:"Open",when:()=>!e().d2&&t.player.pos.z>-40.5,act:()=>{e().d2=!0,this.doors.get("d2").set(!0)}}),this.uses.push({pos:[19.75,1.25,-66.75],r:1.7,label:"Take the reed",when:()=>!e().reed,act:()=>{e().reed=!0,J.play("latch",{gain:.5,rate:1.5}),t.think(oe.reed),t.checkpoint("reed"),t.after(10.5,()=>{this.doors.get("d3").want===0&&t.think(oe.shut,5)})}}),this.uses.push({pos:[16.9,1.2,-67],r:1.3,label:"Lift the slab from inside",when:()=>t.player.pos.x>16.7&&t.player.pos.x<20&&Math.abs(t.player.pos.z+67)<2&&this.doors.get("d3").want===0,act:()=>{const n=this.doors.get("d3");n.set(!0),n.hold=e().reed?0:9}}),this.uses.push({pos:[7,1.4,-75.3],r:2,label:"Fit the reed",when:()=>!!e().reed&&!e().fitted,act:()=>{e().fitted=!0,this.horns.get("h4").sing(.4),t.think(oe.fitted,6),t.persist()}}),this.uses.push({pos:[7,1.4,-75.3],r:2,label:"Look at the horn",when:()=>!e().reed,act:()=>t.think(oe.needReed)});for(const n of this.stops)this.uses.push({pos:n.p,r:1.75,label:"Draw the stop",hold:4,when:()=>!e()[n.id]&&t.level.inNave(),act:()=>{e()[n.id]=!0,t.sound.emit({what:"stop",snd:"horn_hear",pos:n.p,loud:17,gain:.9,rate:n.id==="stopW"?.75:n.id==="stopE"?.89:1}),e().stopW&&e().stopE&&e().stopD&&t.organ()}});for(const n of wr)if(n.pos){if(n.id==="cochlea"){const i=Ce(.62);n.pos=[i.x+li(i.yaw)*(i.w-.3),i.y+1.3,i.z-An(i.yaw)*(i.w-.3)]}this.uses.push({pos:n.pos,r:1.75,label:n.label,when:()=>!0,act:()=>t.read(n.id)})}this.uses.push({pos:[32,.95,-105.5],r:2,label:"Read the ledger",when:()=>!0,act:()=>t.readLedger()})}inNave(){const t=this.g.player.pos;return t.z<-80&&Math.abs(t.x)<15.5}heard(t){if(t.what!=="knock")return;const e=this.g,n=e.save.flags;for(const i of this.horns.values())if(!(i.gold||!i.near(t.pos))&&!(i.id==="h4"&&!n.fitted)&&(t.kind==="live"&&(i.heardLive=t.t,i.glow=Math.max(i.glow,.35),i.id==="h1"&&!n.d1&&e.think(oe.hornWait,6),i.id==="h2"&&!n.reed&&e.once("timed",()=>e.think(oe.timed,6))),t.kind==="return"&&(i.heardReturn=t.t,i.sing(),i.id==="h1"&&!n.d1&&(n.d1=!0,this.doors.get("d1").set(!0),e.persist()),i.id==="h2"&&!n.reed))){const r=this.doors.get("d3");r.set(!0),r.hold=9}if(!n.d4&&n.fitted){const i=this.horns.get("h3"),r=this.horns.get("h4");(Math.abs(i.heardReturn-r.heardLive)<1.4||Math.abs(r.heardReturn-i.heardLive)<1.4)&&(n.d4=!0,i.sing(1),r.sing(1),this.doors.get("d4").set(!0),e.persist())}if(t.kind==="live")for(const i of th)Math.hypot(i.pos[0]-t.pos[0],i.pos[2]-t.pos[2])<1.35&&e.sound.time>this.nicheBusy&&(this.nicheBusy=e.sound.time+9,e.after(1.1,()=>this.niche(i)))}niche(t){const e=this.g,n=[t.pos[0],1.5,t.pos[2]];if(e.sound.wave(n,7,"return",8),t.id==="maud"){let i=0;for(const r of[0,.45,.9,1.9,2.9,3.35])e.after(r,()=>e.sound.emit({what:"voice",snd:"knock",pos:n,loud:8,gain:.6,variants:3,wave:6+i++%2},"echo"))}else t.voice?(J.say(t.text,t.voice,{pos:n,gain:.95,wet:.9,ref:3}),e.sound.emit({what:"voice",snd:"",pos:n,loud:9,quiet:!0,keep:!1,wave:0},"echo")):J.play("gasp",{pos:n,gain:.7,wet:1.2,rate:.7});e.ui.voice(t.name,t.text),e.save.niches.includes(t.id)||(e.save.niches.push(t.id),t.after&&e.after(6.5,()=>e.think(t.after,6)))}apply(){const t=this.g.save.flags,e=(r,a)=>this.doors.get(r).set(a,!0),n=this.g.save.cp,i=r=>r.includes(n);e("d1",!!t.d1),e("d2",!!t.d2),e("d3",!!t.reed&&n!=="reed"),e("d4",!!t.d4&&!i(["nave"])),e("n1",!!t.n1),e("o1",!!t.ledger),e("g0",!!t.slype),e("g1",!!t.g1),e("g2",!!t.g2),e("g3",!!t.g3),e("g4",!i(["dead"]));for(const r of this.hollows)r.hits=0,t[r.id]&&!r.open?(r.open=!0,this.breakHollow(r)):!t[r.id]&&r.open&&(r.open=!1,r.mesh.visible=!0,r.col.on=!0,this.g.world.setBlocked(r.x,r.z,.8,!0));for(const r of this.horns.values())r.heardLive=r.heardReturn=-99}update(t){for(const n of this.doors.values())n.update(t);for(const n of this.horns.values())n.update(t);const e=this.g.save.flags;this.reedMesh.visible=!e.reed,this.fitMesh.visible=!!e.fitted;for(const n of this.stops){const i=this.uses.find(a=>a.pos===n.p),r=e[n.id]?1:i.prog??0;n.m.position.z+=(r*.13-n.m.position.z)*Math.min(1,t*8)}}focus(){const t=this.g.player,e=t.head,n=t.forward;let i=null,r=.62;for(const a of this.uses){const o=a.pos[0]-e[0],l=a.pos[1]-e[1],h=a.pos[2]-e[2],f=Math.hypot(o,l,h);if(f>a.r+.4||!a.when())continue;const c=(o*n.x+l*n.y+h*n.z)/(f+1e-4);c>r&&(r=c,i=a)}return i}}class qg{constructor(t){this.g=t,this.geo={kneel:$i("kneel"),ears:$i("ears"),reach:$i("reach"),bow:$i("bow")};const e=[];for(let n=0;n<4;n++)for(const i of[-1,1])for(const r of[-1.3,.1,1.4])(n*3+i+Math.round(r))%4!==0&&e.push([i*5.4+r,-82.55-n*2.05,["kneel","bow","ears"][(n+Math.round(r)+4)%3]]);for(const[n,i,r]of[[-11.8,-92,"kneel"],[-12.6,-96.5,"bow"],[-8,-104.5,"ears"],[-11.6,-112.5,"kneel"],[11.7,-87,"bow"],[12.4,-92.6,"kneel"],[10.8,-103.5,"ears"],[8.2,-112.6,"kneel"],[-5.5,-115.6,"bow"],[5.8,-115.2,"ears"]])e.push([n,i,r]);for(const[n,i,r]of e){const a=He("body",{dynamic:!0}),o=new qt(this.geo[r],a);o.castShadow=o.receiveShadow=!0,t.pipe.scene.add(o);const l=Math.atan2(-(0-n)*.3,-(-117-i))+Math.sin(n*5+i)*.12;this.list.push({m:o,home:[n,0,i],hy:l,x:n,z:i,yaw:l,pose:r,mat:a,col:t.world.addCircle(n,i,.27),wait:0,quiet:0,path:[],far:0,lit:0,awake:!1})}t.sound.on(n=>{n.loud>=3&&n.kind!=="ante"&&n.pos[2]<-78&&n.pos[0]<17&&(this.lastLoud=Math.max(this.lastLoud,t.sound.time+Math.min(2.6,1.25+n.loud*.055)))}),this.reset(!1)}list=[];geo;lastLoud=0;active=!1;moved=0;hush=0;reset(t){this.active=t,this.moved=0,this.lastLoud=this.g.sound.time+4;for(const e of this.list)[e.x,,e.z]=e.home,e.yaw=e.hy,e.wait=0,e.path=[],e.awake=!1,e.lit=0,this.put(e)}put(t){const e=this.g.world.floor(t.x,1.3,t.z);t.m.position.set(t.x,e,t.z),t.m.rotation.y=t.yaw,t.col.x=t.x,t.col.z=t.z,t.m.geometry=this.geo[t.pose]}update(t){const e=this.g,n=e.player.pos,i=n.z<-70&&n.x<26;for(const o of this.list)o.m.visible=i;if(!i)return;const r=e.sound.time;this.hush=this.active&&e.mode==="play"&&!e.cine&&e.level.inNave()?Math.max(0,r-this.lastLoud):0;const a=Xt.mercy==="merciful"?.7:1;for(const o of this.list){if(o.lit-=t,o.lit<0&&(o.lit=1.5+Math.random(),e.world.lightAt(o.x,1.2,o.z,o.mat.u.uDyn.value)),this.hush<=0){o.wait=.5+Math.random()*.5;continue}const l=n.x-o.x,h=n.z-o.z,f=Math.hypot(l,h);if(f<.86){e.die("pew");return}const c=6+this.hush*3.4;if(f>c&&!o.awake||(o.wait-=t,o.wait>0))continue;o.awake||(o.awake=!0,e.once("naveMove",()=>e.think(oe.naveMove,5))),o.wait=Math.max(.3,.72-this.hush*.05)/a,o.far++,this.moved++,(o.far%4===1||!o.path.length)&&(o.path=e.world.path(o.x,o.z,n.x,n.z,.3).pts.slice(1));let u=o.path[0];for(;u&&Math.hypot(u[0]-o.x,u[1]-o.z)<.5;)o.path.shift(),u=o.path[0];const d=f<2||!u?n.x:u[0],m=f<2||!u?n.z:u[1],v=Math.hypot(d-o.x,m-o.z)||1,g=Math.min(.5,f-.78),p=o.x+(d-o.x)/v*g,_=o.z+(m-o.z)/v*g;this.list.some(M=>M!==o&&Math.hypot(M.x-p,M.z-_)<.52&&Math.hypot(M.x-p,M.z-_)<Math.hypot(M.x-o.x,M.z-o.z))||(o.x=p,o.z=_),o.yaw=Math.atan2(-l,-h)+(Math.random()-.5)*.2,o.pose=f<4.5?"reach":["ears","bow","reach"][Math.random()*3|0],this.put(o),J.play("grind",{pos:[o.x,.3,o.z],gain:.5,variants:4,rate:.8+Math.random()*.4,ref:3}),e.sound.wave([o.x,.05,o.z],1.8,"body",2)}}}class Yg{constructor(t){this.g=t;const e=new qt(Pg(),this.mat);this.group.add(e);const n=Lg();[[0,1.02,0,0],[-.1,.72,.18,.02],[.1,.8,-.17,-.03],[-.05,.9,.12,-.12],[.07,.6,-.2,.12],[-.17,.54,.4,.05],[.17,.58,-.42,-.04],[.02,.5,.02,-.34],[0,.74,-.04,.2]].forEach(([i,r,a,o],l)=>{const h=new qt(n,this.mat);h.position.set(i,1.86,l%3*.05-.05),h.scale.set(.9,r,.9),h.userData={rx:o,rz:a,i:l},this.throats.push(h),this.group.add(h)}),this.group.traverse(i=>{i.castShadow=!0,i.frustumCulled=!1}),this.group.visible=!1,t.pipe.scene.add(this.group)}group=new Be;mat=He("body",{dynamic:!0,side:Rn});pos=new P;active=!1;compel=0;throats=[];song=null;hum=null;home=[0,0,0];daze=0;lit=0;path=[];re=0;vanish=0;show=!1;appear(t,e){this.home=t,this.pos.set(...t),this.pos.y=this.g.world.floor(t[0],t[1]+1.2,t[2]),this.group.visible=!0,this.show=!0,this.active=e,this.daze=e?1.5:0,this.compel=0,this.vanish=0,this.lit=0,this.path=[]}hide(){this.active=this.show=!1,this.group.visible=!1,this.compel=0,this.song?.stop(.4),this.hum?.stop(.4),this.song=this.hum=null,this.g.player.pull.k=this.g.player.pull.walk=0}recoil(){this.active&&(this.daze=6,this.compel=Math.max(0,this.compel-.5),J.play("gasp",{pos:this.mouth,gain:.9,rate:.5,wet:1.2}),this.pos.set(...this.home),this.pos.y=this.g.world.floor(this.home[0],this.home[1]+1.2,this.home[2]),this.path=[])}get mouth(){return[this.pos.x,this.pos.y+2.4,this.pos.z]}update(t){if(!this.show)return;const e=this.g,n=e.player,i=n.pos.x-this.pos.x,r=n.pos.z-this.pos.z,a=Math.hypot(i,r),o=e.time;this.group.position.copy(this.pos),this.group.position.y+=.06+Math.sin(o*.8)*.05;const l=Math.atan2(-i,-r);this.group.rotation.y+=Math.atan2(Math.sin(l-this.group.rotation.y),Math.cos(l-this.group.rotation.y))*Math.min(1,t*2);const h=this.active&&this.daze<=0;for(const u of this.throats){const d=u.userData,m=h?1:.35;u.rotation.set(d.rx+Math.sin(o*(1.1+d.i*.13)+d.i)*.09*m-.05,Math.sin(o*.6+d.i*2)*.4,d.rz+Math.cos(o*(.9+d.i*.17)+d.i*3)*.08*m),u.scale.y+=((h?1+.05*Math.sin(o*9+d.i):.92)*[1.02,.72,.8,.9,.6,.54,.58,.5,.74][d.i]-u.scale.y)*Math.min(1,t*6)}if(this.lit-=t,this.lit<0&&(this.lit=.2,e.world.lightAt(this.pos.x,this.pos.y+1.5,this.pos.z,this.mat.u.uDyn.value),this.mat.u.uDyn.value.addScalar(.02)),!this.active){this.compel>0&&(this.compel=Math.max(0,this.compel-t)),n.pull.k=n.pull.walk=this.compel;return}if(this.song||(this.song=J.play("song",{pos:this.mouth,gain:1,loop:!0,ref:6,wet:1}),this.hum=J.play("hum",{pos:this.mouth,gain:.6,loop:!0,ref:7,wet:1.2})),this.daze-=t,this.song.setPos(this.mouth),this.hum?.setPos(this.mouth),this.song.setGain(h?1:.02,.4),e.mode!=="play"||e.cine)return;const f=a<24&&e.world.los(n.head,this.mouth),c=Xt.mercy==="merciful"?.6:Xt.mercy==="strict"?1.3:1;if(h)if(e.once("precentor",()=>{e.think(oe.precentor,5),e.ui.hint("hintCover",7)}),n.covered){for(this.compel=Math.max(0,this.compel-t*.65),this.re-=t,this.re<=0&&(this.re=.7,this.path=e.world.path(this.pos.x,this.pos.z,n.pos.x,n.pos.z,.4).pts.slice(1));this.path.length&&Math.hypot(this.path[0][0]-this.pos.x,this.path[0][1]-this.pos.z)<.4;)this.path.shift();const u=this.path[0];if(u&&a>1){const d=Math.hypot(u[0]-this.pos.x,u[1]-this.pos.z)||1,m=1.15*c*t;this.pos.x+=(u[0]-this.pos.x)/d*m,this.pos.z+=(u[1]-this.pos.z)/d*m,this.pos.y=e.world.floor(this.pos.x,this.pos.y+1.2,this.pos.z)}}else this.compel=Math.min(1,Math.max(0,this.compel+t*c*(f?.075+.2*Math.max(0,1-a/16):a<12?.02:-.12)));else this.compel=Math.max(0,this.compel-t*.35);n.pull.yaw=Math.atan2(i,r),n.pull.k=n.covered?0:Math.pow(this.compel,1.4),n.pull.walk=n.covered?0:Math.max(0,(this.compel-.55)/.45),a<1.35&&Math.abs(n.pos.y-this.pos.y)<1.5&&e.die("precentor")}}class $g{constructor(t){this.g=t;const e=new qt(bg(),this.mat);e.castShadow=!0,this.glow=new qt(new Ne().ball(-.22,.86,-.36,.035,B.flame,1.2,10).cyl(-.22,.78,-.3,.05,.05,.14,B.brass,10).build(),He("prop",{dynamic:!0})),this.group.add(e,this.glow,this.lamp),this.lamp.position.set(-.22,.95,-.5),this.group.visible=!1,t.pipe.scene.add(this.group)}group=new Be;mat=He("body",{dynamic:!0});lamp=new uo(16754784,0,9,1.6);glow;pos=new P;yaw=0;lit=0;stride=0;on=!1;lampOn=!0;trail=[];t=0;playing=!1;speed=1;silent=!1;onEnd=null;stand(t,e,n){this.on=!0,this.playing=!1,this.pos.set(t,this.g.world.floor(t,1.2,e),e),this.yaw=n,this.lampOn=!0,this.lit=0}walk(t,e=0,n=!1){this.trail=t,this.t=e,this.playing=!0,this.on=!0,this.lampOn=!0,this.silent=n}hide(){this.on=this.playing=!1,this.group.visible=!1,this.lamp.intensity=0}update(t){if(!this.on)return;const e=this.g,n=this.trail.length/3;if(this.playing&&n>1){this.t+=t*10*this.speed;const r=Math.min(n-1,Math.floor(this.t)),a=Math.min(n-1,r+1),o=this.t-r,l=this.trail,h=(l[r*3]*(1-o)+l[a*3]*o)/100,f=(l[r*3+1]*(1-o)+l[a*3+1]*o)/100,c=Math.hypot(h-this.pos.x,f-this.pos.z);c<1&&(this.stride+=c),this.pos.set(h,e.world.floor(h,1.2,f),f),this.yaw=l[r*3+2]/100,this.stride>.8&&(this.stride=0,this.silent||e.sound.emit({what:"later",snd:"step_salt",pos:[h,this.pos.y,f],loud:2,gain:.3,variants:4,wave:2.4,keep:!1},"echo")),this.t>=n-1&&(this.playing=!1,this.onEnd?.())}this.group.visible=!0,this.group.position.copy(this.pos),this.group.position.y+=Math.abs(Math.sin(this.stride/.8*Math.PI))*.03,this.group.rotation.set(0,this.yaw,Math.sin(this.stride/.8*Math.PI)*.02);const i=this.lampOn?.85+.15*Math.sin(e.time*13)*Math.sin(e.time*7.7):0;this.lamp.intensity+=(i*5.5-this.lamp.intensity)*Math.min(1,t*8),this.glow.visible=this.lampOn,this.lit-=t,this.lit<0&&(this.lit=.2,e.world.lightAt(this.pos.x,this.pos.y+1.4,this.pos.z,this.mat.u.uDyn.value))}}const ya=1.6,Kg=.95;class jg{constructor(t){this.g=t;const e=t.pipe.scene;this.lamp.castShadow=!0,this.lamp.shadow.mapSize.setScalar(t.pipe.shadowSize),this.lamp.shadow.camera.near=.25,this.lamp.shadow.camera.far=24,this.lamp.shadow.bias=-.0012,this.lamp.shadow.normalBias=.035,this.lamp.shadow.radius=3,e.add(this.lamp,this.lamp.target,this.fill),this.hands=new Be,t.pipe.hands.add(this.hands,this.hl,new zm(4867140,.6));const n=Dg(),i=this.mat,r=new qt(n,i);r.scale.set(-1,1,1);const a=new Ne;a.ring(0,-.045,0,.055,.004,B.iron,0,0),a.lathe([[.001,0],[.05,-.004],[.056,-.02],[.03,-.034],[.028,-.05],[.052,-.062],[.054,-.13],[.05,-.142],[.001,-.144]],B.brass,0,-.1,0,0,0,0,22),a.lathe([[.012,0],[.03,.008],[.056,.03],[.06,.036],[.055,.032],[.02,.008]],B.brassBright,0,-.192,-.05,-Math.PI/2,0,0,24),a.cyl(.03,-.09,0,.009,.006,.03,B.brassBright,8);const o=new qt(a.build(),i);this.flame=new qt(new Ne().ball(0,-.192,-.066,.0075,B.flame,1.6,8).build(),i),this.left.add(r,o,this.flame),r.rotation.y=.15;const l=new Ne;l.cyl(.02,0,0,.0105,.013,.36,B.oak,10,0,Math.PI/2),l.cyl(.2,0,0,.019,.019,.085,B.iron,8,Math.PI/2),l.cyl(.2,0,-.045,.024,.021,.02,B.brassBright,10,Math.PI/2),l.cyl(.2,0,.05,.018,.004,.03,B.iron,8,Math.PI/2),this.right.add(new qt(n,i),new qt(l.build(),i)),this.cupL=new qt(n,i),this.cupR=new qt(n,i),this.cupL.scale.set(-1.5,1.5,1.5),this.cupR.scale.setScalar(1.5),this.hands.add(this.left,this.right,this.cupL,this.cupR)}pos=new P(0,0,0);yaw=0;pitch=0;eye=ya;vel=new P;covering=0;crouch=!1;lampOn=!0;knockT=9;struck=!0;stride=0;bobT=0;still=0;pull={yaw:0,k:0,walk:0};frozen=!1;hold=0;lamp=new Om(16764830,0,26,.92,1,1.5);fill=new uo(16752742,0,5,1.8);hands;left=new Be;right=new Be;cupL;cupR;mat=He("prop",{dynamic:!0});hl=new uo(16765088,1,3,1.4);flame;flick=1;swayX=0;swayY=0;trauma=0;lampK=1;get forward(){return new P(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch))}get head(){return[this.pos.x,this.pos.y+this.eye,this.pos.z]}get covered(){return this.covering>.6}get speed(){return Math.hypot(this.vel.x,this.vel.z)}shake(t){this.trauma=Math.min(1,this.trauma+t*Math.min(1,Xt.bob))}teleport(t,e,n,i){this.pos.set(t,0,e),this.pos.y=this.g.world.floor(t,(i??0)+1.2,e),this.yaw=n,this.pitch=0,this.vel.set(0,0,0),this.pull.k=this.pull.walk=0,this.covering=0,this.hold=0,this.eye=ya,this.crouch=!1}update(t){const e=this.g,n=e.input,i=e.mode==="play"&&!this.frozen;if(i){const A=.0021*Xt.sens;this.yaw-=n.mx*A,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch-n.my*A*(Xt.invert?-1:1))),this.swayX+=(n.mx*4e-4-this.swayX)*Math.min(1,t*9),this.swayY+=(n.my*4e-4-this.swayY)*Math.min(1,t*9)}const r=i&&n.down("cover")?1:0;if(this.covering+=(r-this.covering)*Math.min(1,t*11),J.setHush(this.covered?1:0),this.pull.k>.001&&i){const A=Math.atan2(Math.sin(this.pull.yaw-this.yaw),Math.cos(this.pull.yaw-this.yaw));this.yaw+=A*Math.min(1,t*this.pull.k*2.6),this.pitch+=(.04-this.pitch)*t*this.pull.k}this.crouch=i&&n.down("crouch");const a=i&&n.down("run")&&!this.crouch&&!r;let o=0,l=0;i&&(o=+n.down("right")-+n.down("left"),l=+n.down("back")-+n.down("forward"));const h=Math.hypot(o,l)||1;let f=this.crouch?1.25:a?4.3:2.3;r&&(f*=.62),this.hold>0&&(f*=0);const c=gr(this.pos.x,this.pos.y,this.pos.z);c==="brine"&&(f*=.74);const u=Math.cos(this.yaw),d=Math.sin(this.yaw);let m=(o*u+l*d)/h*f,v=(-o*d+l*u)/h*f;if(this.pull.walk>0&&i){const A=this.pull.walk;m=m*(1-A)-Math.sin(this.pull.yaw)*1.7*A,v=v*(1-A)-Math.cos(this.pull.yaw)*1.7*A}const g=Math.min(1,t*(f?9:12));this.vel.x+=(m-this.vel.x)*g,this.vel.z+=(v-this.vel.z)*g;const p=this.pos.x,_=this.pos.z;if(this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,e.mode==="play"&&!e.cine&&e.world.collide(this.pos,.27),e.mode==="play"&&!e.cine){const A=e.world.floor(this.pos.x,this.pos.y+.9,this.pos.z);this.pos.y+=(A-this.pos.y)*Math.min(1,t*14)}const M=Math.hypot(this.pos.x-p,this.pos.z-_),x=M/Math.max(t,1e-4);if(this.eye+=((this.crouch?Kg:ya)-this.eye)*Math.min(1,t*7),x>.35&&i){this.still=0,this.stride+=M,this.bobT+=M*(this.crouch?2.9:2.2);const A=this.crouch?.62:a?1.05:.76;this.stride>A&&(this.stride=0,this.step(a,c))}else this.still+=t,this.stride=Math.max(0,this.stride-t*.4);this.knockT+=t,i&&n.pressed("knock")&&this.knockT>.34&&!this.covered&&this.hold<=0&&(this.knockT=0,this.struck=!1),!this.struck&&this.knockT>.105&&(this.struck=!0,this.strike()),i&&n.pressed("lamp")&&(this.lampOn=!this.lampOn,J.play("latch",{gain:.35,wet:.3,rate:1.3})),this.view(t)}step(t,e){const n=this.g,i=this.crouch?1.3:t?15:5.5,r={salt:1,felt:.3,brine:1.7,dead:0}[e];let a=i*r;Ma(this.pos.x,this.pos.z)&&(a=0),n.save.stats.steps++,n.sound.emit({what:"step",snd:{salt:"step_salt",felt:"step_felt",brine:"step_brine",dead:"step_dead"}[e],pos:[this.pos.x,this.pos.y+.03,this.pos.z],loud:a,variants:4,gain:(this.crouch?.16:t?.6:.36)*(e==="brine"?1.2:1),wave:a>1?a*.62:0})}strike(){const t=this.g,e=this.head,n=this.forward,i=t.world.cast(e,[n.x,n.y,n.z],2.1);let r;const a=t.level.solidHit(e,[n.x,n.y,n.z],2.1),o=Math.min(i,a);o<1/0?r=[e[0]+n.x*(o-.05),e[1]+n.y*(o-.05),e[2]+n.z*(o-.05)]:r=[this.pos.x+n.x*.6,this.pos.y+.06,this.pos.z+n.z*.6],this.shake(.12),t.save.stats.knocks++;const l=gr(this.pos.x,this.pos.y,this.pos.z)==="dead",h=l&&Math.hypot(r[0]-yn[0],r[2]-yn[2])<2.2,f=t.level.struckHollow(r);t.sound.emit({what:"knock",snd:h?"knock_coal":f?"knock_hollow":"knock",pos:r,loud:Ma(this.pos.x,this.pos.z)?0:23,variants:3,gain:.85}),t.knocked(r,h)}breathLoud(){return Ma(this.pos.x,this.pos.z)?0:(this.still>.6?this.crouch?.75:1.7:this.crouch?1.3:2.4)*(gr(this.pos.x,this.pos.y,this.pos.z)==="dead"?0:1)}view(t){const e=this.g,n=e.pipe.camera,i=e.time,r=Xt.bob*Math.min(1,this.speed/2.3)*(this.crouch?.6:1);this.trauma=Math.max(0,this.trauma-t*1.5);const a=this.trauma*this.trauma;e.cine||(n.position.set(this.pos.x+Math.cos(this.yaw)*Math.sin(this.bobT)*.022*r,this.pos.y+this.eye+Math.abs(Math.cos(this.bobT))*.045*r+Math.sin(i*1.15)*.006,this.pos.z-Math.sin(this.yaw)*Math.sin(this.bobT)*.022*r),n.rotation.set(this.pitch+a*.05*Math.sin(i*41),this.yaw+a*.05*Math.sin(i*37),Math.sin(this.bobT)*.004*r+a*.06*Math.sin(i*33),"YXZ")),this.flick+=(.86+.2*Math.sin(i*11.3)*Math.sin(i*7.1)+.12*(Math.random()-.5)-this.flick)*Math.min(1,t*14);const o=(this.lampOn?1:0)*this.lampK,l=this.covering,h=o*this.flick,f=n.matrixWorld;n.updateMatrixWorld();const c=new P(-.3-l*.1,-.3-l*.5,-.32).applyMatrix4(f);this.lamp.position.copy(c),this.lamp.target.position.copy(new P(-.1,-.16-l*1.8,-4).applyMatrix4(f)),this.lamp.target.updateMatrixWorld(),this.lamp.intensity=17*h*(1-l*.55),this.fill.position.copy(c),this.fill.intensity=.8*h,this.lamp.visible=this.fill.visible=h>.01,de.uLamp.value.set(c.x,c.y,c.z,h*.55);const u=this.knockT<.1?this.knockT/.1:Math.max(0,1-(this.knockT-.105)/.26),d=this.knockT<.1?u*u:u,m=Math.sin(this.bobT)*.011*r,v=Math.abs(Math.cos(this.bobT))*.012*r,g=Math.min(1,n.aspect/1.6);this.left.position.set(-.33*g-this.swayX-l*.18+m,-.165+this.swayY-l*.42-v+Math.sin(i*1.15)*.003-(1-this.lampK)*.4,-.62),this.left.rotation.set(.12+Math.sin(this.bobT)*.05*r,.12,.05+this.swayX*3),this.right.position.set(.33*g-this.swayX-d*.12+m+l*.12,-.275+this.swayY-l*.36-v+d*.1-this.hold*.03,-.5-d*.17),this.right.rotation.set(-.2-d*1,.35+d*.35,1.25-d*.35,"YXZ");for(const[p,_]of[[this.cupL,-1],[this.cupR,1]])p.visible=l>.02,p.position.set(_*(.42*g+(1-l)*.35),-.05-(1-l)*.4,-.42),p.rotation.set(1.15,_*.5,_*.25);this.flame.visible=h>.01,this.flame.scale.setScalar(.8+this.flick*.5),this.hl.position.set(-.12,.1,-.2),this.hl.intensity=.95*h,e.world.lightAt(n.position.x,n.position.y,n.position.z,this.mat.u.uDyn.value)}}class lc extends Error{}class Zg{waits=[];id=0;skipping=!1;running=!1;async run(t){this.cancel();const e=++this.id;this.running=!0,this.skipping=!1;try{return await t(),!0}catch(n){if(n instanceof lc)return!1;throw n}finally{e===this.id&&(this.running=!1,this.skipping=!1)}}wait(t,e){return new Promise((n,i)=>{if(this.skipping){e?.(1,0),n();return}this.waits.push({t:0,res:n,rej:i,each:e,dur:Math.max(.001,t)})})}update(t){for(const e of[...this.waits]){e.t+=t;const n=this.skipping?1:Math.min(1,e.t/e.dur);e.each?.(n,t),n>=1&&(this.waits.splice(this.waits.indexOf(e),1),e.res())}}skip(){this.skipping=!0}cancel(){this.id++;const t=this.waits;this.waits=[];for(const e of t)e.rej(new lc);this.running=!1}}const Ie=s=>s*s*(3-2*s),Mn=(s,t,e)=>s+(t-s)*e;class Jg{constructor(t){this.g=t;const e=He("prop",{dynamic:!0});e.u.uDyn.value.setRGB(.05,.05,.06);const n=new Ne;n.box(0,.03,0,2.7,.06,2.7,B.deal),n.box(0,2.72,0,2.7,.06,2.7,B.iron);for(const[r,a]of[[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]])n.box(r,1.36,a,.09,2.7,.09,B.iron);for(const r of[-1,1])for(let a=0;a<9;a++)n.cyl(r*1.3,1.36,-1.15+a*.29,.012,.012,2.6,B.iron,5);for(let r=0;r<9;r++)n.cyl(-1.15+r*.29,1.36,1.3,.012,.012,2.6,B.iron,5);n.box(0,1.1,1.28,2.6,.06,.05,B.oak),n.cyl(0,20,0,.03,.03,34,B.iron,6);const i=new Ne;for(let r=0;r<11;r++)i.cyl(-1.2+r*.24,1.36,-1.3,.011,.011,2.6,B.iron,5);for(const r of[.3,1.36,2.4])i.box(0,r,-1.3,2.5,.04,.03,B.brass);this.gate=new qt(i.build(),e),this.cage=new Be,this.cage.add(new qt(n.build(),e),this.gate),this.cage.position.set(0,0,5.3),this.cage.visible=!1,t.pipe.scene.add(this.cage)}cage;hideHands=!1;finaleOn=!1;groups=[];last=-9;listening=!1;verdict="";look=new P;gate;get cam(){return this.g.pipe.camera}get S(){return this.g.script}get L(){return this.g.pipe.look}aim(t,e,n,i=0){this.cam.lookAt(this.look.set(t,e,n)),this.cam.rotateZ(i)}begin(){this.g.cine=!0,this.g.player.frozen=!0,this.g.player.pull.k=this.g.player.pull.walk=0,this.g.ui.quiet()}end(){const t=new fn().setFromQuaternion(this.cam.quaternion,"YXZ"),e=this.g.player;e.yaw=t.y,e.pitch=Math.max(-1.4,Math.min(1.4,t.x)),e.vel.set(0,0,0),e.frozen=!1,this.g.cine=!1,this.L.uBars.value=0,this.g.input.clear(),this.g.input.enabled=!0,this.g.ui.dot(!0)}async card(t,e,n=""){this.g.ui.card(t,n),await this.S.wait(e),this.g.ui.card(null),await this.S.wait(.9)}title(){const t=this.g;t.player.teleport(0,-90,0),t.player.lampK=0,t.save.flags={},t.save.cp="landing",t.level.apply(),this.L.uDof.value.set(16,.35),this.finaleOn=!1,this.S.run(async()=>{for(this.L.uFade.value=1;;)await this.S.wait(1e6,()=>{const e=t.time;this.L.uFade.value=Math.max(0,this.L.uFade.value-.006),this.cam.position.set(.5+Math.sin(e*.045)*.9,1.35+Math.sin(e*.07)*.12,-89.6-Math.sin(e*.03)*1.5),this.aim(-3.6+Math.sin(e*.05)*.5,3.5,-118)})})}async opening(){const t=this.g,e=this.S,n=this.L;t.toTitleQuiet(),t.mode="play",this.finaleOn=!1,this.begin(),t.level.apply(),this.hideHands=!0;const i=this.cam;let r=null,a=null;const o=await e.run(async()=>{n.uFade.value=1,t.player.teleport(0,5.3,0),t.player.lampK=0,J.duck(1),r=J.play("static",{inner:!0,gain:.35,loop:!0}),t.ui.hintRaw("Esc to go straight down"),await this.card("<i>Harrow Deep. 11 November 1953.</i>",3.2),J.say("Quiet on the line. Everybody quiet.",{pitch:104,rate:1.1},{inner:!0,gain:.5,lowpass:2200}),await this.card("“Quiet on the line. Everybody quiet.”",3.4),r?.setGain(.25,.8),await e.wait(1.2);for(const[c,u]of[[0,3],[1.9,1],[2.95,2]])for(let d=0;d<u;d++)J.play("knock_coal",{pos:[i.position.x-5,i.position.y,i.position.z],gain:.55,delay:c+d*.42,lowpass:420,wet:0});await e.wait(5.4),J.say("Anything, Miss Vesterling?",{pitch:104,rate:1.05},{inner:!0,gain:.5,lowpass:2200}),await this.card("“Anything, Miss Vesterling?”",2.6),await e.wait(1.6),J.say("Nothing.",{pitch:196,rate:.8,breath:.4},{inner:!0,gain:.5,lowpass:2600}),await this.card("“Nothing.”",2),r?.stop(.05),await e.wait(1.4),this.cage.visible=!0;const l=31.5;this.gate.position.y=0,this.cage.position.y=l,a=J.play("lift",{inner:!0,gain:.55,loop:!0}),t.player.lampK=1,this.hideHands=!1,t.ui.card("<i>Low Quill. 3 February 1958.</i>","low"),n.uBars.value=1;const h=[[.14,()=>t.ui.card(null)],[.22,()=>t.ui.think("They sent me a wax cylinder, from here, with my name on it.",5)],[.47,()=>t.ui.think("It is a woman’s voice. She says she is Maud Vesterling, and that she is behind the wall.",6)],[.76,()=>t.ui.think("The label says 1931. It is my voice.",5)]];let f=0;await e.wait(23,c=>{const u=c<.94?c*1:.94+(1-(1-(c-.94)/.06)**2)*.06,d=l*(1-u),m=Math.sin(t.time*23)*.006+Math.sin(t.time*7)*.008;this.cage.position.y=d,i.position.set(.12,d+1.58+m,5.55),t.player.pos.set(0,d,5.3),n.uFade.value=Math.max(0,1-c*9);const v=Ie(Math.min(1,c*1.15));for(this.aim(Mn(1.4,0,v),d+Mn(3.1,1.5,v)+m,Mn(4.3,2,v),Math.sin(t.time*.9)*.012);f<h.length&&c>=h[f][0];)h[f++][1]()}),a?.stop(.4),J.play("clank",{gain:.9,wet:1.2}),t.player.shake(.6),await e.wait(1.3),J.play("clank",{gain:.4,rate:1.6,wet:1}),await e.wait(1.5,c=>{this.gate.position.y=Ie(c)*2.5}),await e.wait(.4,c=>{n.uBars.value=1-c})});r?.stop(.1),a?.stop(.3),this.hideHands=!1,o&&(t.ui.card(null),t.ui.hintRaw(null),n.uFade.value=0,n.uBars.value=0,this.cage.visible=!0,this.cage.position.y=0,this.gate.position.y=2.5,t.player.teleport(0,5,0),t.player.lampK=1,i.rotation.set(0,0,0,"YXZ"),this.end(),t.save.cp="landing",t.persist(),t.chapters.enter("landing"))}async death(t){const e=this.g,n=this.S,i=this.L,r=this.cam,a=e.player;this.begin(),J.play("gasp",{inner:!0,gain:.7});const o=r.position.clone(),l=r.quaternion.clone(),h=new Cn,f=new Fe,c=(u,d,m,v)=>{f.position.copy(r.position),f.up.set(0,1,0);const g=new $t().lookAt(r.position,new P(u,d,m),f.up);h.setFromRotationMatrix(g),r.quaternion.slerpQuaternions(l,h,v)};return n.run(async()=>{if(t==="toll"){const u=e.toll;u.state="script",this.hideHands=!0;const d=u.pos.x,m=u.pos.z;u.setMouth(2.05),J.play("toll_ring",{pos:u.mid,gain:1,wet:1,ref:8}),e.sound.wave(u.mid,24,"body",40,.5),await n.wait(1.7,(v,g)=>{const p=Ie(v);u.pos.x=Mn(d,a.pos.x,p),u.pos.z=Mn(m,a.pos.z,p),r.position.set(o.x,Mn(o.y,a.pos.y+.95,p),o.z),c(o.x+.001+(d-o.x)*(1-p)*.4,a.pos.y+3.2,o.z+.12+(m-o.z)*(1-p)*.4,Math.min(1,v*1.8)),i.uVig.value=1,e.pipe.exposureBias=1-p*.5,a.lampK=1-p*.6}),J.play("toll_listen",{inner:!0,gain:.8}),u.setMouth(.02),await n.wait(1.5,v=>{r.position.y=Mn(a.pos.y+.95,a.pos.y+.3,Ie(v)),i.uFade.value=Math.max(0,v*1.6-.6)}),J.duck(.05,.1),J.play("bell_over",{inner:!0,gain:1}),i.uFade.value=1,await n.wait(2.4),J.duck(1,.5)}else if(t==="pew"){const u=e.flock.list.reduce((d,m)=>Math.hypot(d.x-a.pos.x,d.z-a.pos.z)<Math.hypot(m.x-a.pos.x,m.z-a.pos.z)?d:m);for(let d=0;d<7;d++)J.play("grind",{gain:.8,delay:d*.33,variants:4,wet:.5,rate:.7});await n.wait(1.3,d=>c(u.x,a.pos.y+1.55,u.z,Ie(Math.min(1,d*1.5)))),await n.wait(3,d=>{r.position.y=Mn(o.y,a.pos.y+1.02,Ie(d)),i.uSalt.value=Ie(d)*1.25}),await n.wait(1.4,d=>{i.uFade.value=d})}else{const u=e.precentor;await n.wait(2.3,d=>{const m=u.mouth;u.pos.x+=(a.pos.x-u.pos.x)*.012,u.pos.z+=(a.pos.z-u.pos.z)*.012,c(m[0],m[1]-.1,m[2],Ie(Math.min(1,d*2))),i.uWarp.value=1+d,this.cam.fov=Xt.fov*(1-.35*Ie(d)),this.cam.updateProjectionMatrix()}),e.precentor.hide(),J.play("gasp",{inner:!0,gain:1,rate:.6}),i.uFade.value=1,await n.wait(1.6)}})}async shatter(){const t=this.g,e=this.S,n=t.precentor;this.begin(),n.active=!1,n.compel=0;const i=this.cam.quaternion.clone(),r=n.mouth,a=new Cn().setFromRotationMatrix(new $t().lookAt(this.cam.position,new P(r[0],r[1]-.5,r[2]),new P(0,1,0)));await e.run(async()=>{await e.wait(1.4,o=>{this.cam.quaternion.slerpQuaternions(i,a,Ie(o)),this.L.uBars.value=o}),t.toll.remove(),J.play("gasp",{pos:r,gain:1.4,rate:.42,wet:1.4}),t.ui.voice("Osric Thole","Oh.",!0,3),J.say("Oh.",{pitch:74,rate:.35,breath:.6},{pos:r,gain:1.2,wet:1.3,delay:1.2}),await e.wait(2.6),n.hide(),J.play("shatter",{pos:r,gain:1.2,wet:1.3}),t.sound.wave(r,24,"ante",40,1.5);for(let o=0;o<5;o++)t.dustFx.puff([r[0],r[1]-o*.42,r[2]],34,.7,.1);t.player.shake(.5),await e.wait(2.2),t.ui.think("That was his word. That was all it was.",5),await e.wait(1,o=>{this.L.uBars.value=1-o})}),n.hide(),this.L.uBars.value=0,t.mode==="play"&&this.end()}knocked(t){if(!this.listening||!t)return;const e=this.g.sound.time;e-this.last>.78||!this.groups.length?this.groups.push(1):this.groups[this.groups.length-1]++,this.last=e}async deadRoom(){if(this.finaleOn)return;this.finaleOn=!0;const t=this.g,e=this.S,n=[yn[0],yn[1]+.6,yn[2]];this.verdict="",this.groups=[],this.listening=!1,t.toll.remove(),t.sound.dead=!0,t.sound.forgetAll();const i=this.L.uFade.value,r=(o,l,h,f=1)=>{J.say(l,{pitch:h,rate:f,breath:.35},{pos:n,gain:1.7,lowpass:900,wet:0,ref:4}),t.ui.voice(o,l,!1,4.2)};await e.run(async()=>{await e.wait(1.2,f=>{this.L.uFade.value=i*(1-f)}),t.level.doors.get("g4").set(!1),await e.wait(4.5),J.setDeaf(0,5),await e.wait(3),t.think(oe.dead,6),await e.wait(7.5),t.think(oe.dead2,5),await e.wait(7),r("Behind the coal","Quiet on the line. Everybody quiet.",104,1.1),await e.wait(6),r("Behind the coal","Go ahead, Miss Vesterling. Forty-five seconds.",104,1.05),await e.wait(6.2),t.think("The left ear to the rock. I am on the other side of it. I am right there.",6),await e.wait(6.5),this.listening=!0,t.ui.hint("hintKnock",6),J.play("breath",{pos:n,gain:.9,lowpass:900,wet:0});let o=0,l=6,h=!1;for(;o<45&&!this.verdict;)if(await e.wait(.1),o+=.1,l-=.1,l<0&&(l=5+Math.random()*3,J.play("breath",{pos:n,gain:.8,lowpass:900,wet:0,rate:1.1})),o>15&&!h&&!this.groups.length&&(h=!0,t.think("She is listening. She is so frightened that she will hear something.",6)),this.groups.length&&t.sound.time-this.last>1.7){const f=this.groups.join("");f==="312"?this.verdict="paid":f==="214"?this.verdict="unsaid":(this.groups=[],t.think("That is not what she heard.",4))}else this.groups.length&&(o=Math.min(o,43));this.listening=!1,this.verdict||(this.verdict="arrears"),this.begin(),await e.wait(1.4),this.verdict!=="unsaid"&&(r("Behind the coal","Anything, Miss Vesterling?",104,1.05),await e.wait(4.4),r("Yourself, at forty-one",this.verdict==="paid"?"… Nothing.":"No. Nothing at all.",196,.8),await e.wait(4)),this.verdict==="paid"?await this.paid():this.verdict==="arrears"?await this.arrears():await this.unsaid(r)})||(this.listening=!1)}async face(t,e,n,i,r){const a=this.cam.quaternion.clone(),o=this.cam.position.clone(),l=r?new P(...r):o,h=new Cn().setFromRotationMatrix(new $t().lookAt(l,new P(t,e,n),new P(0,1,0)));await this.S.wait(i,f=>{this.cam.position.lerpVectors(o,l,Ie(f)),this.cam.quaternion.slerpQuaternions(a,h,Ie(f))})}async paid(){const t=this.g,e=this.S,n=t.toll,i=this.L;t.ui.think("I heard it, Teo. I heard it and I said nothing, and it was only me.",7),await e.wait(7),t.level.doors.get("g4").set(!0),await this.face(51.1,-4.6,-60,2.6,[54.6,-4.5,-64.8]),i.uBars.value=1,n.place(50.7,-58.7,Math.PI-.33,"script",-6),n.setMouth(.9);let r=!1;await e.wait(6,(l,h)=>{r||(r=n.stroll(52.6,-62.7,.95,h))}),lr("end",.42),n.setMouth(1.5);const a=this.cam.quaternion.clone(),o=new Cn().setFromRotationMatrix(new $t().lookAt(this.cam.position,new P(n.pos.x,-4.62,n.pos.z),new P(0,1,0)));await e.wait(4,l=>{this.cam.quaternion.slerpQuaternions(a,o,Ie(l)),this.cam.fov=Mn(Xt.fov,44,Ie(l)),this.cam.updateProjectionMatrix(),i.uDof.value.set(2.6,.6*l)}),t.ui.think("It is wearing my coat.",5),await e.wait(6),t.ui.think("It can stop looking now.",5),n.setMouth(.03),J.play("groan",{pos:n.mid,gain:.8,wet:0}),await e.wait(4.2),J.play("crumble",{pos:n.mid,gain:.8,wet:0});for(let l=0;l<6;l++)t.dustFx.puff([n.pos.x,-5.8+l*.28,n.pos.z],40,.9,.2);n.remove(),await e.wait(3.4,l=>{i.uFade.value=Math.max(0,l*1.5-.5)}),await this.rise(!1),await this.card("She heard birds in the left ear for the whole of that spring.",5,"dark"),await this.card("In March, before the water went in, she bought a wax cylinder<br>and put her mouth close to the horn.",6,"dark"),J.say("It is Maud. I am behind the wall.",{pitch:178,rate:.8,breath:.35},{inner:!0,gain:.7,lowpass:2600}),await this.card("“It’s Maud. I’m behind the wall.”",4.6,"dark"),await this.card("Somebody had to have said it.",4.4,"dark"),await this.fin("paid","Paid","The entry is closed.")}async rise(t){const e=this.g,n=this.S,i=this.L;i.uBars.value=0,this.cage.visible=!t,this.gate.position.y=0,e.player.pos.set(0,0,5.3),this.cam.fov=Xt.fov,this.cam.updateProjectionMatrix(),i.uDof.value.set(4,0),J.duck(1,1),e.sound.dead=!1,this.hideHands=!0;const r=J.play("lift",{inner:!0,gain:.35,loop:!0}),a=J.play("wind",{inner:!0,gain:1e-4,loop:!0});i.uFadeC.value.setRGB(0,0,0),i.uFade.value=1,await n.wait(15,o=>{const l=32*o;this.cage.position.y=l,this.cam.position.set(.1,l+1.5,5.4),this.aim(.02,l+Mn(1.8,9,Ie(o)),Mn(2.2,5.2,Ie(o))),o<.1?i.uFade.value=1-o*10:o>.62?(i.uFadeC.value.setRGB(.9,.87,.82),i.uFade.value=Ie((o-.62)/.38)):i.uFade.value=0,e.pipe.exposureBias=1+o*2,a.setGain(9e3*Math.max(0,o-.5),.3)}),r.stop(1.5);for(let o=0;o<9;o++)J.play("bird",{pos:[this.cam.position.x-4+o%3,this.cam.position.y+2,this.cam.position.z],gain:.3,delay:o*2.7+Math.random(),wet:0});e.after(26,()=>a.stop(4))}async arrears(){const t=this.g,e=this.S,n=this.L,i=t.toll;t.ui.think("Then nobody made it. Then what did I hear?",6),await e.wait(6.5),J.play("unpaid",{inner:!0,gain:1}),await e.wait(.6,u=>{n.uFade.value=u}),await this.card("A sound was returned, and it was never made.",4.5),await this.card("It leaves a hole the shape of a person.",4),t.sound.dead=!1,t.sound.forgetAll(),t.dim=0,t.cine=!0,t.level.doors.get("d2").set(!0,!0),t.level.doors.get("d1").set(!0,!0),i.place(0,-44.5,Math.PI,"patrol"),i.drive={x:0,z:0},t.player.frozen=!0,t.player.lampK=0,t.player.pos.set(0,0,-44.5),this.hideHands=!0,t.mode="toll",t.input.clear(),t.input.enabled=!0,J.setDeaf(1,.1);let r=Math.PI,a=-.12,o=!1,l=!1;const h=J.play("hum",{inner:!0,gain:.1,loop:!0});n.uSat.value=.4,t.ui.hint("hintMove",7),t.after(9,()=>t.ui.think("Something is missing. Every sound might be it.",6));let f=0;const c=[.9,0,-2.6];for(await e.wait(2,u=>{n.uFade.value=1-u,this.tollCam(r,a)});!o;)await e.wait(.35,(u,d)=>{if(t.mode!=="toll")return;r-=t.input.mx*.0016*Xt.sens,a=Math.max(-.9,Math.min(.6,a-t.input.my*.0016*Xt.sens));const m=+t.input.down("forward")-+t.input.down("back"),v=+t.input.down("right")-+t.input.down("left"),g=Math.hypot(m,v)||1;i.drive={x:(-Math.sin(r)*m+Math.cos(r)*v)/g,z:(-Math.cos(r)*m-Math.sin(r)*v)/g},t.input.pressed("knock")&&i.ring(.7),this.tollCam(r,a),f-=d,f<0&&(f=2.6,i.pos.z>-34&&t.sound.emit({what:"later",snd:"step_felt",pos:[c[0],.05,c[2]],loud:3,gain:.8,variants:4,wave:9,keep:!1},"live")),i.pos.z>-30&&!l&&(l=!0,t.later.stand(c[0],c[2],0),t.ui.think("There is somebody at the end with a lamp.",6)),l&&Math.hypot(i.pos.x-c[0],i.pos.z-c[2])<2.6&&(o=!0)});h.stop(.2),i.drive={x:0,z:0},t.input.enabled=!1,J.play("toll_ring",{inner:!0,gain:1}),n.uFade.value=1,t.later.hide(),i.remove(),await e.wait(3.6),await this.card("“It’s Maud,” it said. “I’m behind the wall.”",5),await this.fin("arrears","In Arrears","The entry stays open.")}tollCam(t,e){const n=this.g.toll,i=Math.sin(t),r=Math.cos(t);this.cam.position.set(n.pos.x-i*.62,n.pos.y+n.mouth+.42+Math.sin(this.g.time*1.9)*.02,n.pos.z-r*.62),this.cam.rotation.set(e,t,Math.sin(this.g.time*.8)*.02,"YXZ"),this.g.player.pos.set(n.pos.x,n.pos.y,n.pos.z),this.g.player.yaw=t}async unsaid(t){const e=this.g,n=this.S,i=this.L;await n.wait(1.6),t("Yourself, at forty-one","That is dig. That is Teo’s. That is dig!",200,1.15),await n.wait(3.6);for(let r=0;r<6;r++)J.say(["Here! Dig here!","Get the props up!","She has got them!"][r%3],{pitch:95+r*14,rate:1.2},{pos:[yn[0],yn[1]+.6,yn[2]],gain:1.2,lowpass:1100,wet:0,delay:r*.5});e.ui.voice("Behind the coal","Here! Dig! Dig here!",!1,5),J.play("crumble",{pos:[yn[0],yn[1],yn[2]],gain:1,wet:0,delay:1}),e.player.shake(.8),await n.wait(4.5),lr("end",.45),e.ui.think("That is not in the ledger. That is not in any ledger.",6),i.uFadeC.value.setRGB(.93,.9,.86),await n.wait(7,r=>{de.uBleach.value=Ie(r),e.dim=1+r*2,e.pipe.exposureBias=1+r*1.6,i.uFade.value=Math.max(0,r*1.4-.4),Math.random()<.05&&e.player.shake(.2)}),e.dim=1,await this.rise(!0),await this.card("Harrow Deep, 11 November 1953.<br>Eleven men brought up. One sounder, listening.",6,"dark"),await this.card("No one by the name of Vesterling<br>has ever been to Low Quill.",5,"dark"),await this.card("The visitors’ book has a single entry, and no name in it.<br><i>Somebody knocked.</i>",6,"dark"),await this.fin("unsaid","Unsaid","There was never an entry.")}async fin(t,e,n){const i=this.g,r=this.S;Xm(t),this.L.uFade.value=1,await r.wait(1.5,a=>{this.L.uFadeC.value.multiplyScalar(1-a*.12)}),this.L.uFadeC.value.setRGB(0,0,0),lr("title",.4),await this.card(`<div class="big">Antephon</div><br>${e}. <i>${n}</i>`,9),this.hideHands=!1,this.finaleOn=!1,window.setTimeout(()=>i.toTitle(),0)}}const ah=14,Qg={live:[.42,.74,1.05],return:[.6,.3,1.1],ante:[1.25,.78,.18],echo:[.75,.2,.75],world:[.5,.5,.55],body:[.55,.47,.42]};class tv{time=0;due=[];waves=[];subs=[];mask=0;returned=0;dead=!1;on(t){this.subs.push(t)}get pending(){return this.due}emit(t,e="live",n=this.time){const i=this.dead||gr(t.pos[0],t.pos[1],t.pos[2])==="dead";if(!t.quiet){const a=t.gain??1,o={pos:t.pos,gain:a,variants:t.variants,rate:(t.rate??1)*(.96+Math.random()*.08),wet:i?0:.6};e==="return"&&Object.assign(o,{gain:a*.9,rate:(t.rate??1)*.93,wet:1.25,lowpass:3400}),e==="echo"&&Object.assign(o,{gain:a*.8,rate:.8,wet:1.4,lowpass:2400}),J.play(t.snd,o),e==="return"&&t.loud>10&&J.play(t.snd,{pos:t.pos,gain:a*.18,reverse:!0,rate:.7,wet:1.2,lowpass:1800})}!i&&(t.wave??t.loud)>.5&&this.wave(t.pos,t.wave??t.loud,e,t.loud),e==="live"&&!i&&t.keep!==!1&&this.due.push({at:this.time+ah,m:t,born:this.time});const r={pos:t.pos,loud:i?0:t.loud,kind:e,what:t.what,t:this.time,born:n};for(const a of this.subs)a(r)}wave(t,e,n,i=e,r=1){const a={pos:[...t],r:.05,max:e,speed:5+e*.42,k:r*Math.min(1.5,.3+e*.055),col:Qg[n],pri:i};if(this.waves.length>=Pn){let o=0;if(this.waves.forEach((l,h)=>{l.pri*(1-l.r/l.max*.6)<this.waves[o].pri*(1-this.waves[o].r/this.waves[o].max*.6)&&(o=h)}),this.waves[o].pri*.5>i)return;this.waves.splice(o,1)}this.waves.push(a)}forgetAll(){this.due.length=0,this.waves.length=0,this.mask=0}update(t){for(this.time+=t;this.due.length&&this.due[0].at<=this.time;){const e=this.due.shift();e.m.loud>3&&this.returned++,this.emit(e.m,"return",e.born)}for(const e of this.waves)e.r+=e.speed*t*(1-.55*Math.min(1,e.r/e.max)),e.r>e.max*.7&&(e.k*=Math.exp(-t*1.5));this.waves=this.waves.filter(e=>e.k>.02&&e.r<e.max*1.4);for(let e=0;e<Pn;e++){const n=this.waves[e],i=de.uWaves.value[e],r=de.uWaveC.value[e];n?(i.set(n.pos[0],n.pos[1],n.pos[2],n.r),r.set(n.col[0],n.col[1],n.col[2],n.k*Math.max(0,1-n.r/n.max*.55))):r.w=0}}}const Wi=1.12,wa=1.4,ev=new P(0,1,0);class nv{constructor(t){this.g=t;const e=new qt(Eg(),this.mat);this.clapper=new qt(Tg(),this.mat),this.clapper.position.y=1,this.bell.add(e,this.clapper),this.group.add(this.bell);const n=Ag(),i=Rg(),r=Cg();for(const[a,o]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const l=f=>{const c=new qt(f,this.mat);return c.castShadow=!0,c.receiveShadow=!0,this.group.add(c),c},h={rest:new P(a*.66,0,o*.7),at:new P,from:new P,to:new P,t:1,upper:l(n),fore:l(i),hand:l(r),sx:a,sz:o};a<0&&(h.hand.scale.x=-1),this.feet.push(h)}e.castShadow=this.clapper.castShadow=!0,e.receiveShadow=!0,this.group.traverse(a=>{a.frustumCulled=!1}),this.group.visible=!1,t.pipe.scene.add(this.group),t.sound.on(a=>this.hear(a))}group=new Be;pos=new P;yaw=0;mouth=.95;mouthWant=.95;state="gone";feet=[];bell=new Be;clapper;mat=He("body",{dynamic:!0});vel=new P;path=[];goal=null;repath=0;timer=0;searchN=0;heardAt=-99;heardPos=[0,0,0];lastKind="live";lastBorn=0;creak=3;swing=new dt;swingV=new dt;voice=null;speed=0;stuck=0;nodes=[];lightT=0;lightC=new Pt;prev=null;foundNothing=!1;home="";drive=null;get active(){return this.state!=="gone"}dist(){return Math.hypot(this.pos.x-this.g.player.pos.x,this.pos.z-this.g.player.pos.z)}place(t,e,n,i,r=0){this.pos.set(t,this.g.world.floor(t,r+1.2,e),e),this.yaw=n,this.state=i,this.group.visible=i!=="gone",this.path=[],this.goal=null,this.timer=0,this.vel.set(0,0,0),this.mouth=this.mouthWant=.95,this.heardAt=-99,this.speed=0,this.drive=null;for(const a of this.feet)this.restOf(a,a.at),a.to.copy(a.at),a.t=1;i==="gone"&&(this.voice?.stop(1),this.voice=null)}remove(){this.place(0,0,0,"gone")}restOf(t,e,n=0){const i=Math.cos(this.yaw),r=Math.sin(this.yaw),a=1+(.95-this.mouth)*.55;return e.set(this.pos.x+(t.rest.x*i+t.rest.z*r)*a+this.vel.x*n,0,this.pos.z+(-t.rest.x*r+t.rest.z*i)*a+this.vel.z*n),this.g.world.collide(e.setY(this.pos.y),.1),e.y=this.g.world.floor(e.x,this.pos.y+.9,e.z),e}hear(t){if(!this.active||this.state==="script"||t.kind==="world"||t.kind==="ante"||t.loud<.6||this.drive)return;const e=this.g,n=Xt.mercy==="merciful"?.7:Xt.mercy==="strict"?1.25:1,i=t.pos[0]-this.pos.x,r=t.pos[2]-this.pos.z,a=Math.hypot(i,r,(t.pos[1]-this.pos.y)*1.5);let o=t.loud*n*(this.state==="listen"?1.5:1)*(1-e.sound.mask*.92);if(a>2&&!e.world.los([this.pos.x,this.pos.y+1.4,this.pos.z],[t.pos[0],t.pos[1]+.4,t.pos[2]])&&(o*=.82),a>o)return;let l=t.pos;const h=e.save.fooled>=3;if(t.kind==="return"&&h){const d=e.whereAfter(t.born,7.5);d&&(l=d,e.once("learned",()=>e.after(2.5,()=>e.think(oe.tollLearn,6))))}const f=e.sound.time,c=f-this.heardAt<5&&Math.hypot(l[0]-this.heardPos[0],l[2]-this.heardPos[2])<9;if(this.heardPos=l,this.heardAt=f,this.lastKind=t.kind,this.lastBorn=t.born,this.foundNothing=!1,this.state==="hunt"){this.go(l[0],l[2]),this.timer=0;return}const u=a<o*.42&&a<7;c&&a<14||u?this.hunt(l):this.state!=="wonder"?(this.state="wonder",this.timer=-.55,J.play("toll_creak",{pos:this.mid,gain:.7,ref:4}),this.swingV.x+=1.2,this.go(l[0],l[2])):this.go(l[0],l[2])}hunt(t){this.state!=="hunt"&&(J.play("toll_hunt",{pos:this.mid,gain:1,ref:6,wet:1}),this.swingV.set(3,2)),this.state="hunt",this.timer=0,this.go(t[0],t[2])}summon(t){this.heardPos=t,this.heardAt=this.g.sound.time,this.lastKind="live",this.hunt(t)}get mid(){return[this.pos.x,this.pos.y+this.mouth+.5,this.pos.z]}go(t,e){this.goal=[t,e],this.repath=0}think(t){const e=this.g,n=e.player,i=this.dist();this.timer+=t;let r=0;const a=()=>!this.goal||Math.hypot(this.goal[0]-this.pos.x,this.goal[1]-this.pos.z)<.9||this.path.length===0&&this.repath>0&&this.timer>1,o=Math.abs(n.pos.y-this.pos.y)<1.6;if(e.mode==="play"&&!e.cine&&o&&i<4&&e.world.occlusion([this.pos.x,this.pos.y+1.2,this.pos.z],n.head)<.5){const l=n.breathLoud()*(this.state==="listen"?1.35:1)*(Xt.mercy==="merciful"?.75:1),h=n.breathLoud()===0;if(i<(h?.75:.98)||this.state==="hunt"&&i<1.45&&!h){e.die("toll");return}i<l+.6&&!h&&this.state!=="hunt"?this.hunt([n.pos.x,n.pos.y,n.pos.z]):this.state==="hunt"&&i<l+.9&&this.go(n.pos.x,n.pos.z)}switch(this.state){case"patrol":if(r=1.2,this.mouthWant=.95,a()){if(this.goal&&Math.random()<.4&&this.timer>3){this.listen();break}this.go(...this.nextNode()),this.timer=0}break;case"wonder":r=this.timer<0?0:2.05,this.mouthWant=1.02,this.timer>0&&a()&&this.listen(),this.timer>16&&this.listen();break;case"listen":if(this.mouthWant=.16,this.timer>3.6)if(this.mouthWant=.95,this.searchN>0){this.state="search";const l=Math.random()*6.28,h=2.5+Math.random()*3.5;this.go(this.heardPos[0]+Math.cos(l)*h,this.heardPos[2]+Math.sin(l)*h),this.timer=0}else this.foundNothing&&this.lastKind==="return"&&(e.save.fooled++,e.once("fooled",()=>e.think(oe.tollRule,5))),this.state="patrol",this.goal=null,this.timer=0;break;case"search":r=1.35,(a()||this.timer>6)&&(this.searchN--,this.searchN<=0&&(this.foundNothing=!0),this.listen(!0));break;case"hunt":r=3.75,this.mouthWant=.78,a()&&this.listen(),this.timer>9&&this.listen();break;default:return}this.move(r,t)}listen(t=!1){t||(this.searchN=2,this.foundNothing=!1),this.state="listen",this.timer=0,this.goal=null,this.path=[],J.play("toll_listen",{pos:this.mid,gain:.8,ref:4})}nextNode(){const t=this.g.player.pos,e=this.nodes.filter(i=>{const r=Math.hypot(i[0]-this.pos.x,i[1]-this.pos.z);return r>3&&r<17&&i!==this.prev});if(!e.length)return[this.pos.x,this.pos.z];let n=e[Math.random()*e.length|0];return Math.random()<.42&&(n=e.reduce((i,r)=>Math.abs(Math.hypot(r[0]-t.x,r[1]-t.z)-9)<Math.abs(Math.hypot(i[0]-t.x,i[1]-t.z)-9)?r:i)),this.prev=n,n}move(t,e){if(this.goal&&(this.repath-=e,this.repath<=0)){this.repath=this.state==="hunt"?.45:1.1;const r=this.g.world.path(this.pos.x,this.pos.z,this.goal[0],this.goal[1],.5);this.path=r.pts,this.path.length>1&&this.path.shift(),!r.reached&&r.pts.length&&(this.goal=r.pts[r.pts.length-1])}let n=0,i=0;for(;this.path.length&&Math.hypot(this.path[0][0]-this.pos.x,this.path[0][1]-this.pos.z)<.55;)this.path.shift();if(this.path.length&&t>0){const r=this.path[Math.min(1,this.path.length-1)];n=r[0]-this.pos.x,i=r[1]-this.pos.z;const a=Math.hypot(n,i)||1;n/=a,i/=a}this.step(n,i,t,e),t>0&&this.path.length&&Math.hypot(this.vel.x,this.vel.z)<.15?(this.stuck+=e,this.stuck>2.5&&(this.stuck=0,this.path=[],this.goal=null)):this.stuck=0}step(t,e,n,i){if(this.speed+=(n-this.speed)*Math.min(1,i*2.6),t||e){const l=Math.atan2(-t,-e),h=Math.atan2(Math.sin(l-this.yaw),Math.cos(l-this.yaw));this.yaw+=Math.max(-i*2.8,Math.min(i*2.8,h));const f=Math.max(.15,Math.cos(h));this.vel.x+=(t*this.speed*f-this.vel.x)*Math.min(1,i*5),this.vel.z+=(e*this.speed*f-this.vel.z)*Math.min(1,i*5)}else this.vel.multiplyScalar(Math.exp(-i*6));const r=this.pos.x,a=this.pos.z;this.pos.x+=this.vel.x*i,this.pos.z+=this.vel.z*i,this.g.world.collide(this.pos,.38);const o=this.g.world.floor(this.pos.x,this.pos.y+1,this.pos.z);this.pos.y+=(o-this.pos.y)*Math.min(1,i*8),i>0&&(this.vel.x=(this.pos.x-r)/i,this.vel.z=(this.pos.z-a)/i)}stroll(t,e,n,i){const r=t-this.pos.x,a=e-this.pos.z,o=Math.hypot(r,a);return this.step(r/(o||1),a/(o||1),o>.4?n:0,i),o<.6}update(t){if(!this.active)return;const e=this.g;this.drive?this.step(this.drive.x,this.drive.z,Math.hypot(this.drive.x,this.drive.z)>.1?2.3:0,t):e.mode==="play"&&!e.cine&&this.think(t),this.active&&(this.mouth+=(this.mouthWant-this.mouth)*Math.min(1,t*(this.state==="listen"?2:4)),this.pose(t),this.creak-=t*(.4+this.speed*.5),this.creak<0&&(this.creak=2+Math.random()*3.5,J.play("toll_creak",{pos:this.mid,gain:.34,rate:.75+Math.random()*.5,ref:3.4,variants:1})),this.lightT-=t,this.lightT<0&&(this.lightT=.12,e.world.lightAt(this.pos.x,this.pos.y+1.4,this.pos.z,this.lightC)),this.mat.u.uDyn.value.lerp(this.lightC,Math.min(1,t*6)))}setMouth(t){this.mouthWant=t}pose(t){const e=this.g,n=this.feet.filter(d=>d.t<1).length,i=Math.hypot(this.vel.x,this.vel.z),r=new P,a=.36-Math.min(.2,i*.045);this.feet.forEach((d,m)=>{if(d.t>=1){this.restOf(d,r,.16+.05*i);const v=d.at.distanceTo(r),g=this.feet[3-m],p=this.feet.some((_,M)=>_!==d&&_!==g&&_.t<.75&&M!==m);v>.3+i*.085&&!p&&n<3&&(d.t=0,d.from.copy(d.at),d.to.copy(r))}if(d.t<1){d.t=Math.min(1,d.t+t/a);const v=d.t*d.t*(3-2*d.t);d.at.lerpVectors(d.from,d.to,v),d.at.y+=Math.sin(d.t*Math.PI)*(.2+i*.05),d.t>=1&&(J.play("toll_step",{pos:[d.at.x,d.at.y,d.at.z],gain:.34+i*.13,variants:4,ref:3.4,rate:.85+Math.random()*.2}),e.sound.wave([d.at.x,d.at.y+.04,d.at.z],2.2+i*.7,"body",3),i>2.5&&this.dist()<7&&e.player.shake(.09))}});const o=-this.vel.x*.05,l=-this.vel.z*.05;this.swingV.x+=(-(this.swing.x-o*3)*16-this.swingV.x*.9)*t,this.swingV.y+=(-(this.swing.y-l*3)*16-this.swingV.y*.9)*t,this.swing.addScaledVector(this.swingV,t),this.swing.clampLength(0,.42);let h=0;for(const d of this.feet)h+=d.at.y/4;const f=Math.sin(e.time*1.7)*.012+n*.012;this.bell.position.set(this.pos.x,h+this.mouth+f,this.pos.z),this.bell.rotation.set(Math.sin(e.time*.9)*.02-i*.03,this.yaw,Math.sin(e.time*1.3)*.02,"YXZ");const c=Math.cos(this.yaw),u=Math.sin(this.yaw);this.clapper.rotation.set(this.swing.y*c+this.swing.x*u,Math.sin(e.time*.4)*.5,-(this.swing.x*c-this.swing.y*u)),this.bell.updateMatrixWorld(!0);for(const d of this.feet){const m=new P(d.sx*.36,1.1,d.sz*.3).applyMatrix4(this.bell.matrixWorld),v=d.at.clone();v.y+=.075;const g=v.clone().sub(m);let p=g.length();const _=Wi+wa-.02;p>_&&(g.multiplyScalar(_/p),v.copy(m).add(g),p=_),g.normalize();const M=Math.acos(Math.max(-1,Math.min(1,(Wi*Wi+p*p-wa*wa)/(2*Wi*p)))),x=new P((d.sx*c+d.sz*.75*u)*.75,.95,(-d.sx*u+d.sz*.75*c)*.75);x.addScaledVector(g,-x.dot(g)).normalize();const A=m.clone().addScaledVector(g,Math.cos(M)*Wi).addScaledVector(x,Math.sin(M)*Wi);cc(d.upper,m,A),cc(d.fore,A,v),d.hand.position.copy(v),d.hand.quaternion.setFromAxisAngle(ev,this.yaw+(d.sz>0?Math.PI*.82*d.sx*-1:-.35*d.sx)),d.t<1&&d.hand.rotateX(-Math.sin(d.t*Math.PI)*.8)}}ring(t=1){J.play("toll_ring",{pos:this.mid,gain:t,ref:8,wet:1.2}),this.g.sound.wave(this.mid,26,"body",30,1.4),this.swingV.set(5,3)}get reactionTo(){return{kind:this.lastKind,born:this.lastBorn,delay:ah}}}const iv=new P(0,-1,0);function cc(s,t,e){s.position.copy(t),s.quaternion.setFromUnitVectors(iv,e.clone().sub(t).normalize())}const sv=[-46,-60,-74].flatMap(s=>[-14,0,14].map(t=>[t,s]));class rv{pipe;world=new kg;input;ui;sound=new tv;script=new Zg;player;level;toll;flock;precentor;later;chapters;scenes;dustFx;pool;mode="boot";cine=!1;time=0;save=fo();seen=new Set;later_=[];log=[];logT=0;zone=sc(0,0);fogT=0;fogW=new Map;ambT=6;hushT=0;echoT=20;air=null;dim=1;farCull=0;heartT=0;noPause=0;god=!1;constructor(t,e){this.pipe=new ig(t),de.uNoise.value=qm(),this.input=new Vm(t),this.ui=new og(e,this.input),this.ui.on={play:n=>this.begin(n),resume:()=>this.resume(),quit:()=>this.toTitle(),again:()=>this.respawn(),closeRead:()=>this.closeRead(),hasSave:()=>!!rr(),papers:()=>this.save.papers,openPaper:n=>{const i=wr.find(r=>r.id===n);this.readBack="pause",this.mode="read",this.ui.read(i.title,i.body)},changed:n=>this.applySetting(n)},this.input.onEscape=()=>this.escape(),this.input.onLock=n=>{n||this.testing||this.mode!=="play"&&this.mode!=="toll"||this.time<=this.noPause||(this.lostAt=performance.now(),this.trySkip()||this.pause())},window.addEventListener("resize",()=>this.pipe.resize(innerWidth,innerHeight)),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.mode==="play"||this.mode==="toll")&&!this.testing&&this.pause()}),this.pipe.resize(innerWidth,innerHeight),J.occluded=this.world.occlusion,this.sound.on(n=>{Xt.captions&&n.kind!=="world"&&n.loud>1&&this.mode==="play"&&this.captionOf(n.what,n.kind,n.pos)})}testing=!1;async load(t){await Promise.all([document.fonts.load('30px "IM Fell English"'),document.fonts.load('italic 30px "IM Fell English"'),document.fonts.load('30px "IM Fell English SC"')]).catch(()=>{}),await this.world.build(n=>t(n*.6)),this.pipe.scene.add(this.world.group),await Fg(this.world,n=>t(.6+n*.2)),this.world.finish(),t(.82);const e=()=>new Promise(n=>setTimeout(n,0));await e(),this.pipe.setQuality(Xt.quality),this.pipe.autoScale=Xt.auto,this.player=new jg(this),this.level=new Xg(this),t(.86),await e(),this.toll=new nv(this),t(.9),await e(),this.flock=new qg(this),t(.94),await e(),this.precentor=new Yg(this),this.later=new $g(this),this.dustFx=new jm(this.pipe.scene),this.pool=Zm(Xt.quality==="high"?768:448),this.pool.setQuality(Xt.quality!=="low"),this.pipe.scene.add(this.pool.mesh),this.chapters=new Hg(this),this.scenes=new Jg(this);for(const n of["fov","gamma","balanced","volume"])this.applySetting(n);t(.97),await e(),this.toTitle(),this.pipe.gl.compile(this.pipe.scene,this.pipe.camera),t(1)}applySetting(t){if(t==="quality"&&(this.pipe.setQuality(Xt.quality),this.pool?.setQuality(Xt.quality!=="low"),this.player)){const e=this.player.lamp.shadow;e.mapSize.setScalar(this.pipe.shadowSize),e.map?.dispose(),e.map=null}t==="auto"&&(this.pipe.autoScale=Xt.auto,Xt.auto||this.pipe.setQuality(Xt.quality)),t==="fov"&&(this.pipe.camera.fov=Xt.fov,this.pipe.camera.updateProjectionMatrix()),t==="gamma"&&(this.pipe.look.uGamma.value=Xt.gamma),t==="volume"&&J.setVolume(Xt.volume),t==="balanced"&&this.zone.id!=="dead"&&J.setDeaf(Xt.balanced?0:1)}think(t,e){(this.mode==="play"||this.mode==="toll"||this.cine)&&this.ui.think(t,e)}once(t,e){this.seen.has(t)||(this.seen.add(t),e())}after(t,e){this.later_.push({t,f:e})}dust(t,e){this.dustFx.puff(t,e)}knocked(t,e){this.dust(t,7),this.chapters.knocked(t,e)}organ(){this.chapters.organ()}whereAfter(t,e){let n=null,i=1.2;for(const r of this.log){const a=Math.abs(r.t-(t+e));a<i&&(i=a,n=r.p)}return n}makeSound(t){this.sound.emit(t)}toTitle(){this.script.cancel(),this.clearWorld(),this.mode="title",this.cine=!0,this.input.enabled=!1,this.input.unlock(),this.ui.quiet(),this.ui.card(null),this.ui.title(),this.scenes.title(),J.duck(1)}toTitleQuiet(){this.clearWorld(),this.ui.hideAll()}clearWorld(){this.later_.length=0,this.sound.forgetAll(),this.toll.remove(),this.precentor.hide(),this.later.hide(),this.flock.reset(!1),this.chapters.reset(),this.log.length=0,this.dim=1,de.uBleach.value=0,this.scenes.cage.visible=!1,this.scenes.hideHands=!1,this.sound.dead=!1,this.ui.owed(null);const t=this.pipe.look;t.uFade.value=0,t.uFadeC.value.setRGB(0,0,0),t.uHush.value=t.uWarp.value=t.uSalt.value=t.uBars.value=0,t.uDof.value.set(4,0),t.uSat.value=1,this.pipe.exposureBias=1,this.player.frozen=!1,this.player.lampK=1,this.player.lampOn=!0,this.pipe.camera.fov=Xt.fov,this.pipe.camera.updateProjectionMatrix(),J.setDeaf(Xt.balanced?0:1,.1),J.setHush(0)}begin(t){J.start(),this.input.lock();const e=t?rr():null;e||Wm(),this.save=e??fo(),this.seen.clear(),this.ui.hideAll(),this.script.cancel(),J.warm([["step_salt",4],["step_felt",4],["knock",3],["door",1],["toll_step",4],["toll_creak",1],["toll_listen",1],["toll_hunt",1],["horn_hear",1],["drip",3],["tick",3],["groan",1],["air",1]]),e?this.spawn():this.scenes.opening()}spawn(){this.clearWorld();const t=this.save,e=t.flags;e.n1||(delete e.stopW,delete e.stopE,delete e.stopD),this.level.apply();const n={landing:[0,1.5,0],words:[0,-43.6,0],reed:[18.4,-67,Math.PI/2],nave:[0,-81.2,0],office:[29.6,-107.6,-Math.PI/2],turning:[26.6,-66,Math.PI],coil1:[Ce(.455).x,Ce(.455).z,Ce(.455).yaw,Ce(.455).y],coil2:[Ce(.99).x,Ce(.99).z,Ce(.99).yaw,Ce(.99).y],dead:[51.6,-62.4,-2.2,-6]},[i,r,a,o]=n[t.cp];this.player.teleport(i,r,a,o),this.mode="play",this.cine=!1,this.input.clear(),this.input.enabled=!0,this.ui.hideAll(),this.ui.dot(!0),this.ui.card(null),this.noPause=this.time+1.2,this.chapters.enter(t.cp),this.pipe.look.uFade.value=1,this.script.run(async()=>{await this.script.wait(1.6,l=>this.pipe.look.uFade.value=1-l)})}checkpoint(t){this.save.cp=t,this.persist(),this.ui.saved()}persist(){this.save.stats.returns=this.sound.returned,tc(this.save)}pause(){this.mode!=="play"&&this.mode!=="toll"||(this.wasToll=this.mode==="toll",this.mode="pause",this.input.enabled=!1,this.input.unlock(),J.suspend(!0),this.ui.quiet(),this.ui.pause())}wasToll=!1;readBack="play";onRead=null;resume(){this.mode=this.wasToll?"toll":"play",this.ui.hideAll(),this.input.clear(),this.input.enabled=!0,this.noPause=this.time+.6,J.suspend(!1),this.input.lock()}lostAt=-1e9;freeT=0;trySkip(){return!this.cine||!this.script.running||this.scenes.finaleOn||this.mode==="title"?!1:(this.script.skip(),!0)}escape(){performance.now()-this.lostAt<200||this.ui.escape()||(this.mode==="read"?this.closeRead():this.mode==="pause"?this.resume():(this.mode==="play"||this.mode==="toll")&&!this.trySkip()&&this.pause())}read(t){const e=wr.find(n=>n.id===t);this.save.papers.includes(t)||this.save.papers.push(t),this.openPage(e.title,e.body)}readLedger(){const t=this.save,e=sg({...t.stats,returns:this.sound.returned,secrets:["s1","s2","s3"].filter(n=>t.flags[n]).length});this.openPage(e.title,e.body,()=>this.chapters.ledgerRead())}openPage(t,e,n=null){J.play("page",{inner:!0,gain:.7}),this.mode="read",this.readBack="play",this.onRead=n,this.input.enabled=!1,this.noPause=this.time+9999,this.input.unlock(),this.ui.quiet(),this.ui.read(t,e)}closeRead(){if(this.mode!=="read")return;if(J.play("page",{inner:!0,gain:.5}),this.readBack==="pause"){this.mode="pause",this.ui.papers();return}this.mode="play",this.ui.hideAll(),this.ui.dot(!0),this.input.clear(),this.input.enabled=!0,this.noPause=this.time+.6,this.input.lock();const t=this.onRead;this.onRead=null,t?.()}die(t){if(this.mode!=="play"||this.cine||this.god)return;const e=this.player.pos,n=rr()??this.save;n.stats={...this.save.stats,deaths:this.save.stats.deaths+1,returns:this.sound.returned},n.fooled=this.save.fooled,n.papers=this.save.papers,n.niches=this.save.niches,n.echoes=[...this.save.echoes,{x:e.x,y:e.y+1,z:e.z,kind:t}].slice(-4),n.trail.length<this.save.trail.length&&(n.trail=this.save.trail),tc(n),this.save=n,this.scenes.death(t).then(i=>{if(!i)return;this.mode="dead",this.input.enabled=!1,this.input.unlock(),this.ui.quiet();const r=rg[t],a=n.stats.deaths;this.ui.death(r.lines,r.under,`Entered: one breath, interrupted. ${a===1?"The first.":`The ${av(a)}.`} The place will keep it.`)})}respawn(){this.input.lock(),this.save=rr()??this.save,this.spawn()}frame(t){t=Math.min(t,.05);const e=this.mode!=="pause"&&this.mode!=="read"&&this.mode!=="boot"&&this.mode!=="dead";e&&this.update(t),this.input.flush(),e||this.time<1?this.render(t):this.mode==="read"&&this.render(0)}update(t){this.time+=t,de.uTime.value=this.time,this.save.stats.time+=this.mode==="play"?t:0;for(const i of[...this.later_])i.t-=t,i.t<=0&&(this.later_.splice(this.later_.indexOf(i),1),i.f());if(this.script.update(t),this.sound.update(t),this.player.update(t),this.level.update(t),this.toll.update(t),(this.mode==="play"||this.mode==="title")&&this.flock.update(t),this.precentor.update(t),this.later.update(t),this.dustFx.update(t),this.mode==="play"&&!this.cine){if(this.logT-=t,this.logT<0){this.logT=.25;const i=this.player.pos;this.log.push({t:this.sound.time,p:[i.x,i.y,i.z]}),this.log.length>160&&this.log.shift()}this.chapters.update(t),this.interact(t),this.fear(t)}else this.ui.prompt(null),this.mode!=="toll"&&this.ui.dot(!1);(this.mode==="play"&&!this.cine||this.mode==="toll")&&(this.freeT=this.input.locked?0:this.freeT+t,this.freeT>1.4&&!this.testing&&(this.freeT=-3,this.ui.hintRaw("Click to look around"))),this.atmosphere(t);const e=this.pipe.camera,n=new P(0,0,-1).applyQuaternion(e.quaternion);J.listen([e.position.x,e.position.y,e.position.z],[n.x,n.y,n.z],t)}interact(t){if(this.input.pressed("journal")){this.pause(),this.ui.papers();return}const e=this.level.focus(),n=this.player;if(this.ui.dot(!0),!e||n.covered){this.ui.prompt(null),n.hold=0;for(const i of this.level.uses)i.prog&&(i.prog=Math.max(0,i.prog-t*.5));return}if(this.ui.prompt(e.label,e.prog??0),!e.hold){this.input.pressed("use")&&(this.ui.prompt(null),e.act());return}this.input.down("use")?(e.prog||this.once("stop",()=>this.think(oe.stop,3)),e.prog=(e.prog??0)+t/e.hold,n.hold=1,e.prog>=1&&(e.prog=0,n.hold=0,e.act())):(n.hold=0,e.prog=Math.max(0,(e.prog??0)-t*.35))}fear(t){let e=0;if(this.toll.active&&this.toll.state!=="script"){const i=this.toll.dist();e=Math.max(0,1-i/11)*(this.toll.state==="hunt"?1:.7)}e=Math.max(e,Math.min(1,this.flock.hush/5)*.8,this.precentor.active?this.precentor.compel:0),this.heartT-=t*(.75+e*1.1),this.heartT<0&&(this.heartT=1,(e>.12||this.player.covered||this.zone.id==="dead")&&J.play("heart",{inner:!0,gain:.1+e*.42+(this.player.covered?.28:0)+(this.zone.id==="dead"?.16:0),rate:.95+e*.25}));const n=this.pipe.look;n.uWarp.value+=(Math.pow(this.precentor.compel,1.5)-n.uWarp.value)*Math.min(1,t*4),n.uSat.value+=(1-e*.35-n.uSat.value)*Math.min(1,t*2)}atmosphere(t){const e=this.pipe.camera.position,n=sc(e.x,e.z),i=this.pipe.look;n!==this.zone&&(this.zone=n),J.setRoom(n.id,n.wet,n.decay),i.uHush.value=this.player.covering*(this.mode==="play"?1:0);const r=Math.min(1,t*1.3),a=this.pipe.fog;if(a.uDensity.value+=(n.fog-a.uDensity.value)*r,a.uTint.value.lerp(hc.setRGB(...n.tint),r),de.uAmb.value.lerp(hc.setRGB(n.tint[0]*.085*n.ambient,n.tint[1]*.085*n.ambient,n.tint[2]*.12*n.ambient),r),de.uBake.value+=(this.dim*(.96+.04*Math.sin(this.time*9.3)*Math.sin(this.time*4.1))-de.uBake.value)*Math.min(1,t*5),this.fogT-=t,this.fogT<0){this.fogT=.16;const h=[e.x,e.y,e.z],f=Rs.map((c,u)=>({i:u,l:c,d:Math.hypot(c.p[0]-e.x,c.p[1]-e.y,c.p[2]-e.z)})).filter(c=>c.d<34&&c.l.kind!=="none").map(c=>({...c,s:c.l.i/(1.5+c.d)})).sort((c,u)=>u.s-c.s).slice(0,14).filter(c=>c.d<1.5||this.world.los(h,c.l.p)).slice(0,5);this.fogPick=f.map(c=>c.i)}for(const h of this.fogPick)this.fogW.has(h)||this.fogW.set(h,0);for(const[h,f]of this.fogW){const c=f+((this.fogPick.includes(h)?1:0)-f)*Math.min(1,t*5);c<.01&&!this.fogPick.includes(h)?this.fogW.delete(h):this.fogW.set(h,c)}const o=[...this.fogW.entries()].sort((h,f)=>f[1]-h[1]).slice(0,5);for(let h=0;h<6;h++){const f=a.uL.value[h],c=a.uC.value[h];if(h===0){const m=de.uLamp.value;f.set(m.x,m.y,m.z,m.w>.01?1:0),c.set(1,.6,.32).multiplyScalar(m.w*.75);continue}const u=o[h-1];if(!u){f.w=0;continue}const d=Rs[u[0]];f.set(d.p[0],d.p[1],d.p[2],1),c.set(...d.c).multiplyScalar(d.i*u[1]*de.uBake.value*.62)}if(this.farCull-=t,this.farCull<0&&(this.farCull=.25,this.world.cull(this.pipe.camera.position,n.id==="nave"||this.mode==="title"?46:n.id==="landing"&&e.y>3?40:34)),this.pool.mesh.visible=e.z<-77&&e.x<24,this.mode==="boot"||!J.running)return;this.air||(this.air=J.play("air",{loop:!0,gain:.32,wet:0,inner:!1}));const l=n.id==="dead";if(this.hushT-=t,this.air.setGain(l||this.hushT>0?0:1,l?.8:1.6),!(l||this.mode==="end"||this.mode==="dead")){if(this.ambT-=t,this.ambT<0){if(this.ambT=5+Math.random()*11,Math.random()<.13){this.hushT=9+Math.random()*6,this.ambT=this.hushT+1;return}const h=Math.random()*6.28,f=7+Math.random()*13,c=[e.x+Math.cos(h)*f,e.y+1,e.z+Math.sin(h)*f],u=Math.random();if(u<.4)J.play("drip",{pos:c,gain:.35,variants:3,wet:1.3});else if(u<.66)J.play("tick",{pos:c,gain:.32,variants:3,wet:1});else if(u<.82)J.play("groan",{pos:c,gain:.7,wet:1,ref:5});else if(u<.92||this.mode==="title")for(const m of[0,.42,.84,1.9,2.95,3.37])J.play("knock",{pos:c,gain:.24,delay:m,lowpass:700,wet:1.4,variants:3});else{const d=this.player.yaw+Math.PI/2;J.play("whisper",{pos:[e.x-Math.sin(d)*.7,e.y,e.z-Math.cos(d)*.7],gain:.7,variants:6,wet:.2})}}if(this.mode==="play"&&this.save.echoes.length&&(this.echoT-=t,this.echoT<0)){this.echoT=26+Math.random()*14;const h=this.save.echoes.filter(c=>Math.hypot(c.x-e.x,c.z-e.z)<30),f=h[Math.random()*h.length|0];f&&this.sound.emit({what:"death",snd:"bell_over",pos:[f.x,f.y,f.z],loud:17,gain:.7},"echo")}}}fogPick=[];render(t){this.pipe.hands.visible=this.mode!=="title"&&!this.scenes.hideHands&&this.mode!=="toll",this.pipe.render(t)}captionOf(t,e,n){const i=this.pipe.camera,r=n[0]-i.position.x,a=n[2]-i.position.z,o=Math.hypot(r,a);if(e==="live"&&t==="step")return;const l=Math.cos(this.player.yaw)*r-Math.sin(this.player.yaw)*a,h=o<1.5?"here":Math.abs(l)<o*.35?-Math.sin(this.player.yaw)*r-Math.cos(this.player.yaw)*a>0?"ahead":"behind":l<0?"left":"right",f={step:"footstep",knock:"knock",fall:"salt falling",voice:"voice",later:"footstep",stop:"reed",death:"a bell coming down",organ:"organ"}[t]??t;this.ui.caption(`${f}, ${{live:"yours",return:"returned",ante:"owed",echo:"kept",world:""}[e]}, ${h}`)}get grid(){return sv}themes=lr}const hc=new Pt,av=s=>["","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth"][s]??`${s}${s%100>10&&s%100<14?"th":["th","st","nd","rd"][s%10]??"th"}`,Er=document.getElementById("loading"),oh=document.getElementById("loadtext"),ov=[...Er.querySelectorAll("i")],vr=s=>{Er.classList.remove("gone"),oh.textContent=s},Sa=document.getElementById("scene");async function lv(){const s=document.createElement("canvas").getContext("webgl2");if(!s){vr("This needs WebGL 2, which this browser has turned off or does not have.");return}s.getExtension("WEBGL_lose_context")?.loseContext();const t=new rv(Sa,document.getElementById("ui"));Sa.addEventListener("webglcontextlost",r=>{r.preventDefault(),vr("The graphics driver let go. Reload the page; the salt has kept your place.")}),Sa.addEventListener("click",()=>{t.input.enabled&&!t.input.locked&&t.input.lock()}),performance.now();const e=["Lowering the lamp","Cutting the galleries","Laying the felt","Seating the congregation","Hanging the bell"];if(await t.load(r=>{ov.forEach((a,o)=>a.classList.toggle("on",r>(o+.5)/6.2)),oh.textContent=e[Math.min(4,Math.floor(r*5))]}),matchMedia("(pointer: coarse)").matches&&!matchMedia("(any-pointer: fine)").matches){vr("ANTEPHON needs a keyboard, a mouse and headphones. Come back with those.");return}Er.classList.add("gone"),setTimeout(()=>Er.remove(),1400);let n=performance.now();const i=r=>{requestAnimationFrame(i);const a=(r-n)/1e3;n=r,!t.testing&&(t.frame(a),(t.mode==="play"||t.mode==="toll")&&t.pipe.govern(a))};requestAnimationFrame(i)}lv().catch(s=>{console.error(s),vr(`Something gave way while loading: ${s instanceof Error?s.message:String(s)}`)});
