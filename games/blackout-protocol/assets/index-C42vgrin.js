var Qu=Object.defineProperty;var td=(i,t,e)=>t in i?Qu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var H=(i,t,e)=>td(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ed="modulepreload",nd=function(i,t){return new URL(i,t).href},Yl={},te=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=Promise.allSettled(e.map(c=>{if(c=nd(c,n),c in Yl)return;Yl[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const g=a[v];if(g.href===c&&(!h||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":ed,h||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((v,g)=>{f.addEventListener("load",v),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},id=["##############################","#.......#,,,......#..........#","#.S.....#,,,....r.#........A.#","#.......#.........#...K......#","#.......#.........#,,,.......#","#.......#.........#,,,.......#","#......L#.L.......#,,,.......#","####.########2##########1#####","#.........,,,,,,.....,,,,,,,.#","#.........,,,,L,.....,,,,,,,.#","#####.##############.#########","#..........#.................#","#..........#L...............L#","#.X.......................e..#","#..........#,,,,,,,,,........#","##############################"],sd=["####################################","#..........#,,,.........#,,,,......#","#.B.......L#,,,......j..#,,,,....i.#","#..........4,,,.........#,,,,......#","#.......K..#,,,.........#,,,,......#","#..........#,,,.........#,,,,......#","#..........#,,,.........#,,,,.....L#","#####5###########bb##########aaa####","#.............,,,,,,,..............#","#........L....,,,,,,,.....L........#","#####.###########.###########.######","#.....,,,,,#............#..........#","#.....,,,,,#L...........#.........L#","#.....,,,,,#............#..e.......#","#.....,,,,,#............#..........#","#.....,,,,,3........K......K.......#","#.....,,,,,#..e.........#..........#","#.X...,,,,,#,,,,,,,,,,,,#.......S..#","#.....,,,,,#,,,,,,,,,,,,#..........#","####################################"],rd=["########################################","#,,,.......L#.............#............#","#,,r........#.........u...#............#","#,,,........#.............#L...........#","#...........#.............#............#","#.......K...#aaaaaaaaaaaaa#...K........#","#...........#,,,,,,,,,,,,,#...,,,,,....#","#...........#,,,,,,,,,,,e,#...,,,,,....#","#...........#,,,,,,,,,,,,,#...,,,,,..E.#","#.L.........#L,,,,,,,,,,,L#...,,,,,....#","######.############1############2#######","#.......,,,,,,,.......,,,,,,,..........#","#.......,,,,,,,.....L.,,,,,,,.L........#","######.############.############4#######","#...........L.............#,,,,.......L#","#.e.........#.............#,,,,........#","#...........#.............#,,,,........#","#...........3..,,,,,,,,,...,,,,..K.....#","#..S........#..,,,,,,,,,..#,,,,........#","#...........#..,,,,,,,,,..#,,,e......X.#","#.........L.#..,,,,,,,,,..L,,,,........#","########################################"],ad=["############################################","#,,,..........#..............#......,,,,,,,#","#,B,........K.#..L...i....L..#......,,,,,C,#","#,,,..........7..............#.............#","#.............#..............#.............#","#L............#..............#............L#","#.............#..............#.............#","#######.############aaa#############.#######","#........,,,,,,,,........,,,,,,,,..........#","#........,e,,,L,,........,,,L,,,,..........#","#######.#############5#############.########","#...............#.......D..#,,,,,..........#","#L..K.........e.#.L........#,,,,,...K.....L#","#...............#..........#,,,,,..........#","#...............#..........#,,L,,..........#","#...............#..........#...............#","#...............#####9######...............#","#...,,,,,,,,,,,,#####.######...............#","#...,,,,,,,,,,,,#..........#...............#","#.E.,,,,,,,,,,,L#......L...#..e.........S..#","#...,,,,,,,,,,,,#..........#...............#","#################....X.....#################","#################..........#################","############################################"],Ii=0,_n=Math.PI,Xn=Math.PI/2,Te=[{id:"cold-entry",index:0,name:"COLD ENTRY",subtitle:"Halcyon Freight Annex",briefing:['Marrow: "Welcome to the dark, Null. The Annex ships suppression hardware to the districts and logs every crate in one manifest."',"The manifest sits on a vault terminal. The vault door is sealed behind a red keycard. Two guards, one camera. Nobody here has seen you before. Keep it that way."],hints:["Shadow tiles shrink a guard's sight to 40 percent. Sneaking shrinks it again.","The vault door can be unlocked with the red keycard in the office, or hacked open for 15 energy.","The corridor camera can be looped (35 energy) or avoided by sneaking through the shadow stretch."],par:150,map:id,objectives:[{id:"manifest",label:"Download the shipping manifest (vault terminal)"},{id:"extract",label:"Reach the extraction dock"}],doors:[{id:"1",locked:!0,card:"red"},{id:"2",locked:!1}],terminals:[{id:"A",len:4,label:"MANIFEST DOWNLOAD",effect:{objective:"manifest"}}],lasers:[],items:[],guards:[{zone:"corridor",route:[{x:3,y:8,wait:2,face:Ii},{x:26,y:9,wait:2,face:_n}]},{zone:"office",route:[{x:11,y:3,wait:2.5},{x:16,y:5,wait:2.5},{x:11,y:5,wait:1.5}]}],cameras:[{x:28,y:8,dir:_n,sweep:.5,speed:.8,zone:"corridor"}]},{id:"lattice",index:1,name:"LATTICE",subtitle:"Vantage Tower, server floor",briefing:['Marrow: "WARDEN keeps its patrol schedules on two memory shards. Alpha is east, Beta is in the central server room. Both rooms sit behind laser lattices."',"The east lattice pulses. The central one does not. Cut a grid and the alarm echo pulls guards toward the control corridor. Plan your energy."],hints:["A pulsing grid can be crossed for free in the off window. The beam only trips when you stand inside a beam tile.","The west server room terminal opens the locked door into the central room: an alternate route in or out.","Cutting a grid lasts 5 seconds and pings the corridor. Loop the camera in the central room before you step in."],par:240,map:sd,objectives:[{id:"shardA",label:"Retrieve shard ALPHA (east server room)"},{id:"shardB",label:"Retrieve shard BETA (central server room)"},{id:"extract",label:"Reach the west extraction lift"}],doors:[{id:"3",locked:!1},{id:"4",locked:!0},{id:"5",locked:!1}],terminals:[{id:"B",len:5,label:"WEST DOOR OVERRIDE",effect:{unlock:"4"}}],lasers:[{id:"a",period:{on:2.5,off:1.5,phase:0},echo:{x:27,y:8}},{id:"b",echo:{x:13,y:8}}],items:[{id:"i",objective:"shardA",label:"SHARD ALPHA"},{id:"j",objective:"shardB",label:"SHARD BETA"}],guards:[{zone:"corridor",route:[{x:2,y:8,wait:2.5,face:Ii},{x:33,y:9,wait:2.5,face:_n}]},{zone:"south",route:[{x:13,y:13,wait:2},{x:22,y:13,wait:2},{x:22,y:17,wait:2},{x:13,y:17,wait:2}]},{zone:"east",route:[{x:26,y:2,wait:3,face:Xn},{x:26,y:5,wait:3,face:-Xn}]}],cameras:[{x:34,y:8,dir:_n,sweep:.5,speed:.8,zone:"corridor"},{x:23,y:1,dir:2.36,sweep:.6,speed:.9,zone:"central"}]},{id:"glass-archive",index:2,name:"GLASS ARCHIVE",subtitle:"Meridian Records",briefing:['Marrow: "The audit log that ties Halcyon to the blackouts lives in the archive wing. You need two keycards: red from the admin office, blue from the security hub."',"The hub is split by a pulsing laser band. The atrium is guarded by a man who never leaves his post. Use the maintenance corridor, or give him something to look at."],hints:["The red card opens the hub door. The blue card is behind the pulsing laser band, north of the hub guard.","Locking a door behind you seals a patrol out. Lockers hide you completely, but not if a guard watches you climb in.","The audit terminal has a tighter timer. Watch the pattern, then repeat it without hesitation."],par:330,map:rd,objectives:[{id:"card_red",label:"Take the RED keycard (admin office)"},{id:"card_blue",label:"Take the BLUE keycard (security hub)"},{id:"audit",label:"Copy the audit log (archive terminal)"},{id:"extract",label:"Reach the dock lift"}],doors:[{id:"1",locked:!0,card:"red"},{id:"2",locked:!0,card:"blue"},{id:"3",locked:!1},{id:"4",locked:!1}],terminals:[{id:"E",len:6,time:13,label:"AUDIT LOG COPY",effect:{objective:"audit"}}],lasers:[{id:"a",period:{on:3,off:2,phase:0},echo:{x:19,y:11}}],items:[],guards:[{zone:"corridor",route:[{x:2,y:11,wait:3,face:Ii},{x:37,y:12,wait:3,face:_n}]},{zone:"atrium",route:[{x:15,y:15,wait:2},{x:24,y:15,wait:2},{x:24,y:19,wait:2},{x:15,y:19,wait:2}]},{zone:"atrium",route:[{x:14,y:17,wait:99,face:_n}],range:8},{zone:"hub",route:[{x:14,y:8,wait:2.5},{x:21,y:8,wait:2.5}]},{zone:"admin",route:[{x:8,y:3,wait:2.5},{x:8,y:8,wait:2.5}]}],cameras:[{x:25,y:14,dir:2.36,sweep:.6,speed:.8,zone:"atrium"},{x:38,y:11,dir:_n,sweep:.5,speed:.8,zone:"corridor"},{x:28,y:9,dir:Ii,sweep:.4,speed:.9,zone:"archive"}]},{id:"blackout",index:3,name:"BLACKOUT",subtitle:"The Prometheus Core",briefing:[`Marrow: "This is it. WARDEN's mind lives in the Prometheus Core. Take the root key from the north vault, wake three relay terminals, then purge the core."`,"The purge kills every light in the district and starts a 40 second lockdown. Every guard will run for the core. There is one door between the core and the lift. Lock it behind you."],hints:["Relay R1 in the north-west wing opens a side door into the vault, so you can skip the laser entrance.","The core terminal refuses you until the key and all three relays are done.","After the purge, walk, do not sneak: every tile is shadow and cameras are dead. Lock the lift door behind you (15 energy)."],par:480,map:ad,objectives:[{id:"key",label:"Take the ROOT KEY (north vault)"},{id:"r1",label:"Activate relay R1 (north-west wing)"},{id:"r2",label:"Activate relay R2 (north-east wing)"},{id:"r3",label:"Activate relay R3 (south-west wing)"},{id:"purge",label:"Purge the core (central terminal)"},{id:"extract",label:"Reach the roof lift before lockdown ends"}],doors:[{id:"5",locked:!1},{id:"7",locked:!0},{id:"9",locked:!1}],terminals:[{id:"B",len:5,label:"RELAY R1",effect:{objective:"r1",unlock:"7"}},{id:"C",len:5,label:"RELAY R2",effect:{objective:"r2"}},{id:"E",len:6,label:"RELAY R3",effect:{objective:"r3"}},{id:"D",len:7,time:16,label:"CORE PURGE",effect:{objective:"purge",finale:!0,needs:["key","r1","r2","r3"]}}],lasers:[{id:"a",echo:{x:12,y:8}}],items:[{id:"i",objective:"key",label:"ROOT KEY"}],guards:[{zone:"hall",route:[{x:2,y:8,wait:2.5,face:Ii},{x:41,y:9,wait:2.5,face:_n}]},{zone:"nw",route:[{x:9,y:2,wait:3,face:_n},{x:12,y:2,wait:3,face:Ii}]},{zone:"ne",route:[{x:31,y:2,wait:3,face:Xn},{x:31,y:5,wait:3,face:-Xn}]},{zone:"sw",route:[{x:12,y:12,wait:3,face:Xn},{x:12,y:16,wait:3,face:-Xn}]},{zone:"se",route:[{x:30,y:18,wait:3,face:-Xn},{x:30,y:13,wait:3,face:Xn}]}],cameras:[{x:42,y:9,dir:_n,sweep:.4,speed:.8,zone:"hall"},{x:28,y:1,dir:2.36,sweep:.5,speed:.9,zone:"vault"}],finale:{countdown:40,alert:50}}],zh=0,ri=1,Ne=2,wi=3,ra=4,Mn=5,bi=6,$l=new WeakMap,od="ABCDEFGHIJ",ld="abcd",cd="eruyijm";function hd(i){const t=$l.get(i);if(t)return t;const e=i.map,n=e.length,s=e[0]?.length??0,r=new Uint8Array(s*n),a=new Int16Array(s*n).fill(-1),o=[],l={w:s,h:n,kind:r,ref:a,start:{x:-1,y:-1},exit:{x:-1,y:-1},checkpoints:[],items:[],lockers:[],errors:o},c=new Set;for(let h=0;h<n;h++){e[h].length!==s&&o.push(`row ${h} width ${e[h].length} != ${s}`);for(let u=0;u<s;u++){const d=e[h][u]??"#",f=h*s+u;if(r[f]=zh,d==="#")r[f]=Ne;else if(d===",")r[f]=ri;else if(d==="L")r[f]=wi,l.lockers.push({x:u,y:h});else if(d==="S")l.start={x:u,y:h};else if(d==="X")l.exit={x:u,y:h};else if(d==="K")l.checkpoints.push({x:u,y:h});else if(d>="1"&&d<="9"){r[f]=Mn;const v=i.doors.findIndex(g=>g.id===d);v<0&&o.push(`door ${d} has no def`),a[f]=v,c.add(d)}else if(od.includes(d)){r[f]=ra;const v=i.terminals.findIndex(g=>g.id===d);v<0&&o.push(`terminal ${d} has no def`),a[f]=v}else if(ld.includes(d)){r[f]=bi;const v=i.lasers.findIndex(g=>g.id===d);v<0&&o.push(`laser ${d} has no def`),a[f]=v}else cd.includes(d)?l.items.push({ch:d,x:u,y:h}):d!=="."&&o.push(`unknown char '${d}' at ${u},${h}`)}}l.start.x<0&&o.push("no start"),l.exit.x<0&&o.push("no exit");for(const h of i.doors)c.has(h.id)||o.push(`door ${h.id} missing from map`);return $l.set(i,l),l}function Se(i,t,e){return t<0||e<0||t>=i.w||e>=i.h?Ne:i.kind[e*i.w+t]}function Js(i,t,e){const n=Se(i.map,t,e);return n===Ne||n===wi||n===ra?!0:n===Mn?i.doors[i.map.ref[e*i.map.w+t]]?.locked??!0:!1}function aa(i,t,e){const n=Se(i.map,t,e);return n===Ne||n===wi?!0:n===Mn?!(i.doors[i.map.ref[e*i.map.w+t]]?.open??!1):!1}function Hh(i,t,e,n,s,r){let a=Math.floor(t),o=Math.floor(e);const l=Math.floor(n),c=Math.floor(s),h=n-t,u=s-e,d=h>0?1:-1,f=u>0?1:-1,v=h===0?1/0:Math.abs(1/h),g=u===0?1/0:Math.abs(1/u);let m=h===0?1/0:(d>0?a+1-t:t-a)*v,p=u===0?1/0:(f>0?o+1-e:e-o)*g,M=0;for(let _=0;_<256&&(a!==l||o!==c)&&(m<p?(m+=v,a+=d):(p+=g,o+=f),!(a===l&&o===c));_++)if(aa(i,a,o)&&(M++,r))return M;return M}function ud(i,t,e,n,s){return Hh(i,t,e,n,s,!0)===0}function oa(i,t,e){return i.blackout?!1:Se(i.map,Math.floor(t),Math.floor(e))!==ri}function rs(i,t,e){return!Js(i,t,e)}const dd=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function fd(i,t,e,n,s){const r=i.map.w,a=i.map.h;if(t===n&&e===s)return[];if(!rs(i,n,s))return null;const o=new Int32Array(r*a).fill(-2),l=[e*r+t];o[e*r+t]=-1;const c=s*r+n;let h=0;for(;h<l.length;){const d=l[h++];if(d===c)break;const f=d%r,v=d/r|0;for(const[g,m]of dd){const p=f+g,M=v+m;if(p<0||M<0||p>=r||M>=a)continue;const _=M*r+p;o[_]!==-2||!rs(i,p,M)||g!==0&&m!==0&&(!rs(i,f+g,v)||!rs(i,f,v+m))||(o[_]=d,l.push(_))}}if(o[c]===-2)return null;const u=[];for(let d=c;d!==e*r+t;d=o[d])u.push({x:d%r+.5,y:(d/r|0)+.5});return u.reverse()}function Gh(i,t,e){const n=Math.floor(t),s=Math.floor(e);if(rs(i,n,s))return{x:n+.5,y:s+.5};for(let r=1;r<5;r++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++)if(rs(i,n+o,s+a))return{x:n+o+.5,y:s+a+.5};return{x:n+.5,y:s+.5}}const Br=1/60,yt={PLAYER_R:.28,WALK:3.2,SNEAK:1.5,ENERGY_MAX:100,HACK_RANGE:8,COST_LOOP:35,COST_DOOR:15,COST_DECOY:20,COST_CUT:30,LOOP_T:6,LOOP_WATCH:2,CUT_T:5,DECOY_T:8,DECOY_RADIUS:9,ECHO_RADIUS:9,ENERGY_CELL:40,WALK_NOISE:4.5,WALK_NOISE_EVERY:.34,SNEAK_NOISE:1.6,SNEAK_NOISE_EVERY:.5,GUARD_PATROL:1.7,GUARD_INVESTIGATE:2.5,GUARD_CHASE:3,GUARD_FOV:70*Math.PI/180,GUARD_RANGE:7,CAM_FOV:56*Math.PI/180,CAM_RANGE:9,SUS_THRESHOLD:35,FILL_GUARD:55,FILL_CAMERA:70,SEARCH_TIME:15,CATCH_DIST:.8,LOCKDOWN:100,SHADOW_RANGE:.4,SNEAK_RANGE:.75},ai={easy:{fill:.75,range:.9,regen:5,puzzleExtra:0},normal:{fill:1,range:1,regen:4,puzzleExtra:0},hard:{fill:1.3,range:1.1,regen:3.2,puzzleExtra:1}};function Vh(i,t){let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}function ys(i,t,e){const n=Vh(t,i);return Math.abs(n)<=e?t:i+Math.sign(n)*e}function pd(i,t){const e=i.player,n=oa(i,e.x,e.y);return t*(n?1:yt.SHADOW_RANGE)*(e.sneak?yt.SNEAK_RANGE:1)}function ll(i,t,e,n,s,r){const a=i.player,o={seen:!1,dist:99,prox:0};if(a.hidden)return o;const l=a.x-t,c=a.y-e,h=Math.hypot(l,c),u=Math.max(1,pd(i,r));if(!(h<=1)&&(h>u||Math.abs(Vh(Math.atan2(c,l),n))>s/2)||!ud(i,t,e,a.x,a.y))return o;const f=Math.min(1.7,Math.max(.7,1.7-h/u));return{seen:!0,dist:h,prox:f}}function Vt(i,t,e,n,s,r){i.events.push({k:t,x:e,y:n,msg:s,v:r}),i.events.length>120&&i.events.splice(0,i.events.length-120)}function Qs(i,t){i.alert=Math.min(yt.LOCKDOWN,i.alert+t),i.alert>i.alertPeak&&(i.alertPeak=i.alert)}function Mi(i,t,e,n,s,r=.7){i.rings.push({x:t,y:e,r:n,age:0,ttl:r,kind:s}),i.rings.length>24&&i.rings.shift()}function ni(i,t,e,n,s,r){const a=t.state;t.state="suspicious",t.phase="look",t.phaseT=.7,t.target={x:e,y:n},t.path=null,t.decoy=!1,t.sus=Math.max(t.sus,s),r&&a==="patrol"&&(i.stats.detections++,Vt(i,"suspicious",t.x,t.y))}function md(i,t){t.state="alert",t.lostT=0,t.path=null,t.repathT=0,t.decoy=!1,t.sus=100,i.stats.spotted++,Qs(i,20),Vt(i,"alert",t.x,t.y);const e=i.player.x,n=i.player.y;for(const s of i.guards)s===t||s.state==="alert"||Math.hypot(s.x-t.x,s.y-t.y)<=12&&ni(i,s,e,n,60,!0)}function gd(i,t){t.state="search",t.path=null,t.repathT=0,t.target=t.lastSeen?{...t.lastSeen}:{x:t.x,y:t.y},t.sus=Math.min(t.sus,60),Vt(i,"search",t.x,t.y)}function Ys(i,t,e){const n=i.path;if(!n)return!0;for(;n.length&&Math.hypot(n[0].x-i.x,n[0].y-i.y)<.08;)n.shift();if(!n.length)return!0;const s=n[0].x,r=n[0].y,a=Math.hypot(s-i.x,r-i.y),o=Math.min(a,t*e);return i.x+=(s-i.x)/a*o,i.y+=(r-i.y)/a*o,i.dir=ys(i.dir,Math.atan2(r-i.y,s-i.x),4*e),!1}function $s(i,t,e,n){const s=fd(i,Math.floor(t.x),Math.floor(t.y),Math.floor(e),Math.floor(n));return t.path=s,s!==null}function Wh(i,t){if(!t.path||!t.path.length)return!1;const e=t.path[0];return Js(i,Math.floor(e.x),Math.floor(e.y))}function ao(i,t,e,n){const s=e+.5*Math.sin(i.time*1.4+t.id*1.7);t.dir=ys(t.dir,s,3*n)}function Ks(i,t,e,n,s){for(const r of i.guards){if(r.state==="alert")continue;const a=Math.hypot(r.x-t,r.y-e);if(a>n*2)continue;const o=Hh(i,r.x,r.y,t,e,!1),l=a*(1+.8*o);if(!(l>n)){if(s==="step")(r.state==="patrol"||r.state==="search")&&(r.sus=Math.max(r.sus,20+30*(1-l/n)),r.lastSeen={x:t,y:e},r.state==="patrol"&&r.sus>=yt.SUS_THRESHOLD&&ni(i,r,t,e,r.sus,!0));else if(s==="alarm")r.sus=Math.max(r.sus,50),r.noContact=0,r.state!=="search"?ni(i,r,t,e,50,!0):(r.target={x:t,y:e},r.path=null);else if(r.state==="patrol"||r.state==="suspicious"||r.state==="search"){const c=r.state;ni(i,r,t,e,40,!1),r.decoy=!0,c!=="suspicious"&&i.stats.decoyPulls++,Vt(i,"lure",r.x,r.y)}}}}function vd(i,t){const e=ai[i.difficulty],n=i.player;for(const s of i.guards){const r=ll(i,s.x,s.y,s.dir,s.fov,s.range*e.range);if(s.seeing=r.seen,r.seen){s.noContact=0,s.lastSeen={x:n.x,y:n.y};const a=yt.FILL_GUARD*r.prox*e.fill*(i.alert>=60?1.25:1)*(s.state==="search"?1.25:1);s.sus=Math.min(100,s.sus+a*t)}else if(s.noContact+=t,s.noContact>.6){const a=s.state==="patrol"?14:s.state==="suspicious"?8:s.state==="search"?6:0;s.sus=Math.max(0,s.sus-a*t)}switch(s.repathT-=t,s.state!=="alert"&&s.sus>=100&&r.seen?md(i,s):s.state==="patrol"&&s.sus>=yt.SUS_THRESHOLD&&s.lastSeen&&ni(i,s,s.lastSeen.x,s.lastSeen.y,s.sus,!0),s.state){case"patrol":_d(i,s,t);break;case"suspicious":xd(i,s,t);break;case"alert":yd(i,s,t);break;case"search":Md(i,s,t);break}}}function _d(i,t,e){const n=t.route[t.ri];if(!n)return;if(t.waitT>0){t.waitT-=e,ao(i,t,n.face??t.baseFace,e),t.waitT<=0&&(t.ri=(t.ri+1)%t.route.length,t.path=null);return}if(!t.path||Wh(i,t)){if(!$s(i,t,n.x,n.y)){t.blockedT+=e,ao(i,t,t.baseFace,e),t.blockedT>2&&(t.blockedT=0,t.ri=(t.ri+1)%t.route.length);return}t.blockedT=0}Ys(t,yt.GUARD_PATROL,e)&&(t.waitT=n.wait,t.baseFace=n.face??t.dir,n.wait<=0&&(t.ri=(t.ri+1)%t.route.length),t.path=null)}function xd(i,t,e){const n=t.target;if(!n){t.state="patrol";return}if(t.phase==="look")t.dir=ys(t.dir,Math.atan2(n.y-t.y,n.x-t.x),4*e),t.phaseT-=e,t.phaseT<=0&&(t.phase="go",t.path=null);else if(t.phase==="go"){if((!t.path||Wh(i,t))&&!$s(i,t,n.x,n.y)){t.phase="inspect",t.phaseT=1.5;return}Ys(t,yt.GUARD_INVESTIGATE,e)&&(t.phase="inspect",t.phaseT=2.5,t.baseFace=t.dir)}else ao(i,t,t.baseFace,e),t.phaseT-=e,t.decoy&&i.decoy&&(t.phaseT=Math.max(t.phaseT,.6)),t.phaseT<=0&&(t.state="patrol",t.decoy=!1,t.path=null,t.sus=Math.min(t.sus,20))}function yd(i,t,e){const n=i.player;if(n.hidden&&t.lockerTarget){(t.repathT<=0||!t.path)&&($s(i,t,t.lockerTarget.x,t.lockerTarget.y),t.repathT=.4),Ys(t,yt.GUARD_CHASE,e),Math.hypot(t.x-t.lockerTarget.x,t.y-t.lockerTarget.y)<1.2&&(i.status="compromised",i.reason="caught");return}const s=t.seeing?{x:n.x,y:n.y}:t.lastSeen??{x:t.x,y:t.y};(t.repathT<=0||!t.path)&&($s(i,t,s.x,s.y),t.repathT=.4),Ys(t,yt.GUARD_CHASE,e),t.seeing?(t.dir=ys(t.dir,Math.atan2(n.y-t.y,n.x-t.x),6*e),t.lostT=0,Qs(i,6*e),Math.hypot(n.x-t.x,n.y-t.y)<yt.CATCH_DIST&&(i.status="compromised",i.reason="caught")):(t.lostT+=e,t.lostT>3&&gd(i,t))}function Md(i,t,e){const n=t.target;if(t.noContact>=yt.SEARCH_TIME){t.state="patrol",t.sus=0,t.path=null,t.lockerTarget=null;return}n&&(!t.path&&Math.hypot(n.x-t.x,n.y-t.y)>.6&&$s(i,t,n.x,n.y),t.path&&Ys(t,yt.GUARD_INVESTIGATE,e)&&(t.path=null),t.path||(t.dir+=1.2*e))}function Sd(i){i.rng=i.rng+1831565813|0;let t=i.rng;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ed(i,t,e,n){const s=[];for(let o=0;o<e;o++)s.push(Math.floor(Sd(i)*4));const r=1.4+.5*e,a=n??5+1.3*e;return{terminal:t,seq:s,input:[],phase:"show",showT:r,showTotal:r,timeLeft:a,limit:a,endT:0}}function Kl(i,t){i.phase==="show"?(i.showT-=t,i.showT<=0&&(i.phase="input")):i.phase==="input"?(i.timeLeft-=t,i.timeLeft<=0&&(i.timeLeft=0,i.phase="fail",i.endT=.9)):i.endT-=t}function bd(i,t){if(i.phase!=="input"||t<0||t>3)return"none";const e=i.input.length;return i.seq[e]!==t?(i.phase="fail",i.endT=.9,"fail"):(i.input.push(t),i.input.length>=i.seq.length?(i.phase="ok",i.endT=.7,"ok"):"progress")}const ga={r:"red",u:"blue",y:"yellow"},oo={red:"RED",blue:"BLUE",yellow:"YELLOW"};function va(i,t="normal",e=1337){const n=hd(i),s=i.guards.map((u,d)=>{const f=u.route.map(p=>({x:p.x+.5,y:p.y+.5,wait:p.wait,face:p.face})),v=f[0],g=f[1%f.length],m=v.face??Math.atan2(g.y-v.y,g.x-v.x);return{id:d,x:v.x,y:v.y,dir:m,baseFace:m,state:"patrol",sus:0,route:f,ri:f.length>1?1:0,waitT:f.length>1?0:v.wait,fov:u.fov??yt.GUARD_FOV,range:u.range??yt.GUARD_RANGE,zone:u.zone,path:null,repathT:0,target:null,lastSeen:null,noContact:99,seeing:!1,phase:"look",phaseT:0,decoy:!1,lostT:0,blockedT:0,lockerTarget:null}}),r=i.cameras.map((u,d)=>({id:d,x:u.x+.5,y:u.y+.5,baseDir:u.dir,dir:u.dir,sweep:u.sweep,speed:u.speed,phase:d*1.3,fov:u.fov??yt.CAM_FOV,range:u.range??yt.CAM_RANGE,zone:u.zone,sus:0,loopT:0,loopWatch:0,trackT:0,spotCd:0,seeing:!1})),a=i.doors.map(u=>{let d={x:0,y:0};for(let f=0;f<n.h;f++)for(let v=0;v<n.w;v++)n.kind[f*n.w+v]===5&&i.doors[n.ref[f*n.w+v]]===u&&(d={x:v,y:f});return{id:u.id,x:d.x,y:d.y,locked:u.locked,card:u.card,open:!1,msgCd:0}}),o=i.lasers.map((u,d)=>{const f=[];for(let v=0;v<n.h;v++)for(let g=0;g<n.w;g++)n.kind[v*n.w+g]===bi&&n.ref[v*n.w+g]===d&&f.push({x:g,y:v});return{id:u.id,cells:f,cutT:0,clock:0,active:!0,tripCd:0,echo:{x:u.echo.x+.5,y:u.echo.y+.5},period:u.period?{on:u.period.on,off:u.period.off,phase:u.period.phase??0}:void 0}}),l=i.terminals.map((u,d)=>{let f={x:0,y:0};for(let v=0;v<n.h;v++)for(let g=0;g<n.w;g++)n.kind[v*n.w+g]===4&&n.ref[v*n.w+g]===d&&(f={x:g,y:v});return{id:u.id,x:f.x,y:f.y,def:u,done:!1,lockT:0}}),c=n.items.map(u=>{if(u.ch==="e")return{ch:u.ch,x:u.x,y:u.y,kind:"energy",label:"ENERGY CELL",taken:!1};if(ga[u.ch])return{ch:u.ch,x:u.x,y:u.y,kind:"card",card:ga[u.ch],label:`${oo[ga[u.ch]]} KEYCARD`,taken:!1};const d=i.items.find(f=>f.id===u.ch);return{ch:u.ch,x:u.x,y:u.y,kind:"data",objective:d?.objective,label:d?.label??"DATA",taken:!1}}),h={};for(const u of i.objectives)h[u.id]=!1;return{missionId:i.id,map:n,def:i,difficulty:t,time:0,rng:e,player:{x:n.start.x+.5,y:n.start.y+.5,dir:0,sneak:!1,hidden:!1,locker:-1,moving:!1,energy:yt.ENERGY_MAX,hackIdle:99,cards:[],stepT:0,focus:null},guards:s,cameras:r,doors:a,lasers:o,terminals:l,items:c,checkpoints:n.checkpoints.map(u=>({x:u.x+.5,y:u.y+.5,hit:!1})),cpHit:0,decoy:null,puzzle:null,objectives:h,alert:0,alertPeak:0,stats:{spotted:0,alarms:0,retries:0,detections:0,decoyPulls:0,hacks:{camera:0,door:0,decoy:0,laser:0},shadowSneakT:0,sneakT:0,moveT:0,terminals:0},status:"playing",reason:"",finale:{active:!1,t:0,started:!1},blackout:!1,rings:[],events:[]}}function nr(i){const{map:t,def:e,events:n,...s}=i;return structuredClone(s)}function _a(i,t,e=!0){const n={time:i.time,stats:structuredClone(i.stats),peak:i.alertPeak,cpHit:i.cpHit},s=structuredClone(t);Object.assign(i,s),i.time=n.time,i.stats=n.stats,i.alertPeak=n.peak,i.status="playing",i.reason="",i.events=[],i.puzzle=null,i.player.hidden=!1,i.player.locker=-1,e&&(i.stats.retries++,i.alert=30,i.alert>i.alertPeak&&(i.alertPeak=i.alert));for(const r of i.guards)r.lockerTarget=null,r.seeing=!1}function re(i,t){Vt(i,"toast",void 0,void 0,t)}function jl(i,t,e){const n=yt.PLAYER_R,s=Math.floor(t-n),r=Math.floor(t+n),a=Math.floor(e-n),o=Math.floor(e+n);for(let l=a;l<=o;l++)for(let c=s;c<=r;c++)if(Js(i,c,l))return!0;return!1}function Ms(i){const t=i.player,e=[];return i.cameras.forEach((n,s)=>{const r=Math.hypot(n.x-t.x,n.y-t.y);r<=yt.HACK_RANGE&&e.push({kind:"camera",i:s,x:n.x,y:n.y,dist:r,label:"CAMERA",action:"LOOP CAMERA",cost:yt.COST_LOOP})}),i.doors.forEach((n,s)=>{const r=Math.hypot(n.x+.5-t.x,n.y+.5-t.y);r<=yt.HACK_RANGE&&e.push({kind:"door",i:s,x:n.x+.5,y:n.y+.5,dist:r,label:"DOOR",action:n.locked?"UNLOCK DOOR":"LOCK DOOR",cost:yt.COST_DOOR})}),i.lasers.forEach((n,s)=>{let r=1e9,a=0,o=0;for(const l of n.cells){const c=Math.hypot(l.x+.5-t.x,l.y+.5-t.y);c<r&&(r=c,a=l.x+.5,o=l.y+.5)}r<=yt.HACK_RANGE&&e.push({kind:"laser",i:s,x:a,y:o,dist:r,label:"LASER GRID",action:"CUT GRID",cost:yt.COST_CUT})}),e.sort((n,s)=>n.dist-s.dist),e}function Td(i){const t=Ms(i),e=i.player.focus;e&&t.some(n=>n.kind===e.kind&&n.i===e.i)||(i.player.focus=t.length?{kind:t[0].kind,i:t[0].i}:null)}function Ad(i){const t=Ms(i);if(!t.length){i.player.focus=null;return}const e=i.player.focus,n=e?t.findIndex(r=>r.kind===e.kind&&r.i===e.i):-1,s=t[(n+1)%t.length];i.player.focus={kind:s.kind,i:s.i},Vt(i,"cycle",s.x,s.y)}function zr(i,t){const e=i.player;return e.energy+1e-6<t?(re(i,`NOT ENOUGH ENERGY (NEED ${t})`),Vt(i,"deny"),!1):(e.energy-=t,e.hackIdle=0,!0)}function wd(i){const t=i.player.focus;if(!t)return re(i,"NO DEVICE IN RANGE"),!1;const n=Ms(i).find(s=>s.kind===t.kind&&s.i===t.i);if(!n)return re(i,"TARGET OUT OF RANGE"),!1;if(t.kind==="camera"){const s=i.cameras[t.i];if(s.loopT>0)return re(i,"FEED ALREADY LOOPED"),!1;if(!zr(i,yt.COST_LOOP))return!1;s.loopT=yt.LOOP_T,s.loopWatch=yt.LOOP_WATCH,s.sus=0,s.trackT=0,i.stats.hacks.camera++,Vt(i,"hack",s.x,s.y,"FEED LOOPED — 6s"),re(i,"CAMERA LOOPED — 6 SECONDS BLIND"),Mi(i,s.x,s.y,1.5,"hack",.8)}else if(t.kind==="door"){const s=i.doors[t.i];if(!s.locked){const r=s.x+.5,a=s.y+.5;if(Math.hypot(i.player.x-r,i.player.y-a)<.8||i.guards.some(o=>Math.hypot(o.x-r,o.y-a)<.8))return re(i,"DOOR OBSTRUCTED"),!1}if(!zr(i,yt.COST_DOOR))return!1;s.locked=!s.locked,s.locked&&(s.open=!1),i.stats.hacks.door++,Vt(i,"hack",s.x+.5,s.y+.5),re(i,s.locked?"DOOR LOCKED":"DOOR UNLOCKED"),Mi(i,s.x+.5,s.y+.5,1.2,"hack",.8)}else{const s=i.lasers[t.i];if(s.cutT>0)return re(i,"GRID ALREADY DOWN"),!1;if(!zr(i,yt.COST_CUT))return!1;s.cutT=yt.CUT_T,i.stats.hacks.laser++,Vt(i,"hack",n.x,n.y),re(i,"GRID CUT — 5 SECONDS. ALARM ECHO SENT"),Mi(i,s.echo.x,s.echo.y,yt.ECHO_RADIUS,"alarm",.9),Ks(i,s.echo.x,s.echo.y,yt.ECHO_RADIUS,"alarm")}return!0}function Rd(i){const t=i.player;if(i.decoy)return re(i,"DECOY ALREADY ACTIVE"),!1;if(t.hidden||!zr(i,yt.COST_DECOY))return!1;let e=t.x,n=t.y;const s=Math.cos(t.dir),r=Math.sin(t.dir);for(let a=.25;a<=3;a+=.25){const o=t.x+s*a,l=t.y+r*a;if(Js(i,Math.floor(o),Math.floor(l)))break;e=o,n=l}return i.decoy={x:e,y:n,t:yt.DECOY_T,pingT:0},i.stats.hacks.decoy++,Vt(i,"decoy",e,n),re(i,"DECOY DEPLOYED — 8 SECONDS"),!0}function lo(i,t,e,n){return Math.hypot(i.player.x-t,i.player.y-e)<=n}function Cd(i,t){const e=i.player,n=i.map.lockers[t],s=n.x+.5,r=n.y+.5;for(const a of i.guards)(a.state==="alert"||a.state==="suspicious")&&Math.hypot(a.x-e.x,a.y-e.y)<7&&ll(i,a.x,a.y,a.dir,Math.PI*2,a.range).seen&&(a.lockerTarget={x:s,y:r},a.state="alert",a.lostT=0,a.path=null,a.repathT=0,a.decoy=!1);e.hidden=!0,e.locker=t,e.x=s,e.y=r,e.moving=!1,Vt(i,"locker",s,r),re(i,"HIDDEN IN LOCKER")}function Pd(i){const t=i.player,e=i.map.lockers[t.locker],n=[[0,1],[0,-1],[1,0],[-1,0]];t.hidden=!1;for(const s of i.guards)s.lockerTarget=null;for(const[s,r]of n)if(!Js(i,e.x+s,e.y+r)){t.x=e.x+s+.5,t.y=e.y+r+.5;break}t.locker=-1,Vt(i,"locker",t.x,t.y)}function Ld(i){const t=i.player;if(t.hidden){Pd(i);return}let e=1.65,n="",s=-1;if(i.map.lockers.forEach((r,a)=>{const o=Math.hypot(r.x+.5-t.x,r.y+.5-t.y);o<e&&(e=o,n="locker",s=a)}),i.terminals.forEach((r,a)=>{const o=Math.hypot(r.x+.5-t.x,r.y+.5-t.y);o<e&&(e=o,n="terminal",s=a)}),n==="locker"){Cd(i,s);return}if(n==="terminal"){const r=i.terminals[s];if(r.done){re(i,"TERMINAL ALREADY COMPLETE");return}if(r.lockT>0){re(i,`TERMINAL LOCKED OUT (${Math.ceil(r.lockT)}s)`);return}const a=(r.def.effect.needs??[]).filter(l=>!i.objectives[l]);if(a.length){const l=a.map(c=>i.def.objectives.find(h=>h.id===c)?.label??c);re(i,`ACCESS DENIED — ${l.join(", ")}`),Vt(i,"deny");return}const o=r.def.len+ai[i.difficulty].puzzleExtra;i.puzzle=Ed(i,s,o,r.def.time),Vt(i,"puzzleStart",r.x+.5,r.y+.5);return}re(i,"NOTHING TO INTERACT WITH")}function Dd(i){const t=i.def.finale;if(!t)return;i.finale={active:!0,t:t.countdown,started:!0},i.blackout=!0,i.alert=Math.max(i.alert,t.alert),i.alertPeak=Math.max(i.alertPeak,i.alert);for(const s of i.cameras)s.loopT=9999,s.sus=0;const e=i.terminals.find(s=>s.def.effect.finale),n=e?Gh(i,e.x+.5,e.y+1.5):{x:i.player.x,y:i.player.y};for(const s of i.guards)s.state!=="alert"&&ni(i,s,n.x,n.y,60,!0);Vt(i,"finale"),Vt(i,"checkpoint",i.player.x,i.player.y,"purge"),re(i,"PURGE RUNNING — LIGHTS OUT. REACH THE LIFT")}function Id(i,t){const e=i.terminals[t.terminal];e.done=!0,i.stats.terminals++;const n=e.def.effect;if(n.objective&&(i.objectives[n.objective]=!0,Vt(i,"objective",void 0,void 0,n.objective)),n.unlock){const s=i.doors.find(r=>r.id===n.unlock);s&&(s.locked=!1,re(i,"DOOR UNLOCKED BY TERMINAL"))}Vt(i,"puzzleOk",e.x+.5,e.y+.5),re(i,`${e.def.label} — COMPLETE`),n.finale&&Dd(i)}function Ud(i,t){const e=i.terminals[t.terminal];e.lockT=8;const n=e.x+.5,s=e.y+.5;Vt(i,"puzzleFail",n,s),re(i,"INTRUSION DETECTED — TERMINAL LOCKED OUT"),Qs(i,8),Mi(i,n,s,7,"alarm",.9),Ks(i,n,s,7,"alarm"),i.stats.alarms++}function Nd(i,t,e=Br){if(i.status!=="playing")return;const n=i.player;i.time+=e;const s=ai[i.difficulty];if(i.puzzle){const l=i.puzzle,c=l.phase;if(l.phase==="show"||l.phase==="input")if(t.cancel||t.interact)i.puzzle=null;else{if(t.dir>=0){const u=bd(l,t.dir);u==="progress"?Vt(i,"puzzleKey",void 0,void 0,void 0,l.input.length):u==="fail"&&Vt(i,"puzzleBad")}Kl(l,e);const h=l.phase;c==="input"&&h==="ok"?Id(i,l):c==="input"&&h==="fail"&&Ud(i,l)}else Kl(l,e),l.endT<=0&&(i.puzzle=null)}else t.interact&&Ld(i),n.hidden||(t.cycle&&Ad(i),t.hack&&wd(i),t.decoy&&Rd(i));n.sneak=t.sneak;const r=Math.hypot(t.mx,t.my);if(n.moving=!1,!n.hidden&&!i.puzzle&&i.status==="playing"&&r>.01){const l=t.mx/Math.max(1,r),c=t.my/Math.max(1,r),h=(n.sneak?yt.SNEAK:yt.WALK)*Math.min(1,r),u=l*h*e,d=c*h*e,f=n.x,v=n.y;jl(i,n.x+u,n.y)||(n.x+=u),jl(i,n.x,n.y+d)||(n.y+=d),n.moving=Math.hypot(n.x-f,n.y-v)>1e-5,n.dir=ys(n.dir,Math.atan2(c,l),14*e)}if(n.moving){if(i.stats.moveT+=e,n.sneak&&(i.stats.sneakT+=e,(Se(i.map,Math.floor(n.x),Math.floor(n.y))===1||i.blackout)&&(i.stats.shadowSneakT+=e)),n.stepT-=e,n.stepT<=0){n.stepT=n.sneak?yt.SNEAK_NOISE_EVERY:yt.WALK_NOISE_EVERY;const l=n.sneak?yt.SNEAK_NOISE:yt.WALK_NOISE;Ks(i,n.x,n.y,l,"step"),Mi(i,n.x,n.y,l,n.sneak?"sneak":"step",.5),Vt(i,"step",n.x,n.y,void 0,n.sneak?1:0)}}else n.stepT=0;n.hackIdle+=e,n.hackIdle>=1&&(n.energy=Math.min(yt.ENERGY_MAX,n.energy+s.regen*e)),Od(i,e),Fd(i),Td(i),kd(i,e),vd(i,e),!i.guards.some(l=>l.state==="alert")&&!i.cameras.some(l=>l.trackT>0)&&(i.alert=Math.max(0,i.alert-2*e)),i.alert>=yt.LOCKDOWN&&i.status==="playing"&&(i.status="compromised",i.reason="lockdown");for(const l of i.rings)l.age+=e;if(i.rings=i.rings.filter(l=>l.age<l.ttl),i.finale.active){const l=Math.ceil(i.finale.t);i.finale.t-=e,Math.ceil(i.finale.t)!==l&&i.finale.t>0&&Vt(i,"countdown",void 0,void 0,void 0,Math.ceil(i.finale.t)),i.finale.t<=0&&i.status==="playing"&&(i.status="compromised",i.reason="countdown")}i.def.objectives.filter(l=>l.id!=="extract"&&!l.optional).every(l=>i.objectives[l.id])&&i.status==="playing"&&lo(i,i.map.exit.x+.5,i.map.exit.y+.5,.75)&&(i.objectives.extract=!0,i.status="complete",Vt(i,"complete")),i.status==="compromised"&&Vt(i,"compromised",n.x,n.y,i.reason)}function Od(i,t){const e=i.player;for(const n of i.doors){n.msgCd-=t;const s=n.x+.5,r=n.y+.5,a=Math.hypot(e.x-s,e.y-r);n.locked&&n.card&&e.cards.includes(n.card)&&a<1.6?(n.locked=!1,re(i,`ACCESS GRANTED — ${oo[n.card]} KEYCARD`),Vt(i,"door",s,r)):n.locked&&a<1.1&&n.msgCd<=0&&(n.msgCd=2.5,re(i,n.card?`LOCKED — NEEDS ${oo[n.card]} KEYCARD OR A HACK`:"LOCKED — HACK IT OR FIND ANOTHER WAY"),Vt(i,"deny"));const o=a<1.2||i.guards.some(c=>Math.hypot(c.x-s,c.y-r)<1.2),l=!n.locked&&o;l!==n.open&&Vt(i,"door",s,r),n.open=l}for(const n of i.lasers){n.clock+=t,n.cutT=Math.max(0,n.cutT-t),n.tripCd=Math.max(0,n.tripCd-t);const s=n.period,r=!s||(n.clock+s.phase)%(s.on+s.off)<s.on;if(n.active=n.cutT<=0&&r,n.active&&n.tripCd<=0&&!e.hidden){const a=Math.floor(e.x),o=Math.floor(e.y);Se(i.map,a,o)===bi&&i.def.lasers[i.map.ref[o*i.map.w+a]]?.id===n.id&&(n.tripCd=3,i.stats.alarms++,Qs(i,20),Vt(i,"laser",e.x,e.y),re(i,"LASER TRIPPED — ALARM"),Mi(i,e.x,e.y,10,"alarm",.9),Ks(i,e.x,e.y,10,"alarm"))}}for(const n of i.terminals)n.lockT=Math.max(0,n.lockT-t);if(i.decoy){const n=i.decoy;n.t-=t,n.pingT-=t,n.pingT<=0&&n.t>0&&(n.pingT=1,Mi(i,n.x,n.y,yt.DECOY_RADIUS,"decoy",.9),Vt(i,"ping",n.x,n.y),Ks(i,n.x,n.y,yt.DECOY_RADIUS,"decoy")),n.t<=0&&(i.decoy=null)}}function Fd(i){const t=i.player;for(const e of i.items)if(!(e.taken||!lo(i,e.x+.5,e.y+.5,.6)||t.hidden)){if(e.kind==="energy"){if(t.energy>=yt.ENERGY_MAX-1)continue;t.energy=Math.min(yt.ENERGY_MAX,t.energy+yt.ENERGY_CELL),re(i,"ENERGY CELL +40")}else e.kind==="card"&&e.card?(t.cards.push(e.card),e.card&&(i.objectives["card_"+e.card]=!0),re(i,`${e.label} ACQUIRED`)):(e.objective&&(i.objectives[e.objective]=!0),re(i,`${e.label} SECURED`),Vt(i,"objective",void 0,void 0,e.objective));e.taken=!0,Vt(i,"pickup",e.x+.5,e.y+.5,void 0,e.kind==="energy"?0:1)}for(const e of i.checkpoints)!e.hit&&lo(i,e.x,e.y,.7)&&(e.hit=!0,i.cpHit++,Vt(i,"checkpoint",e.x,e.y,"checkpoint"),re(i,"CHECKPOINT SAVED"))}function kd(i,t){for(const e of i.cameras){if(e.spotCd=Math.max(0,e.spotCd-t),e.loopT>0){if(e.loopT-=t,e.seeing=!1,e.sus=Math.max(0,e.sus-40*t),e.loopWatch>0&&(e.loopWatch-=t,e.loopWatch<=0)){const r=Gh(i,e.x,e.y);for(const a of i.guards)a.zone===e.zone&&a.state==="patrol"&&ni(i,a,r.x,r.y,40,!0)}continue}e.phase+=e.speed*t,e.trackT>0?(e.trackT-=t,e.dir=ys(e.dir,Math.atan2(i.player.y-e.y,i.player.x-e.x),3*t)):e.dir=e.baseDir+e.sweep*Math.sin(e.phase);const n=ai[i.difficulty],s=ll(i,e.x,e.y,e.dir,e.fov,e.range*n.range);if(e.seeing=s.seen,s.seen){if(e.sus=Math.min(100,e.sus+yt.FILL_CAMERA*s.prox*n.fill*t),e.sus>=100&&e.spotCd<=0){e.spotCd=5,e.trackT=4,e.sus=60,i.stats.spotted++,Qs(i,15),Vt(i,"spot",e.x,e.y),re(i,"CAMERA SPOTTED YOU");for(const r of i.guards)r.zone===e.zone&&r.state!=="alert"&&ni(i,r,i.player.x,i.player.y,60,!0)}}else e.sus=Math.max(0,e.sus-25*t)}}function Bd(i){const t=i.stats,e=t.hacks.camera+t.hacks.door+t.hacks.decoy+t.hacks.laser,n=t.detections===0&&t.alarms===0&&t.retries===0&&t.spotted===0;let s=1e3-2*Math.max(0,i.time-i.def.par)-4*i.alertPeak-60*t.spotted-15*t.alarms-120*t.retries+(n?150:0);s=Math.max(0,Math.min(1150,Math.round(s)));const r=s>=950?"S":s>=800?"A":s>=600?"B":"C",a=[];return n&&a.push("GHOST"),e>=4&&a.push("HACKER"),t.hacks.decoy>=1&&t.decoyPulls>=1&&a.push("DECOY ARTIST"),t.hacks.door>=1&&a.push("LOCKPICKER"),t.moveT>1&&t.shadowSneakT/t.moveT>=.3&&a.push("SHADOW WALKER"),t.alarms>0&&a.push("LOUD"),a.length||a.push("IMPROVISER"),{time:i.time,par:i.def.par,score:s,rating:r,peakAlert:Math.round(i.alertPeak),spotted:t.spotted,alarms:t.alarms,retries:t.retries,hacks:e,tags:a}}class zd{constructor(){H(this,"ctx",null);H(this,"master",null);H(this,"sfx",null);H(this,"music",null);H(this,"noiseBuf",null);H(this,"hum",null);H(this,"drone",null);H(this,"volume",.7);H(this,"muted",!1);H(this,"lastStep",0);H(this,"musicOn",!1)}ensure(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext??window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.sfx=this.ctx.createGain(),this.music=this.ctx.createGain(),this.sfx.gain.value=.9,this.music.gain.value=.35;const e=this.ctx.createDynamicsCompressor();this.sfx.connect(this.master),this.music.connect(this.master),this.master.connect(e),e.connect(this.ctx.destination);const n=this.ctx.sampleRate;this.noiseBuf=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const s=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1;this.applyVolume(),this.musicOn&&this.startMusic()}catch{this.ctx=null}}setVolume(t,e){this.volume=t,this.muted=e,this.applyVolume()}applyVolume(){!this.master||!this.ctx||this.master.gain.setTargetAtTime(this.muted?0:this.volume*.5,this.ctx.currentTime,.02)}tone(t,e,n="sine",s=.2,r,a=0){if(!this.ctx||!this.sfx)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(t,o),r&&l.frequency.exponentialRampToValueAtTime(r,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(this.sfx),l.start(o),l.stop(o+e+.05)}noise(t,e,n,s,r=0){if(!this.ctx||!this.sfx||!this.noiseBuf)return;const a=this.ctx.currentTime+r,o=this.ctx.createBufferSource();o.buffer=this.noiseBuf;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(n,a),l.frequency.exponentialRampToValueAtTime(s,a+t);const c=this.ctx.createGain();c.gain.setValueAtTime(e,a),c.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(c),c.connect(this.sfx),o.start(a,Math.random()*.5,t+.05)}play(t){if(this.ctx)switch(t.k){case"step":{const e=this.ctx.currentTime;if(e-this.lastStep<.08)return;this.lastStep=e,this.noise(.06,t.v?.05:.14,700,220);break}case"suspicious":this.tone(420,.28,"sine",.16,780);break;case"alert":for(let e=0;e<4;e++)this.tone(e%2?660:440,.16,"sawtooth",.14,void 0,e*.17);break;case"search":this.tone(300,.3,"triangle",.1,220);break;case"spot":this.tone(900,.12,"square",.12),this.tone(600,.2,"square",.12,void 0,.13);break;case"laser":this.tone(1200,.35,"sawtooth",.16,300),this.noise(.3,.2,3e3,400);break;case"hack":this.tone(220,.25,"square",.1,880),this.tone(880,.1,"sine",.1,void 0,.25);break;case"cycle":this.tone(660,.05,"square",.07);break;case"deny":this.tone(160,.2,"square",.12,110);break;case"pickup":this.tone(660,.1,"sine",.15),this.tone(990,.16,"sine",.15,void 0,.09);break;case"door":this.noise(.25,.12,300,1200);break;case"locker":this.tone(110,.14,"triangle",.2,70);break;case"decoy":this.tone(500,.2,"sine",.14,1e3);break;case"ping":this.tone(1320,.12,"sine",.1),this.tone(1320,.12,"sine",.06,void 0,.14);break;case"lure":break;case"puzzleStart":this.tone(520,.08,"square",.08),this.tone(780,.08,"square",.08,void 0,.09);break;case"puzzleKey":this.tone(600+(t.v??0)*70,.07,"square",.09);break;case"puzzleBad":this.tone(120,.3,"sawtooth",.14,80);break;case"puzzleOk":[523,659,784,1047].forEach((e,n)=>this.tone(e,.14,"triangle",.14,void 0,n*.08));break;case"puzzleFail":this.tone(110,.45,"sawtooth",.16,55),this.noise(.4,.18,2e3,200);break;case"checkpoint":this.tone(440,.12,"sine",.12),this.tone(660,.18,"sine",.12,void 0,.1);break;case"objective":this.tone(784,.14,"triangle",.14),this.tone(1047,.2,"triangle",.14,void 0,.1);break;case"finale":this.tone(80,1.2,"sawtooth",.2,40),this.noise(1,.25,4e3,100);break;case"countdown":this.tone(1e3,.07,"square",.1);break;case"complete":[392,523,659,784].forEach((e,n)=>this.tone(e,.4,"triangle",.14,void 0,n*.12));break;case"compromised":this.tone(300,.7,"sawtooth",.2,60);break}}uiClick(){this.tone(540,.05,"square",.06)}startMusic(){if(this.musicOn=!0,!this.ctx||!this.music||this.drone)return;const t=this.ctx,e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=400;const n=t.createGain();n.gain.value=.5;const s=t.createOscillator(),r=t.createOscillator();s.type="sawtooth",r.type="triangle",s.frequency.value=55,r.frequency.value=82.4;const a=t.createGain();a.gain.value=.35;const o=t.createGain();o.gain.value=.45,s.connect(a),r.connect(o),a.connect(e),o.connect(e),e.connect(n),n.connect(this.music),s.start(),r.start(),this.drone={a:s,b:r,pulse:n,filter:e}}stopMusic(){if(this.musicOn=!1,this.drone){try{this.drone.a.stop(),this.drone.b.stop()}catch{}this.drone=null}this.setHum(0)}ambience(t,e,n,s){if(this.ctx){if(this.drone){const r=Math.min(1,t/100);this.drone.filter.frequency.setTargetAtTime(280+r*900,this.ctx.currentTime,.2);const a=.6+r*3.2;this.drone.pulse.gain.setTargetAtTime(s?.5:.5+.35*Math.sin(n*a*2),this.ctx.currentTime,.05)}this.setHum(e)}}setHum(t){if(!(!this.ctx||!this.sfx)){if(!this.hum&&t>.01){const e=this.ctx.createOscillator(),n=this.ctx.createGain(),s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=500,e.type="sawtooth",e.frequency.value=110,n.gain.value=0,e.connect(s),s.connect(n),n.connect(this.sfx),e.start(),this.hum={osc:e,gain:n}}this.hum&&this.hum.gain.gain.setTargetAtTime(t*.09,this.ctx.currentTime,.1)}}}const Qn=Object.freeze([{code:"hy",native:"Հայերեն",english:"Armenian",dir:"ltr",primary:!0},{code:"ru",native:"Русский",english:"Russian",dir:"ltr",primary:!0},{code:"en",native:"English",english:"English",dir:"ltr",primary:!0},{code:"es",native:"Español",english:"Spanish",dir:"ltr"},{code:"fr",native:"Français",english:"French",dir:"ltr"},{code:"de",native:"Deutsch",english:"German",dir:"ltr"},{code:"pt",native:"Português",english:"Portuguese",dir:"ltr"},{code:"it",native:"Italiano",english:"Italian",dir:"ltr"},{code:"tr",native:"Türkçe",english:"Turkish",dir:"ltr"},{code:"zh-CN",native:"简体中文",english:"Chinese (Simplified)",dir:"ltr"},{code:"ja",native:"日本語",english:"Japanese",dir:"ltr"},{code:"ko",native:"한국어",english:"Korean",dir:"ltr"},{code:"ar",native:"العربية",english:"Arabic",dir:"rtl"},{code:"hi",native:"हिन्दी",english:"Hindi",dir:"ltr"},{code:"uk",native:"Українська",english:"Ukrainian",dir:"ltr"}]),bn="en",Zl=Object.freeze(Qn.map(i=>i.code)),Xh="mw:lang";function os(i){if(!i)return null;const t=String(i).trim(),e=Zl.find(s=>s.toLowerCase()===t.toLowerCase());if(e)return e;const n=t.toLowerCase().split(/[-_]/)[0];return n==="zh"?/tw|hk|mo|hant/i.test(t)?null:"zh-CN":Zl.find(s=>s.toLowerCase()===n)??null}function Hd(i){return Qn.find(t=>t.code===i)??Qn.find(t=>t.code===bn)}const Gd=new Set(["zero","one","two","few","many","other"]),cl=new Map,us=new Map,co=new Set,ho=new Set;let rn=bn,hl="common",Jl=null;const ds=(i,t)=>`${i}|${t}`,Vd=i=>os(i.split("/").pop().replace(/\.json$/,""));function uo(i,t){const e=new Map;for(const[n,s]of Object.entries(t)){const r=Vd(n);r&&e.set(r,s)}cl.set(i,e)}async function Ql(i,t){if(us.has(ds(i,t)))return;const e=cl.get(i)?.get(t);if(!e)return;const n=await e();us.set(ds(i,t),n.default??n)}const qh=i=>Promise.all([...cl.keys()].flatMap(t=>[Ql(t,bn),Ql(t,i)]));function Wd(){try{const t=os(new URLSearchParams(location.search).get("lang"));if(t)return t}catch{}try{const t=os(localStorage.getItem(Xh));if(t)return t}catch{}const i=typeof navigator<"u"?[...navigator.languages??[],navigator.language]:[];for(const t of i){const e=os(t);if(e)return e}return bn}function Yh(i){if(typeof document>"u")return;const t=document.documentElement;t.lang=i,t.dir=Hd(i).dir,t.dataset.lang=i}function Xd(i={}){for(const[e,n]of Object.entries(i.namespaces??{}))uo(e,n);i.defaultNamespace&&(hl=i.defaultNamespace);const t=os(i.lang)??Wd();return Jl=qh(t).then(()=>{rn=t,Yh(t)}),Jl}const Vs=()=>rn;async function $h(i){const t=os(i);if(t){await qh(t),rn=t;try{localStorage.setItem(Xh,t)}catch{}Yh(t);for(const e of[...co])try{e(t)}catch(n){console.error(n)}}}function ul(i){return co.add(i),()=>co.delete(i)}function Kr(i,t){if(!i)return;if(t in i)return i[t];let e=i;for(const n of t.split("."))if(e&&typeof e=="object"&&n in e)e=e[n];else return;return e}const qd=i=>!!i&&typeof i=="object"&&"other"in i&&Object.keys(i).every(t=>Gd.has(t)),tc=new Map;function Yd(i,t){let e=tc.get(i);return e||(e=new Intl.PluralRules(i),tc.set(i,e)),e.select(t)}function ec(i,t){return t?i.replace(/\{(\w+)\}/g,(e,n)=>{if(!(n in t))return e;const s=t[n];return typeof s=="number"?la(s,Math.abs(s)>=1e4?{}:{useGrouping:!1}):String(s)}):i}function nc(i,t,e){if(typeof t=="string")return ec(t,e);if(qd(t)){const n=Number(e?.count??0),s=t[Yd(i,n)]??t.other;return ec(s,e)}}function ic(i,t){const e=`${t}:${i}`;ho.has(e)||(ho.add(e),t===bn&&console.warn(`[i18n] missing key "${i}"`))}function mn(i,t){const e=i.indexOf(":"),n=e>0?i.slice(0,e):hl,s=e>0?i.slice(e+1):i,r=nc(rn,Kr(us.get(ds(n,rn)),s),t);if(r!==void 0)return r;rn!==bn&&ic(`${n}:${s}`,rn);const a=nc(bn,Kr(us.get(ds(n,bn)),s),t);return a!==void 0?a:(ic(`${n}:${s}`,bn),s)}function $d(i){return(t,e)=>mn(t.includes(":")?t:`${i}:${t}`,e)}function Kd(i){const t=i.indexOf(":"),e=t>0?i.slice(0,t):hl,n=t>0?i.slice(t+1):i;return Kr(us.get(ds(e,rn)),n)??Kr(us.get(ds(e,bn)),n)}const sc=new Map;function la(i,t={}){const e=`${rn}|${JSON.stringify(t)}`;let n=sc.get(e);return n||(n=new Intl.NumberFormat(rn,t),sc.set(e,n)),n.format(i)}const jd=(i,t="conjunction")=>new Intl.ListFormat(rn,{style:"long",type:t}).format(i);typeof window<"u"&&(window.__i18n={get lang(){return rn},missing:ho,locales:Qn,setLang:$h,t:mn});const fo=new WeakMap,po=new Set;let Hr=null;const dl=new Map;function fl(i){let t=fo.get(i);return t||(t={},fo.set(i,t),po.add(new WeakRef(i))),t}function ca(i,t){if(t.text&&(i.textContent=mn(t.text.key,t.text.params)),t.html&&i instanceof Element&&(i.innerHTML=mn(t.html.key,t.html.params)),t.attrs&&i instanceof Element)for(const[e,n]of t.attrs)i.setAttribute(e,mn(n.key,n.params))}function Kh(i,t,e){const n=fl(i);return n.text={key:t,params:e},n.html=void 0,ca(i,n),i}function Zd(i,t,e){const n=fl(i);return n.html={key:t,params:e},n.text=void 0,ca(i,n),i}function pl(i,t,e,n){const s=fl(i);return(s.attrs??(s.attrs=new Map)).set(t,{key:e,params:n}),ca(i,s),i}function Jd(i,t){Hr={key:i,params:t},document.title=mn(i,t)}function Qd(i,t,e){dl.set(i,{key:t,params:e}),jh(i)}function jh(i){const t=dl.get(i);if(!t)return;const e=document.querySelector(`meta[name="${i}"], meta[property="${i}"]`);e&&(e.content=mn(t.key,t.params))}function tf(i){const t=i.getAttribute("data-i18n-params");if(t)try{return JSON.parse(t)}catch{return}}function ef(i=document){const t=i instanceof Element?[i,...i.querySelectorAll("*")]:[...i.querySelectorAll("*")];for(const e of t){const n=e.getAttribute("data-i18n"),s=e.getAttribute("data-i18n-html"),r=e.getAttribute("data-i18n-attr");if(!n&&!s&&!r)continue;const a=tf(e);if(n&&Kh(e,n,a),s&&Zd(e,s,a),r)for(const o of r.split(";")){const l=o.indexOf(":");l>0&&pl(e,o.slice(0,l).trim(),o.slice(l+1).trim(),a)}}}function nf(){for(const i of[...po]){const t=i.deref(),e=t&&fo.get(t);if(!t||!e){po.delete(i);continue}ca(t,e)}Hr&&(document.title=mn(Hr.key,Hr.params));for(const i of dl.keys())jh(i)}typeof window<"u"&&ul(nf);const Ui=(i,t,e,n=-90)=>{const s=[];for(let r=0;r<10;r++){const a=(n+r*36)*Math.PI/180,o=r%2?e*.4:e;s.push(`${(i+o*Math.cos(a)).toFixed(2)},${(t+o*Math.sin(a)).toFixed(2)}`)}return`<polygon points="${s.join(" ")}"/>`},ir=(i,t,e)=>`<rect width="30" height="20" fill="${i}"/><rect y="6.67" width="30" height="6.67" fill="${t}"/><rect y="13.33" width="30" height="6.67" fill="${e}"/>`,rc=(i,t,e)=>`<rect width="30" height="20" fill="${t}"/><rect width="10" height="20" fill="${i}"/><rect x="20" width="10" height="20" fill="${e}"/>`,mo={hy:ir("#D90012","#0033A0","#F2A800"),ru:ir("#FFFFFF","#0039A6","#D52B1E"),en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#FFF" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#FFF" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/>',es:'<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',fr:rc("#002395","#FFFFFF","#ED2939"),de:ir("#000000","#DD0000","#FFCE00"),pt:'<rect width="30" height="20" fill="#FF0000"/><rect width="12" height="20" fill="#006600"/><circle cx="12" cy="10" r="4.2" fill="none" stroke="#FFCC00" stroke-width="1.4"/><path d="M10 8h4v3.2a2 2 0 0 1-4 0z" fill="#FFF" stroke="#FF0000" stroke-width=".7"/>',it:rc("#009246","#FFFFFF","#CE2B37"),tr:`<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#FFF"/><circle cx="12.3" cy="10" r="4" fill="#E30A17"/><g fill="#FFF">${Ui(17.6,10,2.4,180)}</g>`,"zh-CN":`<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">${Ui(5,5,3)}${Ui(10,2,1,-60)}${Ui(12,4,1,-80)}${Ui(12,7,1,-100)}${Ui(10,9,1,-120)}</g>`,ja:'<rect width="30" height="20" fill="#FFF"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',ko:'<rect width="30" height="20" fill="#FFF"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#0047A0"/><g stroke="#000" stroke-width=".9"><path d="M3.6 4.4l3-2.2M4.2 5.2l3-2.2M4.8 6l3-2.2"/><path d="M22.4 13.8l3 2.2M21.8 14.6l3 2.2M21.2 15.4l3 2.2"/><path d="M22.4 6.2l3-2.2M21.8 5.4l3-2.2M21.2 4.6l3-2.2"/><path d="M3.6 15.6l3 2.2M4.2 14.8l3 2.2M4.8 14l3 2.2"/></g>',ar:'<rect width="30" height="20" fill="#007A3D"/><circle cx="15" cy="10" r="6" fill="none" stroke="#FFF" stroke-width="1.1" stroke-dasharray="1.6 .9"/><circle cx="15" cy="10" r="3.6" fill="#FFF"/><circle cx="16.2" cy="9.3" r="3" fill="#007A3D"/>',hi:`${ir("#FF9933","#FFFFFF","#138808")}<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="15" cy="10" r=".6" fill="#000080"/>`,uk:'<rect width="30" height="20" fill="#FFD700"/><rect width="30" height="10" fill="#0057B7"/>'};function ac(i,{width:t=21,height:e=14,title:n=""}={}){const s=mo[i]??mo.en,r=n?`<title>${n}</title>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" width="${t}" height="${e}" role="img" aria-hidden="${n?"false":"true"}">${r}<clipPath id="f-${i}"><rect width="30" height="20" rx="2.5"/></clipPath><g clip-path="url(#f-${i})">${s}</g><rect x=".5" y=".5" width="29" height="19" rx="2.2" fill="none" stroke="rgba(0,0,0,.25)"/></svg>`}Object.freeze(Object.keys(mo));const sf=`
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
`,rf='<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',af='<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let oc=!1,of=0;function lf(){if(oc||typeof document>"u")return;oc=!0;const i=document.createElement("style");i.id="lsw-style",i.textContent=sf,document.head.append(i)}function cf(i,t={}){lf();const e=`lsw-${++of}`,n=document.createElement("div");n.className=`lsw${t.className?` ${t.className}`:""}`,n.dataset.variant=t.variant??"pill",n.dataset.placement=t.placement??"down",n.dataset.align=t.align??"end",n.setAttribute("translate","no");const s=document.createElement("button");s.type="button",s.className="lsw-btn",s.setAttribute("aria-haspopup","listbox"),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",`${e}-list`);const r=document.createElement("ul");r.className="lsw-list",r.id=`${e}-list`,r.setAttribute("role","listbox"),r.tabIndex=-1;const a=Qn.map((_,y)=>{const w=document.createElement("li");return w.className="lsw-opt",w.id=`${e}-${_.code}`,w.setAttribute("role","option"),w.setAttribute("lang",_.code),w.setAttribute("dir",_.dir),w.dataset.code=_.code,w.innerHTML=`${ac(_.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${af}`,w.querySelector(".lsw-native").textContent=_.native,w.querySelector(".lsw-english").textContent=_.english,w.addEventListener("click",()=>v(_.code)),w.addEventListener("pointermove",()=>u(y,!1)),w}),o=Qn.filter(_=>_.primary).length;a.forEach((_,y)=>{if(r.append(_),y===o-1){const w=document.createElement("li");w.className="lsw-sep",w.setAttribute("role","presentation"),r.append(w)}}),n.append(s,r),i.append(n);let l=!1,c=0;function h(){const _=Vs(),y=Qn.find(T=>T.code===_),w=t.variant==="compact"?`<span class="lsw-code">${_.split("-")[0]}</span>`:`<span class="lsw-name" lang="${_}"></span>`;s.innerHTML=`${ac(_)}${w}${rf}`,s.querySelector(".lsw-name")?.append(y.native),s.setAttribute("aria-label",`${mn("common:language.label")}: ${y.native}`),s.title=mn("common:language.change"),r.setAttribute("aria-label",mn("common:language.label"));for(const T of a)T.setAttribute("aria-selected",String(T.dataset.code===_))}function u(_,y=!0){c=(_+a.length)%a.length,a.forEach((w,T)=>T===c?w.setAttribute("data-focus",""):w.removeAttribute("data-focus")),r.setAttribute("aria-activedescendant",a[c].id),y&&a[c].scrollIntoView({block:"nearest"})}function d(_,y=!0){l!==_&&(l=_,s.setAttribute("aria-expanded",String(l)),l?(n.setAttribute("data-open",""),u(Math.max(0,a.findIndex(w=>w.dataset.code===Vs()))),r.focus({preventScroll:!0}),document.addEventListener("pointerdown",f,!0)):(n.removeAttribute("data-open"),document.removeEventListener("pointerdown",f,!0),y&&s.focus({preventScroll:!0})))}function f(_){n.contains(_.target)||d(!1,!1)}function v(_){d(!1),_!==Vs()&&$h(_)}const g=_=>_.stopPropagation();n.addEventListener("keyup",g),s.addEventListener("click",()=>d(!l)),s.addEventListener("keydown",_=>{_.stopPropagation(),(_.key==="ArrowDown"||_.key==="ArrowUp")&&(_.preventDefault(),d(!0))});let m="",p=0;r.addEventListener("keydown",_=>{switch(_.stopPropagation(),_.key){case"ArrowDown":_.preventDefault(),u(c+1);break;case"ArrowUp":_.preventDefault(),u(c-1);break;case"Home":_.preventDefault(),u(0);break;case"End":_.preventDefault(),u(a.length-1);break;case"Enter":case" ":_.preventDefault(),v(a[c].dataset.code);break;case"Escape":_.preventDefault(),d(!1);break;case"Tab":d(!1,!1);break;default:if(_.key.length===1&&!_.ctrlKey&&!_.metaKey&&!_.altKey){const y=performance.now();m=y-p>700?_.key.toLowerCase():m+_.key.toLowerCase(),p=y;const w=Qn.findIndex(T=>T.native.toLowerCase().startsWith(m)||T.english.toLowerCase().startsWith(m)||T.code.toLowerCase().startsWith(m));w>=0&&u(w)}}}),h();const M=ul(h);return()=>{M(),document.removeEventListener("pointerdown",f,!0),n.remove()}}const hf=`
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
`;if(typeof document<"u"&&!document.getElementById("i18n-typography")){const i=document.createElement("style");i.id="i18n-typography",i.textContent=hf,document.head.prepend(i)}function ls(i){const t=typeof document<"u"?getComputedStyle(document.documentElement).getPropertyValue("--i18n-fallback").trim():"";return t?`${i}, ${t}`:i}const uf=Object.assign({"../locales/common/ar.json":()=>te(()=>import("./ar-zUXRTJsN.js"),[],import.meta.url),"../locales/common/de.json":()=>te(()=>import("./de-BeP7f2kb.js"),[],import.meta.url),"../locales/common/en.json":()=>te(()=>import("./en-BOwkj4Z-.js"),[],import.meta.url),"../locales/common/es.json":()=>te(()=>import("./es-xAeaPNVF.js"),[],import.meta.url),"../locales/common/fr.json":()=>te(()=>import("./fr-BA7svgP9.js"),[],import.meta.url),"../locales/common/hi.json":()=>te(()=>import("./hi-CF1glos2.js"),[],import.meta.url),"../locales/common/hy.json":()=>te(()=>import("./hy-Sk03C4kV.js"),[],import.meta.url),"../locales/common/it.json":()=>te(()=>import("./it-BEHj9Pnh.js"),[],import.meta.url),"../locales/common/ja.json":()=>te(()=>import("./ja-DZo6TSuj.js"),[],import.meta.url),"../locales/common/ko.json":()=>te(()=>import("./ko-B4g5RuwU.js"),[],import.meta.url),"../locales/common/pt.json":()=>te(()=>import("./pt-RqQvNGyl.js"),[],import.meta.url),"../locales/common/ru.json":()=>te(()=>import("./ru-B5TwxW41.js"),[],import.meta.url),"../locales/common/tr.json":()=>te(()=>import("./tr-CpcU-Yt3.js"),[],import.meta.url),"../locales/common/uk.json":()=>te(()=>import("./uk-Cbae7HG-.js"),[],import.meta.url),"../locales/common/zh-CN.json":()=>te(()=>import("./zh-CN-CSItBRcm.js"),[],import.meta.url)});async function df(i){uo("common",uf);for(const[e,n]of Object.entries(i.extra??{}))uo(e,n);await Xd({namespaces:{[i.ns]:i.files},defaultNamespace:i.ns}),ef(document);const t=document.getElementById("arcade-back");t&&(Kh(t,"common:nav.arcadeShort"),pl(t,"aria-label","common:nav.backToArcade"))}const Zh="blackout-protocol",Q=$d(Zh),ml=i=>i.replace(/-(\w)/g,(t,e)=>e.toUpperCase());function Jh(i,t){return Q(`missions.${ml(i.id)}.${t}`)}const Rs=i=>Jh(i,"name"),sr=i=>Jh(i,"subtitle"),lc=i=>i.toLocaleUpperCase(Vs());function cc(i,t){return Kd(`${Zh}:missions.${ml(i.id)}.${t}`)??[]}function Gr(i,t){return Q(`missions.${ml(i.id)}.objectives.${t}`)}const Jn=i=>la(i,{minimumIntegerDigits:2,useGrouping:!1});function Ni(i){const t=Math.floor(i);return`${Jn(Math.floor(t/60))}:${Jn(t%60)}`}const jr=i=>la(i,{minimumFractionDigits:1,maximumFractionDigits:1}),hn=i=>la(i),hc={"MANIFEST DOWNLOAD":"terminals.manifestDownload","WEST DOOR OVERRIDE":"terminals.westDoorOverride","AUDIT LOG COPY":"terminals.auditLogCopy","CORE PURGE":"terminals.corePurge"},uc={"ENERGY CELL":"items.energyCell","RED KEYCARD":"items.keycardRed","BLUE KEYCARD":"items.keycardBlue","YELLOW KEYCARD":"items.keycardYellow","SHARD ALPHA":"items.shardAlpha","SHARD BETA":"items.shardBeta","ROOT KEY":"items.rootKey",DATA:"items.data"},dc={camera:"devices.camera",door:"devices.door",laser:"devices.laserGrid"},fc={"LOOP CAMERA":"hacks.loopCamera","UNLOCK DOOR":"hacks.unlockDoor","LOCK DOOR":"hacks.lockDoor","CUT GRID":"hacks.cutGrid"},pc={GHOST:"results.tags.ghost",HACKER:"results.tags.hacker","DECOY ARTIST":"results.tags.decoyArtist",LOCKPICKER:"results.tags.lockpicker","SHADOW WALKER":"results.tags.shadowWalker",LOUD:"results.tags.loud",IMPROVISER:"results.tags.improviser"},mc=["puzzle.dir.up","puzzle.dir.right","puzzle.dir.down","puzzle.dir.left"],Ri=i=>i.charAt(0)+i.slice(1).toLowerCase();function gl(i){const t=/^RELAY (R\d+)$/.exec(i);return t?Q("terminals.relay",{id:t[1]}):hc[i]?Q(hc[i]):Ri(i)}const gc=i=>uc[i]?Q(uc[i]):Ri(i),ff=(i,t)=>dc[i]?Q(dc[i]):Ri(t),pf=i=>fc[i]?Q(fc[i]):Ri(i),mf=i=>pc[i]?Q(pc[i]):Ri(i),gf=i=>Q(mc[i]??mc[0]),Oi=i=>Number(i[1]),vc={RED:"toasts.needsKeycard.red",BLUE:"toasts.needsKeycard.blue",YELLOW:"toasts.needsKeycard.yellow"};function vf(i,t){const e=t.def.objectives.filter(n=>i.includes(n.label)).map(n=>Gr(t.def,n.id));return e.length?jd(e):Ri(i)}const _f=[[/^NOT ENOUGH ENERGY \(NEED (\d+)\)$/,i=>Q("toasts.notEnoughEnergy",{cost:Oi(i)})],[/^NO DEVICE IN RANGE$/,()=>Q("toasts.noDevice")],[/^TARGET OUT OF RANGE$/,()=>Q("toasts.outOfRange")],[/^FEED ALREADY LOOPED$/,()=>Q("toasts.feedAlreadyLooped")],[/^CAMERA LOOPED — (\d+) SECONDS BLIND$/,i=>Q("toasts.cameraLooped",{count:Oi(i)})],[/^DOOR OBSTRUCTED$/,()=>Q("toasts.doorObstructed")],[/^DOOR LOCKED$/,()=>Q("toasts.doorLocked")],[/^DOOR UNLOCKED$/,()=>Q("toasts.doorUnlocked")],[/^DOOR UNLOCKED BY TERMINAL$/,()=>Q("toasts.doorUnlockedByTerminal")],[/^GRID ALREADY DOWN$/,()=>Q("toasts.gridAlreadyDown")],[/^GRID CUT — (\d+) SECONDS\. ALARM ECHO SENT$/,i=>Q("toasts.gridCut",{count:Oi(i)})],[/^DECOY ALREADY ACTIVE$/,()=>Q("toasts.decoyActive")],[/^DECOY DEPLOYED — (\d+) SECONDS$/,i=>Q("toasts.decoyDeployed",{count:Oi(i)})],[/^HIDDEN IN LOCKER$/,()=>Q("toasts.hiddenInLocker")],[/^TERMINAL ALREADY COMPLETE$/,()=>Q("toasts.terminalDone")],[/^TERMINAL LOCKED OUT \((\d+)s\)$/,i=>Q("toasts.terminalLockedOut",{count:Oi(i)})],[/^ACCESS DENIED — (.+)$/,(i,t)=>Q("toasts.accessDenied",{list:vf(i[1],t)})],[/^NOTHING TO INTERACT WITH$/,()=>Q("toasts.nothingHere")],[/^PURGE RUNNING — LIGHTS OUT\. REACH THE LIFT$/,()=>Q("toasts.purgeRunning")],[/^INTRUSION DETECTED — TERMINAL LOCKED OUT$/,()=>Q("toasts.intrusionLockedOut")],[/^LOCKED — NEEDS (\w+) KEYCARD OR A HACK$/,i=>vc[i[1]]?Q(vc[i[1]]):Ri(i[0])],[/^LOCKED — HACK IT OR FIND ANOTHER WAY$/,()=>Q("toasts.lockedNoCard")],[/^LASER TRIPPED — ALARM$/,()=>Q("toasts.laserTripped")],[/^ENERGY CELL \+(\d+)$/,i=>Q("toasts.energyCell",{amount:Oi(i)})],[/^CHECKPOINT SAVED$/,()=>Q("toasts.checkpointSaved")],[/^CAMERA SPOTTED YOU$/,()=>Q("toasts.cameraSpotted")],[/^(.+) — COMPLETE$/,i=>Q("toasts.terminalComplete",{label:gl(i[1])})],[/^(.+) ACQUIRED$/,i=>Q("toasts.itemAcquired",{item:gc(i[1])})],[/^(.+) SECURED$/,i=>Q("toasts.itemSecured",{item:gc(i[1])})]];function xf(i,t,e){for(const[n,s]of _f){const r=n.exec(i);if(r)return s(r,t)}return e(i)}const yf={patrol:"#D3B9B7",suspicious:"#E96B74",alert:"#E30016",search:"#AB0B1A",camera:"#D3B9B7",cyan:"#E96B74",amber:"#E96B74",red:"#E30016",green:"#F1EDE7"},Mf={patrol:"#F1EDE7",suspicious:"#E96B74",alert:"#E30016",search:"#FFFFFF",camera:"#F1EDE7",cyan:"#EEB9B9",amber:"#E96B74",red:"#E30016",green:"#FFFFFF"};function xa(i,t){const e=document.createElement("canvas");e.width=e.height=8;const n=e.getContext("2d");return n?(n.strokeStyle="rgba(255,255,255,0.55)",n.fillStyle="rgba(255,255,255,0.55)",n.lineWidth=1.4,(t==="diag"||t==="cross")&&(n.beginPath(),n.moveTo(0,8),n.lineTo(8,0),n.stroke()),t==="cross"&&(n.beginPath(),n.moveTo(0,0),n.lineTo(8,8),n.stroke()),t==="dots"&&(n.beginPath(),n.arc(4,4,1.3,0,Math.PI*2),n.fill()),i.createPattern(e,"repeat")):null}class _c{constructor(t){H(this,"kind","2d");H(this,"canvas");H(this,"ctx");H(this,"cw",0);H(this,"ch",0);H(this,"dpr",1);H(this,"camX",0);H(this,"camY",0);H(this,"camInit",!1);H(this,"pat");H(this,"shake",0);H(this,"time",0);this.canvas=t;const e=t.getContext("2d");if(!e)throw new Error("Canvas 2D is not available");this.ctx=e,this.pat={diag:xa(e,"diag"),cross:xa(e,"cross"),dots:xa(e,"dots")},this.resize()}resize(){this.dpr=Math.min(window.devicePixelRatio||1,2),this.cw=Math.max(1,this.canvas.clientWidth),this.ch=Math.max(1,this.canvas.clientHeight),this.canvas.width=Math.round(this.cw*this.dpr),this.canvas.height=Math.round(this.ch*this.dpr)}resetCamera(){this.camInit=!1}dispose(){this.ctx.setTransform(1,0,0,1,0,0),this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}kick(){this.shake=.25}tileSize(){return Math.max(22,Math.min(54,Math.min(this.cw,this.ch)/12.5))}draw(t,e,n){const s=this.ctx;this.time+=n;const r=e.cb?Mf:yf,a=this.tileSize(),o=t.player.x,l=t.player.y;this.camInit||(this.camX=o,this.camY=l,this.camInit=!0);const c=1-Math.pow(.001,n);this.camX+=(o-this.camX)*c,this.camY+=(l-this.camY)*c;const h=t.map.w*a,u=t.map.h*a;let d=this.cw/2-this.camX*a,f=this.ch/2-this.camY*a;h<=this.cw&&(d=(this.cw-h)/2),u<=this.ch&&(f=(this.ch-u)/2);let v=0,g=0;if(this.shake>0&&(this.shake-=n,e.reduce||(v=(Math.random()-.5)*8,g=(Math.random()-.5)*8)),s.setTransform(this.dpr,0,0,this.dpr,0,0),s.fillStyle="#060304",s.fillRect(0,0,this.cw,this.ch),s.save(),s.translate(d+v,f+g),this.drawTiles(t,a,d,f,r,e),this.drawItems(t,a,r,e),e.cones){for(const m of t.cameras)this.drawCameraCone(t,m,a,r);for(const m of t.guards)this.drawGuardCone(t,m,a,r)}this.drawRings(t,a,r),this.drawDecoy(t,a,r),this.drawCameras(t,a,r,e),this.drawGuards(t,a,r,e),this.drawHackFocus(t,a,r),this.drawPlayer(t,a,r,e),s.restore(),this.drawLight(t,a,d,f,e)}drawTiles(t,e,n,s,r,a){const o=this.ctx,l=Math.max(0,Math.floor(-n/e)-1),c=Math.min(t.map.w-1,Math.ceil((this.cw-n)/e)+1),h=Math.max(0,Math.floor(-s/e)-1),u=Math.min(t.map.h-1,Math.ceil((this.ch-s)/e)+1),d=t.def.objectives.filter(g=>g.id!=="extract"&&!g.optional).every(g=>t.objectives[g.id]);for(let g=h;g<=u;g++)for(let m=l;m<=c;m++){const p=Se(t.map,m,g),M=m*e,_=g*e;if(p===Ne){o.fillStyle="#41191c",o.fillRect(M,_,e,e),o.strokeStyle="#6c4042",o.lineWidth=1;const w=(T,P)=>Se(t.map,m+T,g+P)!==Ne;o.beginPath(),w(0,-1)&&(o.moveTo(M,_+.5),o.lineTo(M+e,_+.5)),w(0,1)&&(o.moveTo(M,_+e-.5),o.lineTo(M+e,_+e-.5)),w(-1,0)&&(o.moveTo(M+.5,_),o.lineTo(M+.5,_+e)),w(1,0)&&(o.moveTo(M+e-.5,_),o.lineTo(M+e-.5,_+e)),o.stroke();continue}const y=p!==ri&&!t.blackout;if(o.fillStyle=y?"#0d0505":"#080404",o.fillRect(M,_,e,e),o.strokeStyle=y?"rgba(247, 245, 241,0.06)":"rgba(247, 245, 241,0.025)",o.strokeRect(M+.5,_+.5,e-1,e-1),p===ri){o.strokeStyle="rgba(205, 175, 173,0.12)",o.beginPath();for(let w=-e;w<e;w+=8)o.moveTo(M+w,_+e),o.lineTo(M+w+e,_);o.save(),o.beginPath(),o.rect(M,_,e,e),o.clip(),o.stroke(),o.restore()}p===wi?this.drawLocker(t,m,g,e,r):p===ra?this.drawTerminal(t,m,g,e,r,a):p===Mn?this.drawDoor(t,m,g,e,r):p===bi&&this.drawLaserTile(t,m,g,e,r,a)}const f=t.map.exit.x*e,v=t.map.exit.y*e;o.fillStyle=d?"rgba(224, 208, 204,0.22)":"rgba(213, 189, 187,0.10)",o.fillRect(f+2,v+2,e-4,e-4),o.strokeStyle=d?r.green:"#af7d7e",o.lineWidth=2,o.strokeRect(f+3,v+3,e-6,e-6),o.beginPath(),o.moveTo(f+e*.3,v+e*.45),o.lineTo(f+e*.5,v+e*.25),o.lineTo(f+e*.7,v+e*.45),o.moveTo(f+e*.3,v+e*.72),o.lineTo(f+e*.5,v+e*.52),o.lineTo(f+e*.7,v+e*.72),o.stroke();for(const g of t.checkpoints){const m=g.x*e,p=g.y*e,M=e*.22;o.beginPath(),o.moveTo(m,p-M),o.lineTo(m+M,p),o.lineTo(m,p+M),o.lineTo(m-M,p),o.closePath(),o.strokeStyle=g.hit?r.green:"#c6a4a3",o.fillStyle=g.hit?"rgba(224, 208, 204,0.35)":"rgba(198, 164, 163,0.08)",o.lineWidth=1.5,o.fill(),o.stroke()}}drawLocker(t,e,n,s,r){const a=this.ctx,o=e*s,l=n*s,c=t.player.hidden&&Math.floor(t.player.x)===e&&Math.floor(t.player.y)===n;a.fillStyle="#140607",a.fillRect(o+3,l+2,s-6,s-4),a.strokeStyle=c?r.cyan:"#af7e7f",a.lineWidth=c?2.5:1.5,a.strokeRect(o+3.5,l+2.5,s-7,s-5),a.strokeStyle="#7d5051",a.lineWidth=1;for(let h=0;h<3;h++)a.beginPath(),a.moveTo(o+s*.3,l+s*(.25+h*.1)),a.lineTo(o+s*.7,l+s*(.25+h*.1)),a.stroke();a.fillStyle=c?r.cyan:"#c5a2a2",a.fillRect(o+s*.62,l+s*.58,3,6)}drawTerminal(t,e,n,s,r,a){const o=this.ctx,l=e*s,c=n*s,h=t.terminals[t.map.ref[n*t.map.w+e]],u=h?.done,d=(h?.lockT??0)>0;o.fillStyle="#110506",o.fillRect(l+3,c+3,s-6,s-6),o.strokeStyle=u?r.green:d?r.red:r.cyan,o.lineWidth=2,o.strokeRect(l+3.5,c+3.5,s-7,s-7),o.fillStyle=u?"rgba(224, 208, 204,0.5)":d?"rgba(205, 4, 24,0.5)":`rgba(233,107,116,${a.reduce?.45:.3+.2*Math.sin(this.time*3)})`,o.fillRect(l+7,c+7,s-14,s*.38),o.fillStyle="#faf9f7",o.font=`700 ${Math.round(s*.3)}px "Zilla Slab", Georgia, serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(u?"OK":d?"X":h?.id??"",l+s/2,c+s*.72)}drawDoor(t,e,n,s,r){const a=this.ctx,o=e*s,l=n*s,c=t.doors[t.map.ref[n*t.map.w+e]];if(!c)return;const h=Se(t.map,e-1,n)===Ne&&Se(t.map,e+1,n)===Ne,u=c.locked?r.red:r.amber;if(a.strokeStyle=u,a.fillStyle=c.locked?"rgba(205, 4, 24,0.28)":"rgba(234, 124, 131,0.22)",a.lineWidth=2,c.open){h?(a.fillRect(o,l+s*.4,s*.18,s*.2),a.fillRect(o+s*.82,l+s*.4,s*.18,s*.2)):(a.fillRect(o+s*.4,l,s*.2,s*.18),a.fillRect(o+s*.4,l+s*.82,s*.2,s*.18));return}a.fillRect(o+1,l+1,s-2,s-2),a.strokeRect(o+2,l+2,s-4,s-4),a.beginPath(),h?(a.moveTo(o+s/2,l+2),a.lineTo(o+s/2,l+s-2)):(a.moveTo(o+2,l+s/2),a.lineTo(o+s-2,l+s/2)),a.stroke(),c.locked&&(a.fillStyle=u,a.fillRect(o+s*.38,l+s*.42,s*.24,s*.2),a.beginPath(),a.arc(o+s/2,l+s*.42,s*.1,Math.PI,0),a.stroke(),c.card&&(a.fillStyle=c.card==="red"?"#e30016":c.card==="blue"?"#e3d4d0":"#ec9fa2",a.fillRect(o+s*.7,l+s*.7,s*.2,s*.14)))}drawLaserTile(t,e,n,s,r,a){const o=this.ctx,l=e*s,c=n*s,h=t.lasers[t.map.ref[n*t.map.w+e]];if(!h)return;const u=(p,M)=>Se(t.map,e+p,n+M)===bi,d=u(-1,0)||u(1,0)||!(u(0,-1)||u(0,1)),f=l+s/2,v=c+s/2,g=a.reduce?1:.85+.15*Math.sin(this.time*38+e*3+n);o.save(),h.active?(o.strokeStyle=r.red,o.shadowColor=r.red,o.shadowBlur=10,o.lineWidth=3,o.globalAlpha=g):(o.strokeStyle="rgba(247, 245, 241,0.35)",o.lineWidth=1.5,o.setLineDash([3,6])),o.beginPath(),d?(o.moveTo(l,v),o.lineTo(l+s,v)):(o.moveTo(f,c),o.lineTo(f,c+s)),o.stroke(),o.restore(),(d?!u(-1,0)||!u(1,0):!u(0,-1)||!u(0,1))&&(o.fillStyle=h.active?r.red:"#966668",o.fillRect(d?u(-1,0)?l+s-4:l:f-3,d?v-3:u(0,-1)?c+s-4:c,d?4:6,d?6:4)),h.period&&h.active&&(o.fillStyle="rgba(247, 245, 241,0.5)",o.fillRect(f-2,v-2,4,4))}drawItems(t,e,n,s){const r=this.ctx;for(const a of t.items){if(a.taken)continue;const o=(a.x+.5)*e,l=(a.y+.5)*e,c=s.reduce?0:Math.sin(this.time*3+a.x)*2;if(r.save(),r.translate(o,l+c),a.kind==="energy")r.fillStyle="rgba(224, 208, 204,0.25)",r.strokeStyle=n.green,r.lineWidth=2,r.beginPath(),r.moveTo(0,-e*.26),r.lineTo(e*.2,0),r.lineTo(0,e*.26),r.lineTo(-e*.2,0),r.closePath(),r.fill(),r.stroke(),r.beginPath(),r.moveTo(-e*.05,-e*.1),r.lineTo(e*.05,-.02*e),r.lineTo(-e*.05,.04*e),r.lineTo(e*.05,e*.12),r.stroke();else if(a.kind==="card")r.fillStyle=a.card==="red"?"#e30016":a.card==="blue"?"#e3d4d0":"#ec9fa2",r.fillRect(-e*.24,-e*.16,e*.48,e*.32),r.fillStyle="rgba(3, 3, 3,0.5)",r.fillRect(-e*.18,-e*.04,e*.2,e*.05),r.strokeStyle="#ffffff",r.lineWidth=1.5,r.strokeRect(-e*.24,-e*.16,e*.48,e*.32);else{r.strokeStyle="#e9656f",r.fillStyle="rgba(233, 101, 111,0.25)",r.lineWidth=2,r.beginPath();for(let h=0;h<6;h++){const u=Math.PI/3*h;r.lineTo(Math.cos(u)*e*.27,Math.sin(u)*e*.27)}r.closePath(),r.fill(),r.stroke(),r.beginPath(),r.arc(0,0,e*.08,0,Math.PI*2),r.fillStyle="#e9656f",r.fill()}r.restore()}}conePoly(t,e,n,s,r,a){const o=[{x:e,y:n}],l=36;for(let c=0;c<=l;c++){const h=s-r/2+r*c/l,u=Math.cos(h),d=Math.sin(h);let f=0;for(;f<a&&!aa(t,Math.floor(e+u*f),Math.floor(n+d*f));f+=.12);o.push({x:e+u*Math.min(f,a),y:n+d*Math.min(f,a)})}return o}paintCone(t,e,n,s,r,a,o,l,c,h){const u=this.ctx;u.beginPath(),t.forEach((f,v)=>{v===0?u.moveTo(f.x*e,f.y*e):u.lineTo(f.x*e,f.y*e)}),u.closePath();const d=u.createRadialGradient(n*e,s*e,0,n*e,s*e,r*e);d.addColorStop(0,xn(a,h)),d.addColorStop(1,xn(a,h*.12)),u.fillStyle=d,u.fill(),o&&(u.save(),u.clip(),u.globalAlpha=.16,u.fillStyle=o,u.fillRect((n-r)*e,(s-r)*e,r*2*e,r*2*e),u.restore()),u.strokeStyle=xn(a,.9),u.lineWidth=c,u.setLineDash(l?[6,5]:[]),u.stroke(),u.setLineDash([])}drawGuardCone(t,e,n,s){const r=e.range*ai[t.difficulty].range,a=this.conePoly(t,e.x,e.y,e.dir,e.fov,r),o=e.state==="patrol"?s.patrol:e.state==="suspicious"?s.suspicious:e.state==="alert"?s.alert:s.search,l=e.state==="patrol"?null:e.state==="suspicious"?this.pat.diag:e.state==="alert"?this.pat.cross:this.pat.dots;this.paintCone(a,n,e.x,e.y,r,o,l,e.state==="suspicious",e.state==="alert"?3:1.5,e.state==="alert"?.34:.24);const c=this.ctx;c.strokeStyle=xn(o,.35),c.lineWidth=1,c.setLineDash([2,4]),c.beginPath(),c.arc(e.x*n,e.y*n,r*yt.SHADOW_RANGE*n,e.dir-e.fov/2,e.dir+e.fov/2),c.stroke(),c.setLineDash([])}drawCameraCone(t,e,n,s){if(e.loopT>0)return;const r=e.range*ai[t.difficulty].range,a=this.conePoly(t,e.x,e.y,e.dir,e.fov,r),o=e.trackT>0||e.sus>50?s.alert:s.camera;this.paintCone(a,n,e.x,e.y,r,o,this.pat.dots,!0,1.5,.18)}drawRings(t,e,n){const s=this.ctx;for(const r of t.rings){const a=r.age/r.ttl,o=r.r*e*(r.kind==="step"||r.kind==="sneak"?.4+.6*a:.3+.7*a);s.strokeStyle=r.kind==="alarm"?xn(n.red,.7*(1-a)):r.kind==="hack"?xn(n.cyan,.8*(1-a)):r.kind==="decoy"?xn(n.amber,.6*(1-a)):`rgba(211,185,183,${.22*(1-a)})`,s.lineWidth=r.kind==="step"||r.kind==="sneak"?1:2,s.beginPath(),s.arc(r.x*e,r.y*e,o,0,Math.PI*2),s.stroke()}}drawDecoy(t,e,n){if(!t.decoy)return;const s=this.ctx,r=t.decoy,a=r.x*e,o=r.y*e;s.fillStyle=xn(n.amber,.25),s.strokeStyle=n.amber,s.lineWidth=2,s.beginPath(),s.arc(a,o,e*.2,0,Math.PI*2),s.fill(),s.stroke(),s.beginPath(),s.arc(a,o,e*.34,-.7,.7),s.stroke(),s.beginPath(),s.arc(a,o,e*.34,Math.PI-.7,Math.PI+.7),s.stroke(),s.strokeStyle=xn(n.amber,.7),s.beginPath(),s.arc(a,o,e*.5,-Math.PI/2,-Math.PI/2+Math.PI*2*r.t/yt.DECOY_T),s.stroke()}drawCameras(t,e,n,s){const r=this.ctx;for(const a of t.cameras){const o=a.x*e,l=a.y*e;r.save(),r.translate(o,l),r.rotate(a.dir);const c=a.loopT>0;r.fillStyle="#150607",r.strokeStyle=c?"#857e7c":a.trackT>0?n.red:n.camera,r.lineWidth=2,r.beginPath(),r.moveTo(-e*.22,-e*.2),r.lineTo(e*.26,-e*.12),r.lineTo(e*.26,e*.12),r.lineTo(-e*.22,e*.2),r.closePath(),r.fill(),r.stroke();const h=s.reduce||Math.floor(this.time*3)%2===0;r.fillStyle=c?"#857e7c":h?n.red:"#7a141d",r.beginPath(),r.arc(e*.18,0,e*.06,0,Math.PI*2),r.fill(),r.restore(),c&&a.loopT<9e3?(r.fillStyle="#ebe2dd",r.font=ls(`700 ${Math.round(e*.28)}px "Zilla Slab", Georgia, serif`),r.textAlign="center",r.fillText(Q("world.loopTimer",{secs:jr(a.loopT)}),o,l-e*.4)):c?(r.fillStyle="#857e7c",r.font=ls(`700 ${Math.round(e*.26)}px "Zilla Slab", Georgia, serif`),r.textAlign="center",r.fillText(Q("world.offline"),o,l-e*.4)):a.sus>1&&this.susBar(o,l-e*.42,e,a.sus,n)}}susBar(t,e,n,s,r){const a=this.ctx,o=n*.9,l=Math.max(4,n*.1);a.fillStyle="rgba(3, 3, 3,0.65)",a.fillRect(t-o/2-1,e-1,o+2,l+2),a.fillStyle=s>=100?r.alert:s>=yt.SUS_THRESHOLD?r.suspicious:r.patrol,a.fillRect(t-o/2,e,o*Math.min(100,s)/100,l),a.fillStyle="#ffffff",a.fillRect(t-o/2+o*yt.SUS_THRESHOLD/100-.5,e-2,1.5,l+4)}drawGuards(t,e,n,s){const r=this.ctx;for(const a of t.guards){const o=a.x*e,l=a.y*e,c=a.state==="patrol"?n.patrol:a.state==="suspicious"?n.suspicious:a.state==="alert"?n.alert:n.search;r.save(),r.translate(o,l),r.rotate(a.dir),r.fillStyle="#140607",r.strokeStyle=c,r.lineWidth=2.5;const h=e*.3;Sf(r,-h,-h,h*2,h*2,h*.45),r.fill(),r.stroke(),r.fillStyle=c,r.fillRect(h*.25,-h*.55,h*.5,h*1.1),r.restore();const u=l-e*.62;if(r.lineWidth=2,r.strokeStyle=c,r.fillStyle=c,a.state==="suspicious")r.beginPath(),r.moveTo(o,u-e*.16),r.lineTo(o+e*.16,u+e*.12),r.lineTo(o-e*.16,u+e*.12),r.closePath(),r.stroke(),r.font=`800 ${Math.round(e*.26)}px "Zilla Slab", Georgia, serif`,r.textAlign="center",r.textBaseline="middle",r.fillText("?",o,u+e*.03);else if(a.state==="alert"){const d=s.reduce?1:1+.12*Math.sin(this.time*12);r.beginPath(),r.moveTo(o,u-e*.2*d),r.lineTo(o+e*.18*d,u),r.lineTo(o,u+e*.2*d),r.lineTo(o-e*.18*d,u),r.closePath(),r.fill(),r.fillStyle="#070404",r.font=`800 ${Math.round(e*.26)}px "Zilla Slab", Georgia, serif`,r.textAlign="center",r.textBaseline="middle",r.fillText("!",o,u+e*.02)}else if(a.state==="search"){r.beginPath(),r.arc(o,u,e*.15,0,Math.PI*2),r.stroke();for(let d=-1;d<=1;d++)r.beginPath(),r.arc(o+d*e*.07,u,1.4,0,Math.PI*2),r.fill()}a.sus>1&&a.state!=="alert"&&this.susBar(o,l-e*.44,e,a.sus,n)}}drawHackFocus(t,e,n){const s=t.player.focus;if(!s)return;const r=Ms(t).find(o=>o.kind===s.kind&&o.i===s.i);if(!r)return;const a=this.ctx;a.strokeStyle=n.cyan,a.lineWidth=2,a.setLineDash([5,4]),a.lineDashOffset=-this.time*12,a.beginPath(),a.arc(r.x*e,r.y*e,e*.55,0,Math.PI*2),a.stroke(),a.setLineDash([]),a.lineDashOffset=0,a.strokeStyle=xn(n.cyan,.35),a.lineWidth=1,a.beginPath(),a.moveTo(t.player.x*e,t.player.y*e),a.lineTo(r.x*e,r.y*e),a.stroke()}drawPlayer(t,e,n,s){const r=t.player;if(r.hidden)return;const a=this.ctx,o=r.x*e,l=r.y*e,c=oa(t,r.x,r.y);a.save(),a.translate(o,l),c&&(a.fillStyle="rgba(255,255,255,0.06)",a.beginPath(),a.arc(0,0,e*.5,0,Math.PI*2),a.fill()),a.rotate(r.dir);const h=e*(r.sneak?.22:.27);a.fillStyle="#0d0505",a.strokeStyle=n.green,a.lineWidth=2.5,r.sneak&&a.setLineDash([4,3]),a.beginPath();for(let u=0;u<6;u++){const d=Math.PI/3*u;a.lineTo(Math.cos(d)*h,Math.sin(d)*h)}a.closePath(),a.fill(),a.stroke(),a.setLineDash([]),a.fillStyle=n.green,a.beginPath(),a.moveTo(h*1.35,0),a.lineTo(h*.55,-h*.35),a.lineTo(h*.55,h*.35),a.closePath(),a.fill(),a.restore()}drawLight(t,e,n,s,r){const a=this.ctx;a.setTransform(this.dpr,0,0,this.dpr,0,0);const o=n+t.player.x*e,l=s+t.player.y*e,c=Math.max(this.cw,this.ch);if(t.blackout){const h=a.createRadialGradient(o,l,e*.8,o,l,e*5.5);h.addColorStop(0,"rgba(5, 3, 3,0)"),h.addColorStop(1,"rgba(5, 3, 3,0.9)"),a.fillStyle=h,a.fillRect(0,0,this.cw,this.ch)}else{const h=a.createRadialGradient(this.cw/2,this.ch/2,c*.25,this.cw/2,this.ch/2,c*.75);h.addColorStop(0,"rgba(5, 3, 3,0)"),h.addColorStop(1,"rgba(5, 3, 3,0.65)"),a.fillStyle=h,a.fillRect(0,0,this.cw,this.ch)}}}function xn(i,t){const e=i.replace("#",""),n=parseInt(e.slice(0,2),16),s=parseInt(e.slice(2,4),16),r=parseInt(e.slice(4,6),16);return`rgba(${n},${s},${r},${t})`}function Sf(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vl="170",Ef=0,xc=1,bf=2,_l=1,Qh=2,Fn=3,oi=0,ze=1,qe=2,zn=0,Si=1,Tn=2,yc=3,Mc=4,Tf=5,_i=100,Af=101,wf=102,Rf=103,Cf=104,Pf=200,Lf=201,Df=202,If=203,go=204,vo=205,Uf=206,Nf=207,Of=208,Ff=209,kf=210,Bf=211,zf=212,Hf=213,Gf=214,_o=0,xo=1,yo=2,fs=3,Mo=4,So=5,Eo=6,bo=7,tu=0,Vf=1,Wf=2,ii=0,eu=1,nu=2,iu=3,xl=4,Xf=5,su=6,ru=7,au=300,ps=301,ms=302,To=303,Ao=304,ha=306,Zr=1e3,ti=1001,wo=1002,He=1003,qf=1004,rr=1005,an=1006,ya=1007,yi=1008,gn=1009,ou=1010,lu=1011,js=1012,yl=1013,Ti=1014,An=1015,wn=1016,Ml=1017,Sl=1018,gs=1020,cu=35902,hu=1021,uu=1022,Ze=1023,du=1024,fu=1025,cs=1026,vs=1027,El=1028,bl=1029,pu=1030,Tl=1031,Al=1033,Vr=33776,Wr=33777,Xr=33778,qr=33779,Ro=35840,Co=35841,Po=35842,Lo=35843,Do=36196,Io=37492,Uo=37496,No=37808,Oo=37809,Fo=37810,ko=37811,Bo=37812,zo=37813,Ho=37814,Go=37815,Vo=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,$o=37821,Yr=36492,Ko=36494,jo=36495,mu=36283,Zo=36284,Jo=36285,Qo=36286,Yf=3200,$f=3201,gu=0,Kf=1,kn="",Ce="srgb",Ss="srgb-linear",ua="linear",ie="srgb",Fi=7680,Sc=519,jf=512,Zf=513,Jf=514,vu=515,Qf=516,tp=517,ep=518,np=519,tl=35044,Ec=35048,bc="300 es",Bn=2e3,Jr=2001;class Es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ma=Math.PI/180,Qr=180/Math.PI;function si(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function ip(i,t){return(i%t+t)%t}function Sa(i,t,e){return(1-e)*i+e*t}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,s,r,a,o,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],g=s[0],m=s[3],p=s[6],M=s[1],_=s[4],y=s[7],w=s[2],T=s[5],P=s[8];return r[0]=a*g+o*M+l*w,r[3]=a*m+o*_+l*T,r[6]=a*p+o*y+l*P,r[1]=c*g+h*M+u*w,r[4]=c*m+h*_+u*T,r[7]=c*p+h*y+u*P,r[2]=d*g+f*M+v*w,r[5]=d*m+f*_+v*T,r[8]=d*p+f*y+v*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,v=e*u+n*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new kt;function _u(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){const i=ta("canvas");return i.style.display="block",i}const Tc={};function Hs(i){i in Tc||(Tc[i]=!0,console.warn(i))}function rp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ap(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function op(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?ua:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ac=[.64,.33,.3,.6,.15,.06],wc=[.2126,.7152,.0722],Rc=[.3127,.329],Cc=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Ss]:{primaries:Ac,whitePoint:Rc,transfer:ua,toXYZ:Cc,fromXYZ:Pc,luminanceCoefficients:wc,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Ac,whitePoint:Rc,transfer:ie,toXYZ:Cc,fromXYZ:Pc,luminanceCoefficients:wc,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let ki;class lp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ki===void 0&&(ki=ta("canvas")),ki.width=t.width,ki.height=t.height;const n=ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ta("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cp=0;class xu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ba(s[a].image)):r.push(ba(s[a]))}else r=ba(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hp=0;class Fe extends Es{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=ti,s=ti,r=an,a=yi,o=Ze,l=gn,c=Fe.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=si(),this.name="",this.source=new xu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zr:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zr:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=au;Fe.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(f+1)/2,w=(p+1)/2,T=(h+d)/4,P=(u+g)/4,C=(v+m)/4;return _>y&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=P/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=P/r,s=C/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(u-g)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class up extends Es{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new xu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends up{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yu extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class En{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==v){let m=1-o;const p=l*d+c*f+h*v+u*g,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const w=Math.sqrt(_),T=Math.atan2(w,p*M);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}const y=o*M;if(l=l*m+d*y,c=c*m+f*y,h=h*m+v*y,u=u*m+g*y,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-o*f,t[e+2]=c*v+h*f+o*d-l*u,t[e+3]=h*v-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new L,Lc=new En;class Ci{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),or.subVectors(this.max,Cs),Bi.subVectors(t.a,Cs),zi.subVectors(t.b,Cs),Hi.subVectors(t.c,Cs),qn.subVectors(zi,Bi),Yn.subVectors(Hi,zi),ci.subVectors(Bi,Hi);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-ci.z,ci.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,ci.z,0,-ci.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-ci.y,ci.x,0];return!Aa(e,Bi,zi,Hi,or)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,Bi,zi,Hi,or))?!1:(lr.crossVectors(qn,Yn),e=[lr.x,lr.y,lr.z],Aa(e,Bi,zi,Hi,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Dn=[new L,new L,new L,new L,new L,new L,new L,new L],un=new L,ar=new Ci,Bi=new L,zi=new L,Hi=new L,qn=new L,Yn=new L,ci=new L,Cs=new L,or=new L,lr=new L,hi=new L;function Aa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);const o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const fp=new Ci,Ps=new L,wa=new L;class Pi{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(wa)),this.expandByPoint(Ps.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new L,Ra=new L,cr=new L,$n=new L,Ca=new L,hr=new L,Pa=new L;class Mu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ra.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(Ra);const r=t.distanceTo(e)*.5,a=-this.direction.dot(cr),o=$n.dot(this.direction),l=-$n.dot(cr),c=$n.lengthSq(),h=Math.abs(1-a*a);let u,d,f,v;if(h>0)if(u=a*l-o,d=a*o-l,v=r*h,u>=0)if(d>=-v)if(d<=v){const g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ra).addScaledVector(cr,d),f}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){Ca.subVectors(e,t),hr.subVectors(n,t),Pa.crossVectors(Ca,hr);let a=this.direction.dot(Pa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$n.subVectors(this.origin,t);const l=o*this.direction.dot(hr.crossVectors($n,hr));if(l<0)return null;const c=o*this.direction.dot(Ca.cross($n));if(c<0||l+c>a)return null;const h=-o*$n.dot(Pa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,v,g,m){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,v,g,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,v=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d+g*o,e[4]=v*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-v,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,v=o*h,g=o*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=v*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-g*u}else if(t.order==="XZY"){const d=a*l,f=a*c,v=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,n){const s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Kn.crossVectors(n,$e),Kn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Kn.crossVectors(n,$e)),Kn.normalize(),ur.crossVectors($e,Kn),s[0]=Kn.x,s[4]=ur.x,s[8]=$e.x,s[1]=Kn.y,s[5]=ur.y,s[9]=$e.y,s[2]=Kn.z,s[6]=ur.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],g=n[6],m=n[10],p=n[14],M=n[3],_=n[7],y=n[11],w=n[15],T=s[0],P=s[4],C=s[8],S=s[12],x=s[1],R=s[5],k=s[9],D=s[13],F=s[2],X=s[6],z=s[10],K=s[14],W=s[3],tt=s[7],it=s[11],gt=s[15];return r[0]=a*T+o*x+l*F+c*W,r[4]=a*P+o*R+l*X+c*tt,r[8]=a*C+o*k+l*z+c*it,r[12]=a*S+o*D+l*K+c*gt,r[1]=h*T+u*x+d*F+f*W,r[5]=h*P+u*R+d*X+f*tt,r[9]=h*C+u*k+d*z+f*it,r[13]=h*S+u*D+d*K+f*gt,r[2]=v*T+g*x+m*F+p*W,r[6]=v*P+g*R+m*X+p*tt,r[10]=v*C+g*k+m*z+p*it,r[14]=v*S+g*D+m*K+p*gt,r[3]=M*T+_*x+y*F+w*W,r[7]=M*P+_*R+y*X+w*tt,r[11]=M*C+_*k+y*z+w*it,r[15]=M*S+_*D+y*K+w*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+g*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],g=t[13],m=t[14],p=t[15],M=u*m*c-g*d*c+g*l*f-o*m*f-u*l*p+o*d*p,_=v*d*c-h*m*c-v*l*f+a*m*f+h*l*p-a*d*p,y=h*g*c-v*u*c+v*o*f-a*g*f-h*o*p+a*u*p,w=v*u*l-h*g*l-v*o*d+a*g*d+h*o*m-a*u*m,T=e*M+n*_+s*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=M*P,t[1]=(g*d*r-u*m*r-g*s*f+n*m*f+u*s*p-n*d*p)*P,t[2]=(o*m*r-g*l*r+g*s*c-n*m*c-o*s*p+n*l*p)*P,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*P,t[4]=_*P,t[5]=(h*m*r-v*d*r+v*s*f-e*m*f-h*s*p+e*d*p)*P,t[6]=(v*l*r-a*m*r-v*s*c+e*m*c+a*s*p-e*l*p)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*P,t[8]=y*P,t[9]=(v*u*r-h*g*r-v*n*f+e*g*f+h*n*p-e*u*p)*P,t[10]=(a*g*r-v*o*r+v*n*c-e*g*c-a*n*p+e*o*p)*P,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*P,t[12]=w*P,t[13]=(h*g*s-v*u*s+v*n*d-e*g*d-h*n*m+e*u*m)*P,t[14]=(v*o*s-a*g*s-v*n*l+e*g*l+a*n*m-e*o*m)*P,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,v=r*u,g=a*h,m=a*u,p=o*u,M=l*c,_=l*h,y=l*u,w=n.x,T=n.y,P=n.z;return s[0]=(1-(g+p))*w,s[1]=(f+y)*w,s[2]=(v-_)*w,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(d+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(v+_)*P,s[9]=(m-M)*P,s[10]=(1-(d+g))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Gi.set(s[0],s[1],s[2]).length();const a=Gi.set(s[4],s[5],s[6]).length(),o=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);const c=1/r,h=1/a,u=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Bn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,v;if(o===Bn)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Jr)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h;let v,g;if(o===Bn)v=(a+r)*u,g=-2*u;else if(o===Jr)v=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new L,dn=new Gt,pp=new L(0,0,0),mp=new L(1,1,1),Kn=new L,ur=new L,$e=new L,Dc=new Gt,Ic=new En;class Rn{constructor(t=0,e=0,n=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Su{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gp=0;const Uc=new L,Vi=new En,Un=new Gt,dr=new L,Ls=new L,vp=new L,_p=new En,Nc=new L(1,0,0),Oc=new L(0,1,0),Fc=new L(0,0,1),kc={type:"added"},xp={type:"removed"},Wi={type:"childadded",child:null},La={type:"childremoved",child:null};class Me extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new L,e=new Rn,n=new En,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new kt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Nc,t)}rotateY(t){return this.rotateOnAxis(Oc,t)}rotateZ(t){return this.rotateOnAxis(Fc,t)}translateOnAxis(t,e){return Uc.copy(t).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nc,t)}translateY(t){return this.translateOnAxis(Oc,t)}translateZ(t){return this.translateOnAxis(Fc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Ls,dr,this.up):Un.lookAt(dr,Ls,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Un),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),La.child=t,this.dispatchEvent(La),La.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new L(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new L,Nn=new L,Da=new L,On=new L,Xi=new L,qi=new L,Bc=new L,Ia=new L,Ua=new L,Na=new L,Oa=new ae,Fa=new ae,ka=new ae;class sn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),Nn.subVectors(n,e),Da.subVectors(t,e);const a=fn.dot(fn),o=fn.dot(Nn),l=fn.dot(Da),c=Nn.dot(Nn),h=Nn.dot(Da),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,v=(a*h-o*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Oa.setScalar(0),Fa.setScalar(0),ka.setScalar(0),Oa.fromBufferAttribute(t,e),Fa.fromBufferAttribute(t,n),ka.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Oa,r.x),a.addScaledVector(Fa,r.y),a.addScaledVector(ka,r.z),a}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),Nn.subVectors(t,e),fn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),fn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Xi.subVectors(s,n),qi.subVectors(r,n),Ia.subVectors(t,n);const l=Xi.dot(Ia),c=qi.dot(Ia);if(l<=0&&c<=0)return e.copy(n);Ua.subVectors(t,s);const h=Xi.dot(Ua),u=qi.dot(Ua);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Xi,a);Na.subVectors(t,r);const f=Xi.dot(Na),v=qi.dot(Na);if(v>=0&&f<=v)return e.copy(r);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(qi,o);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return Bc.subVectors(r,s),o=(u-h)/(u-h+(f-v)),e.copy(s).addScaledVector(Bc,o);const p=1/(m+g+d);return a=g*p,o=d*p,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=ip(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ba(a,r,t+1/3),this.g=Ba(a,r,t),this.b=Ba(a,r,t-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=Eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return Yt.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Pe(Ue.r*255,0,255))*65536+Math.round(Pe(Ue.g*255,0,255))*256+Math.round(Pe(Ue.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Ce){Yt.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,s=Ue.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(fr);const n=Sa(jn.h,fr.h,e),s=Sa(jn.s,fr.s,e),r=Sa(jn.l,fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Mt;Mt.NAMES=Eu;let yp=0;class Li extends Es{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=si(),this.name="",this.blending=Si,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=vo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==vo&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ei extends Li{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new L,pr=new at;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tl,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tl&&(t.usage=this.usage),t}}class bu extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tu extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Mp=0;const tn=new Gt,za=new Me,Yi=new L,Ke=new Ci,Ds=new Ci,Ae=new L;class Le extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_u(t)?Tu:bu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ke.min,Ds.min),Ke.expandByPoint(Ae),Ae.addVectors(Ke.max,Ds.max),Ke.expandByPoint(Ae)):(Ke.expandByPoint(Ds.min),Ke.expandByPoint(Ds.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(t,c),Ae.add(Yi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;const c=new L,h=new L,u=new L,d=new at,f=new at,v=new at,g=new L,m=new L;function p(C,S,x){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),v.fromBufferAttribute(r,x),h.sub(c),u.sub(c),f.sub(d),v.sub(d);const R=1/(f.x*v.y-v.x*f.y);isFinite(R)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(R),o[C].add(g),o[S].add(g),o[x].add(g),l[C].add(m),l[S].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const x=M[C],R=x.start,k=x.count;for(let D=R,F=R+k;D<F;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const _=new L,y=new L,w=new L,T=new L;function P(C){w.fromBufferAttribute(s,C),T.copy(w);const S=o[C];_.copy(S),_.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(T,S);const R=y.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,R)}for(let C=0,S=M.length;C<S;++C){const x=M[C],R=x.start,k=x.count;for(let D=R,F=R+k;D<F;D+=3)P(t.getX(D+0)),P(t.getX(D+1)),P(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new Oe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zc=new Gt,ui=new Mu,mr=new Pi,Hc=new L,gr=new L,vr=new L,_r=new L,Ha=new L,xr=new L,Gc=new L,yr=new L;class pt extends Me{constructor(t=new Le,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ha.fromBufferAttribute(u,t),a?xr.addScaledVector(Ha,h):xr.addScaledVector(Ha.sub(e),h))}e.add(xr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(mr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(mr,Hc)===null||ui.origin.distanceToSquared(Hc)>(t.far-t.near)**2))&&(zc.copy(r).invert(),ui.copy(t.ray).applyMatrix4(zc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=a[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=_;y<w;y+=3){const T=o.getX(y),P=o.getX(y+1),C=o.getX(y+2);s=Mr(this,p,t,n,c,h,u,T,P,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const M=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=Mr(this,a,t,n,c,h,u,M,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=a[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=_;y<w;y+=3){const T=y,P=y+1,C=y+2;s=Mr(this,p,t,n,c,h,u,T,P,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const M=m,_=m+1,y=m+2;s=Mr(this,a,t,n,c,h,u,M,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Sp(i,t,e,n,s,r,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===oi,o),l===null)return null;yr.copy(o),yr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(yr);return c<e.near||c>e.far?null:{distance:c,point:yr.clone(),object:i}}function Mr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,gr),i.getVertexPosition(l,vr),i.getVertexPosition(c,_r);const h=Sp(i,t,e,n,gr,vr,_r,Gc);if(h){const u=new L;sn.getBarycoord(Gc,gr,vr,_r,u),s&&(h.uv=sn.getInterpolatedAttribute(s,o,l,c,u,new at)),r&&(h.uv1=sn.getInterpolatedAttribute(r,o,l,c,u,new at)),a&&(h.normal=sn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};sn.getNormal(gr,vr,_r,d.normal),h.face=d,h.barycoord=u}return h}class Dt extends Le{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function v(g,m,p,M,_,y,w,T,P,C,S){const x=y/P,R=w/C,k=y/2,D=w/2,F=T/2,X=P+1,z=C+1;let K=0,W=0;const tt=new L;for(let it=0;it<z;it++){const gt=it*R-D;for(let Pt=0;Pt<X;Pt++){const jt=Pt*x-k;tt[g]=jt*M,tt[m]=gt*_,tt[p]=F,c.push(tt.x,tt.y,tt.z),tt[g]=0,tt[m]=0,tt[p]=T>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Pt/P),u.push(1-it/C),K+=1}}for(let it=0;it<C;it++)for(let gt=0;gt<P;gt++){const Pt=d+gt+X*it,jt=d+gt+X*(it+1),Y=d+(gt+1)+X*(it+1),et=d+(gt+1)+X*it;l.push(Pt,jt,et),l.push(jt,Y,et),W+=6}o.addGroup(f,W,S),f+=W,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _s(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=_s(i[e]);for(const s in n)t[s]=n[s]}return t}function Ep(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Au(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const Zs={clone:_s,merge:Be};var bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class me extends Li{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wu extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new L,Vc=new at,Wc=new at;class We extends wu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Wc),e.subVectors(Wc,Vc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $i=-90,Ki=1;class Ap extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new We($i,Ki,t,e);s.layers=this.layers,this.add(s);const r=new We($i,Ki,t,e);r.layers=this.layers,this.add(r);const a=new We($i,Ki,t,e);a.layers=this.layers,this.add(a);const o=new We($i,Ki,t,e);o.layers=this.layers,this.add(o);const l=new We($i,Ki,t,e);l.layers=this.layers,this.add(l);const c=new We($i,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Ru extends Fe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wp extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ru(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dt(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:zn});r.uniforms.tEquirect.value=e;const a=new pt(s,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=an),new Ap(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ga=new L,Rp=new L,Cp=new kt;class gi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ga.subVectors(n,e).cross(Rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ga),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(Ga).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new Pi,Sr=new L;class wl{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],v=s[9],g=s[10],m=s[11],p=s[12],M=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+a,d+h,m+v,y+M).normalize(),n[3].setComponents(l-a,d-h,m-v,y-M).normalize(),n[4].setComponents(l-o,d-u,m-g,y-_).normalize(),e===Bn)n[5].setComponents(l+o,d+u,m+g,y+_).normalize();else if(e===Jr)n[5].setComponents(o,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Sr.x=s.normal.x>0?t.max.x:t.min.x,Sr.y=s.normal.y>0?t.max.y:t.min.y,Sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Cu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pp(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],g=u[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const g=u[f];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ve extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],v=[],g=[],m=[];for(let p=0;p<h;p++){const M=p*d-a;for(let _=0;_<c;_++){const y=_*u-r;v.push(y,-M,0),g.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const _=M+c*p,y=M+c*(p+1),w=M+1+c*(p+1),T=M+1+c*p;f.push(_,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(g,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.width,t.height,t.widthSegments,t.heightSegments)}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nm=`vec3 transformedNormal = objectNormal;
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
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,bm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Cm=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m0=`float getShadowMask() {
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
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,Q0=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Ip,alphamap_pars_fragment:Up,alphatest_fragment:Np,alphatest_pars_fragment:Op,aomap_fragment:Fp,aomap_pars_fragment:kp,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:Hp,beginnormal_vertex:Gp,bsdfs:Vp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Kp,color_fragment:jp,color_pars_fragment:Zp,color_pars_vertex:Jp,color_vertex:Qp,common:tm,cube_uv_reflection_fragment:em,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:am,colorspace_fragment:om,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:dm,envmap_physical_pars_fragment:Em,envmap_vertex:fm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:vm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:xm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Mm,lights_pars_begin:Sm,lights_toon_fragment:bm,lights_toon_pars_fragment:Tm,lights_phong_fragment:Am,lights_phong_pars_fragment:wm,lights_physical_fragment:Rm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Dm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Om,map_fragment:Fm,map_pars_fragment:km,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Vm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:jm,normal_pars_vertex:Zm,normal_vertex:Jm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:a0,project_vertex:o0,dithering_fragment:l0,dithering_pars_fragment:c0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:f0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:v0,skinning_vertex:_0,skinnormal_vertex:x0,specularmap_fragment:y0,specularmap_pars_fragment:M0,tonemapping_fragment:S0,tonemapping_pars_fragment:E0,transmission_fragment:b0,transmission_pars_fragment:T0,uv_pars_fragment:A0,uv_pars_vertex:w0,uv_vertex:R0,worldpos_vertex:C0,background_vert:P0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:I0,cube_vert:U0,cube_frag:N0,depth_vert:O0,depth_frag:F0,distanceRGBA_vert:k0,distanceRGBA_frag:B0,equirect_vert:z0,equirect_frag:H0,linedashed_vert:G0,linedashed_frag:V0,meshbasic_vert:W0,meshbasic_frag:X0,meshlambert_vert:q0,meshlambert_frag:Y0,meshmatcap_vert:$0,meshmatcap_frag:K0,meshnormal_vert:j0,meshnormal_frag:Z0,meshphong_vert:J0,meshphong_frag:Q0,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:ag,shadow_frag:og,sprite_vert:lg,sprite_frag:cg},ot={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},yn={basic:{uniforms:Be([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Be([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Mt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Be([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Be([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Be([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Mt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Be([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Be([ot.points,ot.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Be([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Be([ot.common,ot.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Be([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Be([ot.sprite,ot.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Be([ot.common,ot.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Be([ot.lights,ot.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};yn.physical={uniforms:Be([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Er={r:0,b:0,g:0},fi=new Rn,hg=new Gt;function ug(i,t,e,n,s,r,a){const o=new Mt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function v(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function g(M){let _=!1;const y=v(M);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){const y=v(_);y&&(y.isCubeTexture||y.mapping===ha)?(h===void 0&&(h=new pt(new Dt(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:_s(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fi.copy(_.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(fi)),h.material.toneMapped=Yt.getTransfer(y.colorSpace)!==ie,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new pt(new Ve(2,2),new me({name:"BackgroundMaterial",uniforms:_s(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(y.colorSpace)!==ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Er,Au(i)),n.buffers.color.setClear(Er.r,Er.g,Er.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:g,addToRenderList:m}}function dg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(x,R,k,D,F){let X=!1;const z=u(D,k,R);r!==z&&(r=z,c(r.object)),X=f(x,D,k,F),X&&v(x,D,k,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(x,R,k,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,R,k){const D=k.wireframe===!0;let F=n[x.id];F===void 0&&(F={},n[x.id]=F);let X=F[R.id];X===void 0&&(X={},F[R.id]=X);let z=X[D];return z===void 0&&(z=d(l()),X[D]=z),z}function d(x){const R=[],k=[],D=[];for(let F=0;F<e;F++)R[F]=0,k[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:D,object:x,attributes:{},index:null}}function f(x,R,k,D){const F=r.attributes,X=R.attributes;let z=0;const K=k.getAttributes();for(const W in K)if(K[W].location>=0){const it=F[W];let gt=X[W];if(gt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(gt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(gt=x.instanceColor)),it===void 0||it.attribute!==gt||gt&&it.data!==gt.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function v(x,R,k,D){const F={},X=R.attributes;let z=0;const K=k.getAttributes();for(const W in K)if(K[W].location>=0){let it=X[W];it===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(it=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(it=x.instanceColor));const gt={};gt.attribute=it,it&&it.data&&(gt.data=it.data),F[W]=gt,z++}r.attributes=F,r.attributesNum=z,r.index=D}function g(){const x=r.newAttributes;for(let R=0,k=x.length;R<k;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){const k=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;k[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),F[x]!==R&&(i.vertexAttribDivisor(x,R),F[x]=R)}function M(){const x=r.newAttributes,R=r.enabledAttributes;for(let k=0,D=R.length;k<D;k++)R[k]!==x[k]&&(i.disableVertexAttribArray(k),R[k]=0)}function _(x,R,k,D,F,X,z){z===!0?i.vertexAttribIPointer(x,R,k,F,X):i.vertexAttribPointer(x,R,k,D,F,X)}function y(x,R,k,D){g();const F=D.attributes,X=k.getAttributes(),z=R.defaultAttributeValues;for(const K in X){const W=X[K];if(W.location>=0){let tt=F[K];if(tt===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(tt=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(tt=x.instanceColor)),tt!==void 0){const it=tt.normalized,gt=tt.itemSize,Pt=t.get(tt);if(Pt===void 0)continue;const jt=Pt.buffer,Y=Pt.type,et=Pt.bytesPerElement,xt=Y===i.INT||Y===i.UNSIGNED_INT||tt.gpuType===yl;if(tt.isInterleavedBufferAttribute){const ct=tt.data,Lt=ct.stride,Nt=tt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ht=0;Ht<W.locationSize;Ht++)p(W.location+Ht,ct.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ht=0;Ht<W.locationSize;Ht++)m(W.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Ht=0;Ht<W.locationSize;Ht++)_(W.location+Ht,gt/W.locationSize,Y,it,Lt*et,(Nt+gt/W.locationSize*Ht)*et,xt)}else{if(tt.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct,tt.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ct=0;ct<W.locationSize;ct++)m(W.location+ct);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let ct=0;ct<W.locationSize;ct++)_(W.location+ct,gt/W.locationSize,Y,it,gt*et,gt/W.locationSize*ct*et,xt)}}else if(z!==void 0){const it=z[K];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(W.location,it);break;case 3:i.vertexAttrib3fv(W.location,it);break;case 4:i.vertexAttrib4fv(W.location,it);break;default:i.vertexAttrib1fv(W.location,it)}}}}M()}function w(){C();for(const x in n){const R=n[x];for(const k in R){const D=R[k];for(const F in D)h(D[F].object),delete D[F];delete R[k]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const k in R){const D=R[k];for(const F in D)h(D[F].object),delete D[F];delete R[k]}delete n[x.id]}function P(x){for(const R in n){const k=n[R];if(k[x.id]===void 0)continue;const D=k[x.id];for(const F in D)h(D[F].object),delete D[F];delete k[x.id]}}function C(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function fg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)a(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Ze&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const C=P===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==gn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==An&&!C)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function mg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new gi,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,_=M*4;let y=p.clippingState||null;l.value=y,y=h(v,d,_,f);for(let w=0;w!==_;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,v){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==g;++_,y+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function gg(i){let t=new WeakMap;function e(a,o){return o===To?a.mapping=ps:o===Ao&&(a.mapping=ms),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===To||o===Ao)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new wp(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Pu extends wu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const as=4,Xc=[.125,.215,.35,.446,.526,.582],xi=20,Va=new Pu,qc=new Mt;let Wa=null,Xa=0,qa=0,Ya=!1;const vi=(1+Math.sqrt(5))/2,ji=1/vi,Yc=[new L(-vi,ji,0),new L(vi,ji,0),new L(-ji,0,vi),new L(ji,0,vi),new L(0,vi,-ji),new L(0,vi,ji),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class el{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wa,Xa,qa),this._renderer.xr.enabled=Ya,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:wn,format:Ze,colorSpace:Ss,depthBuffer:!1},s=$c(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$c(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=_g(r,t,e)}return s}_compileMaterial(t){const e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,n,s){const o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(qc),h.toneMapping=ii,h.autoClear=!1;const f=new Ei({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),v=new pt(new Dt,f);let g=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,g=!0):(f.color.copy(qc),g=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const _=this._cubeSize;br(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ps||t.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;br(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Va)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yc[(s-r-1)%Yc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new pt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xi-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const p=[];let M=0;for(let P=0;P<xi;++P){const C=P/g,S=Math.exp(-C*C/2);p.push(S),P===0?M+=S:P<m&&(M+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=v,d.mipInt.value=_-n;const y=this._sizeLods[s],w=3*y*(s>_-as?s-_+as:0),T=4*(this._cubeSize-y);br(e,w,T,3*y,2*y),l.setRenderTarget(e),l.render(u,Va)}}function vg(i){const t=[],e=[],n=[];let s=i;const r=i-as+1+Xc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-as?l=Xc[a-i+as-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,g=3,m=2,p=1,M=new Float32Array(g*v*f),_=new Float32Array(m*v*f),y=new Float32Array(p*v*f);for(let T=0;T<f;T++){const P=T%3*2/3-1,C=T>2?0:-1,S=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];M.set(S,g*v*T),_.set(d,m*v*T);const x=[T,T,T,T,T,T];y.set(x,p*v*T)}const w=new Le;w.setAttribute("position",new Oe(M,g)),w.setAttribute("uv",new Oe(_,m)),w.setAttribute("faceIndex",new Oe(y,p)),t.push(w),s>as&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $c(i,t,e){const n=new on(i,t,e);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _g(i,t,e){const n=new Float32Array(xi),s=new L(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Kc(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function jc(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function xg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===To||l===Ao,h=l===ps||l===ms;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new el(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new el(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function yg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mg(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const g=d.morphAttributes[v];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const v in d)t.update(d[v],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const v in f){const g=f[v];for(let m=0,p=g.length;m<p;m++)t.update(g[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,v=u.attributes.position;let g=0;if(f!==null){const M=f.array;g=f.version;for(let _=0,y=M.length;_<y;_+=3){const w=M[_+0],T=M[_+1],P=M[_+2];d.push(w,T,T,P,P,w)}}else if(v!==void 0){const M=v.array;g=v.version;for(let _=0,y=M.length/3-1;_<y;_+=3){const w=_+0,T=_+1,P=_+2;d.push(w,T,T,P,P,w)}}else return;const m=new(_u(d)?Tu:bu)(d,1);m.version=g;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Sg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,v){v!==0&&(i.drawElementsInstanced(n,f,r,d*a,v),e.update(f,n,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,n,1)}function u(d,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,v);let p=0;for(let M=0;M<v;M++)p+=f[M]*g[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Eg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bg(i,t,e){const n=new WeakMap,s=new ae;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;f===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let y=o.attributes.position.count*_,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*w*4*u),P=new yu(T,y,w,u);P.type=An,P.needsUpdate=!0;const C=_*4;for(let x=0;x<u;x++){const R=m[x],k=p[x],D=M[x],F=y*w*4*x;for(let X=0;X<R.count;X++){const z=X*C;f===!0&&(s.fromBufferAttribute(R,X),T[F+z+0]=s.x,T[F+z+1]=s.y,T[F+z+2]=s.z,T[F+z+3]=0),v===!0&&(s.fromBufferAttribute(k,X),T[F+z+4]=s.x,T[F+z+5]=s.y,T[F+z+6]=s.z,T[F+z+7]=0),g===!0&&(s.fromBufferAttribute(D,X),T[F+z+8]=s.x,T[F+z+9]=s.y,T[F+z+10]=s.z,T[F+z+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new at(y,w)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Lu extends Fe{constructor(t,e,n,s,r,a,o,l,c,h=cs){if(h!==cs&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Ti),n===void 0&&h===vs&&(n=gs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Du=new Fe,Zc=new Lu(1,1),Iu=new yu,Uu=new dp,Nu=new Ru,Jc=[],Qc=[],th=new Float32Array(16),eh=new Float32Array(9),nh=new Float32Array(4);function bs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Jc[s];if(r===void 0&&(r=new Float32Array(s),Jc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function da(i,t){let e=Qc[t];e===void 0&&(e=new Int32Array(t),Qc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ag(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function Rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function Pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),be(e,n)}}function Lg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,n))return;eh.set(n),i.uniformMatrix3fv(this.addr,!1,eh),be(e,n)}}function Dg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,n))return;th.set(n),i.uniformMatrix4fv(this.addr,!1,th),be(e,n)}}function Ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function Ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function Fg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function zg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function Hg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zc.compareFunction=vu,r=Zc):r=Du,e.setTexture2D(t||r,s)}function Gg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uu,s)}function Vg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Nu,s)}function Wg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Iu,s)}function Xg(i){switch(i){case 5126:return Ag;case 35664:return wg;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ig;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Og;case 5125:return Fg;case 36294:return kg;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(i,t){i.uniform1fv(this.addr,t)}function Yg(i,t){const e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function $g(i,t){const e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function Kg(i,t){const e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function jg(i,t){const e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zg(i,t){const e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jg(i,t){const e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qg(i,t){i.uniform1iv(this.addr,t)}function tv(i,t){i.uniform2iv(this.addr,t)}function ev(i,t){i.uniform3iv(this.addr,t)}function nv(i,t){i.uniform4iv(this.addr,t)}function iv(i,t){i.uniform1uiv(this.addr,t)}function sv(i,t){i.uniform2uiv(this.addr,t)}function rv(i,t){i.uniform3uiv(this.addr,t)}function av(i,t){i.uniform4uiv(this.addr,t)}function ov(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Du,r[a])}function lv(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Uu,r[a])}function cv(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Nu,r[a])}function hv(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Iu,r[a])}function uv(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return $g;case 35666:return Kg;case 35674:return jg;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}class dv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}}class fv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uv(e.type)}}class pv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const $a=/(\w+)(\])?(\[|\.)?/g;function ih(i,t){i.seq.push(t),i.map[t.id]=t}function mv(i,t,e){const n=i.name,s=n.length;for($a.lastIndex=0;;){const r=$a.exec(n),a=$a.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ih(e,c===void 0?new dv(o,i,t):new fv(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new pv(o),ih(e,u)),e=u}}}class $r{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);mv(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function sh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const gv=37297;let vv=0;function _v(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const rh=new kt;function xv(i){Yt._getMatrix(rh,Yt.workingColorSpace,i);const t=`mat3( ${rh.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case ua:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ah(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_v(i.getShaderSource(t),a)}else return s}function yv(i,t){const e=xv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mv(i,t){let e;switch(t){case eu:e="Linear";break;case nu:e="Reinhard";break;case iu:e="Cineon";break;case xl:e="ACESFilmic";break;case su:e="AgX";break;case ru:e="Neutral";break;case Xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Tr=new L;function Sv(){Yt.getLuminanceCoefficients(Tr);const i=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function bv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gs(i){return i!==""}function oh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Av=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(Av,Rv)}const wv=new Map;function Rv(i,t){let e=zt[t];if(e===void 0){const n=wv.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}const Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(i){return i.replace(Cv,Pv)}function Pv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Lv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function Dv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Iv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ms:t="ENVMAP_MODE_REFRACTION";break}return t}function Uv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tu:t="ENVMAP_BLENDING_MULTIPLY";break;case Vf:t="ENVMAP_BLENDING_MIX";break;case Wf:t="ENVMAP_BLENDING_ADD";break}return t}function Nv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ov(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Lv(e),c=Dv(e),h=Iv(e),u=Uv(e),d=Nv(e),f=Ev(e),v=bv(r),g=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Gs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Gs).join(`
`),p.length>0&&(p+=`
`)):(m=[hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?zt.tonemapping_pars_fragment:"",e.toneMapping!==ii?Mv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,yv("linearToOutputTexel",e.outputColorSpace),Sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=nl(a),a=oh(a,e),a=lh(a,e),o=nl(o),o=oh(o,e),o=lh(o,e),a=ch(a),o=ch(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+m+a,y=M+p+o,w=sh(s,s.VERTEX_SHADER,_),T=sh(s,s.FRAGMENT_SHADER,y);s.attachShader(g,w),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(R){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(g).trim(),D=s.getShaderInfoLog(w).trim(),F=s.getShaderInfoLog(T).trim();let X=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,T);else{const K=ah(s,w,"vertex"),W=ah(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+K+`
`+W)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(D===""||F==="")&&(z=!1);z&&(R.diagnostics={runnable:X,programLog:k,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(w),s.deleteShader(T),C=new $r(s,g),S=Tv(s,g)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,gv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}let Fv=0;class kv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Bv(t),e.set(t,n)),n}}class Bv{constructor(t){this.id=Fv++,this.code=t,this.usedTimes=0}}function zv(i,t,e,n,s,r,a){const o=new Su,l=new kv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,x,R,k,D){const F=k.fog,X=D.geometry,z=S.isMeshStandardMaterial?k.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),W=K&&K.mapping===ha?K.image.height:null,tt=v[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const it=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=it!==void 0?it.length:0;let Pt=0;X.morphAttributes.position!==void 0&&(Pt=1),X.morphAttributes.normal!==void 0&&(Pt=2),X.morphAttributes.color!==void 0&&(Pt=3);let jt,Y,et,xt;if(tt){const ne=yn[tt];jt=ne.vertexShader,Y=ne.fragmentShader}else jt=S.vertexShader,Y=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),xt=l.getFragmentShaderID(S);const ct=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,Ht=D.isBatchedMesh===!0,pe=!!S.map,$t=!!S.matcap,_e=!!K,O=!!S.aoMap,Je=!!S.lightMap,Wt=!!S.bumpMap,Xt=!!S.normalMap,Rt=!!S.displacementMap,he=!!S.emissiveMap,wt=!!S.metalnessMap,A=!!S.roughnessMap,E=S.anisotropy>0,B=S.clearcoat>0,j=S.dispersion>0,J=S.iridescence>0,$=S.sheen>0,Tt=S.transmission>0,ht=E&&!!S.anisotropyMap,mt=B&&!!S.clearcoatMap,Kt=B&&!!S.clearcoatNormalMap,st=B&&!!S.clearcoatRoughnessMap,vt=J&&!!S.iridescenceMap,Ct=J&&!!S.iridescenceThicknessMap,It=$&&!!S.sheenColorMap,_t=$&&!!S.sheenRoughnessMap,qt=!!S.specularMap,Bt=!!S.specularColorMap,oe=!!S.specularIntensityMap,I=Tt&&!!S.transmissionMap,lt=Tt&&!!S.thicknessMap,q=!!S.gradientMap,Z=!!S.alphaMap,ft=S.alphaTest>0,ut=!!S.alphaHash,Ot=!!S.extensions;let ge=ii;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ge=i.toneMapping);const De={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:jt,fragmentShader:Y,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:xt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ht,batchingColor:Ht&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ss,alphaToCoverage:!!S.alphaToCoverage,map:pe,matcap:$t,envMap:_e,envMapMode:_e&&K.mapping,envMapCubeUVHeight:W,aoMap:O,lightMap:Je,bumpMap:Wt,normalMap:Xt,displacementMap:d&&Rt,emissiveMap:he,normalMapObjectSpace:Xt&&S.normalMapType===Kf,normalMapTangentSpace:Xt&&S.normalMapType===gu,metalnessMap:wt,roughnessMap:A,anisotropy:E,anisotropyMap:ht,clearcoat:B,clearcoatMap:mt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:st,dispersion:j,iridescence:J,iridescenceMap:vt,iridescenceThicknessMap:Ct,sheen:$,sheenColorMap:It,sheenRoughnessMap:_t,specularMap:qt,specularColorMap:Bt,specularIntensityMap:oe,transmission:Tt,transmissionMap:I,thicknessMap:lt,gradientMap:q,opaque:S.transparent===!1&&S.blending===Si&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:ft,alphaHash:ut,combine:S.combine,mapUv:pe&&g(S.map.channel),aoMapUv:O&&g(S.aoMap.channel),lightMapUv:Je&&g(S.lightMap.channel),bumpMapUv:Wt&&g(S.bumpMap.channel),normalMapUv:Xt&&g(S.normalMap.channel),displacementMapUv:Rt&&g(S.displacementMap.channel),emissiveMapUv:he&&g(S.emissiveMap.channel),metalnessMapUv:wt&&g(S.metalnessMap.channel),roughnessMapUv:A&&g(S.roughnessMap.channel),anisotropyMapUv:ht&&g(S.anisotropyMap.channel),clearcoatMapUv:mt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:It&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&g(S.sheenRoughnessMap.channel),specularMapUv:qt&&g(S.specularMap.channel),specularColorMapUv:Bt&&g(S.specularColorMap.channel),specularIntensityMapUv:oe&&g(S.specularIntensityMap.channel),transmissionMapUv:I&&g(S.transmissionMap.channel),thicknessMapUv:lt&&g(S.thicknessMap.channel),alphaMapUv:Z&&g(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Xt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(pe||Z),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:D.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Pt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:pe&&S.map.isVideoTexture===!0&&Yt.getTransfer(S.map.colorSpace)===ie,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(S.emissiveMap.colorSpace)===ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qe,flipSided:S.side===ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(M(x,S),_(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function _(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const x=v[S.type];let R;if(x){const k=yn[x];R=Zs.clone(k.uniforms)}else R=S.uniforms;return R}function w(S,x){let R;for(let k=0,D=h.length;k<D;k++){const F=h[k];if(F.cacheKey===x){R=F,++R.usedTimes;break}}return R===void 0&&(R=new Ov(i,x,S,r),h.push(R)),R}function T(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:C}}function Hv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,v,g,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function o(u,d,f,v,g,m){const p=a(u,d,f,v,g,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,v,g,m){const p=a(u,d,f,v,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Gv),n.length>1&&n.sort(d||uh),s.length>1&&s.sort(d||uh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Vv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new dh,i.set(n,[a])):s>=r.length?(a=new dh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Mt};break;case"SpotLight":e={position:new L,direction:new L,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Xv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let qv=0;function Yv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $v(i){const t=new Wv,e=Xv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new Gt,a=new Gt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,M=0,_=0,y=0,w=0,T=0,P=0;c.sort(Yv);for(let S=0,x=c.length;S<x;S++){const R=c[S],k=R.color,D=R.intensity,F=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*D,u+=k.g*D,d+=k.b*D;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],D);P++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,W=e.get(R);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=z,f++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(k).multiplyScalar(D),z.distance=F,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[g]=z;const K=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,K.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[g]=K.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=X,y++}g++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(k).multiplyScalar(D),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const K=R.shadow,W=e.get(R);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[v]=W,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=R.shadow.matrix,_++}n.point[v]=z,v++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(D),z.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==v||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,C.directionalLength=f,C.pointLength=v,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=P,n.version=qv++)}function l(c,h){let u=0,d=0,f=0,v=0,g=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const _=c[p];if(_.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function fh(i){const t=new $v(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Kv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new fh(i),t.set(s,[o])):r>=a.length?(o=new fh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class jv extends Li{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zv extends Li{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`;function t_(i,t,e){let n=new wl;const s=new at,r=new at,a=new ae,o=new jv({depthPacking:$f}),l=new Zv,c={},h=e.maxTextureSize,u={[oi]:ze,[ze]:oi,[qe]:qe},d=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Jv,fragmentShader:Qv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Le;v.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new pt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let p=this.type;this.render=function(T,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(zn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const D=p!==Fn&&this.type===Fn,F=p===Fn&&this.type!==Fn;for(let X=0,z=T.length;X<z;X++){const K=T[X],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const tt=W.getFrameExtents();if(s.multiply(tt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y)),W.map===null||D===!0||F===!0){const gt=this.type!==Fn?{minFilter:He,magFilter:He}:{};W.map!==null&&W.map.dispose(),W.map=new on(s.x,s.y,gt),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const it=W.getViewportCount();for(let gt=0;gt<it;gt++){const Pt=W.getViewport(gt);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),k.viewport(a),W.updateMatrices(K,gt),n=W.getFrustum(),y(P,C,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===Fn&&M(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,x,R)};function M(T,P){const C=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new on(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,C,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,C,f,g,null)}function _(T,P,C,S){let x=null;const R=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const k=x.uuid,D=P.uuid;let F=c[k];F===void 0&&(F={},c[k]=F);let X=F[D];X===void 0&&(X=x.clone(),F[D]=X,P.addEventListener("dispose",w)),x=X}if(x.visible=P.visible,x.wireframe=P.wireframe,S===Fn?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:u[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const k=i.properties.get(x);k.light=C}return x}function y(T,P,C,S,x){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Fn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const D=t.update(T),F=T.material;if(Array.isArray(F)){const X=D.groups;for(let z=0,K=X.length;z<K;z++){const W=X[z],tt=F[W.materialIndex];if(tt&&tt.visible){const it=_(T,tt,S,x);T.onBeforeShadow(i,T,P,C,D,it,W),i.renderBufferDirect(C,null,D,it,T,W),T.onAfterShadow(i,T,P,C,D,it,W)}}}else if(F.visible){const X=_(T,F,S,x);T.onBeforeShadow(i,T,P,C,D,X,null),i.renderBufferDirect(C,null,D,X,T,null),T.onAfterShadow(i,T,P,C,D,X,null)}}const k=T.children;for(let D=0,F=k.length;D<F;D++)y(k[D],P,C,S,x)}function w(T){T.target.removeEventListener("dispose",w);for(const C in c){const S=c[C],x=T.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const e_={[_o]:xo,[yo]:Eo,[Mo]:bo,[fs]:So,[xo]:_o,[Eo]:yo,[bo]:Mo,[So]:fs};function n_(i,t){function e(){let I=!1;const lt=new ae;let q=null;const Z=new ae(0,0,0,0);return{setMask:function(ft){q!==ft&&!I&&(i.colorMask(ft,ft,ft,ft),q=ft)},setLocked:function(ft){I=ft},setClear:function(ft,ut,Ot,ge,De){De===!0&&(ft*=ge,ut*=ge,Ot*=ge),lt.set(ft,ut,Ot,ge),Z.equals(lt)===!1&&(i.clearColor(ft,ut,Ot,ge),Z.copy(lt))},reset:function(){I=!1,q=null,Z.set(-1,0,0,0)}}}function n(){let I=!1,lt=!1,q=null,Z=null,ft=null;return{setReversed:function(ut){if(lt!==ut){const Ot=t.get("EXT_clip_control");lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const ge=ft;ft=null,this.setClear(ge)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?ct(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(ut){q!==ut&&!I&&(i.depthMask(ut),q=ut)},setFunc:function(ut){if(lt&&(ut=e_[ut]),Z!==ut){switch(ut){case _o:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ut}},setLocked:function(ut){I=ut},setClear:function(ut){ft!==ut&&(lt&&(ut=1-ut),i.clearDepth(ut),ft=ut)},reset:function(){I=!1,q=null,Z=null,ft=null,lt=!1}}}function s(){let I=!1,lt=null,q=null,Z=null,ft=null,ut=null,Ot=null,ge=null,De=null;return{setTest:function(ne){I||(ne?ct(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(ne){lt!==ne&&!I&&(i.stencilMask(ne),lt=ne)},setFunc:function(ne,ln,Pn){(q!==ne||Z!==ln||ft!==Pn)&&(i.stencilFunc(ne,ln,Pn),q=ne,Z=ln,ft=Pn)},setOp:function(ne,ln,Pn){(ut!==ne||Ot!==ln||ge!==Pn)&&(i.stencilOp(ne,ln,Pn),ut=ne,Ot=ln,ge=Pn)},setLocked:function(ne){I=ne},setClear:function(ne){De!==ne&&(i.clearStencil(ne),De=ne)},reset:function(){I=!1,lt=null,q=null,Z=null,ft=null,ut=null,Ot=null,ge=null,De=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,M=null,_=null,y=null,w=null,T=null,P=new Mt(0,0,0),C=0,S=!1,x=null,R=null,k=null,D=null,F=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,K=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=K>=2);let tt=null,it={};const gt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),jt=new ae().fromArray(gt),Y=new ae().fromArray(Pt);function et(I,lt,q,Z){const ft=new Uint8Array(4),ut=i.createTexture();i.bindTexture(I,ut),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<q;Ot++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(lt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ut}const xt={};xt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(fs),Wt(!1),Xt(xc),ct(i.CULL_FACE),O(zn);function ct(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Lt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Nt(I,lt){return u[I]!==lt?(i.bindFramebuffer(I,lt),u[I]=lt,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ht(I,lt){let q=f,Z=!1;if(I){q=d.get(lt),q===void 0&&(q=[],d.set(lt,q));const ft=I.textures;if(q.length!==ft.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ot=ft.length;ut<Ot;ut++)q[ut]=i.COLOR_ATTACHMENT0+ut;q.length=ft.length,Z=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Z=!0);Z&&i.drawBuffers(q)}function pe(I){return v!==I?(i.useProgram(I),v=I,!0):!1}const $t={[_i]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};$t[Rf]=i.MIN,$t[Cf]=i.MAX;const _e={[Pf]:i.ZERO,[Lf]:i.ONE,[Df]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[Of]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[vo]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[Hf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function O(I,lt,q,Z,ft,ut,Ot,ge,De,ne){if(I===zn){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(ct(i.BLEND),g=!0),I!==Tf){if(I!==m||ne!==S){if((p!==_i||y!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,y=_i),ne)switch(I){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,_=null,w=null,T=null,P.set(0,0,0),C=0,m=I,S=ne}return}ft=ft||lt,ut=ut||q,Ot=Ot||Z,(lt!==p||ft!==y)&&(i.blendEquationSeparate($t[lt],$t[ft]),p=lt,y=ft),(q!==M||Z!==_||ut!==w||Ot!==T)&&(i.blendFuncSeparate(_e[q],_e[Z],_e[ut],_e[Ot]),M=q,_=Z,w=ut,T=Ot),(ge.equals(P)===!1||De!==C)&&(i.blendColor(ge.r,ge.g,ge.b,De),P.copy(ge),C=De),m=I,S=!1}function Je(I,lt){I.side===qe?Lt(i.CULL_FACE):ct(i.CULL_FACE);let q=I.side===ze;lt&&(q=!q),Wt(q),I.blending===Si&&I.transparent===!1?O(zn):O(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const Z=I.stencilWrite;o.setTest(Z),Z&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),he(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(I){x!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),x=I)}function Xt(I){I!==Ef?(ct(i.CULL_FACE),I!==R&&(I===xc?i.cullFace(i.BACK):I===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),R=I}function Rt(I){I!==k&&(z&&i.lineWidth(I),k=I)}function he(I,lt,q){I?(ct(i.POLYGON_OFFSET_FILL),(D!==lt||F!==q)&&(i.polygonOffset(lt,q),D=lt,F=q)):Lt(i.POLYGON_OFFSET_FILL)}function wt(I){I?ct(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function A(I){I===void 0&&(I=i.TEXTURE0+X-1),tt!==I&&(i.activeTexture(I),tt=I)}function E(I,lt,q){q===void 0&&(tt===null?q=i.TEXTURE0+X-1:q=tt);let Z=it[q];Z===void 0&&(Z={type:void 0,texture:void 0},it[q]=Z),(Z.type!==I||Z.texture!==lt)&&(tt!==q&&(i.activeTexture(q),tt=q),i.bindTexture(I,lt||xt[I]),Z.type=I,Z.texture=lt)}function B(){const I=it[tt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(I){jt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),jt.copy(I))}function _t(I){Y.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function qt(I,lt){let q=c.get(lt);q===void 0&&(q=new WeakMap,c.set(lt,q));let Z=q.get(I);Z===void 0&&(Z=i.getUniformBlockIndex(lt,I.name),q.set(I,Z))}function Bt(I,lt){const Z=c.get(lt).get(I);l.get(lt)!==Z&&(i.uniformBlockBinding(lt,Z,I.__bindingPointIndex),l.set(lt,Z))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,it={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,M=null,_=null,y=null,w=null,T=null,P=new Mt(0,0,0),C=0,S=!1,x=null,R=null,k=null,D=null,F=null,jt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Lt,bindFramebuffer:Nt,drawBuffers:Ht,useProgram:pe,setBlending:O,setMaterial:Je,setFlipSided:Wt,setCullFace:Xt,setLineWidth:Rt,setPolygonOffset:he,setScissorTest:wt,activeTexture:A,bindTexture:E,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:J,texImage2D:vt,texImage3D:Ct,updateUBOMapping:qt,uniformBlockBinding:Bt,texStorage2D:Kt,texStorage3D:st,texSubImage2D:$,texSubImage3D:Tt,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:It,viewport:_t,reset:oe}}function ph(i,t,e,n){const s=i_(n);switch(e){case hu:return i*t;case du:return i*t;case fu:return i*t*2;case El:return i*t/s.components*s.byteLength;case bl:return i*t/s.components*s.byteLength;case pu:return i*t*2/s.components*s.byteLength;case Tl:return i*t*2/s.components*s.byteLength;case uu:return i*t*3/s.components*s.byteLength;case Ze:return i*t*4/s.components*s.byteLength;case Al:return i*t*4/s.components*s.byteLength;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:case Lo:return Math.max(i,16)*Math.max(t,8)/4;case Ro:case Po:return Math.max(i,8)*Math.max(t,8)/2;case Do:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yr:case Ko:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mu:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jo:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i_(i){switch(i){case gn:case ou:return{byteLength:1,components:1};case js:case lu:case wn:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Ti:case yl:case An:return{byteLength:4,components:1};case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,E){return f?new OffscreenCanvas(A,E):ta("canvas")}function g(A,E,B){let j=1;const J=wt(A);if((J.width>B||J.height>B)&&(j=B/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(j*J.width),Tt=Math.floor(j*J.height);u===void 0&&(u=v($,Tt));const ht=E?v($,Tt):u;return ht.width=$,ht.height=Tt,ht.getContext("2d").drawImage(A,0,0,$,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+$+"x"+Tt+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,E,B,j,J=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=E;if(E===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8)),E===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),E===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8)),E===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),E===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGB8UI),B===i.UNSIGNED_SHORT&&($=i.RGB16UI),B===i.UNSIGNED_INT&&($=i.RGB32UI),B===i.BYTE&&($=i.RGB8I),B===i.SHORT&&($=i.RGB16I),B===i.INT&&($=i.RGB32I)),E===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGBA8UI),B===i.UNSIGNED_SHORT&&($=i.RGBA16UI),B===i.UNSIGNED_INT&&($=i.RGBA32UI),B===i.BYTE&&($=i.RGBA8I),B===i.SHORT&&($=i.RGBA16I),B===i.INT&&($=i.RGBA32I)),E===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),E===i.RGBA){const Tt=J?ua:Yt.getTransfer(j);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=Tt===ie?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(A,E){let B;return A?E===null||E===Ti||E===gs?B=i.DEPTH24_STENCIL8:E===An?B=i.DEPTH32F_STENCIL8:E===js&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ti||E===gs?B=i.DEPTH_COMPONENT24:E===An?B=i.DEPTH_COMPONENT32F:E===js&&(B=i.DEPTH_COMPONENT16),B}function w(A,E){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==He&&A.minFilter!==an?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function T(A){const E=A.target;E.removeEventListener("dispose",T),C(E),E.isVideoTexture&&h.delete(E)}function P(A){const E=A.target;E.removeEventListener("dispose",P),x(E)}function C(A){const E=n.get(A);if(E.__webglInit===void 0)return;const B=A.source,j=d.get(B);if(j){const J=j[E.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(A),Object.keys(j).length===0&&d.delete(B)}n.remove(A)}function S(A){const E=n.get(A);i.deleteTexture(E.__webglTexture);const B=A.source,j=d.get(B);delete j[E.__cacheKey],a.memory.textures--}function x(A){const E=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let J=0;J<E.__webglFramebuffer[j].length;J++)i.deleteFramebuffer(E.__webglFramebuffer[j][J]);else i.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)i.deleteFramebuffer(E.__webglFramebuffer[j]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const B=A.textures;for(let j=0,J=B.length;j<J;j++){const $=n.get(B[j]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(B[j])}n.remove(A)}let R=0;function k(){R=0}function D(){const A=R;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function F(A){const E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function X(A,E){const B=n.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,A,E);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+E)}function z(A,E){const B=n.get(A);if(A.version>0&&B.__version!==A.version){Y(B,A,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+E)}function K(A,E){const B=n.get(A);if(A.version>0&&B.__version!==A.version){Y(B,A,E);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+E)}function W(A,E){const B=n.get(A);if(A.version>0&&B.__version!==A.version){et(B,A,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E)}const tt={[Zr]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},it={[He]:i.NEAREST,[qf]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},gt={[jf]:i.NEVER,[np]:i.ALWAYS,[Zf]:i.LESS,[vu]:i.LEQUAL,[Jf]:i.EQUAL,[ep]:i.GEQUAL,[Qf]:i.GREATER,[tp]:i.NOTEQUAL};function Pt(A,E){if(E.type===An&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===an||E.magFilter===ya||E.magFilter===rr||E.magFilter===yi||E.minFilter===an||E.minFilter===ya||E.minFilter===rr||E.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,tt[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,tt[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,tt[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,it[E.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,it[E.minFilter]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===He||E.minFilter!==rr&&E.minFilter!==yi||E.type===An&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function jt(A,E){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",T));const j=E.source;let J=d.get(j);J===void 0&&(J={},d.set(j,J));const $=F(E);if($!==A.__cacheKey){J[$]===void 0&&(J[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[$].usedTimes++;const Tt=J[A.__cacheKey];Tt!==void 0&&(J[A.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(E)),A.__cacheKey=$,A.__webglTexture=J[$].texture}return B}function Y(A,E,B){let j=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=i.TEXTURE_3D);const J=jt(A,E),$=E.source;e.bindTexture(j,A.__webglTexture,i.TEXTURE0+B);const Tt=n.get($);if($.version!==Tt.__version||J===!0){e.activeTexture(i.TEXTURE0+B);const ht=Yt.getPrimaries(Yt.workingColorSpace),mt=E.colorSpace===kn?null:Yt.getPrimaries(E.colorSpace),Kt=E.colorSpace===kn||ht===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let st=g(E.image,!1,s.maxTextureSize);st=he(E,st);const vt=r.convert(E.format,E.colorSpace),Ct=r.convert(E.type);let It=_(E.internalFormat,vt,Ct,E.colorSpace,E.isVideoTexture);Pt(j,E);let _t;const qt=E.mipmaps,Bt=E.isVideoTexture!==!0,oe=Tt.__version===void 0||J===!0,I=$.dataReady,lt=w(E,st);if(E.isDepthTexture)It=y(E.format===vs,E.type),oe&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,It,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,It,st.width,st.height,0,vt,Ct,null));else if(E.isDataTexture)if(qt.length>0){Bt&&oe&&e.texStorage2D(i.TEXTURE_2D,lt,It,qt[0].width,qt[0].height);for(let q=0,Z=qt.length;q<Z;q++)_t=qt[q],Bt?I&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,Ct,_t.data):e.texImage2D(i.TEXTURE_2D,q,It,_t.width,_t.height,0,vt,Ct,_t.data);E.generateMipmaps=!1}else Bt?(oe&&e.texStorage2D(i.TEXTURE_2D,lt,It,st.width,st.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,vt,Ct,st.data)):e.texImage2D(i.TEXTURE_2D,0,It,st.width,st.height,0,vt,Ct,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Bt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,It,qt[0].width,qt[0].height,st.depth);for(let q=0,Z=qt.length;q<Z;q++)if(_t=qt[q],E.format!==Ze)if(vt!==null)if(Bt){if(I)if(E.layerUpdates.size>0){const ft=ph(_t.width,_t.height,E.format,E.type);for(const ut of E.layerUpdates){const Ot=_t.data.subarray(ut*ft/_t.data.BYTES_PER_ELEMENT,(ut+1)*ft/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ut,_t.width,_t.height,1,vt,Ot)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,_t.width,_t.height,st.depth,vt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,It,_t.width,_t.height,st.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,_t.width,_t.height,st.depth,vt,Ct,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,It,_t.width,_t.height,st.depth,0,vt,Ct,_t.data)}else{Bt&&oe&&e.texStorage2D(i.TEXTURE_2D,lt,It,qt[0].width,qt[0].height);for(let q=0,Z=qt.length;q<Z;q++)_t=qt[q],E.format!==Ze?vt!==null?Bt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,q,It,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?I&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,Ct,_t.data):e.texImage2D(i.TEXTURE_2D,q,It,_t.width,_t.height,0,vt,Ct,_t.data)}else if(E.isDataArrayTexture)if(Bt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,It,st.width,st.height,st.depth),I)if(E.layerUpdates.size>0){const q=ph(st.width,st.height,E.format,E.type);for(const Z of E.layerUpdates){const ft=st.data.subarray(Z*q/st.data.BYTES_PER_ELEMENT,(Z+1)*q/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,st.width,st.height,1,vt,Ct,ft)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Ct,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,st.width,st.height,st.depth,0,vt,Ct,st.data);else if(E.isData3DTexture)Bt?(oe&&e.texStorage3D(i.TEXTURE_3D,lt,It,st.width,st.height,st.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Ct,st.data)):e.texImage3D(i.TEXTURE_3D,0,It,st.width,st.height,st.depth,0,vt,Ct,st.data);else if(E.isFramebufferTexture){if(oe)if(Bt)e.texStorage2D(i.TEXTURE_2D,lt,It,st.width,st.height);else{let q=st.width,Z=st.height;for(let ft=0;ft<lt;ft++)e.texImage2D(i.TEXTURE_2D,ft,It,q,Z,0,vt,Ct,null),q>>=1,Z>>=1}}else if(qt.length>0){if(Bt&&oe){const q=wt(qt[0]);e.texStorage2D(i.TEXTURE_2D,lt,It,q.width,q.height)}for(let q=0,Z=qt.length;q<Z;q++)_t=qt[q],Bt?I&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,vt,Ct,_t):e.texImage2D(i.TEXTURE_2D,q,It,vt,Ct,_t);E.generateMipmaps=!1}else if(Bt){if(oe){const q=wt(st);e.texStorage2D(i.TEXTURE_2D,lt,It,q.width,q.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ct,st)}else e.texImage2D(i.TEXTURE_2D,0,It,vt,Ct,st);m(E)&&p(j),Tt.__version=$.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function et(A,E,B){if(E.image.length!==6)return;const j=jt(A,E),J=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);const $=n.get(J);if(J.version!==$.__version||j===!0){e.activeTexture(i.TEXTURE0+B);const Tt=Yt.getPrimaries(Yt.workingColorSpace),ht=E.colorSpace===kn?null:Yt.getPrimaries(E.colorSpace),mt=E.colorSpace===kn||Tt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Kt=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,vt=[];for(let Z=0;Z<6;Z++)!Kt&&!st?vt[Z]=g(E.image[Z],!0,s.maxCubemapSize):vt[Z]=st?E.image[Z].image:E.image[Z],vt[Z]=he(E,vt[Z]);const Ct=vt[0],It=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),qt=_(E.internalFormat,It,_t,E.colorSpace),Bt=E.isVideoTexture!==!0,oe=$.__version===void 0||j===!0,I=J.dataReady;let lt=w(E,Ct);Pt(i.TEXTURE_CUBE_MAP,E);let q;if(Kt){Bt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,qt,Ct.width,Ct.height);for(let Z=0;Z<6;Z++){q=vt[Z].mipmaps;for(let ft=0;ft<q.length;ft++){const ut=q[ft];E.format!==Ze?It!==null?Bt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,0,0,ut.width,ut.height,It,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,qt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,0,0,ut.width,ut.height,It,_t,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,qt,ut.width,ut.height,0,It,_t,ut.data)}}}else{if(q=E.mipmaps,Bt&&oe){q.length>0&&lt++;const Z=wt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,qt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(st){Bt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,vt[Z].width,vt[Z].height,It,_t,vt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qt,vt[Z].width,vt[Z].height,0,It,_t,vt[Z].data);for(let ft=0;ft<q.length;ft++){const Ot=q[ft].image[Z].image;Bt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,0,0,Ot.width,Ot.height,It,_t,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,qt,Ot.width,Ot.height,0,It,_t,Ot.data)}}else{Bt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,It,_t,vt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qt,It,_t,vt[Z]);for(let ft=0;ft<q.length;ft++){const ut=q[ft];Bt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,0,0,It,_t,ut.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,qt,It,_t,ut.image[Z])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),$.__version=J.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function xt(A,E,B,j,J,$){const Tt=r.convert(B.format,B.colorSpace),ht=r.convert(B.type),mt=_(B.internalFormat,Tt,ht,B.colorSpace),Kt=n.get(E),st=n.get(B);if(st.__renderTarget=E,!Kt.__hasExternalTextures){const vt=Math.max(1,E.width>>$),Ct=Math.max(1,E.height>>$);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,$,mt,vt,Ct,E.depth,0,Tt,ht,null):e.texImage2D(J,$,mt,vt,Ct,0,Tt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Xt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,J,st.__webglTexture,0,Wt(E)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,J,st.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(A,E,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){const j=E.depthTexture,J=j&&j.isDepthTexture?j.type:null,$=y(E.stencilBuffer,J),Tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Wt(E);Xt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,$,E.width,E.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,$,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,A)}else{const j=E.textures;for(let J=0;J<j.length;J++){const $=j[J],Tt=r.convert($.format,$.colorSpace),ht=r.convert($.type),mt=_($.internalFormat,Tt,ht,$.colorSpace),Kt=Wt(E);B&&Xt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,mt,E.width,E.height):Xt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,mt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(E.depthTexture);j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);const J=j.__webglTexture,$=Wt(E);if(E.depthTexture.format===cs)Xt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(E.depthTexture.format===vs)Xt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Nt(A){const E=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){const J=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),E.__depthDisposeCallback=J}E.__boundDepthTexture=j}if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Lt(E.__webglFramebuffer,A)}else if(B){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=i.createRenderbuffer(),ct(E.__webglDepthbuffer[j],A,!1);else{const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ct(E.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(A,E,B){const j=n.get(A);E!==void 0&&xt(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Nt(A)}function pe(A){const E=A.texture,B=n.get(A),j=n.get(E);A.addEventListener("dispose",P);const J=A.textures,$=A.isWebGLCubeRenderTarget===!0,Tt=J.length>1;if(Tt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=E.version,a.memory.textures++),$){B.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[ht]=[];for(let mt=0;mt<E.mipmaps.length;mt++)B.__webglFramebuffer[ht][mt]=i.createFramebuffer()}else B.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)B.__webglFramebuffer[ht]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ht=0,mt=J.length;ht<mt;ht++){const Kt=n.get(J[ht]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Xt(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<J.length;ht++){const mt=J[ht];B.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);const Kt=r.convert(mt.format,mt.colorSpace),st=r.convert(mt.type),vt=_(mt.internalFormat,Kt,st,mt.colorSpace,A.isXRRenderTarget===!0),Ct=Wt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,vt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)xt(B.__webglFramebuffer[ht][mt],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else xt(B.__webglFramebuffer[ht],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ht=0,mt=J.length;ht<mt;ht++){const Kt=J[ht],st=n.get(Kt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Pt(i.TEXTURE_2D,Kt),xt(B.__webglFramebuffer,A,Kt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,j.__webglTexture),Pt(ht,E),E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)xt(B.__webglFramebuffer[mt],A,E,i.COLOR_ATTACHMENT0,ht,mt);else xt(B.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,ht,0);m(E)&&p(ht),e.unbindTexture()}A.depthBuffer&&Nt(A)}function $t(A){const E=A.textures;for(let B=0,j=E.length;B<j;B++){const J=E[B];if(m(J)){const $=M(A),Tt=n.get(J).__webglTexture;e.bindTexture($,Tt),p($),e.unbindTexture()}}}const _e=[],O=[];function Je(A){if(A.samples>0){if(Xt(A)===!1){const E=A.textures,B=A.width,j=A.height;let J=i.COLOR_BUFFER_BIT;const $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(A),ht=E.length>1;if(ht)for(let mt=0;mt<E.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let mt=0;mt<E.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[mt]);const Kt=n.get(E[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,B,j,0,0,B,j,J,i.NEAREST),l===!0&&(_e.length=0,O.length=0,_e.push(i.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(_e.push($),O.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<E.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[mt]);const Kt=n.get(E[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Wt(A){return Math.min(s.maxSamples,A.samples)}function Xt(A){const E=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Rt(A){const E=a.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function he(A,E){const B=A.colorSpace,j=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ss&&B!==kn&&(Yt.getTransfer(B)===ie?(j!==Ze||J!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=Ht,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Xt}function r_(i,t){function e(n,s=kn){let r;const a=Yt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.BYTE;if(n===lu)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Ze)return i.RGBA;if(n===du)return i.LUMINANCE;if(n===fu)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===pu)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Vr||n===Wr||n===Xr||n===qr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Po||n===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===Io||n===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Do||n===Io)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===No||n===Oo||n===Fo||n===ko||n===Bo||n===zo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===No)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===Ko||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yr)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mu||n===Zo||n===Jo||n===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class a_ extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class fe extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const o_={type:"move"};class Ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new me({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u_ extends Es{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null;const g=new h_,m=e.getContextAttributes();let p=null,M=null;const _=[],y=[],w=new at;let T=null;const P=new We;P.viewport=new ae;const C=new We;C.viewport=new ae;const S=[P,C],x=new a_;let R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=_[Y];return et===void 0&&(et=new Ka,_[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=_[Y];return et===void 0&&(et=new Ka,_[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=_[Y];return et===void 0&&(et=new Ka,_[Y]=et),et.getHandSpace()};function D(Y){const et=y.indexOf(Y.inputSource);if(et===-1)return;const xt=_[et];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,c||a),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<_.length;Y++){const et=y[Y];et!==null&&(y[Y]=null,_[Y].disconnect(et))}R=null,k=null,g.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new on(f.framebufferWidth,f.framebufferHeight,{format:Ze,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,xt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?vs:cs,xt=m.stencil?gs:Ti);const Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Lt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new on(d.textureWidth,d.textureHeight,{format:Ze,type:gn,depthTexture:new Lu(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Y){for(let et=0;et<Y.removed.length;et++){const xt=Y.removed[et],ct=y.indexOf(xt);ct>=0&&(y[ct]=null,_[ct].disconnect(xt))}for(let et=0;et<Y.added.length;et++){const xt=Y.added[et];let ct=y.indexOf(xt);if(ct===-1){for(let Nt=0;Nt<_.length;Nt++)if(Nt>=y.length){y.push(xt),ct=Nt;break}else if(y[Nt]===null){y[Nt]=xt,ct=Nt;break}if(ct===-1)break}const Lt=_[ct];Lt&&Lt.connect(xt)}}const z=new L,K=new L;function W(Y,et,xt){z.setFromMatrixPosition(et.matrixWorld),K.setFromMatrixPosition(xt.matrixWorld);const ct=z.distanceTo(K),Lt=et.projectionMatrix.elements,Nt=xt.projectionMatrix.elements,Ht=Lt[14]/(Lt[10]-1),pe=Lt[14]/(Lt[10]+1),$t=(Lt[9]+1)/Lt[5],_e=(Lt[9]-1)/Lt[5],O=(Lt[8]-1)/Lt[0],Je=(Nt[8]+1)/Nt[0],Wt=Ht*O,Xt=Ht*Je,Rt=ct/(-O+Je),he=Rt*-O;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(he),Y.translateZ(Rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Lt[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const wt=Ht+Rt,A=pe+Rt,E=Wt-he,B=Xt+(ct-he),j=$t*pe/A*wt,J=_e*pe/A*wt;Y.projectionMatrix.makePerspective(E,B,j,J,wt,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function tt(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let et=Y.near,xt=Y.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),x.near=C.near=P.near=et,x.far=C.far=P.far=xt,(R!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,k=x.far),P.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,x.layers.mask=P.layers.mask|C.layers.mask;const ct=Y.parent,Lt=x.cameras;tt(x,ct);for(let Nt=0;Nt<Lt.length;Nt++)tt(Lt[Nt],ct);Lt.length===2?W(x,P,C):x.projectionMatrix.copy(P.projectionMatrix),it(Y,x,ct)};function it(Y,et,xt){xt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Qr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let gt=null;function Pt(Y,et){if(h=et.getViewerPose(c||a),v=et,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ct=!1;xt.length!==x.cameras.length&&(x.cameras.length=0,ct=!0);for(let Nt=0;Nt<xt.length;Nt++){const Ht=xt[Nt];let pe=null;if(f!==null)pe=f.getViewport(Ht);else{const _e=u.getViewSubImage(d,Ht);pe=_e.viewport,Nt===0&&(t.setRenderTargetTextures(M,_e.colorTexture,d.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(M))}let $t=S[Nt];$t===void 0&&($t=new We,$t.layers.enable(Nt),$t.viewport=new ae,S[Nt]=$t),$t.matrix.fromArray(Ht.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Ht.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(pe.x,pe.y,pe.width,pe.height),Nt===0&&(x.matrix.copy($t.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ct===!0&&x.cameras.push($t)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Nt=u.getDepthInformation(xt[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(t,Nt,s.renderState)}}for(let xt=0;xt<_.length;xt++){const ct=y[xt],Lt=_[xt];ct!==null&&Lt!==void 0&&Lt.update(ct,et,c||a)}gt&&gt(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),v=null}const jt=new Cu;jt.setAnimationLoop(Pt),this.setAnimationLoop=function(Y){gt=Y},this.dispose=function(){}}}const pi=new Rn,d_=new Gt;function f_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Au(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),_=M.envMap,y=M.envMapRotation;_&&(m.envMap.value=_,pi.copy(y),pi.x*=-1,pi.y*=-1,pi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(pi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const y=_.program;n.uniformBlockBinding(M,y)}function c(M,_){let y=s[M.id];y===void 0&&(v(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",m));const w=_.program;n.updateUBOMapping(M,w);const T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){const _=u();M.__bindingPointIndex=_;const y=i.createBuffer(),w=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=s[M.id],y=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,P=y.length;T<P;T++){const C=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,x=C.length;S<x;S++){const R=C[S];if(f(R,T,S,w)===!0){const k=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let F=0;for(let X=0;X<D.length;X++){const z=D[X],K=g(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,k+F,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,F),F+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,_,y,w){const T=M.value,P=_+"_"+y;if(w[P]===void 0)return typeof T=="number"||typeof T=="boolean"?w[P]=T:w[P]=T.clone(),!0;{const C=w[P];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return w[P]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function v(M){const _=M.uniforms;let y=0;const w=16;for(let P=0,C=_.length;P<C;P++){const S=Array.isArray(_[P])?_[P]:[_[P]];for(let x=0,R=S.length;x<R;x++){const k=S[x],D=Array.isArray(k.value)?k.value:[k.value];for(let F=0,X=D.length;F<X;F++){const z=D[F],K=g(z),W=y%w,tt=W%K.boundary,it=W+tt;y+=tt,it!==0&&w-it<K.storage&&(y+=w-it),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=K.storage}}}const T=y%w;return T>0&&(y+=w-T),M.__size=y,M.__cache={},this}function g(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class m_{constructor(t={}){const{canvas:e=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=ii,this.toneMappingExposure=1;const y=this;let w=!1,T=0,P=0,C=null,S=-1,x=null;const R=new ae,k=new ae;let D=null;const F=new Mt(0);let X=0,z=e.width,K=e.height,W=1,tt=null,it=null;const gt=new ae(0,0,z,K),Pt=new ae(0,0,z,K);let jt=!1;const Y=new wl;let et=!1,xt=!1;const ct=new Gt,Lt=new Gt,Nt=new L,Ht=new ae,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function _e(){return C===null?W:1}let O=n;function Je(b,U){return e.getContext(b,U)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vl}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),O===null){const U="webgl2";if(O=Je(U,b),O===null)throw Je(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Wt,Xt,Rt,he,wt,A,E,B,j,J,$,Tt,ht,mt,Kt,st,vt,Ct,It,_t,qt,Bt,oe,I;function lt(){Wt=new yg(O),Wt.init(),Bt=new r_(O,Wt),Xt=new pg(O,Wt,t,Bt),Rt=new n_(O,Wt),Xt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),he=new Eg(O),wt=new Hv,A=new s_(O,Wt,Rt,wt,Xt,Bt,he),E=new gg(y),B=new xg(y),j=new Pp(O),oe=new dg(O,j),J=new Mg(O,j,he,oe),$=new Tg(O,J,j,he),It=new bg(O,Xt,A),st=new mg(wt),Tt=new zv(y,E,B,Wt,Xt,oe,st),ht=new f_(y,wt),mt=new Vv,Kt=new Kv(Wt),Ct=new ug(y,E,B,Rt,$,f,l),vt=new t_(y,$,Xt),I=new p_(O,he,Xt,Rt),_t=new fg(O,Wt,he),qt=new Sg(O,Wt,he),he.programs=Tt.programs,y.capabilities=Xt,y.extensions=Wt,y.properties=wt,y.renderLists=mt,y.shadowMap=vt,y.state=Rt,y.info=he}lt();const q=new u_(y,O);this.xr=q,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=Wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(z,K,!1))},this.getSize=function(b){return b.set(z,K)},this.setSize=function(b,U,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=b,K=U,e.width=Math.floor(b*W),e.height=Math.floor(U*W),G===!0&&(e.style.width=b+"px",e.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(z*W,K*W).floor()},this.setDrawingBufferSize=function(b,U,G){z=b,K=U,W=G,e.width=Math.floor(b*G),e.height=Math.floor(U*G),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(gt)},this.setViewport=function(b,U,G,V){b.isVector4?gt.set(b.x,b.y,b.z,b.w):gt.set(b,U,G,V),Rt.viewport(R.copy(gt).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Pt)},this.setScissor=function(b,U,G,V){b.isVector4?Pt.set(b.x,b.y,b.z,b.w):Pt.set(b,U,G,V),Rt.scissor(k.copy(Pt).multiplyScalar(W).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(b){Rt.setScissorTest(jt=b)},this.setOpaqueSort=function(b){tt=b},this.setTransparentSort=function(b){it=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(b=!0,U=!0,G=!0){let V=0;if(b){let N=!1;if(C!==null){const rt=C.texture.format;N=rt===Al||rt===Tl||rt===bl}if(N){const rt=C.texture.type,dt=rt===gn||rt===Ti||rt===js||rt===gs||rt===Ml||rt===Sl,St=Ct.getClearColor(),Et=Ct.getClearAlpha(),Ut=St.r,Ft=St.g,bt=St.b;dt?(v[0]=Ut,v[1]=Ft,v[2]=bt,v[3]=Et,O.clearBufferuiv(O.COLOR,0,v)):(g[0]=Ut,g[1]=Ft,g[2]=bt,g[3]=Et,O.clearBufferiv(O.COLOR,0,g))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT),G&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),mt.dispose(),Kt.dispose(),wt.dispose(),E.dispose(),B.dispose(),$.dispose(),oe.dispose(),I.dispose(),Tt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Bl),q.removeEventListener("sessionend",zl),li.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const b=he.autoReset,U=vt.enabled,G=vt.autoUpdate,V=vt.needsUpdate,N=vt.type;lt(),he.autoReset=b,vt.enabled=U,vt.autoUpdate=G,vt.needsUpdate=V,vt.type=N}function ut(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ot(b){const U=b.target;U.removeEventListener("dispose",Ot),ge(U)}function ge(b){De(b),wt.remove(b)}function De(b){const U=wt.get(b).programs;U!==void 0&&(U.forEach(function(G){Tt.releaseProgram(G)}),b.isShaderMaterial&&Tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,G,V,N,rt){U===null&&(U=pe);const dt=N.isMesh&&N.matrixWorld.determinant()<0,St=ju(b,U,G,V,N);Rt.setMaterial(V,dt);let Et=G.index,Ut=1;if(V.wireframe===!0){if(Et=J.getWireframeAttribute(G),Et===void 0)return;Ut=2}const Ft=G.drawRange,bt=G.attributes.position;let Zt=Ft.start*Ut,le=(Ft.start+Ft.count)*Ut;rt!==null&&(Zt=Math.max(Zt,rt.start*Ut),le=Math.min(le,(rt.start+rt.count)*Ut)),Et!==null?(Zt=Math.max(Zt,0),le=Math.min(le,Et.count)):bt!=null&&(Zt=Math.max(Zt,0),le=Math.min(le,bt.count));const ue=le-Zt;if(ue<0||ue===1/0)return;oe.setup(N,V,St,G,Et);let Ge,Jt=_t;if(Et!==null&&(Ge=j.get(Et),Jt=qt,Jt.setIndex(Ge)),N.isMesh)V.wireframe===!0?(Rt.setLineWidth(V.wireframeLinewidth*_e()),Jt.setMode(O.LINES)):Jt.setMode(O.TRIANGLES);else if(N.isLine){let At=V.linewidth;At===void 0&&(At=1),Rt.setLineWidth(At*_e()),N.isLineSegments?Jt.setMode(O.LINES):N.isLineLoop?Jt.setMode(O.LINE_LOOP):Jt.setMode(O.LINE_STRIP)}else N.isPoints?Jt.setMode(O.POINTS):N.isSprite&&Jt.setMode(O.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Jt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const At=N._multiDrawStarts,Ln=N._multiDrawCounts,Qt=N._multiDrawCount,cn=Et?j.get(Et).bytesPerElement:1,Di=wt.get(V).currentProgram.getUniforms();for(let Ye=0;Ye<Qt;Ye++)Di.setValue(O,"_gl_DrawID",Ye),Jt.render(At[Ye]/cn,Ln[Ye])}else if(N.isInstancedMesh)Jt.renderInstances(Zt,ue,N.count);else if(G.isInstancedBufferGeometry){const At=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ln=Math.min(G.instanceCount,At);Jt.renderInstances(Zt,ue,Ln)}else Jt.render(Zt,ue)};function ne(b,U,G){b.transparent===!0&&b.side===qe&&b.forceSinglePass===!1?(b.side=ze,b.needsUpdate=!0,er(b,U,G),b.side=oi,b.needsUpdate=!0,er(b,U,G),b.side=qe):er(b,U,G)}this.compile=function(b,U,G=null){G===null&&(G=b),p=Kt.get(G),p.init(U),_.push(p),G.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),b!==G&&b.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const V=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const rt=N.material;if(rt)if(Array.isArray(rt))for(let dt=0;dt<rt.length;dt++){const St=rt[dt];ne(St,G,N),V.add(St)}else ne(rt,G,N),V.add(rt)}),_.pop(),p=null,V},this.compileAsync=function(b,U,G=null){const V=this.compile(b,U,G);return new Promise(N=>{function rt(){if(V.forEach(function(dt){wt.get(dt).currentProgram.isReady()&&V.delete(dt)}),V.size===0){N(b);return}setTimeout(rt,10)}Wt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ln=null;function Pn(b){ln&&ln(b)}function Bl(){li.stop()}function zl(){li.start()}const li=new Cu;li.setAnimationLoop(Pn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(b){ln=b,q.setAnimationLoop(b),b===null?li.stop():li.start()},q.addEventListener("sessionstart",Bl),q.addEventListener("sessionend",zl),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,U,C),p=Kt.get(b,_.length),p.init(U),_.push(p),Lt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Lt),xt=this.localClippingEnabled,et=st.init(this.clippingPlanes,xt),m=mt.get(b,M.length),m.init(),M.push(m),q.enabled===!0&&q.isPresenting===!0){const rt=y.xr.getDepthSensingMesh();rt!==null&&ma(rt,U,-1/0,y.sortObjects)}ma(b,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(tt,it),$t=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,$t&&Ct.addToRenderList(m,b),this.info.render.frame++,et===!0&&st.beginShadows();const G=p.state.shadowsArray;vt.render(G,b,U),et===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const rt=U.cameras;if(N.length>0)for(let dt=0,St=rt.length;dt<St;dt++){const Et=rt[dt];Gl(V,N,b,Et)}$t&&Ct.render(b);for(let dt=0,St=rt.length;dt<St;dt++){const Et=rt[dt];Hl(m,b,Et,Et.viewport)}}else N.length>0&&Gl(V,N,b,U),$t&&Ct.render(b),Hl(m,b,U);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(y,b,U),oe.resetDefaultState(),S=-1,x=null,_.pop(),_.length>0?(p=_[_.length-1],et===!0&&st.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ma(b,U,G,V){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){V&&Ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Lt);const dt=$.update(b),St=b.material;St.visible&&m.push(b,dt,St,G,Ht.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const dt=$.update(b),St=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ht.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ht.copy(dt.boundingSphere.center)),Ht.applyMatrix4(b.matrixWorld).applyMatrix4(Lt)),Array.isArray(St)){const Et=dt.groups;for(let Ut=0,Ft=Et.length;Ut<Ft;Ut++){const bt=Et[Ut],Zt=St[bt.materialIndex];Zt&&Zt.visible&&m.push(b,dt,Zt,G,Ht.z,bt)}}else St.visible&&m.push(b,dt,St,G,Ht.z,null)}}const rt=b.children;for(let dt=0,St=rt.length;dt<St;dt++)ma(rt[dt],U,G,V)}function Hl(b,U,G,V){const N=b.opaque,rt=b.transmissive,dt=b.transparent;p.setupLightsView(G),et===!0&&st.setGlobalState(y.clippingPlanes,G),V&&Rt.viewport(R.copy(V)),N.length>0&&tr(N,U,G),rt.length>0&&tr(rt,U,G),dt.length>0&&tr(dt,U,G),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Gl(b,U,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new on(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?wn:gn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const rt=p.state.transmissionRenderTarget[V.id],dt=V.viewport||R;rt.setSize(dt.z,dt.w);const St=y.getRenderTarget();y.setRenderTarget(rt),y.getClearColor(F),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),$t&&Ct.render(G);const Et=y.toneMapping;y.toneMapping=ii;const Ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),et===!0&&st.setGlobalState(y.clippingPlanes,V),tr(b,G,V),A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let bt=0,Zt=U.length;bt<Zt;bt++){const le=U[bt],ue=le.object,Ge=le.geometry,Jt=le.material,At=le.group;if(Jt.side===qe&&ue.layers.test(V.layers)){const Ln=Jt.side;Jt.side=ze,Jt.needsUpdate=!0,Vl(ue,G,V,Ge,Jt,At),Jt.side=Ln,Jt.needsUpdate=!0,Ft=!0}}Ft===!0&&(A.updateMultisampleRenderTarget(rt),A.updateRenderTargetMipmap(rt))}y.setRenderTarget(St),y.setClearColor(F,X),Ut!==void 0&&(V.viewport=Ut),y.toneMapping=Et}function tr(b,U,G){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,rt=b.length;N<rt;N++){const dt=b[N],St=dt.object,Et=dt.geometry,Ut=V===null?dt.material:V,Ft=dt.group;St.layers.test(G.layers)&&Vl(St,U,G,Et,Ut,Ft)}}function Vl(b,U,G,V,N,rt){b.onBeforeRender(y,U,G,V,N,rt),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(y,U,G,V,b,rt),N.transparent===!0&&N.side===qe&&N.forceSinglePass===!1?(N.side=ze,N.needsUpdate=!0,y.renderBufferDirect(G,U,V,N,b,rt),N.side=oi,N.needsUpdate=!0,y.renderBufferDirect(G,U,V,N,b,rt),N.side=qe):y.renderBufferDirect(G,U,V,N,b,rt),b.onAfterRender(y,U,G,V,N,rt)}function er(b,U,G){U.isScene!==!0&&(U=pe);const V=wt.get(b),N=p.state.lights,rt=p.state.shadowsArray,dt=N.state.version,St=Tt.getParameters(b,N.state,rt,U,G),Et=Tt.getProgramCacheKey(St);let Ut=V.programs;V.environment=b.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(b.isMeshStandardMaterial?B:E).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Ot),Ut=new Map,V.programs=Ut);let Ft=Ut.get(Et);if(Ft!==void 0){if(V.currentProgram===Ft&&V.lightsStateVersion===dt)return Xl(b,St),Ft}else St.uniforms=Tt.getUniforms(b),b.onBeforeCompile(St,y),Ft=Tt.acquireProgram(St,Et),Ut.set(Et,Ft),V.uniforms=St.uniforms;const bt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=st.uniform),Xl(b,St),V.needsLights=Ju(b),V.lightsStateVersion=dt,V.needsLights&&(bt.ambientLightColor.value=N.state.ambient,bt.lightProbe.value=N.state.probe,bt.directionalLights.value=N.state.directional,bt.directionalLightShadows.value=N.state.directionalShadow,bt.spotLights.value=N.state.spot,bt.spotLightShadows.value=N.state.spotShadow,bt.rectAreaLights.value=N.state.rectArea,bt.ltc_1.value=N.state.rectAreaLTC1,bt.ltc_2.value=N.state.rectAreaLTC2,bt.pointLights.value=N.state.point,bt.pointLightShadows.value=N.state.pointShadow,bt.hemisphereLights.value=N.state.hemi,bt.directionalShadowMap.value=N.state.directionalShadowMap,bt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,bt.spotShadowMap.value=N.state.spotShadowMap,bt.spotLightMatrix.value=N.state.spotLightMatrix,bt.spotLightMap.value=N.state.spotLightMap,bt.pointShadowMap.value=N.state.pointShadowMap,bt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ft,V.uniformsList=null,Ft}function Wl(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=$r.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Xl(b,U){const G=wt.get(b);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function ju(b,U,G,V,N){U.isScene!==!0&&(U=pe),A.resetTextureUnits();const rt=U.fog,dt=V.isMeshStandardMaterial?U.environment:null,St=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ss,Et=(V.isMeshStandardMaterial?B:E).get(V.envMap||dt),Ut=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ft=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),bt=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,le=!!G.morphAttributes.color;let ue=ii;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ue=y.toneMapping);const Ge=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Jt=Ge!==void 0?Ge.length:0,At=wt.get(V),Ln=p.state.lights;if(et===!0&&(xt===!0||b!==x)){const Qe=b===x&&V.id===S;st.setState(V,b,Qe)}let Qt=!1;V.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Ln.state.version||At.outputColorSpace!==St||N.isBatchedMesh&&At.batching===!1||!N.isBatchedMesh&&At.batching===!0||N.isBatchedMesh&&At.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&At.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&At.instancing===!1||!N.isInstancedMesh&&At.instancing===!0||N.isSkinnedMesh&&At.skinning===!1||!N.isSkinnedMesh&&At.skinning===!0||N.isInstancedMesh&&At.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&At.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&At.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&At.instancingMorph===!1&&N.morphTexture!==null||At.envMap!==Et||V.fog===!0&&At.fog!==rt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==st.numPlanes||At.numIntersection!==st.numIntersection)||At.vertexAlphas!==Ut||At.vertexTangents!==Ft||At.morphTargets!==bt||At.morphNormals!==Zt||At.morphColors!==le||At.toneMapping!==ue||At.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,At.__version=V.version);let cn=At.currentProgram;Qt===!0&&(cn=er(V,U,N));let Di=!1,Ye=!1,As=!1;const de=cn.getUniforms(),vn=At.uniforms;if(Rt.useProgram(cn.program)&&(Di=!0,Ye=!0,As=!0),V.id!==S&&(S=V.id,Ye=!0),Di||x!==b){Rt.buffers.depth.getReversed()?(ct.copy(b.projectionMatrix),ap(ct),op(ct),de.setValue(O,"projectionMatrix",ct)):de.setValue(O,"projectionMatrix",b.projectionMatrix),de.setValue(O,"viewMatrix",b.matrixWorldInverse);const Vn=de.map.cameraPosition;Vn!==void 0&&Vn.setValue(O,Nt.setFromMatrixPosition(b.matrixWorld)),Xt.logarithmicDepthBuffer&&de.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,Ye=!0,As=!0)}if(N.isSkinnedMesh){de.setOptional(O,N,"bindMatrix"),de.setOptional(O,N,"bindMatrixInverse");const Qe=N.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),de.setValue(O,"boneTexture",Qe.boneTexture,A))}N.isBatchedMesh&&(de.setOptional(O,N,"batchingTexture"),de.setValue(O,"batchingTexture",N._matricesTexture,A),de.setOptional(O,N,"batchingIdTexture"),de.setValue(O,"batchingIdTexture",N._indirectTexture,A),de.setOptional(O,N,"batchingColorTexture"),N._colorsTexture!==null&&de.setValue(O,"batchingColorTexture",N._colorsTexture,A));const ws=G.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&It.update(N,G,cn),(Ye||At.receiveShadow!==N.receiveShadow)&&(At.receiveShadow=N.receiveShadow,de.setValue(O,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(vn.envMap.value=Et,vn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(vn.envMapIntensity.value=U.environmentIntensity),Ye&&(de.setValue(O,"toneMappingExposure",y.toneMappingExposure),At.needsLights&&Zu(vn,As),rt&&V.fog===!0&&ht.refreshFogUniforms(vn,rt),ht.refreshMaterialUniforms(vn,V,W,K,p.state.transmissionRenderTarget[b.id]),$r.upload(O,Wl(At),vn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&($r.upload(O,Wl(At),vn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(O,"center",N.center),de.setValue(O,"modelViewMatrix",N.modelViewMatrix),de.setValue(O,"normalMatrix",N.normalMatrix),de.setValue(O,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Qe=V.uniformsGroups;for(let Vn=0,Wn=Qe.length;Vn<Wn;Vn++){const ql=Qe[Vn];I.update(ql,cn),I.bind(ql,cn)}}return cn}function Zu(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Ju(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,U,G){wt.get(b.texture).__webglTexture=U,wt.get(b.depthTexture).__webglTexture=G;const V=wt.get(b);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const G=wt.get(b);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,G=0){C=b,T=U,P=G;let V=!0,N=null,rt=!1,dt=!1;if(b){const Et=wt.get(b);if(Et.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(O.FRAMEBUFFER,null),V=!1;else if(Et.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(Et.__hasExternalTextures)A.rebindTextures(b,wt.get(b.texture).__webglTexture,wt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const bt=b.depthTexture;if(Et.__boundDepthTexture!==bt){if(bt!==null&&wt.has(bt)&&(b.width!==bt.image.width||b.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(dt=!0);const Ft=wt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?N=Ft[U][G]:N=Ft[U],rt=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?N=wt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ft)?N=Ft[G]:N=Ft,R.copy(b.viewport),k.copy(b.scissor),D=b.scissorTest}else R.copy(gt).multiplyScalar(W).floor(),k.copy(Pt).multiplyScalar(W).floor(),D=jt;if(Rt.bindFramebuffer(O.FRAMEBUFFER,N)&&V&&Rt.drawBuffers(b,N),Rt.viewport(R),Rt.scissor(k),Rt.setScissorTest(D),rt){const Et=wt.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Et.__webglTexture,G)}else if(dt){const Et=wt.get(b.texture),Ut=U||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Et.__webglTexture,G||0,Ut)}S=-1},this.readRenderTargetPixels=function(b,U,G,V,N,rt,dt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(St=St[dt]),St){Rt.bindFramebuffer(O.FRAMEBUFFER,St);try{const Et=b.texture,Ut=Et.format,Ft=Et.type;if(!Xt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-V&&G>=0&&G<=b.height-N&&O.readPixels(U,G,V,N,Bt.convert(Ut),Bt.convert(Ft),rt)}finally{const Et=C!==null?wt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(b,U,G,V,N,rt,dt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(St=St[dt]),St){const Et=b.texture,Ut=Et.format,Ft=Et.type;if(!Xt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-V&&G>=0&&G<=b.height-N){Rt.bindFramebuffer(O.FRAMEBUFFER,St);const bt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,bt),O.bufferData(O.PIXEL_PACK_BUFFER,rt.byteLength,O.STREAM_READ),O.readPixels(U,G,V,N,Bt.convert(Ut),Bt.convert(Ft),0);const Zt=C!==null?wt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(O.FRAMEBUFFER,Zt);const le=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await rp(O,le,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,bt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,rt),O.deleteBuffer(bt),O.deleteSync(le),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,G=0){b.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const V=Math.pow(2,-G),N=Math.floor(b.image.width*V),rt=Math.floor(b.image.height*V),dt=U!==null?U.x:0,St=U!==null?U.y:0;A.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,G,0,0,dt,St,N,rt),Rt.unbindTexture()},this.copyTextureToTexture=function(b,U,G=null,V=null,N=0){b.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1],U=arguments[2],N=arguments[3]||0,G=null);let rt,dt,St,Et,Ut,Ft,bt,Zt,le;const ue=b.isCompressedTexture?b.mipmaps[N]:b.image;G!==null?(rt=G.max.x-G.min.x,dt=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,Et=G.min.x,Ut=G.min.y,Ft=G.isBox3?G.min.z:0):(rt=ue.width,dt=ue.height,St=ue.depth||1,Et=0,Ut=0,Ft=0),V!==null?(bt=V.x,Zt=V.y,le=V.z):(bt=0,Zt=0,le=0);const Ge=Bt.convert(U.format),Jt=Bt.convert(U.type);let At;U.isData3DTexture?(A.setTexture3D(U,0),At=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),At=O.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),At=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const Ln=O.getParameter(O.UNPACK_ROW_LENGTH),Qt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),cn=O.getParameter(O.UNPACK_SKIP_PIXELS),Di=O.getParameter(O.UNPACK_SKIP_ROWS),Ye=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ue.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Et),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ut),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ft);const As=b.isDataArrayTexture||b.isData3DTexture,de=U.isDataArrayTexture||U.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const vn=wt.get(b),ws=wt.get(U),Qe=wt.get(vn.__renderTarget),Vn=wt.get(ws.__renderTarget);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,Qe.__webglFramebuffer),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Wn=0;Wn<St;Wn++)As&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(b).__webglTexture,N,Ft+Wn),b.isDepthTexture?(de&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(U).__webglTexture,N,le+Wn),O.blitFramebuffer(Et,Ut,rt,dt,bt,Zt,rt,dt,O.DEPTH_BUFFER_BIT,O.NEAREST)):de?O.copyTexSubImage3D(At,N,bt,Zt,le+Wn,Et,Ut,rt,dt):O.copyTexSubImage2D(At,N,bt,Zt,le+Wn,Et,Ut,rt,dt);Rt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else de?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(At,N,bt,Zt,le,rt,dt,St,Ge,Jt,ue.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(At,N,bt,Zt,le,rt,dt,St,Ge,ue.data):O.texSubImage3D(At,N,bt,Zt,le,rt,dt,St,Ge,Jt,ue):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,N,bt,Zt,rt,dt,Ge,Jt,ue.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,N,bt,Zt,ue.width,ue.height,Ge,ue.data):O.texSubImage2D(O.TEXTURE_2D,N,bt,Zt,rt,dt,Ge,Jt,ue);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ln),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,cn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Di),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ye),N===0&&U.generateMipmaps&&O.generateMipmap(At),Rt.unbindTexture()},this.copyTextureToTexture3D=function(b,U,G=null,V=null,N=0){return b.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,b=arguments[2],U=arguments[3],N=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,G,V,N)},this.initRenderTarget=function(b){wt.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Rt.unbindTexture()},this.resetState=function(){T=0,P=0,C=null,Rt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class Cl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new Cl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ou extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class g_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tl,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new L;class ea{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pl extends Li{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zi;const Is=new L,Ji=new L,Qi=new L,ts=new at,Us=new at,Fu=new Gt,Ar=new L,Ns=new L,wr=new L,mh=new at,ja=new at,gh=new at;class ku extends Me{constructor(t=new Pl){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new g_(e,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new ea(n,3,0,!1)),Zi.setAttribute("uv",new ea(n,2,3,!1))}this.geometry=Zi,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),Fu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-Qi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Rr(Ar.set(-.5,-.5,0),Qi,a,Ji,s,r),Rr(Ns.set(.5,-.5,0),Qi,a,Ji,s,r),Rr(wr.set(.5,.5,0),Qi,a,Ji,s,r),mh.set(0,0),ja.set(1,0),gh.set(1,1);let o=t.ray.intersectTriangle(Ar,Ns,wr,!1,Is);if(o===null&&(Rr(Ns.set(-.5,.5,0),Qi,a,Ji,s,r),ja.set(0,1),o=t.ray.intersectTriangle(Ar,wr,Ns,!1,Is),o===null))return;const l=t.ray.origin.distanceTo(Is);l<t.near||l>t.far||e.push({distance:l,point:Is.clone(),uv:sn.getInterpolation(Is,Ar,Ns,wr,mh,ja,gh,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Rr(i,t,e,n,s,r){ts.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Us.x=r*ts.x-s*ts.y,Us.y=s*ts.x+r*ts.y):Us.copy(ts),i.copy(t),i.x+=Us.x,i.y+=Us.y,i.applyMatrix4(Fu)}class il extends Fe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=He,h=He,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vh extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const es=new Gt,_h=new Gt,Cr=[],xh=new Ci,v_=new Gt,Os=new pt,Fs=new Pi;class pn extends pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),xh.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(xh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Fs.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,es),_h.multiplyMatrices(n,es),Os.matrixWorld=_h,Os.raycast(t,Cr);for(let a=0,o=Cr.length;a<o;a++){const l=Cr[a];l.instanceId=r,l.object=this,e.push(l)}Cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new il(new Float32Array(s*this.count),s,this.count,El,An));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Bu extends Li{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const na=new L,ia=new L,yh=new Gt,ks=new Mu,Pr=new Pi,Za=new L,Mh=new L;class __ extends Me{constructor(t=new Le,e=new Bu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)na.fromBufferAttribute(e,s-1),ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=na.distanceTo(ia);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,t.ray.intersectsSphere(Pr)===!1)return;yh.copy(s).invert(),ks.copy(t.ray).applyMatrix4(yh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let g=f,m=v-1;g<m;g+=c){const p=h.getX(g),M=h.getX(g+1),_=Lr(this,t,ks,l,p,M);_&&e.push(_)}if(this.isLineLoop){const g=h.getX(v-1),m=h.getX(f),p=Lr(this,t,ks,l,g,m);p&&e.push(p)}}else{const f=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let g=f,m=v-1;g<m;g+=c){const p=Lr(this,t,ks,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){const g=Lr(this,t,ks,l,v-1,f);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(na.fromBufferAttribute(a,s),ia.fromBufferAttribute(a,r),e.distanceSqToSegment(na,ia,Za,Mh)>n)return;Za.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Za);if(!(l<t.near||l>t.far))return{distance:l,point:Mh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class fa extends Fe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],a=[],o=new L,l=new Gt;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(Pe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Pe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ll extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class x_ extends Ll{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Dl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Dr=new L,Ja=new Dl,Qa=new Dl,to=new Dl;class y_ extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Dr.subVectors(s[0],s[1]).add(s[0]),c=Dr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Ja.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,g,m),Qa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,g,m),to.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),to.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ja.calc(l),Qa.calc(l),to.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Sh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function M_(i,t){const e=1-i;return e*e*t}function S_(i,t){return 2*(1-i)*i*t}function E_(i,t){return i*i*t}function Ws(i,t,e,n){return M_(i,t)+S_(i,e)+E_(i,n)}function b_(i,t){const e=1-i;return e*e*e*t}function T_(i,t){const e=1-i;return 3*e*e*i*t}function A_(i,t){return 3*(1-i)*i*i*t}function w_(i,t){return i*i*i*t}function Xs(i,t,e,n,s){return b_(i,t)+T_(i,e)+A_(i,n)+w_(i,s)}class zu extends Cn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(t,s.x,r.x,a.x,o.x),Xs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class R_ extends Cn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(t,s.x,r.x,a.x,o.x),Xs(t,s.y,r.y,a.y,o.y),Xs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hu extends Cn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class C_ extends Cn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gu extends Cn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(t,s.x,r.x,a.x),Ws(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class P_ extends Cn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(t,s.x,r.x,a.x),Ws(t,s.y,r.y,a.y),Ws(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vu extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Sh(o,l.x,c.x,h.x,u.x),Sh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var Eh=Object.freeze({__proto__:null,ArcCurve:x_,CatmullRomCurve3:y_,CubicBezierCurve:zu,CubicBezierCurve3:R_,EllipseCurve:Ll,LineCurve:Hu,LineCurve3:C_,QuadraticBezierCurve:Gu,QuadraticBezierCurve3:P_,SplineCurve:Vu});class L_ extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Eh[s.type]().fromJSON(s))}return this}}class D_ extends L_{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hu(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Gu(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new zu(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Vu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Ll(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Il extends Le{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new at,f=new L,v=new L,g=new L;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(v)}for(let M=0;M<=e;M++){const _=n+M*h*s,y=Math.sin(_),w=Math.cos(_);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*w,a.push(u.x,u.y,u.z),d.x=M/e,d.y=T/(t.length-1),o.push(d.x,d.y);const P=l[3*T+0]*y,C=l[3*T+1],S=l[3*T+0]*w;c.push(P,C,S)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const y=_+M*t.length,w=y,T=y+t.length,P=y+t.length+1,C=y+1;r.push(w,T,C),r.push(P,C,T)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Il(t.points,t.segments,t.phiStart,t.phiLength)}}class Ul extends Il{constructor(t=1,e=1,n=4,s=8){const r=new D_;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Ul(t.radius,t.length,t.capSegments,t.radialSegments)}}class Nl extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class nn extends Le{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let v=0;const g=[],m=n/2;let p=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function M(){const y=new L,w=new L;let T=0;const P=(e-t)/n;for(let C=0;C<=r;C++){const S=[],x=C/r,R=x*(e-t)+t;for(let k=0;k<=s;k++){const D=k/s,F=D*l+o,X=Math.sin(F),z=Math.cos(F);w.x=R*X,w.y=-x*n+m,w.z=R*z,u.push(w.x,w.y,w.z),y.set(X,P,z).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-x),S.push(v++)}g.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){const x=g[S][C],R=g[S+1][C],k=g[S+1][C+1],D=g[S][C+1];(t>0||S!==0)&&(h.push(x,R,D),T+=3),(e>0||S!==r-1)&&(h.push(R,k,D),T+=3)}c.addGroup(p,T,0),p+=T}function _(y){const w=v,T=new at,P=new L;let C=0;const S=y===!0?t:e,x=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),v++;const R=v;for(let k=0;k<=s;k++){const F=k/s*l+o,X=Math.cos(F),z=Math.sin(F);P.x=S*z,P.y=m*x,P.z=S*X,u.push(P.x,P.y,P.z),d.push(0,x,0),T.x=X*.5+.5,T.y=z*.5*x+.5,f.push(T.x,T.y),v++}for(let k=0;k<s;k++){const D=w+k,F=R+k;y===!0?h.push(F,F+1,D):h.push(F+1,F,D),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ol extends nn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ol(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ei extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],v=[],g=[],m=[];for(let p=0;p<=n;p++){const M=[],_=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){const T=w/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+_*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+y,1-_),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const _=h[p][M+1],y=h[p][M],w=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&f.push(_,y,T),(p!==n-1||l<Math.PI)&&f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(g,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class I_ extends me{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class je extends Li{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fl extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class U_ extends Fl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const eo=new Gt,bh=new L,Th=new L;class Wu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(bh),Th.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Th),e.updateMatrixWorld(),eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class N_ extends Wu{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Qr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ah extends Fl{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new N_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const wh=new Gt,Bs=new L,no=new L;class O_ extends Wu{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bs),no.copy(n.position),no.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(no),n.updateMatrixWorld(),s.makeTranslation(-Bs.x,-Bs.y,-Bs.z),wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh)}}class F_ extends Fl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new O_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class k_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Rh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Rh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);const Xu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ts{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const B_=new Pu(-1,1,1,-1,0,1);class z_ extends Le{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}}const H_=new z_;class kl{constructor(t){this._mesh=new pt(H_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,B_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class G_ extends Ts{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zs.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new kl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ch extends Ts{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class V_ extends Ts{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class W_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new G_(Xu),this.copyPass.material.blending=zn,this.clock=new k_}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ch!==void 0&&(a instanceof Ch?n=!0:a instanceof V_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class X_ extends Ts{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const q_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class xs extends Ts{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new Mt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,a,{type:wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new on(r,a,{type:wn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new on(r,a,{type:wn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=q_;this.highPassUniforms=Zs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new at(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Xu;this.copyUniforms=Zs.clone(h.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Tn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Mt,this.oldClearAlpha=1,this.basic=new Ei,this.fsQuad=new kl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new at(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=xs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=xs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}xs.BlurDirectionX=new at(1,0);xs.BlurDirectionY=new at(0,1);const Y_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class $_ extends Ts{constructor(){super();const t=Y_;this.uniforms=Zs.clone(t.uniforms),this.material=new I_({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new kl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===iu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ru&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class K_ extends Ou{constructor(){super();const t=new Dt;t.deleteAttribute("uv");const e=new je({side:ze}),n=new je,s=new F_(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new pt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new pt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new pt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new pt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new pt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new pt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new pt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new pt(t,ns(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new pt(t,ns(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const v=new pt(t,ns(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const g=new pt(t,ns(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const m=new pt(t,ns(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new pt(t,ns(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ns(i){const t=new Ei;return t.color.setScalar(i),t}const Ph={low:{name:"low",pixelRatio:1,spots:!1,shadows:!1,shadowSize:256,softShadows:!1,bloom:!1,haze:!1,volumes:!1,bakeRes:8,floorRes:32,msaa:0},medium:{name:"medium",pixelRatio:1.5,spots:!0,shadows:!0,shadowSize:512,softShadows:!1,bloom:!0,haze:!0,volumes:!1,bakeRes:12,floorRes:48,msaa:2},high:{name:"high",pixelRatio:2,spots:!0,shadows:!0,shadowSize:1024,softShadows:!0,bloom:!0,haze:!0,volumes:!0,bakeRes:16,floorRes:64,msaa:4}};function j_(i){let t="";try{if(i){const s=i.getExtension("WEBGL_debug_renderer_info");t=String(s?i.getParameter(s.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)).toLowerCase()}}catch{}let e=!1;try{e=matchMedia("(pointer: coarse)").matches}catch{}const n=navigator.hardwareConcurrency||4;return/swiftshader|llvmpipe|software|basic render/.test(t)||e||n<=2?"low":/nvidia|geforce|rtx|radeon rx|apple m\d|apple gpu/.test(t)&&n>=8?"high":"medium"}function Gn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Xe(i,t,e=0){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function ee(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("2D canvas unavailable");return[e,n]}function Z_(i,t,e,n){const s=Math.floor(i),r=Math.floor(t),a=i-s,o=t-r,l=(g,m)=>Xe((g%e+e)%e,(m%e+e)%e,n),c=a*a*(3-2*a),h=o*o*(3-2*o),u=l(s,r),d=l(s+1,r),f=l(s,r+1),v=l(s+1,r+1);return u+(d-u)*c+(f-u)*h+(u-d-f+v)*c*h}function qu(i,t,e,n,s=4){let r=0,a=.5,o=1,l=0;for(let c=0;c<s;c++)r+=a*Z_(i*o,t*o,e*o,n+c*17),l+=a,a*=.5,o*=2;return r/l}function Ai(i,t,e,n,s,r){const o=Math.ceil(t/4),l=Math.ceil(e/4),[c,h]=ee(o,l),u=h.createImageData(o,l);for(let d=0;d<l;d++)for(let f=0;f<o;f++){const v=qu(f*4/n,d*4/n,4096,r,5),g=Math.max(0,(v-.45)*2.2)*s,m=(d*o+f)*4;u.data[m]=18,u.data[m+1]=6,u.data[m+2]=7,u.data[m+3]=Math.min(255,g*255)}h.putImageData(u,0,0),i.imageSmoothingEnabled=!0,i.drawImage(c,0,0,t,e)}function Yu(i,t,e=i.width,n=i.height){const[s,r]=ee(e,n);r.drawImage(i,0,0,e,n);const a=r.getImageData(0,0,e,n),o=new Float32Array(e*n);for(let h=0;h<o.length;h++)o[h]=a.data[h*4]/255;const l=(h,u)=>o[Math.min(n-1,Math.max(0,u))*e+Math.min(e-1,Math.max(0,h))],c=r.createImageData(e,n);for(let h=0;h<n;h++)for(let u=0;u<e;u++){const d=(l(u+1,h-1)+2*l(u+1,h)+l(u+1,h+1)-l(u-1,h-1)-2*l(u-1,h)-l(u-1,h+1))*t,f=(l(u-1,h+1)+2*l(u,h+1)+l(u+1,h+1)-l(u-1,h-1)-2*l(u,h-1)-l(u+1,h-1))*t,v=Math.hypot(d,f,1),g=(h*e+u)*4;c.data[g]=(-d/v*.5+.5)*255,c.data[g+1]=(f/v*.5+.5)*255,c.data[g+2]=1/v*255,c.data[g+3]=255}return r.putImageData(c,0,0),s}function xe(i,t,e=!1){const n=new fa(i);return n.colorSpace=t?Ce:kn,n.anisotropy=4,e&&(n.wrapS=n.wrapT=Zr),n.needsUpdate=!0,n}function J_(i,t){const[e,n]=ee(i,i),[s,r]=ee(i,i),a=Gn(t),o=40+Math.floor(a()*6);n.fillStyle=`rgb(${o+4},${o-5},${o-6})`,n.fillRect(0,0,i,i),r.fillStyle="#665f5e",r.fillRect(0,0,i,i);const l=i/2;for(let c=0;c<4;c++){const h=c%2*l,u=Math.floor(c/2)*l,d=(a()-.5)*6;n.fillStyle=`rgba(${o+4+d},${o-5+d},${o-6+d},1)`,n.fillRect(h+1,u+1,l-2,l-2);const f=4;for(let v=0;v<f;v++)for(let g=0;g<f;g++){const m=h+(g+.5)*(l/f),p=u+(v+.5)*(l/f),M=l/f*.27;r.fillStyle="#e8ded9",r.beginPath(),r.arc(m,p,M,0,Math.PI*2),r.fill(),n.fillStyle=`rgba(${o+14},${o+4},${o+2},0.9)`,n.beginPath(),n.arc(m-M*.2,p-M*.2,M*.8,0,Math.PI*2),n.fill()}}return n.fillStyle="rgba(7, 4, 4,0.9)",n.fillRect(0,0,i,1),n.fillRect(0,0,1,i),n.fillRect(0,l-.5,i,1),n.fillRect(l-.5,0,1,i),r.fillStyle="#180708",r.fillRect(0,0,i,1),r.fillRect(0,0,1,i),r.fillRect(0,l-.5,i,1),r.fillRect(l-.5,0,1,i),{albedo:e,height:s}}function Q_(i,t){const[e,n]=ee(i,i),[s,r]=ee(i,i),a=Gn(t),o=50+Math.floor(a()*8);n.fillStyle=`rgb(${o+4},${o-4},${o-5})`,n.fillRect(0,0,i,i),r.fillStyle="#564848",r.fillRect(0,0,i,i);const l=6,c=i/l;for(let h=0;h<l;h++)for(let u=0;u<l;u++){const d=(u+.5)*c,f=(h+.5)*c,v=(u+h)%2?Math.PI/4:-Math.PI/4;for(const[g,m]of[[n,`rgba(${o+40},${o+18},${o+16},1)`],[r,"#f2eee9"]])g.save(),g.translate(d,f),g.rotate(v),g.fillStyle=m,g.fillRect(-c*.34,-c*.07,c*.68,c*.14),g.restore()}n.fillStyle="rgba(7, 4, 4,0.9)",n.fillRect(0,0,i,1),n.fillRect(0,0,1,i);for(const[h,u]of[[3,3],[i-4,3],[3,i-4],[i-4,i-4]])n.fillStyle="rgba(104, 99, 97,0.9)",n.beginPath(),n.arc(h,u,1.6,0,Math.PI*2),n.fill();return{albedo:e,height:s}}function tx(i,t){const e=i.map.w,n=i.map.h,[s,r]=ee(e*t,n*t),[a,o]=ee(e*t,n*t),[l,c]=ee(e*16,n*16),h=[0,1,2].map(v=>({rub:J_(t,11+v*7),tread:Q_(t,31+v*5)}));for(let v=0;v<n;v++)for(let g=0;g<e;g++){const m=Se(i.map,g,v),p=h[Math.floor(Xe(g,v,3)*3)],M=m===ri,_=M?p.tread:p.rub;if(r.drawImage(_.albedo,g*t,v*t),o.drawImage(_.height,g*t,v*t),c.fillStyle=M?"rgb(91, 79, 79)":"rgb(245, 242, 238)",m===Ne&&(c.fillStyle="rgb(250, 249, 247)"),c.fillRect(g*16,v*16,16,16),m===bi){r.save(),r.beginPath(),r.rect(g*t,v*t,t,t),r.clip();for(let y=-t;y<t*2;y+=t/4)r.fillStyle="rgba(229, 33, 51,0.55)",r.beginPath(),r.moveTo(g*t+y,v*t),r.lineTo(g*t+y+t/8,v*t),r.lineTo(g*t+y+t/8-t,v*t+t),r.lineTo(g*t+y-t,v*t+t),r.fill();r.restore(),r.fillStyle="rgba(11, 4, 5,0.6)",r.fillRect(g*t+t*.12,v*t+t*.12,t*.76,t*.76)}m===Mn&&(r.fillStyle="rgb(38, 9, 11)",r.fillRect(g*t+t*.05,v*t+t*.05,t*.9,t*.9),r.fillStyle="rgba(12, 5, 5,0.9)",Se(i.map,g-1,v)===Ne?r.fillRect(g*t,v*t+t*.47,t,t*.06):r.fillRect(g*t+t*.47,v*t,t*.06,t),c.fillStyle="rgb(116, 113, 111)",c.fillRect(g*16,v*16,16,16))}const u=(v,g)=>{const m=Se(i.map,v,g);return m===Ne||m===wi||m===ra};for(let v=0;v<n;v++)for(let g=0;g<e;g++){if(u(g,v))continue;const m=g*t,p=v*t,M=(y,w,T,P,C,S,x,R,k,D)=>{if(!u(g+y,v+w))return;const F=r.createLinearGradient(T,P,C,S);F.addColorStop(0,"rgba(3, 3, 3,0.55)"),F.addColorStop(1,"rgba(3, 3, 3,0)"),r.fillStyle=F,r.fillRect(x,R,k,D)},_=t*.32;M(0,-1,m,p,m,p+_,m,p,t,_),M(0,1,m,p+t,m,p+t-_,m,p+t-_,t,_),M(-1,0,m,p,m+_,p,m,p,_,t),M(1,0,m+t,p,m+t-_,p,m+t-_,p,_,t)}Ai(r,e*t,n*t,t*1.6,.75,91);const d=Gn(77);r.strokeStyle="rgba(162, 147, 145,0.06)",r.lineWidth=1;for(let v=0;v<e*n*.8;v++){const g=d()*e*t,m=d()*n*t,p=d()*Math.PI,M=t*(.1+d()*.3);r.beginPath(),r.moveTo(g,m),r.lineTo(g+Math.cos(p)*M,m+Math.sin(p)*M),r.stroke()}Ai(c,e*16,n*16,24,.35,92);const f=Yu(a,2.2,Math.round(e*t*.5),Math.round(n*t*.5));return{map:xe(s,!0),rough:xe(l,!1),normal:xe(f,!1)}}function ex(i){const e=Math.round(256*i),[n,s]=ee(256*4,e),[r,a]=ee(256*4,e),o=e*(1-.42/i);s.fillStyle="#2c0a0d",s.fillRect(0,0,256*4,o),s.fillStyle="#1b0708",s.fillRect(0,o,256*4,e-o),s.fillStyle="#AF7D7E",s.fillRect(0,o-5,256*4,4),s.strokeStyle="rgba(114, 21, 29, 0.45)",s.lineWidth=1;for(let g=-o;g<256*4;g+=9)s.beginPath(),s.moveTo(g,o-8),s.lineTo(g+o-8,0),s.stroke();s.strokeStyle="rgba(211, 185, 183, 0.07)";for(let g=-o;g<256*4;g+=9)s.beginPath(),s.moveTo(g+2,o-8),s.lineTo(g+o-6,0),s.stroke();s.strokeStyle="rgba(211, 185, 183, 0.35)",s.setLineDash([10,7]),s.lineWidth=2,s.beginPath(),s.moveTo(0,o+8),s.lineTo(256*4,o+8),s.stroke(),s.setLineDash([]),s.fillStyle="#140607",s.fillRect(0,e-14,256*4,14),a.fillStyle="#6f6d6b",a.fillRect(0,0,256*4,e),a.fillStyle="#ad9c9a",a.fillRect(0,e-14,256*4,14);for(let g=0;g<256*4;g+=256/2){s.fillStyle="rgba(12, 5, 5,0.35)",s.fillRect(g,0,2,o-6),a.fillStyle="#351618",a.fillRect(g,0,2,e-14);for(const m of[.22,.5])s.fillStyle="rgba(16, 5, 6,0.6)",s.beginPath(),s.arc(g+256/4,e*m,3,0,Math.PI*2),s.fill(),a.fillStyle="#21080a",a.beginPath(),a.arc(g+256/4,e*m,3,0,Math.PI*2),a.fill()}const l=s.getImageData(0,0,256*4,e);for(let g=0;g<e;g++)for(let m=0;m<256*4;m++){const p=qu(m/40,g/40,4096,5,4)-.5,M=(g*256*4+m)*4,_=1+p*.28+(Xe(m,g,9)-.5)*.06;l.data[M]*=_,l.data[M+1]*=_,l.data[M+2]*=_}s.putImageData(l,0,0);const c=s.createLinearGradient(0,e,0,e*.6);c.addColorStop(0,"rgba(7, 4, 4,0.55)"),c.addColorStop(1,"rgba(7, 4, 4,0)"),s.fillStyle=c,s.fillRect(0,e*.6,256*4,e*.4);const h=Gn(13);for(let g=0;g<90;g++)s.fillStyle=`rgba(${h()<.5?"15,5,6":"175,125,126"},${.05+h()*.12})`,s.fillRect(h()*256*4,o+h()*(e-o),6+h()*30,1+h()*3);for(let g=0;g<6;g++){const m=h()*256*4,p=10+h()*30,M=e*(.15+h()*.35),_=s.createLinearGradient(0,0,0,M);_.addColorStop(0,"rgba(12, 5, 5,0.35)"),_.addColorStop(1,"rgba(12, 5, 5,0)"),s.fillStyle=_,s.fillRect(m,0,p,M)}const[u,d]=ee(64,64);d.fillStyle="rgb(243, 240, 235)",d.fillRect(0,0,64,64);const f=xe(n,!0,!0);f.repeat.set(.25,1);const v=xe(Yu(r,1.5,256*2,Math.round(e/2)),!1,!0);return v.repeat.set(.25,1),{map:f,normal:v,rough:xe(u,!1,!0)}}function nx(){const[i,t]=ee(128,128);t.fillStyle="#2D0A0D",t.fillRect(0,0,128,128);const e=t.getImageData(0,0,128,128);for(let n=0;n<128*128;n++){const s=.85+Xe(n%128,n/128|0,4)*.3;e.data[n*4]*=s,e.data[n*4+1]*=s,e.data[n*4+2]*=s}t.putImageData(e,0,0),t.strokeStyle="rgba(114, 21, 29, 0.9)",t.lineWidth=1.5;for(let n=-128;n<128;n+=8)t.beginPath(),t.moveTo(n,128),t.lineTo(n+128,0),t.stroke();return t.strokeStyle="rgba(175, 125, 126, 0.55)",t.lineWidth=3,t.strokeRect(2,2,124,124),xe(i,!0,!0)}function ix(i="#968a88"){const[t,e]=ee(256,256),[n,s]=ee(256,256);e.fillStyle=i,e.fillRect(0,0,256,256),s.fillStyle="rgb(83, 68, 68)",s.fillRect(0,0,256,256);const r=Gn(3);for(let a=0;a<900;a++){const o=r()*256,l=30+r()*140,c=r()*256,h=r()*.12;e.fillStyle=r()<.5?`rgba(255,255,255,${h})`:`rgba(0,0,0,${h})`,e.fillRect(c,o,l,1),s.fillStyle=`rgba(${r()<.5?"160,160,160":"70,70,70"},${h*2})`,s.fillRect(c,o,l,1)}return Ai(e,256,256,60,.35,21),{map:xe(t,!0,!0),rough:xe(n,!1,!0)}}function sx(){const[i,t]=ee(256,320);t.fillStyle="#2d0a0d",t.fillRect(0,0,256,320),t.fillStyle="#24090b",t.fillRect(8,8,240,304),t.fillStyle="#3f2526",t.fillRect(14,14,228,292);for(let n=0;n<6;n++)t.fillStyle="#0e0505",t.fillRect(70,34+n*12,116,5),t.fillStyle="rgba(205, 180, 178,0.35)",t.fillRect(70,39+n*12,116,1);for(let n=0;n<4;n++)t.fillStyle="#0e0505",t.fillRect(70,252+n*12,116,5);t.fillStyle="#130606",t.fillRect(196,150,16,46),t.fillStyle="#bda8a6",t.fillRect(199,154,10,38),t.fillStyle="#efeae4",t.fillRect(96,130,64,26),t.fillStyle="#150607",t.font='600 18px "IBM Plex Mono", monospace',t.textAlign="center",t.textBaseline="middle",t.fillText(String(10+Math.floor(Math.random()*80)),128,144),Ai(t,256,320,50,.5,44);const e=Gn(8);for(let n=0;n<40;n++)t.fillStyle=`rgba(211,185,183,${e()*.15})`,t.fillRect(e()*256,e()*320,1+e()*8,1);return xe(i,!0)}function rx(){const[i,t]=ee(256,288),[e,n]=ee(256,288);t.fillStyle="#0c0405",t.fillRect(0,0,256,288),n.fillStyle="#030303",n.fillRect(0,0,256,288),t.fillStyle="#170608",t.fillRect(0,0,10,288),t.fillRect(246,0,10,288);const s=Gn(51);let r=10;for(;r<270;){const o=(s()<.7?1:2)*18;t.fillStyle=s()<.5?"#100506":"#140607",t.fillRect(14,r,228,o-2);for(let c=30;c<160;c+=6)t.fillStyle="rgba(3, 3, 3,0.6)",t.fillRect(c,r+4,3,o-10);const l=2+Math.floor(s()*4);for(let c=0;c<l;c++){const h=s()<.65?"#e1d1cd":s()<.6?"#ea7c83":"#eae2dc";n.fillStyle=h,n.fillRect(190+c*10,r+6,4,3),t.fillStyle=h,t.fillRect(190+c*10,r+6,4,3)}r+=o}return{map:xe(i,!0),emissive:xe(e,!0)}}function ax(){const[i,t]=ee(256,288);t.fillStyle="#090404",t.fillRect(0,0,256,288);const e=Gn(61);for(let n=0;n<4;n++){const s=8+n*70;let r=10;for(;r<240;){const a=26+e()*30,o=40+e()*20,l=e();t.fillStyle=l<.6?`rgb(${165+e()*30},${118+e()*20},${112+e()*15})`:`rgb(${88+e()*20},${58+e()*14},${58+e()*14})`,t.fillRect(r,s+62-o,Math.min(a,246-r),o),t.fillStyle="#f8f6f3",t.fillRect(r+a*.25,s+62-o+10,a*.5,9),r+=a+3}t.fillStyle="#787472",t.fillRect(0,s+62,256,6)}return t.fillStyle="#473132",t.fillRect(0,0,8,288),t.fillRect(248,0,8,288),Ai(t,256,288,50,.4,62),xe(i,!0)}function Lh(i){const[t,e]=ee(256,256),n=Gn(i);if(n()<.5){e.fillStyle=n()<.5?"#28090c":"#37181b",e.fillRect(0,0,256,256),e.fillStyle="rgba(3, 3, 3,0.25)";for(let r=0;r<5;r++)e.fillRect(20,30+r*44,216,14);e.fillStyle="#f4f0eb",e.fillRect(150,190,80,36),e.fillStyle="#110506",e.font='600 16px "IBM Plex Mono", monospace',e.fillText(`HX-${Math.floor(n()*900+100)}`,156,214)}else{for(let r=0;r<6;r++){const a=95+n()*25;e.fillStyle=`rgb(${a},${a*.62},${a*.6})`,e.fillRect(0,r*43,256,42),e.fillStyle="rgba(12, 5, 5,0.6)",e.fillRect(0,r*43+41,256,2)}e.fillStyle="rgba(21, 6, 7,0.9)",e.fillRect(0,0,256,18),e.fillRect(0,238,256,18),e.fillRect(0,0,18,256),e.fillRect(238,0,18,256),e.fillStyle="rgba(14, 5, 5,0.75)",e.font='700 34px "Zilla Slab", Georgia, serif',e.fillText("HALCYON",52,140)}return Ai(e,256,256,40,.5,i+1),xe(t,!0)}function ox(){const[i,t]=ee(256,288);t.fillStyle="#867e7c",t.fillRect(0,0,256,288);for(let e=0;e<4;e++){const n=8+e*70;t.fillStyle="#a59694",t.fillRect(8,n,240,64),t.fillStyle="rgba(3, 3, 3,0.4)",t.fillRect(8,n+63,240,3),t.fillStyle="#27090b",t.fillRect(100,n+18,56,10),t.fillStyle="#f5f3ef",t.fillRect(108,n+36,40,14)}return Ai(t,256,288,40,.55,71),xe(i,!0)}function lx(){const[i,t]=ee(128,64);t.fillStyle="#180708",t.fillRect(0,0,128,64);for(let e=0;e<8;e++)t.fillStyle="#080404",t.fillRect(8,6+e*7,112,4);return t.strokeStyle="#341518",t.lineWidth=3,t.strokeRect(1.5,1.5,125,61),xe(i,!0)}function cx(){const[i,t]=ee(128,128);t.fillStyle="#110506",t.fillRect(0,0,128,128);for(let e=0;e<14;e++)t.fillStyle="#050304",t.fillRect(10,10+e*8,108,4);return t.strokeStyle="#2a0a0c",t.lineWidth=4,t.strokeRect(2,2,124,124),xe(i,!0)}function hx(){const[i,t]=ee(256,256);t.fillStyle="#030303",t.fillRect(0,0,256,256),t.strokeStyle="#ffffff",t.lineWidth=10,t.strokeRect(14,14,228,228),t.lineWidth=16,t.lineJoin="miter";for(const e of[110,170])t.beginPath(),t.moveTo(70,e),t.lineTo(128,e-50),t.lineTo(186,e),t.stroke();return xe(i,!0)}function ux(){const[i,t]=ee(128,128);return t.clearRect(0,0,128,128),t.strokeStyle="#ffffff",t.lineWidth=7,t.beginPath(),t.moveTo(64,14),t.lineTo(114,64),t.lineTo(64,114),t.lineTo(14,64),t.closePath(),t.stroke(),t.fillStyle="rgba(255,255,255,0.25)",t.fill(),xe(i,!0)}function dx(){const[i,t]=ee(128,64);t.fillStyle="#dbc7c4",t.fillRect(0,0,128,64);const e=t.getImageData(0,0,128,64);for(let n=0;n<128*64;n++){const s=.9+Xe(n%128,n/128|0,12)*.2;e.data[n*4]*=s,e.data[n*4+1]*=s,e.data[n*4+2]*=s}return t.putImageData(e,0,0),t.fillStyle="rgba(255,255,255,0.2)",t.fillRect(0,20,128,3),xe(i,!0,!0)}function fx(i,t){const[e,n]=ee(64,64);n.fillStyle=i,n.fillRect(0,0,64,64);const s=n.getImageData(0,0,64,64);for(let r=0;r<64;r++)for(let a=0;a<64;a++){const o=.92+(a+r)%2*.05+Xe(a,r,t)*.08,l=(r*64+a)*4;s.data[l]*=o,s.data[l+1]*=o,s.data[l+2]*=o}return n.putImageData(s,0,0),xe(e,!0,!0)}const Re=1.25,qs=1.42,pa=8,Ir=4.6,px=.06;function mx(){return{uBake:{value:null},uBeaconIdx:{value:null},uBakeSize:{value:new at(1,1)},uBakeGain:{value:2.2},uAlert:{value:0},uAlertCol:{value:new Mt(.89,0,.086)},uBeacons:{value:Array.from({length:pa},()=>new L(-999,-999,0))},uSweep:{value:1},uTime:{value:0},uCut:{value:new L},uCutOn:{value:0},uEmerg:{value:0}}}const sl=i=>i!==Ne&&i!==ri&&i!==wi,gx=(i,t,e)=>{const n=Se(i.map,t,e);return n===Ne||n===wi};function rl(i,t,e,n,s){let r=Math.floor(t),a=Math.floor(e);const o=Math.floor(n),l=Math.floor(s),c=n-t,h=s-e,u=c>0?1:-1,d=h>0?1:-1,f=c===0?1/0:Math.abs(1/c),v=h===0?1/0:Math.abs(1/h);let g=c===0?1/0:(u>0?r+1-t:t-r)*f,m=h===0?1/0:(d>0?a+1-e:e-a)*v;for(let p=0;p<64&&(r!==o||a!==l);p++){if(g<m?(g+=f,r+=u):(m+=v,a+=d),r===o&&a===l)return!0;if(gx(i,r,a))return!1}return!0}function vx(i){const t=[],e=i.map.w,n=i.map.h;for(let s=0;s<n;s++)for(let r=0;r<e;r++){if(!sl(Se(i.map,r,s)))continue;const a=r+.5,o=s+.5;if(t.some(f=>Math.hypot(f.x-a,f.y-o)<3.4&&rl(i,f.x,f.y,a,o)))continue;let l=a,c=o;const h=(f,v)=>sl(Se(i.map,r+f,s+v));h(0,1)&&!h(0,-1)&&(c+=.5),h(1,0)&&!h(-1,0)&&(l+=.5);const u=(h(-1,0)?1:0)+(h(1,0)?1:0)+(h(2,0)?1:0),d=(h(0,-1)?1:0)+(h(0,1)?1:0)+(h(0,2)?1:0);t.push({x:l,y:c,horiz:u>=d,warm:Xe(r,s,41)<.12})}return t}function _x(i,t){const e=i.map.w,n=i.map.h,s=vx(i),r=e*t,a=n*t,o=new Float32Array(r*a*3),l=Array.from({length:e*n},()=>[]);s.forEach((g,m)=>{const p=Math.ceil(Ir);for(let M=-p;M<=p;M++)for(let _=-p;_<=p;_++){const y=Math.floor(g.x)+_,w=Math.floor(g.y)+M;y>=0&&w>=0&&y<e&&w<n&&l[w*e+y].push(m)}});const c=qs*qs;for(let g=0;g<n;g++)for(let m=0;m<e;m++){const p=Se(i.map,m,g);if(p===Ne)continue;const M=sl(p)?1:px,_=l[g*e+m];for(let y=0;y<t;y++)for(let w=0;w<t;w++){const T=m+(w+.5)/t,P=g+(y+.5)/t;let C=0,S=0,x=0;for(const k of _){const D=s[k],F=D.horiz?Math.max(-.45,Math.min(.45,T-D.x)):0,X=D.horiz?0:Math.max(-.45,Math.min(.45,P-D.y)),z=Math.hypot(T-D.x-F,P-D.y-X);if(z>Ir||!rl(i,D.x,D.y,T,P))continue;const K=Math.pow(c/(c+z*z),2.2)*(1-(z/Ir)**4)+.035*(1-z/Ir);D.warm?(C+=K*1,S+=K*.8,x+=K*.72):(C+=K*1,S+=K*.91,x+=K*.87)}const R=((g*t+y)*r+m*t+w)*3;o[R]=C*M,o[R+1]=S*M,o[R+2]=x*M}}const h=new Uint8Array(r*a*4);for(let g=0;g<a;g++)for(let m=0;m<r;m++){let p=0,M=0,_=0,y=0;for(let T=-1;T<=1;T++)for(let P=-1;P<=1;P++){const C=m+P,S=g+T;if(C<0||S<0||C>=r||S>=a)continue;const x=(S*r+C)*3;p+=o[x],M+=o[x+1],_+=o[x+2],y++}const w=(g*r+m)*4;h[w]=Math.min(255,p/y/2*255),h[w+1]=Math.min(255,M/y/2*255),h[w+2]=Math.min(255,_/y/2*255),h[w+3]=255}const u=new il(h,r,a,Ze,gn);u.flipY=!1,u.magFilter=an,u.minFilter=an,u.wrapS=u.wrapT=ti,u.needsUpdate=!0;const d=[];for(const g of s){if(d.length>=pa)break;d.some(m=>Math.hypot(m.x-g.x,m.y-g.y)<8)||d.push({x:g.x,y:g.y,phase:Xe(Math.floor(g.x),Math.floor(g.y),5)*Math.PI*2})}const f=new Uint8Array(e*n*4);for(let g=0;g<n;g++)for(let m=0;m<e;m++){if(Se(i.map,m,g)===Ne)continue;let p=-1,M=1e9;d.forEach((_,y)=>{const w=Math.hypot(_.x-m-.5,_.y-g-.5);w<11&&w<M&&rl(i,_.x,_.y,m+.5,g+.5)&&(M=w,p=y)}),f[(g*e+m)*4]=p+1,f[(g*e+m)*4+3]=255}const v=new il(f,e,n,Ze,gn);return v.magFilter=He,v.minFilter=He,v.needsUpdate=!0,{light:u,beaconIdx:v,fixtures:s,beacons:d}}const xx=`
varying vec3 vBW;
varying vec3 vBN;
`,yx=`
{
  vec4 bw4 = vec4(transformed, 1.0);
  vec3 bn = objectNormal;
  #ifdef USE_INSTANCING
    bw4 = instanceMatrix * bw4;
    bn = mat3(instanceMatrix) * bn;
  #endif
  vBW = (modelMatrix * bw4).xyz;
  vBN = normalize(mat3(modelMatrix) * bn);
}
`,Mx=`
varying vec3 vBW;
varying vec3 vBN;
uniform sampler2D uBake;
uniform sampler2D uBeaconIdx;
uniform vec2 uBakeSize;
uniform float uBakeGain;
uniform float uAlert;
uniform vec3 uAlertCol;
uniform vec3 uBeacons[${pa}];
uniform float uSweep;
uniform float uTime;
uniform vec3 uCut;
uniform float uCutOn;
uniform float uEmerg;
`,Sx=`
if (uCutOn > 0.5) {
  vec2 cd = vBW.xz - uCut.xz;
  float lim = 1.55 - max(cd.y, 0.0) * 0.18;
  if (cd.y > -0.35 && cd.y < 2.6 && abs(cd.x) < lim && vBW.y > 0.36) discard;
}
`,Ex=`
{
  vec2 side = vBN.xz * step(0.5, length(vBN.xz)) * 0.3;
  vec2 bUv = (vBW.xz + side) / uBakeSize;
  vec3 baked = texture2D(uBake, bUv).rgb * uBakeGain;
  float wallish = step(0.5, length(vBN.xz));
  float hf = mix(1.0, 0.62 + 0.45 * clamp(vBW.y / ${Re.toFixed(2)}, 0.0, 1.0), wallish);
  irradiance += baked * hf;
  if (uAlert > 0.001 || uEmerg > 0.001) {
    float bi = floor(texture2D(uBeaconIdx, bUv).r * 255.0 + 0.5) - 1.0;
    float sweep = 0.0;
    for (int i = 0; i < ${pa}; i++) {
      if (abs(float(i) - bi) < 0.5) {
        vec3 b = uBeacons[i];
        vec2 d = vBW.xz - b.xy;
        float r = length(d);
        float ang = atan(d.y, d.x);
        float lobe = pow(abs(cos(ang - uTime * 2.4 - b.z)), 10.0);
        lobe = mix(0.3, lobe, uSweep);
        sweep = lobe * (1.0 / (1.0 + r * r * 0.22)) * smoothstep(11.0, 5.0, r);
      }
    }
    irradiance += uAlertCol * ((sweep * 2.6 + 0.04) * max(uAlert, uEmerg) + uEmerg * 0.1);
  }
}
`;function al(i,t,e={}){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${xx}`).replace("#include <project_vertex>",`#include <project_vertex>
${yx}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${Mx}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
${e.cut?Sx:""}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${Ex}`)},i.customProgramCacheKey=()=>`bake-${e.cut?1:0}`,i}const ve={red:"#E30016",wine:"#72151D",bone:"#F1EDE7",white:"#FFFFFF",ember:"#AB0B1A",rose:"#E96B74",blush:"#EEB9B9",tan:"#D3B9B7"},en=1,we=i=>new Mt(i),Dh={patrol:we(ve.tan),suspicious:we(ve.rose),alert:we(ve.red),search:we(ve.ember),camera:we(ve.tan),laser:we(ve.rose),ok:we(ve.bone),locked:we(ve.red),amber:we(ve.rose)},Ih={patrol:we(ve.bone),suspicious:we(ve.rose),alert:we(ve.red),search:we(ve.white),camera:we(ve.bone),laser:we(ve.blush),ok:we(ve.white),locked:we(ve.red),amber:we(ve.rose)};class bx{constructor(t,e,n,s,r){H(this,"group",new fe);H(this,"bake");H(this,"doors",[]);H(this,"lasers",[]);H(this,"terminals",[]);H(this,"lockers",[]);H(this,"items",[]);H(this,"cams",[]);H(this,"checkpoints",[]);H(this,"exitMat");H(this,"exitColumn");H(this,"fixtureMat");H(this,"beaconMat");H(this,"beaconMesh",null);H(this,"fixHousing",null);H(this,"fixTube",null);H(this,"fixHidden",-2);H(this,"bag",[]);H(this,"skins",new Map);H(this,"steel");H(this,"darkSteel");H(this,"w");this.q=e,this.u=n,this.env=s,this.pal=r,this.w=t,this.bake=_x(t,e.bakeRes),this.bag.push(this.bake.light,this.bake.beaconIdx),n.uBake.value=this.bake.light,n.uBeaconIdx.value=this.bake.beaconIdx,n.uBakeSize.value.set(t.map.w,t.map.h),this.bake.beacons.forEach((o,l)=>n.uBeacons.value[l].set(o.x,o.y,o.phase));for(let o=this.bake.beacons.length;o<n.uBeacons.value.length;o++)n.uBeacons.value[o].set(-999,-999,0);const a=ix();this.bag.push(a.map,a.rough),this.steel=this.std({map:a.map,roughnessMap:a.rough,metalness:.85,roughness:.42,envMap:s,envMapIntensity:.5}),this.darkSteel=this.std({color:1312263,metalness:.6,roughness:.5,envMap:s,envMapIntensity:.3}),this.planSkins(),this.buildFloor(),this.buildWalls(),this.buildDoors(),this.buildLockers(),this.buildTerminals(),this.buildLasers(),this.buildFixtures(),this.buildItems(),this.buildMarkers(),this.buildCameras()}std(t,e=!1){const n=al(new je(t),this.u,{cut:e});return this.bag.push(n),n}keep(t){return this.bag.push(t),t}mesh(t,e,n=!0,s=!0){this.keep(t);const r=new pt(t,e);return r.castShadow=n&&this.q.shadows,r.receiveShadow=s&&this.q.shadows,this.group.add(r),r}k(t,e){return Se(this.w.map,t,e)}isWall(t,e){return this.k(t,e)===Ne}openFloor(t,e){const n=this.k(t,e);return n===zh||n===ri}planSkins(){const t=this.w,e=t.map.w,n=t.map.h,s={0:[["crates",.5],["shelf",.8],["cabinet",1]],1:[["rack",.75],["cabinet",1]],2:[["shelf",.5],["cabinet",.9],["rack",1]],3:[["rack",.5],["crates",.8],["shelf",1]]},r=s[t.def.index]??s[0],a=(l,c)=>t.cameras.some(h=>Math.hypot(h.x-l-.5,h.y-c-.5)<2),o=(l,c)=>{for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++)if(this.k(l+u,c+h)===Mn||this.k(l+u,c+h)===bi)return!0;return!1};for(let l=0;l<n;l++)for(let c=0;c<e;c++)if(this.isWall(c,l))for(const[h,u]of[[0,1],[0,-1],[1,0],[-1,0]]){if(!this.openFloor(c+h,l+u))continue;const d=this.isWall(c-h,l-u),f=this.isWall(c+u,l+h),v=this.isWall(c-u,l-h);if(!d||!f||!v||a(c,l)||o(c,l)||Xe(Math.floor(c/3),Math.floor(l/3),17+t.def.index)>.46||Xe(c,l,23)>.82)continue;const m=Xe(Math.floor(c/3),Math.floor(l/3),29),p=r.find(M=>m<=M[1])?.[0]??"cabinet";this.skins.set(l*e+c,{skin:p,nx:h,ny:u});break}}buildFloor(){const t=this.w,e=tx(t,this.q.floorRes);this.bag.push(e.map,e.rough,e.normal);const n=new Ve(t.map.w,t.map.h);n.rotateX(-Math.PI/2),n.translate(t.map.w/2,0,t.map.h/2);const s=this.std({map:e.map,roughnessMap:e.rough,normalMap:e.normal,normalScale:new at(.8,.8),roughness:1,metalness:.05,envMap:this.env,envMapIntensity:.12}),r=this.mesh(n,s,!1,!0);r.renderOrder=0;const a=this.keep(cx()),o=this.std({map:a,roughness:.6,metalness:.6,envMap:this.env,envMapIntensity:.3,polygonOffset:!0,polygonOffsetFactor:-1}),l=[];for(let c=0;c<t.map.h;c++)for(let h=0;h<t.map.w;h++)this.k(h,c)===ri&&Xe(h,c,61)<.12&&l.push(new at(h,c));if(l.length){const c=this.keep(new Ve(.62,.62).rotateX(-Math.PI/2)),h=this.keep(new pn(c,o,l.length)),u=new Gt;l.forEach((d,f)=>{u.makeTranslation(d.x+.5,.004,d.y+.5),h.setMatrixAt(f,u)}),h.receiveShadow=this.q.shadows,this.group.add(h)}}buildWalls(){const t=this.w,e=t.map.w,n=t.map.h,s=[],r=[],a=[],o=[[],[],[]],l=(S,x,R,k)=>{const D=s.length/3;for(let xt=0;xt<4;xt++)s.push(...x[xt]),r.push(...R),a.push(...k[xt]);const F=x[0],X=x[1],z=x[2],K=X[0]-F[0],W=X[1]-F[1],tt=X[2]-F[2],it=z[0]-F[0],gt=z[1]-F[1],Pt=z[2]-F[2],jt=W*Pt-tt*gt,Y=tt*it-K*Pt,et=K*gt-W*it;jt*R[0]+Y*R[1]+et*R[2]>=0?o[S].push(D,D+1,D+2,D,D+2,D+3):o[S].push(D,D+2,D+1,D,D+3,D+2)},c=t.def.index===1||t.def.index===2,h=.62,u=(S,x,R,k,D,F,X,z,K)=>{const W=[R,0,k];let tt,it;if(R!==0){const et=R>0?S+z:S+X;tt=[et,0,x+D],it=[et,0,x+F]}else{const et=k>0?x+z:x+X;tt=[S+D,0,et],it=[S+F,0,et]}const gt=R!==0?tt[2]:tt[0],Pt=R!==0?it[2]:it[0],jt=et=>et/Re,Y=K?h*Re:Re;l(0,[[tt[0],0,tt[2]],[it[0],0,it[2]],[it[0],Y,it[2]],[tt[0],Y,tt[2]]],W,[[gt,0],[Pt,0],[Pt,jt(Y)],[gt,jt(Y)]]),K&&l(2,[[tt[0],Y,tt[2]],[it[0],Y,it[2]],[it[0],Re,it[2]],[tt[0],Re,tt[2]]],W,[[gt,0],[Pt,0],[Pt,1],[gt,1]])},d=(S,x,R,k)=>{l(1,[[S,Re,x],[R,Re,x],[R,Re,k],[S,Re,k]],[0,1,0],[[S,x],[R,x],[R,k],[S,k]])},f=[],v=[],g=[],m=(S,x)=>S===1?Math.PI/2:S===-1?-Math.PI/2:x===-1?Math.PI:0;for(let S=0;S<n;S++)for(let x=0;x<e;x++){if(!this.isWall(x,S))continue;const R=this.skins.get(S*e+x),k=!this.isWall(x,S-1)&&!this.isWall(x,S+1)&&this.k(x,S-1)!==Mn&&this.k(x,S+1)!==Mn||!this.isWall(x-1,S)&&!this.isWall(x+1,S)&&this.k(x-1,S)!==Mn&&this.k(x+1,S)!==Mn,D=c&&this.isPartition(x,S);if(R){const{nx:F,ny:X}=R;let z=x,K=x+1,W=S,tt=S+1;F===1&&(K=x+.5),F===-1&&(z=x+.5),X===1&&(tt=S+.5),X===-1&&(W=S+.5),d(z,W,K,tt),F!==0?u(x,S,F,0,0,1,F>0?0:.5,F>0?.5:1,!1):u(x,S,0,X,0,1,X>0?0:.5,X>0?.5:1,!1);continue}d(x,S,x+1,S+1);for(const[F,X]of[[0,-1],[0,1],[-1,0],[1,0]]){const z=x+F,K=S+X;if(z<0||K<0||z>=e||K>=n)continue;const W=this.isWall(z,K)?this.skins.get(K*e+z):void 0;if(this.isWall(z,K)&&!W)continue;if(W){const it=F!==0?W.ny:W.nx;if(it===0)continue;const gt=it>0?.5:0,Pt=it>0?1:.5;u(x,S,F,X,gt,Pt,0,1,!1);continue}const tt=D&&k&&this.openFloor(z,K);if(u(x,S,F,X,0,1,0,1,tt),tt){const it=new Gt().compose(new L(x+.5+F*.5,h*Re,S+.5+X*.5),new En().setFromAxisAngle(new L(0,1,0),m(F,X)),new L(1,1,1));g.push(it)}if(this.openFloor(z,K)){const it=new En().setFromAxisAngle(new L(0,1,0),m(F,X));!tt&&Xe(x,S,31+F*3+X)<.32?f.push(new Gt().compose(new L(x+.5+F*.57,Re-.14,S+.5+X*.57),it,new L(1,1,1))):!tt&&Xe(x,S,37+F*5+X)<.08&&v.push(new Gt().compose(new L(x+.5+F*.505,.9,S+.5+X*.505),it,new L(1,1,1)))}}}const p=new Le;p.setAttribute("position",new ce(s,3)),p.setAttribute("normal",new ce(r,3)),p.setAttribute("uv",new ce(a,2));const M=[...o[0],...o[1],...o[2]];p.setIndex(M),p.addGroup(0,o[0].length,0),p.addGroup(o[0].length,o[1].length,1),p.addGroup(o[0].length+o[1].length,o[2].length,2);const _=ex(Re),y=nx(),w=dx();this.bag.push(_.map,_.normal,_.rough,y,w);const T=this.std({map:_.map,normalMap:_.normal,roughness:.92,metalness:0},!0),P=this.std({map:y,roughness:.95,metalness:0,emissive:16777215,emissiveMap:y,emissiveIntensity:.5},!0),C=this.std({map:w,color:6181972,roughness:.22,metalness:0,envMap:this.env,envMapIntensity:.35,emissive:590852,emissiveIntensity:1},!0);if(this.mesh(p,[T,P,C],!0,!0),f.length){const S=new Dt(1,.05,.13),x=new Dt(1,.045,.1);x.translate(0,.04,0),this.keep(S),this.keep(x);const R=this.std({color:853253,roughness:.7}),k=this.keep(new pn(S,this.steel,f.length)),D=this.keep(new pn(x,R,f.length));f.forEach((F,X)=>{k.setMatrixAt(X,F),D.setMatrixAt(X,F)}),k.castShadow=D.castShadow=this.q.shadows,this.group.add(k,D)}if(v.length){const S=this.keep(lx()),x=this.keep(new Ve(.5,.25));x.rotateY(0);const R=this.std({map:S,roughness:.6,metalness:.5,envMap:this.env,envMapIntensity:.3}),k=this.keep(new pn(x,R,v.length));v.forEach((D,F)=>k.setMatrixAt(F,D)),this.group.add(k)}if(g.length){const S=new Dt(1,.05,.05),x=new Dt(.04,(1-h)*Re,.05);x.translate(-.5,(1-h)*Re/2,0),this.keep(S),this.keep(x);const R=this.keep(new pn(S,this.darkSteel,g.length)),k=this.keep(new pn(x,this.darkSteel,g.length));g.forEach((D,F)=>{R.setMatrixAt(F,D),k.setMatrixAt(F,D)}),this.group.add(R,k)}this.buildSkins()}isPartition(t,e){const n=this.w.map.w,s=this.w.map.h;if(t<=0||e<=0||t>=n-1||e>=s-1)return!1;const r=this.openFloor(t,e-1)&&this.openFloor(t,e+1),a=this.openFloor(t-1,e)&&this.openFloor(t+1,e);return r||a}buildSkins(){const t=this.w.map.w,e=new Map;for(const[s,r]of this.skins){const a=s%t,o=Math.floor(s/t),l=r.nx===1?Math.PI/2:r.nx===-1?-Math.PI/2:r.ny===-1?Math.PI:0,c=new Gt().compose(new L(a+.5+r.nx*.25,0,o+.5+r.ny*.25),new En().setFromAxisAngle(new L(0,1,0),l),new L(1,1,1));e.has(r.skin)||e.set(r.skin,[]),e.get(r.skin).push(c)}const n=this.std({color:1508872,roughness:.6,metalness:.5,envMap:this.env,envMapIntensity:.25});for(const[s,r]of e){let a,o;if(s==="rack"){const c=rx();this.bag.push(c.map,c.emissive);const h=this.std({map:c.map,emissiveMap:c.emissive,emissive:16777215,emissiveIntensity:2.2,roughness:.5,metalness:.4});a=new Dt(.92,1.14,.46).translate(0,.57,0),o=[n,n,n,n,h,n]}else if(s==="shelf"){const c=this.keep(ax()),h=this.std({map:c,roughness:.85});a=new Dt(.94,1.08,.44).translate(0,.54,0),o=[n,n,n,n,h,n]}else if(s==="cabinet"){const c=this.keep(ox()),h=this.std({map:c,roughness:.55,metalness:.35,envMap:this.env,envMapIntensity:.3}),u=this.std({color:8485753,roughness:.55,metalness:.35});a=new Dt(.9,.9,.46).translate(0,.45,0),o=[u,u,u,u,h,u]}else{const c=this.keep(Lh(5)),h=this.keep(Lh(9)),u=this.std({map:c,roughness:.8}),d=this.std({map:h,roughness:.8}),f=new Dt(.46,.46,.44).translate(-.24,.23,0),v=new Dt(.46,.46,.44).translate(.24,.23,0),g=new Dt(.5,.42,.42).translate(-.05,.67,0).rotateY(.08);this.keep(f),this.keep(v),this.keep(g);for(const[m,p]of[[f,u],[v,d],[g,u]]){const M=this.keep(new pn(m,p,r.length));r.forEach((_,y)=>M.setMatrixAt(y,_)),M.castShadow=M.receiveShadow=this.q.shadows,this.group.add(M)}continue}this.keep(a);const l=this.keep(new pn(a,o,r.length));r.forEach((c,h)=>l.setMatrixAt(h,c)),l.castShadow=l.receiveShadow=this.q.shadows,this.group.add(l)}}buildDoors(){const t=this.std({map:this.steel.map,color:12298149,roughness:.38,metalness:.8,envMap:this.env,envMapIntensity:.55});this.w.doors.forEach((e,n)=>{const s=this.isWall(e.x-1,e.y)||this.isWall(e.x+1,e.y),r=new fe;r.position.set(e.x+.5,0,e.y+.5),s||(r.rotation.y=Math.PI/2),this.group.add(r);const a=(d,f,v,g,m)=>{this.keep(d);const p=new pt(d,f);return p.position.set(v,g,m),p.castShadow=p.receiveShadow=this.q.shadows,r.add(p),p};a(new Dt(.07,en,.34),this.steel,-.465,en/2,0),a(new Dt(.07,en,.34),this.steel,.465,en/2,0),a(new Dt(1,Re-en,.34),this.darkSteel,0,en+(Re-en)/2,0);const o=a(new Dt(.5,en-.02,.07),t,-.25,en/2,0),l=a(new Dt(.5,en-.02,.07),t,.25,en/2,0);if(e.card){const d=e.card==="red"?11929881:e.card==="blue"?13216168:15365758,f=this.std({color:d,emissive:d,emissiveIntensity:.6,roughness:.5});for(const v of[o,l]){const g=new pt(this.keep(new Dt(.5,.06,.075)),f);g.position.set(0,.18,0),v.add(g)}}const c=this.std({color:656389,emissive:16777215,emissiveIntensity:2.5});a(new Dt(.16,.05,.36),c,0,en+.06,0);const h=this.std({color:525316,emissive:this.pal.locked,emissiveIntensity:1.8}),u=a(new Dt(.9,.05,.09),h,0,.55,0);this.doors.push({i:n,horiz:s,left:o,right:l,lamp:c,bar:u,open:e.open?1:0,x:e.x,y:e.y})})}faceOf(t,e){for(const[n,s]of[[0,1],[0,-1],[1,0],[-1,0]])if(this.openFloor(t+n,e+s))return[n,s];for(const[n,s]of[[0,1],[0,-1],[1,0],[-1,0]])if(!this.isWall(t+n,e+s))return[n,s];return[0,1]}yawFor(t,e){return t===1?Math.PI/2:t===-1?-Math.PI/2:e===-1?Math.PI:0}buildLockers(){const t=this.keep(sx()),e=this.std({map:t,roughness:.55,metalness:.45,envMap:this.env,envMapIntensity:.3}),n=this.std({color:2754828,roughness:.55,metalness:.45,envMap:this.env,envMapIntensity:.3}),s=this.keep(new Dt(.84,1.18,.64).translate(0,.59,0));for(const r of this.w.map.lockers){const[a,o]=this.faceOf(r.x,r.y),l=new fe;l.position.set(r.x+.5,0,r.y+.5),l.rotation.y=this.yawFor(a,o);const c=new pt(s,[n,n,n,n,e,n]);c.castShadow=c.receiveShadow=this.q.shadows,l.add(c);const h=this.std({color:328452,emissive:16513784,emissiveIntensity:0}),u=new pt(this.keep(new Dt(.012,1.08,.01)),h);u.position.set(0,.6,.325);const d=new pt(this.keep(new Dt(.8,.012,.01)),h);d.position.set(0,1.15,.325);const f=d.clone();f.position.y=.05,l.add(u,d,f);const v=this.keep(new Dt(.84,.02,.03)),g=this.keep(new Dt(.03,.02,.64));for(const[m,p,M]of[[v,0,.305],[v,0,-.305],[g,.405,0],[g,-.405,0]]){const _=new pt(m,h);_.position.set(p,1.19,M),l.add(_)}this.group.add(l),this.lockers.push({x:r.x,y:r.y,seam:h,fx:a,fy:o})}}buildTerminals(){const t=this.std({color:1836809,roughness:.7,metalness:.1}),e=this.std({color:2820620,roughness:.5,metalness:.1}),n=this.std({color:853253,roughness:.4,metalness:.3});this.w.terminals.forEach((s,r)=>{const[a,o]=this.faceOf(s.x,s.y),l=new fe;l.position.set(s.x+.5,0,s.y+.5),l.rotation.y=this.yawFor(a,o),this.group.add(l);const c=(g,m,p,M,_,y=0)=>{this.keep(g);const w=new pt(g,m);return w.position.set(p,M,_),w.rotation.x=y,w.castShadow=w.receiveShadow=this.q.shadows,l.add(w),w};c(new Dt(.94,.7,.6),t,0,.35,-.05),c(new Dt(.98,.04,.66),e,0,.72,-.04),c(new Dt(.42,.015,.14),n,0,.75,.14),c(new Dt(.06,.16,.06),n,0,.82,-.14),c(new Dt(.56,.36,.04),n,0,1.06,-.12,-.18);const[h,u]=ee(256,160),d=this.keep(new fa(h));d.colorSpace=Ce;const f=this.std({color:197379,emissive:16777215,emissiveMap:d,emissiveIntensity:1.2,roughness:.5});c(new Ve(.5,.31),f,0,1.06,-.098,-.18);const v=this.std({color:525316,emissive:16250353,emissiveIntensity:.7});c(new Dt(.1,.02,.07),v,.36,.75,.12),this.terminals.push({i:r,ctx:u,tex:d,sig:"",screen:f})})}drawScreen(t,e,n){const s=e.terminals[t.i],r=e.puzzle?.terminal===t.i,a=`${Vs()}|${s.done?"done":s.lockT>0?`lock${Math.ceil(s.lockT)}`:r?`run${Math.floor(n*4)}`:"idle"}`;if(a===t.sig)return;t.sig=a;const o=t.ctx,l=s.done?ve.wine:s.lockT>0?ve.blush:r?ve.ember:"#24080B";o.fillStyle=s.lockT>0?"#5A1218":"#8F6F6C",o.fillRect(0,0,256,160),o.fillStyle="rgba(21, 6, 7, 0.16)";for(let h=-160;h<256;h+=7)o.beginPath(),o.moveTo(h,160),o.lineTo(h+160,0),o.lineTo(h+161.2,0),o.lineTo(h+1.2,160),o.fill();o.strokeStyle=s.lockT>0?ve.red:"rgba(36, 8, 11, 0.75)",o.lineWidth=3,o.strokeRect(5,5,246,150),o.setLineDash([5,4]),o.lineWidth=1,o.strokeRect(11,11,234,138),o.setLineDash([]),o.fillStyle=l,o.font=ls('700 17px "Zilla Slab", Georgia, serif'),o.fillText(Q("puzzle.plateTitle",{id:s.id}),20,32),o.font=ls('600 13px "IBM Plex Mono", monospace'),o.globalAlpha=.85,o.fillText(gl(s.def.label),20,52,216),o.globalAlpha=1,o.font=ls('700 25px "Zilla Slab", Georgia, serif');const c=s.done?Q("puzzle.plate.complete"):s.lockT>0?Q("puzzle.plate.locked",{secs:Math.ceil(s.lockT)}):Q(r?"puzzle.plate.open":"puzzle.plate.standby");o.fillText(c,20,94,216),o.globalAlpha=.5;for(let h=0;h<4;h++)o.fillRect(20,112+h*8,40+(h*53+(r?Math.floor(n*6)*17:0))%170,2);o.globalAlpha=1,t.tex.needsUpdate=!0}buildLasers(){const t=this.keep(new Ve(1,1)),e=this.keep(new me({transparent:!0,depthWrite:!1,blending:Tn,side:qe,uniforms:{uColor:{value:this.pal.locked.clone()},uFlick:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uColor; uniform float uFlick; varying vec2 vUv;
        void main(){ float y = vUv.y; float a = 0.0;
          a += exp(-pow((y - 0.22) * 22.0, 2.0)); a += exp(-pow((y - 0.5) * 22.0, 2.0)); a += exp(-pow((y - 0.78) * 22.0, 2.0));
          a = a * 0.5 + exp(-pow((y - 0.5) * 2.6, 2.0)) * 0.12;
          float ends = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);
          gl_FragColor = vec4(uColor * a * ends * uFlick * 0.55, 1.0); }`})),n=this.keep(new me({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:this.pal.locked.clone()}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; varying vec2 vUv; void main(){ float d = step(0.5, fract(vUv.x * 8.0)); gl_FragColor = vec4(uColor, 0.35 * d); }"})),s=this.keep(new Ei({color:this.pal.locked.clone().multiplyScalar(1.8)})),r=this.keep(new Dt(1,.014,.014)),a=this.keep(new Dt(.1,.96,.16).translate(0,.48,0)),o=this.keep(new Dt(.11,.03,.06));this.w.lasers.forEach((l,c)=>{const h=this.laserRuns(l.cells),u=new fe;this.group.add(u);const d=[],f=[],v=this.std({color:328451,emissive:this.pal.locked,emissiveIntensity:2});for(const g of h){const m=g.horiz?g.x1-g.x0+1:g.y1-g.y0+1,p=g.horiz?(g.x0+g.x1+1)/2:g.x0+.5,M=g.horiz?g.y0+.5:(g.y0+g.y1+1)/2,_=g.horiz?0:Math.PI/2;for(const w of[.22,.5,.78]){const T=new pt(r,s);T.scale.x=m,T.position.set(p,w,M),T.rotation.y=_,u.add(T)}if(this.q.haze){const w=new pt(t,e);w.scale.set(m,1,1),w.position.set(p,.5,M),w.rotation.y=_,w.renderOrder=6,this.group.add(w),d.push(w);const T=w.clone();T.rotation.y=_,T.rotateX(Math.PI/2),T.scale.set(m,.5,1),T.position.y=.012,this.group.add(T),d.push(T)}const y=new pt(this.keep(new Ve(1,.05)),n);y.scale.x=m,y.rotation.set(-Math.PI/2,0,-_),y.position.set(p,.01,M),this.group.add(y),f.push(y);for(const w of[-1,1]){const T=g.horiz?p+w*(m/2-.05):p,P=g.horiz?M:M+w*(m/2-.05),C=new pt(a,this.darkSteel);C.position.set(T,0,P),C.rotation.y=_,C.castShadow=this.q.shadows,this.group.add(C);const S=new pt(o,v);S.position.set(T,.93,P),S.rotation.y=_,this.group.add(S)}}this.lasers.push({i:c,beams:u,haze:d,ghost:f,leds:v})})}laserRuns(t){const e=new Set(t.map(r=>`${r.x},${r.y}`)),n=new Set,s=[];for(const r of t){const a=`${r.x},${r.y}`;if(n.has(a))continue;const o=e.has(`${r.x+1},${r.y}`)||e.has(`${r.x-1},${r.y}`),l=e.has(`${r.x},${r.y+1}`)||e.has(`${r.x},${r.y-1}`),c=o||!l&&(this.isWall(r.x-1,r.y)||this.isWall(r.x+1,r.y));let h=r.x,u=r.x,d=r.y,f=r.y;if(c){for(;e.has(`${h-1},${r.y}`);)h--;for(;e.has(`${u+1},${r.y}`);)u++;for(let v=h;v<=u;v++)n.add(`${v},${r.y}`)}else{for(;e.has(`${r.x},${d-1}`);)d--;for(;e.has(`${r.x},${f+1}`);)f++;for(let v=d;v<=f;v++)n.add(`${r.x},${v}`)}s.push({x0:h,y0:d,x1:u,y1:f,horiz:c})}return s}buildFixtures(){const t=this.bake.fixtures,e=this.keep(new Dt(.98,.045,.16)),n=this.keep(new Dt(.9,.025,.08).translate(0,.03,0)),s=this.std({color:1508872,roughness:.5,metalness:.6});this.fixtureMat=this.keep(new je({color:197379,emissive:16513784,emissiveIntensity:2.6}));const r=this.keep(new pn(e,s,t.length)),a=this.keep(new pn(n,this.fixtureMat,t.length)),o=new Gt,l=new En;t.forEach((h,u)=>{l.setFromAxisAngle(new L(0,1,0),h.horiz?0:Math.PI/2),o.compose(new L(h.x,qs,h.y),l,new L(1,1,1)),r.setMatrixAt(u,o),a.setMatrixAt(u,o),a.setColorAt(u,h.warm?new Mt(1,.86,.8):new Mt(1,1,1))}),this.group.add(r,a),this.fixHousing=r,this.fixTube=a;const c=this.bake.beacons;if(this.beaconMat=this.keep(new je({color:590852,emissive:14945569,emissiveIntensity:0,roughness:.3})),c.length){const h=this.keep(new nn(.07,.09,.11,12)),u=this.keep(new pn(h,this.beaconMat,c.length));c.forEach((d,f)=>{o.makeTranslation(d.x+.35,qs+.02,d.y),u.setMatrixAt(f,o)}),this.group.add(u),this.beaconMesh=u}}buildItems(){this.w.items.forEach((t,e)=>{let n;if(t.kind==="card"){const s=t.card==="red"?11929881:t.card==="blue"?13216168:15365758,r=new fe,a=new pt(this.keep(new Dt(.3,.012,.19)),this.std({color:s,emissive:s,emissiveIntensity:.9,roughness:.35})),o=new pt(this.keep(new Dt(.06,.014,.05)),this.std({color:15297396,metalness:.9,roughness:.3,envMap:this.env,envMapIntensity:.6}));o.position.set(-.07,.002,.02),r.add(a,o),r.rotation.z=.5,n=r}else if(t.kind==="energy"){const s=new fe,r=new pt(this.keep(new nn(.075,.075,.22,14)),this.std({color:1508872,metalness:.7,roughness:.4,envMap:this.env,envMapIntensity:.5})),a=new pt(this.keep(new nn(.078,.078,.06,14)),this.std({color:787717,emissive:14931152,emissiveIntensity:2.2}));s.add(r,a),n=s}else{const s=new pt(this.keep(new nn(.15,.15,.07,6)),this.std({color:721925,emissive:15297396,emissiveIntensity:1.6,roughness:.3}));s.rotation.x=Math.PI/2,n=s}n.position.set(t.x+.5,.42,t.y+.5),this.group.add(n),this.items.push({i:e,mesh:n,base:.42})})}buildMarkers(){const t=this.w,e=this.keep(hx());this.exitMat=this.keep(new Ei({map:e,color:2295819,transparent:!0,depthWrite:!1,blending:Tn}));const n=new pt(this.keep(new Ve(.92,.92).rotateX(-Math.PI/2)),this.exitMat);n.position.set(t.map.exit.x+.5,.012,t.map.exit.y+.5),this.group.add(n);const s=this.keep(new me({transparent:!0,depthWrite:!1,blending:Tn,side:qe,uniforms:{uColor:{value:this.pal.ok.clone()}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; varying vec2 vUv; void main(){ float a = pow(1.0 - vUv.y, 2.0) * 0.45; gl_FragColor = vec4(uColor * a, 1.0); }"}));this.exitColumn=new pt(this.keep(new nn(.42,.42,1.6,20,1,!0).translate(0,.8,0)),s),this.exitColumn.position.set(t.map.exit.x+.5,0,t.map.exit.y+.5),this.exitColumn.visible=!1,this.group.add(this.exitColumn);const r=this.keep(ux());for(const a of t.checkpoints){const o=this.keep(new Ei({map:r,color:4204329,transparent:!0,depthWrite:!1,blending:Tn})),l=new pt(this.keep(new Ve(.6,.6).rotateX(-Math.PI/2)),o);l.position.set(a.x+.5,.011,a.y+.5),this.group.add(l),this.checkpoints.push(o)}}buildCameras(){const t=this.w,e=this.std({color:15459294,roughness:.45,metalness:.2});t.cameras.forEach((n,s)=>{const r=-Math.cos(n.baseDir),a=-Math.sin(n.baseDir);let o=.3;for(let _=.05;_<1.6;_+=.05)if(this.isWall(Math.floor(n.x+r*_),Math.floor(n.y+a*_))){o=_;break}const l=1.08,c=new fe;c.position.set(n.x,l,n.y),this.group.add(c);const h=new pt(this.keep(new Dt(o,.04,.04).translate(o/2,0,0)),this.darkSteel);h.rotation.y=-Math.atan2(a,r),h.castShadow=this.q.shadows,c.add(h);const u=new pt(this.keep(new Dt(.03,.16,.12)),this.darkSteel);u.position.set(r*o,0,a*o),u.rotation.y=-Math.atan2(a,r),c.add(u);const d=new fe;c.add(d);const f=new pt(this.keep(new Dt(.28,.11,.12)),e);f.position.x=.06,f.rotation.z=-.25,f.castShadow=this.q.shadows,d.add(f);const v=new pt(this.keep(new Dt(.3,.015,.15)),this.darkSteel);v.position.set(.07,.065,0),v.rotation.z=-.25,d.add(v);const g=new pt(this.keep(new nn(.035,.04,.03,14)),this.std({color:328452,roughness:.05,metalness:.4,envMap:this.env,envMapIntensity:1}));g.rotation.z=Math.PI/2-.25,g.position.set(.2,-.035,0),d.add(g);const m=this.std({color:394244,emissive:this.pal.alert,emissiveIntensity:2}),p=new pt(this.keep(new ei(.014,8,6)),m);p.position.set(.17,.03,.05),d.add(p);const M=new Me;M.position.set(.22,-.045,0),d.add(M),this.cams.push({i:s,yaw:d,led:m,lensPos:M})})}updateFixtures(t,e,n){let s=-1;if(n||this.bake.fixtures.forEach((l,c)=>{Math.abs(l.x-t)<1.1&&e-l.y<1.3&&e-l.y>-.9&&(s=c)}),s===this.fixHidden||!this.fixHousing||!this.fixTube)return;const r=new Gt,a=new En,o=(l,c)=>{const h=this.bake.fixtures[l];a.setFromAxisAngle(new L(0,1,0),h.horiz?0:Math.PI/2),r.compose(new L(h.x,qs,h.y),a,new L(c,c,c)),this.fixHousing.setMatrixAt(l,r),this.fixTube.setMatrixAt(l,r)};this.fixHidden>=0&&o(this.fixHidden,1),s>=0&&o(s,1e-4),this.fixHousing.instanceMatrix.needsUpdate=!0,this.fixTube.instanceMatrix.needsUpdate=!0,this.fixHidden=s}update(t,e,n,s,r,a=!1){this.updateFixtures(t.player.x,t.player.y,a||t.player.hidden);for(const c of this.doors){const h=t.doors[c.i],u=h.open?1:0;c.open+=(u-c.open)*(1-Math.exp(-e*9)),e===0&&(c.open=u);const d=c.open*.47;c.left.position.x=-.25-d,c.right.position.x=.25+d,c.lamp.emissive.copy(h.locked?r.locked:r.amber),c.lamp.emissiveIntensity=h.locked?2.4:1.2,c.bar.visible=h.locked&&c.open<.1}const o=s?1:.88+.12*Math.sin(n*41)*Math.sin(n*13);for(const c of this.lasers){const h=t.lasers[c.i];c.beams.visible=h.active;for(const u of c.haze)u.visible=h.active,u.material.uniforms.uFlick.value=o;for(const u of c.ghost)u.visible=!h.active;c.leds.emissiveIntensity=h.active?2.4:s||Math.floor(n*2)%2===0?.6:.15,c.leds.emissive.copy(h.active?r.locked:r.amber)}for(const c of this.terminals)this.drawScreen(c,t,n);for(const c of this.lockers){const h=t.player.hidden&&Math.floor(t.player.x)===c.x&&Math.floor(t.player.y)===c.y;c.seam.emissiveIntensity=h?s?2.2:1.8+.5*Math.sin(n*3):0}for(const c of this.items){const h=t.items[c.i];c.mesh.visible=!h.taken,s||(c.mesh.rotation.y=n*1.4,c.mesh.position.y=c.base+Math.sin(n*2.4+h.x)*.04)}const l=t.def.objectives.filter(c=>c.id!=="extract"&&!c.optional).every(c=>t.objectives[c.id]);this.exitMat.color.copy(l?r.ok:new Mt(2295819)),this.exitColumn.visible=l,t.checkpoints.forEach((c,h)=>{this.checkpoints[h]&&this.checkpoints[h].color.copy(c.hit?r.ok:new Mt(4204329))}),this.cams.forEach(c=>{const h=t.cameras[c.i];c.yaw.rotation.y=-h.dir;const u=h.loopT>0,d=s||Math.floor(n*2.5)%2===0;c.led.emissive.copy(u?new Mt(6379607):(h.trackT>0,r.alert)),c.led.emissiveIntensity=u?.5:d?2.6:.2})}dispose(){this.group.removeFromParent();for(const t of this.bag)t.dispose();this.bag.length=0}}function Tx(i,t){const e=i.onBeforeCompile;i.onBeforeCompile=(n,s)=>{e.call(i,n,s),n.uniforms.uRimCol=t,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRimCol;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float fr = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 2.2); totalEmissiveRadiance += uRimCol * fr; }`)},i.customProgramCacheKey=()=>"bake-0-rim"}function Ur(i,t,e,n){const s=new Ul(i,t,4,10);n.push(s);const r=new pt(s,e);return r.castShadow=!0,r}function mi(i,t,e,n,s){const r=new Dt(i,t,e);s.push(r);const a=new pt(r,n);return a.castShadow=!0,a}function $u(i,t,e){const n=[],s=(C,S,x,R=0)=>{const k=fx(C,x);n.push(k);const D=al(new je({map:k,roughness:S,metalness:R}),t);return e&&Tx(D,e),n.push(D),D},r=s(i.suit,.85,1),a=s(i.accent,.7,2),o=s(i.skin,.6,3),l=new fe,c=new fe;c.scale.setScalar(1.2),l.add(c);const h=new fe;h.position.y=.42,c.add(h);const u=C=>{const S=new fe;S.position.set(0,0,C*.075);const x=Ur(.055,.3,a,n);x.position.y=-.2,S.add(x);const R=mi(.13,.05,.08,a,n);return R.position.set(.03,-.39,0),S.add(R),h.add(S),S},d=u(-1),f=u(1),v=new fe;h.add(v);const g=Ur(.12,.2,r,n);if(g.position.y=.22,g.scale.set(.85,1,1.3),v.add(g),i.band){const C=al(new je({color:14876694,emissive:7476509,emissiveIntensity:.6,roughness:.35,metalness:.1}),t);n.push(C);const S=mi(.215,.035,.32,C,n);S.position.y=.27,v.add(S);const x=mi(.215,.025,.3,C,n);x.position.y=.12,v.add(x)}if(i.pack){const C=mi(.13,.27,.24,a,n);C.position.set(-.15,.24,0),v.add(C);const S=Ur(.04,.16,r,n);S.rotation.x=Math.PI/2,S.position.set(-.15,.4,0),v.add(S)}const m=new fe;m.position.y=.49,v.add(m);const p=new pt(new ei(.085,14,10),o);n.push(p.geometry),p.castShadow=!0,m.add(p);let M=null,_=null;if(i.headgear==="hood"){const C=new pt(new ei(.098,14,10,Math.PI*.15,Math.PI*1.7),r);n.push(C.geometry),C.rotation.y=Math.PI,C.castShadow=!0,m.add(C);const S=new je({color:525316,emissive:15855079,emissiveIntensity:1.4,roughness:.2});n.push(S);const x=mi(.03,.028,.12,S,n);x.position.set(.075,.012,0),m.add(x)}else if(i.headgear==="cap"){const C=new pt(new nn(.088,.09,.05,14),a);n.push(C.geometry),C.position.y=.055,m.add(C);const S=mi(.07,.012,.12,a,n);S.position.set(.08,.035,0),m.add(S)}else{const C=new pt(new ei(.102,14,8,0,Math.PI*2,0,Math.PI*.55),a);n.push(C.geometry),C.position.y=.012,C.castShadow=!0,m.add(C);const S=new je({color:721925,roughness:.15,metalness:.6});n.push(S);const x=mi(.02,.03,.13,S,n);x.position.set(.085,0,0),m.add(x)}const y=new fe;y.position.y=0,v.add(y);const w=(C,S)=>{const x=new fe;x.position.set(0,.34,C*.165);const R=Ur(.04,.24,r,n);R.position.y=-.16,x.add(R);const k=new pt(new ei(.035,8,6),o);return n.push(k.geometry),k.position.y=-.31,x.add(k),S.add(x),x},T=w(-1,v),P=w(1,y);if(i.flashlight){const C=new je({color:1049862,roughness:.4,metalness:.7});n.push(C);const S=new pt(new nn(.022,.03,.15,10),C);n.push(S.geometry),S.rotation.z=-Math.PI/2,S.position.set(.06,0,0),_=new fe,_.position.set(0,-.31,0),_.add(S),P.add(_);const x=new je({color:16777215,emissive:15981007,emissiveIntensity:3,roughness:.1});n.push(x),M=new pt(new Nl(.028,12),x),n.push(M.geometry),M.rotation.y=Math.PI/2,M.position.set(.136,0,0),_.add(M)}return{root:l,body:c,hips:h,torso:v,head:m,aim:y,legL:d,legR:f,armL:T,armR:P,lens:M,torch:_,phase:0,px:0,py:0,yaw:0,sneak:0,alert:0,init:!1,disposables:n}}function Ax(i,t){return $u({suit:"#B9B0A9",accent:"#4A3536",skin:"#D3B9B7",headgear:"hood",band:!1,pack:!0,flashlight:!1},i,t)}function wx(i,t){const e=[{suit:"#5A1A20",accent:"#24080B",skin:"#AF7D7E",headgear:"cap",band:!0,pack:!1,flashlight:!0},{suit:"#4A2224",accent:"#1C0709",skin:"#6E4546",headgear:"helmet",band:!0,pack:!1,flashlight:!0}];return $u(e[t%e.length],i,null)}function io(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Uh(i,t,e,n,s,r){i.init||(i.px=t,i.py=e,i.yaw=n.face,i.init=!0);const a=t-i.px,o=e-i.py,l=Math.hypot(a,o);i.px=t,i.py=e;const c=s>0?l/s:0,h=c>.2&&l<1,u=h&&n.headLead?Math.atan2(o,a):n.face,d=1-Math.exp(-s*(h?10:6));i.yaw=io(i.yaw+io(u-i.yaw)*d),l>1&&(i.yaw=n.face);const f=Math.max(-1.3,Math.min(1.3,io(n.face-i.yaw)));i.root.position.set(t,0,e),i.root.rotation.y=-i.yaw,i.head.rotation.y=-f,i.aim.rotation.y=-f*.9;const v=1-Math.exp(-s*8);i.sneak+=((n.sneak?1:0)-i.sneak)*v,i.alert+=((n.alert?1:0)-i.alert)*(1-Math.exp(-s*6));const g=Math.min(1,c/2.6)*(h?1:0);l<1&&(i.phase+=l/(.62-i.sneak*.18)*Math.PI);const m=r?0:Math.sin(i.phase),p=.62*g*(1-i.sneak*.4);i.legL.rotation.z=m*p+i.sneak*.35,i.legR.rotation.z=-m*p+i.sneak*.35,i.legL.scale.y=i.legR.scale.y=1-i.sneak*.18,i.hips.position.y=.42-i.sneak*.1+(r?0:Math.abs(Math.cos(i.phase))*.02*g),i.torso.rotation.z=-(.06*g+i.sneak*.42+i.alert*.16),i.head.rotation.z=i.sneak*.3+(n.suspicious?.12:0);const M=m*.5*g;i.armL.rotation.z=-M*(1-i.alert)+i.alert*1.25+i.sneak*.5;const _=i.lens?.95:0;i.armR.rotation.z=M*(1-_)+_*(.95+i.alert*.45)+i.sneak*.4,i.armL.rotation.x=-.08,i.armR.rotation.x=.08,i.torch&&(i.torch.rotation.z=-i.armR.rotation.z-i.torso.rotation.z-.12)}function Nh(i){for(const t of i.disposables)t.dispose();i.root.removeFromParent()}const is=36,Oh=`
attribute float aR;
attribute float aT;
attribute float aRim;
varying float vR;
varying float vT;
varying float vRim;
varying vec2 vW;
void main() {
  vR = aR; vT = aT; vRim = aRim;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Fh=`
uniform vec3 uColor;
uniform float uFill;
uniform float uEdgeA;
uniform float uPattern;   // 0 none, 1 diagonal, 2 cross, 3 dots
uniform float uEdgeStyle; // 0 solid thin, 1 dashed, 2 solid thick, 3 dotted
uniform float uRange;
uniform float uFov;
uniform float uShadowR;
uniform float uLight;     // additive soft light mode (Low quality)
varying float vR;
varying float vT;
varying float vRim;
varying vec2 vW;
void main() {
  float dist = vR * uRange;
  if (uLight > 0.5) {
    float fall = pow(1.0 - clamp(vR, 0.0, 1.0), 1.3);
    float side = smoothstep(0.0, 0.12, min(vT, 1.0 - vT));
    gl_FragColor = vec4(uColor * fall * side * 0.55, 1.0);
    return;
  }
  float fade = mix(1.0, 0.25, vR);
  float a = uFill * fade;
  float pat = 0.0;
  vec2 p = vW * 3.2;
  if (uPattern > 0.5 && uPattern < 1.5) pat = step(0.72, fract(p.x + p.y));
  else if (uPattern > 1.5 && uPattern < 2.5) pat = max(step(0.78, fract(p.x + p.y)), step(0.78, fract(p.x - p.y)));
  else if (uPattern > 2.5) pat = step(length(fract(p) - 0.5), 0.13);
  a += pat * 0.1 * fade;
  // side edges (angular), measured in world units
  float sideW = min(vT, 1.0 - vT) * uFov * max(dist, 0.001);
  float thick = uEdgeStyle > 1.5 && uEdgeStyle < 2.5 ? 0.075 : 0.04;
  float edge = 1.0 - smoothstep(thick * 0.6, thick, sideW);
  float rimDist = (1.0 - vRim) * dist / max(vRim, 0.01);
  float rim = 1.0 - smoothstep(0.025, 0.05, rimDist);
  edge = max(edge, rim * 0.8);
  if (uEdgeStyle > 0.5 && uEdgeStyle < 1.5) edge *= step(0.45, fract(dist * 2.4 + vT * 6.0));
  if (uEdgeStyle > 2.5) edge *= step(0.6, fract(dist * 4.0 + vT * 12.0));
  // dotted arc at the shadow sight range
  float arc = (1.0 - smoothstep(0.015, 0.035, abs(dist - uShadowR))) * step(0.5, fract(vT * 18.0));
  a = max(a, edge * uEdgeA);
  a = max(a, arc * uEdgeA * 0.6);
  gl_FragColor = vec4(uColor, a);
}
`;class kh{constructor(){H(this,"mesh");H(this,"light");H(this,"mat");H(this,"lightMat");H(this,"pos");H(this,"r");H(this,"rim");H(this,"geo");const t=is+2;this.pos=new Float32Array(t*3),this.r=new Float32Array(t),this.rim=new Float32Array(t);const e=new Float32Array(t);e[0]=.5;for(let a=0;a<=is;a++)e[a+1]=a/is,this.rim[a+1]=1;const n=[];for(let a=1;a<=is;a++)n.push(0,a+1,a);const s=new Le;s.setAttribute("position",new Oe(this.pos,3).setUsage(Ec)),s.setAttribute("aR",new Oe(this.r,1).setUsage(Ec)),s.setAttribute("aT",new Oe(e,1)),s.setAttribute("aRim",new Oe(this.rim,1)),s.setIndex(n),s.boundingSphere=new Pi(new L,1e4),this.geo=s;const r=()=>({uColor:{value:new Mt(1,1,1)},uFill:{value:.1},uEdgeA:{value:.5},uPattern:{value:0},uEdgeStyle:{value:0},uRange:{value:7},uFov:{value:1.2},uShadowR:{value:2.8},uLight:{value:0}});this.mat=new me({vertexShader:Oh,fragmentShader:Fh,uniforms:r(),transparent:!0,depthWrite:!1,side:qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.lightMat=new me({vertexShader:Oh,fragmentShader:Fh,uniforms:r(),transparent:!0,depthWrite:!1,side:qe,blending:Tn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.lightMat.uniforms.uLight.value=1,this.mesh=new pt(s,this.mat),this.mesh.renderOrder=3,this.mesh.frustumCulled=!1,this.light=new pt(s,this.lightMat),this.light.renderOrder=2,this.light.frustumCulled=!1}update(t,e,n,s,r,a,o,l,c){const h=this.pos;h[0]=e,h[1]=.025,h[2]=n,this.r[0]=0;for(let d=0;d<=is;d++){const f=s-r/2+r*d/is,v=Math.cos(f),g=Math.sin(f);let m=0;for(;m<a&&!aa(t,Math.floor(e+v*m),Math.floor(n+g*m));m+=.12);m=Math.min(m,a);const p=(d+1)*3;h[p]=e+v*m,h[p+1]=.025,h[p+2]=n+g*m,this.r[d+1]=m/a}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aR.needsUpdate=!0;const u=this.mat.uniforms;if(u.uColor.value.copy(l.color),u.uFill.value=l.fill,u.uEdgeA.value=l.edge,u.uPattern.value=l.pattern,u.uEdgeStyle.value=l.edgeStyle,u.uRange.value=a,u.uFov.value=r,u.uShadowR.value=o,c){const d=this.lightMat.uniforms;d.uColor.value.copy(c),d.uRange.value=a,d.uFov.value=r}}dispose(){this.geo.dispose(),this.mat.dispose(),this.lightMat.dispose()}}const Rx="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",Cx=`
uniform vec3 uColor;
uniform float uAlpha;
uniform float uR0;
uniform float uR1;
uniform float uDashN;
uniform float uRot;
uniform float uProg;
uniform float uRays;
varying vec2 vUv;
const float TAU = 6.2831853;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float a = atan(p.y, p.x) / TAU + 0.5;
  float aa = fwidth(r) * 1.2;
  float ring = smoothstep(uR0 - aa, uR0 + aa, r) * (1.0 - smoothstep(uR1 - aa, uR1 + aa, r));
  if (uDashN > 0.5) ring *= step(0.45, fract(a * uDashN + uRot));
  if (uProg < 0.999) ring *= step(a, uProg);
  float rays = 0.0;
  if (uRays > 0.5) {
    float t = fract(a * uRays + 0.125 * step(1.5, uRays) * step(uRays, 2.5));
    float d0 = min(t, 1.0 - t) * TAU / uRays * r;
    rays = (1.0 - smoothstep(0.018, 0.03, d0)) * step(uR1 + 0.1, r) * (1.0 - step(0.97, r));
  }
  float v = max(ring, rays);
  if (v < 0.01) discard;
  gl_FragColor = vec4(uColor, v * uAlpha);
}
`;function Nr(i=!1){return new me({vertexShader:Rx,fragmentShader:Cx,transparent:!0,depthWrite:!1,blending:i?Tn:Si,uniforms:{uColor:{value:new Mt(1,1,1)},uAlpha:{value:1},uR0:{value:.55},uR1:{value:.62},uDashN:{value:0},uRot:{value:0},uProg:{value:1},uRays:{value:0}}})}function Or(i,t,e){const n=new pt(e,t);return n.scale.setScalar(i),n.renderOrder=4,n.frustumCulled=!1,n}function Px(){return new Ve(2,2).rotateX(-Math.PI/2)}const Lx=12,Dx=new Mt(1,.9,.84),Ix=new Mt(1,.74,.72),Ux=new Mt(1,.16,.18),Nx=60*Math.PI/180;class Bh{constructor(t){H(this,"mesh");H(this,"mat");this.mat=new me({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uFill:{value:0},uColor:{value:new Mt},uThresh:{value:yt.SUS_THRESHOLD/100}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform float uFill; uniform vec3 uColor; uniform float uThresh; varying vec2 vUv;
        void main(){
          vec2 px = vUv * vec2(120.0, 14.0);
          bool border = px.x < 1.5 || px.x > 118.5 || px.y < 1.5 || px.y > 12.5;
          vec3 c = vec3(0.08, 0.024, 0.027); float a = 0.85;
          if (vUv.x < uFill && !border) c = uColor;
          if (abs(vUv.x - uThresh) < 0.012) { c = vec3(1.0); }
          if (border) c = vec3(0.83, 0.73, 0.72);
          gl_FragColor = vec4(c, a); }`}),this.mesh=new pt(t,this.mat),this.mesh.renderOrder=20,this.mesh.frustumCulled=!1}dispose(){this.mat.dispose()}}class Ox{constructor(){H(this,"sprite");H(this,"ctx");H(this,"tex");H(this,"text","\0");const[t,e]=ee(256,64);this.ctx=e,this.tex=new fa(t),this.tex.colorSpace=Ce;const n=new Pl({map:this.tex,depthTest:!1,transparent:!0});this.sprite=new ku(n),this.sprite.scale.set(1.3,.325,1),this.sprite.renderOrder=21}set(t){if(t===this.text)return;this.text=t;const e=this.ctx;if(e.clearRect(0,0,256,64),!t){this.tex.needsUpdate=!0,this.sprite.visible=!1;return}this.sprite.visible=!0,e.font=ls('700 30px "Zilla Slab", Georgia, serif');const n=e.measureText(t).width;e.fillStyle="rgba(10, 4, 4,0.86)",e.fillRect(128-n/2-12,10,n+24,44),e.fillStyle="#f6f3ef",e.textAlign="center",e.textBaseline="middle",e.fillText(t,128,33),this.tex.needsUpdate=!0}dispose(){this.tex.dispose(),this.sprite.material.dispose()}}function Fx(i,t){const[e,n]=ee(96,96),s=`#${t.getHexString()}`;if(n.lineWidth=7,n.strokeStyle=s,n.fillStyle=s,n.font='700 50px "Zilla Slab", Georgia, serif',n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(3, 3, 3,0.9)",n.shadowBlur=8,i==="suspicious")n.beginPath(),n.moveTo(48,10),n.lineTo(88,82),n.lineTo(8,82),n.closePath(),n.fillStyle="rgba(10, 4, 4,0.85)",n.fill(),n.stroke(),n.fillStyle=s,n.shadowBlur=0,n.fillText("?",48,60);else if(i==="alert")n.beginPath(),n.moveTo(48,6),n.lineTo(90,48),n.lineTo(48,90),n.lineTo(6,48),n.closePath(),n.fill(),n.fillStyle="#0a0404",n.shadowBlur=0,n.fillText("!",48,50);else if(i==="search"){n.beginPath(),n.arc(48,48,34,0,Math.PI*2),n.fillStyle="rgba(10, 4, 4,0.85)",n.fill(),n.stroke(),n.fillStyle=s,n.shadowBlur=0;for(const a of[30,48,66])n.beginPath(),n.arc(a,48,5.5,0,Math.PI*2),n.fill()}const r=new fa(e);return r.colorSpace=Ce,r}class kx{constructor(t,e={}){H(this,"kind","3d");H(this,"detected");H(this,"canvas");H(this,"renderer");H(this,"scene",new Ou);H(this,"camera",new We(38,1,.1,160));H(this,"composer",null);H(this,"bloom",null);H(this,"q");H(this,"u",mx());H(this,"env",null);H(this,"pmrem");H(this,"hemi");H(this,"level",null);H(this,"def",null);H(this,"dyn",new fe);H(this,"player",null);H(this,"rim",{value:new Mt(.16,.14,.13)});H(this,"guards",[]);H(this,"camsV",[]);H(this,"icons",new Map);H(this,"barGeo",new Ve(.8,.095));H(this,"ringGeo",Px());H(this,"visRing");H(this,"visMat",Nr(!0));H(this,"focusRing");H(this,"focusMat",Nr(!0));H(this,"focusLine");H(this,"noise",[]);H(this,"decoy");H(this,"decoyLed");H(this,"decoyArc");H(this,"camT",new L);H(this,"lead",new L);H(this,"camDist",16);H(this,"camInit",!1);H(this,"lastPX",0);H(this,"lastPY",0);H(this,"shake",0);H(this,"time",0);H(this,"lost",!1);H(this,"lostTimer",0);H(this,"fixtureLevel",1);H(this,"hooks");H(this,"needsRebuild",!1);H(this,"cbMode",!1);H(this,"curDist",16);this.hooks=e;const n=document.createElement("canvas");n.id="view3d",pl(n,"aria-label","blackout-protocol:a11y.view3d"),n.setAttribute("role","img"),this.canvas=n;const s=new m_({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1});if(!s.getContext())throw new Error("WebGL context unavailable");this.renderer=s,this.detected=j_(s.getContext()),this.q=Ph[t==="auto"?this.detected:t],document.body.prepend(n),s.outputColorSpace=Ce,s.toneMapping=xl,s.toneMappingExposure=1.15,this.pmrem=new el(s),this.scene.background=new Mt(459780),this.scene.fog=new Cl(459780,.02),this.hemi=new U_(1508872,328452,.35),this.scene.add(this.hemi),this.scene.add(this.dyn),this.visRing=Or(.62,this.visMat,this.ringGeo),this.focusRing=Or(.6,this.focusMat,this.ringGeo),this.focusMat.uniforms.uDashN.value=10,this.focusMat.uniforms.uR0.value=.78,this.focusMat.uniforms.uR1.value=.86;const r=new Le().setAttribute("position",new ce([0,0,0,1,0,1],3));this.focusLine=new __(r,new Bu({color:16250353,transparent:!0,opacity:.45,depthWrite:!1})),this.focusLine.frustumCulled=!1,this.scene.add(this.visRing,this.focusRing,this.focusLine);for(let c=0;c<24;c++){const h=Nr(!0);h.uniforms.uR0.value=.94,h.uniforms.uR1.value=1;const u=Or(1,h,this.ringGeo);u.visible=!1,this.scene.add(u),this.noise.push({mesh:u,mat:h})}this.decoy=new fe;const a=new pt(new nn(.11,.13,.06,18),new je({color:1246727,metalness:.6,roughness:.4}));a.position.y=.03,this.decoyLed=new je({color:525316,emissive:15295598,emissiveIntensity:3});const o=new pt(new ei(.03,10,8),this.decoyLed);o.position.y=.075,this.decoyArc=Nr(!0),this.decoyArc.uniforms.uR0.value=.8,this.decoyArc.uniforms.uR1.value=.9;const l=Or(.5,this.decoyArc,this.ringGeo);l.position.y=.02,this.decoy.add(a,o,l),this.decoy.visible=!1,this.scene.add(this.decoy),this.makeEnv(),this.applyQualityToRenderer(),n.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.lost=!0,this.hooks.onStatus?.(()=>Q("notices.contextLost")),this.lostTimer=window.setTimeout(()=>this.hooks.onFatal?.(),5e3)}),n.addEventListener("webglcontextrestored",()=>{window.clearTimeout(this.lostTimer),this.lost=!1,this.makeEnv(),this.applyQualityToRenderer(),this.needsRebuild=!0,this.hooks.onStatus?.(null)}),this.resize()}get quality(){return this.q.name}setQuality(t){t!==this.q.name&&(this.q=Ph[t],this.applyQualityToRenderer(),this.needsRebuild=!0)}makeEnv(){this.env?.dispose();const t=new K_;this.env=this.pmrem.fromScene(t,.04).texture,t.traverse(e=>{const n=e;n.geometry&&n.geometry.dispose(),n.material&&n.material.dispose()})}applyQualityToRenderer(){const t=this.renderer;if(t.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.pixelRatio)),t.shadowMap.enabled=this.q.shadows,t.shadowMap.type=this.q.softShadows?Qh:_l,this.scene.fog.density=this.q.haze?.024:.016,this.composer?.dispose(),this.composer=null,this.bloom=null,this.q.bloom){const e=t.getDrawingBufferSize(new at),n=new on(Math.max(1,e.x),Math.max(1,e.y),{type:wn,samples:this.q.msaa}),s=new W_(t,n);s.addPass(new X_(this.scene,this.camera)),this.bloom=new xs(new at(e.x/2,e.y/2),.55,.45,.82),s.addPass(this.bloom),s.addPass(new $_),this.composer=s}this.resize()}resize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.pixelRatio)),this.renderer.setSize(t,e,!1),this.canvas.style.width="100%",this.canvas.style.height="100%",this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.composer&&(this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.pixelRatio)),this.composer.setSize(t,e)),this.camDist=17.5*Math.max(1,1.25/(t/e))}resetCamera(){this.camInit=!1}kick(){this.shake=.25}teardown(){this.level?.dispose(),this.level=null,this.player&&Nh(this.player),this.player=null;for(const t of this.guards)Nh(t.rig),t.spot&&(t.spot.shadow.map?.dispose(),t.spot.dispose(),t.spot.target.removeFromParent(),t.spot.removeFromParent()),t.cone.dispose(),t.cone.mesh.removeFromParent(),t.cone.light.removeFromParent(),t.icon.removeFromParent(),t.icon.material.dispose(),t.bar.mesh.removeFromParent(),t.bar.dispose(),t.volume&&(t.volume.removeFromParent(),t.volume.geometry.dispose(),t.volume.material.dispose());for(const t of this.camsV)t.spot&&(t.spot.shadow.map?.dispose(),t.spot.dispose(),t.spot.target.removeFromParent(),t.spot.removeFromParent()),t.cone.dispose(),t.cone.mesh.removeFromParent(),t.cone.light.removeFromParent(),t.bar.mesh.removeFromParent(),t.bar.dispose(),t.label.sprite.removeFromParent(),t.label.dispose();this.guards=[],this.camsV=[],this.def=null,this.renderer.renderLists.dispose()}build(t){this.teardown();const e=this.cbMode?Ih:Dh;this.level=new bx(t,this.q,this.u,this.env,e),this.scene.add(this.level.group),this.player=Ax(this.u,this.rim),this.dyn.add(this.player.root),t.guards.forEach((n,s)=>{const r=wx(this.u,t.def.index>=2?s%2:s===0&&t.def.index===1?1:0);this.dyn.add(r.root);let a=null;this.q.spots&&(a=new Ah(16513527,0,n.range,n.fov/2,.42,1.35),this.setupShadow(a,this.q.shadowSize,n.range+1.5),this.scene.add(a,a.target));const o=new kh;this.scene.add(o.light,o.mesh);const l=new ku(new Pl({depthTest:!1,transparent:!0}));l.scale.set(.42,.42,1),l.renderOrder=21,this.scene.add(l);const c=new Bh(this.barGeo);this.scene.add(c.mesh);let h=null;this.q.volumes&&(h=this.makeVolume(),this.scene.add(h)),this.guards.push({rig:r,spot:a,cone:o,icon:l,bar:c,volume:h})}),t.cameras.forEach(n=>{let s=null;this.q.spots&&(s=new Ah(16447991,0,n.range,n.fov/2,.35,1.3),this.setupShadow(s,Math.max(256,this.q.shadowSize/2),n.range+2),this.scene.add(s,s.target));const r=new kh;this.scene.add(r.light,r.mesh);const a=new Bh(this.barGeo);this.scene.add(a.mesh);const o=new Ox;this.scene.add(o.sprite),this.camsV.push({spot:s,cone:r,bar:a,label:o})}),this.def=t.def,this.camInit=!1,this.needsRebuild=!1}setupShadow(t,e,n){t.castShadow=this.q.shadows,t.shadow.mapSize.set(e,e),t.shadow.camera.near=.1,t.shadow.camera.far=n,t.shadow.bias=-6e-4,t.shadow.normalBias=.025}makeVolume(){const t=new Ol(1,1,24,1,!0);t.translate(0,-.5,0),t.rotateZ(Math.PI/2);const e=new me({transparent:!0,depthWrite:!1,blending:Tn,side:qe,uniforms:{uColor:{value:new Mt(1,.86,.78)},uAlpha:{value:.05}},vertexShader:"varying float vX; varying vec3 vN; varying vec3 vV; void main(){ vX = position.x; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uColor; uniform float uAlpha; varying float vX; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - clamp(vX,0.0,1.0), 1.6); float e = pow(abs(dot(vN, vV)), 1.5); gl_FragColor = vec4(uColor * f * e * uAlpha, 1.0); }"}),n=new pt(t,e);return n.frustumCulled=!1,n.renderOrder=7,n}icon(t,e){if(t==="patrol")return null;const n=`${t}-${this.cbMode?1:0}`;let s=this.icons.get(n);return s||(s=Fx(t,t==="suspicious"?e.suspicious:t==="alert"?e.alert:e.search),this.icons.set(n,s)),s}draw(t,e,n){if(this.lost)return;if(e.cb!==this.cbMode){this.cbMode=e.cb,this.needsRebuild=!0;for(const M of this.icons.values())M.dispose();this.icons.clear()}(t.def!==this.def||this.needsRebuild||!this.level)&&this.build(t);const s=this.level,r=this.cbMode?Ih:Dh;this.time+=n;const a=this.time,o=e.reduce,l=this.u;l.uTime.value=a,l.uSweep.value=o?0:1;const c=t.guards.some(M=>M.state==="alert"),h=t.alert>=60||c?2:t.alert>=30?1:0,u=h===2?1:h===1?.55:0;l.uAlert.value+=(u-l.uAlert.value)*(1-Math.exp(-n*3)),l.uAlertCol.value.copy(h===2||t.blackout?r.alert:r.amber);const d=t.blackout?0:1;this.fixtureLevel+=(d-this.fixtureLevel)*(n>0?1-Math.exp(-n*2.2):1),e.menu&&(this.fixtureLevel=1),l.uBakeGain.value=Lx*(.03+.97*this.fixtureLevel),l.uEmerg.value=t.blackout?.7:0,s.fixtureMat.emissiveIntensity=2.6*this.fixtureLevel,s.beaconMat.emissive.copy(l.uAlertCol.value),s.beaconMat.emissiveIntensity=l.uAlert.value>.05||t.blackout?o?1.1:.6+.8*Math.abs(Math.sin(a*2.4)):0,s.update(t,n,a,o,r,!!e.menu);const f=t.player,v=this.player;v.root.visible=!f.hidden&&!e.menu,Uh(v,f.x,f.y,{face:f.dir,sneak:f.sneak,alert:!1,suspicious:!1,headLead:!0},n,o);const g=oa(t,f.x,f.y);this.rim.value.setRGB(.15,.13,.12).multiplyScalar(g?.6:1.4);const m=this.visMat.uniforms;this.visRing.visible=!f.hidden&&!e.menu,this.visRing.position.set(f.x,.02,f.y),g?(m.uColor.value.copy(r.suspicious),m.uAlpha.value=.95,m.uDashN.value=0,m.uRays.value=f.sneak?2:4,m.uR0.value=.5,m.uR1.value=.58,this.visRing.scale.setScalar(.62)):(m.uColor.value.copy(r.patrol),m.uAlpha.value=.45,m.uDashN.value=12,m.uRays.value=0,m.uR0.value=.54,m.uR1.value=.58,this.visRing.scale.setScalar(.62)),m.uRot.value=0;const p=e.cones&&!e.menu;t.guards.forEach((M,_)=>this.updateGuard(t,M,this.guards[_],r,p,n,o,e)),t.cameras.forEach((M,_)=>{const y=this.camsV[_],w=M.range*ai[t.difficulty].range,T=t.blackout,P=M.loopT>0,C=!P&&!T,S=M.trackT>0||M.sus>50,x=S?r.alert:r.camera;if(y.spot){const k=s.cams[_].lensPos.getWorldPosition(new L);y.spot.position.copy(k),y.spot.target.position.set(M.x+Math.cos(M.dir)*w*.62,0,M.y+Math.sin(M.dir)*w*.62),y.spot.distance=w*1.1,y.spot.angle=M.fov/2,y.spot.color.copy(S?new Mt(1,.35,.33):new Mt(1,.9,.86)),y.spot.intensity=C?26:0}const R={color:x,fill:.07,edge:.45,pattern:3,edgeStyle:1};y.cone.update(t,M.x,M.y,M.dir,M.fov,w,w*yt.SHADOW_RANGE,R,new Mt(.7,.6,.58)),y.cone.mesh.visible=p&&C,y.cone.light.visible=!this.q.spots&&C&&!e.menu,y.bar.mesh.visible=C&&M.sus>1&&!e.menu,y.bar.mesh.visible&&(y.bar.mesh.position.set(M.x,1.55,M.y),y.bar.mesh.quaternion.copy(this.camera.quaternion),y.bar.mat.uniforms.uFill.value=Math.min(1,M.sus/100),y.bar.mat.uniforms.uColor.value.copy(M.sus>=100?r.alert:M.sus>=yt.SUS_THRESHOLD?r.suspicious:r.patrol)),y.label.sprite.position.set(M.x,1.62,M.y),y.label.set(e.menu?"":T?Q("world.offlineLabel"):P&&M.loopT<9e3?Q("world.looped",{secs:jr(M.loopT)}):P?Q("world.offlineLabel"):"")}),this.updateEffects(t,r,a,o,e),this.updateCamera(t,e,n),this.composer?this.composer.render(n):this.renderer.render(this.scene,this.camera)}updateGuard(t,e,n,s,r,a,o,l){const c=e.range*ai[t.difficulty].range;Uh(n.rig,e.x,e.y,{face:e.dir,sneak:!1,alert:e.state==="alert",suspicious:e.state==="suspicious"||e.state==="search",headLead:!0},a,o);const h=e.state==="patrol"?s.patrol:e.state==="suspicious"?s.suspicious:e.state==="alert"?s.alert:s.search,u=Math.cos(e.dir),d=Math.sin(e.dir);if(n.spot&&(n.spot.position.set(e.x+u*.24,.64,e.y+d*.24),n.spot.target.position.set(e.x+u*c*.85,0,e.y+d*c*.85),n.spot.distance=c*1.08,n.spot.angle=e.fov/2,n.spot.intensity=e.state==="alert"?40:e.state==="patrol"?28:34,n.spot.color.copy(e.state==="alert"?Ux:e.state==="patrol"?Dx:Ix)),n.volume){let p=0;for(;p<c&&!aa(t,Math.floor(e.x+u*p),Math.floor(e.y+d*p));p+=.15);const M=Math.max(.5,Math.min(p,c)*.9);n.volume.position.set(e.x+u*.24,.64,e.y+d*.24),n.volume.rotation.set(0,-e.dir,-.09),n.volume.scale.set(M,Math.tan(e.fov/2)*M*.8,Math.tan(e.fov/2)*M*.8),n.volume.visible=!l.menu||!0}const f=e.state==="patrol"?{color:h,fill:.06,edge:.4,pattern:(this.cbMode,0),edgeStyle:0}:e.state==="suspicious"?{color:h,fill:.07,edge:.7,pattern:1,edgeStyle:1}:e.state==="alert"?{color:h,fill:.09,edge:.9,pattern:2,edgeStyle:2}:{color:h,fill:.06,edge:.65,pattern:3,edgeStyle:3};n.cone.update(t,e.x,e.y,e.dir,e.fov,c,c*yt.SHADOW_RANGE,f,new Mt(.96,.84,.76)),n.cone.mesh.visible=r,n.cone.light.visible=!this.q.spots;const v=this.icon(e.state,s),g=n.icon.material;n.icon.visible=!!v&&!l.menu,v&&g.map!==v&&(g.map=v,g.needsUpdate=!0);const m=e.state==="alert"&&!o?1+.1*Math.sin(this.time*9):1;n.icon.scale.set(.42*m,.42*m,1),n.icon.position.set(e.x,1.62,e.y),n.bar.mesh.visible=e.sus>1&&e.state!=="alert"&&!l.menu,n.bar.mesh.visible&&(n.bar.mesh.position.set(e.x,1.33,e.y),n.bar.mesh.quaternion.copy(this.camera.quaternion),n.bar.mat.uniforms.uFill.value=Math.min(1,e.sus/100),n.bar.mat.uniforms.uColor.value.copy(e.sus>=100?s.alert:e.sus>=yt.SUS_THRESHOLD?s.suspicious:s.patrol))}updateEffects(t,e,n,s,r){let a=0;for(const h of t.rings){if(a>=this.noise.length)break;const u=this.noise[a++],d=h.age/h.ttl,f=h.kind==="step"||h.kind==="sneak",v=h.r*(f?.4+.6*d:.3+.7*d);u.mesh.visible=!r.menu,u.mesh.position.set(h.x,.03,h.y),u.mesh.scale.setScalar(Math.max(.05,s&&!f?h.r:v));const g=h.kind==="alarm"?e.alert:h.kind==="hack"?e.laser:h.kind==="decoy"?e.amber:e.patrol;u.mat.uniforms.uColor.value.copy(g),u.mat.uniforms.uAlpha.value=(f?.22:.7)*(1-d),u.mat.uniforms.uR0.value=f?.97:.95,u.mat.uniforms.uDashN.value=h.kind==="alarm"?0:h.kind==="decoy"?16:0}for(;a<this.noise.length;a++)this.noise[a].mesh.visible=!1;const o=t.decoy;if(this.decoy.visible=!!o&&!r.menu,o){this.decoy.position.set(o.x,0,o.y);const h=s?!0:Math.floor(n*4)%2===0;this.decoyLed.emissiveIntensity=h?4:.3,this.decoyArc.uniforms.uColor.value.copy(e.amber),this.decoyArc.uniforms.uProg.value=Math.max(0,Math.min(1,o.t/yt.DECOY_T)),this.decoyArc.uniforms.uAlpha.value=.85}const l=t.player.focus,c=l&&!r.menu?Ms(t).find(h=>h.kind===l.kind&&h.i===l.i):void 0;if(this.focusRing.visible=!!c,this.focusLine.visible=!!c&&!t.player.hidden,c){this.focusRing.position.set(c.x,c.kind==="camera"?.04:.05,c.y),this.focusRing.scale.setScalar(.62),this.focusMat.uniforms.uColor.value.copy(e.laser),this.focusMat.uniforms.uRot.value=s?0:n*.6,this.focusMat.uniforms.uAlpha.value=.9;const h=this.focusLine.geometry.attributes.position;h.setXYZ(0,t.player.x,.05,t.player.y),h.setXYZ(1,c.x,.05,c.y),h.needsUpdate=!0,this.focusLine.material.color.copy(e.laser)}this.u.uCut.value.set(t.player.x,0,t.player.y),this.u.uCutOn.value=r.menu?0:1}updateCamera(t,e,n){const s=t.player;let r,a,o;if(e.menu){const v=this.time*(e.reduce?0:.05);r=t.map.w*(.5+Math.sin(v)*.22),a=t.map.h*(.52+Math.cos(v*.7)*.12),o=Math.max(18,t.map.w*.62)}else{const v=n>0?(s.x-this.lastPX)/n:0,g=n>0?(s.y-this.lastPY)/n:0,m=Math.hypot(v,g),p=new L(m>.3&&m<8&&!e.reduce?v/m*1.4:0,0,m>.3&&m<8&&!e.reduce?g/m*1.4:0);this.lead.lerp(p,1-Math.exp(-n*2.2)),o=e.zoom?30:this.camDist;const M=Math.min(t.map.w/2,o*.42*this.camera.aspect),_=Math.min(t.map.h/2,o*.3);r=Math.max(M,Math.min(t.map.w-M,s.x+this.lead.x)),a=Math.max(_-1,Math.min(t.map.h-_+1.5,s.y+this.lead.z))}this.lastPX=s.x,this.lastPY=s.y,this.camInit||(this.camT.set(r,0,a),this.camInit=!0,this.curDist=o);const l=1-Math.exp(-n*(e.menu?1:4.5));this.camT.x+=(r-this.camT.x)*l,this.camT.z+=(a-this.camT.z)*l,this.curDist+=(o-this.curDist)*(1-Math.exp(-n*3));let c=0,h=0;this.shake>0&&(this.shake-=n,e.reduce||(c=(Math.random()-.5)*.16,h=(Math.random()-.5)*.16));const u=Nx-(e.menu?.12:0)+this.lead.z*.02,d=this.camT.x-this.lead.x*.25+c,f=this.camT.z+Math.cos(u)*this.curDist+h;this.camera.position.set(d,Math.sin(u)*this.curDist,f),this.camera.lookAt(this.camT.x+c,0,this.camT.z+h)}dispose(){this.teardown();for(const t of this.icons.values())t.dispose();this.composer?.dispose(),this.env?.dispose(),this.pmrem.dispose(),this.renderer.dispose(),this.canvas.remove()}}const Ku="blackout-protocol:v1";function Bx(){let i=!1;try{i=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}catch{}return{volume:.7,mute:!1,colorblind:!1,cones:!0,difficulty:"normal",reduceMotion:i,quality:"auto"}}function sa(){return{v:1,unlocked:0,best:{},settings:Bx(),checkpoint:null}}let ol=null;const ss=i=>typeof i=="object"&&i!==null&&!Array.isArray(i),Fr=(i,t,e,n)=>typeof i=="number"&&Number.isFinite(i)?Math.min(e,Math.max(t,i)):n;function zx(i){const t=sa();if(!ss(i)||i.v!==1)return t;const e=sa();if(e.unlocked=Math.floor(Fr(i.unlocked,0,3,0)),ss(i.best))for(const[n,s]of Object.entries(i.best))ss(s)&&typeof s.rating=="string"&&/^[SABC]$/.test(s.rating)&&(e.best[n]={score:Fr(s.score,0,5e3,0),rating:s.rating,time:Fr(s.time,0,99999,0)});if(ss(i.settings)){const n=i.settings;e.settings={volume:Fr(n.volume,0,1,t.settings.volume),mute:typeof n.mute=="boolean"?n.mute:t.settings.mute,colorblind:typeof n.colorblind=="boolean"?n.colorblind:t.settings.colorblind,cones:typeof n.cones=="boolean"?n.cones:t.settings.cones,difficulty:n.difficulty==="easy"||n.difficulty==="hard"||n.difficulty==="normal"?n.difficulty:"normal",reduceMotion:typeof n.reduceMotion=="boolean"?n.reduceMotion:t.settings.reduceMotion,quality:n.quality==="low"||n.quality==="medium"||n.quality==="high"?n.quality:"auto"}}if(ss(i.checkpoint)&&typeof i.checkpoint.mission=="string"&&ss(i.checkpoint.snapshot)){const n=i.checkpoint.difficulty;e.checkpoint={mission:i.checkpoint.mission,difficulty:n==="easy"||n==="hard"?n:"normal",snapshot:i.checkpoint.snapshot}}return e}function Hx(){let i=null;try{i=localStorage.getItem(Ku)}catch{i=ol}if(i===null&&(i=ol),!i)return sa();try{return zx(JSON.parse(i))}catch{return sa()}}function Gx(i){let t;try{t=JSON.stringify(i)}catch{return}ol=t;try{localStorage.setItem(Ku,t)}catch{}}const so={ArrowUp:0,KeyW:0,ArrowRight:1,KeyD:1,ArrowDown:2,KeyS:2,ArrowLeft:3,KeyA:3};class Vx{constructor(){H(this,"enabled",!1);H(this,"puzzleActive",!1);H(this,"keys",new Set);H(this,"touchHold",new Set);H(this,"sneakToggle",!1);H(this,"edge",{interact:!1,hack:!1,cycle:!1,decoy:!1,dir:-1,cancel:!1});H(this,"onPause",()=>{});H(this,"onMute",()=>{});H(this,"onGesture",()=>{});H(this,"onMenuNav",()=>{})}attach(){window.addEventListener("keydown",t=>this.down(t)),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>this.releaseAll()),window.addEventListener("pointerdown",()=>this.onGesture(),{passive:!0}),document.querySelectorAll("[data-hold]").forEach(t=>{const e=t.dataset.hold??"",n=r=>{r.preventDefault(),this.touchHold.add(e),this.onGesture()},s=()=>{this.touchHold.delete(e)};t.addEventListener("pointerdown",n),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("pointerleave",s)}),document.querySelectorAll("[data-tap]").forEach(t=>{t.addEventListener("pointerdown",e=>{e.preventDefault(),this.onGesture();const n=t.dataset.tap;n==="interact"?this.edge.interact=!0:n==="hack"?this.edge.hack=!0:n==="cycle"?this.edge.cycle=!0:n==="decoy"&&(this.edge.decoy=!0)})}),document.querySelectorAll('[data-toggle="sneak"]').forEach(t=>{t.addEventListener("pointerdown",e=>{e.preventDefault(),this.sneakToggle=!this.sneakToggle,t.setAttribute("aria-pressed",String(this.sneakToggle))})}),document.querySelectorAll("[data-pz]").forEach(t=>{t.addEventListener("pointerdown",e=>{e.preventDefault(),this.edge.dir=Number(t.dataset.pz)})})}releaseAll(){this.keys.clear(),this.touchHold.clear(),this.edge={interact:!1,hack:!1,cycle:!1,decoy:!1,dir:-1,cancel:!1}}down(t){if(t.ctrlKey||t.metaKey||t.altKey)return;this.onGesture();const e=t.code;if(e==="KeyM"){t.repeat||this.onMute();return}if(!this.enabled){(e==="ArrowDown"||e==="ArrowUp")&&(t.preventDefault(),this.onMenuNav(e==="ArrowDown"?1:-1));return}if(e==="Escape"){t.preventDefault(),t.repeat||(this.puzzleActive?this.edge.cancel=!0:this.onPause());return}if(e==="KeyP"){t.repeat||this.onPause();return}(e in so||e==="Tab"||e==="Space"||e==="Enter")&&t.preventDefault(),!t.repeat&&(this.keys.add(e),e in so?this.edge.dir=so[e]:e==="KeyE"?this.edge.interact=!0:e==="Space"||e==="KeyH"||e==="Enter"?this.edge.hack=!0:e==="Tab"||e==="KeyQ"?this.edge.cycle=!0:e==="KeyF"&&(this.edge.decoy=!0))}zoomHeld(){return this.enabled&&this.keys.has("KeyZ")}poll(){const t=this.keys,e=this.touchHold,n=t.has("KeyA")||t.has("ArrowLeft")||e.has("left"),s=t.has("KeyD")||t.has("ArrowRight")||e.has("right"),r=t.has("KeyW")||t.has("ArrowUp")||e.has("up"),a=t.has("KeyS")||t.has("ArrowDown")||e.has("down"),o={mx:(s?1:0)-(n?1:0),my:(a?1:0)-(r?1:0),sneak:t.has("ShiftLeft")||t.has("ShiftRight")||t.has("KeyC")||this.sneakToggle,interact:this.edge.interact,hack:this.edge.hack,cycle:this.edge.cycle,decoy:this.edge.decoy,dir:this.edge.dir,cancel:this.edge.cancel};return this.edge={interact:!1,hack:!1,cycle:!1,decoy:!1,dir:-1,cancel:!1},o}}const nt=i=>{const t=document.getElementById(i);if(!t)throw new Error(`missing element #${i}`);return t},kr=["▲","▶","▼","◀"],ro=["title","missions","briefing","settings","help","pause","compromised","result","epilogue","error"],Wx=/^(ALPHA|BETA|WARDEN|R\d|[A-J]|HX-\d+|\d+S?)$/,Xx=["hud.alert.calm","hud.alert.caution","hud.alert.danger","hud.alert.lockdown"];function qx(i){const e=i.split(/(\s+)/).map((s,r)=>{const a=s.replace(/[^A-Z0-9-]/g,"");return a&&Wx.test(a)&&r>0?s:s.toLowerCase()}).join(""),n=e.search(/[a-z]/);return n<0?e:e.slice(0,n)+e.charAt(n).toUpperCase()+e.slice(n+1)}function zs(i){try{return new URLSearchParams(location.search).get(i)}catch{return null}}class Yx{constructor(){H(this,"save",Hx());H(this,"audio",new zd);H(this,"input",new Vx);H(this,"renderer");H(this,"r3d",null);H(this,"world",null);H(this,"mission",0);H(this,"startSnap",null);H(this,"cpSnap",null);H(this,"mode","menu");H(this,"acc",0);H(this,"last",0);H(this,"hudT",0);H(this,"settingsReturn","title");H(this,"objSig","");H(this,"pzSig","");H(this,"compT",0);H(this,"resultT",0);H(this,"lastResult",null);H(this,"failed",!1);H(this,"briefingIndex",0);H(this,"noticeT",0);H(this,"noticeText",null);H(this,"screen","title");H(this,"qualityOverride",null);H(this,"bgWorld",null);const t=zs("quality");(t==="low"||t==="medium"||t==="high")&&(this.qualityOverride=t),this.renderer=this.createRenderer(),this.input.attach(),this.input.onGesture=()=>this.audio.ensure(),this.input.onPause=()=>this.togglePause(),this.input.onMute=()=>this.toggleMute(),this.input.onMenuNav=s=>this.menuNav(s),window.addEventListener("resize",()=>this.renderer.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.renderer.resize(),120)),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode==="playing"&&this.pause()}),window.addEventListener("blur",()=>{this.mode==="playing"&&this.pause()});try{matchMedia("(pointer: coarse)").matches&&document.body.classList.add("touch-on")}catch{}const e=nt("meterEnergy");for(let s=0;s<10;s++)e.appendChild(document.createElement("i"));this.bindUi(),document.querySelectorAll("[data-lang-host]").forEach(s=>{cf(s,{variant:"pill",align:"start",placement:s.closest("#screen-settings")?"up":"down"})}),ul(()=>this.relocalize()),this.applySettings(),this.refreshTitle(),this.show("title"),zs("debug")==="1"&&(window.__bp=this);const n=Number(zs("mission"));if(Number.isInteger(n)&&n>=1&&n<=Te.length){this.beginMission(n-1);const s=zs("spawn")?.split(",").map(Number);zs("debug")==="1"&&s&&s.length===2&&s.every(Number.isFinite)&&this.world&&(this.world.player.x=s[0],this.world.player.y=s[1])}}start(){this.last=performance.now(),requestAnimationFrame(t=>this.frame(t))}qualityPref(){return this.qualityOverride??this.save.settings.quality}createRenderer(){try{const t=new kx(this.qualityPref(),{onStatus:e=>this.notice(e,0),onFatal:()=>this.fallback2D(()=>Q("notices.fallback2d"))});return this.r3d=t,document.body.classList.add("r3d"),t}catch(t){return console.warn("BLACKOUT PROTOCOL: WebGL unavailable, using the 2D view",t),setTimeout(()=>this.notice(()=>Q("notices.noWebgl"),9),0),document.body.classList.remove("r3d"),new _c(nt("view"))}}fallback2D(t){try{this.renderer.dispose()}catch{}this.r3d=null,document.body.classList.remove("r3d"),this.renderer=new _c(nt("view")),this.renderer.resize(),this.notice(t,10),this.applySettings()}notice(t,e){const n=nt("gfxNotice");if(this.noticeText=t,!t){n.classList.add("hidden"),this.noticeT=0;return}n.textContent=t(),n.classList.remove("hidden"),this.noticeT=e}bindUi(){const t=(n,s)=>{nt(n).addEventListener("click",()=>{this.audio.ensure(),this.audio.uiClick(),s()})};t("btnContinue",()=>this.continueMission()),t("btnMissions",()=>this.showMissions()),t("btnSettings",()=>this.openSettings("title")),t("btnHelp",()=>this.show("help")),t("helpBack",()=>this.show("title")),t("missionsBack",()=>this.show("title")),t("brBack",()=>this.showMissions()),t("brStart",()=>this.beginMission(this.briefingIndex)),t("settingsBack",()=>this.show(this.settingsReturn)),t("pResume",()=>this.resume()),t("pCheckpoint",()=>this.restartCheckpoint()),t("pRestart",()=>this.beginMission(this.mission)),t("pSettings",()=>this.openSettings("pause")),t("pQuit",()=>this.quitToMissions()),t("resRetry",()=>this.beginMission(this.mission)),t("resMenu",()=>this.quitToMissions()),t("epMenu",()=>this.quitToMissions()),t("errRestart",()=>{this.failed=!1,this.quitToMissions(),this.show("title")}),t("btnPause",()=>this.pause());const e=()=>this.save.settings;nt("setVolume").addEventListener("input",n=>{e().volume=Number(n.target.value)/100,this.applySettings(),this.persist()}),nt("setMute").addEventListener("change",n=>{e().mute=n.target.checked,this.applySettings(),this.persist()}),nt("setCb").addEventListener("change",n=>{e().colorblind=n.target.checked,this.applySettings(),this.persist()}),nt("setCones").addEventListener("change",n=>{e().cones=n.target.checked,this.persist()}),nt("setReduce").addEventListener("change",n=>{e().reduceMotion=n.target.checked,this.applySettings(),this.persist()}),nt("setDiff").addEventListener("change",n=>{e().difficulty=n.target.value,this.world&&(this.world.difficulty=e().difficulty),this.persist()}),nt("setQuality").addEventListener("change",n=>{const s=n.target.value;e().quality=s==="low"||s==="medium"||s==="high"?s:"auto",this.qualityOverride=null,this.persist(),this.applySettings()})}persist(){Gx(this.save)}applySettings(){const t=this.save.settings;if(this.audio.setVolume(t.volume,t.mute),document.documentElement.dataset.cb=t.colorblind?"1":"0",document.body.classList.toggle("reduce",t.reduceMotion),nt("setVolume").value=String(Math.round(t.volume*100)),nt("outVolume").textContent=String(Math.round(t.volume*100)),nt("setMute").checked=t.mute,nt("setCb").checked=t.colorblind,nt("setCones").checked=t.cones,nt("setReduce").checked=t.reduceMotion,nt("setDiff").value=t.difficulty,nt("setQuality").value=t.quality,this.r3d){const e=this.qualityPref();this.r3d.setQuality(e==="auto"?this.r3d.detected:e)}this.qualityText()}qualityText(){const t=nt("qualityNote"),e=nt("setQuality").options[0];if(this.r3d){const n=this.r3d.detected,s=Q(n==="low"?"settings.qualityLow":n==="medium"?"settings.qualityMedium":"settings.qualityHigh");e.textContent=Q("settings.qualityAutoDetected",{tier:s}),t.textContent=Q("settings.qualityNote")}else e.textContent=Q("settings.qualityAuto"),t.textContent=Q("settings.quality2d")}relocalize(){this.qualityText(),this.refreshTitle(),this.noticeText&&this.noticeT>0&&(nt("gfxNotice").textContent=this.noticeText()),this.screen==="missions"&&this.renderMissions(),this.screen==="briefing"&&this.renderBriefing(this.briefingIndex),this.screen==="result"&&this.renderResult(),this.screen==="compromised"&&this.world&&this.renderCompromised(this.world),this.world&&(this.renderHudStrip(),this.objSig="",this.pzSig="",this.updateHud(this.world),this.updatePuzzle(this.world))}toggleMute(){this.save.settings.mute=!this.save.settings.mute,this.applySettings(),this.persist(),(this.mode==="playing"||this.mode==="paused")&&this.toast(Q(this.save.settings.mute?"common:sound.off":"common:sound.on"),"")}show(t){this.screen=t;for(const s of ro)nt(`screen-${s}`).classList.toggle("hidden",s!==t);this.input.enabled=!1,nt("hud").classList.toggle("hidden",!(t==="pause"||t==="compromised")),nt("puzzle").classList.add("hidden");const n=nt(`screen-${t}`).querySelector("button:not(.hidden):not(:disabled), input, select");n&&t!=="compromised"&&setTimeout(()=>n.focus({preventScroll:!0}),0)}hideScreens(){this.screen="";for(const t of ro)nt(`screen-${t}`).classList.add("hidden");nt("hud").classList.remove("hidden"),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}menuNav(t){const e=ro.map(r=>nt(`screen-${r}`)).find(r=>!r.classList.contains("hidden"));if(!e)return;const n=Array.from(e.querySelectorAll("button:not(.hidden):not(:disabled), input, select"));if(!n.length)return;const s=n.indexOf(document.activeElement);n[(s+t+n.length)%n.length].focus()}openSettings(t){this.settingsReturn=t,this.show("settings")}refreshTitle(){const t=this.save.checkpoint,e=!!t&&Te.some(n=>n.id===t.mission);if(nt("btnContinue").classList.toggle("hidden",!e),e){const n=Te.find(s=>s.id===t.mission);nt("btnContinue").textContent=Q("title.continueFrom",{mission:Rs(n)})}else nt("btnContinue").textContent=Q("title.continue")}showMissions(){this.renderMissions(),this.show("missions")}renderMissions(){const t=nt("missionList");t.textContent="",Te.forEach((e,n)=>{const s=document.createElement("button");s.type="button",s.className="mission";const r=n>this.save.unlocked;s.disabled=r;const a=this.save.best[e.id],o=Rs(e),l=document.createElement("span");l.className="file",l.textContent=Q("missionSelect.file",{n:Jn(n+1)});const c=document.createElement("span"),h=document.createElement("span");h.className="nm",h.textContent=o;const u=document.createElement("span");u.className="sub",u.textContent=r?Q("missionSelect.locked",{n:Jn(n)}):sr(e),c.append(h,u);const d=document.createElement("span");if(d.className="bst",a){const v=document.createElement("span");v.className="r",v.textContent=a.rating,v.setAttribute("aria-label",Q("a11y.ratingValue",{rating:a.rating}));const g=document.createElement("span");g.className="num",g.textContent=Q("missionSelect.best",{score:hn(a.score),time:Ni(a.time)}),d.append(v,g)}else d.textContent=r?"":Q("missionSelect.notCleared");s.append(l,c,d);const f=r?Q("a11y.missionLocked"):sr(e);s.setAttribute("aria-label",a?Q("a11y.missionButtonBest",{name:o,status:f,rating:a.rating}):Q("a11y.missionButton",{name:o,status:f})),s.addEventListener("click",()=>{this.audio.ensure(),this.audio.uiClick(),this.showBriefing(n)}),t.appendChild(s)})}showBriefing(t){this.renderBriefing(t),this.show("briefing")}renderBriefing(t){const e=Te[t];this.briefingIndex=t,nt("brIndex").textContent=Q("briefing.fileOf",{n:Jn(t+1),total:Jn(Te.length),place:sr(e)}),nt("brName").textContent=lc(Rs(e)),nt("brSub").textContent=Q("briefing.par",{time:Ni(e.par)});const n=nt("brText");n.textContent="";for(const a of cc(e,"briefing")){const o=document.createElement("p");o.textContent=a,n.appendChild(o)}const s=nt("brObj");s.textContent="";for(const a of e.objectives){const o=document.createElement("li");o.textContent=Gr(e,a.id),s.appendChild(o)}const r=nt("brHints");r.textContent="";for(const a of cc(e,"hints")){const o=document.createElement("li");o.textContent=a,r.appendChild(o)}}beginMission(t){this.mission=t;const e=Te[t],n=va(e,this.save.settings.difficulty,Math.floor(Math.random()*2147483647));this.world=n,this.startSnap=nr(n),this.cpSnap=null,this.enterPlay()}continueMission(){const t=this.save.checkpoint;if(!t)return;const e=Te.findIndex(n=>n.id===t.mission);if(e<0||e>this.save.unlocked){this.save.checkpoint=null,this.persist(),this.refreshTitle();return}try{const n=va(Te[e],this.save.settings.difficulty,1);if(this.startSnap=nr(n),_a(n,t.snapshot,!1),!n.guards.length&&Te[e].guards.length)throw new Error("bad snapshot");this.mission=e,this.world=n,this.cpSnap=nr(n),this.enterPlay()}catch{this.save.checkpoint=null,this.persist(),this.refreshTitle()}}enterPlay(){this.mode="playing",this.hideScreens(),this.input.enabled=!0,this.input.releaseAll(),this.renderer.resize(),this.renderer.resetCamera(),this.acc=0,this.renderHudStrip(),this.objSig="",nt("toasts").textContent="",this.audio.ensure(),this.audio.startMusic(),nt("countdown").classList.add("hidden"),this.toast(Q("toasts.infiltrate"),"")}renderHudStrip(){const t=Te[this.mission];nt("hudIndex").textContent=Q("hud.file",{n:Jn(this.mission+1)}),nt("hudName").textContent=Rs(t),nt("hudPar").textContent=Ni(t.par)}pause(){this.mode==="playing"&&(this.mode="paused",this.show("pause"))}resume(){this.mode==="paused"&&(this.mode="playing",this.hideScreens(),this.input.enabled=!0,this.input.releaseAll(),this.last=performance.now())}togglePause(){this.mode==="playing"?this.pause():this.mode==="paused"&&this.resume()}restartCheckpoint(){this.world&&(_a(this.world,this.cpSnap??this.startSnap),this.mode="playing",this.hideScreens(),this.input.enabled=!0,this.input.releaseAll(),this.renderer.resetCamera(),this.objSig="",this.toast(Q("toasts.restarted"),""))}quitToMissions(){this.mode="menu",this.audio.stopMusic(),this.world=null,this.refreshTitle(),this.showMissions()}nextMission(){this.mission+1<Te.length?this.showBriefing(this.mission+1):this.showMissions()}finishMission(t){const e=Bd(t);this.lastResult=e;const n=Te[this.mission],s=this.save.best[n.id];(!s||e.score>s.score)&&(this.save.best[n.id]={score:e.score,rating:e.rating,time:Math.round(e.time)}),this.save.unlocked=Math.max(this.save.unlocked,Math.min(Te.length-1,this.mission+1)),this.save.checkpoint=null,this.persist(),this.mode="result",this.resultT=1.1,this.audio.stopMusic()}showResult(){this.lastResult&&(this.renderResult(),this.show("result"))}renderResult(){const t=this.lastResult;if(!t)return;const e=Te[this.mission];nt("resFile").textContent=Q("hud.file",{n:Jn(this.mission+1)}),nt("resName").textContent=lc(Rs(e)),nt("resSub").textContent=sr(e),nt("resRating").textContent=t.rating,nt("resRating").setAttribute("aria-label",Q("a11y.ratingValue",{rating:t.rating})),nt("resTime").textContent=Q("results.timeValue",{time:Ni(t.time),par:Ni(t.par)}),nt("resAlert").textContent=hn(t.peakAlert),nt("resSpotted").textContent=hn(t.spotted),nt("resAlarms").textContent=hn(t.alarms),nt("resHacks").textContent=hn(t.hacks),nt("resRetries").textContent=hn(t.retries),nt("resScore").textContent=hn(t.score);const n=this.save.best[e.id];nt("resBest").textContent=n?`${n.rating} ${hn(n.score)}`:"-",nt("resTags").textContent=t.tags.map(r=>mf(r)).join(", ");const s=this.mission+1>=Te.length;nt("resNext").textContent=Q(s?"results.closingNote":"results.next"),nt("resNext").onclick=()=>{this.audio.uiClick(),s?this.show("epilogue"):this.nextMission()}}toast(t,e){const n=document.createElement("div");n.className=`toast ${e}`,n.textContent=t;const s=nt("toasts");for(s.appendChild(n);s.children.length>3;)s.removeChild(s.firstChild);setTimeout(()=>n.remove(),2800),nt("liveRegion").textContent=t}toastClass(t){return/NOT ENOUGH|DENIED|LOCKED —|LOCKED OUT|INTRUSION|TRIPPED|SPOTTED|OBSTRUCTED|OUT OF RANGE|NO DEVICE|ALREADY/.test(t)?"bad":/COMPLETE|GRANTED|SAVED|ACQUIRED|SECURED|\+40|LOOPED|CUT|DEPLOYED|UNLOCKED/.test(t)?"good":""}updateHud(t){const e=t.player;nt("hudTime").textContent=Ni(t.time);const n=Math.max(0,Math.min(100,e.energy)),s=Ms(t),r=e.focus&&s.find(y=>y.kind===e.focus.kind&&y.i===e.focus.i),a=r?r.cost:yt.COST_DECOY,o=n+1e-6<a,l=nt("meterEnergy").children;for(let y=0;y<10;y++){const w=l[y],T=y*10,P=T+10,C=Math.max(0,Math.min(1,(n-T)/10));w.className=C>=.999?"on":C>0?"part":"",C>0&&C<.999&&w.style.setProperty("--p",`${Math.round(C*100)}%`),r&&P>n-a&&T<n&&w.classList.add("cost")}nt("kit").classList.toggle("short",!!r&&o),nt("valEnergy").textContent=hn(Math.round(n)),nt("meterEnergy").setAttribute("aria-valuenow",String(Math.round(n)));const c=Math.round(t.alert),h=t.alert>=100?3:t.alert>=60?2:t.alert>=30?1:0;nt("barAlert").style.width=`${Math.min(100,t.alert)}%`;const u=Q(Xx[h]);nt("valAlert").textContent=u,nt("numAlert").textContent=hn(c),nt("meterAlert").dataset.band=String(h),nt("meterAlert").setAttribute("aria-valuenow",String(c)),nt("meterAlert").setAttribute("aria-valuetext",`${u}, ${hn(c)}`);const d=oa(t,e.x,e.y),f=e.hidden?0:d?e.sneak?75:100:e.sneak?30:40,v=e.hidden?"hidden":d?"lit":"shadow";for(const y of Array.from(nt("meterVis").children))y.classList.toggle("on",y.dataset.l===v);const g=Q(e.hidden?"hud.vis.inLocker":d?e.sneak?"hud.vis.litSneaking":"hud.vis.litWalking":e.sneak?"hud.vis.shadowSneaking":"hud.vis.shadowWalking");nt("valVis").textContent=g,nt("meterVis").setAttribute("aria-valuenow",String(f)),nt("meterVis").setAttribute("aria-valuetext",g);const m=t.def.objectives.map(y=>t.objectives[y.id]?"1":"0").join("");if(m!==this.objSig){const y=this.objSig;this.objSig=m;const w=nt("objList");w.textContent="";for(const T of t.def.objectives){const P=document.createElement("li"),C=Gr(t.def,T.id);P.textContent=C,t.objectives[T.id]&&(P.className="done",P.setAttribute("aria-label",Q("a11y.objectiveDone",{label:C}))),w.appendChild(P)}y&&(nt("liveRegion").textContent=Q("a11y.objectiveUpdated"))}const p=nt("hackTarget"),M=nt("hackAction");if(p.textContent="",r){p.append(ff(r.kind,r.label));const y=Math.round(r.dist*10)/10,w=s.length>1?`, ${Q("hud.moreDevices",{count:s.length-1})}`:"",T=document.createElement("span");T.className="num",T.textContent=Q("hud.distance",{count:y,dist:jr(y)})+w,p.append(T),M.textContent=o?Q("hud.need",{cost:r.cost}):Q("hud.actionCost",{action:pf(r.action),cost:r.cost}),M.className=`kit-action${o?" short":""}`}else p.textContent=Q("hud.noDevice"),M.textContent=Q("hud.decoyCost",{cost:yt.COST_DECOY}),M.className="kit-action dim";const _=nt("countdown");if(t.finale.active){_.classList.remove("hidden"),_.textContent="";const y=document.createElement("small");y.textContent=Q("hud.liftCloses");const w=document.createElement("span");w.className="num",w.textContent=jr(Math.max(0,t.finale.t)),_.append(y,w)}else _.classList.add("hidden")}updatePuzzle(t){const e=nt("puzzle"),n=t.puzzle;if(this.input.puzzleActive=!!n,!n){e.classList.add("hidden"),this.pzSig="";return}e.classList.remove("hidden");const s=t.terminals[n.terminal],r=nt("pzBar");n.phase==="show"?r.style.width=`${Math.max(0,n.showT/n.showTotal*100)}%`:r.style.width=`${Math.max(0,n.timeLeft/n.limit*100)}%`;const a=`${n.phase}|${n.input.length}|${n.seq.length}|${n.terminal}`;if(a===this.pzSig)return;this.pzSig=a,nt("pzTitle").textContent=Q("puzzle.title",{id:s.id,label:gl(s.def.label)});const o=n.phase==="show"?Q("puzzle.memorise"):n.phase==="input"?Q("puzzle.repeat",{done:n.input.length,total:n.seq.length}):n.phase==="ok"?Q("puzzle.granted"):Q("puzzle.intrusion"),l=nt("pzStatus");l.textContent=o,l.className=`pz-status${n.phase==="ok"?" ok":n.phase==="fail"?" bad":""}`;const c=nt("pzSeq");c.textContent="",n.seq.forEach((h,u)=>{const d=document.createElement("div");d.className="cell",d.setAttribute("aria-label",n.phase==="show"?gf(h):Q("puzzle.hiddenCell")),n.phase==="show"?(d.classList.add("shown"),d.textContent=kr[h]):n.phase==="ok"?(d.classList.add("ok"),d.textContent=kr[h]):n.phase==="fail"?(d.classList.add("bad"),d.textContent=u<n.input.length?kr[h]:"×"):u<n.input.length?(d.classList.add("ok"),d.textContent=kr[h]):(u===n.input.length&&d.classList.add("next"),d.textContent="·"),c.appendChild(d)})}frame(t){if(requestAnimationFrame(e=>this.frame(e)),!this.failed)try{const e=Math.min(.05,Math.max(0,(t-this.last)/1e3));this.last=t,this.tick(e)}catch(e){this.failed=!0,console.error("BLACKOUT PROTOCOL: simulation error",e),this.mode="menu",this.audio.stopMusic(),this.show("error")}}tick(t){const e=this.world,n=this.save.settings;if(this.noticeT>0&&(this.noticeT-=t,this.noticeT<=0&&this.notice(null,0)),e&&(this.mode==="playing"||this.mode==="compromised"||this.mode==="paused"||this.mode==="result")){if(this.mode==="playing"){this.acc+=t;let r=0,a=this.input.poll();for(;this.acc>=Br&&r<5&&e.status==="playing";)Nd(e,a,Br),this.consume(e),a={...a,interact:!1,hack:!1,cycle:!1,decoy:!1,dir:-1,cancel:!1},this.acc-=Br,r++;r>=5&&(this.acc=0),e.status==="compromised"?this.onCompromised(e):e.status==="complete"&&this.finishMission(e),this.hudT-=t,this.hudT<=0&&(this.hudT=.08,this.updateHud(e)),this.updatePuzzle(e);let o=0;for(const l of e.lasers)if(l.active)for(const c of l.cells)o=Math.max(o,1-Math.hypot(c.x+.5-e.player.x,c.y+.5-e.player.y)/7);this.audio.ambience(e.alert,Math.max(0,o),e.time,n.reduceMotion)}else this.mode==="compromised"?(this.compT-=t,this.compT<=0&&this.recover(e)):this.mode==="result"&&(this.resultT-=t,this.resultT<=0&&(this.mode="menu",this.showResult()));const s=this.mode==="playing"||this.mode==="compromised"||this.mode==="result";this.renderer.draw(e,{cb:n.colorblind,cones:n.cones,reduce:n.reduceMotion,zoom:this.input.zoomHeld()},s?t:0)}else this.renderer.draw(this.menuWorld(),{cb:n.colorblind,cones:!0,reduce:n.reduceMotion,menu:!0},this.renderer.kind==="3d"?t:0)}menuWorld(){return this.world?this.world:(this.bgWorld||(this.bgWorld=va(Te[0],"normal",7)),this.bgWorld)}consume(t){for(const e of t.events)if(this.audio.play(e),e.k==="toast"&&e.msg)this.toast(xf(e.msg,t,qx),this.toastClass(e.msg));else if(e.k==="alert"||e.k==="spot"||e.k==="laser"){const n=nt("flash");n.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove("on")))}else if(e.k==="checkpoint")this.cpSnap=nr(t),this.save.checkpoint={mission:Te[this.mission].id,difficulty:this.save.settings.difficulty,snapshot:this.cpSnap},this.persist();else if(e.k==="objective"){const n=t.def.objectives.find(s=>s.id===e.msg);n&&this.toast(Q("toasts.objectiveDone",{label:Gr(t.def,n.id)}),"good")}t.events.length=0}onCompromised(t){this.mode="compromised",this.compT=1.6,this.input.enabled=!1,nt("puzzle").classList.add("hidden"),this.input.puzzleActive=!1,this.renderer.kick(),this.audio.play({k:"compromised"}),this.renderCompromised(t),this.show("compromised")}renderCompromised(t){nt("cmpTitle").textContent=Q("compromised.title"),nt("cmpText").textContent=Q(t.reason==="caught"?"compromised.caught":t.reason==="lockdown"?"compromised.lockdown":"compromised.timeout")}recover(t){_a(t,this.cpSnap??this.startSnap),this.mode="playing",this.hideScreens(),this.input.enabled=!0,this.input.releaseAll(),this.renderer.resetCamera(),this.objSig="",this.toast(Q("toasts.retryPenalty"),"bad")}}try{document.fonts?.load('700 16px "Zilla Slab"'),document.fonts?.load('600 16px "Zilla Slab"')}catch{}async function $x(){try{await df({ns:"blackout-protocol",files:Object.assign({"../../../i18n/locales/blackout-protocol/ar.json":()=>te(()=>import("./ar-i0tbFLxB.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/de.json":()=>te(()=>import("./de-B4WJtUl_.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/en.json":()=>te(()=>import("./en-BPNXWl73.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/es.json":()=>te(()=>import("./es-DbGPDeTl.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/fr.json":()=>te(()=>import("./fr-BYKpfcN0.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/hi.json":()=>te(()=>import("./hi-Dg7D72ss.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/hy.json":()=>te(()=>import("./hy-BX3hC21h.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/it.json":()=>te(()=>import("./it-DLDacSAv.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/ja.json":()=>te(()=>import("./ja-BNHs_Zsj.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/ko.json":()=>te(()=>import("./ko-C-PnU2GS.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/pt.json":()=>te(()=>import("./pt-BFNIvEq0.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/ru.json":()=>te(()=>import("./ru-B93AQ6Yg.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/tr.json":()=>te(()=>import("./tr-sLg4EK-W.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/uk.json":()=>te(()=>import("./uk-CQEGac-l.js"),[],import.meta.url),"../../../i18n/locales/blackout-protocol/zh-CN.json":()=>te(()=>import("./zh-CN-DzPFAozj.js"),[],import.meta.url)}),switcher:"none"}),Jd("meta.title"),Qd("description","meta.description")}catch(t){console.error("BLACKOUT PROTOCOL: translations failed to load, continuing in English",t)}new Yx().start()}$x();
